import { fileURLToPath } from 'node:url';
import { generateHosted, hostedModel } from './hosted.mjs';
import {plannerAnswerLanguage, plannerBrief, timelineBrief, undatedPhotoStream} from './references.mjs';

function configuredProvider() {
  if (process.env.PLANNER_PROVIDER) return process.env.PLANNER_PROVIDER;
  if (process.env.OPENROUTER_API_KEY) return 'openrouter';
  if (process.env.GEMINI_API_KEY) return 'gemini';
  if (process.env.NVIDIA_API_KEY) return 'nvidia-api';
  return 'local';
}
const provider = configuredProvider();
const hosted = ['openrouter','gemini','nvidia-api'].includes(provider);
export const usesLocalModel = !hosted;
const modelPath = fileURLToPath(new URL('./models/nemotron-4b.gguf', import.meta.url));
let ready;
export function loadPlanner() {
  if (!ready) ready = (async () => {
    const {getLlama, LlamaChatSession, resolveChatWrapper} = await import('node-llama-cpp');
    const engine = await getLlama({gpu:false, build:'never'});
    const model = await engine.loadModel({modelPath});
    const context = await model.createContext({contextSize:3072, sequences:1, threads:4, batchSize:256});
    const wrapper = resolveChatWrapper({type:'jinjaTemplate',fileInfo:model.fileInfo,tokenizer:model.tokenizer,
      customWrapperSettings:{jinjaTemplate:{reasoning:false}}, warningLogs:false});
    const sequence = context.getSequence();
    return {
      newChat: systemPrompt => new LlamaChatSession({contextSequence:sequence,chatWrapper:wrapper,systemPrompt}),
      clear: () => sequence.clearHistory()
    };
  })().catch(error => {ready = undefined; throw error;});
  return ready;
}

const modelSlots = hosted ? 4 : 1;
let active = 0;
const waiting = [];
async function useModel(signal, run) {
  if (active >= modelSlots) {
    if (waiting.length >= 3) throw Object.assign(new Error('busy'), {status:429});
    await new Promise((resolve,reject) => {
      const ticket = () => { signal.removeEventListener('abort', cancel); resolve(); };
      const cancel = () => {
        const pos = waiting.indexOf(ticket);
        if (pos >= 0) waiting.splice(pos,1);
        reject(signal.reason);
      };
      signal.throwIfAborted();
      waiting.push(ticket);
      signal.addEventListener('abort',cancel,{once:true});
    });
  } else {
    active++;
  }
  try {
    signal.throwIfAborted();
    return await run();
  } finally {
    const next = waiting.shift();
    if (next) next(); else active--;
  }
}

export async function handlePlanner(request, response) {
  const fail = status => { if (!response.headersSent) response.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({error:'plannerUnavailable'})); };
  if (request.method !== 'POST') return fail(405);
  if (!request.headers['content-type']?.startsWith('application/json')) return fail(415);
  const controller = new AbortController();
  response.once('close', () => controller.abort());
  const timer = setTimeout(() => controller.abort(), hosted ? 75000 : 135000);
  const emit = event => response.write(JSON.stringify(event)+'\n');
  try {
    const chunks = [];
    let bytes = 0;
    for await (const part of request) {
      bytes += part.length;
      if (bytes > 49152) return fail(413);
      chunks.push(part);
    }
    let data;
    try { data = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return fail(400); }
    const timeline = data?.mode === 'timeline';
    if (!timeline && (typeof data?.question !== 'string' || !data.question.trim() || data.question.length > 1200)) return fail(400);
    const question = timeline ? '' : data.question.trim();
    const planning = timeline || data.mode === 'plan';
    const lang = planning ? (data.lang === 'vi' ? 'vi' : 'en') : plannerAnswerLanguage(question, data.lang);
    const str = (value, limit) => typeof value === 'string' ? value.slice(0,limit) : '';
    const history = (Array.isArray(data.history) ? data.history : []).slice(-2).map(turn => ({
      question:str(turn?.question,1200), answer:str(turn?.answer,1400)
    }));
    const context = {
      topic:str(data.context?.topic,10), timing:str(data.context?.timing,500), travellers:str(data.context?.travellers,320),
      dateKind:str(data.context?.dateKind,20), date:str(data.context?.date,10), notes:str(data.context?.notes,1200)
    };
    const brief = timeline ? timelineBrief(data) : plannerBrief(question,lang,history,context,planning);
    if (!brief) return fail(400);
    const {sources, input, instructions, undatedPhoto} = brief;
    await useModel(controller.signal, async () => {
      const local = hosted ? null : await loadPlanner();
      controller.signal.throwIfAborted();
      response.writeHead(200,{'Content-Type':'application/x-ndjson; charset=utf-8','Cache-Control':'no-store, no-transform','X-Accel-Buffering':'no'});
      emit({type:'start', lang, model:hosted ? hostedModel(provider) : 'NVIDIA Nemotron 3 Nano 4B',
        sources:sources.map(({title,href})=>({title,href})), topic:sources[0]?.topic});
      let written = false;
      const writeText = text => {
        if (controller.signal.aborted || !text) return;
        written = true;
        emit({type:'delta',text});
      };
      const photoStream = undatedPhoto ? undatedPhotoStream(writeText) : null;
      const onText = photoStream?.append ?? writeText;
      if (hosted) await generateHosted(provider,instructions,input,controller.signal,onText);
      else {
        const chat = local.newChat(instructions);
        try {
          await chat.prompt(input,{
            temperature:0.1, maxTokens:undatedPhoto ? 240 : planning ? 500 : 190,
            ...(undatedPhoto ? {customStopTriggers:['\n4.']} : {}),
            signal:controller.signal, onTextChunk:onText
          });
        } finally {
          chat.dispose({disposeSequence:false});
          await local.clear();
        }
      }
      photoStream?.finish();
      if (!written) throw new Error('Empty response');
      emit({type:'done'});
      response.end();
    });
  } catch (error) {
    if (response.destroyed) return;
    if (response.headersSent) {emit({type:'error',providerStatus:error?.providerStatus}); response.end();}
    else fail(error?.status || 503);
  } finally {
    clearTimeout(timer);
  }
}

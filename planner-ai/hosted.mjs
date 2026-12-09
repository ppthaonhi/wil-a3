async function* plannerStreamEvents(response) {
  if (!response.ok || !response.body) {
    await response.body?.cancel();
    throw Object.assign(new Error('Model provider unavailable'), {providerStatus: response.status});
  }
  let pending = '';
  let fields = [];
  for await (const chunk of response.body.pipeThrough(new TextDecoderStream())) {
    pending += chunk;
    const lines = pending.split('\n');
    pending = lines.pop();
    for (const raw of lines) {
      const line = raw.replace(/\r$/, '');
      if (line.startsWith('data:')) fields.push(line.slice(5).trimStart());
      if (!line && fields.length) {
        yield fields.join('\n');
        fields = [];
      }
    }
  }
  if (pending.startsWith('data:')) fields.push(pending.slice(5).trimStart());
  if (fields.length) yield fields.join('\n');
}

async function generatePlannerChat(openRouter, model, key, instructions, input, signal, onText) {
  if (!key) throw new Error('Model provider not configured');
  const endpoint = openRouter ? 'https://openrouter.ai/api/v1/chat/completions'
    : 'https://integrate.api.nvidia.com/v1/chat/completions';
  const options = openRouter ? {max_tokens:1400, reasoning:{effort:'low', exclude:true}}
    : {max_tokens:480, chat_template_kwargs:{enable_thinking:false}};
  const response = await fetch(endpoint, {
    method:'POST', signal, credentials:'omit', referrerPolicy:'no-referrer', headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
    body:JSON.stringify({model,stream:true,temperature:0.2,...options,
      messages:[{role:'system',content:instructions},{role:'user',content:input}]})
  });
  for await (const data of plannerStreamEvents(response)) {
    if (data === '[DONE]') return;
    const event = JSON.parse(data);
    if (event.error || event.choices?.[0]?.finish_reason === 'error') {
      throw Object.assign(new Error('Model provider could not answer'), {providerStatus:Number(event.error?.code)});
    }
    const text = event.choices?.[0]?.delta?.content;
    if (text) onText(text);
  }
  throw new Error('Incomplete model response');
}

export function hostedModel(provider) {
  if (provider === 'openrouter') return 'nvidia/nemotron-3.5-super-vl:free';
  return provider === 'gemini' ? process.env.GEMINI_MODEL || 'gemini-flash-latest'
    : process.env.NVIDIA_MODEL || 'nvidia/nemotron-3.5-super-vl-120b-a12b';
}

export async function generateHosted(provider, instructions, input, signal, onText) {
  const model = hostedModel(provider);
  if (provider === 'gemini') {
    if (!process.env.GEMINI_API_KEY) throw new Error('Gemini not configured');
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':streamGenerateContent?alt=sse', {
      method:'POST', signal, headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},
      body:JSON.stringify({systemInstruction:{parts:[{text:instructions}]}, contents:[{role:'user',parts:[{text:input}]}],
        generationConfig:{temperature:0.2,maxOutputTokens:1024}})
    });
    let finished = false;
    for await (const data of plannerStreamEvents(response)) {
      const event = JSON.parse(data);
      if (event.error || event.promptFeedback?.blockReason) throw new Error('Gemini could not answer');
      const candidate = event.candidates?.[0];
      for (const part of candidate?.content?.parts || []) if (!part.thought && part.text) onText(part.text);
      if (candidate?.finishReason === 'STOP') finished = true;
    }
    if (!finished) throw new Error('Incomplete Gemini response');
    return;
  }
  const openRouter = provider === 'openrouter';
  const key = openRouter ? process.env.OPENROUTER_API_KEY : process.env.NVIDIA_API_KEY;
  return generatePlannerChat(openRouter, model, key, instructions, input, signal, onText);
}

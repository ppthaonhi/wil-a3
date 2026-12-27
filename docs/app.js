const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

const guides = {
  renew: {
    id: 'gia-han', title: 'Gia hạn giấy phép lao động, thị thực và thẻ tạm trú',
    intro: 'Bắt đầu chuẩn bị trước khi giấy tờ hết hạn và đối chiếu các yêu cầu trong email của Global Mobility.',
    reminders: [
      ['calendar', 'Bắt đầu chuẩn bị gia hạn từ sớm, trước khi giấy tờ hết hạn.'],
      ['mail', 'Global Mobility sẽ gửi hướng dẫn gia hạn qua email.'],
      ['pass', 'Trao đổi với Global Mobility về mọi kế hoạch đi lại trước khi bắt đầu gia hạn.'],
      ['flight', 'Không đi lại trong thời gian xử lý hồ sơ thị thực hoặc thẻ tạm trú (TRC).']
    ],
    stageDetails: [
      { symbol: 'file', owner: 'guideEmployee', previousStep: 1 },
      { symbol: 'team', owner: 'guideGlobalMobility', previousStep: 3 },
      { symbol: 'stamp', owner: 'guideGlobalMobility', previousStep: 4 },
      { symbol: 'bag', owner: 'guideEmployee', previousStep: 5 }
    ],
    steps: [
      [
        'Chuẩn bị',
        'So sánh ngày hết hạn trên hộ chiếu, giấy phép lao động và thị thực hoặc TRC. Thẻ tạm trú mới phải hết hạn trước hộ chiếu ít nhất 30 ngày. Thông báo cho Global Mobility nếu bạn vừa đổi hộ chiếu hoặc có chuyến đi sắp tới.',
        'Nếu làm TRC, nên chụp ảnh khoảng một tuần trước hạn gửi trong email để kịp in lại. Chuẩn bị hai ảnh mới 2 × 3 cm, dán một ảnh vào mẫu NA8 và để rời ảnh còn lại. Hỏi Global Mobility trước khi đặt lịch khám hoặc chuẩn bị giấy tờ cho người phụ thuộc.'
      ],
      ['Phối hợp gia hạn', 'Global Mobility thường làm thủ tục giấy phép lao động trước. Với TRC do cơ quan bảo lãnh, cơ quan chuẩn bị mẫu NA6. Bạn khai mẫu NA8, chuẩn bị hộ chiếu gốc và giấy tờ chứng minh diện cấp thẻ, chẳng hạn giấy phép lao động hoặc xác nhận miễn giấy phép. Liên hệ Global Mobility để xác nhận giấy tờ chứng minh quan hệ cho từng người phụ thuộc.'],
      ['Xử lý hồ sơ', 'Bàn giao hộ chiếu gốc khi Global Mobility yêu cầu và lưu giấy hẹn hoặc mã hồ sơ. Thời gian xử lý TRC là 5 ngày làm việc kể từ khi cơ quan xuất nhập cảnh nhận đủ hồ sơ. Khi lên lịch đi lại, tính thêm thời gian bàn giao, bổ sung và nhận kết quả.'],
      ['Theo dõi hướng dẫn', 'Theo dõi email, phản hồi sớm khi được yêu cầu bổ sung hồ sơ và làm theo hướng dẫn đi lại trong thời gian xử lý. Khi được duyệt, đến nhận lại hộ chiếu cùng thị thực hoặc TRC rồi kiểm tra họ tên, số hộ chiếu và ngày hết hạn.']
    ],
    timing: 'Mốc xử lý tham khảo sau khi cơ quan nhận đủ hồ sơ: gia hạn giấy phép lao động trong 5 ngày làm việc theo Điều 29 Nghị định 393/2026/NĐ-CP, cấp TRC hoặc xử lý thị thực theo các thủ tục liên kết trong 5 ngày làm việc. Cần tính thêm thời gian chuẩn bị, bàn giao và bổ sung hồ sơ.',
    links: [
      ['Nghị định về lao động nước ngoài', 'https://vanban.chinhphu.vn/?docid=220059&pageid=27160&typegroupid=4'],
      ['Thủ tục thẻ tạm trú', 'https://dichvucong.bocongan.gov.vn/public/link-to/chi-tiet-thu-tuc?ma-thu-tuc=52392'],
      ['Thủ tục thị thực', 'https://dichvucong.bocongan.gov.vn/public/link-to/chi-tiet-thu-tuc?ma-thu-tuc=36306']
    ]
  },
  exit: {
    id: 'xuat-nhap-canh', title: 'Thị thực xuất cảnh và chuyến bay hồi hương',
    intro: 'Global Mobility hỗ trợ thủ tục xin thị thực xuất cảnh và sắp xếp chuyến bay hồi hương cho nhân viên đủ điều kiện.',
    reminders: [
      ['calendar', 'Thống nhất ngày làm việc cuối và các mốc xuất cảnh với Global Mobility.'],
      ['flight', 'Nếu đủ điều kiện, Global Mobility sẽ đặt vé hồi hương qua nhà cung cấp do RMIT chỉ định.'],
      ['pass', 'Bàn giao hộ chiếu và tạm dừng đi lại trong và ngoài nước khi hồ sơ thị thực xuất cảnh đang được xử lý.'],
      ['exit', 'Hoàn tất các thủ tục cần thiết trước khi rời Việt Nam.']
    ],
    stageDetails: [
      { symbol: 'calendar', owner: 'guideEmployeeAndGlobalMobility', previousStep: 1 },
      { symbol: 'flight', owner: 'guideGlobalMobility', previousStep: 3 },
      { symbol: 'pass', owner: 'guideGlobalMobility', previousStep: 4 },
      { symbol: 'exit', owner: 'guideEmployee', previousStep: 5 }
    ],
    steps: [
      [
        'Xác nhận kế hoạch xuất cảnh',
        'Xác nhận ngày làm việc cuối và các mốc xuất cảnh với Global Mobility. Nếu chủ động nghỉ việc, nhờ nhóm xác nhận điều kiện hỗ trợ về hợp đồng có thời hạn và ít nhất 12 tháng làm việc. Xem phần hỏi đáp nếu RMIT Việt Nam chấm dứt hợp đồng.',
        'Nếu đủ điều kiện hỗ trợ hồi hương, bạn sẽ nhận hướng dẫn qua email. Gửi sớm hộ chiếu, TRC, biểu mẫu, đăng ký tạm trú và giấy tờ của người phụ thuộc đi cùng theo yêu cầu.'
      ],
      ['Sắp xếp chuyến bay hồi hương', 'Global Mobility phải đặt vé qua nhà cung cấp do RMIT chỉ định. Nếu đủ điều kiện, nhóm đặt vé phổ thông một chiều cho bạn và người phụ thuộc trực tiếp đã được duyệt về quốc gia theo quốc tịch của bạn. Nếu có nhiều quốc tịch, RMIT căn cứ vào quốc tịch đã dùng để xin giấy phép lao động do RMIT bảo lãnh.'],
      ['Hoàn tất thủ tục xuất cảnh', 'Global Mobility chuẩn bị và nộp hồ sơ xin thị thực xuất cảnh nếu cần. Bạn bàn giao hộ chiếu và tạm dừng đi lại cả trong và ngoài nước trong thời gian xử lý. Nếu đổi chuyến bay, nhờ nhóm kiểm tra giấy tờ cư trú còn hiệu lực đến ngày đi mới trước khi đổi vé. Nhóm sẽ xác nhận lịch đi khi thị thực được duyệt.'],
      ['Rời Việt Nam', 'Rời Việt Nam sau khi hoàn tất thủ tục, nhận lại hộ chiếu và kiểm tra giấy tờ của những người đi cùng. Theo hướng dẫn hồi hương của RMIT, chuyến bay phải khởi hành trước khi thị thực xuất cảnh hết hạn nếu bạn cần thị thực này, và muộn nhất 15 ngày sau ngày làm việc cuối cùng.']
    ],
    timing: 'Vui lòng liên hệ Global Mobility để xác nhận thời gian xử lý hồ sơ xin thị thực xuất cảnh trước khi xác nhận ngày bay.',
    links: []
  }
};

const dataRevisionKey = 'mobility-data-revision';
const draftPrefix = 'mobility-plan-draft-';

function readDataRevision() {
  try { return localStorage.getItem(dataRevisionKey) || ''; }
  catch { return ''; }
}

function removePersonalData(storage) {
  for (const key of Object.keys(storage)) {
    if (key.startsWith('mobility-') && key !== 'mobility-language' && key !== dataRevisionKey) {
      storage.removeItem(key);
    }
  }
}

let dataRevision = readDataRevision();

function syncSessionRevision() {
  if (dataRevision && sessionStorage.getItem(dataRevisionKey) !== dataRevision) {
    removePersonalData(sessionStorage);
    sessionStorage.setItem(dataRevisionKey, dataRevision);
  }
}

try { syncSessionRevision(); } catch { /* Storage may be unavailable in this browser. */ }

function refreshAfterExternalReset() {
  if (dataRevision === readDataRevision()) return false;
  // Reload open and back-forward-cached pages before a stale draft can be saved again.
  location.reload();
  return true;
}

window.addEventListener('storage', event => {
  if (event.key === dataRevisionKey || event.key === null) refreshAfterExternalReset();
});
window.addEventListener('pageshow', refreshAfterExternalReset);

function readPlanDraft(state) {
  // Old history entries held the draft itself. Only import these before the first reset.
  if (!state?.planDraftKey) return dataRevision ? null : state?.planBuilder;
  if (state.planRevision !== dataRevision || !state.planDraftKey.startsWith(draftPrefix)) return null;
  try { return JSON.parse(sessionStorage.getItem(state.planDraftKey)); }
  catch { return null; }
}

function preferredLanguage(fallback = 'en') {
  try {
    return localStorage.getItem('mobility-language') === 'vi' ? 'vi' : 'en';
  } catch {
    return fallback;
  }
}

let language = preferredLanguage();
const copy = () => ui[language];
const pageUrl = new URL(location.href);
const isContact = pageUrl.searchParams.get('page') === 'contact';
const isRequestStatus = pageUrl.searchParams.get('page') === 'status';
const onGitHubPages = location.hostname.endsWith('.github.io');
const guidePages = new Map([['visa-renewal', 'renew'], ['departure', 'exit']]);
const legacyPages = { 'gia-han': 'visa-renewal', 'xuat-nhap-canh': 'departure', faq: 'faq' };
if (pageUrl.searchParams.get('page') === 'about') {
  pageUrl.searchParams.delete('page');
  pageUrl.hash = 'gioi-thieu';
  history.replaceState(history.state, '', pageUrl);
}
if (!pageUrl.searchParams.has('page')) {
  pageUrl.hash = pageUrl.hash.replace(/^#home-(?=faq-\d+$)/, '#');
  const section = pageUrl.hash.match(/^#(gia-han|xuat-nhap-canh|faq)(?:-|$)/)?.[1];
  if (section) {
    pageUrl.searchParams.set('page', legacyPages[section]);
    if (pageUrl.hash === `#${section}`) pageUrl.hash = '';
    history.replaceState(history.state, '', pageUrl);
  }
}
// Preserve links to tools that have moved from Discover to Dashboard.
const dashboardToolAnchor = /^(gia-han|xuat-nhap-canh)-(?:checklist$|completed$|photo-tools$|doc-|documents-)/;
const legacyCalendar = /^#(gia-han|xuat-nhap-canh)-calendar$/.exec(pageUrl.hash);
const legacyTool = dashboardToolAnchor.exec(pageUrl.hash.slice(1));
if ((legacyCalendar || legacyTool) && ['guides', 'visa-renewal', 'departure'].includes(pageUrl.searchParams.get('page'))) {
  pageUrl.searchParams.set('page', 'dashboard');
  pageUrl.searchParams.set('topic', legacyPages[(legacyCalendar || legacyTool)[1]]);
  if (legacyCalendar) pageUrl.hash = 'dashboard-calendar';
  history.replaceState(history.state, '', pageUrl);
}
const legacyDataAnchors = new Set(['dashboard-data-settings', 'dashboard-data-title', 'dashboard-delete-open']);
const rootPage = pageUrl.searchParams.get('page');
const isFaq = rootPage === 'faq';
const isDashboard = rootPage === 'dashboard';
const isSavedData = rootPage === 'saved-data';
const isPlan = rootPage === 'plan';
function guideFromUrl(url) {
  const page = url.searchParams.get('page');
  return page === 'guides' ? (guidePages.get(url.searchParams.get('topic')) || 'renew') : guidePages.get(page);
}
let activeGuide = rootPage ? guideFromUrl(pageUrl) : undefined;
const isGuidePage = rootPage === 'guides' || Boolean(activeGuide);
const isHome = !isContact && !isRequestStatus && !isFaq && !isGuidePage && !isDashboard && !isSavedData && !isPlan;
const guidePage = document.querySelector('#guide-page');
const guideRoutes = {
  renew: '?page=guides&topic=visa-renewal',
  exit: '?page=guides&topic=departure'
};
document.querySelector('#home-page').hidden = !isHome;
guidePage.hidden = !isGuidePage;
document.querySelector('#faq-page').hidden = !isFaq;
document.querySelector('#dashboard-page').hidden = !isDashboard;
document.querySelector('#saved-data-page').hidden = !isSavedData;
const dashboardTopicParam = pageUrl.searchParams.get('topic');
const dashboardTopicQuery = guidePages.has(dashboardTopicParam) ? '&topic=' + dashboardTopicParam : '';
const savedDataHref = '?page=saved-data' + dashboardTopicQuery;
if (isSavedData) document.querySelector('#saved-data-dashboard').href = '?page=dashboard' + dashboardTopicQuery;
document.querySelector('#plan-page').hidden = !isPlan;
document.querySelector('#contact-page').hidden = !isContact;
document.querySelector('#request-status-page').hidden = !isRequestStatus;
const navPages = { home: isHome, dashboard: isDashboard, discover: isGuidePage, forum: isFaq, contact: isContact, plan: isPlan, status: isRequestStatus };
for (const [page, current] of Object.entries(navPages)) {
  if (current) document.querySelector('#nav-' + page).setAttribute('aria-current', 'page');
}

const consultationShortcut = document.querySelector('.consultation-shortcut');
consultationShortcut.hidden = isHome;
if (isHome) {
  const landing = document.querySelector('#gioi-thieu');
  const landingVisibility = new IntersectionObserver(([entry]) => {
    consultationShortcut.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
  });
  landingVisibility.observe(landing);

  const mascots = document.querySelector('.hero-mascots');
  const mascot = mascots.querySelector('img');
  const greet = () => {
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) return;
      mascots.classList.add('mascots-greeting');
      visibility.disconnect();
    }, { threshold: 0.35 });
    visibility.observe(mascots);
  };
  if (mascot.complete && mascot.naturalWidth) greet();
  else mascot.addEventListener('load', greet, { once: true });
}

const faqTopicSelect = document.querySelector('#faq-topic-select');
const faqQuestionSelect = document.querySelector('#faq-question-select');
const faqAnswer = document.querySelector('#faq-answer article');
const faqAnswerTitle = document.querySelector('#faq-answer-title');
const faqAnswerText = document.querySelector('#faq-answer-text');
const faqAnswerWorkflow = document.querySelector('#faq-answer-workflow');
const faqMarkFeedback = document.querySelector('#faq-mark-feedback');
const importantFaqPrefix = 'mobility-faq-important-';
const faqHighlightPrefix = 'mobility-faq-highlight-';
const faqHighlightId = /^([1-9]\d*)-(en|vi)-(\d+)-(\d+)$/;
const faqById = new Map(faqEntries.map(entry => [entry.id, entry]));

let displayedPlan;
const highlightPages = {
  home: ['./', 'navHome'], dashboard: ['?page=dashboard', 'navDashboard'],
  data: ['?page=saved-data', 'dashboardDataSettings'],
  discover: ['?page=guides', 'navDiscover'], renew: [guideRoutes.renew, 'guideOpenRenewal'],
  exit: [guideRoutes.exit, 'guideOpenDeparture'], plan: ['?page=plan', null],
  forum: ['?page=faq', 'navForum'], contact: ['?page=contact', 'contactTitle'], status: ['?page=status', 'consultationTrackTitle']
};
const activeContent = document.querySelector('#main > div:not([hidden])');
const highlightExclusions = 'button,input,textarea,select,option,[contenteditable="true"],svg,dialog,script,style,template,#dashboard-important,#faq-view-dashboard,#faq-mark-feedback,[role="status"]';
function currentHighlightPage() {
  if (isGuidePage) return activeGuide || 'discover';
  if (isFaq) return 'forum';
  if (isPlan) return 'plan';
  if (isDashboard) return 'dashboard';
  if (isSavedData) return 'data';
  if (isContact) return 'contact';
  if (isRequestStatus) return 'status';
  return 'home';
}
function highlightPageLabel(page, lang) {
  return ui[lang][highlightPages[page][1]] || ui[lang].navPlan;
}

function isImportantFaq(id) {
  try {
    return localStorage.getItem(importantFaqPrefix + id) === '1';
  } catch {
    return false;
  }
}

function updateFaqStorage(key, value, feedback) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    feedback.textContent = '';
    feedback.classList.remove('is-error');
    return true;
  } catch {
    feedback.textContent = copy().faqSaveError;
    feedback.classList.add('is-error');
    return false;
  }
}

function readFaqHighlights() {
  const highlights = [];
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key?.startsWith(faqHighlightPrefix)) continue;
      const id = key.slice(faqHighlightPrefix.length);
      const parts = faqHighlightId.exec(id);
      const pageParts = /^site-([a-z]+)-(en|vi)-[a-f0-9-]{36}$/.exec(id);
      if (!(parts && faqById.has(Number(parts[1]))) && !(pageParts && Object.hasOwn(highlightPages, pageParts[1]))) continue;
      let value;
      try { value = JSON.parse(localStorage.getItem(key)); } catch { continue; }
      const start = parts ? Number(parts[3]) : value?.start;
      const end = parts ? Number(parts[4]) : start + (value?.quote?.length || 0);
      if (typeof value?.quote !== 'string' || !value.quote.trim() ||
          !Number.isSafeInteger(start) || start < 0 || !Number.isSafeInteger(end) || end - start !== value.quote.length) continue;
      const originalPage = pageParts?.[1];
      const movedToDashboard = ['renew', 'exit'].includes(originalPage) && dashboardToolAnchor.test(value.anchor);
      let sourcePage = movedToDashboard ? 'dashboard' : originalPage;
      if (sourcePage === 'dashboard' && legacyDataAnchors.has(value.anchor)) sourcePage = 'data';
      highlights.push({ id, questionId: parts ? Number(parts[1]) : null, page: sourcePage,
        lang: (parts || pageParts)[2], topic: ['renew', 'exit'].includes(value.topic) ? value.topic : null, start, end, anchor: typeof value.anchor === 'string' ? value.anchor : '',
        section: typeof value.section === 'string' ? value.section : '', plan: value.plan, setup: value.setup, context: typeof value.context === 'string' ? value.context : '',
        quote: value.quote, updated: Number.isFinite(value.updated) ? value.updated : 0 });
    }
  } catch { /* The Forum can still be read when site storage is unavailable. */ }
  return highlights.sort((a, b) => b.updated - a.updated || a.id.localeCompare(b.id));
}

function renderFaqQuestions(selected = faqQuestionSelect.value) {
  const topic = faqTopicSelect.value;
  const options = faqEntries.filter(entry => entry.topic === topic).map(entry => {
    const value = String(entry.id);
    return new Option(entry[language][0], value, false, value === selected);
  });
  faqQuestionSelect.replaceChildren(new Option(copy().faqQuestionSelect, ''), ...options);
  faqQuestionSelect.disabled = !options.length;
}

function renderFaqSuggestions() {
  const topic = faqTopicSelect.value;
  const currentId = Number(faqQuestionSelect.value);
  const suggestions = topic
    ? faqEntries.filter(entry => entry.topic === topic && entry.id !== currentId).slice(0, 2)
    : [faqById.get(12), faqById.get(8)];
  document.querySelector('#faq-explore-title').textContent = topic ? copy().faqRelated : copy().faqExplore;
  document.querySelector('#faq-suggestions').innerHTML = suggestions.map(entry => `
    <li><a href="#faq-${entry.id}"><span>${entry[language][0]}</span>${icon('arrow')}</a></li>`).join('');
}

function renderFaqAnswer() {
  renderFaqSuggestions();
  faqMarkFeedback.textContent = '';
  const entry = faqById.get(Number(faqQuestionSelect.value));
  if (!entry) {
    faqAnswer.hidden = true;
    faqAnswer.removeAttribute('id');
    faqHighlighter.refresh();
    return;
  }
  faqAnswer.id = 'faq-' + entry.id;
  const [question, answer] = entry[language];
  faqAnswerTitle.textContent = question;
  faqAnswerText.innerHTML = answer;
  faqAnswerWorkflow.hidden = !entry.workflow;
  if (entry.workflow) faqAnswerWorkflow.href = entry.workflow;
  faqAnswer.hidden = false;
  faqHighlighter.refresh();
}

function updateFaqSelection() {
  renderFaqAnswer();
  const url = new URL(location.href);
  url.hash = faqAnswer.id;
  history.replaceState({ ...history.state, faqTopic: faqTopicSelect.value }, '', url);
}

function initializeFaqSuggestionForm() {
  const dialog = document.querySelector('#faq-suggest-dialog');
  const form = document.querySelector('#faq-suggest-form');
  const question = document.querySelector('#faq-suggest-question');
  const status = document.querySelector('#faq-suggest-status');
  const submit = form.querySelector('[type="submit"]');
  let requestKey, sending = false;
  function report(key, invalid = false) {
    status.textContent = key ? copy()[key] : '';
    status.classList.toggle('is-error', invalid || key === 'faqSendError' || key === 'faqSendLimited');
    question.setAttribute('aria-invalid', String(invalid));
    if (invalid) question.focus();
  }
  document.querySelector('#faq-suggest-open').addEventListener('click', () => {
    if (onGitHubPages) {
      submit.disabled = question.disabled = true;
      report('onlineServiceClosed');
    } else if (!sending) report('');
    dialog.showModal();
  });
  document.querySelector('#faq-suggest-close').addEventListener('click', () => dialog.close());
  question.addEventListener('input', () => { requestKey = null; report(''); });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const value = question.value.trim();
    if (!/[\p{L}\p{N}]/u.test(value)) return report('faqSuggestRequired', true);
    if (!value.endsWith('?')) return report('faqSuggestPunctuation', true);
    requestKey ||= crypto.randomUUID();
    sending = submit.disabled = question.readOnly = true;
    report('faqSending');
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: value, requestKey })
      });
      const result = await response.json();
      if (response.ok && result.sent === true) {
        form.reset();
        requestKey = null;
        report('faqSent');
      } else report(response.status === 429 ? 'faqSendLimited' : 'faqSendError');
    } catch {
      report('faqSendError');
    } finally {
      sending = submit.disabled = question.readOnly = false;
    }
  });
}

// Offsets use the visible question, one newline, then the answer. Inline formatting
// and previously applied highlights do not contribute any additional characters.
function faqTextLayout() {
  let text = '';
  const nodes = [];
  for (const block of [faqAnswerTitle, faqAnswerText]) {
    if (block === faqAnswerText) text += '\n';
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const start = text.length;
      text += node.data;
      nodes.push({ node, start, end: text.length });
    }
  }
  return { text, nodes };
}

// Read visible prose in document order. Block boundaries count as a newline,
// so a selection can span paragraphs, links and inline emphasis.
function pageTextLayout() {
  const nodes = [];
  let text = '', previousBlock;
  for (const root of [activeContent, document.querySelector('.contact-footer')]) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (parent.closest(highlightExclusions + ',#faq-passage,[hidden],[aria-hidden="true"]')) continue;
      if (parent.checkVisibility ? !parent.checkVisibility() : !parent.getClientRects().length) continue;
      const block = parent.closest('p,h1,h2,h3,h4,li,dt,dd,summary,blockquote,label,section,div,footer');
      if (!node.data.trim() && (previousBlock !== block || /[\r\n]/.test(node.data))) continue;
      if (previousBlock && previousBlock !== block) text += '\n';
      previousBlock = block;
      const start = text.length;
      text += node.data;
      nodes.push({ node, start, end: text.length });
    }
  }
  return { text, nodes };
}

function locateFaqHighlights(saved, text) {
  const matches = [];
  for (const note of saved) {
    if (text.slice(note.start, note.end) === note.quote) {
      matches.push(note);
      continue;
    }
    // If copy moves, only reattach when the original quote identifies one passage.
    if (note.context) {
      const phrase = note.context + note.quote;
      const offset = text.indexOf(phrase);
      if (offset >= 0 && offset === text.lastIndexOf(phrase)) {
        const start = offset + note.context.length;
        matches.push({ ...note, start, end: start + note.quote.length });
        continue;
      }
    }
    const start = text.indexOf(note.quote);
    if (start >= 0 && start === text.lastIndexOf(note.quote)) {
      matches.push({ ...note, start, end: start + note.quote.length });
    }
  }
  return matches;
}

function paintFaqText(nodes, highlights) {
  const labelled = new Set();
  for (const { node, start, end } of nodes) {
    const overlaps = highlights.filter(note => note.start < end && note.end > start);
    if (!overlaps.length) continue;
    const cuts = new Set([start, end]);
    for (const note of overlaps) {
      cuts.add(Math.max(start, note.start));
      cuts.add(Math.min(end, note.end));
    }
    const edges = [...cuts].sort((a, b) => a - b);
    const fragment = document.createDocumentFragment();
    for (let i = 1; i < edges.length; i++) {
      const from = edges[i - 1], to = edges[i];
      const piece = node.data.slice(from - start, to - start);
      // Clicking an overlap opens the newest saved passage.
      const note = overlaps.find(item => item.start <= from && item.end >= to);
      if (!note) {
        fragment.append(piece);
        continue;
      }
      const mark = document.createElement('mark');
      mark.className = 'faq-highlight';
      mark.dataset.highlight = note.id;
      mark.textContent = piece;
      if (!labelled.has(note.id)) {
        mark.tabIndex = 0;
        mark.setAttribute('aria-controls', 'mark-passage');
        labelled.add(note.id);
      }
      fragment.append(mark);
    }
    node.replaceWith(fragment);
  }
}

function initializeHighlighter() {
  const passage = document.querySelector('#faq-passage');
  const footer = document.querySelector('.contact-footer');
  const action = document.querySelector('#mark-passage');
  const label = action.querySelector('span');
  const dashboardLink = document.querySelector('#faq-view-dashboard');
  const toast = document.querySelector('#page-highlight-feedback');
  let visibleNotes = [], pending = null, deferredRefresh = false;
  let touchStart, frame, toastTimer, hasPageNotes = false;
  function canSelect(node) {
    const el = node?.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    return el instanceof Element && !el.closest(highlightExclusions) && (activeContent.contains(el) || footer.contains(el));
  }

  const observer = new MutationObserver(records => {
    if (!hasPageNotes) return;
    if (records.every(record => record.target.parentElement?.closest('#dashboard-important,#faq-mark-feedback') ||
      record.target.id === 'dashboard-important')) return;
    if (pending && pending.range.commonAncestorContainer.isConnected) deferredRefresh = true;
    else if (!frame) frame = requestAnimationFrame(refresh);
  });

  function paint() {
    observer.disconnect();
    visibleNotes = [];
    const stored = readFaqHighlights().filter(note => note.lang === language);
    for (const root of [activeContent, footer]) {
      const parents = new Set();
      for (const mark of root.querySelectorAll('mark[data-highlight]')) {
        parents.add(mark.parentNode);
        mark.replaceWith(mark.textContent);
      }
      for (const parent of parents) parent.normalize();
    }
    function paintScope(notes, layout) {
      if (!notes.length) return;
      const { text, nodes } = layout();
      const matches = locateFaqHighlights(notes, text);
      visibleNotes.push(...matches);
      paintFaqText(nodes, matches);
    }
    const question = isFaq && !faqAnswer.hidden && Number(faqQuestionSelect.value);
    const faqNotes = question ? stored.filter(note => note.questionId === question) : [];
    paintScope(faqNotes, faqTextLayout);
    const pageNotes = stored.filter(note => note.page === currentHighlightPage() && (!isDashboard || !note.topic || note.topic === calendarTopic));
    hasPageNotes = pageNotes.length > 0;
    paintScope(pageNotes, pageTextLayout);
    dashboardLink.hidden = !faqNotes.length;
    if (faqNotes.length) dashboardLink.href = '?page=dashboard#dashboard-highlight-' + faqNotes[0].id;
    for (const root of [activeContent, footer]) observer.observe(root, { subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ['open','hidden'] });
  }

  function dismiss() {
    action.hidden = true;
    pending = null;
    if (deferredRefresh) {
      deferredRefresh = false;
      paint();
    }
  }

  function refresh() {
    cancelAnimationFrame(frame); frame = null;
    deferredRefresh = false;
    dismiss();
    paint();
  }

  function positionAction() {
    if (!pending) return;
    const viewport = window.visualViewport;
    const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
    const right = left + (viewport?.width || document.documentElement.clientWidth);
    const bottom = top + (viewport?.height || innerHeight);
    const rects = [...pending.range.getClientRects()].filter(rect =>
      rect.width && rect.height && rect.bottom > top && rect.top < bottom && rect.right > left && rect.left < right);
    action.hidden = !rects.length;
    if (action.hidden) return;
    const first = rects[0], last = rects[rects.length - 1];
    const box = action.getBoundingClientRect();
    const below = last.bottom + box.height + 16 <= bottom;
    const anchor = below ? last : first;
    const x = (anchor.left + anchor.right - box.width) / 2;
    const y = below ? last.bottom + 8 : first.top - box.height - 8;
    action.style.left = Math.max(left + 8, Math.min(x, right - box.width - 8)) + 'px';
    action.style.top = Math.max(top + 8, Math.min(y, bottom - box.height - 8)) + 'px';
  }

  function show(note, range, editing = false) {
    const removing = visibleNotes.some(saved => saved.id === note.id);
    pending = { note, range, editing, removing };
    label.textContent = removing ? copy().faqDeleteHighlight : copy().faqMarkImportant;
    positionAction();
  }

  function followSelection() {
    if (action.contains(document.activeElement)) return;
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    if (!range || range.collapsed || !canSelect(range.startContainer) || !canSelect(range.endContainer)) {
      if (!pending?.editing) dismiss();
      return;
    }
    const inFaq = passage.contains(range.commonAncestorContainer);
    const { text, nodes } = inFaq ? faqTextLayout() : pageTextLayout();
    const parts = nodes.filter(({ node }) => range.intersectsNode(node));
    if (!parts.length) { dismiss(); return; }
    const first = parts[0], last = parts[parts.length - 1];
    const start = first.start + (range.startContainer === first.node ? range.startOffset : 0);
    const end = last.start + (range.endContainer === last.node ? range.endOffset : last.node.length);
    const quote = text.slice(start, end);
    if (!quote.trim()) { dismiss(); return; }
    const questionId = inFaq ? Number(faqQuestionSelect.value) : null;
    const page = inFaq ? undefined : currentHighlightPage();
    const existing = visibleNotes.find(note => note.questionId === questionId && note.page === page && note.start === start && note.end === end && note.quote === quote);
    const el = first.node.parentElement;
    const note = inFaq ? { id: [questionId, language, start, end].join('-'), quote } : {
      id: 'site-' + page + '-' + language + '-' + crypto.randomUUID(), page, quote, start, topic: isDashboard ? calendarTopic : undefined,
      anchor: el.closest('[id]')?.id, section: el.closest('[data-guide-step-panel],details[id],#plan-result')?.id,
      plan: el.closest('#plan-result,#plan-live') ? displayedPlan : undefined,
      context: text.slice(Math.max(0, start - 48), start)
    };
    const draft = !inFaq && el.closest('[data-plan-step]') && readPlanDraft(history.state);
    if (draft) {
      const {plan, saved, ...setup} = draft;
      note.setup = setup;
    }
    show(existing || note, range.cloneRange());
  }

  function editMark(mark) {
    const note = visibleNotes.find(item => item.id === mark.dataset.highlight);
    if (!note) return;
    const range = document.createRange();
    range.selectNodeContents(mark);
    show(note, range, true);
  }

  function selectWordAt(x, y) {
    if (!window.getSelection()?.isCollapsed) return;
    const caret = document.caretPositionFromPoint?.(x, y);
    const fallback = caret ? null : document.caretRangeFromPoint?.(x, y);
    const node = caret?.offsetNode || fallback?.startContainer;
    if (node?.nodeType !== Node.TEXT_NODE || !canSelect(node)) return;
    const offset = Math.min(caret?.offset ?? fallback.startOffset, node.length - 1);
    const words = node.data.matchAll(/[\p{L}\p{M}\p{N}]+(?:[’'-][\p{L}\p{M}\p{N}]+)*/gu);
    for (const word of words) {
      if (offset < word.index || offset >= word.index + word[0].length) continue;
      const range = document.createRange();
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      return;
    }
  }

  document.addEventListener('selectionchange', followSelection);
  document.addEventListener('pointerdown', event => {
    touchStart = event.pointerType === 'touch' && canSelect(event.target)
      ? { x: event.clientX, y: event.clientY, time: event.timeStamp } : null;
    if (action.contains(event.target)) event.preventDefault();
    else dismiss();
  });
  document.addEventListener('pointercancel', () => { touchStart = null; });
  document.addEventListener('pointerup', () => requestAnimationFrame(followSelection));
  document.addEventListener('click', event => {
    const press = touchStart;
    touchStart = null;
    // Some touch browsers send a click after a long press without selecting a word.
    if (press && event.timeStamp - press.time >= 450 && Math.hypot(event.clientX - press.x, event.clientY - press.y) < 10) {
      requestAnimationFrame(() => selectWordAt(press.x, press.y));
      return;
    }
    const mark = event.target.closest('mark[data-highlight]');
    if (mark && window.getSelection()?.isCollapsed) {
      event.preventDefault();
      editMark(mark);
    }
  });
  document.addEventListener('keydown', event => {
    const mark = event.target.closest('mark[data-highlight]');
    if (mark && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      editMark(mark);
      action.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (!pending || action.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      const restoreFocus = action.contains(document.activeElement);
      dismiss();
      window.getSelection()?.removeAllRanges();
      if (restoreFocus) (isFaq ? faqAnswerTitle : activeContent.querySelector('h1'))?.focus({ preventScroll: true });
    } else if (event.key === 'Tab' && !event.shiftKey && !action.contains(document.activeElement)) {
      event.preventDefault();
      action.focus({ preventScroll: true });
    }
  });
  action.addEventListener('focusout', event => {
    if (event.relatedTarget && !action.contains(event.relatedTarget)) dismiss();
  });
  action.addEventListener('click', () => {
    if (!pending) return;
    const { note, removing } = pending;
    const { id, quote, page, topic, start, anchor, section, context, plan, setup } = note;
    const value = removing ? null : { quote, topic, start, anchor, section, context, plan, setup, updated: Date.now() };
    const feedback = page ? toast : faqMarkFeedback;
    if (!updateFaqStorage(faqHighlightPrefix + id, value, feedback)) return;
    const restoreFocus = action.contains(document.activeElement);
    window.getSelection()?.removeAllRanges();
    refresh();
    if (isDashboard) renderDashboardFaqs();
    feedback.textContent = removing ? copy().faqHighlightRemoved : copy().faqHighlightSaved;
    if (page) {
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toast.textContent = ''; }, 3200);
    }
    if (!removing) dashboardLink.href = '?page=dashboard#dashboard-highlight-' + id;
    if (restoreFocus) (document.querySelector(`[data-highlight="${id}"]`) || faqAnswerTitle).focus({ preventScroll: true });
  });
  window.addEventListener('resize', positionAction);
  window.addEventListener('scroll', positionAction, { passive: true });
  window.visualViewport?.addEventListener('resize', positionAction);
  window.visualViewport?.addEventListener('scroll', positionAction);
  window.addEventListener('storage', event => {
    if (event.key && !event.key.startsWith(faqHighlightPrefix)) return;
    // Leave an in-progress text selection intact when another tab saves a quote.
    if (pending) deferredRefresh = true;
    else paint();
  });
  return { refresh };
}

const faqHighlighter = initializeHighlighter();
window.addEventListener('pageshow', event => { if (event.persisted) faqHighlighter.refresh(); });
if (isFaq) {
  initializeFaqSuggestionForm();
  faqTopicSelect.addEventListener('change', () => {
    renderFaqQuestions('');
    updateFaqSelection();
  });
  faqQuestionSelect.addEventListener('change', updateFaqSelection);
}

const checklist = new Map();
const guideBody = document.querySelector('#guide-body');
const dashboardChecklists = document.querySelector('#dashboard-checklist-list');
const checklistPrefix = 'mobility-checklist-';
const guideDatePrefix = 'mobility-guide-dates-';
const calendarEntryPrefix = 'mobility-calendar-event-';
const defaultReminderTime = '08:30';
const eventDialog = document.querySelector('#calendar-event-dialog');
const minGuideDate = '1900-01-01';
const maxGuideDate = '2100-12-31';
const guideDates = { renew: loadGuideDates('renew'), exit: loadGuideDates('exit') };
const guideCalendarViews = { renew: {}, exit: {} };
const vietnamDate = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' });
const dayInMs = 86_400_000;
const calendarHost = document.querySelector('#dashboard-calendar');
let calendarTopic = guidePages.get(pageUrl.searchParams.get('topic')) || guidePages.get(legacyPages[legacyTool?.[1]]) || 'renew';
const linkedCalendarDay = pageUrl.searchParams.get('date');
if (isDashboard && validGuideDate(linkedCalendarDay)) {
  guideCalendarViews[calendarTopic] = {
    month: linkedCalendarDay.slice(0, 7), focusDay: linkedCalendarDay, selectedDay: linkedCalendarDay, eventId: pageUrl.searchParams.get('event')
  };
}

function validGuideDate(date) {
  return typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
    && date >= minGuideDate && date <= maxGuideDate && Number.isFinite(Date.parse(date))
    && new Date(date).toISOString().slice(0, 10) === date;
}

function loadGuideDates(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(guideDatePrefix + key));
    return Object.fromEntries(guidePlanningCopy.en[key].fields
      .map(([field]) => [field, saved?.[field]]).filter(([, date]) => validGuideDate(date)));
  } catch {
    return {};
  }
}

function renderGuidePlanner(key) {
  const planning = guidePlanningCopy[language];
  const { hint, fields } = planning[key];
  const openEditor = calendarHost.querySelector(`[data-guide-date-editor="${key}"]`)?.open ?? false;
  const renderFields = dateFields => dateFields.map(([name, label]) => `
    <label for="guide-date-${name}">${label}</label>
    <input type="date" id="guide-date-${name}" data-guide-date="${name}" min="${minGuideDate}" max="${maxGuideDate}">`).join('');
  return `
    <section class="guide-planner nav-target" id="${guides[key].id}-calendar" aria-labelledby="guide-planner-title">
      <h2 id="guide-planner-title">${icon('calendar')} ${planning.title}</h2>
      <p class="guide-calendar-intro">${planning.introduction}</p>
      <div id="guide-calendar"></div>
      <p class="calendar-event-status" role="status" aria-atomic="true"></p>
      <details class="guide-date-editor" data-guide-date-editor="${key}" ${openEditor ? 'open' : ''}>
        <summary>${planning.editDates}</summary>
        <p>${hint}</p>
        ${renderFields(fields)}
      </details>
      <div class="guide-planner-result" id="guide-planner-result" role="status" aria-atomic="true"></div>
      <p class="guide-local-save">${planning.localSave}</p>
    </section>`;
}

function formatGuideDate(date, options) {
  return new Intl.DateTimeFormat(language === 'vi' ? 'vi-VN' : 'en-GB', { ...options, timeZone: 'UTC' }).format(date);
}

function guideDerivedDates(key, dates) {
  if (key === 'renew') return { filingStart: Date.parse(dates.permitExpiry) - 90 * dayInMs };
  const limits = [Date.parse(dates.lastDay) + 15 * dayInMs, Date.parse(dates.visaExpiry) - dayInMs].filter(Number.isFinite);
  return { latestFlight: limits.length ? Math.min(...limits) : NaN };
}

function calendarEntries(topic) {
  const prefix = calendarEntryPrefix + topic + '-';
  const entries = new Map();
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix)) continue;
      try {
        const entry = JSON.parse(localStorage.getItem(key));
        if (entry && typeof entry === 'object') entries.set(key.slice(prefix.length), entry);
      } catch { /* Skip an unreadable entry without losing the rest of the calendar. */ }
    }
  } catch { /* Key dates and saved plans can still be displayed. */ }
  return entries;
}

function guideMilestones(key, dates = guideDates[key]) {
  const { fields } = guidePlanningCopy[language][key];
  const labels = guidePlanningCopy[language].calendar.events;
  const entries = [...fields.map(([name]) => [name, dates[name]]),
    ...Object.entries(guideDerivedDates(key, dates)).filter(([, date]) => Number.isFinite(date))
      .map(([name, date]) => [name, new Date(date).toISOString().slice(0, 10)])];
  const events = entries.filter(([, date]) => validGuideDate(date)).map(([name,date]) => ({
    id: 'date-' + name, date, title: labels[name], category: { flight: 'travel', emailCheck: 'document' }[name] || 'deadline'
  }));
  const saved = loadSavedPlan(key);
  if (saved?.topic === key && saved.timeline) {
    for (const row of timelineRows(saved)) {
      if (row.done || (row.id === 'milestone' && dates[saved.dateKind] === row.date)) continue;
      if (events.some(event => event.date === row.date && event.title === row.title)) continue;
      const category = { clinic: 'appointment', flight: 'travel', milestone: 'deadline' }[row.id] || 'document';
      events.push({ id: 'plan-' + saved.uid + '-' + row.id, date: row.date, title: row.title, category });
    }
  }
  const stored = calendarEntries(key);
  for (const [id, entry] of stored) {
    if (/^user-[a-f0-9-]{36}$/i.test(id) && validGuideDate(entry.date) && typeof entry.title === 'string' && entry.title.trim()) {
      events.push({ id, date: entry.date, title: entry.title.slice(0,160), category: 'personal' });
    }
  }
  const categories = guidePlanningCopy.en.calendar.categories;
  return events.filter(event => stored.get(event.id)?.hiddenDate !== event.date).map(event => {
    const entry = stored.get(event.id);
    const category = entry && Object.hasOwn(categories, entry.category) ? entry.category : event.category;
    const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(entry?.time) ? entry.time : defaultReminderTime;
    return { ...event, category, time };
  }).sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

function reminderUrl(provider, { date, title, time }, description) {
  const outlook = provider === 'Outlook';
  const url = new URL(outlook
    ? 'https://outlook.office.com/calendar/0/deeplink/compose'
    : 'https://calendar.google.com/calendar/render');
  const start = new Date(date + 'T' + time + ':00+07:00');
  const utc = value => value.toISOString().replace('.000Z', 'Z');
  const startdt = utc(start);
  const enddt = utc(new Date(start.getTime() + 3_600_000));
  Object.entries(outlook ? {
    path: '/calendar/action/compose', rru: 'addevent', subject: title, body: description, startdt, enddt
  } : {
    action: 'TEMPLATE', text: title, details: description, ctz: 'Asia/Ho_Chi_Minh',
    dates: (startdt + '/' + enddt).replace(/[-:]/g, '')
  }).forEach(([key, value]) => url.searchParams.set(key, value));
  return url.href.replaceAll('&', '&amp;');
}

function renderGuideCalendar(focusSelector) {
  const calendar = calendarHost.querySelector('#guide-calendar');
  const planning = guidePlanningCopy[language];
  const copy = planning.calendar;
  const view = guideCalendarViews[calendarTopic];
  const today = vietnamDate.format();
  const month = view.month ?? today.slice(0, 7);
  const monthStart = Date.parse(month + '-01');
  const [year, monthNumber] = month.split('-').map(Number);
  const monthLength = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const firstWeekday = (new Date(monthStart).getUTCDay() + 6) % 7;
  const selectedDay = view.selectedDay;
  const fieldsToSet = selectedDay ? planning[calendarTopic].fields.filter(([field]) => guideDates[calendarTopic][field] !== selectedDay) : [];
  const monthEvents = guideMilestones(calendarTopic).filter(event => event.date.startsWith(month));
  const visibleEvents = selectedDay ? monthEvents.filter(event => event.date === selectedDay) : monthEvents;
  const selected = visibleEvents.find(event => event.id === view.eventId) || visibleEvents[0];
  view.eventId = selected?.id;
  const focusDay = view.focusDay ?? (today.startsWith(month) ? today : month + '-01');
  const cells = Array.from({ length: firstWeekday + monthLength }, (_, index) => {
    if (index < firstWeekday) return '<td></td>';
    const day = index - firstWeekday + 1;
    const date = month + '-' + String(day).padStart(2, '0');
    const dayEvents = monthEvents.filter(event => event.date === date);
    const eventCount = dayEvents.length;
    const dots = [...new Set(dayEvents.map(event => event.category))].map(category =>
      `<i class="event-dot" data-category="${category}"></i>`).join('');
    const label = formatGuideDate(Date.parse(date), { dateStyle: 'full' });
    return `<td><button type="button" class="guide-calendar-day" data-calendar-day="${date}"
      aria-label="${label}${eventCount ? ' · ' + copy.eventCount(eventCount) : ''}"
      aria-pressed="${date === selectedDay}" ${date === today ? 'aria-current="date"' : ''}
      tabindex="${date === focusDay ? '0' : '-1'}">${day}${dots ? `<span class="day-dots" aria-hidden="true">${dots}</span>` : ''}</button></td>`;
  });
  while (cells.length % 7) cells.push('<td></td>');
  const weeks = Array.from({ length: cells.length / 7 }, (_, index) =>
    '<tr>' + cells.slice(index * 7, index * 7 + 7).join('') + '</tr>');
  const monday = Date.UTC(2024, 0, 1);
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const date = monday + index * dayInMs;
    return `<th scope="col" aria-label="${formatGuideDate(date, { weekday: 'long' })}">${formatGuideDate(date, { weekday: 'short' })}</th>`;
  });
  calendar.innerHTML = `
    <div class="guide-calendar-month">
      <div class="guide-calendar-heading">
        <h3 id="guide-calendar-month-title">${formatGuideDate(monthStart, { month: 'long', year: 'numeric' })}</h3>
        <div class="guide-calendar-navigation">
          <button type="button" data-calendar-action="previous" aria-label="${copy.previous}" ${month === minGuideDate.slice(0, 7) ? 'disabled' : ''}><span aria-hidden="true">‹</span></button>
          <button type="button" data-calendar-action="next" aria-label="${copy.next}" ${month === maxGuideDate.slice(0, 7) ? 'disabled' : ''}><span aria-hidden="true">›</span></button>
        </div>
      </div>
      <table aria-labelledby="guide-calendar-month-title"><thead><tr>${weekdays.join('')}</tr></thead><tbody>${weeks.join('')}</tbody></table>
      <div class="calendar-month-actions">
        <button type="button" class="guide-calendar-link" data-calendar-action="today">${copy.today}</button>
        <button type="button" class="event-add" data-event-action="add" aria-haspopup="dialog"><span aria-hidden="true">+</span> ${copy.add}</button>
      </div>
    </div>
    <section class="guide-calendar-events" aria-labelledby="guide-calendar-events-title">
      <div class="guide-calendar-events-heading">
        <h3 id="guide-calendar-events-title">${selectedDay ? formatGuideDate(Date.parse(selectedDay), { dateStyle: 'full' }) : copy.monthList}</h3>
        ${selectedDay ? `<button type="button" class="guide-calendar-link" data-calendar-action="month">${copy.showMonth}</button>` : ''}
      </div>
      ${selected ? `
        <ul>${visibleEvents.map(event => `
          <li><button type="button" class="calendar-event-row" data-select-event="${event.id}" aria-pressed="${event.id === selected.id}">
            <i class="event-dot" data-category="${event.category}" aria-hidden="true"></i>
            <span><strong>${escapeTimelineText(event.title)}</strong><small>${copy.categories[event.category]}</small></span>
            <time datetime="${event.date}T${event.time}:00+07:00">${formatGuideDate(Date.parse(event.date), { day:'numeric', month:'short' })}<br>${event.time}</time>
          </button></li>`).join('')}</ul>
        <div class="calendar-selection">
          <strong>${copy.selected} · ${escapeTimelineText(selected.title)}</strong>
          <div class="guide-calendar-reminders" role="group" aria-label="${copy.exportLabel}">
            ${['Outlook', 'Google'].map(provider => `<a href="${reminderUrl(provider, selected, copy.reminderDescription)}" target="_blank" rel="noopener noreferrer"
                aria-label="${escapeTimelineText(copy.addReminder(provider, selected.title))}">${provider}</a>`).join('')}
            <button type="button" class="guide-calendar-link" data-event-action="edit" aria-haspopup="dialog">${copy.edit}</button>
          </div>
          <p class="guide-calendar-reminder-note">${copy.reminderNote}</p>
        </div>` : `<p>${selectedDay ? copy.emptyDay : copy.emptyMonth}</p>`}
      ${fieldsToSet.length ? `<details class="guide-date-editor"><summary>${copy.milestoneSettings}</summary>
        <form id="guide-calendar-set-date-form" class="guide-calendar-set-date">
        <label for="guide-calendar-set-date">${copy.setDate}</label>
        <select id="guide-calendar-set-date" name="milestone" required>
          <option value="">${copy.chooseDateType}</option>
          ${fieldsToSet.map(([field]) => {
            const previous = Date.parse(guideDates[calendarTopic][field]);
            const suffix = Number.isFinite(previous) ? ' (' + formatGuideDate(previous, { dateStyle: 'medium' }) + ')' : '';
            return `<option value="${field}">${copy.events[field]}${suffix}</option>`;
          }).join('')}
        </select>
        <button class="button qa-link" type="submit">${copy.saveDate}</button>
      </form></details>` : ''}
    </section>`;
  if (focusSelector) {
    const target = calendar.querySelector(focusSelector);
    (target && !target.disabled ? target : calendar.querySelector('[data-calendar-day][tabindex="0"]'))
      ?.focus({ preventScroll: true });
  }
}

function updateGuidePlanner() {
  const dates = guideDates[calendarTopic];
  const planning = guidePlanningCopy[language];
  const today = Date.parse(vietnamDate.format());
  const formatDate = date => formatGuideDate(date, { dateStyle: 'medium' });
  const { filingStart, latestFlight } = guideDerivedDates(calendarTopic, dates);
  const notes = [];
  if (calendarTopic === 'renew') {
    const expiry = Date.parse(dates.permitExpiry);
    if (Number.isFinite(expiry)) {
      const daysLeft = (expiry - today) / dayInMs;
      if (daysLeft > 90) notes.push(planning.renewalEarly(formatDate(filingStart)));
      else if (daysLeft <= 0) notes.push(planning.renewalExpired);
      else if (daysLeft <= 21) notes.push(planning.renewalSoon);
      else notes.push(planning.renewalOpen);
    }
  } else {
    const flight = Date.parse(dates.flight);
    const lastDay = Date.parse(dates.lastDay);
    if (Number.isFinite(latestFlight)) notes.push(planning.departureLimit(formatDate(latestFlight)));
    if (Number.isFinite(flight)) {
      if (flight < today) notes.push(planning.flightPast);
      else if (flight < lastDay) notes.push(planning.flightBeforeWork);
      else if (!Number.isFinite(latestFlight)) notes.push(planning.flightNeedsDates);
      else notes.push(flight > latestFlight ? planning.flightLate : planning.flightMatches);
    }
  }
  const result = calendarHost.querySelector('#guide-planner-result');
  result.replaceChildren(...notes.map(note => {
    const paragraph = document.createElement('p');
    paragraph.textContent = note;
    return paragraph;
  }));
}

function documentChecked(id, legacyId) {
  if (checklist.has(id)) return checklist.get(id);
  try {
    const saved = localStorage.getItem(checklistPrefix + id);
    if (saved !== null) return saved === '1';
    const previous = !dataRevision ? sessionStorage.getItem(checklistPrefix + legacyId) : null;
    if (previous === null) return false;
    const ready = previous === '1';
    checklist.set(id, ready);
    localStorage.setItem(checklistPrefix + id, ready ? '1' : '0');
    return ready;
  } catch {
    return checklist.get(id) ?? false;
  }
}

function renderChecklist(key, guideId) {
  const documents = guidePlanningCopy[language].documents;
  const sourceLink = sourceKey => {
    const source = checklistSources[sourceKey];
    const url = language === 'vi' && source.viUrl ? source.viUrl : source.url;
    const href = url.startsWith('#') ? guideRoutes[key] + url : url;
    return `<a href="${href}">${source[language]}</a>`;
  };
  const groups = new Map();
  guideChecklists[key].forEach((item, index) => {
    if (!groups.has(item.group)) groups.set(item.group, []);
    const [title, ...points] = item[language];
    const docId = `${key}-${item.id}`;
    const entryId = `${guideId}-doc-${item.id}`;
    const actions = item.actions ?? [];
    const sources = (item.sources ?? []).filter(source => !actions.includes(source)).map(sourceLink).join('');
    groups.get(item.group).push(`
      <li class="document-entry nav-target" id="${entryId}" data-pending-group="${guideId}-documents-${item.group}" data-order="${index}">
        <span class="document-icon">${icon(item.icon)}</span>
        <div class="document-entry-main">
          <details class="document-requirements" id="${entryId}-requirements">
            <summary aria-labelledby="${entryId}-title" aria-describedby="${entryId}-caption">
              <span class="document-name" id="${entryId}-title">${title}</span>
              <span class="document-caption" id="${entryId}-caption">${item.caption[language]}</span>
            </summary>
            <div class="document-entry-text">${points.map(point => `<p>${point}</p>`).join('')}</div>
            ${sources ? `<div class="sources document-entry-links">${sources}</div>` : ''}
          </details>
          ${actions.length ? `<div class="document-actions">${actions.map(sourceLink).join('')}</div>` : ''}
        </div>
        <label class="document-ready"><input type="checkbox" data-doc="${docId}" aria-labelledby="${entryId}-ready ${entryId}-title"
          ${documentChecked(docId, `${key}-${index}`) ? 'checked' : ''}><span id="${entryId}-ready">${documents.ready}</span></label>
      </li>`);
  });
  const pendingGroups = Array.from(groups, ([group, entries]) => {
    const [groupTitle, hint] = documents.groups[group];
    return `<section class="document-group nav-target" id="${guideId}-documents-${group}" aria-labelledby="${guideId}-documents-${group}-title">
      <h3 id="${guideId}-documents-${group}-title">${groupTitle}</h3>
      <p>${hint}</p>
      <ul class="document-checklist">${entries.join('')}</ul>
    </section>`;
  }).join('');
  return `<a class="completed-jump" data-completed-jump href="#${guideId}-completed" hidden>${documents.viewCompleted}</a>
    <p data-checklist-finished hidden>${documents.allReady}</p>
    ${pendingGroups}
    <section class="document-group completed-documents nav-target" id="${guideId}-completed" aria-labelledby="${guideId}-completed-title" hidden>
      <h3 id="${guideId}-completed-title">${documents.completed}</h3>
      <p>${documents.undoHint}</p>
      <ul class="document-checklist" data-completed-list></ul>
    </section>`;
}

function updateChecklist(card, changedInput) {
  const items = Array.from(card.querySelectorAll('[data-doc]'));
  const completedList = card.querySelector('[data-completed-list]');
  // Keep keyboard users at the next task in the list they were working through.
  let nextFocus;
  const keyboardFocus = changedInput?.matches(':focus-visible');
  if (changedInput && changedInput === document.activeElement) {
    const peers = items.filter(input => input === changedInput || input.checked !== changedInput.checked);
    const index = peers.indexOf(changedInput);
    nextFocus = peers[index + 1] || peers[index - 1] || changedInput;
  }
  for (const input of changedInput ? [changedInput] : items) {
    const row = input.closest('.document-entry');
    const list = input.checked ? completedList : document.getElementById(row.dataset.pendingGroup).querySelector('ul');
    if (row.parentElement === list) continue;
    const following = Array.from(list.children).find(other => Number(other.dataset.order) > Number(row.dataset.order));
    list.insertBefore(row, following || null);
  }
  for (const group of card.querySelectorAll('.document-group')) {
    group.hidden = !group.querySelector('.document-entry');
  }
  const ready = completedList.childElementCount;
  card.querySelector('[data-completed-jump]').hidden = ready === 0 || ready === items.length;
  card.querySelector('[data-checklist-finished]').hidden = ready !== items.length;
  card.querySelector('[data-ready-count]').textContent = guidePlanningCopy[language].documents.progress(ready, items.length);
  card.querySelector('progress').value = ready;
  nextFocus?.focus({ preventScroll: !keyboardFocus });
}

function renderGuideSelection() {
  for (const link of guidePage.querySelectorAll('[data-guide-option]')) {
    if (link.dataset.guideOption === activeGuide) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  renderGuide(activeGuide);
}

if (isGuidePage) {
  guidePage.addEventListener('click', event => {
    const link = event.target.closest('[data-guide-option]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (activeGuide === link.dataset.guideOption) return;
    history.pushState(null, '', link.href);
    activeGuide = link.dataset.guideOption;
    renderGuideSelection();
    faqHighlighter.refresh();
    link.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  window.addEventListener('popstate', () => {
    const guide = guideFromUrl(new URL(location.href));
    if (guide === activeGuide) return;
    activeGuide = guide;
    renderGuideSelection();
    faqHighlighter.refresh();
    if (location.hash) requestAnimationFrame(() => revealDestination()?.scrollIntoView());
  });
}

function guideStepId(guide, index) {
  return `${guide.id}-step-${guide.stageDetails[index].previousStep}`;
}

function renderHomeJourneys() {
  const t = copy();
  document.querySelector('#home-journey-list').innerHTML = Object.entries(homeJourneys[language]).map(([key, journey]) => {
    const guide = guides[key];
    const url = guideRoutes[key];
    return `
      <section class="home-journey" aria-labelledby="home-journey-${key}">
        <div class="home-journey-heading">
          <h3 id="home-journey-${key}">${journey.title}</h3>
          <a class="staff-portal-link" href="${url}#${guide.id}-steps">
            ${key === 'renew' ? t.guideOpenRenewal : t.guideOpenDeparture} ${icon('arrow')}
          </a>
        </div>
        <ol class="home-journey-steps">
          ${journey.steps.map(([title, summary], index) => `
            <li><a href="${url}#${guideStepId(guide, index)}">
              <span class="home-journey-icon">${icon(guide.stageDetails[index].symbol)}</span>
              <span class="home-journey-step-number">${t.guideStepNumber(index + 1)}</span>
              <strong>${title}</strong>
              <span class="home-journey-summary">${summary}</span>
            </a></li>`).join('')}
        </ol>
      </section>`;
  }).join('');
}

function guideReferences(keys) {
  return `<div class="sources guide-references">${keys.map(key => {
    const source = discoverySources[key];
    return `<a href="${source.url}">${source[language]}</a>`;
  }).join('')}</div>`;
}

function renderGuide(key) {
  const t = copy();
  const guide = language === 'en' ? { ...guides[key], ...englishGuides[key] } : guides[key];
  const text = discoveryCopy[language];
  const article = text[key];
  const id = guide.id;
  const chapterNames = homeJourneys[language][key].steps;
  const sections = [
    ['#' + id + '-steps', article.overview],
    ...(key === 'exit' ? [['#' + id + '-entry', text.arrivalTitle]] : []),
    ['#' + id + '-offices', text.offices],
    ...(key === 'renew' ? [['#' + id + '-clinics', text.clinicTitle]] : []),
    [`?page=dashboard&amp;topic=${legacyPages[id]}#${id}-checklist`, t.checklist],
    ['#' + id + '-notes', t.guideRemindersTitle]
  ];
  document.title = article.title + ' | Global Mobility';
  guideBody.innerHTML = `
    <article id="${id}" class="discover-article">
      <figure class="discover-video" aria-labelledby="guide-page-title">
        <div class="discover-video-label">${icon('video')} ${text.poster}</div>
        <figcaption><h2 id="guide-page-title">${article.title}</h2><span>${text.upcoming}</span></figcaption>
      </figure>
      <div class="guide-reading-layout">
        <nav class="guide-contents" aria-label="${text.contents}">
          <strong>${text.contents}</strong>
          ${sections.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}
          <a class="guide-dashboard-link" href="${calendarHref(key)}">${icon('calendar')} ${t.planOpenCalendar}</a>
        </nav>
        <div class="guide-reading">
          <section class="guide-overview nav-target" id="${id}-steps">
            <h2>${article.overview}</h2><p>${article.intro}</p>
          </section>
          <section class="guide-box guide-instructions" aria-labelledby="guide-instructions-title">
            <h2 id="guide-instructions-title">${article.instructionsTitle}</h2>
            ${guide.steps.map(([, detail, preparation], index) => `
              <section class="guide-stage nav-target" id="${guideStepId(guide, index)}" data-guide-step-panel="${index}">
                <div class="guide-stage-heading"><span class="guide-number" aria-label="${t.guideStepNumber(index + 1)}">${index + 1}</span><h3>${chapterNames[index][0]}</h3></div>
                <div class="guide-stage-body">
                  <p>${detail}</p>${preparation ? `<p class="nav-target" id="${id}-step-2">${preparation}</p>` : ''}
                </div>
                ${guideReferences(article.links[index])}
              </section>`).join('')}
            <a class="button red rounded-action guide-plan-action" href="?page=plan&amp;topic=${legacyPages[id]}">${icon('plan-assistant')} Plan with AI ${icon('arrow')}</a>
          </section>
          ${key === 'exit' ? `<section class="guide-box guide-entry nav-target" id="${id}-entry">
            <h2>${text.arrivalTitle}</h2>
            ${text.arrival.map(([title, body, sources]) => `<section class="guide-entry-step"><h3>${title}</h3><p>${body}</p>${guideReferences(sources)}</section>`).join('')}
          </section>` : ''}
          <section class="guide-box guide-offices nav-target" id="${id}-offices">
            <h2>${text.offices}</h2>
            <section class="guide-office-topic">
              <h3>${text.civilTitle}</h3>
              <ol class="guide-counter-steps">${text.civilSteps.map(item => `<li>${item}</li>`).join('')}</ol>
              <p>${text.civilAbroad}</p>${guideReferences(['civil', 'counter'])}
            </section>
            <section class="guide-office-topic">
              <h3>${text.immigrationTitle}</h3><p>${text.immigrationText}</p>${guideReferences(['trc', 'immigration'])}
            </section>
          </section>
          ${key === 'renew' ? `<section class="guide-box guide-clinics nav-target" id="${id}-clinics">
            <h2>${text.clinicTitle}</h2><p>${text.clinicIntro}</p>
            <ul>${text.clinics.map(([name, places, links]) => `<li><strong>${name}</strong>
              ${places.map(place => `<p>${mapAddress(place, language)}</p>`).join('')}
              ${guideReferences(links)}</li>`).join('')}</ul>
          </section>` : ''}
          <section class="guide-box guide-notice nav-target" id="${id}-notes">
            <h2>${t.guideRemindersTitle}</h2>
            <ul class="guide-reminders">${guide.reminders.map(([symbol, line]) => `<li>${icon(symbol)} <span>${line}</span></li>`).join('')}</ul>
            <div class="guide-duration nav-target" id="${id}-timing"><h3>${t.timing}</h3><p>${guide.timing}</p>
              ${guideReferences(key === 'renew' ? ['permit', 'trc'] : ['immigration'])}
            </div>
          </section>
        </div>
      </div>
    </article>`;
}

function saveGuideDate(guideDate, value, keepSelectedDay = false) {
  const dates = guideDates[calendarTopic];
  if (validGuideDate(value)) {
    dates[guideDate] = value;
    guideCalendarViews[calendarTopic] = {
      month: value.slice(0, 7), focusDay: value, selectedDay: keepSelectedDay ? value : undefined
    };
  } else {
    delete dates[guideDate];
  }
  try {
    localStorage.setItem(guideDatePrefix + calendarTopic, JSON.stringify(dates));
    const preferenceKey = calendarEntryPrefix + calendarTopic + '-date-' + guideDate;
    const preference = JSON.parse(localStorage.getItem(preferenceKey));
    if (value && preference?.hiddenDate === value) {
      delete preference.hiddenDate;
      localStorage.setItem(preferenceKey, JSON.stringify(preference));
    }
    calendarHost.querySelector(`[data-guide-date="${guideDate}"]`).defaultValue = dates[guideDate] || '';
  } catch {
    // The plan still works within this page when storage is unavailable.
  }
  renderUpcomingDates();
  updateGuidePlanner();
  renderGuideCalendar(keepSelectedDay ? `[data-calendar-day="${value}"]` : undefined);
}

calendarHost.addEventListener('input', event => {
  const { guideDate } = event.target.dataset;
  if (!guideDate || !event.target.validity.valid) return;
  saveGuideDate(guideDate, event.target.value);
});

calendarHost.addEventListener('submit', event => {
  if (event.target.id !== 'guide-calendar-set-date-form') return;
  event.preventDefault();
  const milestone = event.target.elements.milestone.value;
  const field = calendarHost.querySelector(`#guide-date-${milestone}`);
  const date = guideCalendarViews[calendarTopic].selectedDay;
  if (field && validGuideDate(date)) {
    field.value = date;
    saveGuideDate(field.dataset.guideDate, date, true);
  }
});

dashboardChecklists.addEventListener('change', event => {
  const { doc } = event.target.dataset;
  if (!doc) return;
  checklist.set(doc, event.target.checked);
  try {
    localStorage.setItem(checklistPrefix + doc, event.target.checked ? '1' : '0');
    event.target.defaultChecked = event.target.checked;
  } catch {
    // The checklist can still be used on this page when storage is restricted.
  }
  updateChecklist(event.target.closest('.dashboard-checklist'), event.target);
});

function openCalendarEventEditor(editing) {
  const calendarCopy = guidePlanningCopy[language].calendar;
  const view = guideCalendarViews[calendarTopic];
  const entry = editing ? guideMilestones(calendarTopic).find(event => event.id === view.eventId) : null;
  if (editing && !entry) return;
  const personal = !entry || entry.id.startsWith('user-');
  const date = entry?.date || view.selectedDay || view.focusDay ||
    (view.month && view.month !== vietnamDate.format().slice(0,7) ? view.month + '-01' : vietnamDate.format());
  eventDialog.innerHTML = `
    <h2 id="calendar-event-heading">${editing ? calendarCopy.edit : calendarCopy.add}</h2>
    <form>
      <label for="event-title">${calendarCopy.title}</label>
      <input id="event-title" name="title" type="text" maxlength="160" required ${personal ? 'autofocus' : 'readonly'}>
      <div class="event-schedule">
        <div><label for="event-date">${calendarCopy.date}</label>
          <input id="event-date" name="date" type="date" min="${minGuideDate}" max="${maxGuideDate}" required ${personal ? '' : 'readonly'}></div>
        <div><label for="event-time">${calendarCopy.time}</label>
          <input id="event-time" name="time" type="time" required ${personal ? '' : 'autofocus'}></div>
      </div>
      ${personal ? '' : `<p class="event-source-hint">${calendarCopy.sourceHint}</p>`}
      <fieldset><legend>${calendarCopy.category}</legend>
        <div class="event-categories">${Object.entries(calendarCopy.categories).map(([key,name]) => `
          <label><input type="radio" name="category" value="${key}" ${key === (entry?.category || 'personal') ? 'checked' : ''}>
            <i class="event-dot" data-category="${key}" aria-hidden="true"></i>${name}</label>`).join('')}</div>
      </fieldset>
      <div class="event-dialog-actions">
        <button class="button qa-link" type="submit">${calendarCopy.save}</button>
        <button class="faq-action" type="button" data-event-cancel>${calendarCopy.cancel}</button>
      </div>
      ${editing ? `<button type="button" class="event-remove-link" data-event-delete>${calendarCopy.remove}</button>` : ''}
    </form>
    <div data-event-confirmation hidden>
      <p class="event-delete-name"></p>
      ${personal ? '' : `<p>${calendarCopy.sourceRemove}</p>`}
      <div class="event-dialog-actions">
        <button type="button" class="faq-action" data-event-keep>${calendarCopy.keep}</button>
        <button type="button" class="button red" data-event-confirm>${calendarCopy.confirmRemove}</button>
      </div>
    </div>
    <p role="alert" class="event-error"></p>`;
  const form = eventDialog.querySelector('form');
  const fields = form.elements;
  fields.title.value = entry?.title || '';
  fields.date.value = date;
  fields.time.value = entry?.time || defaultReminderTime;
  fields.title.oninput = () => fields.title.setCustomValidity('');
  const error = eventDialog.querySelector('.event-error');
  const heading = eventDialog.querySelector('h2');
  const confirmation = eventDialog.querySelector('[data-event-confirmation]');
  const remove = eventDialog.querySelector('[data-event-delete]');
  function commit(deleting) {
    if (refreshAfterExternalReset()) return;
    const current = entry && guideMilestones(calendarTopic).find(event => event.id === entry.id);
    if (entry && (!current || ['title','date','category','time'].some(key => entry[key] !== current[key]))) {
      error.textContent = calendarCopy.missing;
      return;
    }
    let id = entry?.id;
    try {
      id ||= 'user-' + crypto.randomUUID();
      const key = calendarEntryPrefix + calendarTopic + '-' + id;
      if (deleting && personal) localStorage.removeItem(key);
      else {
        const record = { category: fields.category.value, time: fields.time.value };
        if (deleting) Object.assign(record, { hiddenDate: entry.date, category: entry.category, time: entry.time });
        else if (personal) Object.assign(record, { title: fields.title.value.trim(), date: fields.date.value });
        localStorage.setItem(key, JSON.stringify(record));
      }
    } catch {
      error.textContent = calendarCopy.saveError;
      return;
    }
    eventDialog.close();
    const savedDate = fields.date.value;
    if (!deleting) {
      guideCalendarViews[calendarTopic] = {
        month: savedDate.slice(0,7), focusDay: savedDate,
        selectedDay: view.selectedDay ? savedDate : undefined, eventId: id
      };
    }
    renderGuideCalendar(deleting ? '[data-event-action="add"]' : `[data-select-event="${id}"]`);
    renderUpcomingDates();
    calendarHost.querySelector('.calendar-event-status').textContent = deleting ? calendarCopy.removed : calendarCopy.saved;
  }
  form.onsubmit = event => {
    event.preventDefault();
    if (!fields.title.value.trim()) {
      fields.title.setCustomValidity(calendarCopy.titleNeeded);
      fields.title.reportValidity();
      return;
    }
    commit(false);
  };
  form.querySelector('[data-event-cancel]').onclick = () => eventDialog.close();
  if (remove) {
    remove.onclick = () => {
      form.hidden = true;
      confirmation.hidden = false;
      error.textContent = '';
      heading.textContent = calendarCopy.deleteTitle;
      confirmation.querySelector('.event-delete-name').textContent = entry.title;
      confirmation.querySelector('[data-event-keep]').focus();
    };
    confirmation.querySelector('[data-event-keep]').onclick = () => {
      form.hidden = false;
      confirmation.hidden = true;
      heading.textContent = calendarCopy.edit;
      error.textContent = '';
      remove.focus();
    };
    confirmation.querySelector('[data-event-confirm]').onclick = () => commit(true);
  }
  eventDialog.showModal();
}

calendarHost.addEventListener('click', event => {
  const option = event.target.closest('[data-select-event]');
  if (option) {
    guideCalendarViews[calendarTopic].eventId = option.dataset.selectEvent;
    renderGuideCalendar(`[data-select-event="${option.dataset.selectEvent}"]`);
    return;
  }
  const action = event.target.closest('[data-event-action]');
  if (action) {
    openCalendarEventEditor(action.dataset.eventAction === 'edit');
    return;
  }
  const button = event.target.closest('[data-calendar-day], [data-calendar-action]');
  if (!button) return;
  const { calendarDay, calendarAction } = button.dataset;
  const view = guideCalendarViews[calendarTopic];
  const today = vietnamDate.format();
  if (calendarDay) {
    view.focusDay = calendarDay;
    view.selectedDay = calendarDay;
    renderGuideCalendar(`[data-calendar-day="${calendarDay}"]`);
  } else if (calendarAction === 'month' || calendarAction === 'today') {
    delete view.selectedDay;
    if (calendarAction === 'today') {
      view.month = today.slice(0, 7);
      view.focusDay = today;
    }
    renderGuideCalendar('[data-calendar-day][tabindex="0"]');
  } else {
    const [year, month] = (view.month ?? today.slice(0, 7)).split('-').map(Number);
    const offset = calendarAction === 'next' ? 1 : -1;
    const start = new Date(Date.UTC(year, month - 1 + offset, 1)).toISOString().slice(0, 10);
    if (!validGuideDate(start)) return;
    guideCalendarViews[calendarTopic] = { month: start.slice(0, 7) };
    renderGuideCalendar(`[data-calendar-action="${calendarAction}"]`);
  }
});

calendarHost.addEventListener('keydown', event => {
  const date = event.target.dataset.calendarDay;
  if (!date) return;
  const day = Date.parse(date);
  const weekday = (new Date(day).getUTCDay() + 6) % 7;
  const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -weekday, End: 6 - weekday }[event.key];
  if (!Number.isInteger(offset)) return;
  event.preventDefault();
  const next = new Date(day + offset * dayInMs).toISOString().slice(0, 10);
  if (!validGuideDate(next)) return;
  const view = guideCalendarViews[calendarTopic];
  if (next.slice(0, 7) !== date.slice(0, 7)) delete view.selectedDay;
  view.month = next.slice(0, 7);
  view.focusDay = next;
  renderGuideCalendar(`[data-calendar-day="${next}"]`);
});

const photoDialog = document.querySelector('#photo-dialog');
const photoHeading = photoDialog.querySelector('.consultation-heading');
const photoBody = document.querySelector('#photo-body');
const photoPreviewGuidance = photoDialog.querySelector('.photo-preview-guidance');
const photoVideo = document.querySelector('#photo-video');
const photoFrame = document.querySelector('#photo-frame');
const photoOval = document.querySelector('#photo-oval');
const photoPreview = document.querySelector('#photo-preview');
const photoFormat = document.querySelector('#photo-format');
const photoPassportNote = document.querySelector('#photo-passport-note');
const photoFeedback = document.querySelector('#photo-feedback');
const photoReviewNote = document.querySelector('#photo-review-note');
const photoStageTrial = document.querySelector('#photo-stage-trial');
const photoStageOfficial = document.querySelector('#photo-stage-official');
const photoNextStage = document.querySelector('#photo-next-stage');
const photoPrevStage = document.querySelector('#photo-prev-stage');
const photoStart = document.querySelector('#photo-start');
const photoCapture = document.querySelector('#photo-capture');
const photoDownload = document.querySelector('#photo-download');
const photoRetake = document.querySelector('#photo-retake');
const photoLiveSettings = document.querySelector('#photo-live-settings');
const photoEditor = document.querySelector('#photo-editor');
const photoSmooth = document.querySelector('#photo-smooth');
const photoUnderEye = document.querySelector('#photo-under-eye');
const photoBrows = document.querySelector('#photo-brows');
const photoFreckles = document.querySelector('#photo-freckles');
const photoLipColor = document.querySelector('#photo-lip-color');
const photoLipIntensity = document.querySelector('#photo-lip-intensity');
const photoEditStatus = document.querySelector('#photo-edit-status');
const photoPreparation = document.querySelector('#photo-preparation');
const photoLighting = document.querySelector('#photo-lighting');
const photoAutoFrame = document.querySelector('#photo-auto-frame');
const photoTimer = document.querySelector('#photo-timer');
const photoTimerControl = document.querySelector('#photo-timer-control');
const photoCountdown = document.querySelector('#photo-countdown');
const photoCancelTimer = document.querySelector('#photo-cancel-timer');
const photoTimerStatus = document.querySelector('#photo-timer-status');
const photoBackground = document.querySelector('#photo-background');
const photoBackgroundStatus = document.querySelector('#photo-background-status');
const photoRoomGuide = document.querySelector('#photo-room-guide');
const photoBackgroundPreview = document.querySelector('#photo-background-preview');
let photoStream;
let photoStage = 'trial';
let photoScan;
let photoAttempt = 0;
let photoUrl;
let photoLook;
let photoLandmarker;
let activePhotoLandmarker;
let photoAnalysisFrame;
let photoAnalysisContext;
let photoAnalysisTimestamp = -Infinity;
let photoFramingFace;
let photoLatestFace;
let photoLatestLandmarks;
let photoLightLift = 0;
let photoStableFrames = 0;
let photoCountdownDeadline = 0;
let photoCountdownTimeout;
let photoBackgroundPending = false;
let photoGlassesClassifier;
let photoGlassesSession;
let photoHairClassifier;
let photoHairSession;
let photoEarChecker;
let photoEarSession;
let photoVision;
let photoSegmenter;
let activePhotoSegmenter;
let photoBackgroundScan;
let photoBackgroundAttempt = 0;
let photoRoomGuideSession;
let photoMaskCanvas;
let photoMaskPixels;
let photoMaskWorkspace;
const photoAngleGuidance = new Set(['photoCameraTooLow', 'photoCameraTooHigh']);
const photoGuidance = new Set([
  ...photoAngleGuidance,
  'photoMissing', 'photoMultiple', 'photoStraight', 'photoLookLens', 'photoEyesVisible', 'photoHairCovered',
  'photoGlasses', 'photoCloser', 'photoFarther', 'photoCenter', 'photoTrialFrame', 'photoStageOfficialHint',
  'photoPassportEars', 'photoEarsUnavailable', 'photoManual', 'photoDenied', 'photoNoCamera', 'photoSaveError'
]);

function setPhotoFeedback(key) {
  const review = key === 'photoReview';
  const message = key === 'photoReady' && photoStage === 'trial' ? 'photoTrialReady' : key;
  const text = message ? copy()[message] : '';
  const liveText = review ? '' : text;
  if (photoFeedback.textContent !== liveText) photoFeedback.textContent = liveText;
  photoFeedback.classList.toggle('photo-feedback-guidance', photoGuidance.has(key));
  photoFeedback.classList.toggle('photo-feedback-ready', key === 'photoReady');
  photoReviewNote.hidden = !review;
  if (review) photoReviewNote.textContent = text;
  photoFrame.classList.toggle('photo-aligned', key === 'photoReady');
}

function updatePhotoMode() {
  const trial = photoStage === 'trial';
  const trialReview = trial && !photoPreview.hidden;
  const current = trial ? photoStageTrial : photoStageOfficial;
  const other = trial ? photoStageOfficial : photoStageTrial;
  photoDialog.dataset.photoStage = photoStage;
  const feedbackParent = trial ? photoPreviewGuidance : photoHeading;
  if (photoFeedback.parentElement !== feedbackParent) {
    if (trial) photoPreviewGuidance.prepend(photoFeedback);
    else photoHeading.append(photoFeedback);
  }
  current.setAttribute('aria-current', 'step');
  other.removeAttribute('aria-current');
  photoLiveSettings.hidden = !trial || trialReview;
  photoTimerControl.hidden = !trial;
  photoNextStage.hidden = !trial || (photoCapture.hidden && !trialReview);
  photoPrevStage.hidden = trial;
  photoPassportNote.hidden = photoFormat.value !== 'passport';
  photoCapture.dataset.copy = trial ? 'photoTrialCapture' : 'photoCapture';
  photoCapture.textContent = copy()[photoCapture.dataset.copy];
  photoRetake.dataset.copy = trial ? 'photoReturnToCamera' : 'photoRetake';
  photoRetake.textContent = copy()[photoRetake.dataset.copy];
  photoPreview.dataset.alt = trial ? 'photoTrialReview' : 'photoPreview';
  photoPreview.alt = copy()[photoPreview.dataset.alt];
}

function updatePhotoShutter() {
  photoCapture.disabled = photoStableFrames < 3 || photoBackgroundPending || Boolean(photoCountdownDeadline);
}

function stopPhotoCamera() {
  photoAttempt++;
  cancelAnimationFrame(photoScan);
  photoStableFrames = 0;
  activePhotoLandmarker = undefined;
  photoFramingFace = undefined;
  photoLatestFace = undefined;
  photoLatestLandmarks = undefined;
  photoGlassesSession = undefined;
  photoHairSession = undefined;
  photoEarSession = undefined;
  photoLightLift = 0;
  stopPhotoCountdown();
  stopPhotoBackground();
  photoStream?.getTracks().forEach(track => track.stop());
  photoStream = undefined;
  photoVideo.srcObject = null;
}

function clearPhotoPreview() {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = undefined;
  photoEditStatus.hidden = true;
  photoPreview.hidden = true;
  photoPreview.removeAttribute('src');
  photoDownload.removeAttribute('href');
}

function blurPhotoRetouchField(source, width, height, radius, stride) {
  const blurred = new Uint8ClampedArray(source.length);
  const rowWidth = width + 1;
  const integral = new Uint32Array(rowWidth * (height + 1));
  for (let channel = 0; channel < Math.min(stride, 3); channel++) {
    for (let y = 0; y < height; y++) {
      let rowSum = 0;
      for (let x = 0; x < width; x++) {
        rowSum += source[(y * width + x) * stride + channel];
        const index = (y + 1) * rowWidth + x + 1;
        integral[index] = integral[index - rowWidth] + rowSum;
      }
    }
    for (let y = 0; y < height; y++) {
      const top = Math.max(0, y - radius);
      const bottom = Math.min(height, y + radius + 1);
      for (let x = 0; x < width; x++) {
        const left = Math.max(0, x - radius);
        const right = Math.min(width, x + radius + 1);
        const sum = integral[bottom * rowWidth + right] - integral[top * rowWidth + right]
          - integral[bottom * rowWidth + left] + integral[top * rowWidth + left];
        blurred[(y * width + x) * stride + channel] = sum / ((right - left) * (bottom - top));
      }
    }
  }
  return blurred;
}

function retouchPhotoSkin(canvas, points, settings) {
  const clamp = value => Math.min(1, Math.max(0, Number(value) || 0));
  const smooth = clamp(settings?.smooth);
  const underEye = clamp(settings?.underEye);
  if (!points?.length || !(smooth || underEye)) return canvas;

  const outline = [
    10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378,
    400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109
  ];
  const featureOutlines = [
    [33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246],
    [362, 382, 381, 380, 374, 373, 390, 249, 263, 466, 388, 387, 386, 385, 384, 398],
    [70, 63, 105, 66, 107, 55, 65, 52, 53, 46],
    [336, 296, 334, 293, 300, 276, 283, 282, 295, 285],
    [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185]
  ];
  if (outline.some(index => !Number.isFinite(points[index]?.x) || !Number.isFinite(points[index]?.y))) return canvas;

  const face = outline.map(index => points[index]);
  const xs = face.map(point => point.x);
  const ys = face.map(point => point.y);
  const faceWidth = Math.max(...xs) - Math.min(...xs);
  if (faceWidth < 16) return canvas;
  const blurRadius = Math.max(1, Math.round(faceWidth * 0.014));
  const left = Math.max(0, Math.floor(Math.min(...xs)) - blurRadius);
  const top = Math.max(0, Math.floor(Math.min(...ys)) - blurRadius);
  const width = Math.min(canvas.width, Math.ceil(Math.max(...xs)) + blurRadius) - left;
  const height = Math.min(canvas.height, Math.ceil(Math.max(...ys)) + blurRadius) - top;
  if (width <= 0 || height <= 0) return canvas;

  const context = canvas.getContext('2d');
  const image = context.getImageData(left, top, width, height);
  const { data } = image;
  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const maskContext = mask.getContext('2d');
  maskContext.translate(-left, -top);

  function drawRegion(region, scale) {
    if (region.some(point => !Number.isFinite(point?.x) || !Number.isFinite(point?.y))) return;
    const center = region.reduce((sum, point) => ({ x: sum.x + point.x, y: sum.y + point.y }), { x: 0, y: 0 });
    center.x /= region.length;
    center.y /= region.length;
    maskContext.beginPath();
    for (const [index, point] of region.entries()) {
      const x = center.x + (point.x - center.x) * scale;
      const y = center.y + (point.y - center.y) * scale;
      if (index === 0) maskContext.moveTo(x, y);
      else maskContext.lineTo(x, y);
    }
    maskContext.closePath();
    maskContext.fill();
  }

  drawRegion(face, 0.94);
  maskContext.globalCompositeOperation = 'destination-out';
  for (const indices of featureOutlines) drawRegion(indices.map(index => points[index]), 1.3);

  const maskData = maskContext.getImageData(0, 0, width, height).data;
  const maskAlpha = new Uint8ClampedArray(width * height);
  for (let index = 0; index < maskAlpha.length; index++) maskAlpha[index] = maskData[index * 4 + 3];
  const skin = blurPhotoRetouchField(maskAlpha, width, height, Math.max(1, Math.round(faceWidth * 0.008)), 1);
  const softened = smooth ? blurPhotoRetouchField(data, width, height, blurRadius, 4) : null;
  const luminance = (pixels, index) => 0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2];
  const cheekSamples = [117, 123, 187, 205, 346, 352, 411, 425].map(index => points[index]).filter(Boolean)
    .map(point => {
      const x = Math.max(0, Math.min(width - 1, Math.round(point.x - left)));
      const y = Math.max(0, Math.min(height - 1, Math.round(point.y - top)));
      return luminance(data, (y * width + x) * 4);
    }).sort((a, b) => a - b);
  const skinLight = cheekSamples[Math.floor(cheekSamples.length / 2)] ?? 120;

  const eyes = underEye ? [[33, 133, 145], [362, 263, 374]].map(([first, last, lower]) => {
    const a = points[first];
    const b = points[last];
    const origin = points[lower];
    if (!a || !b || !origin) return null;
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    if (length < 4) return null;
    const xAxis = (b.x - a.x) / length;
    const yAxis = (b.y - a.y) / length;
    return { origin, length, xAxis, yAxis };
  }).filter(Boolean) : [];

  function underEyeWeight(x, y) {
    let weight = 0;
    for (const { origin, length, xAxis, yAxis } of eyes) {
      const dx = x - origin.x;
      const dy = y - origin.y;
      const across = (dx * xAxis + dy * yAxis) / length;
      const down = (-dx * yAxis + dy * xAxis) / length;
      if (down <= 0.06 || down >= 0.57) continue;
      const ellipse = (across / 0.72) ** 2 + ((down - 0.26) / 0.32) ** 2;
      if (ellipse >= 1) continue;
      weight = Math.max(weight, (1 - ellipse) ** 2 * clamp((down - 0.06) / 0.12));
    }
    return weight;
  }

  for (let pixel = 0; pixel < skin.length; pixel++) {
    if (!skin[pixel]) continue;
    const index = pixel * 4;
    const level = luminance(data, index);
    // Leave dark strands, highlights and high-contrast lines largely untouched.
    const region = skin[pixel] / 255;
    const highlight = 1 - clamp((level - skinLight * 1.32) / (skinLight * 0.18 + 18));
    const tone = clamp((level - skinLight * 0.53) / (skinLight * 0.2 + 5)) * highlight;
    const detail = softened ? Math.abs(level - luminance(softened, index)) : 0;
    // Target small, moderately visible marks while preserving fine texture and strong edges.
    const blemish = clamp((detail - 3) / 8) * (1 - clamp((detail - 12) / 17));
    const blend = region * tone * smooth * 0.32 * blemish;
    const shadow = clamp((level - skinLight * 0.32) / (skinLight * 0.18 + 5)) * highlight;
    const light = underEye * region * shadow * underEyeWeight(left + pixel % width, top + Math.floor(pixel / width))
      * Math.min(10, Math.max(0, skinLight - level) * 0.23 + 3);

    data[index] += blend * ((softened?.[index] ?? data[index]) - data[index]) + light;
    data[index + 1] += blend * ((softened?.[index + 1] ?? data[index + 1]) - data[index + 1]) + light;
    data[index + 2] += blend * ((softened?.[index + 2] ?? data[index + 2]) - data[index + 2]) + light * 0.92;
  }
  context.putImageData(image, left, top);
  return canvas;
}

// Ordered MediaPipe Face Landmarker contours, projected into crop coordinates.
const photoMakeupContours = {
  brows: [
    [46, 53, 52, 65, 55, 107, 66, 105, 63, 70],
    [276, 283, 282, 295, 285, 336, 296, 334, 293, 300]
  ],
  eyes: [
    [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7],
    [263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249]
  ],
  lips: [[61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146]],
  mouth: [[78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95]]
};

function tracePhotoMakeupShape(context, points, contour, originX, originY) {
  const vertices = contour.map(index => points[index]);
  if (!vertices.every(point => Number.isFinite(point?.x) && Number.isFinite(point?.y))) return;
  const first = vertices[0];
  const last = vertices[vertices.length - 1];
  context.moveTo((first.x + last.x) / 2 - originX, (first.y + last.y) / 2 - originY);
  for (let index = 0; index < vertices.length; index++) {
    const point = vertices[index];
    const next = vertices[(index + 1) % vertices.length];
    context.quadraticCurveTo(point.x - originX, point.y - originY,
      (point.x + next.x) / 2 - originX, (point.y + next.y) / 2 - originY);
  }
  context.closePath();
}

function photoMakeupMask(canvas, points, contours, holes) {
  const vertices = contours.flatMap(contour => contour.map(index => points[index]));
  if (!vertices.every(point => Number.isFinite(point?.x) && Number.isFinite(point?.y))) return null;
  const margin = 2;
  const left = Math.max(0, Math.floor(Math.min(...vertices.map(point => point.x))) - margin);
  const top = Math.max(0, Math.floor(Math.min(...vertices.map(point => point.y))) - margin);
  const right = Math.min(canvas.width, Math.ceil(Math.max(...vertices.map(point => point.x))) + margin);
  const bottom = Math.min(canvas.height, Math.ceil(Math.max(...vertices.map(point => point.y))) + margin);
  const width = right - left;
  const height = bottom - top;
  if (width < 3 || height < 3) return null;

  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const context = mask.getContext('2d', { willReadFrequently: true });
  context.beginPath();
  for (const contour of contours) tracePhotoMakeupShape(context, points, contour, left, top);
  context.fill();

  context.globalCompositeOperation = 'destination-out';
  context.beginPath();
  for (const hole of holes) tracePhotoMakeupShape(context, points, hole, left, top);
  context.fill();

  return { left, top, width, height, pixels: context.getImageData(0, 0, width, height).data };
}

function photoMakeupLuminance(data, offset) {
  return 0.2126 * data[offset] + 0.7152 * data[offset + 1] + 0.0722 * data[offset + 2];
}

function photoMakeupQuantiles(data, alpha) {
  const values = [];
  for (let offset = 0; offset < data.length; offset += 4) {
    if (alpha[offset + 3] >= 180) values.push(photoMakeupLuminance(data, offset));
  }
  if (!values.length) return null;
  values.sort((a, b) => a - b);
  const end = values.length - 1;
  return [values[Math.round(end * 0.16)], values[Math.round(end * 0.5)], values[Math.round(end * 0.7)]];
}

function photoMakeupSoftAlpha(mask, x, y, radius) {
  const { pixels, width, height } = mask;
  const offset = (y * width + x) * 4 + 3;
  if (!pixels[offset]) return 0;
  let total = 0;
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const sampleX = x + dx;
      const sampleY = y + dy;
      if (sampleX >= 0 && sampleX < width && sampleY >= 0 && sampleY < height) {
        total += pixels[(sampleY * width + sampleX) * 4 + 3];
      }
    }
  }
  // Keep feathering inside each feature, including at the edges of the mouth opening.
  return (pixels[offset] / 255) * (total / ((radius * 2 + 1) ** 2 * 255));
}

function blendPhotoMakeup(canvas, points, contours, holes, blendPixel) {
  const mask = photoMakeupMask(canvas, points, contours, holes);
  if (!mask) return;
  const { left, top, width, height, pixels } = mask;
  const context = canvas.getContext('2d');
  const image = context.getImageData(left, top, width, height);
  const statistics = photoMakeupQuantiles(image.data, pixels);
  if (!statistics) return;
  const radius = Math.max(1, Math.round(canvas.width / 260));
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = photoMakeupSoftAlpha(mask, x, y, radius);
      if (alpha > 0) blendPixel(image.data, (y * width + x) * 4, alpha, statistics);
    }
  }
  context.putImageData(image, left, top);
}

function applyPhotoMakeup(canvas, points, settings = {}) {
  if (!Array.isArray(points) || !canvas.width || !canvas.height) return;
  const browStrength = Math.min(1, Math.max(0, Number(settings.brows) || 0));
  if (browStrength) {
    for (const contour of photoMakeupContours.brows) {
      blendPhotoMakeup(canvas, points, [contour], photoMakeupContours.eyes, (data, offset, alpha, [dark, , light]) => {
        const luminance = photoMakeupLuminance(data, offset);
        const gap = Math.max(0, Math.min(1, (luminance - dark) / Math.max(12, light - dark)));
        const gapFill = gap * gap * (3 - 2 * gap);
        // Use an even base tint across the brow and add a little more in the lighter gaps.
        const shade = 1 - browStrength * alpha * (0.065 + 0.085 * gapFill);
        for (let channel = 0; channel < 3; channel++) data[offset + channel] *= shade;
      });
    }
  }

  const lipHex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(settings.lipColor ?? '')?.[1];
  const lipIntensity = Math.min(1, Math.max(0, Number(settings.lipIntensity ?? 0.7) || 0));
  if (!lipHex || !lipIntensity) return;
  const hex = lipHex.length === 3 ? [...lipHex].map(character => character.repeat(2)).join('') : lipHex;
  const color = [0, 2, 4].map(start => Number.parseInt(hex.slice(start, start + 2), 16));
  blendPhotoMakeup(canvas, points, photoMakeupContours.lips, photoMakeupContours.mouth, (data, offset, alpha, [, midpoint]) => {
    const texture = photoMakeupLuminance(data, offset) - midpoint;
    const opacity = alpha * lipIntensity * 0.67;
    for (let channel = 0; channel < 3; channel++) {
      const tint = Math.max(0, Math.min(255, color[channel] + texture * 0.85));
      data[offset + channel] += (tint - data[offset + channel]) * opacity;
    }
  });
}

function applyPhotoFreckles(canvas, points, strength) {
  const clamp = value => Math.min(1, Math.max(0, value));
  const level = clamp(Number(strength) || 0);
  if (!level || !Array.isArray(points)) return;
  const cheekLeft = points[234];
  const cheekRight = points[454];
  if (!cheekLeft || !cheekRight) return;
  const faceWidth = Math.hypot(cheekRight.x - cheekLeft.x, cheekRight.y - cheekLeft.y);
  if (!(faceWidth >= 12)) return;

  const mask = photoMakeupMask(canvas, points,
    [[117, 121, 98, 50], [350, 346, 280, 327], [5, 355, 327, 1, 98, 126]],
    [...photoMakeupContours.eyes, ...photoMakeupContours.brows]);
  if (!mask) return;
  const { left, top, width, height, pixels } = mask;
  const context = canvas.getContext('2d');
  const image = context.getImageData(left, top, width, height);
  const { data } = image;
  const fineRadius = Math.max(1, Math.round(faceWidth * 0.012));
  const broadRadius = Math.max(3, Math.round(faceWidth * 0.032));
  const detail = blurPhotoRetouchField(data, width, height, fineRadius, 4);
  const surrounding = blurPhotoRetouchField(data, width, height, broadRadius, 4);
  for (let offset = 0; offset < data.length; offset += 4) {
    const alpha = pixels[offset + 3] / 255;
    if (!alpha) continue;
    const current = photoMakeupLuminance(data, offset);
    const skin = photoMakeupLuminance(surrounding, offset);
    const contrast = skin - current;
    if (contrast <= 4 || current < skin * 0.45) continue;

    // A small dark mark falls below both nearby scales. Broad shadows and sharp edges get less correction.
    const localDetail = photoMakeupLuminance(detail, offset) - current;
    const spot = clamp((contrast - 4) / 12) * clamp((75 - contrast) / 23)
      * clamp((localDetail - 1.25) / Math.max(5, contrast * 0.25));
    const mix = level * alpha * spot * 0.45;
    for (let channel = 0; channel < 3; channel++) {
      const difference = surrounding[offset + channel] - data[offset + channel];
      data[offset + channel] += Math.max(-24, Math.min(24, difference)) * mix;
    }
  }
  context.putImageData(image, left, top);
}

function photoEditSettings() {
  const lipColor = photoLipColor.querySelector('input:checked').value;
  return {
    smooth: Number(photoSmooth.value) / 100,
    underEye: Number(photoUnderEye.value) / 100,
    brows: Number(photoBrows.value) / 100,
    freckles: Number(photoFreckles.value) / 100,
    lipColor,
    lipIntensity: lipColor ? Number(photoLipIntensity.value) / 100 : 0
  };
}

function applyPhotoEdit(canvas, points, settings) {
  retouchPhotoSkin(canvas, points, settings);
  applyPhotoMakeup(canvas, points, settings);
  applyPhotoFreckles(canvas, points, settings.freckles);
}

function applySelectedPhotoLook(canvas, crop) {
  if (!photoLook || !photoLatestLandmarks) return true;
  try {
    applyPhotoEdit(canvas, projectPhotoLandmarks(canvas, crop), photoLook);
  } catch {
    if (photoEditStatus.hidden) {
      photoEditStatus.textContent = copy().photoEditError;
      photoEditStatus.hidden = false;
    }
    return false;
  }
  photoEditStatus.hidden = true;
  return true;
}

photoEditor.addEventListener('input', () => {
  const updatingPreview = photoUsesPreviewCanvas();
  const settings = photoEditSettings();
  const { lipColor, ...levels } = settings;
  photoLipIntensity.disabled = !lipColor;
  photoLook = Object.values(levels).some(Boolean) ? settings : undefined;
  photoEditStatus.hidden = true;
  if (updatingPreview !== photoUsesPreviewCanvas()) void updatePhotoBackground();
});

function resetPhotoControls() {
  photoFrame.hidden = true;
  photoCapture.hidden = true;
  photoDownload.hidden = true;
  photoRetake.hidden = true;
  photoStart.hidden = false;
  photoFormat.disabled = false;
  photoPreparation.hidden = true;
  photoTimerControl.hidden = true;
  photoTimerStatus.hidden = true;
  photoLighting.disabled = false;
  photoAutoFrame.disabled = false;
  photoBackground.disabled = false;
  photoBackgroundStatus.textContent = '';
  clearPhotoPreview();
  updatePhotoMode();
  setPhotoFeedback('');
}

function loadPhotoVision() {
  const visionUrl = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32';
  photoVision ??= import(`${visionUrl}/vision_bundle.mjs`).then(async vision => ({
    vision,
    files: await vision.FilesetResolver.forVisionTasks(`${visionUrl}/wasm`)
  })).catch(error => {
    photoVision = undefined;
    throw error;
  });
  return photoVision;
}

async function loadPhotoLandmarker() {
  const { vision: { FaceLandmarker }, files } = await loadPhotoVision();
  return FaceLandmarker.createFromOptions(files, {
    baseOptions: {
      modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'
    },
    runningMode: 'VIDEO',
    numFaces: 2,
    minFaceDetectionConfidence: 0.6,
    minFacePresenceConfidence: 0.6,
    outputFaceBlendshapes: true,
    outputFacialTransformationMatrixes: true
  });
}

function measurePhotoEye(landmarks, aspect, [near, far, center, upper, lower]) {
  const a = landmarks[near];
  const b = landmarks[far];
  const iris = landmarks[center];
  const lidTop = landmarks[upper];
  const lidBottom = landmarks[lower];
  // Convert normalized Y to the same scale as X before projecting.
  const dx = b.x - a.x;
  const dy = (b.y - a.y) * aspect;
  const length = Math.hypot(dx, dy);
  if (!length || !iris) return undefined;
  const along = (point, origin) => ((point.x - origin.x) * dx + (point.y - origin.y) * aspect * dy) / length;
  const across = (point, origin) => (-(point.x - origin.x) * dy + (point.y - origin.y) * aspect * dx) / length;
  const opening = across(lidBottom, lidTop);
  if (opening <= 0) return undefined;
  return {
    x: iris.x,
    y: iris.y,
    horizontal: along(iris, a) / length,
    vertical: across(iris, lidTop) / opening,
    openness: opening / length
  };
}

function inspectPhotoFace(landmarker, canvas, timestamp) {
  const result = landmarker.detectForVideo(canvas, timestamp);
  const { faceLandmarks } = result;
  if (!faceLandmarks.length) return { key: 'photoMissing', face: null };
  if (faceLandmarks.length > 1) return { key: 'photoMultiple', face: null };

  const landmarks = faceLandmarks[0];
  const leftEdge = Math.min(landmarks[234].x, landmarks[454].x);
  const rightEdge = Math.max(landmarks[234].x, landmarks[454].x);
  const topEdge = Math.min(landmarks[10].y, landmarks[152].y);
  const bottomEdge = Math.max(landmarks[10].y, landmarks[152].y);
  const face = {
    x: (leftEdge + rightEdge) / 2,
    y: (topEdge + bottomEdge) / 2,
    width: rightEdge - leftEdge,
    height: bottomEdge - topEdge
  };
  const aspect = canvas.height / canvas.width;
  const eyes = [
    measurePhotoEye(landmarks, aspect, [33, 133, 468, 159, 145]),
    measurePhotoEye(landmarks, aspect, [362, 263, 473, 386, 374])
  ];
  const [rightEye, leftEye] = eyes;
  const eyeCenter = rightEye && leftEye ? {
    x: (rightEye.x + leftEye.x) / 2,
    y: (rightEye.y + leftEye.y) / 2
  } : null;
  const frame = { face, eyeCenter, landmarks };

  const matrix = result.facialTransformationMatrixes[0]?.data;
  if (!matrix) return { ...frame, key: 'photoStraight' };
  const yaw = Math.atan2(-matrix[2], Math.hypot(matrix[0], matrix[1]));
  const pitch = Math.atan2(matrix[6], matrix[10]);
  const roll = Math.atan2(matrix[1], matrix[0]);
  const shapes = Object.fromEntries((result.faceBlendshapes[0]?.categories ?? [])
    .map(({ categoryName, score }) => [categoryName, score]));
  const up = ((shapes.eyeLookUpLeft ?? 0) + (shapes.eyeLookUpRight ?? 0)) / 2;
  const down = ((shapes.eyeLookDownLeft ?? 0) + (shapes.eyeLookDownRight ?? 0)) / 2;
  const eyesOpen = eyeCenter && eyes.every(eye => eye.openness >= 0.09)
    && (shapes.eyeBlinkLeft ?? 0) <= 0.67 && (shapes.eyeBlinkRight ?? 0) <= 0.67;

  if (Math.abs(yaw) <= 0.35 && Math.abs(roll) <= 0.25) {
    // Use the model's vertical translation as a bounded correction for an off-centre face.
    const elevation = matrix[14] < 0 ? Math.atan2(matrix[13], -matrix[14]) / 2 : 0;
    const viewingPitch = pitch - Math.max(-0.08, Math.min(0.08, elevation));
    // Looking down with nearly level head pose can indicate a lens below eye level.
    if (pitch < -0.24 || viewingPitch < -0.16 || (eyesOpen && viewingPitch < 0.06 && down - up > 0.27)) {
      return { ...frame, key: 'photoCameraTooLow' };
    }
    if (pitch > 0.24) return { ...frame, key: 'photoCameraTooHigh' };
  }
  if (Math.abs(yaw) > 0.20 || Math.abs(pitch) > 0.24 || Math.abs(roll) > 0.15) {
    return { ...frame, key: 'photoStraight' };
  }
  if (!eyesOpen) return { ...frame, key: 'photoEyesVisible' };

  const gazeX = (rightEye.horizontal + leftEye.horizontal) / 2;
  const gazeY = (rightEye.vertical + leftEye.vertical) / 2;
  const rightward = ((shapes.eyeLookOutLeft ?? 0) + (shapes.eyeLookInRight ?? 0)) / 2;
  const leftward = ((shapes.eyeLookOutRight ?? 0) + (shapes.eyeLookInLeft ?? 0)) / 2;
  if (Math.abs(gazeX - 0.5) > 0.10 || gazeY < 0.23 || gazeY > 0.75
      || Math.abs(leftward - rightward) > 0.39 || Math.abs(up - down) > 0.46) {
    return { ...frame, key: 'photoLookLens' };
  }
  return { ...frame, key: 'photoReady' };
}

// FrameFind's eyeglasses model (MIT, copyright 2026 Jorge Mora):
// https://github.com/moraxh/FrameFind/tree/3c69676cbcd44a47ab083b541b56c050dbc0b1b5
async function loadPhotoGlassesClassifier() {
  const runtime = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.25.1/dist/';
  const model = 'https://raw.githubusercontent.com/moraxh/FrameFind/3c69676cbcd44a47ab083b541b56c050dbc0b1b5/models/glasses/v1/glasses.onnx';
  const { env, InferenceSession, Tensor } = await import(runtime + 'ort.wasm.min.mjs');
  env.wasm.wasmPaths = runtime;
  env.wasm.numThreads = 1;
  const classifier = await InferenceSession.create(model, { executionProviders: ['wasm'] });
  const size = 112;
  const area = size * size;
  const sample = document.createElement('canvas');
  sample.width = size;
  sample.height = size;
  const context = sample.getContext('2d', { willReadFrequently: true });
  const eyeRegion = [
    33, 133, 159, 145, 158, 153, 144, 163, 7, 246,
    362, 263, 386, 374, 385, 380, 373, 390, 249, 466,
    70, 63, 105, 66, 107, 336, 296, 334, 293, 300, 168, 6, 197, 195
  ];
  const mean = [0.485, 0.456, 0.406];
  const deviation = [0.229, 0.224, 0.225];
  return async (frame, landmarks) => {
    const { width, height } = frame;
    const xs = eyeRegion.map(index => landmarks[index].x * width);
    const ys = eyeRegion.map(index => landmarks[index].y * height);
    const left = Math.min(...xs);
    const right = Math.max(...xs);
    const top = Math.min(...ys);
    const bottom = Math.max(...ys);
    const centerX = (right + left) / 2;
    const centerY = (bottom + top) / 2;
    const radius = Math.max(right - left, bottom - top) * 0.625;
    const x = Math.max(0, centerX - radius);
    const y = Math.max(0, centerY - radius);
    const cropWidth = Math.min(width, centerX + radius) - x;
    const cropHeight = Math.min(height, centerY + radius) - y;
    context.drawImage(frame, x, y, cropWidth, cropHeight, 0, 0, size, size);
    const rgba = context.getImageData(0, 0, size, size).data;
    const pixels = new Float32Array(3 * area);
    for (let channel = 0; channel < 3; channel++) {
      for (let pixel = 0; pixel < area; pixel++) {
        pixels[channel * area + pixel] = (rgba[pixel * 4 + channel] / 255 - mean[channel]) / deviation[channel];
      }
    }
    const result = await classifier.run({ input: new Tensor('float32', pixels, [1, 3, size, size]) });
    return 1 / (1 + Math.exp(-result.logit.data[0]));
  };
}

function startPhotoGlassesChecks() {
  const session = { lastCheck: -Infinity };
  photoGlassesSession = session;
  photoGlassesClassifier ??= loadPhotoGlassesClassifier().catch(error => {
    photoGlassesClassifier = undefined;
    throw error;
  });
  photoGlassesClassifier.then(classifier => {
    session.classify = classifier;
  }).catch(() => showPhotoGlassesFallback(session));
}

function showPhotoGlassesFallback(session) {
  session.unavailable = true;
  if (photoGlassesSession === session && photoStage === 'official') {
    photoPreparation.textContent = copy().photoGlassesUnavailable;
    photoPreparation.hidden = false;
  }
}

function checkPhotoGlasses(landmarks, now) {
  const session = photoGlassesSession;
  if (!session || session.unavailable) return undefined;
  if (session.classify && landmarks && !session.busy && now - session.lastCheck >= 350) {
    session.lastCheck = now;
    session.busy = true;
    session.classify(photoAnalysisFrame, landmarks).then(confidence => {
      session.present = confidence >= (session.present ? 0.55 : 0.8);
    }).catch(() => showPhotoGlassesFallback(session)).finally(() => { session.busy = false; });
  }
  if (session.present) return 'photoGlasses';
  if (session.present === undefined) return 'photoGlassesLoading';
  return undefined;
}

async function loadPhotoHairClassifier() {
  const { vision: { ImageSegmenter }, files } = await loadPhotoVision();
  const segmenter = await ImageSegmenter.createFromOptions(files, {
    baseOptions: {
      modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/hair_segmenter/float32/1/hair_segmenter.tflite'
    },
    runningMode: 'IMAGE',
    outputConfidenceMasks: true,
    outputCategoryMask: false
  });
  const label = segmenter.getLabels().findIndex(name => name.trim().toLowerCase() === 'hair');
  return (frame, landmarks) => {
    let covered = false;
    segmenter.segment(frame, ({ confidenceMasks }) => {
      const hair = confidenceMasks?.[label >= 0 ? label : 1];
      if (!hair) return;
      const confidence = hair.getAsFloat32Array();
      covered = photoHairCoversEye(hair, confidence, landmarks,
        [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7], 468)
        || photoHairCoversEye(hair, confidence, landmarks,
          [362, 398, 384, 385, 386, 387, 388, 466, 263, 249, 390, 373, 374, 380, 381, 382], 473);
    });
    return covered;
  };
}

function photoHairCoversEye({ width, height }, confidence, landmarks, outline, irisIndex) {
  const points = outline.map(index => ({ x: landmarks[index].x * width, y: landmarks[index].y * height }));
  const xs = points.map(point => point.x);
  const ys = points.map(point => point.y);
  const left = Math.max(0, Math.floor(Math.min(...xs)));
  const right = Math.min(width, Math.ceil(Math.max(...xs)));
  const top = Math.max(0, Math.floor(Math.min(...ys)));
  const bottom = Math.min(height, Math.ceil(Math.max(...ys)));
  const irisX = landmarks[irisIndex].x * width;
  const irisWidth = (right - left) * 0.16;
  let eyeArea = 0;
  let hairArea = 0;
  let irisArea = 0;
  let hairNearIris = 0;

  for (let y = top; y < bottom; y++) {
    for (let x = left; x < right; x++) {
      const sampleX = x + 0.5;
      const sampleY = y + 0.5;
      let inside = false;
      for (let vertex = 0, previous = points.length - 1; vertex < points.length; previous = vertex++) {
        const a = points[previous];
        const b = points[vertex];
        if ((a.y > sampleY) === (b.y > sampleY)) continue;
        if (sampleX < a.x + (sampleY - a.y) * (b.x - a.x) / (b.y - a.y)) inside = !inside;
      }
      if (!inside) continue;
      const hair = confidence[y * width + x] >= 0.56;
      eyeArea++;
      if (hair) hairArea++;
      if (Math.abs(sampleX - irisX) <= irisWidth) {
        irisArea++;
        if (hair) hairNearIris++;
      }
    }
  }

  return eyeArea >= 12 && (hairArea / eyeArea >= 0.21 || (irisArea >= 5 && hairNearIris / irisArea >= 0.26));
}

function startPhotoHairChecks() {
  const session = { lastCheck: -Infinity };
  photoHairSession = session;
  photoHairClassifier ??= loadPhotoHairClassifier().catch(error => {
    photoHairClassifier = undefined;
    throw error;
  });
  photoHairClassifier.then(classifier => { session.classify = classifier; })
    .catch(() => { session.unavailable = true; });
}

function checkPhotoHair(landmarks, now, shutter) {
  const session = photoHairSession;
  if (!session || session.unavailable || !landmarks) return undefined;
  if (session.classify && (shutter || now - session.lastCheck >= 600)) {
    session.lastCheck = now;
    try {
      session.covered = session.classify(photoAnalysisFrame, landmarks);
    } catch {
      session.unavailable = true;
      return undefined;
    }
  }
  if (session.covered) return 'photoHairCovered';
  if (session.covered === undefined) return 'photoHairLoading';
  return undefined;
}

async function loadPassportEarChecker() {
  const { vision: { ImageSegmenter, PoseLandmarker }, files } = await loadPhotoVision();
  const loadMask = file => ImageSegmenter.createFromOptions(files, {
    baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/' + file },
    runningMode: 'IMAGE',
    outputConfidenceMasks: true,
    outputCategoryMask: false
  });
  const [pose, hair, foreground] = await Promise.all([
    PoseLandmarker.createFromOptions(files, {
      baseOptions: {
        modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task'
      },
      runningMode: 'IMAGE',
      numPoses: 1,
      minPoseDetectionConfidence: 0.35,
      minPosePresenceConfidence: 0.35,
      outputSegmentationMasks: false
    }),
    loadMask('hair_segmenter/float32/1/hair_segmenter.tflite'),
    loadMask('selfie_segmenter/float16/1/selfie_segmenter.tflite')
  ]);
  const hairLabel = hair.getLabels().findIndex(name => name.trim().toLowerCase() === 'hair');

  return (frame, landmarks, _now, cropBounds) => {
    const { width, height } = frame;
    const posePoints = pose.detect(frame).landmarks[0];
    if (!posePoints || !landmarks) return false;

    const crop = cropBounds ?? { x: 0, y: 0, width, height };
    const faceWidth = (landmarks[454].x - landmarks[234].x) * width;
    const faceHeight = (landmarks[152].y - landmarks[10].y) * height;
    if (faceWidth < 24 || faceHeight < 30) return false;

    // Pose estimates where an ear would be even when hair covers it. Require observed
    // skin beyond the adjacent face contour and reject hair and background there.
    const sites = [[7, 454, 280, 1], [8, 234, 50, -1]].map(([poseIndex, edgeIndex, cheekIndex, sign]) => {
      const point = posePoints[poseIndex];
      const edge = landmarks[edgeIndex];
      if (point.visibility < 0.55 || Math.abs(point.x - edge.x) * width > faceWidth * 0.25
          || Math.abs(point.y - edge.y) * height > faceHeight * 0.22) return null;
      return {
        sign,
        x: edge.x * width + sign * faceWidth * 0.035,
        y: (point.y * 0.6 + edge.y * 0.4) * height + faceHeight * 0.04,
        edgeX: edge.x * width,
        radiusX: faceWidth * 0.078,
        radiusY: faceHeight * 0.16,
        cheek: landmarks[cheekIndex]
      };
    });
    if (sites.some(site => !site
      || site.x - site.radiusX < Math.max(0, crop.x)
      || site.y - site.radiusY < Math.max(0, crop.y)
      || site.x + site.radiusX > Math.min(width, crop.x + crop.width)
      || site.y + site.radiusY > Math.min(height, crop.y + crop.height))) return false;

    const rgba = frame.getContext('2d').getImageData(0, 0, width, height).data;
    let accepted = false;
    hair.segment(frame, ({ confidenceMasks: hairMasks }) => {
      const hairMask = hairMasks?.[hairLabel >= 0 ? hairLabel : 1];
      if (!hairMask) return;
      const hairConfidence = hairMask.getAsFloat32Array();
      foreground.segment(frame, ({ confidenceMasks: foregroundMasks }) => {
        const personMask = foregroundMasks?.[0];
        if (!personMask) return;
        const personConfidence = personMask.getAsFloat32Array();
        const maskAt = (confidence, mask, x, y) => confidence[
          Math.floor(y * mask.height / height) * mask.width + Math.floor(x * mask.width / width)
        ];
        accepted = sites.every(site => passportEarLooksVisible(site, rgba, width, height,
          (x, y) => maskAt(hairConfidence, hairMask, x, y),
          (x, y) => maskAt(personConfidence, personMask, x, y)));
      });
    });
    return accepted;
  };
}

function passportEarLooksVisible(site, rgba, width, height, hairAt, personAt) {
  const pixelAt = (x, y) => {
    const index = (y * width + x) * 4;
    const r = rgba[index];
    const g = rgba[index + 1];
    const b = rgba[index + 2];
    const sum = Math.max(1, r + g + b);
    return { red: r / sum, blue: b / sum, luminance: r * 0.2126 + g * 0.7152 + b * 0.0722 };
  };
  const reference = { red: 0, blue: 0, luminance: 0 };
  const cheekX = Math.round(site.cheek.x * width);
  const cheekY = Math.round(site.cheek.y * height);
  let references = 0;
  for (let y = Math.max(0, cheekY - 2); y <= Math.min(height - 1, cheekY + 2); y++) {
    for (let x = Math.max(0, cheekX - 2); x <= Math.min(width - 1, cheekX + 2); x++) {
      const sample = pixelAt(x, y);
      reference.red += sample.red;
      reference.blue += sample.blue;
      reference.luminance += sample.luminance;
      references++;
    }
  }
  if (!references) return false;
  reference.red /= references;
  reference.blue /= references;
  reference.luminance /= references;

  let area = 0;
  let visible = 0;
  let outerArea = 0;
  let outerVisible = 0;
  let hairArea = 0;
  for (let y = Math.ceil(site.y - site.radiusY); y < site.y + site.radiusY; y++) {
    for (let x = Math.ceil(site.x - site.radiusX); x < site.x + site.radiusX; x++) {
      if (((x - site.x) / site.radiusX) ** 2 + ((y - site.y) / site.radiusY) ** 2 > 1) continue;
      const outer = site.sign * (x - site.edgeX) >= site.radiusX * 0.30;
      area++;
      if (outer) outerArea++;
      if (hairAt(x, y) >= 0.44) {
        hairArea++;
        continue;
      }
      if (personAt(x, y) < 0.60) continue;
      const sample = pixelAt(x, y);
      const chroma = Math.hypot(sample.red - reference.red, sample.blue - reference.blue);
      if (chroma > 0.14 || sample.luminance < reference.luminance * 0.28
          || sample.luminance > reference.luminance * 1.42 + 22) continue;
      visible++;
      if (outer) outerVisible++;
    }
  }
  return area > 24 && outerArea > 6 && visible / area >= 0.22 &&
    outerVisible / outerArea >= 0.14 && hairArea / area < 0.44;
}

function startPhotoApplicationChecks() {
  if (photoStage !== 'official') return;
  if (!photoGlassesSession) startPhotoGlassesChecks();
  if (!photoHairSession) startPhotoHairChecks();
  if (photoFormat.value === 'passport' && !photoEarSession) {
    const session = { lastCheck: -Infinity };
    photoEarSession = session;
    photoEarChecker ??= loadPassportEarChecker().catch(error => {
      photoEarChecker = undefined;
      throw error;
    });
    photoEarChecker.then(check => { session.check = check; })
      .catch(() => { session.unavailable = true; });
  }
}

function checkPhotoPassportEars(landmarks, now, shutter) {
  if (photoFormat.value !== 'passport') return undefined;
  const session = photoEarSession;
  if (session?.unavailable) return 'photoEarsUnavailable';
  if (!session?.check) return 'photoEarsLoading';
  if (shutter || now - session.lastCheck >= 700) {
    session.lastCheck = now;
    const { x, y, width, height } = photoCrop();
    const scaleX = photoAnalysisFrame.width / photoVideo.videoWidth;
    const scaleY = photoAnalysisFrame.height / photoVideo.videoHeight;
    try {
      session.visible = session.check(photoAnalysisFrame, landmarks, photoAnalysisTimestamp, {
        x: x * scaleX, y: y * scaleY, width: width * scaleX, height: height * scaleY
      });
    } catch {
      session.unavailable = true;
      photoEarChecker = undefined;
      return 'photoEarsUnavailable';
    }
  }
  return session.visible ? undefined : 'photoPassportEars';
}

async function loadPhotoSegmenter() {
  const { vision: { ImageSegmenter }, files } = await loadPhotoVision();
  return ImageSegmenter.createFromOptions(files, {
    baseOptions: {
      modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite'
    },
    runningMode: 'IMAGE',
    outputConfidenceMasks: true,
    outputCategoryMask: false
  });
}

function getPhotoSegmenter() {
  photoSegmenter ??= loadPhotoSegmenter().catch(error => {
    photoSegmenter = undefined;
    throw error;
  });
  return photoSegmenter;
}

function setPhotoRoomGuide(key) {
  const message = copy()[key];
  if (photoRoomGuide.textContent !== message) photoRoomGuide.textContent = message;
  const plain = key === 'photoRoomPlain';
  photoRoomGuide.classList.toggle('photo-room-guide-ready', plain);
  photoRoomGuide.classList.toggle('photo-room-guide-warning', !plain);
}

async function startPhotoRoomGuide() {
  const session = { lastCheck: -Infinity };
  photoRoomGuideSession = session;
  setPhotoRoomGuide('photoRoomGuide');
  photoRoomGuide.hidden = false;
  try {
    const segmenter = await getPhotoSegmenter();
    if (photoRoomGuideSession !== session) return;
    const frame = document.createElement('canvas');
    frame.width = 96;
    frame.height = 144;
    session.frame = frame;
    session.context = frame.getContext('2d', { willReadFrequently: true });
    session.segmenter = segmenter;
  } catch {
    // The framing guide is still available when the segmentation model cannot load.
  }
}

function inspectPhotoRoom(frame, context, mask) {
  const { width, height } = frame;
  const rgba = context.getImageData(0, 0, width, height).data;
  const foreground = mask.getAsFloat32Array();
  const personAt = (x, y) => foreground[
    Math.floor(y * mask.height / height) * mask.width + Math.floor(x * mask.width / width)
  ];
  let samples = 0;
  let white = 0;
  for (let y = 4; y < height - 4; y += 2) {
    for (let x = 4; x < width - 4; x += 2) {
      // Leave a margin around hair and shoulders, where the mask blends into the background.
      if (Math.max(personAt(x, y), personAt(x - 3, y), personAt(x + 3, y),
        personAt(x, y - 3), personAt(x, y + 3)) > 0.18) continue;
      const offset = (y * width + x) * 4;
      const r = rgba[offset];
      const g = rgba[offset + 1];
      const b = rgba[offset + 2];
      const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      if (luminance >= 190 && Math.max(r, g, b) - Math.min(r, g, b) <= 24) white++;
      samples++;
    }
  }
  if (samples < width * height / 36) return 'photoRoomGuide';
  const whiteShare = white / samples;
  if (whiteShare >= 0.93) return 'photoRoomPlain';
  if (whiteShare < 0.28) return 'photoRoomDark';
  return 'photoRoomUneven';
}

function checkPhotoRoomGuide(now) {
  const session = photoRoomGuideSession;
  if (!session?.segmenter || now - session.lastCheck < 850) return;
  session.lastCheck = now;
  let result = 'photoRoomGuide';
  if (photoLatestFace) {
    const { frame, context, segmenter } = session;
    const { x, y, width, height } = photoCrop();
    try {
      context.drawImage(photoVideo, x, y, width, height, 0, 0, frame.width, frame.height);
      segmenter.segment(frame, ({ confidenceMasks }) => {
        const mask = confidenceMasks?.[0];
        if (mask) result = inspectPhotoRoom(frame, context, mask);
      });
    } catch {
      session.segmenter = undefined;
      setPhotoRoomGuide('photoRoomGuide');
      return;
    }
  }
  // Wait for a second matching sample before changing the hint.
  if (session.candidate === result) setPhotoRoomGuide(result);
  session.candidate = result;
}

function stopPhotoBackground() {
  photoBackgroundAttempt++;
  cancelAnimationFrame(photoBackgroundScan);
  if (!photoBackgroundPreview.hidden) {
    photoBackgroundPreview.getContext('2d').clearRect(0, 0, photoBackgroundPreview.width, photoBackgroundPreview.height);
  }
  photoBackgroundPreview.hidden = true;
  photoRoomGuideSession = undefined;
  photoRoomGuide.hidden = true;
  activePhotoSegmenter = undefined;
  photoBackgroundPending = false;
  updatePhotoShutter();
}

function reportPhotoBackgroundFailure() {
  const wasEnabled = photoBackground.checked;
  stopPhotoBackground();
  photoBackground.checked = false;
  if (wasEnabled) void updatePhotoBackground();
  photoBackgroundStatus.textContent = copy().photoBackgroundUnavailable;
}

function refinePhotoMask(confidence, pixels, width, height) {
  const length = width * height;
  const cutoff = 0.4;
  if (photoMaskWorkspace?.labels.length !== length) {
    photoMaskWorkspace = { labels: new Int32Array(length), queue: new Int32Array(length) };
  }
  const { labels, queue } = photoMaskWorkspace;
  labels.fill(0);

  let component = 0;
  let foreground = 0;
  let bestScore = 0;
  let tail;
  function visit(index) {
    if (labels[index] || confidence[index] < cutoff) return;
    labels[index] = component;
    queue[tail++] = index;
  }

  for (let seed = 0; seed < length; seed++) {
    if (labels[seed] || confidence[seed] < cutoff) continue;
    component++;
    tail = 0;
    let nearFace = 0;
    visit(seed);
    for (let head = 0; head < tail; head++) {
      const index = queue[head];
      const x = index % width;
      const y = Math.floor(index / width);
      if (confidence[index] >= 0.75 && x > width * 0.28 && x < width * 0.72 &&
          y > height * 0.22 && y < height * 0.62) nearFace++;
      if (x > 0) visit(index - 1);
      if (x < width - 1) visit(index + 1);
      if (y > 0) visit(index - width);
      if (y < height - 1) visit(index + width);
    }
    // Prefer the connected shape containing the face and shoulders over isolated objects.
    const score = tail + nearFace * 2;
    if (score > bestScore) {
      bestScore = score;
      foreground = component;
    }
  }

  const opacityScale = 255 / (0.83 - cutoff);
  for (let index = 0; index < length; index++) {
    pixels[index * 4 + 3] = foreground && labels[index] === foreground
      ? (confidence[index] - cutoff) * opacityScale
      : 0;
  }
}

function applyWhitePhotoBackground(segmenter, canvas) {
  segmenter.segment(canvas, ({ confidenceMasks }) => {
    // This selfie model returns one foreground confidence mask.
    const personMask = confidenceMasks?.[0];
    if (!personMask) throw new Error('Missing person mask');
    const { width, height } = personMask;
    photoMaskCanvas ??= document.createElement('canvas');
    const maskContext = photoMaskCanvas.getContext('2d');
    if (photoMaskPixels?.width !== width || photoMaskPixels?.height !== height) {
      photoMaskCanvas.width = width;
      photoMaskCanvas.height = height;
      photoMaskPixels = maskContext.createImageData(width, height);
    }
    refinePhotoMask(personMask.getAsFloat32Array(), photoMaskPixels.data, width, height);
    maskContext.putImageData(photoMaskPixels, 0, 0);

    const context = canvas.getContext('2d');
    context.save();
    context.globalCompositeOperation = 'destination-in';
    context.drawImage(photoMaskCanvas, 0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = 'destination-over';
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.restore();
  });
}

function photoUsesPreviewCanvas() {
  return photoBackground.checked || photoLighting.checked || photoAutoFrame.checked || Boolean(photoLook);
}

async function updatePhotoBackground() {
  stopPhotoBackground();
  photoBackgroundStatus.textContent = '';
  if (!photoStream || photoCapture.hidden) return;
  if (!photoBackground.checked) void startPhotoRoomGuide();
  if (!photoUsesPreviewCanvas()) return;

  const attempt = photoBackgroundAttempt;
  try {
    let segmenter;
    if (photoBackground.checked) {
      photoBackgroundPending = true;
      updatePhotoShutter();
      photoBackgroundStatus.textContent = copy().photoBackgroundLoading;
      segmenter = await getPhotoSegmenter();
    }
    if (attempt !== photoBackgroundAttempt) return;
    let lastFrame = -Infinity;
    function scan(now) {
      if (attempt !== photoBackgroundAttempt) return;
      const interval = segmenter ? 90 : photoLook ? 60 : 32;
      if (now - lastFrame >= interval && photoVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        lastFrame = now;
        const crop = photoCrop();
        try {
          drawPhotoFrame(photoBackgroundPreview, crop);
          if (segmenter) applyWhitePhotoBackground(segmenter, photoBackgroundPreview);
        } catch {
          reportPhotoBackgroundFailure();
          return;
        }
        applySelectedPhotoLook(photoBackgroundPreview, crop);
        if (photoBackgroundPreview.hidden) {
          activePhotoSegmenter = segmenter;
          photoBackgroundPreview.hidden = false;
          photoBackgroundStatus.textContent = '';
          photoBackgroundPending = false;
          updatePhotoShutter();
        }
      }
      photoBackgroundScan = requestAnimationFrame(scan);
    }
    photoBackgroundScan = requestAnimationFrame(scan);
  } catch {
    if (attempt === photoBackgroundAttempt) reportPhotoBackgroundFailure();
  }
}

function drawPhotoFrame(canvas, crop = photoCrop()) {
  const { x, y, width, height } = crop;
  const context = canvas.getContext('2d');
  context.drawImage(photoVideo, x, y, width, height, 0, 0, canvas.width, canvas.height);
  if (photoLighting.checked && photoLightLift > 0) {
    context.save();
    context.globalCompositeOperation = 'screen';
    context.fillStyle = `rgb(255 255 255 / ${photoLightLift})`;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.restore();
  }
}

function projectPhotoLandmarks(canvas, crop) {
  const { videoWidth, videoHeight } = photoVideo;
  return photoLatestLandmarks?.map(point => ({
    x: (point.x * videoWidth - crop.x) * canvas.width / crop.width,
    y: (point.y * videoHeight - crop.y) * canvas.height / crop.height
  }));
}

function photoCrop() {
  const { videoWidth, videoHeight } = photoVideo;
  const height = Math.min(videoWidth * 1.5, videoHeight);
  const face = photoAutoFrame.checked && photoFramingFace;
  if (!face) {
    const width = height * 2 / 3;
    return { width, height, x: (videoWidth - width) / 2, y: (videoHeight - height) / 2 };
  }
  const framedHeight = Math.max(height * 0.75, Math.min(height, face.height * videoHeight / 0.44));
  const width = framedHeight * 2 / 3;
  return {
    width,
    height: framedHeight,
    x: Math.max(0, Math.min(videoWidth - width, face.x * videoWidth - width * 0.5)),
    y: Math.max(0, Math.min(videoHeight - framedHeight, face.y * videoHeight - framedHeight * 0.42))
  };
}

function updatePhotoFramingFace(face) {
  if (!photoFramingFace) {
    photoFramingFace = { ...face };
    return;
  }
  for (const key of ['x', 'y', 'height']) {
    photoFramingFace[key] += (face[key] - photoFramingFace[key]) * 0.4;
  }
}

function updatePhotoLighting(face) {
  const { width, height } = photoAnalysisFrame;
  const size = Math.max(1, Math.round(face.width * width * 0.3));
  const x = Math.max(0, Math.min(width - size, Math.round(face.x * width - size / 2)));
  const y = Math.max(0, Math.min(height - size, Math.round(face.y * height - size / 2)));
  const pixels = photoAnalysisContext.getImageData(x, y, size, size).data;
  let sum = 0;
  for (let index = 0; index < pixels.length; index += 16) {
    sum += 0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2];
  }
  const target = Math.max(0, Math.min(0.24, (134 - sum / Math.ceil(pixels.length / 16)) / 255));
  photoLightLift += (target - photoLightLift) * 0.33;
}

function photoFacePosition(face, eyeCenter) {
  const { videoWidth, videoHeight } = photoVideo;
  const crop = photoCrop();
  const x = (face.x * videoWidth - crop.x) / crop.width;
  const y = (face.y * videoHeight - crop.y) / crop.height;
  const eyeHeight = (eyeCenter.y * videoHeight - crop.y) / crop.height;
  const faceHeight = face.height * videoHeight / crop.height;
  if (faceHeight > 0.58 || face.width * videoWidth / crop.width > 0.83) return 'photoFarther';
  if (faceHeight < 0.29) return 'photoCloser';
  if (Math.abs(x - 0.5) > 0.1 || Math.abs(y - 0.42) > 0.12 || Math.abs(eyeHeight - 0.36) > 0.13) return 'photoCenter';
  return 'photoReady';
}

function photoTrialPosition(landmarks) {
  const { x, y, width, height } = photoCrop();
  const { videoWidth, videoHeight } = photoVideo;
  // Keep the landmark regions used by makeup inside the saved frame.
  const visible = [10, 33, 61, 152, 263, 291].every(index => {
    const point = landmarks[index];
    return point && point.x * videoWidth > x && point.x * videoWidth < x + width
      && point.y * videoHeight > y && point.y * videoHeight < y + height;
  });
  return visible ? 'photoReady' : 'photoTrialFrame';
}

function checkPhotoAlignment(now, shutter = false) {
  const { width, height } = photoAnalysisFrame;
  photoAnalysisContext.drawImage(photoVideo, 0, 0, width, height);
  photoAnalysisTimestamp = Math.max(now, photoAnalysisTimestamp + 1);
  const { key, face, eyeCenter, landmarks } = inspectPhotoFace(activePhotoLandmarker, photoAnalysisFrame, photoAnalysisTimestamp);
  photoLatestFace = face;
  photoLatestLandmarks = landmarks;
  if (face) {
    if (photoAutoFrame.checked) updatePhotoFramingFace(face);
    if (photoLighting.checked) updatePhotoLighting(face);
  }
  if (photoStage === 'trial') {
    if (!face || !landmarks) return key;
    const framing = photoTrialPosition(landmarks);
    return framing === 'photoReady' && photoAngleGuidance.has(key) ? key : framing;
  }
  const glasses = checkPhotoGlasses(landmarks, now);
  const hair = checkPhotoHair(landmarks, now, shutter);
  if (face && glasses === 'photoGlasses') return glasses;
  if (face && hair === 'photoHairCovered') return hair;
  if (key !== 'photoReady') return key;
  const position = photoFacePosition(face, eyeCenter);
  return position === 'photoReady' ? glasses ?? hair ?? checkPhotoPassportEars(landmarks, now, shutter) ?? position : position;
}

async function guidePhotoFraming(attempt) {
  try {
    photoLandmarker ??= loadPhotoLandmarker().catch(error => {
      photoLandmarker = undefined;
      throw error;
    });
    const landmarker = await photoLandmarker;
    if (attempt !== photoAttempt) return;
    activePhotoLandmarker = landmarker;
    photoAnalysisFrame = document.createElement('canvas');
    const scale = 480 / Math.max(photoVideo.videoWidth, photoVideo.videoHeight);
    photoAnalysisFrame.width = Math.max(1, Math.round(photoVideo.videoWidth * scale));
    photoAnalysisFrame.height = Math.max(1, Math.round(photoVideo.videoHeight * scale));
    photoAnalysisContext = photoAnalysisFrame.getContext('2d', { willReadFrequently: true });
    let lastCheck = -Infinity;
    function scan(now) {
      if (attempt !== photoAttempt) return;
      if (now - lastCheck >= 150 && photoVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        lastCheck = now;
        try {
          const hint = checkPhotoAlignment(now);
          photoStableFrames = hint === 'photoReady' ? Math.min(photoStableFrames + 1, 3) : 0;
          setPhotoFeedback(hint === 'photoReady' && photoStableFrames < 3 ? 'photoHolding' : hint);
          updatePhotoShutter();
          checkPhotoRoomGuide(now);
        } catch {
          activePhotoLandmarker = undefined;
          photoStableFrames = 0;
          updatePhotoShutter();
          setPhotoFeedback('photoManual');
          return;
        }
      }
      photoScan = requestAnimationFrame(scan);
    }
    photoScan = requestAnimationFrame(scan);
  } catch {
    if (attempt === photoAttempt) setPhotoFeedback('photoManual');
  }
}

async function startPhotoCamera() {
  stopPhotoCamera();
  resetPhotoControls();
  const attempt = photoAttempt;
  if (!navigator.mediaDevices?.getUserMedia) {
    setPhotoFeedback('photoNoCamera');
    return;
  }
  photoStart.disabled = true;
  setPhotoFeedback('photoOpening');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: 'user' }, width: { ideal: 1280 }, height: { ideal: 960 } }
    });
    if (attempt !== photoAttempt) {
      stream.getTracks().forEach(track => track.stop());
      return;
    }
    photoStream = stream;
    stream.getVideoTracks()[0]?.addEventListener('ended', () => {
      if (attempt !== photoAttempt) return;
      stopPhotoCamera();
      resetPhotoControls();
      photoStart.disabled = false;
      setPhotoFeedback('photoNoCamera');
    }, { once: true });
    photoVideo.srcObject = stream;
    await photoVideo.play();
    if (attempt !== photoAttempt) return;
    photoStart.hidden = true;
    photoCapture.hidden = false;
    photoVideo.hidden = false;
    photoOval.hidden = false;
    photoFrame.hidden = false;
    updatePhotoMode();
    setPhotoFeedback(photoStage === 'trial' ? 'photoLoading' : 'photoStageOfficialHint');
    startPhotoApplicationChecks();
    void guidePhotoFraming(attempt);
    void updatePhotoBackground();
  } catch (error) {
    if (attempt !== photoAttempt) return;
    stopPhotoCamera();
    setPhotoFeedback(error.name === 'NotAllowedError' ? 'photoDenied' : 'photoNoCamera');
  } finally {
    if (!photoStream || attempt === photoAttempt) photoStart.disabled = false;
  }
}

document.querySelector('#gia-han-photo-tools').addEventListener('click', () => {
  photoBackground.checked = false;
  photoStage = 'trial';
  photoLighting.checked = false;
  photoAutoFrame.checked = false;
  photoTimer.value = '0';
  for (const slider of [photoSmooth, photoUnderEye, photoBrows, photoFreckles, photoLipIntensity]) {
    slider.value = slider.defaultValue;
  }
  photoLipColor.querySelector('input[value=""]').checked = true;
  photoLook = undefined;
  photoDialog.showModal();
  void startPhotoCamera();
  photoBody.scrollTop = 0;
});
document.querySelector('#photo-close').addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('close', () => {
  if (photoDialog.open) return;
  stopPhotoCamera();
  resetPhotoControls();
  photoStart.disabled = false;
});
window.addEventListener('pagehide', () => {
  if (photoDialog.open) photoDialog.close();
  stopPhotoCamera();
  clearPhotoPreview();
});
photoStart.addEventListener('click', startPhotoCamera);
photoRetake.addEventListener('click', () => {
  if (photoStage !== 'trial') {
    void startPhotoCamera();
    return;
  }
  resumeTrialCamera();
  updatePhotoMode();
  setPhotoFeedback('photoLoading');
  void updatePhotoBackground();
  photoNextStage.focus({ preventScroll: true });
});
photoNextStage.addEventListener('click', () => changePhotoStage('official'));
photoPrevStage.addEventListener('click', () => changePhotoStage('trial'));

function changePhotoStage(stage) {
  if (stage === photoStage || !photoDialog.open) return;
  const leavingTrialPhoto = photoStage === 'trial' && !photoPreview.hidden;
  if (leavingTrialPhoto) resumeTrialCamera();
  stopPhotoCountdown();
  photoStage = stage;
  photoStableFrames = 0;
  photoGlassesSession = undefined;
  photoHairSession = undefined;
  photoEarSession = undefined;
  photoTimerStatus.hidden = true;
  updatePhotoShutter();
  updatePhotoMode();
  if (photoStream && !photoCapture.hidden) {
    photoPreparation.hidden = true;
    photoEditStatus.hidden = true;
    setPhotoFeedback(stage === 'trial' ? 'photoLoading' : 'photoStageOfficialHint');
    startPhotoApplicationChecks();
    if (leavingTrialPhoto) void updatePhotoBackground();
  } else if (!photoStart.disabled) {
    void startPhotoCamera();
  }
  photoDialog.scrollTop = 0;
  photoBody.scrollTop = 0;
  (stage === 'trial' ? photoStageTrial : photoStageOfficial).focus({ preventScroll: true });
}
photoBackground.addEventListener('change', updatePhotoBackground);
photoFormat.addEventListener('change', updatePhotoMode);
photoLighting.addEventListener('change', updatePhotoBackground);
photoAutoFrame.addEventListener('change', () => {
  photoFramingFace = photoLatestFace ? { ...photoLatestFace } : undefined;
  void updatePhotoBackground();
});
photoCancelTimer.addEventListener('click', () => {
  stopPhotoCountdown();
  (photoStage === 'trial' ? photoNextStage : photoStageOfficial).focus({ preventScroll: true });
});
photoCapture.addEventListener('click', () => {
  if (photoCapture.disabled) return;
  photoTimerStatus.hidden = true;
  const seconds = Number(photoTimer.value);
  if (!seconds) {
    captureCurrentPhoto();
    return;
  }
  photoCountdownDeadline = performance.now() + seconds * 1000;
  setPhotoCountdownControls(true);
  photoCountdown.hidden = false;
  photoCancelTimer.hidden = false;
  if (photoStage === 'trial') photoBody.scrollTop = 0;
  photoCancelTimer.focus({ preventScroll: true });
  updatePhotoShutter();
  tickPhotoCountdown();
});

function stopPhotoCountdown() {
  clearTimeout(photoCountdownTimeout);
  photoCountdownDeadline = 0;
  setPhotoCountdownControls(false);
  photoCountdown.hidden = true;
  photoCancelTimer.hidden = true;
  updatePhotoShutter();
}

function setPhotoCountdownControls(disabled) {
  for (const control of [photoTimer, photoFormat, photoNextStage, photoPrevStage, photoBackground, photoLighting,
    photoAutoFrame, photoSmooth, photoUnderEye, photoBrows, photoFreckles, photoLipColor]) {
    control.disabled = disabled;
  }
  photoLipIntensity.disabled = disabled || !photoLipColor.querySelector('input:checked').value;
}

function tickPhotoCountdown() {
  const remaining = photoCountdownDeadline - performance.now();
  if (remaining <= 0) {
    stopPhotoCountdown();
    captureCurrentPhoto();
    return;
  }
  const seconds = Math.ceil(remaining / 1000);
  photoCountdown.textContent = String(seconds);
  photoCountdownTimeout = setTimeout(tickPhotoCountdown, remaining - (seconds - 1) * 1000);
}

async function passportPrintJpeg(blob) {
  const header = new Uint8Array(await blob.slice(0, 20).arrayBuffer());
  // A JFIF density of 120 pixels per centimetre makes a 480 × 720 image 4 × 6 cm at print size.
  const jfif = new Uint8Array([0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 2, 0, 120, 0, 120, 0, 0]);
  const hasJfif = header[2] === 0xff && header[3] === 0xe0
    && String.fromCharCode(...header.slice(6, 11)) === 'JFIF\0';
  const offset = hasJfif ? 4 + (header[4] << 8) + header[5] : 2;
  return new Blob([blob.slice(0, 2), jfif, blob.slice(offset)], { type: 'image/jpeg' });
}

function resumeTrialCamera() {
  clearPhotoPreview();
  photoCapture.hidden = false;
  photoRetake.hidden = true;
  photoOval.hidden = false;
  void guidePhotoFraming(photoAttempt);
}

function showTrialPhoto(canvas) {
  try {
    photoPreview.src = canvas.toDataURL('image/jpeg', 0.92);
  } catch {
    photoTimerStatus.textContent = copy().photoSaveError;
    photoTimerStatus.hidden = false;
    return;
  }
  photoPreview.hidden = false;
  photoCapture.hidden = true;
  photoRetake.hidden = false;
  photoOval.hidden = true;
  cancelAnimationFrame(photoScan);
  photoStableFrames = 0;
  stopPhotoBackground();
  updatePhotoMode();
  setPhotoFeedback('photoTrialReview');
  photoBody.scrollTop = 0;
  photoNextStage.focus({ preventScroll: true });
}

function captureCurrentPhoto() {
  if (!activePhotoLandmarker || photoBackgroundPending || photoVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
  let hint;
  try {
    hint = checkPhotoAlignment(performance.now(), true);
  } catch {
    hint = 'photoManual';
  }
  if (hint !== 'photoReady' || photoStableFrames < 3) {
    photoTimerStatus.textContent = copy()[photoStage === 'trial' ? 'photoTrialRetry' : 'photoTimerRetry'];
    photoTimerStatus.hidden = false;
    photoStableFrames = 0;
    setPhotoFeedback(hint === 'photoReady' ? 'photoHolding' : hint);
    updatePhotoShutter();
    (photoStage === 'trial' ? photoStageTrial : photoStageOfficial).focus({ preventScroll: true });
    return;
  }
  const trial = photoStage === 'trial';
  const passport = photoFormat.value === 'passport';
  const format = photoFormat.value === 'trc' ? '2x3' : '4x6';
  const canvas = document.createElement('canvas');
  canvas.width = trial || format === '2x3' ? 240 : 480;
  canvas.height = canvas.width * 1.5;
  const crop = photoCrop();
  drawPhotoFrame(canvas, crop);
  if (activePhotoSegmenter) {
    try {
      applyWhitePhotoBackground(activePhotoSegmenter, canvas);
    } catch {
      reportPhotoBackgroundFailure();
      return;
    }
  }
  if (!applySelectedPhotoLook(canvas, crop)) return;
  if (trial) {
    showTrialPhoto(canvas);
    return;
  }
  const filename = `${passport ? 'mobility-vietnam-passport' : 'mobility-photo'}-${format}.jpg`;
  stopPhotoCamera();
  const attempt = photoAttempt;
  photoCapture.hidden = true;
  photoPreparation.hidden = true;
  photoFormat.disabled = true;
  photoBackground.disabled = true;
  photoLighting.disabled = true;
  photoAutoFrame.disabled = true;
  updatePhotoMode();
  canvas.toBlob(async blob => {
    if (attempt !== photoAttempt || !photoDialog.open) return;
    if (blob && passport) {
      try {
        blob = await passportPrintJpeg(blob);
      } catch {
        blob = null;
      }
      if (attempt !== photoAttempt || !photoDialog.open) return;
    }
    photoRetake.hidden = false;
    if (!blob) {
      photoFrame.hidden = true;
      setPhotoFeedback('photoSaveError');
      photoRetake.focus();
      return;
    }
    photoUrl = URL.createObjectURL(blob);
    photoPreview.src = photoUrl;
    photoPreview.hidden = false;
    photoVideo.hidden = true;
    photoOval.hidden = true;
    photoDownload.href = photoUrl;
    photoDownload.download = filename;
    photoDownload.hidden = false;
    updatePhotoMode();
    setPhotoFeedback('photoReview');
    photoDownload.focus();
  }, 'image/jpeg', 0.94);
}


const film = document.querySelector('#film');
const voice = document.querySelector('#voice');
const seek = document.querySelector('#seek');
const play = document.querySelector('#play-toggle');
const mute = document.querySelector('#mute');
const stage = document.querySelector('#stage');
let activeCue;
let activeScene;
const colors = { mail: '#f9bdac', file: '#ffe5c2', clock: '#ded7ff', pass: '#ffc2cc', check: '#c7efd8', bag: '#ffc2cc', plane: '#ffdfb8' };

function sceneArt(symbol, departure) {
  const shirt = departure ? '#f2b98d' : '#ee2454';
  return `<svg class="scene" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <path d="M46 242h300M57 219V96h121v123m-121-88h121m-61-35v105m104-113h104" stroke="#8a89c5" stroke-width="2" opacity=".55"/>
  <circle cx="193" cy="146" r="91" fill="#5452aa" opacity=".65"/><path d="M49 84v20m-10-10h20m259 40v24m-12-12h24" stroke="#f8b9c6" stroke-width="2"/>
  <ellipse cx="166" cy="247" rx="93" ry="12" fill="#10103e" opacity=".55"/>
  <g class="pop">
    <path d="M88 241v-35c0-34 30-56 58-56h22c34 0 60 25 60 57v34z" fill="${shirt}"/>
    <path d="M139 139h34v24c-6 15-25 17-34 1z" fill="#a96652"/>
    <path d="M124 107c0-27 11-42 32-42 24 0 38 16 38 41 0 30-17 53-36 53s-34-22-34-52z" fill="#c7886e"/>
    <path d="M123 121c-13-10-16-38 1-52 9-14 36-18 56-10 14 6 19 18 16 41-8-3-15-9-21-23-13 12-34 17-46 15z" fill="#19163e"/>
    <path d="M142 110h1m28 0h1m-26 23q10 7 18-1" stroke="#30182e" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M118 239v-26m82 26v-26" stroke="#24204d" stroke-opacity=".4" stroke-width="3"/>
  </g>
  <g class="float"><rect x="226" y="75" width="100" height="100" rx="10" fill="${colors[symbol]}"/><use href="#i-${symbol}" x="250" y="99" width="52" height="52" fill="none" stroke="#161746" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path d="M63 246h282" stroke="#a3a2d2" stroke-width="2"/>
  </svg>`;
}

const formatTime = seconds => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

function updatePlayer() {
  const duration = Number.isFinite(voice.duration) ? voice.duration : 0;
  seek.max = duration;
  seek.value = voice.currentTime;
  document.querySelector('#time').textContent = `${formatTime(voice.currentTime)} / ${formatTime(duration)}`;
  play.textContent = voice.paused ? copy().play : copy().pause;
  stage.classList.toggle('paused', voice.paused);
  const cue = filmCues.findLast(item => item.start <= voice.currentTime) || filmCues[0];
  if (!cue || cue === activeCue) return;
  const titles = [...new Set(filmCues.map(item => item.title))];
  const departure = cue.chapter.startsWith('02');
  const caption = document.querySelector('#caption');
  caption.lang = language;
  caption.textContent = cue[language];
  document.querySelector('#chapter').textContent = copy().chapters[Number(departure)];
  document.querySelector('#scene-title').textContent = language === 'en' ? englishScenes[titles.indexOf(cue.title)] : cue.title;
  if (activeScene !== cue.title) {
    document.querySelector('#scene-art').innerHTML = sceneArt(cue.icon, departure);
    activeScene = cue.title;
  }
  activeCue = cue;
}
function startPlayback() {
  voice.play().catch(() => { play.textContent = copy().play; });
}
document.querySelector('#open-film').addEventListener('click', () => {
  film.showModal();
  if (voice.ended) voice.currentTime = 0;
  updatePlayer();
  startPlayback();
});
document.querySelector('.close').addEventListener('click', () => film.close());
film.addEventListener('close', () => voice.pause());
play.addEventListener('click', () => voice.paused ? startPlayback() : voice.pause());
document.querySelector('#replay').addEventListener('click', () => {
  voice.currentTime = 0;
  startPlayback();
});
seek.addEventListener('input', () => { voice.currentTime = Number(seek.value); });
mute.addEventListener('click', () => {
  voice.muted = !voice.muted;
  mute.textContent = voice.muted ? copy().unmute : copy().mute;
  mute.setAttribute('aria-pressed', String(voice.muted));
});
['loadedmetadata', 'timeupdate', 'play', 'pause', 'ended', 'seeked'].forEach(event => voice.addEventListener(event, updatePlayer));


function openContainingDetails(target) {
  for (let detail = target?.closest('details'); detail; detail = detail.parentElement?.closest('details')) {
    detail.open = true;
  }
}

function revealDestination() {
  const id = location.hash.slice(1);
  if (isDashboard && legacyDataAnchors.has(id)) {
    location.replace(savedDataHref);
    return;
  }
  if (id.startsWith('highlight-site-')) {
    const note = readFaqHighlights().find(item => item.id === id.slice(10));
    if (isDashboard && note?.page === 'data') {
      location.replace(savedDataHref + location.hash);
      return;
    }
    if (note?.page === 'dashboard') {
      const anchoredTopic = guidePages.get(legacyPages[dashboardToolAnchor.exec(note.anchor)?.[1]]);
      const topic = note.topic || anchoredTopic;
      if ((isGuidePage && anchoredTopic) || (isDashboard && topic && topic !== calendarTopic)) {
        location.replace('?page=dashboard&topic=' + legacyPages[guides[topic].id] + location.hash);
        return;
      }
    }
    if (note && note.page === currentHighlightPage()) {
      const section = document.getElementById(note.section);
      const anchor = document.getElementById(note.anchor);
      openContainingDetails(anchor || section);
      if (section && !section.contains(anchor)) openContainingDetails(section);
      faqHighlighter.refresh();
      return document.querySelector(`mark[data-highlight="${note.id}"]`) || anchor || section || activeContent;
    }
  }
  if (isContact && id === 'consultation') {
    openConsultation(document.querySelector('#contact-page [data-open-consultation]'));
    return;
  }
  if (isFaq) {
    const link = /^faq-([1-9]\d*)(?:-(en|vi)-\d+-\d+)?$/.exec(id);
    const number = link?.[1];
    const entry = faqById.get(Number(number));
    if (entry) {
      faqTopicSelect.value = entry.topic;
      renderFaqQuestions(number);
      renderFaqAnswer();
      if (link[2]) {
        const mark = faqAnswer.querySelector(`mark[data-highlight="${id.slice(4)}"]`);
        if (mark) return mark;
      }
      return faqAnswer;
    }
    if (!id) {
      faqTopicSelect.value = history.state?.faqTopic || '';
      renderFaqQuestions('');
      renderFaqAnswer();
    }
  }
  if (isDashboard && !id.endsWith('-photo-tools')) {
    const topic = guidePages.get(legacyPages[dashboardToolAnchor.exec(id)?.[1]]);
    if (topic && topic !== calendarTopic) {
      const destination = new URL(location.href);
      destination.searchParams.set('topic', legacyPages[guides[topic].id]);
      location.replace(destination);
      return;
    }
  }
  let target = document.getElementById(id);
  const emptyGroup = isDashboard && target?.closest('.document-group[hidden]');
  if (emptyGroup) {
    target = dashboardChecklists.querySelector(`[data-pending-group="${CSS.escape(emptyGroup.id)}"]`) || target;
  }
  if (isDashboard && !target && /^dashboard-(faq|highlight)-/.test(id)) return document.querySelector('#dashboard-important');
  if (isDashboard) openContainingDetails(target);
  return target;
}

window.addEventListener('hashchange', () => {
  const target = revealDestination();
  target?.scrollIntoView();
  if (isFaq && target === faqAnswer) faqAnswerTitle.focus({ preventScroll: true });
});

async function consultationApi(endpoint, body) {
  const response = await fetch('./api/consultation/' + endpoint, body ? {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  } : undefined);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function initializeConsultation() {
  const form = document.querySelector('#consultation-form');
  const button = document.querySelector('#consultation-submit');
  const submitStatus = document.querySelector('#consultation-submit-status');
  const received = document.querySelector('#consultation-received');
  const extraFields = document.querySelector('#consultation-extra');
  const imageInput = document.querySelector('#consultation-image');
  const removeImage = document.querySelector('#consultation-remove-image');

  if (!onGitHubPages) {
    consultationApi('config').then(config => {
      extraFields.hidden = config.detailsAndImage !== true;
    }).catch(() => {});
  }

  let requestKey;
  let sending = false;
  let submitMessage = '';

  function render() {
    const t = copy();
    button.disabled = sending || onGitHubPages;
    submitStatus.textContent = onGitHubPages ? t.onlineServiceClosed : submitMessage ? t[submitMessage] || t.consultationServerError : '';
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const { name, email, topic, date, details } = Object.fromEntries(new FormData(form));
    requestKey ||= crypto.randomUUID();
    const data = { name: name.trim(), email: email.trim(), topic, date, requestKey, language };

    const submissionDialog = form.closest('dialog');
    sending = true;
    form.inert = true;
    received.hidden = true;
    submitMessage = 'consultationSending';
    render();
    try {
      if (!extraFields.hidden) {
        data.details = details.trim();
        const file = imageInput.files[0];
        if (file) {
          if (!imageInput.accept.split(',').includes(file.type) || !file.size || file.size > 3 * 1024 * 1024) {
            throw new Error('consultationImageInvalid');
          }
          const content = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result.split(',')[1]);
            reader.onerror = () => reject(new Error('consultationImageInvalid'));
            reader.readAsDataURL(file);
          });
          data.image = { type: file.type, content };
        }
      }
      const result = await consultationApi('requests', data);
      document.querySelector('#consultation-reference').textContent = result.reference;
      document.querySelector('#consultation-received-link').href = '?page=status&reference=' + encodeURIComponent(result.reference);
      received.hidden = false;
      submitMessage = '';
    } catch (error) {
      submitMessage = error.message;
    } finally {
      sending = false;
      form.inert = false;
      render();
      if (submissionDialog.open) {
        if (!received.hidden) document.querySelector('#consultation-received-title').focus();
        else button.focus();
      }
    }
  });

  form.addEventListener('input', () => {
    requestKey = undefined;
    received.hidden = true;
    submitMessage = '';
    removeImage.hidden = !imageInput.files.length;
    render();
  });
  removeImage.addEventListener('click', () => {
    imageInput.value = '';
    imageInput.dispatchEvent(new Event('input', { bubbles: true }));
    imageInput.focus();
  });

  render();
  return render;
}

function initializeRequestStatus() {
  const form = document.querySelector('#request-status-form');
  const message = document.querySelector('#request-status-message');
  const result = document.querySelector('#request-status-result');
  const reference = new URLSearchParams(location.search).get('reference');
  if (/^GM-[0-9A-F]{16}$/i.test(reference || '')) document.querySelector('#status-reference').value = reference.toUpperCase();
  const button = form.querySelector('button');
  const labels = {
    pending: 'consultationStagePending',
    accepted: 'consultationStageAccepted',
    failed: 'consultationStageFailed',
    blocked: 'consultationStageBlocked'
  };
  let resultData;
  let checking = false;
  let statusKey = '';

  function render() {
    const t = copy();
    button.disabled = checking || onGitHubPages;
    message.textContent = onGitHubPages ? t.onlineServiceClosed : statusKey ? t[statusKey] || t.consultationServerError : '';
    result.hidden = !resultData;
    if (!resultData) return;
    document.querySelector('#status-result-reference').textContent = resultData.reference;
    const date = new Date(resultData.createdAt);
    const dateElement = document.querySelector('#status-result-date');
    dateElement.dateTime = date.toISOString();
    dateElement.textContent = new Intl.DateTimeFormat(language === 'vi' ? 'vi-VN' : 'en-GB', {
      dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh'
    }).format(date) + ' (UTC+7)';
    for (const key of ['team', 'confirmation']) {
      const cell = document.querySelector('#status-' + key);
      cell.dataset.stage = resultData[key];
      cell.textContent = t[labels[resultData[key]]];
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (checking) return;
    const data = Object.fromEntries(new FormData(form));
    checking = true;
    form.inert = true;
    statusKey = 'consultationChecking';
    resultData = undefined;
    render();
    try {
      resultData = await consultationApi('status', data);
      statusKey = '';
    } catch (error) {
      statusKey = error.message;
    } finally {
      checking = false;
      form.inert = false;
      render();
      if (resultData) document.querySelector('#request-status-result-title').focus();
      else button.focus();
    }
  });
  form.addEventListener('input', () => {
    resultData = undefined;
    statusKey = '';
    render();
  });
  return render;
}

let updateConsultation;
const updateRequestStatus = isRequestStatus ? initializeRequestStatus() : null;

const consultationDialog = document.querySelector('#consultation-dialog');
let consultationScrollPosition;
let consultationOpener;

function openConsultation(opener) {
  if (consultationDialog.open) return;
  consultationOpener = opener;
  consultationScrollPosition = window.scrollY;
  consultationDialog.showModal();
  updateConsultation ||= initializeConsultation();
}

document.querySelectorAll('[data-open-consultation]').forEach(button => {
  button.addEventListener('click', () => openConsultation(button));
});

consultationDialog.querySelector('.consultation-close').addEventListener('click', () => consultationDialog.close());
consultationDialog.addEventListener('close', () => {
  window.scrollTo({ top: consultationScrollPosition, behavior: 'instant' });
  consultationOpener?.focus({ preventScroll: true });
});

const planStorageKey = 'mobility-saved-plan';
const planAdviceLinks = {
  custom: {photo: checklistSources.photoTools.url},
  renew: {
    travel: '?page=faq#faq-13',
    photo: checklistSources.photoTools.url,
    trc: '?page=dashboard#gia-han-documents-residence',
    dependants: '?page=dashboard#gia-han-doc-family'
  },
  exit: {
    flight: guideRoutes.exit + '#' + guideStepId(guides.exit, 1),
    visa: guideRoutes.exit + '#' + guideStepId(guides.exit, 2),
    dependants: '?page=dashboard#xuat-nhap-canh-doc-dependants'
  }
};
const planDateKinds = { target: 'planDateTarget', trcExpiry: 'planDateTrc', flight: 'planDateFlight', permitExpiry: 'planDatePermit', lastDay: 'planDateLastDay', visaExpiry: 'planDateVisa' };

function planFaqTopic(id) {
  return id >= 12 ? 'renew' : 'exit';
}

function calendarHref(topic, date = '', eventId = '') {
  return '?page=dashboard&amp;topic=' + (topic === 'exit' ? 'departure' : 'visa-renewal')
    + (date ? '&amp;date=' + date : '') + (eventId ? '&amp;event=' + encodeURIComponent(eventId) : '') + '#dashboard-calendar';
}

function parseSavedPlan(saved) {
  if (!saved || !Object.hasOwn(planAdviceLinks, saved.topic)) return null;
  const plan = {
    topic: saved.topic,
    notes: typeof saved.notes === 'string' ? saved.notes.slice(0,1200) : '',
    date: validGuideDate(saved.date) ? saved.date : '',
    family: ['yes', 'no'].includes(saved.family) ? saved.family : '',
    advice: Array.isArray(saved.advice)
      ? saved.advice.filter(key => Object.hasOwn(planAdviceLinks[saved.topic], key)) : []
  };
  if (saved.dateKind !== 'target' && Object.hasOwn(planDateKinds, saved.dateKind)) plan.dateKind = saved.dateKind;
  if (plan.family === 'yes' && Array.isArray(saved.people)) {
    plan.people = ['spouse', 'child'].filter(person => saved.people.includes(person));
  }
  if (saved.milestones && typeof saved.milestones === 'object') {
    plan.milestones = Object.fromEntries(Object.entries(saved.milestones)
      .filter(([kind, date]) => Object.hasOwn(planDateKinds, kind) && validGuideDate(date)));
  }
  if (faqById.has(saved.faqId) && planFaqTopic(saved.faqId) === plan.topic) plan.faqId = saved.faqId;
  if (saved.unanswered === true) plan.unanswered = true;
  const wording = saved.wording;
  if (wording && ['en', 'vi'].includes(wording.lang) && (wording.kind === 'plan' || wording.on === vietnamDate.format())
      && typeof wording.text === 'string' && wording.text.length <= 2500 && typeof wording.timing === 'string') {
    plan.wording = { text: wording.text, lang: wording.lang, on: wording.on, timing: wording.timing };
    if (wording.kind === 'plan') plan.wording.kind = 'plan';
    if (wording.server === true && typeof wording.question === 'string') {
      Object.assign(plan.wording, {server:true, question:wording.question.slice(0,1200),
        sources:Array.isArray(wording.sources) ? wording.sources.filter(source => source && typeof source.href === 'string' && typeof source.title === 'string').slice(0,3) : []});
    }
  }
  if (Object.hasOwn(timelineOptions,plan.topic) && validGuideDate(saved.start) &&
      typeof saved.uid === 'string' && /^[a-f0-9-]{36}$/i.test(saved.uid) && Array.isArray(saved.timeline)) {
    const ids = new Set();
    const rows = [];
    for (const row of saved.timeline) {
      const own = row && /^own-[a-f0-9-]{36}$/i.test(row.id) && typeof row.title === 'string' && row.title.trim().length > 0 && row.title.length <= 160;
      if (row && (own || Object.hasOwn(timelineTasks.en,row.id)) && !ids.has(row.id) && validGuideDate(row.date)) {
        ids.add(row.id);
        rows.push({id:row.id, date:row.date, done:row.done === true, ...(own ? {title:row.title} : {}), ...(row.moved === true ? {moved:true} : {})});
      }
    }
    if (rows.length) {
      Object.assign(plan,{uid:saved.uid, start:saved.start, timeline:rows,
        extras:timelineOptions[plan.topic].filter(id => ids.has(id)), tips:{}});
      for (const lang of ['en','vi']) {
        const tips = saved.tips?.[lang];
        if (tips && typeof tips === 'object') {
          plan.tips[lang] = Object.fromEntries(Object.entries(tips).filter(([id,tip]) =>
            ids.has(id) && typeof tip === 'string' && tip.length >= 5 && tip.length <= 550));
          if (!Object.keys(plan.tips[lang]).length) delete plan.tips[lang];
        }
      }
    }
  }
  return plan;
}

function loadSavedPlan(topic) {
  try {
    const stored = topic && localStorage.getItem(planStorageKey + '-' + topic);
    if (stored) return parseSavedPlan(JSON.parse(stored));
    const latest = parseSavedPlan(JSON.parse(localStorage.getItem(planStorageKey)));
    return !topic || latest?.topic === topic ? latest : null;
  } catch { return null; }
}

function storePlan(plan) {
  const previous = loadSavedPlan();
  if (previous && previous.topic !== plan.topic && !localStorage.getItem(planStorageKey + '-' + previous.topic)) {
    // Preserve the single plan saved by earlier versions when the other topic is saved first.
    localStorage.setItem(planStorageKey + '-' + previous.topic, JSON.stringify(previous));
  }
  const data = JSON.stringify(plan);
  localStorage.setItem(planStorageKey + '-' + plan.topic, data);
  localStorage.setItem(planStorageKey, data);
}

function planTitle(plan) {
  if (plan.topic !== 'custom') return planDetails[language].topics[plan.topic];
  return plan.advice.includes('photo') ? plannerReplies[language].photoGoal : plannerReplies[language].customGoal;
}

function planDateLabel(date) {
  return formatGuideDate(Date.parse(date), { dateStyle: 'medium' });
}

function saveTimelineFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function timelineCalendar(plan, rows) {
  const escape = value => value.replaceAll('\\','\\\\').replaceAll('\n','\\n').replaceAll(',','\\,').replaceAll(';','\\;');
  const encoder = new TextEncoder();
  function fold(line) {
    let part = '', size = 0, result = '';
    for (const char of line) {
      const bytes = encoder.encode(char).length;
      if (size + bytes > 75) { result += part + '\r\n'; part = ' '; size = 1; }
      part += char;
      size += bytes;
    }
    return result + part;
  }
  const stamp = new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Global Mobility//Personal timeline//EN','CALSCALE:GREGORIAN'];
  for (const row of rows) {
    lines.push('BEGIN:VEVENT', 'UID:' + plan.uid + '-' + row.id + '@mobility.invalid', 'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + row.date.replaceAll('-',''), 'SUMMARY:' + escape(row.title),
      'DESCRIPTION:' + escape([row.detail,row.status].filter(Boolean).join('\n')), 'TRANSP:TRANSPARENT','END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return new Blob([lines.map(fold).join('\r\n') + '\r\n'], {type:'text/calendar;charset=utf-8'});
}

// Package the parts of a small Excel workbook as uncompressed ZIP entries.
function workbookArchive(parts) {
  const encoder = new TextEncoder();
  const content = [], directory = [];
  let offset = 0, directoryLength = 0;
  for (const [path, xml] of Object.entries(parts)) {
    const name = encoder.encode(path), data = encoder.encode(xml);
    let crc = -1;
    for (const byte of data) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    const header = new Uint8Array(30 + name.length), local = new DataView(header.buffer);
    local.setUint32(0,0x04034b50,true);
    local.setUint16(4,20,true);
    local.setUint16(12,33,true); // 1 January 1980, the first ZIP date.
    local.setUint32(14,~crc,true);
    local.setUint32(18,data.length,true);
    local.setUint32(22,data.length,true);
    local.setUint16(26,name.length,true);
    header.set(name,30);
    content.push(header,data);
    const index = new Uint8Array(46 + name.length), central = new DataView(index.buffer);
    central.setUint32(0,0x02014b50,true);
    central.setUint16(4,20,true);
    index.set(header.subarray(4,30),6);
    central.setUint32(42,offset,true);
    index.set(name,46);
    directory.push(index);
    directoryLength += index.length;
    offset += header.length + data.length;
  }
  const end = new Uint8Array(22), footer = new DataView(end.buffer);
  footer.setUint32(0,0x06054b50,true);
  footer.setUint16(8,directory.length,true);
  footer.setUint16(10,directory.length,true);
  footer.setUint32(12,directoryLength,true);
  footer.setUint32(16,offset,true);
  return new Blob([...content,...directory,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}

function timelineWorkbook(rows) {
  const t = copy();
  const xmlText = text => text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const cell = (ref, text, style = 0) => `<c r="${ref}" s="${style}" t="inlineStr"><is><t>${xmlText(text)}</t></is></c>`;
  const headers = [t.tlDate,t.tlTask,t.tlDetails,t.tlStatus];
  const sheetRows = ['<row r="1">' + headers.map((value,i) => cell('ABCD'[i] + '1',value,2)).join('') + '</row>'];
  rows.forEach((row,i) => {
    const n = i + 2, serial = (Date.parse(row.date) - Date.UTC(1899,11,30)) / dayInMs;
    sheetRows.push(`<row r="${n}"><c r="A${n}" s="1"><v>${serial}</v></c>${cell('B'+n,row.title)}${cell('C'+n,row.detail)}${cell('D'+n,row.status)}</row>`);
  });
  const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const pkg = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
  return workbookArchive({
    '[Content_Types].xml': `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${mime}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${mime}worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${mime}styles+xml"/></Types>`,
    '_rels/.rels': `<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${main}" xmlns:r="${rel}"><sheets><sheet name="${t.tlTitle}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${rel}/styles" Target="styles.xml"/></Relationships>`,
    'xl/styles.xml': `<styleSheet xmlns="${main}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf numFmtId="14" applyNumberFormat="1"/><xf fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    'xl/worksheets/sheet1.xml': `<worksheet xmlns="${main}"><cols><col min="1" max="1" width="18" customWidth="1"/><col min="2" max="2" width="43" customWidth="1"/><col min="3" max="3" width="108" customWidth="1"/><col min="4" max="4" width="20" customWidth="1"/></cols><sheetData>${sheetRows.join('')}</sheetData><autoFilter ref="A1:D${sheetRows.length}"/></worksheet>`
  });
}

function escapeTimelineText(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

function timelineRows(plan) {
  const t = copy();
  const rows = plan.timeline.map(task => {
    const [title, guide] = task.title ? [task.title, ''] : timelineTasks[language][task.id];
    return {...task, title, detail: plan.tips?.[language]?.[task.id] || guide, status: task.done ? t.tlDone : t.tlPending};
  });
  if (plan.date) rows.push({id:'milestone', date:plan.date, title:t[planDateKinds[plan.dateKind || 'target']], detail:t.tlUntil, status:''});
  return rows.sort((a,b) => a.date.localeCompare(b.date));
}

function prepareTimeline(plan) {
  const ids = [plan.topic + 'Review', ...plan.extras];
  if (plan.family === 'yes') ids.push(...(plan.people.length ? plan.people : ['family']));
  ids.push(plan.topic + 'Send',plan.topic + 'Track');
  const start = Date.parse(plan.start);
  const availableDays = (Date.parse(plan.date || maxGuideDate) - start) / dayInMs;
  const span = Math.min(Math.max(0,availableDays - (plan.date ? 1 : 0)), (ids.length-1) * (plan.date ? 7 : 3));
  return ids.map((id, index) => ({id, done:false,
    date:new Date(start + Math.round(span * index / (ids.length-1)) * dayInMs).toISOString().slice(0,10)}));
}

function initializePlanner() {
  const form = document.getElementById('plan-form');
  const result = document.getElementById('plan-result');
  const start = form.elements.startDate, target = form.elements.targetDate, kind = form.elements.dateKind;
  const panels = [...form.querySelectorAll('[data-plan-step]')];
  const progress = [...form.querySelectorAll('.plan-stepper li')];
  const back = document.getElementById('plan-back');
  const buttons = [...form.querySelectorAll('[data-plan-example]')];
  const highlight = pageUrl.hash.startsWith('#highlight-site-plan-')
    && readFaqHighlights().find(item => pageUrl.hash === '#highlight-' + item.id);
  const draft = highlight ? highlight.setup : readPlanDraft(history.state);
  let plan = highlight ? parseSavedPlan(highlight.plan) : pageUrl.searchParams.get('view') === 'saved' ? loadSavedPlan(pageUrl.searchParams.get('topic') === 'custom' ? 'custom' : guidePages.get(pageUrl.searchParams.get('topic'))) : null;
  if (!highlight && draft?.plan) {
    const savedCopy = draft.saved && loadSavedPlan(draft.plan.topic);
    plan = (savedCopy && savedCopy.uid === draft.plan.uid ? savedCopy : parseSavedPlan(draft.plan)) || plan;
  }
  if (plan && !plan.timeline && Object.hasOwn(timelineOptions,plan.topic)) {
    plan.start = plan.date && plan.date < vietnamDate.format() ? plan.date : vietnamDate.format();
    plan.uid = crypto.randomUUID();
    plan.extras = timelineOptions[plan.topic].filter(id => plan.advice.includes(id));
    plan.people ||= [];
    plan.timeline = prepareTimeline(plan);
  }
  let saved = Boolean(plan && !highlight && (draft ? draft.saved && loadSavedPlan(plan?.topic)?.uid === plan.uid : true));
  let goal = ['exit','renew'].includes(plan?.topic) ? plan.topic : (guidePages.get(pageUrl.searchParams.get('topic')) || '');
  const extras = {renew:new Set(), exit:new Set()};
  if (plan && goal) for (const id of plan.extras || []) extras[goal].add(id);
  start.min = target.min = minGuideDate;
  start.max = target.max = maxGuideDate;
  start.value = plan?.start || vietnamDate.format();
  target.value = plan?.date || '';
  kind.value = plan?.dateKind || 'target';
  form.elements.family.value = plan?.family || '';
  for (const input of form.querySelectorAll('[name=traveller]')) input.checked = Boolean(plan?.people?.includes(input.value));
  let step = plan ? 3 : goal ? 1 : 0;
  if (draft && Number.isInteger(draft.step) && draft.step >= 0 && draft.step <= 3) {
    goal = Object.hasOwn(timelineOptions, draft.goal) ? draft.goal : '';
    step = draft.step === 3 && plan ? 3 : goal ? Math.min(draft.step,2) : 0;
    start.value = validGuideDate(draft.start) ? draft.start : '';
    target.value = validGuideDate(draft.target) ? draft.target : '';
    kind.value = Object.hasOwn(planDateKinds,draft.kind) ? draft.kind : 'target';
    form.elements.family.value = ['yes','no'].includes(draft.family) ? draft.family : '';
    for (const input of form.querySelectorAll('[name=traveller]')) input.checked = Array.isArray(draft.people) && draft.people.includes(input.value);
    for (const [topic,options] of Object.entries(timelineOptions)) {
      extras[topic] = new Set(options.filter(id => Array.isArray(draft.extras?.[topic]) && draft.extras[topic].includes(id)));
    }
  }
  let pending, requestLanguage, renderedLanguage;
  let saveError = false;

  function refreshChoices() {
    for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.planExample === goal));
    target.min = start.value || minGuideDate;
    document.getElementById('plan-travellers').hidden = form.elements.family.value !== 'yes';
    const familyGuide = document.getElementById('plan-family-guide');
    familyGuide.hidden = !goal;
    if (goal) {
      familyGuide.href = planAdviceLinks[goal].dependants;
      familyGuide.textContent = copy().planFamilyGuide;
    }
    document.getElementById('plan-extra').hidden = !goal;
    document.getElementById('plan-extra-choices').innerHTML = (timelineOptions[goal] || []).map(id =>
      `<label><input type="checkbox" name="extra" value="${id}" ${extras[goal].has(id) ? 'checked' : ''}><span>${copy().planExtraLabels[id]}</span></label>`).join('');
    const allowed = goal === 'renew' ? ['target','permitExpiry','trcExpiry','flight'] : goal === 'exit' ? ['target','flight','lastDay','visaExpiry'] : Object.keys(planDateKinds);
    for (const option of kind.options) option.hidden = option.disabled = !allowed.includes(option.value);
    if (!allowed.includes(kind.value)) kind.value = 'target';
  }

  function rememberStep(fromStep = null) {
    const data = {step, goal, plan, saved, start:start.value, target:target.value, kind:kind.value,
      family:form.elements.family.value, people:[...form.querySelectorAll('[name=traveller]:checked')].map(input => input.value),
      extras:{renew:[...extras.renew], exit:[...extras.exit]}};
    if (refreshAfterExternalReset()) return;
    const state = {...history.state};
    delete state.planBuilder;
    if (fromStep !== null || !state.planDraftKey || state.planRevision !== dataRevision) {
      state.planDraftKey = draftPrefix + crypto.randomUUID();
    }
    state.planRevision = dataRevision;
    state.planStep = step;
    try { sessionStorage.setItem(state.planDraftKey, JSON.stringify(data)); }
    catch { /* Navigation within this page still works without persistent drafts. */ }
    if (fromStep !== null) {
      state.previousPlanStep = fromStep;
      const url = new URL(location.href);
      url.hash = step === 3 ? 'plan-result' : '';
      history.pushState(state,'',url);
    } else history.replaceState(state,'');
  }

  function showStep(focus = false) {
    const dashboard = '?page=dashboard' + (goal ? '&topic=' + legacyPages[guides[goal].id] : '');
    document.getElementById('plan-calendar-tool').href = dashboard + '#dashboard-calendar';
    document.getElementById('plan-saved-tool').href = dashboard + '#dashboard-plan-title';
    const complete = step === 3 && Boolean(plan);
    form.closest('.plan-hero').hidden = complete;
    result.hidden = !complete;
    panels.forEach((panel, index) => {
      panel.hidden = index !== step;
      if (index === step) progress[index].setAttribute('aria-current','step');
      else progress[index].removeAttribute('aria-current');
      progress[index].classList.toggle('completed',index < step);
    });
    back.hidden = step === 0;
    const heading = complete ? document.getElementById('plan-result-title') : panels[step].querySelector('h2');
    document.title = (complete ? heading.textContent : copy().planStepPosition(step + 1) + ' · ' + progress[step].querySelector('strong').textContent) + ' | Plan with AI';
    if (focus) {
      document.getElementById('plan-update-status').textContent = complete ? '' : copy().planStepPosition(step + 1);
      heading.focus({preventScroll:true});
      const area = complete ? result : document.getElementById('plan-builder');
      const bounds = area.getBoundingClientRect();
      if (bounds.top < 0 || bounds.top > window.innerHeight / 2) area.scrollIntoView({block:'start'});
    }
  }

  function goTo(next) {
    const previous = step;
    step = next;
    rememberStep(previous);
    showStep(true);
  }

  back.addEventListener('click', () => {
    if (step > 0 && step < 3) {
      if (history.state?.previousPlanStep === step - 1) { history.back(); return; }
      step--;
      rememberStep();
      showStep(true);
    }
  });
  document.getElementById('plan-next').addEventListener('click', () => goTo(2));
  window.addEventListener('popstate', event => {
    if (refreshAfterExternalReset()) return;
    const restored = readPlanDraft(event.state);
    const destination = restored?.step ?? (event.state?.planRevision === dataRevision ? event.state?.planStep : undefined);
    if (!Number.isInteger(destination) || destination === step) return;
    if (destination === 3 && !plan) {
      plan = parseSavedPlan(restored?.plan);
      saved = Boolean(plan && restored.saved && loadSavedPlan(plan?.topic)?.uid === plan.uid);
      render();
    }
    step = destination === 3 && !plan ? 0 : destination;
    rememberStep();
    showStep(true);
  });

  function writeSaved() {
    if (refreshAfterExternalReset()) return;
    try { storePlan(plan); saved = true; saveError = false; }
    catch { saveError = true; }
  }
  function statusText() {
    if (pending) return copy().tlWorking;
    return Object.keys(plan.tips?.[language] || {}).length ? copy().tlAi : copy().tlBasis;
  }
  function render() {
    const t = copy();
    result.hidden = step !== 3 || !plan;
    displayedPlan = plan;
    if (!plan) return;
    const editButton = `<button type="button" class="plan-back timeline-edit" data-edit-choices><span aria-hidden="true">←</span> ${t.planEditChoices}</button>`;
    if (!plan.timeline) {
      result.innerHTML = `${editButton}<h1 id="plan-result-title" tabindex="-1">${t.tlOld}</h1><h3>${planTitle(plan)}</h3><p class="timeline-legacy"></p>`;
      result.querySelector('p').textContent = [plan.notes,plan.wording?.text || (plan.advice.includes('photo') ? plannerReplies[language].photoSteps.join('\n') : ''),plan.date ? planDateLabel(plan.date) : ''].filter(Boolean).join('\n\n');
      return;
    }
    const rows = timelineRows(plan);
    const actionable = rows.filter(row => row.id !== 'milestone');
    const completed = actionable.filter(row => row.done).length;
    result.innerHTML = `${editButton}<div class="timeline-header"><div><p class="timeline-topic">${planTitle(plan)}</p>
      <h1 id="plan-result-title" tabindex="-1">${t.tlTitle}</h1></div>
      <div class="timeline-progress"><label for="timeline-progress">${t.tlProgress(completed,actionable.length)}</label>
      <progress id="timeline-progress" value="${completed}" max="${actionable.length}"></progress></div></div>
      <p>${t.tlNote}</p>${plan.wording?.text || plan.notes ? '<p class="timeline-legacy"></p>' : ''}
      <ol class="personal-timeline">${rows.map(row => row.id === 'milestone'
        ? `<li class="timeline-milestone"><span class="timeline-marker">${icon('calendar')}</span><div><strong>${escapeTimelineText(row.title)}</strong>
            <time datetime="${row.date}">${planDateLabel(row.date)}</time></div></li>`
        : `<li data-step="${row.id}" class="timeline-item${row.done ? ' is-done' : ''}">
            <label class="timeline-task"><input type="checkbox" data-done="${row.id}" ${row.done ? 'checked' : ''}>
            <span>${escapeTimelineText(row.title)}</span></label>
            <p data-task-detail="${row.id}" ${row.id.startsWith('own-') ? 'hidden' : ''}></p>
            ${row.id.startsWith('own-') ? `<button class="timeline-remove" data-remove="${row.id}" type="button">${t.tlRemove}</button>` : ''}
            ${row.id === 'photo' ? `<a class="timeline-photo" href="${planAdviceLinks.renew.photo}">${plannerReplies[language].photoCamera}</a>` : ''}
            <label class="timeline-date"><span>${t.tlDate}</span><input aria-label="${t.tlDate} · ${escapeTimelineText(row.title)}" type="date" min="${minGuideDate}" max="${maxGuideDate}" data-date="${row.id}" value="${row.date}"></label></li>`).join('')}</ol>
      ${plan.family === 'yes' ? `<div class="timeline-family-links"><a class="guide-detail-link" href="${planAdviceLinks[plan.topic].dependants}">${t.planFamilyGuide}</a>
        ${plan.topic === 'exit' ? `<a class="guide-detail-link" href="?page=faq#faq-4">${t.planFlightFamilyFaq}</a>` : ''}</div>` : ''}
      <form id="timeline-add"><label>${t.tlOwn}<input name="title" maxlength="160" required></label>
        <label>${t.tlDate}<input type="date" name="date" min="${minGuideDate}" max="${maxGuideDate}" value="${plan.start}" required></label>
        <button type="submit" class="button qa-link">${t.tlAdd}</button></form>
      <p id="timeline-ai-state" role="status">${statusText()}</p>
      <div class="plan-result-actions timeline-actions">
        <button type="button" id="timeline-ics" class="button red">${icon('calendar')}${t.tlCalendar}</button>
        <button type="button" id="timeline-xlsx" class="button qa-link">${icon('file')}${t.tlExcel}</button>
        ${saved ? `<a class="guide-detail-link" href="?page=dashboard&amp;topic=${legacyPages[guides[plan.topic].id]}#dashboard-plan-title">${t.tlOpenSaved}</a>`
          : `<button type="button" id="plan-save" class="guide-detail-link">${t.planSave}</button>`}
      </div><p id="plan-save-status" role="status">${saveError ? t.planSaveError : saved ? t.planSaved : ''}</p>
      ${saved ? `<a class="guide-detail-link" href="${calendarHref(plan.topic,(rows.find(row => !row.done) || rows[0]).date)}">${t.planOpenCalendar}</a>` : ''}`;
    const legacy = result.querySelector('.timeline-legacy');
    if (legacy) legacy.textContent = [plan.notes,plan.wording?.text].filter(Boolean).join('\n\n');
    for (const row of actionable) result.querySelector(`[data-task-detail="${row.id}"]`).textContent = row.detail;
  }

  // The suggested dates stay editable while the server tailors the instructions.
  async function refine() {
    if (onGitHubPages) return;
    pending?.abort();
    const controller = new AbortController();
    const current = plan, lang = language;
    pending = controller;
    requestLanguage = lang;
    result.querySelector('#timeline-ai-state').textContent = statusText();
    try {
      const response = await fetch('./api/planner/answer',{method:'POST', signal:controller.signal,
        headers:{'Content-Type':'application/json'}, body:JSON.stringify({mode:'timeline',lang,topic:current.topic,
          family:current.family,dateKind:planDateKinds[current.dateKind || 'target'],date:current.date,
          tasks:current.timeline.filter(task => !task.title).map(({id,date}) => ({id,date}))})});
      if (!response.ok || !response.headers.get('content-type')?.includes('application/x-ndjson')) return;
      const events = (await response.text()).trim().split('\n').map(line => JSON.parse(line));
      if (events.at(-1)?.type !== 'done' || current !== plan || controller.signal.aborted || lang !== language) return;
      const answer = events.filter(event => event.type === 'delta').map(event => event.text).join('');
      const tips = {};
      for (const line of answer.split('\n')) {
        const match = line.trim().match(/^([a-zA-Z]+)\s*\|\s*(.{5,550})$/);
        if (match && current.timeline.some(task => task.id === match[1])) tips[match[1]] = match[2].trim();
      }
      if (Object.keys(tips).length) {
        current.tips ||= {};
        current.tips[lang] = tips;
        if (saved) {
          const latest = loadSavedPlan(current.topic);
          if (latest?.uid === current.uid) {
            latest.tips[lang] = tips;
            try {
              const data = JSON.stringify(latest);
              localStorage.setItem(planStorageKey + '-' + latest.topic, data);
              if (loadSavedPlan()?.uid === latest.uid) localStorage.setItem(planStorageKey, data);
            } catch { saveError = true; }
          }
        }
        rememberStep();
        for (const [id,tip] of Object.entries(tips)) result.querySelector(`[data-task-detail="${id}"]`).textContent = tip;
      }
    } catch { /* The editable timeline is available while the model is offline. */ }
    finally {
      if (pending === controller) {
        pending = null;
        const status = result.querySelector('#timeline-ai-state');
        if (status) status.textContent = statusText();
      }
    }
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    goal = button.dataset.planExample;
    refreshChoices();
    goTo(1);
  }));
  form.addEventListener('change', event => {
    const input = event.target;
    if (input.name === 'extra') {
      if (input.checked) extras[goal].add(input.value);
      else extras[goal].delete(input.value);
    }
    if (input.name === 'family' || input === start) refreshChoices();
    rememberStep();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (step !== 2 || !goal) return;
    const family = form.elements.family.value;
    const selection = {topic:goal, start:start.value, date:target.value, dateKind:kind.value, family,
      extras:timelineOptions[goal].filter(id => extras[goal].has(id)),
      people:family === 'yes' ? [...form.querySelectorAll('[name=traveller]:checked')].map(input => input.value) : []};
    const same = plan?.timeline && Object.entries(selection).every(([key,value]) =>
      JSON.stringify(plan[key] ?? (key === 'dateKind' ? 'target' : [])) === JSON.stringify(value));
    if (!same) {
      pending?.abort();
      pending = null;
      const previous = plan?.timeline && plan.topic === goal ? plan : null;
      saved = saveError = false;
      const timeline = prepareTimeline(selection).map(task => {
        const existing = previous?.timeline.find(row => row.id === task.id);
        return existing ? {...task, done:existing.done, ...(existing.moved ? {date:existing.date, moved:true} : {})} : task;
      });
      timeline.push(...(previous?.timeline.filter(row => row.title) || []));
      plan = {...selection, uid:previous?.uid || crypto.randomUUID(), timeline};
    }
    render();
    goTo(3);
    if (!pending && !plan.tips?.[language]) void refine();
  });
  result.addEventListener('submit', event => {
    if (event.target.id !== 'timeline-add') return;
    event.preventDefault();
    const {title,date} = event.target.elements;
    if (!title.value.trim() || !validGuideDate(date.value)) { title.focus(); return; }
    plan.timeline.push({id:'own-'+crypto.randomUUID(), title:title.value.trim(), date:date.value, done:false});
    if (saved) writeSaved();
    rememberStep();
    render();
    result.querySelector('#timeline-add [name=title]').focus({preventScroll:true});
  });
  result.addEventListener('change', event => {
    const input = event.target;
    const id = input.dataset.done || input.dataset.date;
    const step = plan?.timeline?.find(row => row.id === id);
    if (!step) return;
    if (input.dataset.done) step.done = input.checked;
    else if (validGuideDate(input.value)) { step.date = input.value; step.moved = true; }
    else { input.value = step.date; return; }
    if (saved) writeSaved();
    rememberStep();
    render();
    result.querySelector(input.dataset.done ? `[data-done="${id}"]` : `[data-date="${id}"]`).focus({preventScroll:true});
  });
  result.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.hasAttribute('data-edit-choices')) { goTo(0); return; }
    if (!button || !plan?.timeline) return;
    if (button.dataset.remove) {
      plan.timeline = plan.timeline.filter(row => row.id !== button.dataset.remove);
      if (saved) writeSaved();
      rememberStep();
      render();
      result.querySelector('#timeline-add [name=title]').focus({preventScroll:true});
    } else if (button.id === 'plan-save') {
      writeSaved();
      rememberStep();
      render();
      result.querySelector(saved ? '.timeline-actions a' : '#plan-save')?.focus({preventScroll:true});
    } else if (button.id === 'timeline-ics' || button.id === 'timeline-xlsx') {
      const rows = timelineRows(plan), calendar = button.id === 'timeline-ics';
      saveTimelineFile(calendar ? timelineCalendar(plan,rows) : timelineWorkbook(rows),
        'rmit-' + plan.topic + '-' + plan.start + (calendar ? '.ics' : '.xlsx'));
    }
  });
  return function update() {
    refreshChoices();
    document.getElementById('plan-how-steps').innerHTML = planDetails[language].howTo.map(([symbol,title,detail],i) =>
      `<li>${icon(symbol)}<div><span class="plan-how-number">${copy().guideStepNumber(i+1)}</span><h3>${title}</h3><p>${detail}</p></div></li>`).join('');
    if (requestLanguage && requestLanguage !== language) { pending?.abort(); pending = null; }
    render();
    showStep();
    rememberStep();
    if (step === 3 && plan?.timeline && renderedLanguage !== language && !plan.tips?.[language]) void refine();
    renderedLanguage = language;
  };
}

function renderDashboardFaqs() {
  const t = copy();
  const highlights = readFaqHighlights();
  const template = document.querySelector('#dashboard-highlight-template');
  document.querySelector('#dashboard-highlights').replaceChildren(...highlights.map(note => {
    const row = template.content.firstElementChild.cloneNode(true);
    row.id = 'dashboard-highlight-' + note.id;
    const quote = row.querySelector('mark');
    quote.textContent = note.quote;
    quote.lang = note.lang;
    const source = row.querySelector('a');
    let route = note.page && highlightPages[note.page][0];
    if (note.page === 'dashboard') {
      const topic = note.topic || (note.anchor?.startsWith('xuat-nhap-canh') || note.section?.startsWith('xuat-nhap-canh') ? 'exit' : 'renew');
      route += '&topic=' + legacyPages[guides[topic].id];
    }
    source.href = route ? route + '#highlight-' + note.id : '?page=faq#faq-' + note.id;
    source.lang = note.lang;
    source.querySelector('span').textContent = note.page ? highlightPageLabel(note.page, note.lang) : faqById.get(note.questionId)[note.lang][0];
    const remove = row.querySelector('button');
    remove.dataset.removeHighlight = note.id;
    remove.textContent = t.faqDeleteHighlight;
    remove.setAttribute('aria-label', t.faqDeleteHighlight + ' — ' + note.quote);
    return row;
  }));
  document.querySelector('#dashboard-faq-empty').hidden = highlights.length > 0;
  // Earlier versions saved whole questions. Keep those entries available to their owners.
  const saved = faqEntries.filter(entry => isImportantFaq(entry.id));
  document.querySelector('#dashboard-legacy-faq').hidden = !saved.length;
  document.querySelector('#dashboard-faq-list').innerHTML = saved.map(entry => {
    const [question, answer] = entry[language];
    return `<li id="dashboard-faq-${entry.id}" class="nav-target" tabindex="-1">
      <div>
        <span class="important-faq-topic">${t[entry.topic]}</span>
        <h3 id="dashboard-faq-title-${entry.id}"><a href="?page=faq#faq-${entry.id}">${question}</a></h3>
        <p>${answer}</p>
      </div>
      <button class="faq-action faq-unmark" type="button" data-remove-faq="${entry.id}"
        aria-labelledby="faq-remove-${entry.id} dashboard-faq-title-${entry.id}">
        ${icon('star')}<span id="faq-remove-${entry.id}">${t.faqRemove}</span>
      </button>
    </li>`;
  }).join('');
}

function renderUpcomingDates() {
  const t = copy();
  const today = vietnamDate.format();
  const upcoming = guideMilestones(calendarTopic)
    .filter(({ date }) => date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const host = document.querySelector('#dashboard-dates');
  const showMore = host.querySelector('details')?.open;
  const dateList = events => `<ul class="dashboard-milestones">${events.map(({ date, title, id }) => `
    <li><time datetime="${date}">${planDateLabel(date)}</time><a href="${calendarHref(calendarTopic, date, id)}">${escapeTimelineText(title)}</a></li>`).join('')}</ul>`;
  host.innerHTML = upcoming.length ? dateList(upcoming.slice(0, 1)) : `<p>${t.dashboardNoDates}</p>`;
  if (upcoming.length > 1) {
    host.insertAdjacentHTML('beforeend', `<details ${showMore ? 'open' : ''}>
      <summary>${t.dashboardMoreDates(upcoming.length - 1)}</summary>${dateList(upcoming.slice(1))}</details>`);
  }
}

function renderDashboard() {
  if (refreshAfterExternalReset()) return;
  for (const topic of Object.keys(guideRoutes)) guideDates[topic] = loadGuideDates(topic);
  const t = copy();
  const topic = calendarTopic;
  const routeTopic = legacyPages[guides[topic].id];
  const saved = loadSavedPlan(topic) || (topic === 'renew' ? loadSavedPlan('custom') : null);
  const savedHref = saved?.topic === 'custom' ? '?page=plan&view=saved&topic=custom#plan-result'
    : '?page=plan&topic=' + routeTopic + '&view=saved#plan-result';
  for (const link of document.querySelectorAll('[data-dashboard-topic]')) {
    if (link.dataset.dashboardTopic === topic) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  checklist.clear();
  const checklistDisclosures = new Map(Array.from(dashboardChecklists.querySelectorAll('details[id]'),
    detail => [detail.id, detail.open]));
  const items = guideChecklists[topic];
  const guideId = guides[topic].id;
  const listId = guideId + '-checklist';
  dashboardChecklists.innerHTML = `<article class="dashboard-checklist">
    <details id="${listId}" class="nav-target" open>
      <summary class="dashboard-list-toggle">
        <h2 class="dashboard-list-title" id="dashboard-progress-title">${t.dashboardProgress}</h2>
        <span class="dashboard-list-progress"><span id="dashboard-count-${topic}" data-ready-count aria-live="polite" aria-atomic="true"></span>
          <progress aria-labelledby="dashboard-count-${topic}" id="dashboard-progress-${topic}" max="${items.length}" value="0"></progress>
        </span>
      </summary>
      <div class="dashboard-list-body">${renderChecklist(topic, guideId)}</div>
    </details>
  </article>`;
  for (const detail of dashboardChecklists.querySelectorAll('details[id]')) {
    if (checklistDisclosures.has(detail.id)) detail.open = checklistDisclosures.get(detail.id);
  }
  updateChecklist(dashboardChecklists.querySelector('.dashboard-checklist'));
  calendarHost.innerHTML = renderGuidePlanner(calendarTopic);
  for (const field of calendarHost.querySelectorAll('[data-guide-date]')) {
    field.defaultValue = guideDates[calendarTopic][field.dataset.guideDate] ?? '';
  }
  updateGuidePlanner();
  renderGuideCalendar();
  renderUpcomingDates();
  const planAction = document.querySelector('#dashboard-plan-action');
  planAction.href = saved ? savedHref : '?page=plan&topic=' + routeTopic;
  planAction.querySelector('span').textContent = saved ? t.dashboardOpenPlan : t.dashboardStartPlan;
  document.querySelector('#dashboard-saved-plan').innerHTML = saved
    ? `<h3>${planTitle(saved)}</h3>
       ${saved.date ? `<p>${t.planDates} · <time datetime="${saved.date}">${planDateLabel(saved.date)}</time></p>` : ''}
       <a class="guide-detail-link" href="${savedHref}">${t.dashboardOpenPlan} ${icon('arrow')}</a>`
    : `<p>${t.dashboardNoPlan}</p>`;
  renderDashboardFaqs();
}

const updatePlanner = isPlan ? initializePlanner() : null;
if (isDashboard) {
  document.querySelector('#dashboard-save-progress').addEventListener('click', () => {
    if (refreshAfterExternalReset()) return;
    const fields = [...calendarHost.querySelectorAll('[data-guide-date]')];
    const invalid = fields.find(field => !field.validity.valid);
    if (invalid) {
      const editor = invalid.closest('details');
      if (editor) editor.open = true;
      invalid.reportValidity();
      return;
    }
    let message = 'dashboardSaveFailed';
    try {
      // Keep changes from other tabs when a field has no unsaved local edit.
      for (const input of dashboardChecklists.querySelectorAll('[data-doc]')) {
        const key = checklistPrefix + input.dataset.doc;
        if (input.checked !== input.defaultChecked || localStorage.getItem(key) === null) {
          localStorage.setItem(key, input.checked ? '1' : '0');
          input.defaultChecked = input.checked;
        }
      }
      const dates = loadGuideDates(calendarTopic);
      for (const field of fields) {
        if (field.value === field.defaultValue) continue;
        if (field.value) dates[field.dataset.guideDate] = field.value;
        else delete dates[field.dataset.guideDate];
      }
      localStorage.setItem(guideDatePrefix + calendarTopic, JSON.stringify(dates));
      renderDashboard();
      message = 'dashboardProgressSaved';
    } catch { /* Keep the current inputs available for another save attempt. */ }
    const status = document.querySelector('#dashboard-progress-feedback');
    status.dataset.copy = message;
    status.textContent = copy()[message];
  });
  if (!pageUrl.searchParams.has('topic') && location.hash === '#dashboard-plan-title') {
    calendarTopic = loadSavedPlan()?.topic === 'exit' ? 'exit' : 'renew';
  }
  document.querySelector('#dashboard-dates').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    const day = url.searchParams.get('date');
    if (url.search === location.search && validGuideDate(day)) {
      guideCalendarViews[calendarTopic] = { month: day.slice(0, 7), focusDay: day, selectedDay: day, eventId: url.searchParams.get('event') };
      renderGuideCalendar();
    }
  });
  const list = document.querySelector('#dashboard-important');
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-faq], [data-remove-highlight]');
    if (!button) return;
    const row = button.closest('li');
    const nextId = (row.nextElementSibling || row.previousElementSibling)?.id;
    const key = button.dataset.removeHighlight ? faqHighlightPrefix + button.dataset.removeHighlight : importantFaqPrefix + button.dataset.removeFaq;
    if (updateFaqStorage(key, null, document.querySelector('#dashboard-faq-feedback'))) {
      if (location.hash === '#' + row.id) history.replaceState(history.state, '', '#dashboard-important');
      renderDashboardFaqs();
      faqHighlighter.refresh();
      const next = document.getElementById(nextId)?.querySelector('button') || document.querySelector('#dashboard-faq-forum');
      next.focus();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) renderDashboard();
  });
  window.addEventListener('storage', event => {
    if (!event.key || event.key.startsWith(planStorageKey) || event.key.startsWith(checklistPrefix) || event.key.startsWith(guideDatePrefix) || event.key.startsWith(calendarEntryPrefix)) renderDashboard();
    else if (event.key.startsWith(importantFaqPrefix) || event.key.startsWith(faqHighlightPrefix)) renderDashboardFaqs();
  });
}

if (isDashboard || isSavedData) {
  const deleteDialog = document.querySelector('#dashboard-delete-dialog');
  const deleteOpen = document.querySelector(isDashboard ? '#dashboard-remove-data' : '#dashboard-delete-open');
  const deleteStatus = document.querySelector(isDashboard ? '#dashboard-progress-feedback' : '#dashboard-delete-status');
  deleteOpen.addEventListener('click', () => {
    deleteStatus.textContent = '';
    deleteStatus.removeAttribute('data-copy');
    deleteDialog.showModal();
  });
  document.querySelector('#dashboard-delete-cancel').addEventListener('click', () => deleteDialog.close());
  deleteDialog.addEventListener('close', () => deleteOpen.focus({preventScroll:true}));
  document.querySelector('#dashboard-delete-confirm').addEventListener('click', () => {
    let message = 'dashboardDeleteFailed';
    try {
      removePersonalData(localStorage);
      removePersonalData(sessionStorage);
      const revision = crypto.randomUUID();
      localStorage.setItem(dataRevisionKey, revision);
      dataRevision = revision;
      sessionStorage.setItem(dataRevisionKey, revision);
      message = 'dashboardDeleted';
    } catch { /* The user can retry if the browser blocks storage changes. */ }
    deleteDialog.close();
    if (isDashboard) {
      if (message === 'dashboardDeleted') {
        guideCalendarViews.renew = {};
        guideCalendarViews.exit = {};
        const url = new URL(location.href);
        url.searchParams.delete('date');
        url.searchParams.delete('event');
        history.replaceState(history.state, '', url);
      }
      renderDashboard();
    }
    faqHighlighter.refresh();
    deleteStatus.dataset.copy = message;
    deleteStatus.textContent = copy()[message];
  });
}

function renderLanguage() {
  document.documentElement.lang = language;
  document.querySelector('[data-contact-link]').href = 'https://www.rmit.edu.vn' + (language === 'vi' ? '/vi/lien-he' : '/contact-us');
  document.title = 'Global Mobility | RMIT Vietnam';
  for (const [selector, attribute] of [['copy', 'textContent'], ['html', 'innerHTML'], ['label', 'aria-label'], ['alt', 'alt'], ['placeholder', 'placeholder']]) {
    document.querySelectorAll(`[data-${selector}]`).forEach(element => {
      const value = copy()[element.dataset[selector]];
      if (attribute === 'textContent' || attribute === 'innerHTML') element[attribute] = value;
      else element.setAttribute(attribute, value);
    });
  }
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });
  if (isHome) renderHomeJourneys();
  if (isGuidePage) renderGuideSelection();
  if (isDashboard) {
    renderDashboard();
    document.title = copy().navDashboard + ' | Global Mobility';
  }
  if (isSavedData) document.title = copy().dashboardDataSettings + ' | Global Mobility';
  if (isPlan) updatePlanner();
  if (isFaq) {
    renderFaqQuestions();
    renderFaqAnswer();
    document.title = copy().faqTitle + ' | Global Mobility';
  }
  if (isContact) {
    document.title = copy().contactTitle + ' | Global Mobility';
  }
  updateConsultation?.();
  if (isRequestStatus) {
    document.title = copy().consultationTrackTitle + ' | Global Mobility';
    updateRequestStatus();
  }
  mute.textContent = voice.muted ? copy().unmute : copy().mute;
  activeCue = undefined;
  updatePlayer();
  faqHighlighter.refresh();
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => {
    if (language === button.dataset.lang) return;
    language = button.dataset.lang;
    try {
      localStorage.setItem('mobility-language', language);
    } catch {
      // The current page can still switch languages.
    }
    renderLanguage();
    if (location.hash.startsWith('#highlight-site-') || (isFaq && faqHighlightId.test(location.hash.slice(5)))) {
      revealDestination()?.scrollIntoView();
    }
  });
});
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  const preference = preferredLanguage(language);
  if (preference !== language) {
    language = preference;
    renderLanguage();
  }
});
renderLanguage();
// Restore a linked question and its bookmark before the first paint.
if (isFaq) {
  const destination = revealDestination();
  if (destination) requestAnimationFrame(() => destination.scrollIntoView());
} else {
  requestAnimationFrame(() => revealDestination()?.scrollIntoView());
}

// Existing author download links point to the current release.
if (pageUrl.searchParams.get('download') === 'rmit-global-mobility.zip') {
  location.replace('https://github.com/ppthaonhi/wil-a3/archive/refs/heads/main.zip');
}

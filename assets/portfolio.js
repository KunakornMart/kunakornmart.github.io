// Each stage pairs a drawing with its tab label and the detail it reveals.
// The reconciliation, word splitting and flare projects have their own demos.
const wfProjects = {
  'p-reconciliation': ['match'],
  'p-thai-words': ['tokens'],
  'p-flare': ['flame'],
  'p-sales-reports': ['bag',
    ['bag', 'TikTok Shop', 'Every day, n8n requests the sales report through the TikTok Shop API.'],
    ['calendar', 'File date', 'The date is part of the filename, so each day has its own entry.'],
    ['folder', 'Team folder', 'The sales team can scan the dates in the folder to spot a gap.']],
  'p-request-tracking': ['checks',
    ['chat', 'Chat request', 'A colleague can ask Mochi about a ticket without opening the support desk.'],
    ['lookup', 'Ticket API', 'Mochi looks up the request in the same system the support team updates.'],
    ['checks', 'Ticket status', 'Mochi returns the ticket’s current status in chat.']],
  'p-election-ocr': ['scan',
    ['scan', 'Form scans', 'I processed 846 scanned pages across 300 election documents.'],
    ['reader', 'Thai OCR', 'The model had to read the same quantity in Thai numerals or words.'],
    ['table', 'Vote counts', 'I checked for 10,053 rows. A digit can still be wrong in a complete table.']],
  'p-fahmai': ['chat',
    ['chat', 'Question', 'The challenge set contained 100 customer questions written in Thai.'],
    ['lookup', 'Store pages', 'The search covered product descriptions, branch details and store policies.'],
    ['choice', 'Answer', 'The model used the passages it found to pick one of ten possible answers.']],
  'p-thaisarc': ['press',
    ['press', 'Headlines', 'We gathered political headlines from 12 Thai news outlets.'],
    ['tag', 'Labels', 'Four people annotated the headlines. Each class had 514 examples.'],
    ['bench', 'Model tests', 'A fine-tuned GPT-4o scored 89.17% F1 on this set of headlines.']],
  'p-stock-selection': ['candles',
    ['candles', '90 stocks', 'Each agent started with the same list of 90 U.S. technology stocks.'],
    ['agents', 'Five agents', 'Separate scores covered momentum, news, technical signals, liquidity and risk.'],
    ['star', 'Weekly picks', 'I tracked the top five stocks each week against three benchmarks for nine weeks.']],
  'p-plc-batteries': ['battery',
    ['battery', 'Low battery', 'A controller raises a warning when its backup battery runs low.'],
    ['plc', 'Source PLC', 'The dashboard identifies the controller so maintenance knows where to go.'],
    ['history', 'Fault history', 'The team can check whether that PLC has raised the same warning before.']],
  'p-suggestions': ['fork',
    ['chat', 'Suggestion', 'A single note may mention more than one department.'],
    ['fork', 'Topic', 'I paired keyword rules with a language model that reads the full suggestion.'],
    ['people', 'Team', 'The n8n workflow uses the topic to decide which team should read the note.']],
  'p-co2-forecast': ['gas',
    ['plant', 'Plant history', 'I paired the brewery’s production history with its past CO₂ use.'],
    ['gas', 'Forecast', 'The forecast gives the production team an estimate of upcoming CO₂ demand.'],
    ['compare', 'Actual use', 'A gap between the forecast and the actual readings tells us which period to review.']],
  'p-production-costs': ['plant',
    ['gauge', 'Line data', 'The controllers logged readings separately from the cost records.'],
    ['join', 'Costs', 'I lined up CO₂ use, production volumes and costs for the same period.'],
    ['screen', 'Dashboard', 'Staff can check how much the line produced when a cost figure looks unusual.']],
  'p-streaming': ['stream',
    ['stream', 'Kafka', 'Kafka carried the new events as they arrived.'],
    ['window', 'ksqlDB', 'I joined the streams in ksqlDB and grouped the events into time windows.'],
    ['screen', 'Dashboard', 'Streamlit queries Apache Pinot when you filter by region or gender.']],
  'p-forecasting': ['forecast',
    ['candles', 'Price data', 'I compared five forecasting models on historical prices from Binance.'],
    ['forecast', 'Prophet', 'Airflow on EC2 scheduled a new Prophet forecast every five minutes.'],
    ['compare', 'Error check', 'The pipeline compared forecasts with observed prices and grouped errors by hour.']],
  'p-image-classification': ['photo',
    ['photo', '420 photos', 'I collected 60 photographs of each of seven Thai prime ministers.'],
    ['layers', 'Models', 'I trained VGG16, ResNet50 and EfficientNetV2B0 on the same collection.'],
    ['bench', 'Results', 'Alongside accuracy and F1, I compared how long each model took to train.']],
  'p-dosing': ['drop',
    ['panel', 'Panel', 'I built the screen operators used in the water treatment area.'],
    ['plc', 'PLC logic', 'I programmed the controller for the brewery’s ozone dosing equipment.'],
    ['drop', 'Dosing', 'Our team installed the in-house system in two weeks.']],
  'p-rfid': ['rfid',
    ['rfid', 'Card tap', 'An RFID tap let the check-in app look up the employee’s details.'],
    ['queue', 'Queue form', 'The first app filled in those details and printed the form for the testing queue.'],
    ['phone', 'Results', 'Employees could check their own test results privately in a second app.']]
};

// Original 24-unit line drawings. Each separates a moving part from the housing.
const wfMarks = {
  arm: ['M4 21h11M6 20l1-5h5l1 5M7 15 4 7m8 8-3-8M8 3l10 3M9 8l7 2m3 0v3m-2 4-1-2 3-2 3 2-1 2','M9.3 5.6a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 1 1 5.6 0M21 8a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 1 1 4.6 0'],
  match: ['M12 3H5a2 2 0 0 0-2 2v11M6 7h5M6 10h2M12 9h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-4', 'm11 15 2.5 2.5L18 13'],
  tokens: ['M6 4H3v16h3M18 4h3v16h-3M12 5v14', 'M6 9h3m-3 5h2m7-5h3m-3 5h3'],
  flame: ['M8 20c-7-5 0-9 0-13l2 2c2-2 3-5 2-7 7 4 4 10 7 9 2 4 0 8-3 9', 'M12 12c0 3-3 4-3 6.5a3 3 0 0 0 6 0c0-2.5-2-4.5-3-6.5Z'],
  bag: ['M4.5 7.5h15L21 19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM8.5 9V6a3.5 3.5 0 0 1 7 0v3', 'm7 16 3-3 3 2 4-4'],
  calendar: ['M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18', 'm8 15 3 3 5-5'],
  folder: ['M3 17V6q0-2 2-2h5l3 3h5q2 0 2 2v1M3 18l2-7h17l-2 8q-.3 1-2 1H5q-2 0-2-2Z', 'M8 15h6', 'slide'],
  checks: ['M9 6h12M9 12h9M9 18h6', 'm2.5 5.5 1.3 1.3L6 4.5m-3.5 7 1.3 1.3L6 10.5m-3.5 7 1.3 1.3L6 16.5'],
  note: ['M4 5q0-2 2-2h9l5 5v11q0 2-2 2H6q-2 0-2-2ZM14 3v6h6', 'M8 13h8m-8 4h5'],
  rank: ['M3 6h8M3 12h6M3 18h9', 'M17 18V5m-4 4 4-4 4 4', 'lift'],
  scan: ['M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5M8 8h8M8 16h6', 'M4 12h16', 'scan'],
  reader: ['M4 5h16M4 9h9M4 13h5M4 17h3', 'M19 15a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-1 3 3 3', 'slide'],
  table: ['M3 4h18v16H3ZM3 9h18M9 9v11M3 14.5h18', 'M12 12h4m-4 5h6'],
  chat: ['M3 7q0-3 3-3h12q3 0 3 3v8q0 3-3 3h-7l-5 3v-3q-3 0-3-3Z', 'M7 9h10M7 13h6'],
  lookup: ['M10 6Q6 4 2.5 5v13Q7 17 12 20q5-3 9.5-2v-3M12 14v6', 'M19 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm-1 2.5 3 3', 'slide'],
  choice: ['M9 5h11M9 12h11M9 19h11M3 4h2v2H3Zm0 14h2v2H3Z', 'm2.5 12 1.5 1.5L6.5 11'],
  press: ['M3 5a1 1 0 0 1 1-1h13v14a2 2 0 0 0 4 0V8h-4M19 20H5a2 2 0 0 1-2-2V5M6 8h8', 'M6 12h3v4H6Zm6 .5h2m-2 3h2'],
  tag: ['M3 4h9l9 9-8 8-10-10ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z', 'm9 13 3 3 4-4'],
  bench: ['M3 20h18M3 4v16', 'M7 16v-5m6 5V5m6 11V8', 'grow'],
  candles: ['M5 4v4m0 8v4m7-15v6m0 7v3m7-19v4m0 7v4', 'M3 8h4v8H3Zm7 3h4v7h-4Zm7-5h4v7h-4Z', 'lift'],
  agents: ['M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm16 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM9 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm10 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z', 'M12 6v6M6 10.5l6 1.5 6-1.5M8 17.5l4-5.5 4 5.5'],
  star: ['M3 4l1.5 1.5M21 4l-1.5 1.5M7 20h10', 'm12 3 2.1 4.5 4.9.7-3.6 3.5.9 4.9-4.3-2.3-4.3 2.3.9-4.9L5 8.2l4.9-.7Z', 'lift'],
  battery: ['M4 6h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm18 4v4', 'M6 9v6m6-6v3m0 3h.01', 'blink'],
  plc: ['M3 5h18v14H3ZM10 5v14m5-14v14M5 2.5h14M5 21.5h14', 'M6.5 9v1m0 3v2m6-6v1m5.5-1v1', 'blink'],
  history: ['M3 9a9 9 0 1 1 .5 7M3 4v5h5', 'M12 7v5l4 2', 'sweep'],
  fork: ['M2 10h4v4H2ZM17 3h4v4h-4Zm0 14h4v4h-4Z', 'M6 12h2q3 0 3-3V8q0-3 3-3h3M8 12q3 0 3 3v1q0 3 3 3h3'],
  people: ['M15 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM5 20a6.5 6 0 0 1 13 0Z', 'M18 6a3 3 0 0 1 0 6m1 2q3 1 3 5M5 6a3 3 0 0 0 0 6m-1 2q-2 1-2 5'],
  gas: ['M6 18a4 4 0 0 1-1-7.9A7 7 0 0 1 17.5 8a5 5 0 0 1 .5 10', 'M7 14l3-3 3 2 4-4', 'lift'],
  plant: ['M3 20V5h4l1 8 6-5v5l7-5v12Z', 'M6 16.5h2m3 0h2m3 0h2', 'blink'],
  compare: ['M3 4v16h18M5 10l4-3 5 4 6-7', 'M6 15l4-3 4 4 7-6'],
  gauge: ['M5 18a9.3 9.3 0 1 1 14 0M6.5 10l1 .5M12 6v1M17.5 10l-1 .5M8 20h8', 'm12 14 3-5m-1.5 5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z', 'sweep'],
  join: ['M3 3h5v5H3Zm0 13h5v5H3Zm14-6h5v4h-5Z', 'M8 5.5h1q3 0 3 3v1q0 2.5 3 2.5h2M8 18.5h1q3 0 3-3v-1q0-2.5 3-2.5'],
  screen: ['M3 4h18v13H3Zm5 17h8m-4-4v4', 'M6 13l4-4 3 3 5-5'],
  stream: ['M2 6h7m-4 6h7M2 18h7M14 6h7m-4 6h5m-8 6h7', 'M11.5 5v2m3 4v2m-3 4v2', 'slide'],
  window: ['M3 4h14v5M3 4v14h6M9 9h12v12H9ZM9 14h12', 'M12 17.5h6', 'slide'],
  forecast: ['M3 4v16h18M5 15l4-5 3 3', 'M12 13l4-6 2 2 3-5'],
  photo: ['M3 4h18v16H3Zm8 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z', 'm3 17 4-3 3 2 6-6 5 5'],
  layers: ['M3 12l9 5 9-5M3 16l9 5 9-5', 'M3 8l9-5 9 5-9 5Z', 'lift'],
  drop: ['M12 2C10 6 5 10 5 14a7 7 0 1 0 14 0C19 10 14 6 12 2Z', 'M9 14a3 3 0 0 0 3 3', 'lift'],
  panel: ['M3 4h18v16H3ZM7 8v8M12 8v8M17 8v8', 'M5.5 10h3m2 3h3m2-2h3', 'lift'],
  rfid: ['M3 6h11v15H3ZM6 10h4m-4 7h5', 'M13 3a8 8 0 0 1 8 8m-4 0a4 4 0 0 0-4-4'],
  queue: ['M7 5h14M7 12h14M7 19h14', 'M3 4v2m0 5v2m0 5v2', 'blink'],
  phone: ['M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM10 5h4M11 19h2', 'm8 12 3 3 5-6']
};

function wfDraw(name, animate = false) {
  const [shell, detail, effect = 'trace'] = wfMarks[name];
  const motion = animate ? ' class="wf-' + effect + '" pathLength="1"' : '';
  return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${shell}"/><path${motion} d="${detail}"/></svg>`;
}

function flowIcon(entry) {
  const project = wfProjects[entry.id];
  return project ? wfDraw(project[0]) : '';
}

function renderFlow(entry, container) {
  const project = wfProjects[entry.id];
  if (!project || project.length === 1) return;
  const palette = {Operations: 'blue', 'AI & NLP': 'iris', Industrial: 'gold', Data: 'jade'};
  const tone = palette[entry.dataset.group] || 'blue';
  const stages = project.slice(1);
  const tabs = stages.map(([name, label], i) => `
    <li role="presentation">
      <button type="button" role="tab" id="wf-tab-${i}" aria-controls="wf-panel-${i}">
        <span class="wf-dial" aria-hidden="true">${wfDraw(name, true)}</span>
        <span class="wf-name">${label}</span>
      </button>
      ${i < stages.length - 1 ? '<span class="wf-wire" aria-hidden="true"><i></i></span>' : ''}
    </li>`).join('');
  const notes = stages.map(([, , detail], i) =>
    `<div role="tabpanel" id="wf-panel-${i}" aria-labelledby="wf-tab-${i}" tabindex="0">${detail}</div>`
  ).join('');
  container.innerHTML = `
    <div class="wf-chart wf-${tone}">
      <button type="button" class="wf-case" aria-expanded="false" aria-controls="wf-sample">
        ${wfDraw('fork')}<span>Trace a case</span>
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#linkarrow"/></svg>
      </button>
      <div id="wf-sample" hidden><small>Fictional case</small><span></span></div>
      <ol role="tablist" aria-label="Workflow steps">${tabs}</ol>
      <div class="wf-notes">${notes}</div>
    </div>`;

  const buttons = container.querySelectorAll('[role="tab"]');
  const panels = container.querySelectorAll('[role="tabpanel"]');
  const toggle=container.querySelector('.wf-case');
  let trace;
  toggle.addEventListener('click',async()=>{
    if(toggle.hasAttribute('aria-busy'))return;
    if(trace){trace.flip();return}
    toggle.setAttribute('aria-busy','true');
    const label=toggle.querySelector('span');
    label.textContent='Loading case…';
    try{
      const {caseTrace}=await import('./traces.js?v=a22e766ba');
      if(!toggle.closest('dialog[open]'))return;
      trace=caseTrace(entry.id,toggle.parentElement,toggle,buttons,panels);
      trace.flip();
    }catch{
      label.textContent='Case unavailable';
      toggle.disabled=true;
    }finally{
      toggle.removeAttribute('aria-busy');
    }
  });
  function select(index) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
      panels[i].setAttribute('aria-hidden', String(i !== index));
      panels[i].tabIndex = i === index ? 0 : -1;
    });
    container.style.setProperty('--wf-step', index);
    trace?.see(index);
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (i + buttons.length - 1) % buttons.length; break;
        case 'ArrowRight': next = (i + 1) % buttons.length; break;
        case 'Home': next = 0; break;
        case 'End': next = buttons.length - 1; break;
        default: return;
      }
      // Arrow keys anywhere else in this dialog browse adjacent projects.
      event.preventDefault();
      event.stopPropagation();
      select(next);
      buttons[next].focus({preventScroll:true});
    });
  });
  select(0);
}
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => Array.from(scope.querySelectorAll(selector));
const root = document.documentElement;
const theme = $('#theme');
function reflectTheme() {
  const light = root.dataset.theme === 'light';
  theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  $('meta[name="theme-color"]').content = light ? '#f8faff' : '#080d17';
}
theme.addEventListener('click', () => {
  root.classList.add('changing-theme');
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('mart-theme', root.dataset.theme); } catch {}
  reflectTheme();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('changing-theme')));
});
reflectTheme();
// Stable lab keys double as shareable deep links. Keep the simulations out of the initial download.
const labIndex={
  robot:['Robot lab','arm','Record poses and replay a path.','robotics joints conveyor แขนกล'],
  reconciliation:['Payment review','compare','Can a payment turn up after midnight?','reconciliation payments กระทบยอด'],
  agents:['Agent lab','agents','Resolve conflicting payment evidence.','multi agent reasoning agentic'],
  rag:['RAG lab','lookup','Remove the source. Can you still answer?','manuals retrieval document search'],
  vision:['Vision lab','photo','Adjust the threshold as the light fades.','camera cctv detection กล้อง'],
  iot:['IoT lab','gauge','Lose a connection and watch the gauge.','sensor mqtt telemetry'],
  control:['Control lab','plc','Tune a controller to settle the ball.','pid automation beam manufacturing'],
  pipeline:['Pipeline lab','stream','Trace a late event through two clocks.','data stream kafka event time']
};

const menu = $('#menu'), nav = $('#nav');
const menuSymbols={studio:'layers',experience:'bag',education:'layers',awards:'star',research:'agents',projects:'folder',field:'fork',certifications:'note'};
for(const a of $$('a',nav)){
  const icon=a.id==='demo-shortcut'?'screen':menuSymbols[a.hash.slice(1)];
  if(icon)a.insertAdjacentHTML('afterbegin',wfDraw(icon));
}
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if(open){
    nav.scrollTop=0;
    if(menu.matches(':focus-visible'))$('a',nav).focus({preventScroll:true});
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
matchMedia('(max-width:760px)').addEventListener('change', () => setMenu(false));
const clock = $('#bkk');
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour:'2-digit', minute:'2-digit', hourCycle:'h23', timeZone:'Asia/Bangkok'
});
let clockTimer;
function updateClock() {
  clearTimeout(clockTimer);
  if(document.hidden)return;
  const now=new Date();
  clock.textContent = timeFormat.format(now);
  clock.dateTime = clock.textContent;
  clock.parentElement.hidden = false;
  const here=$('#here');
  here.textContent=clock.textContent;
  here.dateTime=clock.dateTime;
  here.parentElement.hidden=false;
  clockTimer=setTimeout(updateClock,60000-now.getTime()%60000);
}
document.addEventListener('visibilitychange',updateClock);
updateClock();
const captions = {
  portrait:'Kunakorn Pruksakorn', reconciliation:'Payment reconciliation',
  segmentation:'Thai word segmentation', industrial:'Flare gas monitoring',
  research:'Weekly stock selection research'
};
for (const [key, path] of Object.entries(photos)) {
  if (!path) continue;
  const box = $('[data-art="' + key + '"]');
  if (!box) continue;
  const image = new Image();
  image.alt = captions[key] || '';
  image.onload = () => {
    box.classList.add('custom');
    box.hidden = false;
    box.style.backgroundImage = 'none';
    box.removeAttribute('role');
    box.removeAttribute('aria-label');
    const mark = $('.tile-open', box);
    box.replaceChildren(image);
    if (mark) box.append(mark);
  };
  image.src = path;
}
root.classList.add('ready');

// Keep the complete index in HTML, so it also works without JavaScript.
const archive = $('#archive'), toggle = $('.filters button'), search = $('#query');
const entries = $$('.entry'), filters = $$('.filters button');
const dialog = $('#project'), info = $('#project-info');
const byID = new Map(entries.map(entry => [entry.id, entry]));
const demoFilter=$('#demo-filter');
const demoSelector='.a17,.route-sample,[data-demo="words"],.signal-demo,.plc-trace';
const demoEntries=new Set(entries.filter(entry=>$(demoSelector,entry)));
$('span',demoFilter).textContent=demoEntries.size;
for(const link of $$('.job-links a')){
  const entry=byID.get(link.hash.slice(1));
  if(entry)link.insertAdjacentHTML('afterbegin',flowIcon(entry));
}
let category = 'All';
function showEveryProject(){
  search.value='';
  category='All';
  for(const item of filters)item.setAttribute('aria-pressed',String(item===filters[0]));
  filterProjects();
}

// A distant jump should not wake every gallery canvas along the way.
function bringIntoView(target){
  if(!target)return;
  const longJump=Math.abs(target.getBoundingClientRect().top)>innerHeight*1.5;
  target.scrollIntoView({block:'start',behavior:longJump?'instant':'auto'});
}
$('#back-filters').addEventListener('click',event=>{
  event.preventDefault();
  bringIntoView(archive);
  filters[0].focus({preventScroll:true});
});
// Index once. Keep terms from adjacent chips separate and Thai marks attached.
const projectAliases = {
  'p-reconciliation': 'api bank cutoff payment matching กระทบยอด',
  'p-sales-reports': 'api export รายงานยอดขาย',
  'p-request-tracking': 'api chatbot ticketing llm โมจิ',
  'p-thai-words': 'thai word segmentation ตัดคำภาษาไทย',
  'p-election-ocr': 'llm เลือกตั้ง',
  'p-fahmai': 'rag retrieval augmented generation ฟ้าใหม่',
  'p-thaisarc': 'thai sarcasm detection wangchanberta ประชด',
  'p-stock-selection': 'agentic multi agent agents llm หุ้น',
  'p-plc-batteries': 'nodered powerbi แบตเตอรี่',
  'p-suggestions': 'llm classification',
  'p-production-costs': 'powerbi',
  'p-streaming': 'streaming stream processing',
  'p-flare': 'nb iot nbiot nodered'
};
function searchTokens(value) {
  return value.normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:\+\+|#)?/gu) || [];
}
const projectIndexTerms = entries.map(entry => {
  const text = [entry.dataset.meta, projectAliases[entry.id]];
  const walker = document.createTreeWalker(entry, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) text.push(node.data);
  const names = $$('.tile-title,.tile-tools,.chips span', entry).map(el => el.textContent).join(' ');
  return {
    words: new Set(searchTokens(text.join(' '))),
    names: searchTokens(names)
  };
});
function containsTerm(index, term) {
  if (index.words.has(term)) return true;
  if (/\p{Script=Thai}/u.test(term)) {
    for (const word of index.words) if (word.includes(term)) return true;
  }
  // Allow type-ahead for longer names, never infixes like RAG in storage.
  return /^[a-z]{4,}$/.test(term) && index.names.some(name => name.startsWith(term));
}
function filterProjects() {
  demoFilter.setAttribute('aria-pressed',String(category==='Demos'));
  let count = 0;
  const query = search.value.trim();
  const words = searchTokens(query);
  entries.forEach((entry, i) => {
    const group = category==='Demos' ? demoEntries.has(entry) : category==='All'||entry.dataset.group===category;
    const matches = !query || (words.length > 0 && words.every(word => containsTerm(projectIndexTerms[i], word)));
    const hidden=!(group&&matches);
    const changed=hidden!==entry.hidden;
    if(changed)entry.hidden=hidden;
    if (!hidden) {
      if (changed && archive.dataset.layout!=='reel' && count < 6 && entry.animate && !root.classList.contains('still') && !matchMedia('(prefers-reduced-motion: reduce)').matches &&
          (search===document.activeElement || filters.includes(document.activeElement) || demoFilter===document.activeElement)) {
        entry.animate([{opacity:.5,transform:'translateY(6px)'},{opacity:1,transform:'none'}], {duration:230,delay:Math.min(count,6)*28,fill:'backwards'});
      }
      count++;
    }
  });
  const counter=$('#count');
  const caption=category==='Demos'?count+' of '+demoEntries.size+' demos':count+' of '+entries.length+' projects';
  if(counter.textContent!==caption)counter.textContent=caption;
  $('#empty').hidden = count > 0;
}
function showDemos(){
  search.value='';
  category='Demos';
  filters.forEach(button=>button.setAttribute('aria-pressed','false'));
  filterProjects();
}
demoFilter.addEventListener('click',()=>category==='Demos'?showEveryProject():showDemos());
$('#demo-shortcut').addEventListener('click',event=>{
  if(plainActivation(event)){
    showDemos();
    // Wait for the browser to finish moving focus to the #projects fragment.
    requestAnimationFrame(()=>{
      if(location.hash==='#projects'&&document.activeElement===document.body)demoFilter.focus({preventScroll:true});
    });
  }
});
filters.forEach(button => button.addEventListener('click', () => {
  const above=$('.entries').getBoundingClientRect().top < 0;
  category = category===button.textContent?'All':button.textContent;
  if(button===filters[0])search.value='';
  filters.forEach(item => item.setAttribute('aria-pressed', String(item.textContent === category)));
  filterProjects();
  if(above) archive.scrollIntoView({behavior:'instant'});
}));
search.addEventListener('input', event => { if (!event.isComposing) filterProjects(); });
search.addEventListener('compositionend', filterProjects);
$('#reset').addEventListener('click', () => {
  search.value = '';
  filters[0].click();
  search.focus({preventScroll:true});
});
filterProjects();

// Each project has its own fragment URL. A direct visit can also open the dialog.
let projectSet=[], projectIndex=0, directEntry;
let copyRequest;
const pageButtons=$$('#project-nav button');
const caseSwitch=$('#case-switch');
const projectHash=(entry,demo)=>demo?'#demo-'+entry.id.slice(2):'#'+entry.id;
function hashEntry(){
  const id=location.hash.slice(1);
  if(!id.startsWith('demo-'))return byID.get(id);
  const target=byID.get('p-'+id.slice(5));
  return demoEntries.has(target)?target:null;
}
for (const [index,entry] of entries.entries()) {
  if(!demoEntries.has(entry))continue;
  for(const word of ['demo','demos','interactive','เดโม'])projectIndexTerms[index].words.add(word);
  const hint=document.createElement('span');
  hint.className='demo-hint';
  hint.textContent='Demo';
  $('.tile-meta .micro',entry).append(hint);
}
// The same controls serve the full case and the compact demo. Changing views
// preserves the visitor’s inputs and never creates a second Back step.
function mountCover(entry){
  const cover=$('.tile-art',entry).cloneNode(true);
  $$('.tile-open,.tile-prize',cover).forEach(el=>el.remove());
  cover.classList.remove('lit');
  cover.removeAttribute('style');
  $('#project-art').replaceChildren(cover);
}
function setCaseView(focusDemo,animate=false){
  const demo=$(demoSelector,info);
  const active=!!demo&&focusDemo;
  demo?.classList.add('demo-content');
  caseSwitch.hidden=!demo;
  const share=$('#share');
  share.title=active?'Copy demo link':'Copy project link';
  share.setAttribute('aria-label',share.title);
  dialog.classList.toggle('demo-view',active);
  // A detached clone with an image src can start a request even when hidden.
  if(!active&&!$('#project-art').firstChild)mountCover(projectSet[projectIndex]);
  $('span',caseSwitch).textContent=active?'Full project':'Try demo';
  dialog.scrollTop=0;
  if(animate&&!motionOff()){
    const target=active?demo:$('#project-art');
    target.animate?.([{opacity:.6,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'});
  }
}
caseSwitch.addEventListener('click',()=>{
  clearCopy();
  const demo=!dialog.classList.contains('demo-view');
  setCaseView(demo,true);
  const entry=projectSet[projectIndex];
  history.replaceState({...history.state,demo},'',projectHash(entry,demo));
});

// Keep related work out of the archive search index. This link only
// exists inside the full case, alongside the existing next-project button.
const relatedWork = {
  "p-reconciliation": [
    "p-request-tracking",
    "When a live record matters"
  ],
  "p-sales-reports": [
    "p-reconciliation",
    "Working across midnight"
  ],
  "p-request-tracking": [
    "p-fahmai",
    "Answering from a source"
  ],
  "p-thai-words": [
    "p-thaisarc",
    "Reading Thai in context"
  ],
  "p-election-ocr": [
    "p-thai-words",
    "Character-level errors"
  ],
  "p-fahmai": [
    "p-request-tracking",
    "From a challenge to chat"
  ],
  "p-thaisarc": [
    "p-suggestions",
    "Classifying short texts"
  ],
  "p-stock-selection": [
    "p-forecasting",
    "Time series evaluation"
  ],
  "p-plc-batteries": [
    "p-flare",
    "Tracing a warning"
  ],
  "p-suggestions": [
    "p-request-tracking",
    "Routing requests"
  ],
  "p-co2-forecast": [
    "p-flare",
    "Gas use across a shift"
  ],
  "p-production-costs": [
    "p-co2-forecast",
    "Planning gas demand"
  ],
  "p-streaming": [
    "p-sales-reports",
    "Reporting by date"
  ],
  "p-forecasting": [
    "p-stock-selection",
    "Evaluating a weekly ranking"
  ],
  "p-image-classification": [
    "p-election-ocr",
    "Reading scanned images"
  ],
  "p-dosing": [
    "p-plc-batteries",
    "Keeping controllers running"
  ],
  "p-flare": [
    "p-plc-batteries",
    "From alerts to fault history"
  ],
  "p-rfid": [
    "p-dosing",
    "Designing for operators"
  ]
};
function appendRelatedProject(entry) {
  const relation=relatedWork[entry.id];
  if(!relation)return;
  const [id,reason]=relation;
  const peer=byID.get(id);
  if(!peer||peer===projectSet[(projectIndex+1)%projectSet.length])return;
  const link=document.createElement('a');
  link.className='case-related';
  link.href='#'+id;
  link.innerHTML=flowIcon(peer)+'<span><span class="sr-only">Related project · </span></span><svg class="icon linkarrow" viewBox="0 0 24 24" aria-hidden="true"><use href="#linkarrow"/></svg>';
  const label=$('span',link);
  const note=document.createElement('small');
  note.textContent=reason;
  label.append($('.tile-title',peer).textContent,note);
  $('.info',info).append(link);
}
function displayProject(entry, step=0) {
  clearCopy(copyRequest?.panel?.contains(document.activeElement));
  const focused=document.activeElement;
  const replacingFocus=focused===$('#next-story')||info.contains(focused)||caseSwitch===focused||$('#project-art').contains(focused);
  // Stay in the collection a visitor opened without mutating the archive.
  if(!step){
    // Keyboard search can start on an archive card. Keep that card as
    // the return target, independent of the collection chosen in search.
    const source=history.state?.fromSearch;
    if(!source&&projectTrigger?.closest('.entry')&&!entry.hidden)projectSet=entries.filter(e=>!e.hidden);
    else if(source ? source==='demos' : projectTrigger?.hasAttribute('data-open-demo')||location.hash.startsWith('#demo-')){
      projectSet=$$('.study').map(card=>byID.get('p-'+card.dataset.example)).filter(item=>demoEntries.has(item));
      if(!projectSet.includes(entry))projectSet=[...demoEntries];
    }else projectSet=entries;
  }
  projectIndex=projectSet.indexOf(entry);
  $('#project-position').textContent=String(projectIndex+1).padStart(2,'0')+' / '+String(projectSet.length).padStart(2,'0');
  pageButtons.forEach(b=>b.disabled=projectSet.length<2);
  const next=$('#next-story');
  next.hidden=projectSet.length<2;
  if(!next.hidden){
    const following=projectSet[(projectIndex+1)%projectSet.length];
    next.innerHTML=flowIcon(following)+'<span><small></small></span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#linkarrow"/></svg>';
    $('small',next).textContent=(projectIndex+1===projectSet.length?'Back to first':'Up next')+' · '+$('.date',following).textContent;
    $('span',next).append($('.tile-title',following).textContent);
  }
  $('#project-art').replaceChildren();
  const title = $('#project-name');
  title.textContent = $('.tile-title',entry).textContent;
  const source=document.createElement('span'), year=document.createElement('span');
  source.textContent=entry.dataset.meta;
  year.textContent=$('.date',entry).textContent;
  $('#project-tag').replaceChildren(source,year);
  info.replaceChildren($('.info', entry).cloneNode(true));
  appendRelatedProject(entry);
  const process=document.createElement('div');
  renderFlow(entry,process);
  if(process.firstElementChild)$('p',info).after(process);
  const flow = $('.signal-demo', info);
  if (flow) {
    const stages = $$('.signal-path button', flow);
    const descriptions = $$('.signal-notes p', flow);
    const activate = (step) => {
      stages.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === step));
        descriptions[i].hidden = i !== step;
      });
      flow.style.setProperty('--through', step / (stages.length - 1));
    };
    stages.forEach((button, i) => button.addEventListener('click', () => activate(i)));
    activate(0);
  }
  setCaseView(location.hash.startsWith('#demo-'));
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  if(!step)$('#close').focus({preventScroll:true});
  else if(replacingFocus){
    title.tabIndex=-1;
    title.focus({preventScroll:true});
    if(title.getBoundingClientRect().bottom>dialog.getBoundingClientRect().bottom){
      title.scrollIntoView({block:'nearest',behavior:'instant'});
    }
  }
  const visual=dialog.classList.contains('demo-view')?$('.demo-content',info):$('#project-art');
  if(step&&!motionOff()&&visual?.animate){
    visual.animate([{opacity:.45,transform:'translateX('+(step*15)+'px)'},{opacity:1,transform:'none'}],{duration:215,easing:'ease-out'});
  }
}
// A fragment can be many screens away from the card that opened a dialog.
// Keep its visual position through Back, even after rotating the phone.
let returnView;
function rememberView(trigger){
  if($('dialog[open]'))return;
  returnView={url:location.href,trigger,y:scrollY,top:trigger.getBoundingClientRect().top};
}
addEventListener('popstate',event=>{
  if(!returnView || event.state?.sheet || event.state?.project)return;
  const view=returnView;
  returnView=null;
  if(location.href!==view.url)return;
  root.classList.add('direct-jump');
  requestAnimationFrame(()=>{
    // The compact rail is fixed to the viewport. Treating it as a content
    // anchor would move the page on Back by the distance to the bottom bar.
    const rail=view.trigger.closest('#chapters');
    if(location.href===view.url&&rail){
      window.scrollTo({top:view.y,behavior:'instant'});
      if(view.trigger.matches('.section-tools [data-find]')&&!$('dialog[open]')){
        rail.classList.add('visible');
        view.trigger.focus({preventScroll:true});
      }
    }else if(location.href===view.url&&view.trigger.getClientRects().length){
      // Fragment navigation can refocus the page after popstate, especially #top.
      if(document.activeElement===document.body&&!$('dialog[open]'))view.trigger.focus({preventScroll:true});
      const top=Math.min(view.top,innerHeight*.75);
      window.scrollBy({top:view.trigger.getBoundingClientRect().top-top,behavior:'instant'});
    }
    requestAnimationFrame(()=>root.classList.remove('direct-jump'));
  });
});
let projectTrigger;
function visitProject(entry, trigger=document.activeElement) {
  if(!entry)return;
  rememberView(trigger);
  directEntry=null;
  projectTrigger=trigger;
  const demo=demoEntries.has(entry) && (trigger.hasAttribute('data-open-demo') ||
    (category==='Demos' && !!trigger.closest('.entry')));
  const fragment=projectHash(entry,demo);
  if(location.hash!==fragment)history.pushState({project:entry.id,demo},'',fragment);
  displayProject(entry);
}
function closeProject() {
  if (!dialog.open) return;
  dialog.close();
  if (history.state?.project && history.state.project===hashEntry()?.id) {
    history.back();
  } else {
    // A deep link has no opener. Keep the browser's position on the original
    // card, even when a visitor paged to other examples inside the dialog.
    const source=directEntry||projectSet[projectIndex];
    history.replaceState(null, '', '#projects');
    const target=source&&!source.hidden&&!source.inert ? $('summary',source) : toggle;
    target.focus({preventScroll:true});
    const box=target.getBoundingClientRect();
    if(box.bottom<=0||box.top>=innerHeight)target.scrollIntoView({block:'center',behavior:'instant'});
    directEntry=projectTrigger=returnView=null;
  }
}
entries.forEach(entry => {
  const summary = $('summary', entry);
  summary.setAttribute('aria-haspopup', 'dialog');
  summary.addEventListener('click', event => {
    event.preventDefault();
    visitProject(entry,summary);
  });
});
function plainActivation(event){
  return !event.defaultPrevented&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey;
}
$$('.hero a[href="#projects"],#nav a[href="#projects"]:not(#demo-shortcut),#chapter-list a[href="#projects"]').forEach(link=>{
  link.addEventListener('click',event=>{
    if(plainActivation(event)&&(category!=='All'||search.value))showEveryProject();
  });
});
$$('.job-links a,.ed-work,.hero a[href^="#p-"],#selected a[href^="#p-"]').forEach(link => {
  const entry=byID.get(link.hash.slice(1));
  if(!entry)return;
  // Leave static fallback anchors in HTML, but make Copy Link and Open in
  // New Tab point to the very same demo as a tap after enhancement.
  if(link.hasAttribute('data-open-demo') && demoEntries.has(entry))link.hash=projectHash(entry,true);
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (!plainActivation(event)) return;
    event.preventDefault();
    visitProject(entry,link);
  });
});
// Keep one browser history entry for the whole visit to the selected set.
function pageProject(step){
  if(projectSet.length<2)return;
  const entry=projectSet[(projectIndex+step+projectSet.length)%projectSet.length];
  const demo=dialog.classList.contains('demo-view') && projectSet.every(item=>demoEntries.has(item));
  history.replaceState(history.state?.project?{...history.state,project:entry.id,demo}:null,'',projectHash(entry,demo));
  displayProject(entry,step);
}
$('#next-story').addEventListener('click',()=>pageProject(1));
pageButtons.forEach((b,i)=>b.addEventListener('click',()=>pageProject(i?1:-1)));
dialog.addEventListener('keydown',event=>{
  if(event.defaultPrevented||event.isComposing||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||
    event.target.closest('input,textarea,select,[contenteditable],[role="tablist"],[role="slider"],[role="radiogroup"]'))return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault();pageProject(event.key==='ArrowLeft'?-1:1);
  }
});
function swipeAcross(element, onChange, enabled=()=>true){
  let start;
  element.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&enabled()?e.touches[0]:null;
  },{passive:true});
  element.addEventListener('touchcancel',()=>{start=null},{passive:true});
  element.addEventListener('touchend',e=>{
    if(!start||!enabled()||!e.changedTouches.length||window.visualViewport?.scale>1){start=null;return}
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>52&&Math.abs(dx)>2*Math.abs(dy))onChange(dx<0?1:-1);
  },{passive:true});
}
swipeAcross($('#project-art'),pageProject);
swipeAcross($('#project-name'),pageProject,()=>dialog.classList.contains('demo-view'));
$('#close').addEventListener('click', closeProject);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  if(copyRequest?.panel)clearCopy(true);
  else closeProject();
});
dialog.addEventListener('close',()=>{if(!dialog.open && copyRequest?.area===dialog)clearCopy()});
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeProject();
  }
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor&&plainActivation(event)) {
    event.preventDefault();
    if(anchor.matches('.case-related')){
      // Follow links across categories without changing the underlying filter.
      // Like paging, keep a single Back step to the original archive position.
      const peer=byID.get(anchor.hash.slice(1));
      if(!peer)return;
      history.replaceState(history.state?.project?{project:peer.id,demo:false,fromSearch:'projects'}:null,'',anchor.hash);
      if(!projectSet.includes(peer))projectSet=entries;
      displayProject(peer,1);
      return;
    }
    directEntry=projectTrigger=returnView=null;
    dialog.close();
    history.replaceState(null, '', anchor.hash);
    const destination=document.getElementById(anchor.hash.slice(1));
    destination?.focus({preventScroll:true});
    bringIntoView(destination);
  }
});
function followFragment() {
  const entry=hashEntry();
  if (entry) {
    if(!dialog.open){
      if(!history.state?.project)directEntry=entry;
      else if(document.activeElement!==document.body)projectTrigger=document.activeElement;
    }
    return displayProject(entry);
  }
  if (dialog.open) dialog.close();
  if (projectTrigger && !document.querySelector('dialog[open]')){
    const rail=projectTrigger.closest('#chapters');
    if(rail)rail.classList.add('visible');
    projectTrigger.focus({preventScroll:true});
    projectTrigger=null;
  }
}
window.addEventListener('hashchange', followFragment);
followFragment();
// Loading a URL such as #p-flare can run native fragment focusing after
// showModal(). Recover only a lost focus, never interrupt an active control.
if(dialog.open)addEventListener('pageshow',()=>{
  requestAnimationFrame(()=>{
    if(dialog.open&&document.activeElement===document.body&&!$('dialog[open]:not(#project)')){
      $('#close').focus({preventScroll:true});
    }
  });
},{once:true});

// These short examples use fixed, illustrative inputs. No requests leave the page.
info.addEventListener('click', event => {
  const example=event.target.closest('.sample-picks button');
  if(example){
    const route=example.closest('.route-sample');
    const cases=$$('.sample-case',route);
    $$('button',route).forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(button===example));
      cases[i].hidden=button!==example;
    });
    return;
  }
  const button = event.target.closest('[data-demo="words"] button');
  if (button) showBoundaries(button.closest('[data-demo]'), button.getAttribute('aria-pressed') !== 'true');
});
info.addEventListener('input', event => {
  if (event.target.matches('.word-control input')) showBoundaries(event.target.closest('[data-demo]'), true);
});
// Three hand-set segmentations of the same phrase. Never slice Thai combining marks.
function showBoundaries(box, active) {
  const slider = $('input', box), button = $('button', box);
  const [level, words, note] = [
    ['Low', ['ตรวจ','สอบ','ยอด','ชำระ','เงิน'], 'The first two pieces together mean “check”.'],
    ['Medium', ['ตรวจสอบ','ยอด','ชำระ','เงิน'], '“Check” stays together. The words for “pay” and “money” stay separate.'],
    ['High', ['ตรวจสอบ','ยอด','ชำระเงิน'], 'The last two words now form one unit meaning “make a payment”.']
  ][slider.valueAsNumber];
  button.setAttribute('aria-pressed', String(active));
  button.textContent = active ? 'Hide word boundaries' : 'Show word boundaries';
  const count = words.length + ' tokens';
  slider.setAttribute('aria-valuetext', active ? level + ', ' + count : level);
  $('.word-control strong', box).textContent = level;
  $('.word-note', box).textContent = active ? count + ' · ' + note :
    'Move the slider to see how the same phrase can split in different places.';
  const phrase = $('.words', box);
  if (!active) {
    phrase.textContent = words.join('');
    return;
  }
  phrase.replaceChildren();
  words.forEach((word, index) => {
    if (index) {
      const marker = document.createElement('span');
      marker.setAttribute('aria-hidden', 'true');
      marker.textContent = '|';
      phrase.append(marker);
    }
    const token = document.createElement('b');
    token.textContent = word;
    token.style.setProperty('--i', index);
    phrase.append(token);
  });
}
// A denied clipboard request leaves a selectable value beside the original control.
// Cancel both the visible prompt and any pending response on a project change.
function clearCopy(refocus=false) {
  const job=copyRequest;
  if(!job)return;
  copyRequest=null;
  clearTimeout(job.timer);
  job.panel?.remove();
  job.output.textContent='';
  if(refocus)job.trigger.focus({preventScroll:true});
}
async function copyText(value, message, trigger) {
  clearCopy();
  const project=trigger.id==='share', modal=trigger.closest('dialog'), area=modal||document.body;
  const output=$(':scope > .notice',area);
  const job=copyRequest={trigger,area,output};
  const current=()=>copyRequest===job && $('dialog[open]')===modal;
  try {
    await navigator.clipboard.writeText(value);
    if(!current())return;
    output.textContent=message;
    job.timer=setTimeout(()=>{if(copyRequest===job)clearCopy()},3800);
  } catch {
    if(!current())return;
    const panel=job.panel=document.createElement('div');
    panel.className='copy-panel';
    const label=document.createElement('label'), field=document.createElement('input');
    field.type='text';
    field.readOnly=true;
    field.inputMode='none';
    field.value=value;
    label.htmlFor=field.id='copy-value';
    label.textContent=trigger.id==='scene-share'?'Copy this detail link manually':project?'Copy this project link manually':modal?'Copy this lab link manually':'Copy this email address manually';
    const dismiss=document.createElement('button');
    dismiss.type='button';
    dismiss.textContent='Dismiss';
    dismiss.addEventListener('click',()=>clearCopy(true));
    panel.addEventListener('keydown',event=>{
      if(event.key==='Escape'){
        event.preventDefault();
        clearCopy(true);
      }
      if(event.key.startsWith('Arrow'))event.stopPropagation();
    });
    panel.append(label,field,dismiss);
    if(modal)$(project?'.dialog-top':trigger.id==='scene-share'?'.viewer-top':'.rig-head',area).append(panel);
    else $('.address').after(panel);
    field.focus({preventScroll:true});
    field.select();
    if(!modal)panel.scrollIntoView({block:'nearest',behavior:'instant'});
  }
}
window.addEventListener('pagehide',()=>clearCopy());
$('#share').addEventListener('click', event => {
  const link = new URL(location.hash, $('link[rel=canonical]').href);
  copyText(link.href, dialog.classList.contains('demo-view')?'Demo link copied':'Project link copied', event.currentTarget);
});
$('#copy-email').addEventListener('click',event=>copyText($('.address a').textContent,'Email copied',event.currentTarget));
// Five glass satellites orbit a rotating, projected point cloud.
// The same draw function runs in the main stage and the small field note.
function agentSphere(){
  const PI=Math.PI, TAU=2*PI, {sin,cos,sqrt}=Math;
  let seed=973245;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const colors=['#6df1fc','#2382f1','#649aff','#b2d7ff','#ceeeff','#f6bf6c'];
  const stars=Array.from({length:1350},(_,i)=>{
    const r=1-random()**3*.51, az=TAU*random(), lat=Math.acos(2*random()-1);
    return [cos(az)*sin(lat)*r,cos(lat)*r,sin(az)*sin(lat)*r,.64+random()*2,i%5];
  });
  const links=[];
  for(let p=0;p<345;p++){
    const [x,y,z]=stars[p];
    for(let k=0;k<p;k++){
      const a=stars[k];
      const d=(x-a[0])**2+(y-a[1])**2+(z-a[2])**2;
      if(d<.092)links.push([p,k,random()]);
    }
  }
  // Both render targets draw synchronously. Reuse the same coordinates
  // across frames instead of allocating a new array per star and orbit step.
  const projected=stars.map(()=>[0,0,0]);
  const trailDepth=new Float64Array(137);
  const paths=Array.from({length:5},(_,i)=>{
    const base=TAU*i/5;
    return Array.from({length:137},(_,j)=>{
      const u=j*TAU/136,a=.64+.4*sin(base),b=.58*sin(base);
      return [(1.35*cos(u)*cos(b)-1.3*sin(u)*sin(b)*cos(a))*304,
        (1.35*cos(u)*sin(b)+1.3*sin(u)*cos(b)*cos(a))*304,1.3*sin(u)*sin(a)];
    });
  });
  function render(p,frame=0){
    let theta=frame*TAU/270;
    const c=cos(theta),s=sin(theta),a=.21+.27*sin(theta),ca=cos(a),sa=sin(a);
    const light=root.dataset.theme==='light';
    p.save();p.clearRect(0,0,p.canvas.width,p.canvas.height);
    p.scale(p.canvas.width/1000,p.canvas.height/937.5);
    p.translate(500,462);
    for(let i=0;i<stars.length;i++){
      const q=stars[i], out=projected[i];
      const x=q[0]*c-q[2]*s,z=q[0]*s+q[2]*c;
      const y=q[1]*ca-z*sa, depth=q[1]*sa+z*ca;
      const k=294/(1-depth*.12);
      out[0]=x*k;out[1]=y*k;out[2]=depth;
    }
    function circle(x,y,r,style,alpha=1,stroke=false){
      p.globalAlpha=alpha;p.beginPath();p.arc(x,y,r,0,TAU);
      if(stroke){p.strokeStyle=style;p.stroke();}else{p.fillStyle=style;p.fill();}
    }
    function glow(x,y,r,col,amt){
      const g=p.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');circle(x,y,r,g,amt);
    }
    function line(x,y,u,v,col,alpha,width){
      p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.strokeStyle=col;p.lineWidth=width;p.globalAlpha=alpha;p.stroke();
    }
    for(let j=0;j<trailDepth.length;j++)trailDepth[j]=.07*sin(theta+j*TAU/136);
    function drawTrails(front){
      paths.forEach((row,i)=>{
        const accent=i===0?'#ffd27e':'#6ebcff';
        const idx=Math.floor((i*27+frame*136/270)%136);
        for(let j=1;j<row.length;j++){
          const [x,y,z]=row[j];if((z+trailDepth[j]>0)!==front)continue;
          const [u,v]=row[j-1];
          const weight=Math.max(0,1-((idx-j+136)%136)/22);
          line(x,y,u,v,accent,.27+weight*.67,1.1+weight*2.8);
        }
        const [x,y,baseDepth]=row[idx],z=baseDepth+trailDepth[idx];if((z>0)!==front)return;
        const r=22+z*6;
        glow(x,y,r*3.3,accent,.55);
        let g=p.createRadialGradient(x-r*.32,y-r*.43,1,x,y,r);
        g.addColorStop(0,'#ffffff');g.addColorStop(.22,accent);g.addColorStop(.57,i===0?'#c07b24':'#185baa');
        g.addColorStop(.81,'#08193a');g.addColorStop(1,accent);
        circle(x,y,r,g);p.lineWidth=1.7;circle(x,y,r,'#dfedff',.84,true);
        circle(x,y,r+7,accent,.6,true);
      });
    }
    drawTrails(false);
    glow(0,0,448,'#185ada',.7);
    const space=p.createRadialGradient(-82,-118,6,0,0,298);
    space.addColorStop(0,'#16478f');space.addColorStop(.48,'#071b47');space.addColorStop(.83,'#0d275b');space.addColorStop(.97,'#1948a4');space.addColorStop(1,'#669cff');
    circle(0,0,297,space,.97);
    p.globalCompositeOperation='lighter';
    for(const [u,v,t] of links){
      const [x,y,z]=projected[u], [X,Y,Z]=projected[v];
      const amount=Math.max(0,sin(theta*4+t*TAU))**6;
      line(x,y,X,Y,colors[u%4],(.38+.26*z)*(.52+.46*amount),1+amount*.83);
      if(amount>.25 && u%5===0){
        const f=(theta/TAU*4+t)%1;
        circle(x*f+X*(1-f),y*f+Y*(1-f),2.2,'#c1fbff',amount);
      }
    }
    for(let i=0;i<stars.length;i++){
      const [x,y,z]=projected[i],q=stars[i];
      const l=.64+.33*z;
      circle(x,y,q[3]*(1+.35*z),colors[q[4]],l);
      if(i%20===0)glow(x,y,11.3,colors[q[4]],l*.78);
    }
    for(let i=0;i<5;i++){
      const [x,y,z]=projected[78+i*12];
      glow(x,y,44,i===2?'#ffb640':'#49a9fb',.68+z*.24);
      circle(x,y,4.6,'#e9fcff');
    }
    p.globalCompositeOperation='source-over';
    p.lineWidth=1.3;circle(0,0,299,light?'#0c4cb9':'#aeeaff',.8,true);
    drawTrails(true);p.restore();
  }
  return render;
}
// Keep secondary motion independent of the project dialog and the stage.
const gentle = matchMedia('(prefers-reduced-motion: reduce)');
const motionOff = () => gentle.matches || root.classList.contains('still');
const agentButtons = $$('.agent-picks button'), agentNotes = $$('.agent-notes p');
// Preserve native horizontal scrolling and link behavior. The paging buttons
// address snap points, including the inset final card on a phone.
;(() => {
  const strip=$('#demo-strip'), cards=$$('.study',strip);
  const [prev,next]=$$('.study-nav button'), range=$('.study-range');
  $('#demo-heading span').textContent='Interactive demos';
  const meter=document.createElement('div');
  meter.className='demo-index';
  meter.style.setProperty('--segment',100/cards.length+'%');
  meter.setAttribute('role','group');
  meter.setAttribute('aria-label','Jump to a demo');
  const positions=cards.map((card,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.setAttribute('aria-label',(i+1)+' of '+cards.length+' · '+$('.study-preview',card).getAttribute('aria-label'));
    button.setAttribute('aria-controls','demo-strip');
    button.addEventListener('click',()=>go(i));
    meter.append(button);
    return button;
  });
  strip.after(meter);
  let stops=[], pending=-1, draw=0, current=0, marked=-1;
  function update(){
    draw=0;
    const x=strip.scrollLeft;
    current=stops.reduce((best,n,i)=>Math.abs(n-x)<Math.abs(stops[best]-x)?i:best,0);
    if(pending===current && Math.abs(stops[current]-x)<1)pending=-1;
    const index=pending<0?current:pending;
    if(marked!==current){
      positions[marked]?.removeAttribute('aria-current');
      marked=current;
      positions[current].setAttribute('aria-current','true');
      meter.style.setProperty('--step',current);
    }
    const span=cards.length-stops.length;
    const pad=n=>String(n).padStart(2,'0');
    const label=pad(current+1)+(span?' – '+pad(current+span+1):'')+' / '+pad(cards.length);
    strip.classList.toggle('strip-end',current===stops.length-1);
    if(range.textContent!==label)range.textContent=label;
    prev.setAttribute('aria-disabled',String(index===0));
    next.setAttribute('aria-disabled',String(index===stops.length-1));
  }
  function measure(){
    const edge=strip.scrollWidth-strip.clientWidth;
    const step=cards[1].getBoundingClientRect().left-cards[0].getBoundingClientRect().left;
    stops=cards.map((_,i)=>Math.min(edge,i*step)).filter((n,i,arr)=>!i||n-arr[i-1]>1);
    pending=-1;
    update();
  }
  function shift(direction){
    go((pending<0?current:pending)+direction);
  }
  function go(to){
    if(to<0||to>=stops.length)return;
    pending=to;
    strip.scrollTo({left:stops[to],behavior:motionOff()?'instant':'smooth'});
    update();
  }
  prev.addEventListener('click',()=>shift(-1));
  next.addEventListener('click',()=>shift(1));
  strip.addEventListener('scroll',()=>{if(!draw)draw=requestAnimationFrame(update)},{passive:true});
  for(const event of ['touchstart','pointerdown','wheel','scrollend']){
    strip.addEventListener(event,()=>{pending=-1;update()},{passive:true});
  }
  strip.addEventListener('keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
    const card=event.target.closest('.study'), i=cards.indexOf(card);
    if(i<0)return;
    const targets={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:cards.length-1};
    if(!(event.key in targets))return;
    event.preventDefault();
    const target=cards[targets[event.key]];
    if(!target)return;
    pending=-1;
    const link=$(event.target.matches('.study-preview')?'.study-preview':'.study-case',target);
    link.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  });
  if('ResizeObserver' in window){
    const layout=new ResizeObserver(measure);
    layout.observe(strip);layout.observe(cards[0]);
  }else{measure();addEventListener('resize',measure)}
  // A short preview on arrival and when a pointer or keyboard returns.
  const play=card=>{
    if(!document.hidden&&!motionOff()&&!navigator.connection?.saveData&&!$('dialog[open]'))card.classList.add('study-playing');
  };
  const stop=card=>card.classList.remove('study-playing');
  const arrivals='IntersectionObserver' in window ? new IntersectionObserver(records=>{
    records.forEach(item=>{
      if(item.intersectionRatio<.55)stop(item.target);
      else play(item.target);
    });
  },{threshold:.55}) : null;
  for(const card of cards){
    arrivals?.observe(card);
    card.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')play(card)});
    card.addEventListener('focusin',event=>{if(event.target.matches(':focus-visible'))play(card)});
    card.addEventListener('animationend',event=>{if(event.animationName==='pass-signal')stop(card)});
  }
  const halt=()=>cards.forEach(stop);
  addEventListener('mart-toggle',halt);
  gentle.addEventListener('change',halt);
  document.addEventListener('visibilitychange',halt);
  dialog.addEventListener('beforetoggle',halt);
})();

function selectAgent(button) {
  agentButtons.forEach((item,index) => {
    item.setAttribute('aria-pressed',String(item === button));
    agentNotes[index].hidden = item !== button;
  });
}
agentButtons.forEach(item => item.addEventListener('click',()=>selectAgent(item)));
selectAgent(agentButtons[0]);
$$('.notes a').forEach(link => {
  link.setAttribute('aria-haspopup','dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    visitProject(byID.get(link.hash.slice(1)),link);
  });
});

// One viewport snapshot per frame for the reading line, chapter rail and gallery.
// Timelines use document coordinates. Re-measure after layout changes only.
const progress = $('.reading-progress'), careers = $$('.career');
const scrollViews = [];
let progressPending = false, careerBounds, lastScrollY = scrollY, lastScrollAt = 0, fastUntil = 0;
function updateProgress(now) {
  progressPending = false;
  const y = window.scrollY, vh = innerHeight, height = root.scrollHeight - vh;
  if (Math.abs(y - lastScrollY) > Math.max(6, (now - lastScrollAt) * .6)) fastUntil = now + 110;
  lastScrollY = y;
  lastScrollAt = now;
  if (!careerBounds || !('ResizeObserver' in window)) {
    careerBounds = careers.map(career => {
      const rect = career.getBoundingClientRect();
      return {career, top: rect.top + y, height: Math.max(1,rect.height)};
    });
  }
  for (const render of scrollViews) render(y, vh, height);
  progress.style.transform = 'scaleX(' + (height > 0 ? Math.min(1, Math.max(0, y/height)) : 0) + ')';
  const point = y + vh * .82;
  for (const bounds of careerBounds) {
    const amount = Math.min(1, Math.max(0, (point - bounds.top)/bounds.height));
    if (bounds.amount === amount) continue;
    bounds.career.style.setProperty('--line-draw',amount);
    bounds.amount = amount;
  }
}
// A single target can cross several thresholds in a fast swipe. Use its
// final visibility before resuming animations or requesting a clip.
function observeLatest(callback, options){
  return new IntersectionObserver(batch=>callback(batch[batch.length-1]),options);
}
function trackReading() {
  if (progressPending) return;
  progressPending = true;
  requestAnimationFrame(updateProgress);
}
addEventListener('scroll',trackReading,{passive:true});
function refreshReading() {
  careerBounds = null;
  trackReading();
}
// A mobile address bar can resize the viewport on every scroll frame.
// Layout observers handle real geometry changes, including dynamic-height units.
function onWidthChange(fn){
  let width=innerWidth;
  addEventListener('resize',()=>{
    if(width===innerWidth && 'ResizeObserver' in window)return;
    width=innerWidth;
    fn();
  },{passive:true});
}
addEventListener('resize',trackReading,{passive:true});
onWidthChange(refreshReading);
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(refreshReading);
  for (const el of [document.body, ...careers]) observer.observe(el);
}
trackReading();
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(items => {
    items.forEach(item => {
      if (!item.isIntersecting) return;
      item.target.classList.add('shown');
      reveal.unobserve(item.target);
    });
  },{rootMargin:'0px 0px 8px'});
  for (const section of $$('.split, footer')) {
    section.classList.add('to-reveal');
    reveal.observe(section);
  }
  root.classList.add('has-js-motion');
}
// Read geometry once per frame, even on high-polling-rate mice.
;(() => {
  let target, frame=0, px=0, py=0;
  function reset(){
    if(!target)return;
    cancelAnimationFrame(frame);frame=0;
    target.classList.remove('lit');
    target.style.removeProperty('--shine');
    target=null;
  }
  function tilt(){
    frame=0;
    if(motionOff()||!target?.isConnected||target.closest('[inert],[hidden]'))return reset();
    const r=target.getBoundingClientRect();
    if(!r.width||!r.height)return reset();
    const x=(px-r.left)/r.width,y=(py-r.top)/r.height;
    const style=target.style;
    style.setProperty('--rx',(0.5-y)*8+'deg');
    style.setProperty('--ry',(x-0.5)*9+'deg');
    style.setProperty('--x',x*100+'%');
    style.setProperty('--y',y*100+'%');
    style.setProperty('--shine',.19);
    target.classList.add('lit');
  }
  for(const box of $$('.tile-art')){
    box.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse'||event.buttons||motionOff())return;
      if(box!==target){reset();target=box}
      px=event.clientX;py=event.clientY;
      if(!frame)frame=requestAnimationFrame(tilt);
    },{passive:true});
    for(const type of ['pointerleave','pointerdown','pointercancel'])box.addEventListener(type,reset,{passive:true});
  }
  gentle.addEventListener('change',reset);
  window.addEventListener('mart-toggle',reset);
  window.addEventListener('blur',reset);
  document.addEventListener('visibilitychange',reset);
})();

// Six original 3D studies use rendered frame sequences. The network is drawn in real time.
// Other machines redraw the rectangular area that contains the moving parts.
function startStudio() {
  const studio = $('.studio'), model = $('.studio .model'), wrap = $('.frame');
  const canvas = $('#motion'), ctx = canvas.getContext('2d',{alpha:true});
  const dock = $('.dock'), toggleMotion = $('#motion-toggle'), status = $('#scene-status');
  const choices = $$('.choices button');
  const described = {
    ledger:'A gold bar above two payment records.',workspace:'Ticket queue and record.',
    core:'An AI accelerator with a layered substrate, eight memory modules and an etched silicon die.',
    brew:'A bottling line in motion under an inspection head with two stainless steel vessels.',
    arm:'A robotic arm picking up a gold bar on a conveyor.',
    iot:'A pressure gauge linked to a live trend display. Illustrative readings.',
    agents:'Five orbiting nodes surround a rotating network, one for each agent in the study.',
    stack:'A rack with storage trays and two network switches connected by blue patch cables.',
    vision:'A rotating CCTV camera. Concept for a planned computer vision pilot.'
  };
  const viewer=$('#viewer'), visual=$('.visual'), openView=$('#enlarge');
  const feature=$('#inspect-point'), leader=feature.parentElement;
  // Leader endpoints in percent of the stage, for the stationary pose only.
  const callouts={
    arm:['Gripper',37,33],core:['Silicon',50,37],agents:['Signal',91,49],
    stack:['Switches',35,40],brew:['Bottles',39,62],iot:['Gauge',44,43],
    vision:['Lens',37,38],ledger:['Order',33,45],workspace:['Queue',33,48]
  };
  const overlays=$$('dialog').filter(box=>box!==viewer);
  const obscured=()=>document.hidden || overlays.some(box=>box.open);
  const related=$('#more-scene');
  const details={
    ledger:['Four minutes across midnight','The order came in on 30 June. The bank credit arrived on 1 July. When a reviewer looks at just one day, both records can seem unmatched.','Payment reconciliation','p-reconciliation'],
    workspace:['One ticket, two ways in','A colleague can ask about a ticket in chat or open it in the browser. I built both views around the same record so a reassignment shows up in either place.','Mochi and tickets','p-request-tracking'],
    core:['AI engineering','I’m testing a local language model on payment exceptions. The question is whether a reviewer can trace its explanation back to the order and bank records.','Payment reconciliation','p-reconciliation'],
    agents:['Five research agents','For my master’s project, I asked five agents to look at the same stocks. I could then compare a news signal with momentum, trading volume and risk.','Explore the five agents','research'],
    stack:['Web apps & servers','I build the screens and APIs, then work with IT to get the services talking to each other on Linux. My usual starting point is React, FastAPI and PostgreSQL.','How I work','field'],
    brew:['On the bottling line','At Boon Rawd Brewery Group I looked after electrical controls. A warning from a single controller was useful only if the maintenance team could find the right one.','PLC battery monitoring','p-plc-batteries'],
    arm:['From the line to the ledger','I used to trace signals from a sensor to a controller. These days I trace payments from a branch record to a bank file. In both jobs, the interesting part is where the two sides disagree.','See my experience','experience'],
    iot:['Industrial IoT','On the flare gas project, I connected a field sensor to a dashboard. Operators could look back at readings across a shift before checking an alert.','Follow a sensor reading','p-flare'],
    vision:['CCTV pilot · Planning','I’m planning a computer vision pilot. The first tests will compare camera angles and lighting, then look at the events we miss and the alerts a reviewer can dismiss.','Read the pilot notes','field']
  };
  let dial=0;
  function updateStory(name) {
    const [title,description,call,target]=details[name];
    const position=sequence.indexOf(name);
    labelScene(name);
    const [detail,x,y]=callouts[name];
    $('span',feature).textContent=detail;
    feature.setAttribute('aria-label','Inspect '+detail+' at 2×');
    const right=x>80;
    leader.classList.toggle('starboard',right);
    leader.style.setProperty('--px',x+'%');
    leader.style.setProperty('--py',y+'%');
    $('path',leader).setAttribute('d',right?'M96 26H87L81 33V43L91 49':'M4 26H23L'+x+' '+y);
    // Use the nearest equivalent sector, including across the loop boundary.
    const turn=sequence.length, half=Math.floor(turn/2);
    dial+=((position-dial)%turn+turn+half)%turn-half;
    studio.style.setProperty('--dial',String(-298-100*dial));
    $('#scene-title').textContent=title;
    $('#scene-desc').textContent=description;
    const link=$('.rig-entry',viewer);
    const demoKey={arm:'robot',core:'rag',agents:'agents',stack:'pipeline',brew:'control',iot:'iot',vision:'vision',ledger:'reconciliation',workspace:'ticket'}[name];
    if(demoKey==='ticket'){
      link.href='#demo-request-tracking';
      link.childNodes[1].nodeValue='Ask about a ticket';
      link.firstElementChild.outerHTML=wfDraw('chat');
    }else{
      link.href=demoKey==='reconciliation'?'#demo-reconciliation':demoKey==='robot'?'#robot-lab':'#lab-'+demoKey;
      link.childNodes[1].nodeValue='Try the '+(demoKey==='rag'||demoKey==='iot'?labIndex[demoKey][0]:labIndex[demoKey][0].toLowerCase());
      link.firstElementChild.outerHTML=wfDraw(labIndex[demoKey][1]);
    }
    related.hash=target;
    $('span',related).textContent=call;
    $('#scene-count').textContent='3D study  /  0'+(sequence.indexOf(name)+1)+' of '+String(sequence.length).padStart(2,'0');
  }
  const inspect=$('#lens-toggle'), panel=$('#lens-panel'), lensStatus=$('#lens-status');
  let tool,inspection=0;
  const inspecting=()=>viewer.classList.contains('inspecting');
  function releaseLens(){
    clearDetailCopy();
    inspection++;
    tool?.clear();
    viewer.classList.remove('inspecting','optic-ready');
    studio.removeAttribute('inert');
    inspect.setAttribute('aria-pressed','false');
    panel.hidden=true;
    lensStatus.textContent='';
  }
  // Links encode only a named scene and one of its three authored stops.
  // A freehand drag has no named stop. Do not share pointer coordinates.
  const shareDetail=$('#scene-share');
  const inspectionHash=(scene,stop)=>'#inspect-'+scene+'-'+(stop+1);
  function clearDetailCopy(){
    if(copyRequest?.area===viewer)clearCopy();
  }
  function locate(stop){
    clearDetailCopy();
    shareDetail.disabled=stop<0;
    const state=history.state;
    if(!viewer.open||state?.sheet!==viewer.id||!state.inspect||stop<0)return;
    const url=state.shared?inspectionHash(key,stop):location.href;
    if(state.stop!==stop||state.scene!==key||(state.shared&&url!==location.hash)){
      history.replaceState({...state,scene:key,stop},'',url);
    }
  }
  shareDetail.addEventListener('click',()=>{
    const hash=inspectionHash(key,history.state?.stop??0);
    copyText(new URL(hash,$('link[rel=canonical]').href).href,'Detail link copied',shareDetail);
  });
  function openSharedDetail(){
    if(history.state?.sheet||$('dialog[open]'))return;
    const match=/^#inspect-([a-z]+)-([123])$/.exec(location.hash);
    if(!match||!sequence.includes(match[1]))return;
    const state={sheet:viewer.id,scene:match[1],inspect:true,feature:true,shared:true,stop:Number(match[2])-1};
    // Give direct visitors a local return point, also after a reload.
    history.replaceState(null,'',location.pathname+location.search);
    history.pushState(state,'',match[0]);
    expand(feature,state);
  }
  function toggleLens(stop=0){
    if(history.state?.sheet===viewer.id){
      const shared=history.state.shared&&!inspecting();
      const url=history.state.shared&&!shared?location.pathname+location.search:location.href;
      history.replaceState({...history.state,inspect:!inspecting(),shared,stop},'',url);
    }
    if(inspecting()){
      releaseLens();
      intent=true;
      visibilityChanged();
    }else{
      viewer.classList.add('inspecting');
      studio.setAttribute('inert','');
      inspect.setAttribute('aria-pressed','true');
      visibilityChanged();
      inspectScene(key,stop);
    }
    viewer.scrollTop=0;
  }
  const circuit=name=>name==='ledger'||name==='workspace';
  let renderCircuit;
  async function loadCircuit(){
    if(!renderCircuit)renderCircuit=(await import('./cutaway.js?v=6a7ab87a9')).renderFrame;
    return renderCircuit;
  }
  function source(name){
    if(circuit(name))return loadCircuit().then(paint=>{
      const view=document.createElement('canvas');
      view.width=960;view.height=900;
      paint(view.getContext('2d'),name,0);
      return view;
    });
    if(name!=='agents')return decode(slow?posterPath(name):stills[name]);
    const globe=document.createElement('canvas');
    globe.width=960;globe.height=900;
    neural(globe.getContext('2d'),0);
    return globe;
  }
  async function inspectScene(name,stop=0){
    clearDetailCopy();
    const id=++inspection;
    viewer.classList.remove('optic-ready');
    lensStatus.textContent='Opening detail view…';
    try{
      if(!tool){
        const {createInspection}=await import('./inspection.js?v=8a9cb3c7f');
        if(id!==inspection)return;
        tool=createInspection({studio,panel,source,motionOff,locate});
      }
      panel.hidden=false;
      await tool.show(name,stop);
      if(id!==inspection)return;
      lensStatus.textContent='';
      viewer.classList.add('optic-ready');
    }catch{
      if(id!==inspection)return;
      releaseLens();
      model.style.backgroundImage=posterURL(name);
      visibilityChanged();
      lensStatus.textContent='Detail unavailable. You can still browse the scenes.';
    }
  }
  inspect.addEventListener('click',()=>toggleLens());
  const home=visual.parentElement, spacer=document.createElement('div');
  spacer.setAttribute('aria-hidden','true');
  let trigger;
  function expand(from,restored) {
    if(viewer.open)return;
    trigger=from;
    const scene=restored?.scene || from.dataset.see || key;
    if(!restored?.fromFinder||!returnView)rememberView(from);
    const detail=restored?.inspect??(from===feature);
    if(!restored)history.pushState({sheet:viewer.id,scene,field:from.matches('.miniature'),feature:from===feature,inspect:detail},'',location.href);
    manual();
    spacer.style.height=visual.getBoundingClientRect().height+'px';
    visual.replaceWith(spacer);
    $('#stage-slot').append(visual);
    viewer.showModal();
    if(detail){
      // Direct detail views should never start a movie download.
      if(scene!==key&&sequence.includes(scene))choose(scene);
      toggleLens(restored?.stop??0);
    }else selectScene(sequence.includes(scene)?scene:key);
    viewer.scrollTop=0;
  }
  function leaveScene(refocus=true) {
    if(!viewer.open)return;
    if(inspecting())intent=false;
    releaseLens();
    viewer.close();pointing=false;
    if(home.contains(spacer)) spacer.replaceWith(visual);
    if(refocus)trigger?.focus({preventScroll:true});
  }
  function closeViewer(){
    if(!viewer.open)return;
    leaveScene();
    if(history.state?.sheet===viewer.id)history.back();
  }
  function restoreViewer(state){
    if(state?.sheet===viewer.id)expand((state.fromFinder&&trigger)||(state.field&&$('.miniature'))||(state.feature&&feature)||openView,state);
    else leaveScene();
  }
  // The larger invisible hit area belongs to the same action as the label.
  leader.addEventListener('click',e=>{if(e.target===leader)feature.click()});
  [openView,feature,...$$('[data-see]')].forEach(btn=>btn.addEventListener('click',()=>expand(btn)));
  $('#exit-view').addEventListener('click',closeViewer);
  viewer.addEventListener('cancel',e=>{
    e.preventDefault();
    if(copyRequest?.area===viewer&&copyRequest.panel)clearCopy(true);
    else closeViewer();
  });
  viewer.addEventListener('click',e=>{
    if(e.target!==viewer)return;
    const b=viewer.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeViewer();
  });
  window.addEventListener('popstate',e=>restoreViewer(e.state));
  $('.rig-entry',viewer).addEventListener('click',e=>{
    if(!plainActivation(e))return;
    e.preventDefault();
    leaveScene(false);
    lastSheetTrigger=trigger;
    const hash=e.currentTarget.hash;
    if(hash.startsWith('#demo-')){
      const id='p-'+hash.slice(6);
      history.replaceState({project:id,demo:true},'',hash);
      lastSheetTrigger=null;
      projectTrigger=trigger;
      displayProject(byID.get(id));
      return;
    }
    const sheet=hash==='#robot-lab'?robotLab:experiment;
    history.replaceState({sheet:sheet.id},'',hash);
    sheet.showModal();
  });
  // Replace the viewer entry with its destination. Back then returns directly
  // to the original button and scroll position, even from a field illustration.
  related.addEventListener('click',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const target=related.hash.slice(1);
    let destination=document.getElementById(target);
    if(!destination)return;
    e.preventDefault();
    leaveScene(false);
    if(byID.has(target)){
      history.replaceState({project:target},'',related.hash);
      projectTrigger=trigger;
      displayProject(byID.get(target));
      return;
    }
    returnView=null;
    history.replaceState(null,'',related.hash);
    if(target==='field'){
      const notes=$$('.notes details'), note=notes[key==='vision'?3:0];
      for(const item of notes)item.open=item===note;
      if(key==='vision'){
        destination=note;
        const tab=$('.field-choices button:last-child');
        (tab?.offsetWidth ? tab : $('summary',note)).focus({preventScroll:true});
      }
    }
    destination.scrollIntoView({behavior:'instant',block:key==='vision'?'center':'start'});
  });

  const assets = $('#clips');
  const stills = JSON.parse($('#posters').textContent);
  const narrow=matchMedia('(max-width:600px), (max-height:525px)');
  const posterPath=name=>narrow.matches ? stills[name]?.replace('/motion/','/motion/small/') : stills[name];
  const imageURL = data => data.startsWith('assets/') ? data : 'data:image/webp;base64,' + data;
  const posterURL = name => stills[name] ? 'url("'+imageURL(posterPath(name))+'")' : '';
  const slow=Boolean(navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType || ''));
  const compact=()=>narrow.matches || slow;
  const staticOnly=()=>motionOff() || !!navigator.connection?.saveData;
  $$('.notes details').forEach((note,i) => {
    note.addEventListener('toggle', () => {
      if (!note.open) return;
      const graphic=$('.miniature');
      const which=['stack','agents','iot','vision'][i];
      graphic.dataset.see=which;
      graphic.setAttribute('aria-label','Explore 3D scene, '+details[which][0]+' · '+note.dataset.path.split('|').join(' '));
      if (!slow && !motionOff() && graphic.animate) graphic.animate([{opacity:.7},{opacity:1}],{duration:240,easing:'ease-out'});
      $$('.notes details[open]').forEach(other=>{if(other!==note)other.open=false;});
    });
  });
  const sequence=choices.map(b=>b.dataset.scene);
  const initial=sequence.includes(studio.dataset.scene)?studio.dataset.scene:sequence[0];
  let key=initial, serial=0, clip=null, pointer=null, frameIndex=0;
  let wanted=!slow, playing=wanted&&!staticOnly(), intent=false;
  let onScreen=!('IntersectionObserver' in window), direction=1, raf=0, lastTime=0;
  let desired=0, failure=false, frameToken=0;
  const frames=new Map();
  // One active sequence. Switching releases the previous encoded frames. The
  // browser can serve repeat visits from its HTTP cache without keeping data in JS.
  function sphereWidth(parent){
    return Math.max(1, Math.min(960, Math.round(parent.clientWidth*Math.min(devicePixelRatio||1,2))));
  }
  async function payload(name,signal) {
    if(circuit(name)||name==='agents'){
      if(circuit(name))await loadCircuit();
      const w=sphereWidth(studio);
      return {procedural:true,rect:[0,0,w,Math.round(w*15/16)],frames:{length:circuit(name)?135:270}};
    }
    const file=name==='core'?(compact()?'portable':'die'):name==='stack'?'rack':name;
    // The AI die already has a compact export. All other rendered sequences
    // keep their original timing and crop coordinates at a lower pixel count.
    const path=assets.dataset.path;
    const small=compact()&&name!=='core';
    let res=await fetch(path+(small?'small/':'')+file+'.js',{signal});
    if(small&&res.status===404&&!signal.aborted)res=await fetch(path+file+'.js',{signal});
    if(!res.ok)throw new Error('Scene unavailable');
    // The published files contain a single assignment. Read the JSON portion
    // as data, never execute or retain a compiled multi-megabyte script.
    const text=(await res.text()).trim();
    const prefix='document.currentScript.frames = ';
    if(!text.startsWith(prefix)||!text.endsWith(';'))throw new Error('Invalid scene');
    const data=JSON.parse(text.slice(prefix.length,-1));
    if(!Array.isArray(data.frames)||data.frames.length<2||data.rect?.length!==4)throw new Error('Invalid frames');
    return data;
  }

  // A timer and a compositor progress ring advance stills. Only an explicit
  // scene selection, viewer or Play can opt into a rendered frame sequence.
  const tour=$('#tour'), arc=$('#arc-time');
  let cycling=!slow, pointing=false, tourTimer=0;
  function resetTime(){
    clearTimeout(tourTimer);
    tourTimer=0;
    arc.classList.remove('counting');
  }
  function tourState(){
    const active=cycling && playing && !failure;
    tour.disabled=staticOnly();
    tour.setAttribute('aria-pressed',String(active));
    tour.title=active?'Keep this scene':'Cycle through all nine scenes';
    status.setAttribute('aria-live',active?'off':'polite');
    if(!active||!visible()||viewer.open||pointing){resetTime();return}
    if(tourTimer)return;
    const duration=6400;
    arc.style.setProperty('--half-tour',duration/2+'ms');
    arc.replaceChildren(document.createElement('i'),document.createElement('i'));
    arc.classList.add('counting');
    tourTimer=setTimeout(()=>{
      resetTime();
      if(visible()&&cycling&&playing&&!viewer.open&&!pointing)choose(sequence[(sequence.indexOf(key)+1)%sequence.length]);
    },duration);
  }
  function manual(){
    cycling=false;
    controls();
  }
  tour.addEventListener('click',()=>{
    if(staticOnly())return;
    if(cycling&&playing){manual();return}
    // An explicit restart overrides hover until the pointer re-enters.
    pointing=false;
    cycling=wanted=playing=true;
    choose(key);
  });
  visual.addEventListener('focusin',e=>{
    if(e.target!==tour && e.target.matches(':focus-visible'))manual();
  });
  visual.addEventListener('pointerenter',e=>{pointing=e.pointerType==='mouse';tourState();});
  visual.addEventListener('pointerleave',()=>{pointing=false;tourState();});
  // Build the point cloud only when selected. A still view paints frame zero
  // directly on its destination canvas without encoding a second image.
  let sphere;
  function neural(pen,frame){
    if(!sphere)sphere=agentSphere();
    sphere(pen,frame);
  }

  function decode(src) {
    const image = new Image();
    image.decoding='async';
    if(!image.decode)return new Promise((resolve,reject)=>{
      image.onload=()=>resolve(image);
      image.onerror=reject;
      image.src=imageURL(src);
    });
    image.src=imageURL(src);
    return image.decode().then(()=>image);
  }
  function picture(index) {
    if (!frames.has(index)) {
      if (frames.size >= (compact()?3:4)) frames.delete(frames.keys().next().value);
      frames.set(index, decode(clip.frames[index]));
    }
    return frames.get(index);
  }
  // The field note is a poster. Its Explore button opens the shared viewer,
  // which owns all clip downloads and playback, including the agent model.
  function inlineModel(button) {
    let still;
    function refresh(){
      const name=button.dataset.see;
      button.style.backgroundImage=posterURL(name)||'none';
      if(name!=='agents'){still?.remove();still=null;return}
      if(!still){
        still=document.createElement('canvas');
        still.setAttribute('aria-hidden','true');
        button.prepend(still);
      }
      still.width=sphereWidth(button);
      still.height=Math.round(still.width*15/16);
      const brush=still.getContext('2d');
      if(brush)neural(brush,0);
    }
    function start(){
      refresh();
      new MutationObserver(refresh).observe(button,{attributes:true,attributeFilter:['data-see']});
      if('ResizeObserver' in window)new ResizeObserver(()=>{if(still)refresh()}).observe(button);
    }
    if('IntersectionObserver' in window){
      const approach=observeLatest(entry=>{
        if(!entry.isIntersecting)return;
        approach.disconnect();start();
      },{rootMargin:'250px 0px'});
      approach.observe(button);
    }else start();
  }
  inlineModel($('.miniature'));

  // The stage stays observed inside the viewer. On short screens its story
  // can scroll the entire model out of view without closing the dialog.
  const visible = () => onScreen && !obscured() && !inspecting();

  // Keep the last painted model in place until a new poster or frame is ready.
  // Only the artwork moves. Both the dock and captions stay on their own plane.
  const art=document.createElement('div'), ghost=document.createElement('canvas');
  const light=document.createElement('div'), meter=document.createElement('div');
  art.className='scene-art';
  ghost.className='scene-last';
  ghost.width=ghost.height=1;
  ghost.hidden=true;
  light.className='scene-light';
  meter.className='scene-meter';
  for(const el of [ghost,light,meter])el.setAttribute('aria-hidden','true');
  model.before(light,art,ghost,meter);
  art.append(model,wrap);
  let transitions=[], side=1, poster;
  const getPoster=()=>poster??=decode(posterPath(key));
  function cancelBlend(){
    for(const animation of transitions){
      animation.onfinish=null;
      animation.cancel();
    }
    transitions=[];
  }
  function finishBlend(){
    cancelBlend();
    art.style.opacity='';
    if(ghost.hidden)return;
    ghost.hidden=true;
    ghost.width=ghost.height=1;
    ghost.style.cssText='';
  }
  function holdScene(name){
    if(!serial || !ctx || key===name || slow || motionOff() || !visible() || !art.animate){
      finishBlend();return;
    }
    const gap=sequence.indexOf(name)-sequence.indexOf(key);
    side=Math.sign(gap)*(Math.abs(gap)>sequence.length/2?-1:1);
    // Successive taps before the incoming model is visible reuse one snapshot.
    const reuse=!ghost.hidden && (!transitions.length || transitions[0].currentTime<125);
    cancelBlend();
    if(!reuse){
      const source=wrap.hidden?model:wrap;
      const {left,top,width:sw,height:sh,filter,backgroundImage}=getComputedStyle(source);
      const width=studio.clientWidth || 1, height=studio.clientHeight || 1;
      ghost.style.left=parseFloat(left)/width*100+'%';
      ghost.style.top=parseFloat(top)/height*100+'%';
      ghost.style.width=parseFloat(sw)/width*100+'%';
      ghost.style.height=parseFloat(sh)/height*100+'%';
      ghost.style.filter=filter;
      if(wrap.hidden){
        ghost.width=ghost.height=1;
        ghost.style.backgroundImage=backgroundImage;
      }else{
        ghost.style.backgroundImage='';
        ghost.width=canvas.width;
        ghost.height=canvas.height;
        const copy=ghost.getContext('2d');
        if(!copy){ghost.width=ghost.height=1;finishBlend();return;}
        copy.drawImage(canvas,0,0);
      }
      ghost.hidden=false;
    }
    art.style.opacity='0';
  }
  function revealScene(){
    if(ghost.hidden || transitions.length)return;
    if(motionOff() || !visible()){finishBlend();return;}
    art.style.opacity='';
    const distance=side*(compact()?12:22);
    const settings={duration:465,easing:'cubic-bezier(.26,.76,.24,1)',fill:'both'};
    const entrance=art.animate([
      {opacity:0,transform:'translateX('+distance+'px) scale(.962)'},
      {opacity:.9,offset:.66},
      {opacity:1,transform:'none'}
    ],settings);
    transitions=[
      entrance,
      ghost.animate([
        {opacity:1,transform:'none'},
        {opacity:0,transform:'translateX('+(-distance)+'px) scale(1.026)'}
      ],{...settings,duration:275,easing:'cubic-bezier(.42,0,.45,1)'}),
      light.animate([
        {opacity:0,transform:'translateX('+(-side*18)+'%) scale(.85)'},
        {opacity:.66,offset:.42},
        {opacity:0,transform:'translateX('+(side*18)+'%) scale(1.08)'}
      ],{...settings,easing:'ease-in-out'})
    ];
    entrance.onfinish=()=>{if(transitions[0]===entrance)finishBlend();};
  }

  let meterTimer=0, seekFrame=0, requested=0;
  function clearSeek(){
    clearTimeout(meterTimer);
    cancelAnimationFrame(seekFrame);
    seekFrame=0;
    pointer=null;
    studio.classList.remove('dragging','seeking');
  }
  // The expanded viewer shares the scene's frame index, renderer and decode cache.
  // One pending seek survives a rapid drag. Changing scenes cancels that seek.
  const transport=$('#frame-transport'), track=$('#frame-track'), clock=$('#frame-progress');
  const guidance=$('#frame-help');
  function updateFrame(index){
    if(!viewer.open || !clip || staticOnly())return;
    const n=clip.frames.length;
    if(track.max!==String(n-1))track.max=n-1;
    track.value=index;
    const pad=v=>String(v).padStart(2,'0');
    clock.textContent=pad(index+1)+' / '+pad(n);
    track.style.setProperty('--elapsed',(100*index/(n-1)).toFixed(2)+'%');
    track.setAttribute('aria-valuetext','Frame '+(index+1)+' of '+n);
  }
  function syncTransport(){
    if(!viewer.open)return;
    const ready=!!clip&&!staticOnly()&&!failure;
    transport.hidden=!ready;
    guidance.hidden=ready;
    if(ready){updateFrame(frameIndex);return}
    guidance.textContent=failure?'Showing the still image. Press Play to retry.':
      navigator.connection?.saveData?'Still images are on while Data Saver is active.':
      gentle.matches?'Motion is reduced. Use the icons to change scenes.':
      motionOff()?'Motion is paused. You can still switch scenes.':
      playing?'Loading animation…':'Press Play to load this animation.';
  }
  function scrubTo(index){
    if(!clip||staticOnly())return;
    cycling=false;
    intent=true;
    wanted=playing=false;
    stopLoop();
    controls();
    requested=index;
    updateFrame(index);
    showPosition(index);
    if(!seekFrame)seekFrame=requestAnimationFrame(seek);
  }
  track.addEventListener('input',()=>scrubTo(track.valueAsNumber));
  function showPosition(index){
    meter.style.setProperty('--at',index/(clip.frames.length-1));
    studio.classList.add('seeking');
    clearTimeout(meterTimer);
    if(!pointer)meterTimer=setTimeout(()=>studio.classList.remove('seeking'),1050);
  }
  function seek(){
    seekFrame=0;
    if(clip && requested!==desired)draw(requested);
  }
  const running=()=>playing && (cycling||intent) && !failure;
  function controls(){
    tourState();
    syncTransport();
    // The canvas is steppable from the keyboard when motion is enabled.
    if (clip && staticOnly()) {
      studio.setAttribute('aria-disabled','true');
      studio.setAttribute('aria-label',described[key]);
      studio.tabIndex=-1;
    } else {
      studio.removeAttribute('aria-disabled');
      if (clip && studio.tabIndex<0) {
        studio.setAttribute('aria-label',described[key]+' Drag or use the arrow keys to scrub.');
        studio.tabIndex=0;
      }
    }
    toggleMotion.disabled=staticOnly();
    toggleMotion.classList.toggle('stopped',!running());
    const label=failure?'Retry animation':running()?(cycling?'Pause tour':'Pause animation'):'Play animation';
    toggleMotion.title=label;
    toggleMotion.setAttribute('aria-label',label);
    studio.classList.toggle('playing',running()&&visible());
    studio.classList.toggle('can-browse',!clip||!intent);
  }
  function stopLoop(){
    cancelAnimationFrame(raf);raf=0;lastTime=0;
  }
  function showFallback() {
    if(!transitions.length)finishBlend();
    poster=null;
    clearSeek();
    stopLoop(); failure=true; wanted=playing=false; clip=null;
    wrap.hidden=true; model.hidden=false;
    studio.classList.remove('waiting','motion-ready');
    for (const prop of ['role','tabindex','aria-label','aria-valuemin','aria-valuemax','aria-valuenow']) studio.removeAttribute(prop);
    status.textContent='Showing the still illustration. Play to retry.';
    frames.clear();
    controls();
  }
  async function draw(index) {
    if (!clip) return;
    const token=++frameToken;
    desired=index;
    try {
      if(clip.procedural){
        if(circuit(key))renderCircuit(ctx,key,index);
        else neural(ctx,index);
      }else{
        const image = await picture(index);
        if (token!==frameToken || !clip) return;
        const [x,y,w,h]=clip.rect;
        ctx.clearRect(x,y,w,h);
        ctx.drawImage(image,x,y,w,h);
      }
      frameIndex=index;
      if(!seekFrame) updateFrame(index);
      studio.setAttribute('aria-valuenow',String(Math.round(index*100/(clip.frames.length-1))));
      if(wrap.hidden){
        model.hidden=true;
        wrap.hidden=false;
        studio.classList.remove('waiting');
        revealScene();
      }
      if (!clip.procedural && playing && visible()){
        if(frameIndex===0) direction=1;
        if(key!=='brew' && frameIndex===clip.frames.length-1) direction=-1;
        picture((frameIndex+direction)%clip.frames.length).catch(()=>{});
      }
    } catch {
      if (token===frameToken) showFallback();
    }
  }
  function tick(now) {
    if (!intent || !playing || !visible() || !clip || pointer) { stopLoop(); return; }
    const period=key==='agents'?38:key==='brew'?65:key==='core'?64:key==='arm'?50:58;
    if (!lastTime) lastTime=now;
    if (now-lastTime>=period && desired===frameIndex) {
      if (frameIndex===0) direction=1;
      if (key!=='brew' && key!=='agents' && !circuit(key) && frameIndex===clip.frames.length-1) direction=-1;
      lastTime = now - ((now-lastTime)%period);
      draw((frameIndex+direction)%clip.frames.length);
    }
    raf=requestAnimationFrame(tick);
  }
  function sync() {
    controls();
    if (!intent || !playing || !visible() || !clip || pointer) { stopLoop(); return; }
    if (!raf) raf=requestAnimationFrame(tick);
  }
  // A selected poster appears straight away. Let rapid taps settle before
  // requesting a frame sequence and skip it entirely on paused or hidden views.
  let prepareTimer=0, pending=null;
  const needsClip=()=>visible() && !failure && (key==='agents'||circuit(key)||(intent&&playing&&!staticOnly()));
  function cancelPrepare(){
    clearTimeout(prepareTimer);
    prepareTimer=0;
    pending?.abort();
    pending=null;
    studio.classList.remove('waiting');
  }
  function requestClip(){
    if(!needsClip()){cancelPrepare();return}
    if(clip||pending||prepareTimer)return;
    if(key==='agents'||circuit(key))prepare();
    else prepareTimer=setTimeout(()=>{prepareTimer=0;prepare()},380);
  }
  async function prepare() {
    if (clip||pending||!needsClip()||!ctx)return;
    const request=pending=new AbortController();
    const own=serial;
    studio.classList.add('waiting');
    try {
      const [data,background]=await Promise.all([
        payload(key,request.signal), ['arm','core','agents','ledger','workspace'].includes(key)?null:getPoster()
      ]);
      if(request!==pending||own!==serial||!needsClip())return;
      poster=null;
      clip=data;
      canvas.width=background?.naturalWidth||data.rect[2];
      canvas.height=background?.naturalHeight||data.rect[3];
      if(background){
        ctx.drawImage(background,0,0);
        // Cropped sequences are authored against 768 × 720. Snap both edges to
        // the poster grid to keep the seam steady even when screen size changes.
        const [x,y,w,h]=data.rect;
        const sx=v=>Math.round(v*canvas.width/768), sy=v=>Math.round(v*canvas.height/720);
        data.rect=[sx(x),sy(y),sx(x+w)-sx(x),sy(y+h)-sy(y)];
      }
      studio.classList.add('motion-ready');
      studio.setAttribute('role','slider');
      studio.setAttribute('aria-label',described[key]+' Drag or use the arrow keys to scrub.');
      studio.setAttribute('aria-valuemin','0');
      studio.setAttribute('aria-valuemax','100');
      studio.tabIndex=0;
      await draw(0);
      if(own===serial)sync();
    } catch {
      if(own===serial&&pending===request)showFallback();
    } finally {
      if(pending===request)pending=null;
    }
  }
  function choose(name, animate=false) {
    cancelPrepare();
    holdScene(name);
    clearSeek();
    stopLoop();
    resetTime();
    const own=++serial;
    frameToken++; frames.clear(); clip=poster=null;
    desired=frameIndex=0; direction=1; failure=false; key=name; intent=animate;
    if(viewer.open && history.state?.sheet===viewer.id && history.state.scene!==key){
      history.replaceState({...history.state,scene:key},'',location.href);
    }
    updateStory(name);
    if(inspecting())inspectScene(name);
    studio.dataset.scene=name;
    studio.classList.remove('motion-ready','waiting','dragging');
    for(const prop of ['role','tabindex','aria-label','aria-valuemin','aria-valuemax','aria-valuenow']) studio.removeAttribute(prop);
    // The magnifier already requests the full still. Reuse it instead of
    // also fetching a mobile preview each time the scene changes.
    model.style.backgroundImage=inspecting()&&!slow&&stills[name]
      ? 'url("'+imageURL(stills[name])+'")' : posterURL(name);
    model.setAttribute('aria-label',described[name]);
    status.textContent=described[name];
    model.hidden=false;wrap.hidden=true;
    for(const item of choices){
      const value=String(item.dataset.scene===name);
      if(item.getAttribute('aria-pressed')!==value)item.setAttribute('aria-pressed',value);
    }
    if(!ghost.hidden && stills[name])getPoster().then(
      ()=>{if(own===serial)revealScene();},
      ()=>{if(own===serial && !transitions.length)finishBlend();}
    );
    controls();
    requestClip();
  }
  function selectScene(name){
    manual();
    if(name!==key||failure){choose(name,true);return}
    intent=true;
    requestClip();sync();
  }
  // The same controls travel with the stage into the detailed viewer.
  // Only populate the contact sheet on demand. Its previews are stills, not clips.
  const gallery=$('#scene-gallery'), browse=$('#scene-picker');
  const sceneTitle=$('.stage-label',browse), sceneNumber=$('.stage-number',browse);
  const stepScene=delta=>{
    manual();
    choose(sequence[(sequence.indexOf(key)+sequence.length+delta)%sequence.length],viewer.open&&!inspecting());
  };
  $('#scene-prev').addEventListener('click',()=>stepScene(-1));
  $('#scene-next').addEventListener('click',()=>stepScene(1));
  function labelScene(name){
    const button=choices.find(b=>b.dataset.scene===name);
    const n=sequence.indexOf(name)+1;
    sceneNumber.textContent=String(n).padStart(2,'0');
    sceneTitle.textContent=$('span',button).textContent;
    browse.setAttribute('aria-label',sceneTitle.textContent+' '+sceneNumber.textContent+' of '+sequence.length+'. Choose a 3D scene');
    visual.style.setProperty('--scene-step',n-1);
    if(!motionOff()&&sceneTitle.animate){
      sceneTitle.getAnimations().forEach(a=>a.cancel());
      sceneTitle.animate([{opacity:.5,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'});
    }
  }
  async function thumbnail(button){
    if(slow||button.querySelector('img,canvas'))return;
    const name=button.dataset.scene;
    const media=document.createElement(stills[name]?'img':'canvas');
    media.setAttribute('aria-hidden','true');
    button.prepend(media);
    try{
      if(stills[name]){
        media.alt='';
        media.decoding='async';
        media.src=imageURL(stills[name].replace('/motion/','/motion/small/'));
        await media.decode();
      }else{
        media.width=256;media.height=240;
        const pen=media.getContext('2d');
        if(circuit(name))(await loadCircuit())(pen,name,0);
        else neural(pen,0);
      }
      media.classList.add('loaded');
    }catch{media.remove()} // Keep the symbol and label if a poster fails.
  }
  const dismissGallery=()=>{
    if(!gallery.open)return;
    gallery.close();
    browse.setAttribute('aria-expanded','false');
    if(browse.isConnected)browse.focus({preventScroll:true});
  };
  browse.addEventListener('click',()=>{
    clearDetailCopy();
    const selected=choices[sequence.indexOf(key)];
    for(const button of choices){
      button.toggleAttribute('autofocus',button===selected);
      thumbnail(button);
    }
    browse.setAttribute('aria-expanded','true');
    gallery.showModal();
    selected.focus({preventScroll:true});
    selected.scrollIntoView({block:'nearest',behavior:'instant'});
  });
  $('#gallery-close').addEventListener('click',dismissGallery);
  gallery.addEventListener('cancel',e=>{e.preventDefault();dismissGallery()});
  gallery.addEventListener('click',e=>{
    if(e.target!==gallery)return;
    const {left,top,right,bottom}=gallery.getBoundingClientRect();
    if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)dismissGallery();
  });
  gallery.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const i=choices.indexOf(e.target), count=choices.length;
    if(i<0)return;
    const steps={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3,Home:-i,End:count-1-i};
    if(!Object.hasOwn(steps,e.key))return;
    e.preventDefault();
    choices[(i+steps[e.key]+count)%count].focus();
  });
  addEventListener('popstate',dismissGallery);
  choices.forEach(button=>button.addEventListener('click',()=>{
    dismissGallery();
    selectScene(button.dataset.scene);
  }));
  function togglePlay(){
    if(staticOnly())return;
    clearSeek();
    const play=!running();
    cycling=false;
    wanted=playing=play;
    intent=true;
    if(failure){choose(key,true);return}
    requestClip();sync();
  }
  // Swipe stills without opting into a download. A playing model keeps its
  // left/right frame scrubber. Vertical gestures and pinch stay with the page.
  let swallowTapUntil=0;
  const canBrowse=()=>!viewer.open && (!clip||!intent) && !pointer;
  swipeAcross(studio,delta=>{
    swallowTapUntil=performance.now()+420;
    manual();
    choose(sequence[(sequence.indexOf(key)+delta+sequence.length)%sequence.length]);
  },canBrowse);
  studio.addEventListener('click',()=>{
    if(performance.now()<swallowTapUntil||staticOnly())return;
    if(clip&&!intent){selectScene(key);return}
    if(clip)return;
    if(cycling && playing)selectScene(key);
    else togglePlay();
  });
  toggleMotion.addEventListener('click',togglePlay);
  studio.addEventListener('keydown', event => {
    if (!clip || staticOnly() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key===' ' || event.key==='Enter') { event.preventDefault(); togglePlay(); return; }
    const n=clip.frames.length-1;
    const actions={Home:0,End:n,ArrowLeft:desired-2,ArrowRight:desired+2,ArrowDown:desired-2,ArrowUp:desired+2};
    if (!Object.hasOwn(actions,event.key)) return;
    event.preventDefault();
    clearSeek();
    scrubTo(Math.min(n,Math.max(0,actions[event.key])));
  });
  studio.addEventListener('pointerdown',event => {
    if (!clip || staticOnly() || !event.isPrimary || event.button!==0) return;
    if (event.pointerType==='touch' && canBrowse()) return;
    studio.setPointerCapture(event.pointerId);
    pointer={id:event.pointerId,x:event.clientX,y:event.clientY,width:studio.getBoundingClientRect().width,start:frameIndex,moved:false};
    stopLoop();
  });
  // Sample the latest pointer once per paint, before any style writes.
  const glow=$('.field',studio), tracks=$('.tracks',studio);
  let lightFrame=0, lightX=0, lightY=0;
  function clearLight(){
    cancelAnimationFrame(lightFrame);lightFrame=0;
    glow.style.removeProperty('--gx');glow.style.removeProperty('--gy');
    tracks.style.removeProperty('--ox');tracks.style.removeProperty('--oy');
  }
  function paintLight(){
    lightFrame=0;
    if(pointer||!visible()||staticOnly())return;
    const rect=studio.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const x=(lightX-rect.left)/rect.width-.5, y=(lightY-rect.top)/rect.height-.5;
    glow.style.setProperty('--gx',x*20+'px');glow.style.setProperty('--gy',y*20+'px');
    tracks.style.setProperty('--ox',x*16+'px');tracks.style.setProperty('--oy',y*12+'px');
  }
  for(const type of ['pointerleave','pointerdown','pointercancel'])studio.addEventListener(type,clearLight,{passive:true});
  studio.addEventListener('pointermove',event => {
    if(!pointer && event.pointerType==='mouse' && !event.buttons && !slow && !motionOff()){
      lightX=event.clientX;lightY=event.clientY;
      if(!lightFrame)lightFrame=requestAnimationFrame(paintLight);
    }
    if (!pointer || !clip || event.pointerId!==pointer.id) return;
    const distance=event.clientX-pointer.x;
    if(!pointer.moved){
      const vertical=Math.abs(event.clientY-pointer.y);
      if(event.pointerType==='touch' && vertical>5 && vertical>Math.abs(distance)){
        clearSeek();sync();return;
      }
      if(Math.abs(distance)<4)return;
      manual();
      pointer.moved=true; wanted=playing=false; controls(); studio.classList.add('dragging');
    }
    const n=clip.frames.length-1;
    requested=Math.max(0,Math.min(n,Math.round(pointer.start+distance*1.8*n/pointer.width)));
    showPosition(requested);
    if(!seekFrame)seekFrame=requestAnimationFrame(seek);
  });
  function release(event) {
    if (!pointer || event.pointerId!==pointer.id) return;
    const tap=!pointer.moved && event.type==='pointerup';
    const moved=pointer.moved;
    pointer=null; studio.classList.remove('dragging');
    if(moved){
      if(seekFrame){cancelAnimationFrame(seekFrame);seek();}
      showPosition(requested);
    }
    if(!tap)sync();
    else if(!intent&&!viewer.open)selectScene(key);
    else togglePlay();
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) studio.addEventListener(type,release);
  function visibilityChanged() {
    if (!visible() || motionOff()) {finishBlend();clearSeek();clearLight();}
    if (!visible()) frames.clear();
    requestClip();
    sync();
  }
  document.addEventListener('visibilitychange',visibilityChanged);
  for(const box of [...overlays,viewer])new MutationObserver(visibilityChanged).observe(box,{attributes:true,attributeFilter:['open']});
  if ('IntersectionObserver' in window) {
    observeLatest(entry=>{
      onScreen=entry.isIntersecting && entry.intersectionRatio>=.18;
      visibilityChanged();
    },{threshold:[0,.18]}).observe(studio);
  }
  function motionChanged(){
    // Global pause leaves both a manually pinned scene and local Pause intact.
    playing=wanted&&!staticOnly();
    visibilityChanged();
  }
  gentle.addEventListener('change',motionChanged);
  window.addEventListener('mart-toggle',motionChanged);
  dock.hidden=false;
  if('ResizeObserver' in window)new ResizeObserver(()=>{
    if(!clip?.procedural||!visible())return;
    const width=sphereWidth(studio);
    if(width===canvas.width)return;
    canvas.width=width;canvas.height=Math.round(width*15/16);
    draw(frameIndex);
  }).observe(studio);
  choose(initial);
  window.addEventListener('hashchange',openSharedDetail);
  if(history.state?.sheet===viewer.id)restoreViewer(history.state);
  else openSharedDetail();
  return (from,scene)=>{
    const state={sheet:viewer.id,scene,fromFinder:true,inspect:true};
    history.replaceState(state,'',location.href);
    expand(from,state);
  };
}
// The diagram is a second control for the research notes, with one shared selection.
;(() => {
  const section = document.getElementById('research');
  const map = section?.querySelector('.rsc-map');
  const picks = section?.querySelector('.agent-picks');
  if (!map || !picks || typeof selectAgent !== 'function') return;
  const column = map.parentElement;
  const notes = section.querySelector('.agent-notes');
  const buttons = Array.from(picks.querySelectorAll('button'));
  const nodes = Array.from(map.querySelectorAll('.rsc-node'));
  const paths = Array.from(map.querySelectorAll('.rsc-link'));
  const layers = Array.from(map.querySelectorAll('.rsc-layer')).reverse();
  if (buttons.length !== nodes.length || !notes) return;
  const tag = map.querySelector('.rsc-tag');
  const label = i => buttons[i].textContent.trim();
  const selected = () => buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true');
  if (!notes.id) notes.id = 'rsc-notes';
  function render() {
    const current = selected();
    if (current < 0) return;
    nodes.forEach((node, i) => {
      const on = i === current;
      node.tabIndex = on ? 0 : -1;
      node.setAttribute('aria-pressed', String(on));
      paths[i].classList.toggle('rsc-on', on);
      layers[i].classList.toggle('rsc-on', on);
    });
    tag.textContent = label(current);
  }
  function choose(i) {
    selectAgent(buttons[i]);
    render();
  }
  nodes.forEach((node, i) => {
    node.setAttribute('aria-label', 'Explore ' + label(i).toLowerCase());
    node.setAttribute('aria-controls', notes.id);
    node.addEventListener('click', () => choose(i));
    node.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') tag.textContent = label(i);
    });
    node.addEventListener('pointerleave', () => { tag.textContent = label(selected()); });
    node.addEventListener('keydown', e => {
      const next = {ArrowLeft:i-1, ArrowUp:i-1, ArrowRight:i+1, ArrowDown:i+1, Home:0, End:nodes.length-1}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const target = (next + nodes.length) % nodes.length;
      choose(target);
      nodes[target].focus({preventScroll:true});
    });
  });
  // Observe the original selector as the authority, including programmatic updates.
  new MutationObserver(render).observe(picks, {subtree:true, attributes:true, attributeFilter:['aria-pressed']});
  const compact = matchMedia('(max-width:760px)');
  function place() {
    if (compact.matches) picks.before(map);
    else column.append(map);
  }
  compact.addEventListener('change', place);
  place();
  render();
  map.hidden = false;
  if ('IntersectionObserver' in window) {
    observeLatest(entry => map.classList.toggle('rsc-inview', entry.isIntersecting)).observe(map);
  } else map.classList.add('rsc-inview');
})();
// The distant field is static. Only small highlights move near the illustrations.
;(() => {
  const sky=$('#sky'), toggle=$('#ambient');
  for(const [x,y] of [[4,19],[96,13],[49,31],[85,68],[58,82],[3,79],[94,87],[73,22]]){
    const star=document.createElement('i');
    star.style.left=x+'%';
    star.style.top=y+'%';
    star.style.animationDelay=-((x+y)%81)/10+'s';
    sky.append(star);
  }
  // Observe the exact moving elements. A project may be longer than its diagram.
  if('IntersectionObserver' in window){
    const hero=$('.hero');
    const view=new IntersectionObserver(changes=>{
      for(const {target,isIntersecting} of changes){
        if(target===hero){
          sky.classList.toggle('over-hero',isIntersecting);
          hero.classList.toggle('twinkle',isIntersecting);
        }else target.classList.toggle('offstage',!isIntersecting);
      }
    });
    view.observe(hero);
    for(const path of $$('.study-path'))view.observe(path);
    let workflow;
    function observeWorkflow(){
      if(workflow)view.unobserve(workflow);
      workflow=$('#project-info .wf-chart');
      if(workflow)view.observe(workflow);
    }
    new MutationObserver(observeWorkflow).observe($('#project-info'),{childList:true});
    observeWorkflow();
  }
  function sync(){
    const resting=document.hidden||!!$('dialog[open]');
    root.classList.toggle('ambient-rest',resting);
    const moving=!motionOff();
    sky.classList.toggle('live',moving&&!resting&&!navigator.connection?.saveData);
    const label=gentle.matches?'Reduced motion enabled on device':moving?'Pause motion':'Resume motion';
    toggle.title=label;toggle.setAttribute('aria-label',label);toggle.disabled=gentle.matches;
  }
  function replay(){
    if(gentle.matches)return;
    window.dispatchEvent(new Event('mart-intro'));
  }
  $('#replay').addEventListener('click',replay);
  $('.brand').addEventListener('click',e=>{
    if(!e.metaKey&&!e.ctrlKey&&scrollY<8&&!motionOff()){e.preventDefault();replay();}
  });
  toggle.addEventListener('click',()=>{
    const off=root.classList.toggle('still');
    try{localStorage.setItem('mart-pause',off?'1':'0');}catch{}
    window.dispatchEvent(new Event('mart-toggle'));sync();
  });
  document.addEventListener('visibilitychange',sync);
  gentle.addEventListener('change',sync);
  const dialogs=new MutationObserver(sync);
  for(const box of $$('dialog'))dialogs.observe(box,{attributes:true,attributeFilter:['open']});
  sync();
})();
// Keep the equipment beside its story on a narrow screen.
;(()=>{
  const mobile=matchMedia('(max-width:760px)');

  const stage=$('.miniature'), label=$('#field h2'), notes=$('#field .notes');
  function move(){
    if(mobile.matches){notes.before(stage);}
    else{label.after(stage);}
  }
  mobile.addEventListener('change',move);
  move();
})();
function credentialName(a){return ($('b',a)?.textContent||$(':scope > span:nth-child(2)',a).firstChild.textContent).trim()}

// Education and evidence are temporary views. Back closes the top view without losing the page position.
const finder=$('#finder');
const studySheet=$('#studies'), evidence=$('#evidence'), robotLab=$('#robot-lab'), experiment=$('#experiment');
let lastSheetTrigger=null;
function openSheet(sheet, trigger){
  if(sheet.open)return;
  // Opening a search result consumes the search history entry.
  if(history.state?.sheet==='finder' && sheet!==finder){
    history.replaceState({sheet:sheet.id},'',location.href);
    sheet.showModal();
    return;
  }
  lastSheetTrigger=trigger || document.activeElement;
  rememberView(lastSheetTrigger);
  history.pushState({sheet:sheet.id},'',location.href);
  sheet.showModal();
}
function closeSheet(sheet){
  if(!sheet.open)return;
  sheet.close();
  if(history.state?.sheet===sheet.id)history.back();
}
for(const sheet of [studySheet,evidence,finder,robotLab,experiment]){
  $('[data-dismiss]',sheet).addEventListener('click',()=>closeSheet(sheet));
  sheet.addEventListener('cancel',e=>{e.preventDefault();closeSheet(sheet)});
  sheet.addEventListener('click',e=>{
    if(e.target!==sheet)return;
    const b=sheet.getBoundingClientRect();
    if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom) closeSheet(sheet);
  });
}
addEventListener('popstate',e=>{
  for(const sheet of [studySheet,evidence,finder,robotLab,experiment]){
    if(sheet.open&&e.state?.sheet!==sheet.id)sheet.close();
    if(!sheet.open&&e.state?.sheet===sheet.id){
      lastSheetTrigger=document.activeElement;
      sheet.showModal();
    }
  }
  if(!e.state?.sheet&&lastSheetTrigger){
    const target=lastSheetTrigger;
    lastSheetTrigger=null;
    const restore=()=>{
      // Evidence may have been opened from inside the project sheet.
      if(target.isConnected&&(!$('dialog[open]')||(dialog.open&&dialog.contains(target)))){
        target.focus({preventScroll:true});
      }
    };
    restore();requestAnimationFrame(restore);
  }
});
studySheet.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||!plainActivation(e))return;
  e.preventDefault();
  const dest=a.hash.slice(1), entry=byID.get(dest);
  // A tab change inside the sheet does not change where it was opened.
  const trigger=lastSheetTrigger?.matches('.ed-open,[data-find]') ? lastSheetTrigger :
    $('[data-degree="'+$('.switch-school [aria-pressed=true]').dataset.school+'"]');
  lastSheetTrigger=null;
  studySheet.close();
  trigger.focus({preventScroll:true});
  if(entry){
    history.replaceState({project:dest},'',a.hash);
    projectTrigger=trigger;
    if(returnView)returnView.trigger=trigger;
    displayProject(entry);
  }else{
    returnView=null;
    history.replaceState(null,'',a.hash);
    const target=document.getElementById(dest);
    target?.focus({preventScroll:true});
    bringIntoView(target);
  }
});
;(()=>{
  const list=$$('#certs a'),pane=$('#proof-view'),zoom=$('#proof-zoom');
  const action=$('#proof-action'),pager=$('#proof-pager'), heading=$('#proof-title');
  const catalogue=list.map(a=>({
    trigger:a,
    name:credentialName(a),
    issuer:$('small',a).textContent,
    path:a.dataset.image, badge:a.dataset.badge, original:a.getAttribute('href')
  }));
  const notes=[
    '','','The theory exam covers the foundations of artificial intelligence.',
    '','I worked on a retrieval system for Thai customer support questions. The system looked up product and policy information before choosing an answer.',
    'Our pipeline extracted handwritten vote counts from Thai election forms and prepared the results for review.',
    '','','','','Master of Python Bootcamp · Issued 15 September 2023. Certificate ID EyTwu3YVnGDu.'
  ];
  const options=$('#proof-options'),choices=$$('button',options);
  const nida=$$('.award-pair a').map((a,i)=>({
    trigger:a, name:'Good Academic Performance Award', issuer:a.dataset.caption,
    path:a.getAttribute('href'), original:a.getAttribute('href'), kind:i?'Certificate':'Ceremony'
  }));
  let current=0, pair=[], active=0;
  function choose(i){
    active=i;
    choices.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
    render(pair[i],current);
  }
  function show(item,index,variant=0){
    // Focus cannot remain on a hidden variant button or a disabled zoom control.
    const activeControl=document.activeElement;
    current=index;
    pair=item.badge?[{...item,kind:'Certificate'}, {...item,kind:'Badge',original:item.badge,path:item.badge}]
      :nida.includes(item)?nida:[item];
    options.hidden=pair.length<2;
    if(!options.hidden)choices.forEach((b,i)=>b.textContent=pair[i].kind);
    choose(variant);
    if(activeControl===zoom||(options.hidden&&options.contains(activeControl))){
      pane.focus({preventScroll:true});
    }
  }
  choices.forEach((b,i)=>b.addEventListener('click',()=>{if(i!==active)choose(i)}));
  function fit(){
    zoom.setAttribute('aria-pressed','false');
    zoom.setAttribute('aria-label','Zoom image');
    pane.classList.remove('enlarged');pane.scrollTo(0,0);
  }
  function magnify(x=.5,y=.5){
    if(zoom.disabled||zoom.hidden)return;
    if(pane.classList.contains('enlarged')){fit();return}
    zoom.setAttribute('aria-pressed','true');
    zoom.setAttribute('aria-label','Fit image');
    pane.classList.add('enlarged');
    pane.scrollLeft=x*pane.scrollWidth-pane.clientWidth*.5;
    pane.scrollTop=y*pane.scrollHeight-pane.clientHeight*.5;
  }
  zoom.addEventListener('click',()=>magnify());
  pane.addEventListener('click',e=>{
    if(e.target.tagName!=='IMG')return;
    const img=e.target;
    if(pane.classList.contains('enlarged') || !e.detail){magnify();return}
    if(!img.naturalWidth||!img.naturalHeight)return;
    // The image can be much narrower than its element (especially a badge).
    const r=img.getBoundingClientRect(), style=getComputedStyle(img);
    const scale=Math.min((r.width-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight))/img.naturalWidth,
      (r.height-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom))/img.naturalHeight,
      style.objectFit==='scale-down'?1:Infinity);
    if(scale<=0)return;
    const x=.5+(e.clientX-r.left-r.width/2)/(img.naturalWidth*scale);
    const y=.5+(e.clientY-r.top-r.height/2)/(img.naturalHeight*scale);
    if(x>=0 && x<=1 && y>=0 && y<=1)magnify(x,y);
  });
  function render(item,index){
    const cert=index>=0, differentSite=item.original.startsWith('https://');
    const badge=item.kind==='Badge'||/google\.png|analyst\.png/.test(item.path);
    $('#proof-kind').textContent=cert?((badge?'Badge':item.path?'Certificate':'Credential')+'  ·  '+String(index+1).padStart(2,'0')+' / '+catalogue.length):(item.kind||'Photo');
    heading.textContent=item.name;
    $('#proof-thai').hidden=pair!==nida;
    $('#proof-org').textContent=item.issuer;
    pager.hidden=!cert;
    action.href=item.original;
    action.hidden=!cert;
    if(differentSite){
      action.target='_blank';action.rel='noopener noreferrer';
      action.removeAttribute('download');action.textContent='Verify with issuer ↗';
    }else{
      action.removeAttribute('target');action.download='';
      action.textContent=item.original.endsWith('.pdf')?'Download PDF':'Download image';
    }
    fit();pane.replaceChildren();
    // Keep the local thumbnail visible while the original decodes.
    const preview=item.trigger?.querySelector(item.kind==='Badge'?'img.badge':'img');
    pane.style.setProperty('--preview',preview?'url("'+preview.src+'")':'none');
    zoom.hidden=!item.path;zoom.disabled=true;
    pane.classList.toggle('proof-badge',badge);
    function note(text){
      zoom.hidden=true;
      pane.removeAttribute('aria-busy');
      const desc=document.createElement('div');desc.className='proof-note';
      if(item.trigger){
        const mark=$('.ed-mark',item.trigger);
        if(mark)desc.append(mark.cloneNode(true));
      }
      const who=document.createElement('strong');who.textContent=cert?'Kunakorn Pruksakorn':item.name;
      const detail=document.createElement('p');detail.textContent=text;
      desc.append(who,detail);pane.replaceChildren(desc);
    }
    if(item.path){
      const img=new Image();
      img.alt=item.kind==='Ceremony'?'Kunakorn Pruksakorn receiving the NIDA award':item.name+(item.kind?' · '+item.kind:'');img.decoding='async';
      pane.setAttribute('aria-busy','true');
      img.addEventListener('load',()=>{
        if(img.parentNode!==pane)return;
        pane.removeAttribute('aria-busy');zoom.disabled=false;
      });
      img.addEventListener('error',()=>{
        if(img.parentNode!==pane)return;
        note('The image couldn’t load. '+(cert?'Use the link below to open the original.':'Please try again later.'));
      });
      pane.append(img);img.src=item.path;
    }else note(notes[index]||'The issuer hosts the original credential.');
    openSheet(evidence,item.trigger);
    evidence.scrollTop=0;
    $('#proof-details').scrollTop=0;
  }
  catalogue.forEach((item,i)=>{
    item.trigger.setAttribute('aria-haspopup','dialog');
    item.trigger.addEventListener('click',e=>{
      if(!plainActivation(e))return;
      e.preventDefault();show(item,i,e.target.closest('.badge')?1:0);
    });
  });
  function move(step){
    if(current<0){if(pair.length===2)choose(1-active);return}
    const idx=(current+step+catalogue.length)%catalogue.length;
    show(catalogue[idx],idx);
  }
  $$('button',pager).forEach((b,i)=>b.addEventListener('click',()=>move(i?1:-1)));
  evidence.addEventListener('keydown',e=>{
    if((current<0&&pair.length<2)||pane.classList.contains('enlarged')||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
  });
  swipeAcross(pane,move,()=>!pane.classList.contains('enlarged')&&(current>=0||pair.length===2));
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-picture]');
    if(!a||!plainActivation(e))return;
    e.preventDefault();
    const position=nida.findIndex(item=>item.trigger===a);
    if(position>=0){show(nida[position],-1,position);return}
    const path=a.getAttribute('href');
    show({name:a.textContent.trim(),trigger:a,path,original:path,issuer:a.dataset.caption||(path==='tqp_award.jpg'?'Thailand Quality Prize · 2023':$('#project-name').textContent)},-1);
  });
})();
// Interactive illustrations. The lab controls are illustrative, independent of the research results.
;(() => {
  const study=$('#studies'), bench=$('.ed-lab',study), slider=$('#lab-range');
  const cards=$$('.ed-study'), canvases=$$('.ed-lab');
  const seen=new Set(), speeds=[.75,.93];
  let raf=0, last=0, t=0, school='nida';
  const points=Array.from({length:31},()=>new Float32Array(2*57));
  const firstPeak=new Float64Array(57), secondPeak=new Float64Array(57);
  const circle=(p,x,y,r,ink)=>{
    p.fillStyle=ink;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill();
  };
  function curve(p,time,spread,day) {
    // Orthographic projection of a smooth surface sampled at 31 x 57 points.
    const phase=time*.47, tilt=.34+.085*Math.cos(phase), ink=day?'22,85,186':'105,194,255';
    const x1=.26*Math.sin(phase), x2=-.91+.19*Math.cos(phase);
    const w=1/(.21+spread*.72);
    // Each Gaussian separates into two axes. Evaluate once per column and row.
    for(let i=0;i<57;i++){
      const x=(i-28)*.087;
      firstPeak[i]=Math.exp(-w*((x-x1)**2*1.14));
      secondPeak[i]=.31*Math.exp(-w*((x-x2)**2*1.6));
    }
    for(let j=0;j<points.length;j++){
      const row=points[j],z=(j-15)*.102;
      const z1=Math.exp(-w*((z+.2)**2*.92)),z2=Math.exp(-w*((z-.7)**2*2));
      for(let i=0;i<57;i++){
        const x=(i-28)*.087;
        const h=firstPeak[i]*z1+secondPeak[i]*z2;
        row[2*i]=260+(x+z*tilt)*83;
        row[2*i+1]=139+(z-x*tilt)*22-h*(132-spread*41);
      }
    }
    const aura=p.createLinearGradient(0,18,0,186);
    aura.addColorStop(0,day?'#409aed66':'#82ecffc9');aura.addColorStop(.39,day?'#2479e828':'#246af730');aura.addColorStop(1,day?'#c4def209':'#07205003');
    p.lineJoin='round';
    const front=15+12*Math.sin(time*.7);
    for(let j=0;j<31;j++){
      const row=points[j],prev=points[j-1];
      p.beginPath();p.moveTo(row[0],row[1]);
      for(let i=2;i<row.length;i+=2)p.lineTo(row[i],row[i+1]);
      const highlight=Math.max(0,1-Math.abs(front-j)/2);
      p.strokeStyle='rgba('+ink+','+(.21+.36*Math.sin(j*.1)+highlight*.33)+')';
      p.lineWidth=.8+highlight*.8;p.stroke();
      if(!prev)continue;
      for(let i=prev.length-2;i>=0;i-=2)p.lineTo(prev[i],prev[i+1]);
      p.closePath();p.fillStyle=aura;p.fill();
      p.beginPath();
      for(let i=0;i<114;i+=2){
        p.moveTo(row[i],row[i+1]);p.lineTo(prev[i],prev[i+1]);
      }
      p.strokeStyle='rgba('+ink+',.34)';p.lineWidth=.7;p.stroke();
    }
    for(let j=2;j<30;j+=4){
      const row=points[j];
      for(let i=4;i<110;i+=12){
        const v=Math.sin(j*2+i*.4+time*1.7);
        circle(p,row[i],row[i+1],v>.85?1.85:1.08,v>.85?(day?'#133e84':'#e4fcff'):'rgba('+ink+',.85)');
      }
    }
  }
  function beam(p,time,x,angle,day){
    const steel=(y,height,colors)=>{
      const g=p.createLinearGradient(0,y,0,y+height);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
    };
    const metal=['#d2e4ff','#527099','#192d48','#476285','#0b172b'];
    const brass=['#fff1bc','#d38a36','#7e471e','#f5b462','#572d12'];
    const gold=day?'#a3580b':'#ffcc7e', lines=day?'#98602a88':'#fbbc6f70';
    function block(x,y,w,h,r,c){p.fillStyle=c;p.beginPath();p.roundRect(x,y,w,h,r);p.fill()}
    const base=p.createRadialGradient(260,167,1,260,167,135);
    base.addColorStop(0,'#03081290');base.addColorStop(1,'#03081200');
    p.save();p.translate(0,145);p.scale(1,.135);block(90,0,340,320,0,base);p.restore();
    p.strokeStyle=lines;p.lineWidth=.9;
    p.setLineDash([3,5]);p.beginPath();p.moveTo(27,105);p.lineTo(493,105);p.stroke();p.setLineDash([]);
    // Cubic spans follow the damped reference with its exact slope at each end.
    // A 15-unit span keeps the interpolation error below .03px on this 2× canvas.
    p.beginPath();
    let controlY;
    for(let i=0;i<=420;i+=15){
      const phase=i*.042-time*.9, gain=28*Math.exp(-i*.0042);
      const dy=gain*Math.sin(phase), y=62+dy, x=50+i;
      const tangent=5*(.042*gain*Math.cos(phase)-.0042*dy);
      if(i===0)p.moveTo(x,y);
      else p.bezierCurveTo(x-10,controlY,x-5,y-tangent,x,y);
      controlY=y+tangent;
    }
    p.stroke();
    p.fillStyle=steel(110,52,metal);p.beginPath();p.moveTo(225,161);p.lineTo(247,105);p.lineTo(273,105);p.lineTo(295,161);p.fill();
    p.fillStyle='#101f38';p.beginPath();p.moveTo(241,159);p.lineTo(260,119);p.lineTo(279,159);p.fill();
    block(202,157,116,12,4,steel(157,12,metal));block(193,167,134,8,3,steel(167,8,brass));
    p.save();p.translate(260,106);p.rotate(angle);
    block(-190,-11,380,19,4,steel(-11,19,metal));block(-188,-12,376,4,2,steel(-12,4,brass));
    for(let i=-180;i<=180;i+=6){
      p.fillStyle=i%30?'#c1d9fba0':gold;
      p.fillRect(i,-6,1,i%30?3:6);
    }
    for(const edge of [-191,183])block(edge,-19,8,29,2,steel(-19,29,brass));
    circle(p,0,1,15,'#18283c');circle(p,0,1,13,steel(-12,26,metal));
    circle(p,0,1,8,'#0a1533');circle(p,0,1,6,steel(-5,12,brass));circle(p,0,1,2,'#2d2318');
    p.translate(x,-32);p.rotate(-angle);
    const sphere=p.createRadialGradient(-7,-10,1,2,0,23);
    ['#ffffee','#ffe6a5','#dc8a2f','#744017','#240e00','#ffbe6e'].forEach((c,i)=>sphere.addColorStop(i*.2,c));
    circle(p,0,0,20,sphere);
    p.strokeStyle=gold;p.lineWidth=1.6;p.beginPath();
    for(let i=0;i<4;i++){p.moveTo(16,26);p.lineTo(26,26);p.lineTo(26,16);p.rotate(Math.PI/2)}
    p.stroke();p.restore();
  }

  let position=75,velocity=0;
  function paint(canvas,dt=0){
    const p=canvas.getContext('2d');
    if(!p||!canvas.dataset.demoType)return;
    const day=root.dataset.theme==='light', large=canvas===bench;
    const seconds=motionOff()?0:t;
    const value=large?Number(slider.value)/100:.45+.15*Math.sin(seconds*.65);
    p.setTransform(2,0,0,2,0,0);p.clearRect(0,0,520,202);
    if(canvas.dataset.demoType==='statistics')curve(p,seconds*speeds[0],value,day);
    else {
      const a=seconds*speeds[1]+.9,goal=280*(value-.5);
      if(large){
        if(motionOff()){position=goal;velocity=0}
        // Damped feedback. Substeps bound integration error on slow displays.
        const step=dt/5;
        for(let i=0;i<5;i++){
          velocity+=(16*(goal-position)-5*velocity)*step;
          position+=velocity*step;
        }
      }
      const angle=large?Math.max(-.14,Math.min(.14,((goal-position)*16-velocity*5)/5200)):-.134*Math.cos(a);
      beam(p,seconds,large?position:106*Math.cos(a),angle,day);
    }
  }
  function run(now){
    if(now-last>=35 && (now>=fastUntil||seen.has(bench))){
      const dt=last?Math.min(.08,(now-last)*.001):.016;last=now;t+=dt;
      for(const canvas of seen)paint(canvas,dt);
    }
    raf=requestAnimationFrame(run);
  }
  const visible=new Set();
  function refresh(repaint=true){
    const modal=$('dialog[open]');
    for(const c of canvases){
      if(document.hidden||!visible.has(c)||(modal?!modal.contains(c):c===bench)){
        seen.delete(c);
        continue;
      }
      if((repaint||!seen.has(c))&&(c===bench||motionOff()||performance.now()>=fastUntil))paint(c);
      seen.add(c);
    }
    if(!seen.size||motionOff()){
      cancelAnimationFrame(raf);raf=0;last=0;
    }else if(!raf)raf=requestAnimationFrame(run);
  }
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(changes=>{
      for(const {target,isIntersecting} of changes){
        if(isIntersecting)visible.add(target);
        else visible.delete(target);
      }
      refresh(false);
    });
    canvases.forEach(c=>io.observe(c));
  }else canvases.forEach(c=>paint(c));
  const obs=new MutationObserver(refresh);
  $$('dialog').forEach(d=>obs.observe(d,{attributes:true,attributeFilter:['open']}));
  obs.observe(root,{attributes:true,attributeFilter:['data-theme']});
  addEventListener('mart-toggle',refresh);
  document.addEventListener('visibilitychange',refresh);
  gentle.addEventListener('change',refresh);
  function describe(){
    const n=Number(slider.value);
    const label=school==='nida'?(n<34?'Narrow':n<67?'Medium':'Wide'):(n===50?'Centre':Math.abs(2*n-100)+'% '+(n<50?'left':'right'));
    $('#lab-value').textContent=label;
    slider.setAttribute('aria-valuetext',label);
    paint(bench);
  }
  const labValues={nida:'45',kmitl:'75'};
  slider.addEventListener('input',()=>{
    labValues[school]=slider.value;
    describe();
  });
  function switchSchool(next){
    if(study.open && next===school)return;
    school=next;
    const stats=school==='nida', source=cards[stats?0:1];
    $('#study-date').textContent=$('.ed-heading span',source).textContent;
    $('#study-title').textContent=$('h3',source).textContent;
    $('#study-institute').textContent=$('.ed-school',source).textContent;
    study.className=stats?'ed-stat':'ed-control';
    $$('.switch-school button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.school===school)));
    $('#degree-nida').hidden=!stats;
    $('#degree-kmitl').hidden=stats;
    $('#lab-label').textContent=stats?'Distribution spread':'Target position';
    $('#lab-note').textContent=stats?'Move the slider to change the width of the simulated peaks.':'Move the target to see the beam respond. This is a simplified control demo.';
    bench.dataset.demoType=$('.ed-lab',source).dataset.demoType;
    slider.value=labValues[school];position=-65;velocity=0;
    describe();
    study.scrollTop=0;
  }
  $$('.switch-school button').forEach(b=>b.addEventListener('click',()=>switchSchool(b.dataset.school)));
  for(const a of $$('.ed-open')){
    a.setAttribute('aria-haspopup','dialog');
    a.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
      e.preventDefault();switchSchool(a.dataset.degree);
      openSheet(study,a);study.scrollTop=0;
    });
  }
})();
// The finder links to the same sections, project sets and viewers as the page.
// Build its index on first use and leave the archive's filters untouched.
;(()=>{
  const input=$('#find-input'), results=$('#find-results'), status=$('#find-status');
  let catalogue, matches=[], active=-1;
  function destinations(){
    const items=[];
    function add(kind,title,detail,icon,target,aliases='',index){
      const names=searchTokens([title,detail,aliases].join(' '));
      items.push({kind,title,detail,icon,target,index:index||{names,words:new Set(names)}});
    }
    const aliases={
      top:'mart kunakorn pruksakorn home AI engineer มาร์ท', experience:'jobs MTS Gold Boon Rawd Singha Assistant Manager ประสบการณ์ ทำงาน',
      education:'การศึกษา',awards:'honors รางวัล', research:'ssrn langgraph stock selection งานวิจัย',
      projects:'portfolio archive all ผลงาน โปรเจกต์',field:'FDE forward deployed workflow วิธีทำงาน',
      certifications:'courses certificates certification badges ใบเซอร์ ใบรับรอง',contact:'email github linkedin ติดต่อ'
    };
    for(const a of $$('#chapter-list a')){
      const id=a.hash.slice(1);
      if(id==='studio')continue;
      add('Sections',a.textContent,'',menuSymbols[id]|| (id==='top'?'rank':'chat'),$(a.hash),aliases[id]);
      if(id==='top')add('Sections','Demos','','screen',$('#selected'),'interactive examples เดโม');
    }
    for(const a of $$('.study-preview')){
      const entry=byID.get('p-'+a.closest('.study').dataset.example);
      const name=a.dataset.demoName,subject=a.getAttribute('aria-label').split(' · ')[1];
      add('Interactive demos',name,subject,wfProjects[entry.id][0],entry,'demo interactive เดโม '+projectAliases[entry.id]);
    }
    entries.forEach((entry,i)=>add('Projects',$('.tile-title',entry).textContent,entry.dataset.meta,wfProjects[entry.id][0],entry,'',projectIndexTerms[i]));
    const topicIcons={Web:'screen',AI:'agents',IoT:'gauge',CCTV:'photo'};
    for(const note of $$('#field .notes details')){
      const title=$('summary',note).textContent.trim();
      add('Work topics',title,note.dataset.path.split('|').join(' → '),topicIcons[note.dataset.short],note,
        note.dataset.short==='CCTV'?'กล้อง วงจรปิด กล้องวงจรปิด':'');
    }
    for(const key of ['map','labs','paths','engineer']){
      const switcher=$('#mode-'+key);
      add('Studio',key==='labs'?'Labs':switcher.textContent.trim(),'Engineering studio',key==='engineer'?'scan':'layers',switcher,
        {map:'skills map technologies architecture',labs:'playground laboratory ทดลอง',paths:'tour guides',engineer:'toggle drafting grid'}[key]);
    }
    for(const route of $$('#studio [data-route]')){
      add('Studio',route.textContent.trim(),'Guided path','fork',route,route.dataset.terms);
    }
    for(const [key,[title,icon,summary,terms]] of Object.entries(labIndex)){
      if(key!=='robot'&&key!=='reconciliation')add('Simulations',title,summary,icon,$('#labs-list [data-lab="'+key+'"]'),terms);
    }
    add('Simulations','Robot lab','Pick and place · teach a path','arm',$('.hero .rig-entry'),'robotics blueprint gripper simulation joints record poses replay แขนกล หุ่นยนต์');
    for(const button of $$('.choices button')){
      add('3D scenes','Inspect '+button.getAttribute('aria-label'),'2× detail view','scan',button,'3D zoom lens ขยาย โมเดล '+button.title);
    }
    for(const a of $$('.ed-open')){
      add('Education',a.dataset.degree.toUpperCase(),$('h3',a.closest('article')).textContent,'layers',a,'degree '+a.closest('article').textContent);
    }
    for(const a of $$('#awards [data-picture]')){
      const card=a.closest('article');
      add('Awards',$('h3',card).textContent,a.textContent.trim()+' · '+$('h3 + p',card).textContent,'star',a,'รางวัล award '+(a.closest('.award-pair')?'รางวัลเรียนดี NIDA':'TQP'));
    }
    for(const a of $$('#certs a.credential')){
      add('Credentials',credentialName(a),$('small',a).textContent,'note',a,'certificate course ใบเซอร์ ใบรับรอง'+(a.dataset.badge?' badge':''));
    }
    return items;
  }
  function select(i){
    const buttons=$$('button',results);
    buttons[active]?.removeAttribute('aria-selected');
    active=i;
    if(!buttons[i]){input.removeAttribute('aria-activedescendant');return}
    const button=buttons[i];
    button.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',button.id);
    const box=button.getBoundingClientRect(), area=results.getBoundingClientRect();
    if(box.top<area.top||box.bottom>area.bottom)button.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function render(){
    const raw=input.value.trim().replace(/^(?:please )?(?:show(?: me)?|open|explore|view|try|go to|find|jump to|launch|run) (?:the )?/i,'');
    const shortcuts={'all projects':'Projects','leadership':'Technical Leadership','skills map':'Systems'};
    const typed=raw.toLowerCase();
    const q=Object.hasOwn(shortcuts,typed)?shortcuts[typed]:raw||input.value.trim(), terms=searchTokens(q);
    const selected=q?catalogue.filter(item=>terms.length&&terms.every(t=>
      containsTerm(item.index,t)||(t.length>=2&&item.index.names.some(word=>word.startsWith(t)))
    )):catalogue.filter(item=>item.kind==='Sections'||item.kind==='Interactive demos');
    // Prioritize an exact title (for example NIDA) above mentions in a case.
    if(q){
      const exact=item=>item.title.toLowerCase()===q.toLowerCase();
      const kind=selected.find(exact)?.kind;
      if(kind)selected.sort((a,b)=>Number(b.kind===kind)-Number(a.kind===kind)||Number(exact(b))-Number(exact(a)));
    }
    const content=document.createDocumentFragment();
    let group, previous;
    matches=selected;
    for(const [i,item] of matches.entries()){
      if(item.kind!==previous){
        previous=item.kind;
        group=document.createElement('div');
        group.setAttribute('role','group');
        group.setAttribute('aria-label',item.kind);
        group.className=item.kind==='Sections'?'find-links':'find-list';
        const name=document.createElement('span');
        name.className='find-kind';
        name.setAttribute('aria-hidden','true');
        name.textContent=item.kind;
        group.append(name);
        content.append(group);
      }
      const row=document.createElement('button');
      row.type='button';
      row.id='find-hit-'+i;
      row.dataset.hit=i;
      row.tabIndex=-1;
      row.setAttribute('role','option');
      row.innerHTML=wfDraw(item.icon)+'<span></span>';
      const label=$('span',row);
      label.textContent=item.title;
      if(item.detail){
        const detail=document.createElement('small');
        detail.textContent=item.detail;
        label.append(detail);
      }
      group.append(row);
    }
    status.textContent=matches.length?matches.length+' destinations':'No matches. Try “Mochi”, “IoT” or “NIDA”.';
    status.classList.toggle('sr-only',!!matches.length);
    results.replaceChildren(content);
    results.scrollTop=0;
    active=-1;
    select(q&&matches.length?0:-1);
  }
  function visit(item){
    if(!item)return;
    const origin=lastSheetTrigger;
    finder.close();
    const {target,kind}=item;
    if(kind==='Studio'){
      lastSheetTrigger=returnView=null;
      history.replaceState(null,'','#studio');
      target.click();
      target.focus({preventScroll:true});
      bringIntoView($('#studio'));
    }else if(kind==='Sections'){
      lastSheetTrigger=returnView=null;
      if(target.id==='projects'&&(category!=='All'||search.value))showEveryProject();
      history.replaceState(null,'','#'+target.id);
      const heading=$('h2,h1,.kicker',target)||target;
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
      bringIntoView(target);
      if(!motionOff()&&heading!==target)heading.animate?.([{opacity:.65,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
    }else if(kind==='3D scenes'){
      lastSheetTrigger=null;
      openDetail(origin,target.dataset.scene);
    }else if(kind==='Work topics'){
      // Reuse the work section's own controls to synchronize note and artwork.
      lastSheetTrigger=returnView=null;
      history.replaceState(null,'','#field');
      const tab=$('.field-choices [aria-controls="'+target.id+'"]');
      tab.click();
      const control=tab.offsetWidth?tab:$('summary',target);
      control.focus({preventScroll:true});
      if(control===tab)bringIntoView(tab.parentElement);
      else target.scrollIntoView({block:'center',behavior:'instant'});
    }else if(target.matches('.entry')){
      lastSheetTrigger=directEntry=null;
      projectTrigger=origin;
      const demo=kind==='Interactive demos';
      history.replaceState({project:target.id,demo,fromSearch:demo?'demos':'projects'},'',projectHash(target,demo));
      displayProject(target);
    }else target.click();
  }
  function open(trigger){
    if($('dialog[open]'))return;
    catalogue??=destinations();
    input.value='';
    render();
    openSheet(finder,trigger);
    input.focus({preventScroll:true});
  }
  $$('[data-find]').forEach(b=>b.addEventListener('click',()=>open(b)));
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.altKey||e.shiftKey||e.repeat||$('dialog[open]')||
       e.target.closest('input,textarea,select,[contenteditable]'))return;
    if((e.ctrlKey||e.metaKey)?e.key.toLowerCase()!=='k':e.key!=='/')return;
    e.preventDefault();
    open(document.activeElement);
  });
  input.addEventListener('input',render);
  input.addEventListener('keydown',e=>{
    if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='Enter'){e.preventDefault();visit(matches[active])}
    if(!matches.length||!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    const step=e.key==='ArrowUp'?-1:1;
    select(active<0?(step===1?0:matches.length-1):(active+step+matches.length)%matches.length);
  });
  // Keep the software keyboard steady until the destination is chosen.
  results.addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
  results.addEventListener('click',e=>{
    const hit=e.target.closest('[data-hit]');
    if(hit)visit(matches[Number(hit.dataset.hit)]);
  });
  const viewport=window.visualViewport;
  function fit(){
    if(!finder.open||!viewport)return;
    finder.style.setProperty('--visible-h',viewport.height+'px');
    finder.style.setProperty('--visible-top',viewport.offsetTop+'px');
  }
  if(viewport){
    const follow=()=>{
      for(const name of ['resize','scroll']){
        if(finder.open)viewport.addEventListener(name,fit);
        else viewport.removeEventListener(name,fit);
      }
      fit();
    };
    new MutationObserver(follow).observe(finder,{attributes:true,attributeFilter:['open']});
  }
})();

// Motion studies keyed to the 619 × 410 project photographs.
// All paths are decorative. No metric, label or live measurement is simulated.
;(() => {
  const W=619, H=410;
  const grid=document.querySelector('#archive'), detail=document.querySelector('#project-art');
  if(!grid||!detail||!('IntersectionObserver' in window))return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const visible=new Set(), cards=new WeakMap();
  // Keep photos and Thai word boundaries available without the drawing module.
  // An open project can need its cover before the archive has come into view.
  let scenes, near=false, requested=false;
  const approach=new IntersectionObserver(entries=>{
    near=entries[entries.length-1].isIntersecting;
    update();
  },{rootMargin:'360px 0px'});
  function loadScenes(){
    requested=true;
    approach.disconnect();
    import('./project-motion.js?v=83689c398').then(module=>{
      scenes=module.default;
      update();
    },()=>{ /* Offline or unavailable. Keep the original photos. */ });
  }
  const io=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(isIntersecting&&target.isConnected)visible.add(target);
      else { visible.delete(target); target.classList.remove('k-live') }
    }
    update();
  });

  function register(tile,index){
    const key=tile.dataset.art, img=tile.querySelector('img');
    if(!img||!key)return;
    let frame=tile.querySelector('.k-frame');
    if(!frame){
      frame=document.createElement('span');
      frame.className='k-frame';
      frame.setAttribute('aria-hidden','true');
      img.replaceWith(frame);
      frame.append(img);
      frame.style.setProperty('--k-speed',(4.8+.57*(index%5))+'s');
      frame.style.setProperty('--k-offset',index%2?'-1%':'1%');
      if(key==='segmentation'){
        const words=document.createElement('span');
        words.className='k-tokens';words.lang='th';words.setAttribute('aria-hidden','true');
        for(const term of ['ตรวจสอบ','ยอด','ชำระ','เงิน']){
          const b=document.createElement('b');
          b.textContent=term;words.append(b);
        }
        tile.classList.add('k-words');tile.append(words);
      }else{
        const canvas=document.createElement('canvas');
        frame.append(canvas);
      }
    }
    tile.classList.remove('k-live');
    // A cloned cover may inherit the source canvas dimensions, but not its pixels.
    const canvas=frame.querySelector('canvas');
    if(canvas)canvas.width=canvas.height=0;
    cards.set(tile,{img,canvas,key});
    if(!img.complete)img.addEventListener('load',()=>{if(visible.has(tile))update()},{once:true});
    io.observe(tile);
  }

  let raf=0,last=0,elapsed=0;
  const active=new Set(), buffers=new Set();
  function release(card){
    if(!buffers.delete(card))return;
    card.canvas.width=card.canvas.height=0;
    card.context=null;
  }
  function tick(now){
    // During a fling the photos keep their CSS motion. Do not allocate or
    // repaint canvas overlays for passing cards until scrolling settles.
    if(now>=fastUntil && now-last>=40){
      elapsed+=Math.min(100,now-last)*.001;last=now;
      for(const card of active){
        const {canvas}=card;
        if(!card.context){
          canvas.width=W;canvas.height=H;
          buffers.add(card);
          card.context=canvas.getContext('2d');
        }
        const p=card.context;
        if(!p)continue;
        p.clearRect(0,0,W,H);p.lineCap='round';p.lineJoin='round';
        scenes[card.key](p,elapsed);
      }
    }
    raf=requestAnimationFrame(tick);
  }
  function update(){
    const modal=document.querySelector('dialog[open]');
    const playing=!document.hidden&&!reduce.matches&&!navigator.connection?.saveData&&!document.documentElement.classList.contains('still');
    let needsScenes=playing&&near&&!modal;
    active.clear();
    for(const tile of visible){
      const run=playing&&(!modal||modal.contains(tile))&&!tile.closest('[inert]');
      tile.classList.toggle('k-live',run);
      const card=cards.get(tile);
      if(!run||!card?.canvas)continue;
      needsScenes=true;
      if(scenes&&Object.hasOwn(scenes,card.key)&&card.img.complete&&card.img.naturalWidth)active.add(card);
    }
    if(needsScenes&&!requested)loadScenes();
    // Keep at most two recently drawn offscreen neighbors for quick reversals.
    // A closed cover, hidden document or paused gallery needs no spare buffers.
    let spare=0;
    for(const card of buffers){
      if(active.has(card))continue;
      if(!playing||!card.canvas.isConnected||!grid.contains(card.canvas))release(card);
      else spare++;
    }
    for(const card of buffers){
      if(spare<=2)break;
      if(!active.has(card)){release(card);spare--}
    }
    if(active.size&&!raf){last=0;raf=requestAnimationFrame(tick)}
    else if(!active.size&&raf){cancelAnimationFrame(raf);raf=0}
  }
  approach.observe(grid);
  grid.querySelectorAll('.tile-art').forEach(register);
  let preview;
  function syncPreview(){
    if(preview){io.unobserve(preview);visible.delete(preview)}
    preview=detail.querySelector('.tile-art');
    if(preview)register(preview,0);
    update();
  }
  syncPreview();
  new MutationObserver(syncPreview).observe(detail,{childList:true});
  // Only the front card needs a live canvas while the reel is stationary.
  new MutationObserver(update).observe(grid,{subtree:true,attributes:true,attributeFilter:['inert']});
  const modalChanges=new MutationObserver(update);
  document.querySelectorAll('dialog').forEach(el=>modalChanges.observe(el,{attributeFilter:['open']}));
  document.addEventListener('visibilitychange',update);
  window.addEventListener('mart-toggle',update);
  reduce.addEventListener('change',update);
})();
// Project a single bundle of fine light paths through the 3D stage.
;(() => {
  const hero=$('.hero'), stage=$('.visual'), canvas=$('.fibres canvas'), ink=canvas.getContext('2d');
  if(!ink)return;
  const span=canvas.parentElement, box=span.parentElement;
  const lights=new Map();
  let last='', frame=0;
  const observed='IntersectionObserver' in window;
  let nearby=!observed||(!scrollY&&(!location.hash||location.hash==='#top'));
  function render() {
    frame=0;
    if(!nearby||document.hidden||!hero.contains(stage)||$('dialog[open]'))return;
    const w=root.clientWidth, h=hero.clientHeight, day=root.dataset.theme==='light';
    const phone=matchMedia('(max-width:760px)').matches;
    const ch=phone?Math.min(h,Math.round(stage.offsetHeight+95)):h;
    const dpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1800000/(w*ch)));
    const stamp=[w,h,ch,dpr,day,phone].join(',');
    if(!ch||!w||stamp===last)return;
    last=stamp;
    box.style.setProperty('--sky-width',w+'px');
    box.style.setProperty('--stage-height',ch+'px');
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(ch*dpr);
    ink.setTransform(dpr,0,0,dpr,0,0);
    const blue=day?'#2e69c7':'#72baff', silver=day?'#3275da':'#c2e8ff', gold=day?'#ac742b':'#f2bf74';
    const haze=day?'#4f87ee':'#1155e2';
    const mask=ink.createLinearGradient(0,0,w,0);
    for(const [k,color] of (phone?[[0,'#fff'],[.5,'#fffa'],[1,'#fff']]:[[0,'#fff5'],[.18,'#fff0'],[.42,'#fff0'],[.53,'#fffa'],[.66,'#fff'],[1,'#fff']]))mask.addColorStop(k,color);
    let seed=7991;
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const points=(t,b)=>{
      const a=phone?0.5:0.735;
      const x=(t-a)*(phone?1:1.57);
      const f=b*.5, twist=Math.sin(7*x+.8+f*.9)*.172;
      const centre=.502-.369*x+Math.sin(x*6.85-.28)*.142;
      const depth=f*(.038+.175*Math.cos(x*8.5+.85))+twist*.22;
      return [t*w,ch*(centre+depth+Math.sin(13*x+f)*.017)];
    };
    const loops=phone?36:52, steps=phone?72:128;
    for(const anim of lights.values())anim.cancel();
    lights.clear();
    const motes=document.createDocumentFragment();
    const moving=!navigator.connection?.saveData && 'animate' in Element.prototype;
    for(let n=-4;n<=loops;n++){
      const a=n<0?0:(n/loops*2-1);
      const v=n<0?[-.2,.55,.01,-.03][n+4]:a+.032*random();
      const amber=n===5||n===6||n===loops-2;
      const spine=n===Math.round(.52*loops);
      const fleck=n>0&&n%8===0;
      const width=n<0?[.165,.093,.048,.02][n+4]*ch:spine?1.2:random()*.47+.35;
      ink.beginPath();
      const move=moving&&n>0&&(n%(phone?14:7)===0||n===5);
      for(let i=0;i<=steps;i++){
        const [x,y]=points(i/steps,v);
        if(!i)ink.moveTo(x,y);else ink.lineTo(x,y);
      }
      ink.setLineDash(fleck?[1.2,4]:[]);
      ink.lineWidth=width;
      ink.globalAlpha=(day?.65:1)*(n<0?[.06,.075,.105,.12][n+4]:spine?.72:amber?.55:fleck?.62:(.14+random()*.29)*(1-.69*a*a));
      ink.strokeStyle=n<0?haze:amber?gold:spine||fleck?silver:blue;
      ink.stroke();
      if(move){
        // Sample the same curve once, then let the compositor move the light.
        const light=document.createElement('b');
        const frames=Array.from({length:33},(_,index)=>{
          const p=index/32, t=phone?p:.5+p/2;
          const [x,y]=points(t,v), [x1,y1]=points(t+.001,v);
          const angle=Math.atan2(y1-y,x1-x);
          return {transform:'translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+angle.toFixed(3)+'rad)',
            opacity:Math.min(.94,p*8,(1-p)*6)};
        });
        const anim=light.animate(frames,{
          duration:((phone?4:6)+4*random())*1000,delay:-9000*random(),iterations:Infinity
        });
        anim.pause();
        lights.set(light,anim);
        motes.append(light);
      }
    }
    for(let i=0;i<(phone?135:480);i++){
      const t=random(),[x,y]=points(t,random()*2.7-1.35);
      ink.fillStyle=i%12===0?gold:silver;
      ink.globalAlpha=random()*.74;
      ink.beginPath();
      ink.arc(x,y+(random()-.5)*ch*.12,.21+random()**2*.94,0,Math.PI*2);
      ink.fill();
    }
    ink.globalAlpha=1;
    ink.globalCompositeOperation='destination-in';ink.fillStyle=mask;ink.fillRect(0,0,w,ch);
    ink.globalCompositeOperation='source-over';
    span.replaceChildren(canvas,motes);
    syncLights();
    box.classList.add('drawn');
  }
  function syncLights(){
    const running=box.classList.contains('live')&&!motionOff()&&!document.hidden&&!$('dialog[open]');
    for(const [el,anim] of lights){
      if(running)anim.play();else anim.pause();
      el.hidden=!running;
    }
  }
  const resize=()=>{if(nearby&&!frame)frame=requestAnimationFrame(render)};
  if(observed){
    // Prepare just above the fold, including on a return from a deep link.
    observeLatest(e=>{nearby=e.isIntersecting;resize()},{rootMargin:'160px 0px'}).observe(hero);
    if(!navigator.connection?.saveData){
      observeLatest(e=>{box.classList.toggle('live',e.isIntersecting);syncLights()}).observe(box);
    }
  }
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(hero);
  const watch=new MutationObserver(()=>{syncLights();resize()});
  watch.observe(root,{attributes:true,attributeFilter:['data-theme']});
  for(const d of $$('dialog'))watch.observe(d,{attributes:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange',()=>{syncLights();resize()});
  addEventListener('mart-toggle',syncLights);
  gentle.addEventListener('change',syncLights);
  addEventListener('resize',resize,{passive:true});
  resize();
})();

// A quiet position rail on wide screens. On phones, scroll back a little to bring
// the same shortcuts within reach. Native hash links preserve browser history.
;(() => {
  const rail=$('#chapters'), jump=$('#jump'), activeName=$('#active-name'), ring=$('#distance');
  const links=$$('#chapter-list a'), sections=links.map(a=>$(a.hash));
  const compact=matchMedia('(max-width:1130px), (max-height:519px)');
  let active=-1, previous=scrollY, hideTimer, offsets=[], dirty=true;
  rail.hidden=false;
  let navigating=false, navigationEnd;
  // Let native anchors manage history and focus. On long jumps, reveal the
  // destination directly so a phone needn't render every intervening animation.
  document.addEventListener('click',event=>{
    const anchor=event.target.closest('a[href^="#"]');
    if(!anchor || event.defaultPrevented || event.ctrlKey||event.altKey||event.metaKey||event.shiftKey)return;
    const target=document.getElementById(anchor.hash.slice(1));
    if(!sections.includes(target) && target!==$('#certs') && target!==$('#archive'))return;
    navigating=true;
    clearTimeout(navigationEnd);
    navigationEnd=setTimeout(()=>{navigating=false},950);
    if(Math.abs(target.getBoundingClientRect().top)<innerHeight*1.5)return;
    root.classList.add('direct-jump');
    requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('direct-jump')));
  });
  for(const type of ['touchstart','wheel','pointerdown']){
    addEventListener(type,()=>{navigating=false},{passive:true});
  }
  function show(value){
    clearTimeout(hideTimer);
    rail.classList.toggle('visible',value);
    if(value && compact.matches && !rail.classList.contains('expanded')){
      hideTimer=setTimeout(()=>{if(!rail.contains(document.activeElement))show(false)},3450);
    }
  }
  function expand(value){
    rail.classList.toggle('expanded',value);
    jump.setAttribute('aria-expanded',String(value));
    if(value){
      clearTimeout(hideTimer);
      links[Math.max(0,active)].focus({preventScroll:true});
    }
  }
  function update(scroll, vh, height){
    const y=Math.max(0,scroll), limit=Math.max(1,height);
    if(dirty){
      offsets=sections.map(s=>s.getBoundingClientRect().top+scroll);
      dirty=false;
    }
    let index=0;
    while(index+1<offsets.length && y+vh*.32>=offsets[index+1])index++;
    if(y>=limit-8)index=links.length-1;
    if(active!==index){
      if(active!==-1)links[active].removeAttribute('aria-current');
      active=index;
      links[index].setAttribute('aria-current','location');
      activeName.textContent=links[index].textContent;
    }
    const delta=y-previous;
    if(!compact.matches) {
      show(y>offsets[1]*.48 || rail.contains(document.activeElement));
    }else{
      if(y<offsets[1]*.78 || delta>10 || y>limit-100){
        if(rail.classList.contains('expanded'))expand(false);
        show(false);
      }else if(delta < -6 && !navigating && !document.querySelector('dialog[open],#query:focus'))show(true);
      if(rail.classList.contains('visible'))ring.style.strokeDashoffset=1-Math.min(1,y/limit);
    }
    if(delta>10 || delta < -6)previous=y;
  }
  const measure=()=>{dirty=true;refreshReading()};
  jump.addEventListener('click',()=>{
    expand(!rail.classList.contains('expanded'));
    show(true);
  });
  rail.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&compact.matches){
      expand(false);
      jump.focus({preventScroll:true});
      show(true);
    }
  });
  rail.addEventListener('click',e=>{
    if(!e.target.closest('a')||!compact.matches)return;
    expand(false);show(false);
  });
  const dismiss=()=>{if(compact.matches){expand(false);show(false)}};
  for(const type of ['pointerdown','focusin']){
    document.addEventListener(type,e=>{if(!rail.contains(e.target))dismiss()});
  }
  rail.addEventListener('focusout',()=>requestAnimationFrame(()=>{
    if(!rail.contains(document.activeElement)){dismiss();trackReading()}
  }));
  compact.addEventListener('change',()=>{expand(false);show(false);previous=scrollY;measure()});
  scrollViews.push(update);
  onWidthChange(measure);
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(measure);
    sections.forEach(s=>observer.observe(s));
  }
  trackReading();
})();

// The strip only measures the visible single-column gallery after a layout change.
;(() => {
  const bar=$('#filmstrip'), list=$('.entries'), single=matchMedia('(max-width:680px)');
  let positions=[], changed=true, active=-1, visible=false;
  function draw(y, vh){
    if(!single.matches||!visible||archive.dataset.layout==='reel')return;
    if(changed){
      changed=false;
      const cards=entries.filter(el=>!el.hidden);
      positions=cards.map(el=>el.getBoundingClientRect().top+y);
      if(bar.childElementCount!==cards.length){
        bar.replaceChildren(...cards.map(()=>document.createElement('span')));
        active=-1;
      }
    }
    const cursor=y+vh*.44;
    let index=0;
    while(index<positions.length-1 && positions[index+1]<=cursor)index++;
    if(!positions.length||index===active)return;
    // Only markers between the previous and current card change state.
    const start=Math.max(0,Math.min(active,index));
    for(let i=start;i<=Math.max(active,index);i++){
      bar.children[i].className=i<index?'past-project':i===index?'here':'';
    }
    active=index;
  }
  const queue=()=>{if(single.matches && visible)trackReading()};
  const refresh=()=>{changed=true;queue()};
  new MutationObserver(refresh).observe($('#count'),{childList:true});
  if('IntersectionObserver' in window){
    observeLatest(entry=>{visible=entry.isIntersecting;if(visible)refresh()},{rootMargin:'200px'}).observe(archive);
  }else visible=true;
  if('ResizeObserver' in window)new ResizeObserver(refresh).observe(document.body);
  scrollViews.push(draw);
  onWidthChange(refresh);
  single.addEventListener('change',refresh);
  queue();
})();

// Subtle, once-only entrances. Fast scrolling never leaves content waiting to appear.
;(() => {
  if(!('IntersectionObserver' in window))return;
  const started=new Set();
  const stop=()=>{if(motionOff())for(const anim of started)anim.cancel()};
  addEventListener('mart-toggle',stop);
  gentle.addEventListener('change',stop);
  const enter=new IntersectionObserver(batch=>{
    let stagger=0;
    for(const item of batch){
      if(!item.isIntersecting)continue;
      const node=item.target;
      enter.unobserve(node);
      if((node.classList.contains('entry')&&archive.dataset.layout==='reel')||motionOff()||item.boundingClientRect.top<8||!node.animate||navigator.connection?.saveData)continue;
      if(node.matches('.block,footer')){
        node.classList.add('traced');
        continue;
      }
      const medal=node.classList.contains('ed-seal');
      const anim=node.animate(medal?[
        {opacity:.65,transform:'perspective(320px) rotateY(-48deg) scale(.93)'},
        {opacity:1,transform:'perspective(320px) rotateY(7deg) scale(1.025)',offset:.67},
        {transform:'none'}
      ]:[
        {opacity:.65,translate:'0 12px'},
        {opacity:1,translate:'0 0'}
      ],{duration:medal?710:455,delay:Math.min(3,stagger++)*42,easing:'cubic-bezier(.18,.76,.22,1)',fill:'backwards'});
      started.add(anim);
      anim.onfinish=anim.oncancel=()=>started.delete(anim);
    }
  },{rootMargin:'0px 0px -8px'});
  // Signals echo each chapter, from control pulses to connected systems.
  const traces={
    experience:'h18V4h14v8h12v8h14V4h14v8h23',
    education:'h8c21 0 20-10 31-10s9 10 31 10h25',
    research:'h12l9-9h16l9 9h9l9 9h13l9-9h9',
    projects:'h10l10-8h11l10 8h4l10-8h11l10 8h19',
    field:'h13v-5h9v10h10V2h10v20h10V7h10v10h10v-5h23',
    certifications:'h11l6 6 12-12 6 6h10l6 6 12-12 6 6h26',
    contact:'h14c10 0 11-10 21-10s11 20 21 20 11-10 21-10h18'
  };
  for(const [id,path] of Object.entries(traces)){
    document.getElementById(id).insertAdjacentHTML('beforeend',
      `<svg aria-hidden="true" class="engraving" viewBox="0 0 104 24" preserveAspectRatio="none"><path d="M2 12${path}"/><circle cx="100" cy="12" r="2.5"/></svg>`);
  }
  for(const item of $$('main>.block,footer,.job-head,.ed-study,.ed-seal,.entries .entry,#certs .credential'))enter.observe(item);
})();
// Highlight the current role only when its timeline is in view.
;(() => {
  const first=$('.job .role-row');
  if('IntersectionObserver' in window)observeLatest(it=>first.classList.toggle('in-frame',it.isIntersecting)).observe(first);
})();

// Closing monogram. Project a twisted ring into the plane of the page.
// A fixed budget of points and an in-view clock keep work local to the footer.
;(() => {
  const link=$('.return-orbit'), board=$('canvas',link), pen=board.getContext('2d');
  if(!pen)return;
  const turn=Math.PI*2;
  let ticking=0,last=0,time=0,slope=0,tilt=0,focus=0,hover=false;
  let visible=!('IntersectionObserver' in window);
  const canRun=()=>visible&&!document.hidden&&!motionOff()&&!navigator.connection?.saveData&&!$('dialog[open]');
  const positions=Array.from({length:96},(_,i)=>{
    const angle=i*turn/96;
    return {a:Math.cos(angle),b:Math.sin(angle),c:Math.cos(3*angle),d:Math.sin(3*angle)};
  });
  function paint(){
    const light=root.dataset.theme==='light', blue=light?'#2463c5':'#68baff', ice=light?'#3f61bd':'#c1e4ff', gold=light?'#976010':'#ffd38a';
    const pitch=.57+.078*Math.sin(time*.9)+tilt*.24, cp=Math.cos(pitch),sp=Math.sin(pitch);
    pen.setTransform(board.width/320,0,0,board.height/214,board.width/2,board.height/2);
    pen.clearRect(-160,-107,320,214);
    pen.rotate(-.214+tilt*.18);
    pen.globalCompositeOperation=light?'source-over':'lighter';
    const zoom=1+focus*.045;
    for(let line=0;line<19;line++){
      const angle=(line/19)*turn+time*.52;
      const cs=Math.cos(angle),sn=Math.sin(angle);
      const color=(line===4||line===5)?gold:line%6===0?ice:blue;
      pen.beginPath();
      pen.strokeStyle=color;
      for(let i=0;i<positions.length;i++){
        const {a,b,c,d}=positions[i];
        const r=100+(21+focus*3)*(c*cs-d*sn), z=18*(d*cs+c*sn);
        const near=400/(400-(r*b*cp-z*sp));
        const x=a*r*near*zoom, y=(r*b*sp+z*cp)*near*zoom-8;
        if(i===0)pen.moveTo(x,y);else pen.lineTo(x,y);
        if((i+line*7)%13===1){
          pen.fillStyle=color;
          pen.globalAlpha=Math.min(.98,.56*near);
          const size=near*(line%4===0?1.91:1.2);
          pen.fillRect(x-size*.5,y-size*.5,size,size);
        }
      }
      pen.closePath();
      pen.lineWidth=line%3===0?.94:.68;
      pen.globalAlpha=(line===4?.68:line%6===0?.32:.19)+focus*.06;
      pen.stroke();
    }
    for(let j=0;j<3;j++){
      const u=time*(.5+j*.075)+turn*j/3, x=139*Math.cos(u), y=80*Math.sin(u)-1;
      pen.strokeStyle=j===0?gold:blue;pen.globalAlpha=j===0?.21:.52;
      pen.lineWidth=j===0?.72:1.25;pen.beginPath();
      pen.ellipse(0,-1,139,80,0,j===0?0:u-.118,j===0?turn:u);pen.stroke();
      const color=j===0?gold:ice;
      pen.fillStyle=color;
      for(const size of [9,4,1.85]){
        pen.globalAlpha=size===9?.06:size===4?.18:1;
        pen.beginPath();pen.arc(x,y,size,0,turn);pen.fill();
      }
    }
  }
  function resize(){
    if(!visible||document.hidden)return;
    const size=Math.round(board.clientWidth*Math.min(2,devicePixelRatio||1));
    if(size&&board.width!==size){board.width=size;board.height=Math.round(size/1.5)}
    if(visible)paint();
  }
  function tick(now){
    if(!last||now-last>=39){
      time+=last?Math.min(70,now-last)*.001:0;last=now;
      focus+=((hover?1:0)-focus)*.17;tilt+=(slope-tilt)*.12;
      paint();
    }
    ticking=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(ticking);last=0;
    if(visible&&!document.hidden)resize();
    if(canRun())ticking=requestAnimationFrame(tick);
  }
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(board);
  if('IntersectionObserver' in window)observeLatest(e=>{visible=e.isIntersecting;sync()}).observe(link);
  link.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||motionOff())return;
    const r=link.getBoundingClientRect();
    slope=(e.clientX-r.left)/r.width-.5;hover=true;
  },{passive:true});
  link.addEventListener('pointerleave',()=>{slope=0;hover=false});
  gentle.addEventListener('change',sync);
  addEventListener('mart-toggle',sync);
  document.addEventListener('visibilitychange',sync);
  const watch=new MutationObserver(sync);
  watch.observe(root,{attributes:true,attributeFilter:['data-theme']});
  for(const dlg of $$('dialog'))watch.observe(dlg,{attributes:true,attributeFilter:['open']});
  sync();
})();
// One collection, two layouts. Switching does not clone the animations, links or search state.
;(()=>{
  const switcher=$('.switch-view'), grid=$('#project-list'), nav=$('.reel-nav');
  const views=$$('button',switcher), [back,next]=$$('button',nav), slider=$('#reel-range');
  const pad=n=>String(n).padStart(2,'0');
  let reel=false, items=[], current, index=0, drag=null, blockTap=false, blockTimer, frame=0;
  function paint(at,animate=true){
    const size=items.length;
    index=(at+size)%size;current=items[index];
    grid.classList.toggle('smooth',animate);
    items.forEach((item,i)=>{
      let offset=i-index;
      if(Math.abs(offset)>size/2)offset-=Math.sign(offset)*size;
      const old=Number(item.dataset.pos);
      item.classList.toggle('wrap-card',Math.abs(old-offset)>1);
      item.inert=offset!==0;
      if(Math.abs(offset)>2)delete item.dataset.pos;
      else item.dataset.pos=offset;
    });
    slider.value=index+1;
    const title=$('.tile-title',current).textContent;
    $('#reel-step').textContent=pad(index+1);
    $('#reel-total').textContent=pad(size);
    slider.style.setProperty('--stop',100*index/Math.max(1,size-1)+'%');
    const label=(index+1)+' of '+size+' · '+title;
    slider.setAttribute('aria-valuetext',label);
    $('#reel-announcement').textContent=label;
  }
  function release(){
    drag=null;
    cancelAnimationFrame(frame);frame=0;
    grid.classList.remove('drag');
    grid.style.removeProperty('--pull');
    grid.style.removeProperty('--yaw');
  }
  function update(){
    release();
    for(const item of entries)if(!reel||item.hidden){
      item.inert=false;
      item.classList.remove('wrap-card');
      delete item.dataset.pos;
    }
    items=entries.filter(item=>!item.hidden);
    nav.hidden=!reel||items.length<2;
    grid.classList.toggle('one-hit',reel&&items.length===1);
    grid.hidden=items.length===0;
    if(!reel||!items.length)return;
    for(const item of items)for(const animation of item.getAnimations?.()||[]){
      if(!animation.transitionProperty)animation.cancel();
    }
    slider.max=items.length;
    paint(Math.max(0,items.indexOf(current)),false);
  }
  switcher.hidden=false;
  for(const view of views)view.addEventListener('click',()=>{
    const mode=view.dataset.layout;
    if(reel===(mode==='reel'))return;
    reel=mode==='reel';
    if(!reel&&location.hash==='#reel')history.replaceState(history.state,'','#projects');
    archive.dataset.layout=mode;
    views.forEach(b=>b.setAttribute('aria-pressed',String(b===view)));
    update();
    if(!motionOff()&&grid.animate)grid.animate([{opacity:.65,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:275,easing:'ease-out'});
  });
  function openReelLink(){
    if(location.hash==='#reel'&&!reel)views[1].click();
  }
  addEventListener('hashchange',openReelLink);
  openReelLink();
  // A new search can change every card without changing the result count.
  const results=new MutationObserver(update);
  for(const entry of entries)results.observe(entry,{attributeFilter:['hidden']});
  // Let the mobile chapter controls yield to the scrubber and next button.
  if('IntersectionObserver' in window){
    const chapters=$('#chapters');
    observeLatest(entry=>{
      chapters.classList.toggle('reel-in-view',entry.isIntersecting);
    }).observe(nav);
  }
  back.addEventListener('click',()=>paint(index-1));
  next.addEventListener('click',()=>paint(index+1));
  slider.addEventListener('input',()=>paint(Number(slider.value)-1));
  grid.addEventListener('keydown',e=>{
    if(!reel||items.length<2||e.altKey||e.metaKey||e.ctrlKey)return;
    const targets={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:items.length-1};
    if(!Object.hasOwn(targets,e.key))return;
    e.preventDefault();
    paint(targets[e.key]);$('summary',current).focus({preventScroll:true});
  });
  grid.addEventListener('pointerdown',e=>{
    if(!reel||items.length<2||!e.isPrimary||e.button!==0||e.ctrlKey||e.metaKey||e.altKey)return;
    blockTap=false;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,start:e.timeStamp,width:current.clientWidth,moving:false};
  });
  grid.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(e.pointerType==='mouse'&&!(e.buttons&1)){release();return}
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moving){
      if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
      if(Math.abs(dx)<=Math.abs(dy)){release();return}
      drag.moving=true;
      grid.setPointerCapture(e.pointerId);
      grid.classList.add('drag');
    }
    drag.dx=dx;
    if(!frame&&!motionOff())frame=requestAnimationFrame(()=>{
      frame=0;if(!drag)return;
      const d=Math.tanh(drag.dx/drag.width*1.9);
      grid.style.setProperty('--pull',d*drag.width*.32+'px');
      grid.style.setProperty('--yaw',d*7+'deg');
    });
  });
  grid.addEventListener('pointerup',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(drag.moving){
      const dx=e.clientX-drag.x,speed=Math.abs(dx)/Math.max(1,e.timeStamp-drag.start);
      blockTap=true;
      clearTimeout(blockTimer);blockTimer=setTimeout(()=>blockTap=false,380);
      if(Math.abs(dx)>Math.min(58,drag.width*.16)||(speed>.45&&Math.abs(dx)>20))paint(index-Math.sign(dx));
    }
    release();
  });
  for(const type of ['pointercancel','lostpointercapture'])grid.addEventListener(type,release);
  window.addEventListener('blur',()=>{if(drag)release()});
  grid.addEventListener('click',e=>{
    if(!reel||items.length<2)return;
    if(blockTap&&e.detail){e.preventDefault();e.stopPropagation();return}
    if(e.target===grid&&e.detail){
      const box=current.getBoundingClientRect();
      if(e.clientX<box.left)paint(index-1);
      if(e.clientX>box.right)paint(index+1);
    }
  },true);
  // Keep the last project read in the center, including after dialog paging.
  new MutationObserver(()=>{
    if(!reel||history.state?.fromSearch||!current?.contains(projectTrigger))return;
    const active=items.indexOf(projectSet[projectIndex]);
    if(active<0||active===index)return;
    paint(active,false);
    projectTrigger=$('summary',current);
    if(returnView)returnView.trigger=projectTrigger;
  }).observe($('#project-name'),{childList:true});
})();
// Move through the research notes without losing focus or scrolling the page.
;(()=>{
  const list=$('.agent-picks');
  list.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    const i=agentButtons.indexOf(event.target);
    if(i<0)return;
    const k={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:agentButtons.length-1}[event.key];
    if(k===undefined)return;
    event.preventDefault();
    const target=agentButtons[(k+agentButtons.length)%agentButtons.length];
    selectAgent(target);
    target.focus({preventScroll:true});
  });
})();
// The same four notes drive the studio preview and the full-size viewer.
// Keep the model and its topic controls together on short phone screens.
;(()=>{
  const field=$('#field'), model=$('.miniature',field), notes=$('.notes',field);
  const rows=$$('details',notes), labels=$$('.field-flow span',model);
  const compact=matchMedia('(max-width:760px)');
  const controls=document.createElement('div');
  controls.className='field-choices';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Work topics');
  model.before(controls);
  const buttons=rows.map((row,i)=>{
    const summary=$('summary',row);
    const heading=document.createElement('h4');
    heading.className='field-heading';
    heading.append(...Array.from(summary.childNodes,node=>node.cloneNode(true)));
    summary.after(heading);
    row.id='field-topic-'+i;
    const btn=document.createElement('button');
    btn.type='button';
    btn.setAttribute('aria-label',summary.textContent.trim());
    btn.setAttribute('aria-controls',row.id);
    btn.append($('.icon',summary).cloneNode(true),row.dataset.short);
    btn.addEventListener('click',()=>select(i));
    controls.append(btn);
    return btn;
  });
  let current=0;
  function reflect(i){
    current=i;
    const path=rows[i].dataset.path.split('|');
    labels.forEach((label,k)=>{label.textContent=path[k]});
    buttons.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(k===i)));
  }
  function select(i){
    rows.forEach((row,k)=>{row.open=i===k});
    reflect(i);
  }
  rows.forEach((row,i)=>row.addEventListener('toggle',()=>{
    if(row.open)reflect(i);
  }));
  // sky.js moves the same preview between columns at this breakpoint.
  function place(){
    if(compact.matches){
      model.before(controls);
      if(!rows[current].open)select(current);
    }
  }
  controls.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.altKey||event.metaKey)return;
    const index=buttons.indexOf(event.target);
    const target={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:rows.length-1}[event.key];
    if(target===undefined)return;
    event.preventDefault();
    select((target+rows.length)%rows.length);
    buttons[current].focus({preventScroll:true});
  });
  swipeAcross(model,delta=>select((current+delta+rows.length)%rows.length),()=>compact.matches);
  reflect(Math.max(0,rows.findIndex(row=>row.open)));
  compact.addEventListener('change',place);
  place();
  field.classList.add('field-ready');
  if('IntersectionObserver' in window){
    observeLatest(entry=>model.classList.toggle('in-view',entry.isIntersecting)).observe(model);
  }
})();
// A single reflection while the medals turn into view. No idle canvas or scroll listener.
;(() => {
  if (!('IntersectionObserver' in window) || navigator.connection?.saveData) return;
  const reflection=new IntersectionObserver(items=>{
    for(const {target,isIntersecting} of items){
      if(!isIntersecting)continue;
      reflection.unobserve(target);
      if(motionOff())continue;
      target.classList.add('is-minted');
      const finish=()=>target.classList.remove('is-minted');
      target.addEventListener('animationend',finish,{once:true});
      target.addEventListener('animationcancel',finish,{once:true});
    }
  },{threshold:.3});
  for(const seal of document.querySelectorAll('#awards .ed-seal'))reflection.observe(seal);
})();

const openDetail=startStudio();

// Drag the mobile sheet by its header. The close button and Escape still own
// keyboard dismissal, and closeProject owns history and focus restoration.
;(()=>{
  if(!window.PointerEvent || !CSS.supports('selector(:has(*))'))return;
  const mobile=matchMedia('(max-width:760px)');
  const head=$('.dialog-top',dialog), grip=document.createElement('span');
  grip.className='sheet-grip';
  grip.setAttribute('aria-hidden','true');
  head.prepend(grip);
  const enabled=()=>mobile.matches && dialog.open && !$('.copy-panel',head) && !(window.visualViewport?.scale>1);
  let pull, settle, gripWidth, gripHeight;
  const viewportChanged=()=>innerWidth!==gripWidth || innerHeight!==gripHeight;
  function clearPull(){
    const old=pull;
    pull=null;
    if(!old)return;
    if(grip.hasPointerCapture(old.id))grip.releasePointerCapture(old.id);
    dialog.classList.remove('pulling');
    dialog.style.removeProperty('transform');
  }
  function reset(){
    clearPull();
    settle?.cancel();
    settle=null;
  }
  // Never let a delayed dismissal close a different project or a copy panel.
  const changed=new MutationObserver(reset);
  changed.observe(head,{childList:true});
  changed.observe(info,{childList:true});
  changed.observe(dialog,{attributes:true,attributeFilter:['open']});
  dialog.addEventListener('keydown',reset,true);
  dialog.addEventListener('pointerdown',reset,true);
  for(const name of ['blur','mart-toggle','pagehide'])window.addEventListener(name,reset);
  // Rotation may queue a resize event that arrives after the next drag began.
  // Only cancel a gesture if its actual viewport changed.
  window.addEventListener('resize',()=>{
    if((pull || settle) && viewportChanged())reset();
  });
  document.addEventListener('visibilitychange',reset);
  gentle.addEventListener?.('change',reset);
  grip.addEventListener('pointerdown',e=>{
    if(!enabled() || e.button!==0 || !e.isPrimary)return;
    e.preventDefault();
    gripWidth=innerWidth;
    gripHeight=innerHeight;
    pull={id:e.pointerId,x:e.clientX,y:e.clientY,height:dialog.offsetHeight,dy:0};
    if(e.isTrusted)grip.setPointerCapture(e.pointerId);
  });
  grip.addEventListener('pointermove',e=>{
    if(pull?.id!==e.pointerId)return;
    const dy=e.clientY-pull.y, dx=Math.abs(e.clientX-pull.x);
    if(!pull.dy){
      if(Math.max(dx,Math.abs(dy))<6)return;
      if(dy<=dx)return reset();
      dialog.classList.add('pulling');
    }
    pull.dy=Math.max(0,dy);
    if(!motionOff())dialog.style.transform='translate3d(0,'+pull.dy+'px,0)';
  });
  for(const name of ['pointercancel','lostpointercapture']){
    grip.addEventListener(name,e=>{if(pull?.id===e.pointerId)reset()});
  }
  grip.addEventListener('pointerup',e=>{
    if(pull?.id!==e.pointerId)return;
    const {dy,height,y}=pull;
    clearPull();
    if(!dy || !enabled() || viewportChanged())return;
    const dismiss=e.clientY-y>=Math.max(56,Math.min(112,height*.16));
    if(motionOff() || !dialog.animate){
      if(dismiss)closeProject();
      return;
    }
    const slide=dialog.animate([
      {transform:'translateY('+dy+'px)'},
      {transform:'translateY('+(dismiss?height:0)+'px)'}
    ],{duration:dismiss?165:195,easing:dismiss?'ease-in':'cubic-bezier(.2,.75,.25,1)',fill:'forwards'});
    settle=slide;
    slide.onfinish=()=>{
      if(settle!==slide)return;
      reset();
      if(dismiss && enabled() && !viewportChanged())closeProject();
    };
  });
})();

// Share one history entry with search or the illustration viewer. No robot
// code, dimensions or listeners are needed on an ordinary portfolio visit.
(()=>{
  const launch=$('.hero .rig-entry');
  let start,loading;
  new MutationObserver(async()=>{
    if(!robotLab.open){start?.close();return}
    robotLab.scrollTop=0;
    if(loading)return;
    try{
      if(!start){
        loading=true;
        const {mount}=await import('./robot.js?v=0b4e88f51');
        if(!robotLab.open)return;
        start=mount(robotLab,motionOff);
      }
      start.open();
    }catch{
      const message=document.createElement('p');
      message.setAttribute('role','status');
      message.textContent='The simulation couldn’t load. Close the lab and try again, or explore the arm illustration on the home page.';
      $('#rig-body').replaceChildren(message);
    }finally{loading=false}
  }).observe(robotLab,{attributeFilter:['open']});
  function enter(hash='#robot-lab'){
    openSheet(robotLab,launch);
    history.replaceState(history.state,'',hash);
  }
  launch.addEventListener('click',e=>{
    if(!plainActivation(e))return;
    e.preventDefault();
    enter();
  });
  function fromLink(){
    const hash=location.hash;
    if((hash!=='#robot-lab'&&!hash.startsWith('#robot-lab?path='))||$('dialog[open]'))return;
    if(history.state?.sheet===robotLab.id){
      lastSheetTrigger=launch;
      robotLab.showModal();
    }else{
      history.replaceState(null,'',location.pathname+location.search);
      enter(hash);
    }
  }
  addEventListener('hashchange',fromLink);
  fromLink();
})();

// Research examples are local, with no model calls or market feed.
;(() => {
  const context = document.querySelector('#sarc-context');
  const options = context.querySelectorAll('button');
  const line = context.querySelector('[role=status]');
  const original = line.textContent;
  options.forEach((button, i) => button.addEventListener('click', () => {
    context.classList.toggle('late', i === 1);
    options.forEach(b => b.setAttribute('aria-pressed', b === button));
    line.textContent = i ? 'The train is 47 minutes late. The same words now sound like a complaint.' : original;
  }));
  for (const details of document.querySelectorAll('#research [data-paper]')) {
    let loading = false;
    async function expand() {
      if (!details.open || loading) return;
      loading = true;
      const stage = details.querySelector('.paper-stage');
      stage.setAttribute('aria-busy','true');
      stage.textContent = 'Loading chart…';
      try {
        const charts = await import('./academic.js?v=672fe97dc');
        charts.mount(details);
        details.removeEventListener('toggle', expand);
      } catch {
        stage.textContent = 'Chart unavailable. See the data link below or reopen to retry.';
        loading = false;
      } finally {
        stage.removeAttribute('aria-busy');
      }
    }
    details.addEventListener('toggle', expand);
    if (details.open) expand();
  }
})();

// Lab URLs share the same history and focus rules as the document galleries.
;(()=>{
  const slot=$('#lab-stage');
  for(const modal of [robotLab,experiment]){
    $('.lab-share',modal).addEventListener('click',e=>{
      const url=new URL(location.hash,$('link[rel=canonical]').href);
      copyText(url.href,location.hash.startsWith('#robot-lab?path=')?'Path link copied':'Lab link copied',e.currentTarget);
    });
    modal.addEventListener('close',()=>{
      if(copyRequest?.area===modal)clearCopy();
    });
  }
  const getLab=()=>location.hash.slice(5);
  const valid=()=>location.hash.startsWith('#lab-')&&Object.hasOwn(labIndex,getLab())&&!['robot','reconciliation'].includes(getLab());
  function launch(key,origin){
    if(!Object.hasOwn(labIndex,key))return;
    if(key==='reconciliation'){
      visitProject(byID.get('p-reconciliation'),origin);
      return;
    }
    openSheet(key==='robot'?robotLab:experiment,origin);
    history.replaceState(history.state,'',key==='robot'?'#robot-lab':'#lab-'+key);
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-lab]');
    if(!button||e.defaultPrevented||!plainActivation(e))return;
    e.preventDefault();
    launch(button.dataset.lab,button);
  });
  let dispose,generation=0;
  async function activate(){
    const token=++generation;
    dispose?.();
    dispose=null;
    slot.replaceChildren();
    if(!experiment.open||!valid())return;
    const key=getLab();
    $('#lab-heading').textContent=labIndex[key][0];
    experiment.scrollTop=0;
    slot.innerHTML='<p role="status">Opening simulation…</p>';
    try{
      const module=await (key==='control'?import('./control.js?v=a3e440e23'):
        key==='agents'||key==='rag'?import('./intelligence.js?v=13ed4e4ea'):import('./signals.js?v=d5037651f'));
      if(token!==generation||!experiment.open)return;
      slot.replaceChildren();
      dispose=module.mount(slot,key,motionOff);
    }catch(err){
      if(token!==generation||!experiment.open)return;
      console.error('Lab failed to open',err);
      slot.innerHTML='<p role="alert">This lab couldn’t load. Check your connection. <button>Try again</button></p>';
      $('button',slot).onclick=activate;
    }
  }
  new MutationObserver(activate).observe(experiment,{attributeFilter:['open']});
  function route(){
    if(!valid()||$('dialog[open]'))return;
    const key=getLab();
    // A shared link has no visible opener. Place the matching lab behind
    // the dialog so a visitor can close it and immediately try another.
    const origin=$('#labs-list [data-lab="'+key+'"]');
    if(history.state?.sheet===experiment.id){
      lastSheetTrigger=$('#mode-labs');
      experiment.showModal();
    }else{
      $('#mode-labs').click();
      origin.scrollIntoView({block:'center',behavior:'instant'});
      launch(key,origin);
    }
  }
  addEventListener('hashchange',route);
  // The studio creates the controls synchronously in the next block.
  queueMicrotask(route);
})();

// The skills map always works from the keyboard. Load its renderer only near the viewport.
;(()=>{
  const area=$('#studio'), tabs=$$('.work-tabs button'), canvas=$('#work-art'), engineer=$('#mode-engineer');
  const layers=[
    ['Finance','compare','Payment review','Which transfer belongs to this order?','When I worked through bank files with branch staff, the tricky cases were often just a few minutes apart. Try moving the cutoff past midnight.','Matching rules · Exception handling','reconciliation','reconciliation'],
    ['Apps','window','Ticket workspace','Ask once, then keep the thread.','I connected Mochi to our ticket API so colleagues could check a request in chat. The ticket stays the source of truth.','Web apps · APIs · Chat','request-tracking','ticket'],
    ['AI','agents','Inference','When should a model stay quiet?','An engineer looking up an I/O point needs a passage they can check. Try taking the relevant page out of the search index.','OCR · Retrieval · LLMs','fahmai','rag'],
    ['Data','stream','Event processing','Which minute gets the count?','A message can arrive after the time window it belongs to. Switch clocks in the example and watch the same events land in different buckets.','Kafka · ksqlDB · Pinot','streaming','pipeline'],
    ['IoT','gauge','Telemetry','A flat line can mean two things.','The tank level might be steady, or the last reading might be stale. Pause the link and change the sensor value to see the difference.','MQTT · Node-RED · Grafana','flare','iot'],
    ['Industrial','plc','Feedback control','How fast should a controller react?','At KMITL I used a camera to track a ball on a beam. Try changing the PID gains and see how quickly the ball settles.','Control loops · PLC · SCADA','dosing','control'],
    ['Infra','layers','Service stack','What crosses the service boundary?','At the brewery I ran a suggestion workflow on Ubuntu Server. The model suggested a category and the workflow routed each submission.','Linux · Docker · n8n','suggestions','agents']
  ];
  const $btn=(key,label)=>'<button type="button" data-lab="'+key+'" aria-haspopup="dialog" '+(key==='reconciliation'?'data-open-demo':'')+'>'+label+'</button>';
  const arrow='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#linkarrow"/></svg>';
  const project=(id,text)=>'<a data-case-link href="#p-'+id+'" aria-haspopup="dialog">'+text+arrow+'</a>';
  const labs=$('#labs-list');
  labs.innerHTML=Object.entries(labIndex).map(([key,[title,,line]])=>
    $btn(key,'<svg class="lab-plate" viewBox="0 0 100 78" aria-hidden="true"></svg><span><strong>'+title+'</strong>'+line+'</span>'+arrow)).join('');

  // Build the eight miniature instruments just once, on the first Labs visit.
  function drawPlates(){
    if($('.lab-plate path',labs))return;
    const art={
      robot:`
        <path d="M9 65H91M11 60H43M11 55H43" opacity=".52"/>
        <path class="brass" d="M17 55l2-6h14l2 6Z"/>
        <path class="metal" d="M54 64v-6l10-4h14l9 4v6Z"/>
        <path class="metal" d="M64 54l8-18-17-13 8-12 23 20-7 24Z"/>
        <path d="M62 16L81 34 75 48" stroke="#234780" stroke-width="3"/>
        <circle class="core" cx="79" cy="35" r="7"/>
        <g class="servo" style="transform-origin:57px 17px;--shift:rotate(-7deg)">
         <path class="metal" d="M22 27V17l34-6v12L28 28Z"/>
         <path d="M31 22l15-3M25 25v9" class="etch" stroke-width="3"/>
         <path d="M17 42v-5l7-5h3l7 5v5" stroke="#dcefff" stroke-width="3"/>
         <circle class="core" cx="25" cy="24" r="5"/>
        </g>
        <circle class="core" cx="57" cy="17" r="9"/><circle cx="57" cy="17" r="4" class="metal"/>
        <circle cx="79" cy="35" r="2" class="brass"/>`,
      reconciliation:`
        <path class="metal" d="M19 65V12h36l9 9v44l-6-4-5 4-6-4-5 4-6-4-5 4-6-4Z"/>
        <path d="M52 12v11h12M27 24h11m-11 8h22M27 40h15m-15 8h12" class="etch" stroke-width="3"/>
        <circle class="brass" cx="66" cy="45" r="21"/><circle class="core" cx="66" cy="45" r="17"/>
        <path d="M66 31v3m0 22v3M52 45h2m24 0h2"/>
        <path class="servo" style="transform-origin:66px 45px;--shift:rotate(70deg)" d="M66 36v9l7 4" stroke="#ffd083" stroke-width="3"/>`,
      agents:`
        <path d="M50 17v23l26 13M50 40L23 53M20 51l30-34 29 34Z" stroke-dasharray="3 4"/>
        <g class="metal">
         <rect x="40" y="11" width="20" height="14" rx="3"/>
         <rect x="11" y="47" width="20" height="14" rx="3"/>
         <rect x="69" y="47" width="20" height="14" rx="3"/>
        </g>
        <path d="M47 16v4m6-4v4M18 52v4m6-4v4M76 52v4m6-4v4" class="etch" stroke-width="3"/>
        <path class="core" d="M36 40l14-8 14 8v8l-14 9-14-9Z"/>
        <path class="brass servo" style="--shift:translateY(-4px)" d="M36 40l14-8 14 8-14 8Z"/>
        <path d="M50 48v9"/>`,
      rag:`
        <path class="core" d="M15 27h37v39H15ZM22 20h37v39H22Z"/>
        <rect class="metal" x="29" y="12" width="37" height="41" rx="3"/>
        <path d="M36 21h19M36 29h23M36 37h10" class="etch" stroke-width="3"/>
        <g class="servo" style="--shift:translate(-8px,-5px)">
         <path d="M72 53l10 10" stroke="#ffd181" stroke-width="7"/>
         <circle cx="62" cy="43" r="15" fill="#142850" stroke="#ffdb93" stroke-width="4"/>
         <path d="M55 40h14m-14 6h9" stroke-width="3" stroke="#9ee8ff"/>
        </g>`,
      vision:`
        <path d="M12 28V15h13m50 0h13v13M12 50v13h13m50 0h13V50" stroke-width="2.8"/>
        <path d="M17 55l33-14 33 14-33 12Z" fill="#6f9bff" opacity=".32"/>
        <path d="M52 19h19v34H52Z" stroke="#ffd187" stroke-dasharray="4 3"/>
        <circle cx="61" cy="27" r="3.3" fill="#b6e7ff"/>
        <path d="M56 38v-5h10v5m-5-6v9m-4 6 4-7 4 7" stroke="#cdeaff" stroke-width="3"/>
        <g class="servo" style="--shift:translateX(34px)">
         <path d="M23 19h11v40H23Z" fill="currentColor" stroke="none" opacity=".26"/>
         <path d="M34 19v40" stroke-width="2.6"/>
        </g>`,
      iot:`
        <path class="core" d="M25 63a32 32 0 1 1 50 0Z"/>
        <path d="M28 53a25 25 0 1 1 44 0" stroke="#3869b8" stroke-width="6"/>
        <path d="M28 53a25 25 0 0 1 36-33" stroke-width="6"/>
        <path d="M65 21a25 25 0 0 1 9 15" stroke="#ffbf68" stroke-width="6"/>
        <path d="M32 48a19 19 0 1 1 36 0" stroke-dasharray="1 5"/>
        <path class="brass servo" style="transform-origin:50px 41px;--shift:rotate(-69deg)" d="M46 39l20-11-14 17Z"/>
        <circle class="core" cx="50" cy="41" r="4"/><path d="M43 55h14"/>`,
      control:`
        <path d="M15 23h70" stroke-dasharray="3 5" opacity=".7"/>
        <path d="M13 30Q23 3 32 23t13 0q5-9 12 0t10 0h19" stroke-width="2.5"/>
        <path class="metal" d="M42 65l8-12 8 12Z"/>
        <g class="servo" style="transform-origin:50px 53px;--shift:rotate(9deg)">
         <path class="metal" d="M16 56l68-11v5L16 61Z"/>
         <circle class="brass" cx="33" cy="46" r="7"/>
        </g>`,
      pipeline:`
        <path class="core" d="M58 21v36c0 11 28 11 28 0V21Z"/>
        <path d="M58 33c0 11 28 11 28 0M58 45c0 11 28 11 28 0"/>
        <ellipse class="metal" cx="72" cy="21" rx="14" ry="7"/>
        <path d="M14 22h16l14 17h14M14 56h16l14-17H14"/>
        <g class="brass servo" style="--shift:translateX(10px)">
         <circle cx="17" cy="22" r="4"/><circle cx="27" cy="39" r="4"/><circle cx="17" cy="56" r="4"/>
        </g>`
    };
    for(const plate of $$('.lab-plate',labs))plate.innerHTML=art[plate.parentElement.dataset.lab];
  }
  const list=$('#layer-list');
  list.innerHTML=layers.map(([title,icon],i)=>'<button type="button" data-layer="'+i+'">'+wfDraw(icon)+title+'</button>').join('');
  const buttons=$$('button',list),box=$('#work-notes');
  let active=0,drawing,loading=false;
  const animateIn=el=>{
    if(!motionOff()&&el.offsetWidth)el.animate?.([{opacity:.52,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.16,.71,.28,1)'});
  };
  function select(i,motion=true){
    active=i;
    const [,,name,title,body,tools,link,lab]=layers[i];
    $('#plane-title').textContent=name;
    $('#drawing-id').textContent='0'+(i+1);
    buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
    box.innerHTML='<h3>'+title+'</h3><p>'+body+'</p><small>'+tools+'</small><div>'+
      (lab==='ticket'?'<button data-ticket aria-haspopup="dialog">'+wfDraw('chat')+'Ask Mochi</button>':
      $btn(lab,wfDraw('fork')+(lab==='reconciliation'?'Try the cutoff':'Open '+labIndex[lab][0])))+project(link,'Case study')+'</div>';
    if(motion)animateIn(box);
    drawing?.show(i);
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  select(0,false);
  const draft=$('#draft'), split=$('#unstack');
  async function loadModel(){
    if(loading||drawing)return;
    loading=true;
    try{
      const {mount}=await import('./cutaway.js?v=6a7ab87a9');
      drawing=mount(canvas,motionOff,active);
    }catch(err){
      console.warn('Preview unavailable',err);
      draft.hidden=true;
      $('#work-map').classList.add('without-model');
    }finally{loading=false}
  }
  if('IntersectionObserver' in window){
    const observe=new IntersectionObserver(items=>{
      if(items.some(item=>item.isIntersecting)){observe.disconnect();loadModel()}
    },{rootMargin:'300px 0px'});
    observe.observe(draft);
  }else loadModel();
  split.onclick=()=>{if(drawing)split.setAttribute('aria-pressed',drawing.separate())};
  $('#turn').onclick=()=>drawing?.turn();
  function view(button){
    if(button.id==='mode-labs')drawPlates();
    for(const b of tabs){
      const on=b===button;
      b.setAttribute('aria-pressed',on);
      const pane=document.getElementById(b.getAttribute('aria-controls'));
      pane.hidden=!on;
      if(on)animateIn(pane);
    }
  }
  tabs.forEach(b=>b.onclick=()=>view(b));
  const paths=$$('#path-list button');
  const layerKeys=layers.map(([name])=>'#studio-'+name.toLowerCase());
  function studioFragment(tab){
    if(tab.id==='mode-labs')return '#labs';
    if(tab.id==='mode-map')return active===0?'#studio':layerKeys[active];
    const path=paths.find(b=>b.getAttribute('aria-pressed')==='true');
    return !path||path===paths[0]?'#paths':'#paths-'+path.dataset.route;
  }
  // Finder launches use the same buttons. Record the selection, without one
  // extra Back step for every change of a tab, system or guided path.
  area.addEventListener('click',e=>{
    if(!e.target.closest('.work-tabs button,[data-route],[data-layer]')||$('dialog[open]'))return;
    const hash=studioFragment(tabs.find(b=>b.getAttribute('aria-pressed')==='true'));
    if(location.hash!==hash)history.replaceState(null,'',hash);
  });
  let guide;
  async function route(button){
    if($('#work-paths').hidden)view($('#mode-paths'));
    paths.forEach(b=>b.setAttribute('aria-pressed',b===button));
    const target=$('#work-steps');
    try{
      if(!guide){
        target.textContent='Opening path…';
        guide=await import('./guide.js?v=fcefb507e');
      }
      if(button.getAttribute('aria-pressed')!=='true')return;
      guide.present(target,button.dataset.route,{$btn,project,arrow});
      animateIn(target);
    }catch{
      target.textContent='The path couldn’t load. Select it again to retry.';
    }
  }
  paths.forEach(b=>b.onclick=()=>route(b));
  $('#mode-paths').onclick=()=>route(paths.find(b=>b.getAttribute('aria-pressed')==='true')||paths[0]);
  area.addEventListener('click',e=>{
    const ticket=e.target.closest('[data-ticket]');
    if(ticket){
      ticket.setAttribute('data-open-demo','');
      visitProject(byID.get('p-request-tracking'),ticket);
      return;
    }
    const link=e.target.closest('[data-case-link]');
    if(!link||!plainActivation(e))return;
    e.preventDefault();
    visitProject(byID.get(link.hash.slice(1)),link);
  });
  function blueprint(on){
    root.classList.toggle('drafting',on);
    engineer.setAttribute('aria-pressed',on);
    drawing?.refresh();
  }
  try{blueprint(localStorage.getItem('mart-drafting')==='1')}catch{}
  engineer.onclick=()=>{
    blueprint(!root.classList.contains('drafting'));
    try{localStorage.setItem('mart-drafting',root.classList.contains('drafting')?'1':'0')}catch{}
  };
  let hits=[];
  document.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(!e.target.closest('.brand')){
      if(!hits.length||!e.target.closest('#splash'))return;
      const b=$('.brand').getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)return;
    }
    const now=performance.now();
    hits=hits.filter(x=>now-x<1900);
    hits.push(now);
    if(hits.length===3){
      hits=[];
      e.preventDefault();
      e.stopPropagation();
      engineer.click();
      const notice=$('body > .notice');
      const status=root.classList.contains('drafting')?'Engineer mode on':'Engineer mode off';
      notice.textContent=status;
      setTimeout(()=>{if(notice.textContent===status)notice.textContent=''},2100);
    }
  },true);
  function restore(){
    const id=location.hash;
    const path=id==='#paths'?paths[0]:paths.find(b=>'#paths-'+b.dataset.route===id);
    const index=id==='#studio'?0:layerKeys.indexOf(id);
    // Keep the original button in the DOM when a dialog is dismissed.
    // Re-rendering the same path or layer would drop focus on Back.
    if(path){
      if(!$('#work-paths').hidden&&path.getAttribute('aria-pressed')==='true')return;
      route(path);
    }else if(id==='#labs'){
      if(!$('#work-labs').hidden)return;
      view($('#mode-labs'));
    }else if(index>=0){
      if(!$('#work-map').hidden&&index===active)return;
      if($('#work-map').hidden)view($('#mode-map'));
      if(index!==active)select(index,false);
    }else return;
    bringIntoView(area);
  }
  addEventListener('hashchange',restore);
  restore();
})();

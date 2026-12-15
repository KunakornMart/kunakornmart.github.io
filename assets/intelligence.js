// Small, deterministic teaching examples. The inputs, manuals and people are fictional.
// Only trusted constants go into markup. Search text stays in memory in this dialog.
const order = {reference:'R14',satang:125000};
const credit = {id:'B81',...order};
const cases = [
  {name:'Two imports',rows:[credit, {...credit}], slip:'B81'},
  {name:'Two credits',rows:[credit, {...credit,id:'B82'}], slip:'B81'},
  {name:'Wrong slip',rows:[credit], slip:'B18'}
];
const money = n => 'THB ' + Math.floor(n/100).toLocaleString('en-US') + '.' + String(n%100).padStart(2,'0');

export function investigate(index){
  const {rows,slip}=cases[index];
  const ids=[...new Set(rows.filter(r=>r.reference===order.reference && r.satang===order.satang).map(r=>r.id))];
  // Each bank ID represents one transfer in this exercise, even across imports.
  const single=ids.length===1, linked=single && ids[0]===slip;
  const count=single?'One transfer':'Two transfers';
  const result=linked?'One candidate':single?'Slip mismatch':'Two candidates';
  return {ids,linked,steps:[
    ['Planner', 'Can I link the transfer?',
      'Order '+order.reference+' · '+money(order.satang)+' · '+rows.length+' imported '+(rows.length===1?'row':'rows'),
      'Read the bank rows and the slip independently.',
      'A second row might be another copy of the first transfer. I’d check the bank’s transaction IDs before counting payments.'],
    ['Data agent',count,
      rows.map(r=>[r.id,r.reference,money(r.satang)].join('  ·  ')).join('\n'),
      count+' for R14 · '+ids.join(', '),
      single && rows.length>1?'Both imports contain B81. Counting rows would double the payment.':
        single?'This credit matches the order amount and reference. The slip still needs to agree.':
        'The amounts and references match, but the transaction IDs differ. Keep both transfers in view.'],
    ['Document agent','Read the slip',
      'Receipt · Transaction '+slip+' · '+money(order.satang),
      'Bank ID on the slip · '+slip,
      'The slip has a bank ID and an amount. It doesn’t say which order the payment belongs to.'],
    ['Reviewer',result,
      'Bank · '+ids.join(' and ')+'\nSlip · '+slip,
      linked?'Send B81 to the reviewer as a possible match.':single?'Flag the conflicting bank IDs.':'Flag both credits for review.',
      linked?'The slip and the bank records point to B81. Only a person can confirm the link.':
        single?'B18 and B81 look similar. Substituting one for the other would hide a real discrepancy.':
        'The slip supports B81. It doesn’t explain why B82 also points to the same order.'],
    ['Human review','What would you do?',
      'Order R14 · '+money(order.satang)+'\nBank · '+ids.join(' and ')+'   /   Slip · '+slip,
      linked?'B81 is the only distinct bank ID and it matches the slip. Keep the two original rows for the audit trail.':
        single?'The receipt says B18 while the bank shows B81. Ask for the original slip before linking anything.':
        'Both B81 and B82 match R14. Check the second credit before assigning either one.',
      'The example ends here. No money moves.']
  ]};
}

const pages=[
  {id:'03',name:'Historian',summary:'P-07 logs a reading every 15 seconds.',seconds:15,words:['p07','pressure','log','interval'],
   text:'The logger stores one pressure reading from P-07 every 15 seconds.'},
  {id:'08',name:'Dashboard',summary:'P-07 refreshes on screen every 60 seconds.',seconds:60,words:['p07','pressure','display','interval'],
   text:'The dashboard refreshes the P-07 pressure display every 60 seconds.'},
  {id:'12',name:'Service register',summary:'The last recorded check was on 12 May.',words:['p07','pressure','calibration'],
   text:'The last calibration check for pressure sensor P-07 was on 12 May.'},
  {id:'17',name:'Temperature',summary:'T-09 logs a reading every 10 seconds.',seconds:10,words:['t09','temperature','log','interval'],
   text:'The logger stores one temperature reading from T-09 every 10 seconds.'}
];
const examples=[
  ['Logging','P-07 log interval?'],
  ['Display','P-07 refresh rate?'],
  ['Missing fact','P-07 price?']
];
// This is a tiny inspectable keyword retriever. No embedding API or language model.
const synonyms=new Map();
for(const line of [
  'p07 p7','t09 t9','log logger logging logged logs record records recording recorded historian stores store saved save',
  'interval often seconds second frequent frequently frequency rate', 'display dashboard refresh refreshes screen update updates',
  'calibration service check calibrated calibrate','temperature temp','cost price'
]){
  const words=line.split(' ');
  for(const w of words)synonyms.set(w,words[0]);
}
const ignored=new Set('what when is was are were a an the how do does did it much for of from has have its last sensor reading readings one on'.split(' '));

export function retrieve(query,omit=false){
  const normalized=query.toLowerCase().replace(/\b([pt])[- ‑–](\d+)\b/g,'$1$2');
  const words=normalized.match(/[\p{L}\p{N}]+/gu)||[];
  const terms=[...new Set(words.filter(w=>!ignored.has(w)).map(w=>synonyms.get(w)||w))];
  const ranked=pages.filter(p=>!(omit&&p.id==='03')).map(p=>{
    const hits=terms.filter(t=>p.words.includes(t)).length;
    return {...p,hits};
  }).sort((a,b)=>b.hits-a.hits);
  const first=ranked[0];
  const complete=terms.length>0&&first.hits===terms.length;
  // A tag number alone is not a question. A unique, fully covered topic is required.
  const answer=complete&&terms.some(t=>t!=='p07'&&t!=='t09')&&first.hits>ranked[1].hits?first:null;
  return {terms,ranked,answer,complete};
}

const glyphs=[
  'M4 3h6v5H4zM15 3h5v5h-5zM9 16h6v5H9zM7 8v4h11V8M12 12v4',
  'M3 5h18v14H3zM3 10h18M3 14.5h18M9 5v14',
  'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h4',
  'M3 5h9M3 10h6M3 15h5M11 15l3 3 7-8',
  'M4 21a8 7 0 0 1 16 0M12 3a4 4 0 1 1 0 8 4 4 0 1 1 0-8',
  'M11 4a7 7 0 1 1 0 14 7 7 0 1 1 0-14M16 16l5 5',
  'M4 12h16m-7-7 7 7-7 7'
];
const icon=i=>'<svg class="il-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[i]+'"/></svg>';
const button=(label,cls='')=>'<button type="button" class="'+cls+'">'+label+'</button>';
const label=s=>'<span class="il-label">'+s+'</span>';
function selector(options,name){
  return '<div class="il-options" role="group" aria-label="'+name+'">'+options.map(s=>button(s)).join('')+'</div>';
}
function controls(el,selector,fn){
  const options=Array.from(el.querySelectorAll(selector+' button'));
  options.forEach((b,i)=>b.onclick=()=>fn(i));
  return n=>options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
}
function agents(el,quiet){
  const nodes=['Plan','Rows','Slip','Review','You'];
  const x=[12.5,37.5,37.5,62.5,87.5], y=[50,23,72,50,50];
  const paths=['M12.5 50H19Q22 50 22 44V29Q22 23 25 23H37.5',
               'M12.5 50H19Q22 50 22 56V66Q22 72 25 72H37.5',
               'M37.5 23H47Q50 23 50 29V44Q50 50 53 50H62.5',
               'M37.5 72H47Q50 72 50 66V56Q50 50 53 50H62.5','M62.5 50H87.5'];
  el.innerHTML=`
    <div class="il-side">
      ${label('Fictional payments · Rule-based simulation')}
      ${selector(cases.map(c=>c.name),'Payment example')}
      <div class="il-board" role="group" aria-label="Inspect each step">
        <svg aria-hidden="true" class="il-wires" viewBox="0 0 100 100" preserveAspectRatio="none">
        ${paths.map((d,i)=>'<g data-end="'+[1,2,3,3,4][i]+'"><path d="'+d+'"/><path d="'+d+'" pathLength="1"/></g>').join('')}
        </svg>
        ${nodes.map((s,i)=>'<button type="button" style="left:'+x[i]+'%;top:'+y[i]+'%"><span>'+icon(i)+'</span><b>'+s+'</b></button>').join('')}
      </div>
      <div class="il-console">${button('Run steps','il-run')}<span class="il-count"></span>${button('Next '+icon(6),'il-next')}</div>
    </div>
    <div class="il-side il-copy">
      <div class="il-info" aria-live="polite" aria-atomic="true"></div>
      <div class="il-vote" role="group" aria-label="Your review">
        ${button('Link B81')}${button('Hold for review')}
      </div>
      <p class="il-feedback" role="status"></p>
    </div>`;
  let scenario=0,step=0,timer=0;
  const node=s=>el.querySelector(s),info=node('.il-info'),run=node('.il-run'),next=node('.il-next');
  const action=node('.il-vote'),feedback=node('.il-feedback');
  const markCase=controls(el,'.il-options',i=>{stop();scenario=i;show(0)});
  const markNode=controls(el,'.il-board',i=>{stop();show(i)});
  const markVote=controls(el,'.il-vote',i=>{
    const {linked,steps}=investigate(scenario);
    markVote(i);
    const ok=linked===(i===0);
    feedback.classList.toggle('il-ok',ok);
    feedback.textContent=(ok?'Agreed. ':linked?'I’d link it here. ':'I’d hold it. ')+steps[4][3];
  });
  const actionName=()=>step===4?'Run again':step>0?'Resume':'Run steps';
  function stop(){
    clearTimeout(timer);
    timer=0;
    run.textContent=actionName();
  }
  function show(i){
    step=i;
    const [agent,title,input,output,reason]=investigate(scenario).steps[i];
    markCase(scenario);markNode(i);markVote(-1);
    el.querySelectorAll('.il-wires g').forEach(g=>{
      g.classList.toggle('il-hit',+g.dataset.end<=step);
      g.classList.toggle('il-hot',+g.dataset.end===step&&!quiet());
    });
    node('.il-count').textContent=(step+1)+' / 5';
    next.innerHTML=(step===4?'Restart':'Next')+icon(6);
    if(!timer)run.textContent=actionName();
    action.hidden=step!==4;
    feedback.textContent='';
    info.innerHTML=label(agent)+'<h3>'+title+'</h3><div class="il-data">'+label('Input')+'<p>'+input+'</p></div>'+
      (step===4?'<p>'+reason+'</p>':'<div class="il-out">'+label('Output')+'<p>'+output+'</p></div><p>'+reason+'</p>');
  }
  function advance(){
    if(quiet()||document.hidden||!el.isConnected||el.closest('dialog:not([open])')){stop();return}
    show(step+1);
    if(step===4)stop();
    else timer=setTimeout(advance,2000);
  }
  run.onclick=()=>{
    if(timer){stop();return}
    if(quiet()){show((step+1)%5);return}
    if(step===4)show(0);
    run.textContent='Pause';
    timer=setTimeout(advance,1600);
  };
  next.onclick=()=>{stop();show((step+1)%5)};
  const visibility=()=>{if(document.hidden)stop()};
  document.addEventListener('visibilitychange',visibility);
  show(0);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{if(quiet())stop();run.hidden=quiet()};
  sync();
  reduced.addEventListener?.('change',sync);
  return ()=>{
    stop();
    document.removeEventListener('visibilitychange',visibility);
    reduced.removeEventListener?.('change',sync);
  };
}

// Show the cadence described by the selected passage on a common one-minute scale.
function timeline(seconds){
  if(!seconds)return '';
  const ticks=Array.from({length:60/seconds+1},(_,i)=>
    '<g transform="translate('+(8+i*seconds*4)+',0)"><path d="M0 22V6"/><circle cy="6" r="3.25"/></g>').join('');
  return '<div class="il-cadence" aria-hidden="true"><span>0 s</span>'+
    '<svg viewBox="0 0 256 30"><path d="M4 22H252"/>'+ticks+'</svg><span>60 s</span></div>';
}

function rag(el){
  const node=s=>el.querySelector(s);
  el.innerHTML=`
    <div class="il-side">
      ${label('Fictional manual · Local keyword search')}
      <form class="il-search" role="search"><input type="search" maxlength="90" placeholder="Search the manual" aria-label="Search fictional manual" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit" aria-label="Search manual">${icon(5)}</button></form>
      ${selector(examples.map(([s])=>s),'Example questions')}
      <label class="il-switch"><input type="checkbox">Exclude the historian page</label>
      <div class="il-rank">
        <div class="il-total">${label('Inspect a passage')}${label('Tag matches')}</div>
        <div role="group" aria-label="Ranked manual passages">
          ${pages.map(p=>button('<span>'+p.id+'</span><strong>'+p.name+'</strong><i aria-hidden="true"></i><b></b>','il-file')).join('')}
        </div>
      </div>
    </div>
    <div class="il-side il-copy">
      <div class="il-verdict" role="status" aria-atomic="true"></div>
      <div class="il-data il-quote" aria-live="polite"></div>
      <p>I’d rather leave a question open than quote a page about the wrong sensor. Here, only a single page matching all the topic tags can supply an answer.</p>
    </div>`;
  const form=node('form'),query=node('input[type=search]'),exclude=node('input[type=checkbox]');
  const verdict=node('.il-verdict'),quote=node('.il-quote'),list=node('.il-rank [role=group]');
  const rows=Array.from(list.children);
  const markQuery=controls(el,'.il-options',i=>{query.value=examples[i][1];search()});
  let current;
  function inspect(p){
    rows.forEach((row,i)=>row.setAttribute('aria-pressed',String(pages[i].id===p.id)));
    quote.innerHTML=label('Page '+p.id+' · '+p.name)+'<p>“'+p.text+'”</p>'+timeline(p.seconds)+'<div class="il-tags">'+
      p.words.map(w=>'<span class="'+(current.terms.includes(w)?'il-match':'')+'">'+w+'</span>').join('')+'</div>';
  }
  function search(){
    current=retrieve(query.value,exclude.checked);
    const {terms,ranked,answer,complete}=current;
    markQuery(examples.findIndex(([,q])=>q===query.value.trim()));
    for(const row of rows)row.hidden=true;
    for(const page of ranked){
      const row=rows[pages.findIndex(p=>p.id===page.id)];
      row.hidden=false;
      row.querySelector('b').textContent=terms.length?page.hits+'/'+terms.length:'—';
      row.querySelector('i').style.setProperty('--il-value',(terms.length?100*page.hits/terms.length:0)+'%');
      row.onclick=()=>inspect(page);
      list.append(row);
    }
    const heading=answer?answer.summary:!terms.length?'Try a question':complete?'Add a detail':'No supported answer';
    verdict.classList.toggle('il-ok',!!answer);
    verdict.innerHTML=label(answer?'Source found':'No citation')+'<h3>'+heading+'</h3><p></p>';
    const missing=terms.filter(t=>!ranked[0].words.includes(t));
    verdict.querySelector('p').textContent=answer?'Source · '+answer.name+' / p. '+answer.id:
      !terms.length?'Choose an example or search for a sensor and a topic.':
      complete?'Try a tag and a topic together, such as “P-07 logging”.':
      'The closest passage lacks '+missing.map(t=>'“'+t+'”').join(', ')+'. I’d leave the question open.';
    inspect(ranked[0]);
  }
  form.onsubmit=e=>{e.preventDefault();search()};
  exclude.onchange=search;
  query.oninput=search;
  query.value=examples[0][1];
  search();
}

const css=`
.il-host{container-type:inline-size}
.il-space{--il-pad:clamp(.82rem,3.2cqw,2rem);display:grid;grid-template-columns:1.08fr 1fr;font-size:.96rem;line-height:1.48;overflow-wrap:anywhere}
.il-side{min-width:0;padding:var(--il-pad)}
.il-space .il-side:first-child{background:linear-gradient(135deg,var(--surface),var(--bg));border-right:1px solid var(--line)}
.il-space button{display:flex;align-items:center;justify-content:center;min-height:44px;gap:.35rem;padding:.3rem .5rem;font-size:.88rem;font-weight:650;border:1px solid var(--line);border-radius:.65rem;background:var(--paper);line-height:1.22}
.il-space button:hover{border-color:var(--accent)}
.il-space :focus-visible{outline-offset:2px}
.il-space button[aria-pressed=true]{color:var(--accent);border-color:var(--signal);background:var(--blueglow)}
.il-label{display:block;color:var(--muted);font:500 .7rem/1.4 var(--mono);letter-spacing:.035em;text-transform:uppercase}
.il-options{display:grid;grid-template-columns:repeat(3,1fr);gap:.32rem;margin-top:.8rem}
.il-options button{min-width:0;font-size:.83rem;padding:.35rem .14rem;text-wrap:balance}
.il-icon{width:1.25rem;height:1.25rem;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linejoin:round;stroke-linecap:round;flex:none}
.il-board{position:relative;aspect-ratio:1.54;min-height:205px;max-height:306px;background:radial-gradient(ellipse at center,var(--blueglow),transparent 72%),radial-gradient(var(--grid) .72px,transparent .92px) center/16px 16px;margin-block:1rem;border-block:1px solid var(--line);isolation:isolate}
.il-board:before,.il-board:after{content:'+';position:absolute;color:var(--gold);font:1rem/.8 var(--mono)}
.il-board:before{top:.45rem;left:.3rem}
.il-board:after{right:.3rem;bottom:.45rem}
.il-wires{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;fill:none;stroke-width:1.8;stroke:var(--muted);stroke-linejoin:round;stroke-linecap:round}
.il-wires path{vector-effect:non-scaling-stroke;opacity:.42}
.il-wires path+path{opacity:0;stroke:var(--signal);stroke-width:2.2}
.il-wires .il-hit path+path{opacity:1}
.il-board button{position:absolute;width:24%;min-height:64px;padding:0;display:grid;justify-items:center;gap:4px;border:0;background:none;transform:translate(-50%,-23px);color:var(--sub)}
.il-board button[aria-pressed=true]{background:none;color:var(--gold)}
.il-board button span{display:grid;place-items:center;width:46px;height:46px;border:1px solid var(--grid);background:linear-gradient(135deg,var(--lift),var(--paper));border-radius:45% 45% 50% 50%;box-shadow:inset 0 1px 0 #e0eeff1f,0 4px 11px #050e2826}
.il-board button:is([aria-pressed=true],:hover) span{border-color:currentColor;outline:1px solid var(--grid);outline-offset:4px;box-shadow:0 0 23px var(--blueglow)}
.il-board button b{font:600 .81rem/1.3 var(--display);letter-spacing:-.015em}
.il-console,.il-vote{display:flex;align-items:center;gap:.5rem}
.il-count{margin-inline:auto;font:500 .82rem/1.4 var(--mono);color:var(--muted)}
.il-console button{min-width:6rem}
.il-space .il-run,.il-search button{color:#fff;background:var(--btn);border-color:transparent}
.il-space .il-run:hover,.il-search button:hover{background:var(--hover)}
.il-copy{align-self:center}
.il-copy h3{margin:.28rem 0 .85rem;font-size:clamp(1.38rem,3.2cqw,1.95rem);letter-spacing:-.04em}
.il-copy>.il-info>.il-label,.il-verdict>.il-label{color:var(--gold)}
.il-copy .il-ok,.il-ok>.il-label{color:var(--ok)}
.il-data{margin-block:.84rem;padding:.85rem .95rem;border-radius:.55rem;background:var(--surface);border:1px solid var(--line)}
.il-data p{margin-top:.35rem;white-space:pre-line;font:500 .845rem/1.6 var(--mono);color:var(--fg)}
.il-out{margin:1.05rem 0 .85rem;padding-inline-start:.76rem;border-inline-start:2px solid var(--signal)}
.il-out .il-label{color:var(--accent)}
.il-out p{margin-top:.25rem;color:var(--fg);font-weight:600}
.il-vote{margin-top:1rem}
.il-vote button{flex:1}
.il-feedback:not(:empty){margin-top:.65rem;color:var(--gold)}
.il-feedback.il-ok{color:var(--ok)}
.il-search{display:flex;align-items:center;margin-top:.85rem;gap:4px;background:var(--paper);border:1px solid var(--grid);border-radius:.8rem;padding:3px}
.il-search input{flex:1;min-width:0;min-height:44px;font:500 1rem/1.25 Sans,Arial,sans-serif;padding-inline-start:.45rem}
.il-search button{width:44px;flex:none}
.il-switch{display:flex;align-items:center;gap:.6rem;min-height:44px;color:var(--sub);font-size:.88rem;cursor:pointer;width:fit-content;margin:.28rem 0 .72rem}
.il-switch input{margin:0;flex:none;width:1.14rem;height:1.14rem;accent-color:var(--signal);cursor:pointer}
.il-total{display:flex;justify-content:space-between;gap:.55rem;margin-bottom:.36rem}
.il-rank .il-file{display:grid;grid-template-columns:auto 1.6fr 1fr auto;gap:.65rem;width:100%;text-align:left;margin-top:3px;background:none;border-color:transparent;font-size:.88rem;padding:.32rem .38rem}
.il-rank .il-file:hover{background:var(--lift)}
.il-rank .il-file[aria-pressed=true]{background:var(--blueglow);border-color:var(--grid)}
.il-file span,.il-file b{font:500 .8rem/1.4 var(--mono);color:var(--muted)}
.il-file[aria-pressed=true] :is(strong,b){color:var(--accent)}
.il-file i{height:5px;border-radius:5px;background:var(--line);overflow:hidden}
.il-file i:before{display:block;content:'';width:100%;height:100%;transform:scaleX(var(--il-value));transform-origin:left center;background:linear-gradient(90deg,var(--signal),var(--accent));border-radius:inherit}
.il-quote{margin:1.2rem 0}
.il-quote p{font:500 1rem/1.5 Sans,Arial,sans-serif}
.il-tags{display:flex;flex-wrap:wrap;gap:.26rem .56rem;margin-top:.6rem}
.il-tags span{font:500 .8rem/1.5 var(--mono);color:var(--muted)}
.il-tags .il-match{color:var(--ok);text-decoration:underline;text-underline-offset:3px}
.il-cadence{display:flex;gap:.52rem;align-items:center;color:var(--muted);margin-top:.6rem;font:500 .71rem/1.25 var(--mono)}
.il-cadence svg{width:0;flex:1;height:35px;stroke:var(--accent);stroke-width:2;fill:var(--paper);stroke-linecap:round}
.il-cadence svg>path{stroke:var(--grid)}
.il-cadence g:last-child circle{fill:var(--gold);stroke:var(--gold)}
.il-copy>.il-quote+p{font-size:.87rem}
@media(prefers-reduced-motion:no-preference){
 html:not(.still) .il-wires .il-hot path+path{stroke-dasharray:1;animation:il-draw .48s ease-out both}
 html:not(.still) .il-board button[aria-pressed=true] span{animation:il-pick .32s ease-out}
 html:not(.still) .il-file i:before{transition:transform .24s ease}
 html:not(.still) .il-info h3{animation:il-enter .2s ease-out}
 html:not(.still) .il-cadence svg{animation:il-enter .22s ease-out}
}
@keyframes il-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes il-pick{from{transform:scale(.88)}to{transform:scale(1)}}
@keyframes il-enter{from{opacity:.72;transform:translateY(3px)}to{opacity:1;transform:none}}
@container(max-width:715px){
 .il-space{grid-template-columns:1fr}
 .il-space .il-side:first-child{border-right:none;border-bottom:1px solid var(--line)}
 .il-board{width:100%;aspect-ratio:2.15;min-height:184px;max-height:226px;margin:.65rem 0}
 .il-copy{font-size:.92rem}
 .il-copy h3{margin-bottom:.65rem}
 .il-rank .il-file{margin-top:0;grid-template-columns:auto 1.58fr 1fr auto}
 .il-switch{margin:.12rem 0 .28rem}
 .il-quote,.il-data{margin:.65rem 0}
}
@container(max-width:355px){
 .il-label{font-size:.65rem}
 .il-options button{font-size:.79rem}
 .il-board button b{font-size:.76rem}
 .il-console button{min-width:0;font-size:.8rem}
 .il-console .il-next{min-width:4.5rem}
 .il-console{gap:.22rem}
 .il-count{font-size:.74rem}
 .il-rank .il-file{gap:.42rem;font-size:.79rem;padding-inline:.25rem}
 .il-file span,.il-file b{font-size:.75rem}
 .il-data{padding:.68rem}
 .il-data p{font-size:.81rem}
}
`;

export function mount(root,key,quiet=()=>false){
  const host=document.createElement('div');
  host.className='il-host';
  host.innerHTML='<style>'+css+'</style><div class="il-space"></div>';
  root.replaceChildren(host);
  const el=host.lastElementChild;
  const cleanup=key==='agents'?agents(el,quiet):rag(el);
  return ()=>{cleanup?.();host.remove()};
}

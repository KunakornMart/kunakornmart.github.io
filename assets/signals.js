// Three local, deterministic illustrations. Values are invented for each exercise.
// No device, broker, camera, classifier or customer data is accessed.
const styles = `
.sg-shell{container-type:inline-size;width:100%;min-width:0;overflow-wrap:anywhere;--sg-pad:clamp(14px,2.5vw,28px)}
.sg-layout,.sg-metrics,.sg-options{display:grid;grid-template-columns:minmax(0,1fr)}
.sg-plate{background:radial-gradient(ellipse at 52% 45%,#143969,transparent 70%),radial-gradient(#6b9fff2e .7px,transparent .9px) center/17px 17px,#060f1f;color:#f0f6ff;display:flex;flex-direction:column;justify-content:center;min-width:0}
.sg-plate>svg{display:block;width:100%;max-width:620px;height:auto;align-self:center}
.sg-plate text{font-family:var(--mono);fill:currentColor;font-size:21px;font-weight:500;letter-spacing:-.03em}
.sg-plate text.sg-read{font:700 36px var(--display);letter-spacing:-.04em}
.sg-caption{color:#b9d1fa;font:500 .72rem/1.45 var(--mono);letter-spacing:.06em;padding:.85rem var(--sg-pad) 0;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;justify-content:space-between;text-transform:uppercase}
.sg-caption span{color:#f9d999}
.sg-metrics{grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid #2b4563;padding:.85rem 0;background:#0b1b30b0}
.sg-metrics>div{display:grid;gap:.16rem;text-align:center;align-content:start;color:#bcd2ee;padding:0 4px;font-size:.8rem;line-height:1.25}
.sg-metrics>div+div{border-left:1px solid #2b4563}
.sg-value{font:600 1.18rem/1.2 var(--display);font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:#f0f6ff}
.sg-value[data-tone=gold]{color:#ffd897}.sg-value[data-tone=ok]{color:#62efc6}
.sg-panel{padding:var(--sg-pad);align-self:center;min-width:0}
.sg-panel h3{font-size:clamp(1.28rem,2.5vw,1.8rem);line-height:1.13;letter-spacing:-.035em}
.sg-panel p{font-size:.93rem;line-height:1.5}
.sg-intro{margin:.55rem 0 .94rem}
.sg-options{grid-template-columns:repeat(2,minmax(0,1fr));border:1px solid var(--line);padding:3px;gap:3px;background:var(--bg);border-radius:13px}
.sg-options button{min-height:44px;font-size:.87rem;line-height:1.3;font-weight:650;color:var(--sub);border-radius:10px;padding:.36rem .25rem}
.sg-options button:hover{color:var(--fg)}
.sg-options button[aria-pressed=true]{background:var(--lift);color:var(--accent);box-shadow:inset 0 0 0 1px var(--grid)}
.sg-panel :focus-visible{outline-offset:1px}
.sg-options+.sg-options{margin-top:.66rem}
.sg-setting{display:grid;margin-top:.8rem;font-weight:600;color:var(--sub);font-size:.92rem;grid-template-columns:1fr auto;column-gap:.3rem;align-items:center}
.sg-setting b{font:600 .92rem var(--mono);color:var(--accent)}
.sg-input{grid-column:1/-1;width:100%;height:44px;margin:0;cursor:pointer;touch-action:pan-y pinch-zoom;accent-color:var(--signal);background:transparent}
.sg-result{border-top:1px solid var(--line);padding-top:.88rem;min-height:7.5rem}
.sg-options+.sg-result{margin-top:1rem}
.sg-result strong{display:block;color:var(--gold);font-size:.98rem;line-height:1.3;margin-bottom:.36rem}
.sg-result[data-good=true] strong{color:var(--ok)}
.sg-frame[data-pass=false] rect{stroke:#bccde9;stroke-opacity:.7;stroke-dasharray:6 6}
.sg-frame[data-pass=false] text{fill:#cad7e6}
@container (min-width:294px) and (max-width:689px){
 .sg-options:has(button:nth-child(4)){grid-template-columns:1.15fr 1.35fr minmax(44px,.8fr) 1fr}
 .sg-options:has(button:nth-child(4)) button{font-size:.8rem;padding-inline:2px}
}
@container(max-width:689px){
 .sg-metrics{padding-block:.65rem}
 .sg-plate>svg{max-width:440px}
 .sg-intro{margin:.42rem 0 .72rem}
}
@media(max-height:745px){
 .sg-caption{padding-top:.5rem}
 .sg-metrics{padding-block:.5rem}
 .sg-setting{margin-top:.45rem}
 .sg-panel p{font-size:.875rem;line-height:1.42}
 .sg-intro{margin:.35rem 0 .6rem}
 .sg-options+.sg-options{margin-top:.4rem}
}
@media(max-height:500px){
 @container(min-width:530px){
  .sg-layout{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}
  .sg-plate{position:sticky;top:4rem;align-self:start}
  .sg-plate>svg{max-width:clamp(260px,78dvh,480px)}
  .sg-panel{padding:.75rem}
  .sg-caption{font-size:.65rem}
  .sg-metrics>div{font-size:.75rem}
  .sg-value{font-size:1rem}
  .sg-options button{font-size:.8rem}
  .sg-options:has(button:nth-child(4)) button{font-size:.75rem}
 }
}
@container(min-width:690px){
 .sg-layout{grid-template-columns:minmax(0,1.36fr) minmax(0,1fr)}
 .sg-plate>svg{margin-block:auto}
 .sg-caption{padding-top:1.25rem}
 .sg-metrics{padding-block:1.05rem}
 .sg-metrics>div{font-size:.88rem}
 .sg-value{font-size:1.4rem}
}
@container(max-width:330px){
 .sg-caption{font-size:.625rem;letter-spacing:0}
 .sg-options button{font-size:.8rem}
 .sg-metrics>div{font-size:.73rem}
 .sg-value{font-size:1rem}
 .sg-panel p{font-size:.88rem}
}
`;

// A sample changes the dashboard only if the link is up.
// Reconnecting publishes the current reading once, without inventing a history.
export function telemetry(previous, level, online) {
  const reported = online ? level : previous;
  return {reported, high: level >= 75, stale: !online};
}

// Candidate ID, bounding box, bright score and dim score.
const candidates = [
  ['A',39,87,106,86,96,82],
  ['B',190,134,133,102,78,52],
  ['C',374,75,94,79,58,33],
  ['D',363,203,76,43,41,64]
];

export function grade(threshold, dim) {
  const rows = candidates.map(([id,x,y,w,h,bright,low])=>{
    const score=dim?low:bright;
    return {id,score,kept:score>=threshold};
  });
  const hits=rows.filter(r=>r.kept&&r.id!=='D').length;
  return {rows,hits,misses:3-hits,falseHits:Number(rows[3].kept)};
}

// Windows start at 09:55 and 10:00. Event minutes are relative to 10:00.
// Only the original three arrivals are in the store when each trial starts.
const samples = [
  {label:'On time', id:'E04', minute:1},
  {label:'Duplicate', id:'E03', minute:0},
  {label:'Late', id:'E04', minute:-1},
  {label:'Invalid', id:'E04', minute:null}
];
export function route(index, arrivalTime) {
  const event=samples[index];
  const bins=[2,1];
  const known=['E01','E02','E03'];
  let lane;
  if(!Number.isInteger(event.minute))lane='invalid';
  else if(known.includes(event.id))lane='duplicate';
  else{
    const minute=arrivalTime ? 1 : event.minute;
    lane=minute<0?'earlier':'later';
    bins[lane==='earlier'?0:1]++;
  }
  return {lane,bins,event};
}

const options=(label,items)=>`<div class="sg-options" role="group" aria-label="${label}">${items.map(item=>`<button type="button">${item}</button>`).join('')}</div>`;
const slider=(label,min,max,value)=>`<label class="sg-setting"><span>${label}</span><b aria-hidden="true"></b>
  <input class="sg-input" type="range" min="${min}" max="${max}" value="${value}"></label>`;
const palette=`
  <linearGradient id="sg-metal">
    <stop stop-color="#2b4971"/><stop offset=".12" stop-color="#98bbe3"/><stop offset=".26" stop-color="#ecf8ff"/>
    <stop offset=".41" stop-color="#8faed7"/><stop offset=".64" stop-color="#40547b"/><stop offset=".9" stop-color="#0f203e"/><stop offset="1" stop-color="#819fcc"/>
  </linearGradient>
  <linearGradient id="sg-water" x2="0" y2="1"><stop stop-color="#159cff"/><stop offset=".55" stop-color="#195fde"/><stop offset="1" stop-color="#0b2e86"/></linearGradient>
  <linearGradient id="sg-surface" x2=".2" y2="1"><stop stop-color="#275188"/><stop offset="1" stop-color="#0c1c34"/></linearGradient>
  <linearGradient id="sg-gold" x2=".6" y2="1"><stop stop-color="#fff3cc"/><stop offset=".36" stop-color="#ffd37a"/><stop offset="1" stop-color="#bc6f25"/></linearGradient>`;
const withSvg=(desc,content)=>`<svg viewBox="0 0 512 308" role="img" aria-label="${desc}">
  <defs>${palette}</defs>${content}</svg>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

function tank(){
  return withSvg('A level sensor publishes the tank reading to a dashboard via MQTT.',`
  <ellipse cx="120" cy="265" rx="97" ry="17" fill="#030b19" opacity=".72"/>
  <path d="M57 221v40h20v-40m94 0v40h20v-40" fill="url(#sg-metal)" stroke="#83a6d5"/>
  <g stroke-width="1.4" stroke="#89b8df">
    <path d="M39 68Q119 13 205 68V238Q124 272 39 238Z" fill="url(#sg-metal)"/>
    <rect x="37" y="65" width="170" height="15" rx="5" fill="url(#sg-metal)"/>
    <rect x="37" y="222" width="170" height="15" rx="5" fill="url(#sg-metal)"/>
    <rect x="41" y="80" width="162" height="142" fill="#0b2444"/>
    <path d="M98 45V29h46v16" fill="url(#sg-metal)"/>
    <rect x="95" y="19" width="52" height="19" rx="5" fill="url(#sg-surface)"/>
  </g>
  <path d="M122 80V222" stroke="#9cc1fa" stroke-dasharray="4 5"/>
  <rect class="sg-water" x="42" width="160" fill="url(#sg-water)"/>
  <path class="sg-rim" d="M42 0h160" stroke="#84ffff" stroke-width="3"/>
  <rect x="42" y="80" width="160" height="142" fill="url(#sg-metal)" opacity=".21"/>
  ${repeat(9,i=>`<path d="M50 ${80+14.2*(i+1)}h${i%2?14:8}" stroke="#d6edff" stroke-width="2"/>`)}
  <path d="M42 115.5h160" stroke="#ffdc8b" stroke-width="2" stroke-dasharray="6 5"/>
  <rect x="135" y="92" rx="3" width="60" height="22" fill="#15243c"/>
  <text x="166" y="110" text-anchor="middle" style="fill:#ffdc8b">75%</text>
  <path class="sg-lead" d="M148 28h91q16 0 16 16v73q0 13 13 13h22" stroke="#63e6ca" fill="none" stroke-width="2.4" stroke-dasharray="5 5"/>
  <circle cx="255" cy="84" r="10" fill="#08152c" stroke="#86adf0" stroke-width="2"/>
  <circle class="sg-lamp" cx="255" cy="84" r="5" fill="#63e6ca"/>
  <rect x="289" y="56" width="199" height="196" rx="14" fill="url(#sg-surface)" stroke="#9db4dd"/>
  <rect x="298" y="65" width="181" height="177" rx="10" fill="#091a30" stroke="#0c2747"/>
  <g text-anchor="middle"><text x="388" y="97">MQTT</text>
   <path d="M325 186a63 63 0 0 1 126 0" fill="none" stroke="#385482" stroke-width="10" stroke-linecap="round"/>
   <path d="M433 142a63 63 0 0 1 18 44" fill="none" stroke="#ffce78" stroke-width="10" stroke-linecap="round"/>
   <g class="sg-needle">
    <path d="M333 186l55-5v10Z" fill="#c9e9ff"/>
    <circle cx="388" cy="186" r="7" fill="#8ebcff" stroke="#223f6a"/>
   </g>
   <text class="sg-gauge sg-read" x="388" y="227"></text>
  </g>
  <g class="sg-packet" opacity="0"><circle cx="0" cy="0" r="12" fill="#7beeff" opacity=".18"/><circle r="5" fill="#d7ffff"/></g>`);
}

function vision(){
  // The fourth candidate is a reflection on a conveyor seam.
  const parcels=candidates.slice(0,3).map(([,x,y,w,h])=>`
    <g transform="translate(${x+6} ${y+6})">
      <rect x="5" y="8" width="${w-12}" height="${h-12}" rx="4" fill="#030d20"/>
      <rect width="${w-12}" height="${h-12}" rx="3" fill="url(#sg-gold)" stroke="#ffe4ad"/>
      <path d="M${w/2-6} 0v${h-12}" stroke="#73401e" stroke-width="2"/>
      <path d="M${w/2-6} 0v${h-12}" stroke="#fff3c1" stroke-width="14" opacity=".52"/>
      <rect x="7" y="10" width="27" height="17" rx="1" fill="#fffaec"/>
      <path d="M11 14v8m3-8v8m5-8v8m3-8v8m5-8v8m3-8v8" stroke="#2c3950" stroke-width="2"/>
      <path d="M4 ${h-18}h${w-22}" stroke="#864516" stroke-width="3" opacity=".55"/>
    </g>`).join('');
  return withSvg('Top-down view of three cartons, A through C, and a reflection marked D. Solid boxes are accepted.',`
    <defs><linearGradient id="sg-flare" x2=".8" y2=".3"><stop stop-color="#98bfe5" stop-opacity=".12"/><stop offset=".55" stop-color="#c7e8f9"/><stop offset="1" stop-color="#5387b4" stop-opacity=".1"/></linearGradient></defs>
    <rect y="24" width="512" height="260" rx="7" fill="#061125" stroke="#668bb9"/>
    ${repeat(25,i=>`<rect x="${i*21-3}" y="33" width="18" height="240" rx="3" fill="url(#sg-metal)" opacity=".26"/>`)}
    ${[17,273].map(y=>`<g transform="translate(0 ${y})"><rect width="512" height="18" fill="url(#sg-surface)" stroke="#648eb7"/>${repeat(9,i=>`<circle cx="${i*60+16}" cy="9" r="3" fill="#839ab9"/>`)}<path d="M207 4l9 5-9 5m15-10 9 5-9 5m15-10 9 5-9 5" fill="none" stroke="#ffdb8f" stroke-width="3"/></g>`).join('')}
    ${parcels}
    <rect class="sg-shade" width="512" height="274" y="17" fill="#091439" opacity="0"/>
    <path d="M367 208h57l12 31h-49Z" fill="url(#sg-flare)"/>
    <g class="sg-scan" opacity="0"><path d="M0 37V270" stroke="#86eeff" stroke-width="24" opacity=".1"/><path d="M0 37V270" stroke="#cffbff" stroke-width="2"/></g>
    ${candidates.map(([id,x,y,w,h])=>`<g transform="translate(${x} ${y})" class="sg-frame" style="color:${id==='D'?'#ffcf7f':'#67ffdb'}">
      <rect width="${w}" height="${h}" rx="3" stroke="currentColor" stroke-width="2.75" fill="none"/>
      <path d="M-1 -28H89V-2H-1Z" fill="#061426"/>
      <text x="4" y="-8"></text>
    </g>`).join('')}`);
}

function pipeline(){
  return withSvg('One sample passes through a check and into a five-minute window, or it is held out of the count.',`
   <defs><linearGradient id="sg-link"><stop stop-color="#6197ff"/><stop offset="1" stop-color="#6aefd0"/></linearGradient></defs>
   <rect x="14" y="76" width="128" height="118" rx="12" stroke="#80b2ff" fill="url(#sg-surface)"/>
   <rect x="21" y="83" width="114" height="104" rx="8" fill="#071a35"/>
   <path d="M34 95h56m8 0h24" stroke="#6694ea" stroke-width="3"/>
   <g text-anchor="middle"><text class="sg-id sg-read" x="78" y="137"></text><text class="sg-stamp" x="78" y="170"></text></g>
   <path d="M142 135h40" stroke="#82bcff" stroke-width="3"/>
   <g fill="none" stroke-width="3">
    <path class="sg-path" d="M270 135Q286 135 286 119V76Q286 60 302 60H335"/>
    <path class="sg-path" d="M270 135Q286 135 286 151V180Q286 196 302 196H335"/>
    <path class="sg-path" d="M226 180V245"/>
   </g>
   <path d="M226 82l53 53-53 53-53-53Z" stroke="#8bb9ff" stroke-width="2" fill="url(#sg-surface)"/>
   <path d="M226 92l43 43-43 43-43-43Z" fill="#091c33"/>
   <text x="226" y="142" text-anchor="middle">Check</text>
   ${['09:55','10:00'].map((stamp,i)=>`<g transform="translate(335 ${i*136+16})">
     <rect class="sg-bin" width="159" height="92" rx="11" fill="#091c35" stroke-width="2"/>
     <text x="13" y="32">${stamp}</text><text class="sg-count sg-read" x="115" y="39" text-anchor="middle"></text>
     ${repeat(3,k=>`<rect class="sg-block" x="${14+k*46}" y="58" width="40" height="17" rx="3"/>`)}
   </g>`).join('')}
   <rect x="136" y="244" width="180" height="44" rx="9" class="sg-bin" fill="#0a2038" stroke-width="2"/>
   <text x="226" y="273" text-anchor="middle" class="sg-out"></text>
   <circle class="sg-dot" r="6" fill="#b9fff0" opacity="0"/>`);
}

const studies={
  iot:{
    title:'Is the gauge still current?',
    note:'Pause the link and raise the level past 75%. Does the gauge follow?',
    caption:'Level sensor',chart:tank,metrics:['Tank','Dashboard','Link'],
    controls:options('MQTT connection',['Online','Pause link'])+slider('Tank level',0,100,62)
  },
  vision:{
    title:'Which boxes count?',
    note:'A, B and C are parcels. D is glare. Dashed boxes fall below the cutoff.',
    caption:'Packing line',chart:vision,metrics:['Real hits','Misses','False hits'],
    controls:options('Lighting',['Bright','Dim'])+slider('Confidence cutoff',25,98,60)
  },
  pipeline:{
    title:'Which window gets it?',
    note:'Three visits are grouped in five-minute windows. A fourth message arrives at 10:01.',
    caption:'Event stream',chart:pipeline,metrics:['09:55','10:00','Counted'],
    controls:options('Incoming message',samples.map(s=>s.label))+options('Grouping clock',['Event time','Arrival time'])
  }
};

function build(study,key){
  return `<style>${styles}</style>
   <div class="sg-shell" data-signal="${key}">
    <div class="sg-layout">
     <figure class="sg-plate">
      <figcaption class="sg-caption">${study.caption}<span>Sample data</span></figcaption>
      ${study.chart()}
      <div class="sg-metrics">${study.metrics.map(m=>`<div>${m}<b class="sg-value"></b></div>`).join('')}</div>
     </figure>
     <div class="sg-panel">
      <h3>${study.title}</h3>
      <p class="sg-intro">${study.note}</p>
      ${study.controls}
      <div class="sg-result" role="status" aria-atomic="true"><strong></strong><p></p></div>
     </div>
    </div>
   </div>`;
}

// Keep the control nodes stable for keyboard focus and range gestures. The
// diagram is a deterministic snapshot. Short motion cues need no frame loop.
export function mount(root,key,quiet){
  const study=studies[key];
  root.innerHTML=build(study,key);
  const panel=root.querySelector('.sg-shell');
  const one=s=>panel.querySelector(s), all=s=>[...panel.querySelectorAll(s)];
  const field=one('.sg-input'), values=all('.sg-value'), result=one('.sg-result');
  const sets=all('.sg-options').map(g=>[...g.querySelectorAll('button')]);
  const selected=[key==='pipeline'?2:0,0];
  const put=(node,text)=>{if(node.textContent!==text)node.textContent=text};
  const metric=(i,text,tone='')=>{
    put(values[i],String(text));
    if(values[i].dataset.tone!==tone)values[i].dataset.tone=tone;
  };
  function report(heading,body,good){
    put(result.querySelector('strong'),heading);
    put(result.querySelector('p'),body);
    if(result.dataset.good!==String(good))result.dataset.good=String(good);
  }

  let animation, inView=true;
  const stop=()=>{animation?.cancel();animation=null};
  const observer=window.IntersectionObserver&&new IntersectionObserver(entries=>{
    inView=entries[entries.length-1].isIntersecting;
    if(!inView)stop();
  });
  observer?.observe(one('.sg-plate'));
  document.addEventListener('visibilitychange',stop);
  function signal(selector,points){
    stop();
    if(quiet()||document.hidden||!inView)return;
    const target=one(selector);
    animation=target.animate?.(points.map(([x,y],i)=>({
      transform:'translate('+x+'px,'+y+'px)',
      opacity:i===points.length-1?0:1
    })),{duration:570,easing:'ease-out'});
  }

  let last=62;
  function showTank(level,linked,pulse){
    const {reported,high,stale}=telemetry(last,level,linked);
    last=reported;
    const height=level*1.42, y=222-height;
    one('.sg-water').setAttribute('height',height);
    one('.sg-water').setAttribute('y',y);
    one('.sg-rim').setAttribute('transform','translate(0 '+y+')');
    one('.sg-needle').setAttribute('transform','rotate('+1.8*reported+' 388 186)');
    put(one('.sg-gauge'),reported+'%');
    one('.sg-lead').setAttribute('stroke',linked?'#68f7ce':'#586e92');
    one('.sg-lamp').setAttribute('fill',linked?'#68f7ce':'#ffd887');
    metric(0,level+'%',high?'gold':'');
    metric(1,reported+'%',stale?'gold':'');
    metric(2,linked?'Online':'Paused',linked?'ok':'gold');
    if(stale){
      stop();
      const mismatch=high!==(reported>=75);
      report(mismatch?'The two readings disagree':'Last reading held',
        mismatch?(high?'Only the sensor has crossed the mark.':'The dashboard still shows a high reading. The tank has already dropped below it.')+' Reconnect to publish the latest reading.':
        'The gauge is showing an old value. Even if the numbers match, I’d flag it as stale until a new message arrives.',false);
    }else{
      report(high?'At or above the mark':'Readings in sync',
        high?'The gauge now matches the sensor. Pause the link and drop the tank level below 75%.':
        'Each level change sends one sample through MQTT. A steady gauge can also mean the link has stopped.',!high);
      if(pulse)signal('.sg-packet',[[148,28],[239,28],[255,44],[255,117],[268,130],[290,130]]);
    }
  }

  function showVision(threshold,dim,pulse){
    const {rows,hits,misses,falseHits}=grade(threshold,dim);
    one('.sg-shade').setAttribute('opacity',dim ? .54 : 0);
    all('.sg-frame').forEach((g,i)=>{
      const {id,score,kept}=rows[i];
      g.dataset.pass=String(kept);
      put(g.querySelector('text'),id+' '+score+'%');
    });
    metric(0,hits+' / 3',hits===3?'ok':'');
    metric(1,misses,misses?'gold':'');
    metric(2,falseHits,falseHits?'gold':'');
    const included=rows.filter(r=>r.kept).map(r=>r.id).join(', ');
    const count=included?'Kept '+included:'No boxes kept';
    let body;
    if(dim)body='Glare now scores above two real parcels. No single cutoff can separate them here. I’d check the lighting before changing the model.';
    else if(falseHits)body='The belt reflection scored 41%. Raise the cutoff above that value to drop D.';
    else if(misses)body='Parcel C scored 58%. A cutoff from 42% to 58% keeps all three parcels in this frame.';
    else body='All three parcels pass and the reflection drops out. Switch to dim lighting to see why one good frame isn’t enough.';
    report(count,body,!falseHits&&!misses);
    if(pulse)signal('.sg-scan',[[0,0],[440,0],[512,0]]);
  }

  function showStream(index,arrivalTime){
    const {event,bins,lane}=route(index,arrivalTime);
    const branch=lane==='earlier'?0:lane==='later'?1:2;
    const accent=branch===2?'#ffcf7b':'#65eecd';
    put(one('.sg-id'),event.id);
    put(one('.sg-stamp'),event.minute===null?'No time':event.minute<0?'09:59':event.minute===0?'10:00':'10:01');
    put(one('.sg-out'),lane==='duplicate'?'Duplicate':lane==='invalid'?'Missing time':'Held out');
    all('.sg-bin').forEach((bin,i)=>bin.setAttribute('stroke',branch===i?accent:'#335882'));
    all('.sg-path').forEach((path,i)=>{
      path.setAttribute('stroke',i===branch?'url(#sg-link)':'#385780');
      path.setAttribute('stroke-dasharray',i===branch?'none':'4 6');
    });
    all('.sg-count').forEach((n,i)=>put(n,String(bins[i])));
    all('.sg-block').forEach((b,i)=>{
      const k=Math.floor(i/3),slot=i%3;
      const fresh=k===branch&&slot===bins[k]-1;
      b.setAttribute('fill',fresh?accent:slot<bins[k]?'#6196ff':'#26476d');
    });
    metric(0,bins[0],branch===0?'ok':'');
    metric(1,bins[1],branch===1?'ok':'');
    metric(2,bins[0]+bins[1],branch===2?'gold':'ok');
    if(lane==='duplicate')report('Three events, four deliveries','E03 is already in the second window. I’d keep the retry in the delivery log and count the event once.',false);
    else if(lane==='invalid')report('Hold for review','E04 has no event timestamp. This stream requires it even when grouping by arrival. I’d hold the record for correction.',false);
    else if(event.minute>=0)report('Both clocks agree','The event happened at 10:01 and arrived at 10:01. Either clock puts it in the window starting at 10:00.',true);
    else if(arrivalTime)report('Counted at arrival','Counting by receipt puts E04 in the 10:00 window. That’s the right clock for pipeline traffic. The visit itself was earlier.',false);
    else report('Earlier window updated','E04 happened at 09:59 and arrived two minutes later. I’d update the 09:55 window for a chart of visits. Try the other clock.',true);
    one('.sg-dot').setAttribute('fill',accent);
    signal('.sg-dot',branch===2?[[142,135],[174,135],[226,188],[226,245]]:
      [[142,135],[174,135],[275,135],[286,branch?196:60],[335,branch?196:60]]);
  }

  function render(pulse){
    sets.forEach((items,k)=>items.forEach((b,i)=>{
      const pressed=String(i===selected[k]);
      if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed);
    }));
    if(field){
      put(one('.sg-setting b'),field.value+'%');
      field.setAttribute('aria-valuetext',field.value+' percent');
    }
    if(key==='iot')showTank(field.valueAsNumber,!selected[0],pulse);
    else if(key==='vision')showVision(field.valueAsNumber,Boolean(selected[0]),pulse);
    else showStream(selected[0],Boolean(selected[1]));
  }

  sets.forEach((items,k)=>items.forEach((b,i)=>{
    b.onclick=()=>{selected[k]=i;render(true)};
  }));
  if(field){
    field.oninput=()=>render(false);
    field.onchange=()=>render(true);
  }
  render(true);
  return ()=>{
    stop();
    observer?.disconnect();
    document.removeEventListener('visibilitychange',stop);
    sets.flat().forEach(b=>b.onclick=null);
    if(field)field.onchange=field.oninput=null;
  };
}

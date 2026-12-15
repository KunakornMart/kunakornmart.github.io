// A virtual ball-and-beam bench. Distances use mm, angles radians and times seconds.
const HZ = 200, SECONDS = 8, LIMIT = 180;
const G = 9810 * 5 / 7; // ideal solid sphere rolling without slip
const MAX = G * Math.sin(Math.PI / 18);
// Exact update for the linear drag term over a single held control sample.
const SPEED_STEP = -Math.expm1(-.9 / HZ) / .9;
const POSITION_STEP = (1 / HZ - SPEED_STEP) / .9;
const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));

export function simulate({ target, kp, ki, kd }) {
  const x = new Float64Array(HZ * SECONDS + 1), tilt = new Float64Array(x.length);
  let v = 0, integral = 0, peak = 0, lastOutside = -1, hitStop = false;
  for (let i = 0; i < x.length; i++) {
    const e = target - x[i];
    if (Math.abs(e) > .02 * target) lastOutside = i;
    peak = Math.max(peak, x[i]);
    // Derivative on measured speed avoids an impulse when the target changes.
    const request = kp * e + ki * integral - kd * v;
    const command = clamp(request, -MAX, MAX);
    tilt[i] = Math.asin(command / G);
    if (i === x.length - 1) break;
    // Stop integrating when further accumulation would drive deeper into saturation.
    if ((request - command) * e <= 0) integral += e / HZ;
    const acceleration = command - .9 * v;
    x[i+1] = clamp(x[i] + v / HZ + acceleration * POSITION_STEP, -LIMIT, LIMIT);
    v += acceleration * SPEED_STEP;
    if (Math.abs(x[i+1]) >= LIMIT) { v = 0; hitStop = true; }
  }
  // Require half a second of observed in-band response before reporting a time.
  const settled = lastOutside + 1;
  return {
    x, tilt, peak, hitStop,
    overshoot: Math.max(0, (peak - target) * 100 / target),
    settling: settled <= x.length - 1 - HZ / 2 ? settled / HZ : null
  };
}

const tunes = { 'Low D':1.5, Tuned:7, 'High D':12 };
const preset = name => ({ kp:22, ki:.5, kd:tunes[name] });
const controls = [
  ['target','Target','Target position',30,110,5],
  ['kp','Kp','Proportional gain',0,40,.5],
  ['ki','Ki','Integral gain',0,15,.1],
  ['kd','Kd','Derivative gain',0,15,.1]
];

const styles = `
.pid-bench{container:pid / inline-size;overflow-wrap:anywhere}
.pid-shell{display:grid;grid-template-columns:minmax(0,1.52fr) minmax(285px,1fr)}
.pid-plot,.pid-tune{min-width:0;display:grid;align-content:center;gap:14px;padding:clamp(14px,2.5cqi,28px)}
.pid-plot{background:radial-gradient(ellipse at 47% 27%,#12366b99,transparent 70%),#061225;color:#ebf5ff;color-scheme:dark}
.pid-machine{display:block;width:100%;max-height:215px;background:radial-gradient(#8bbfff35 .65px,transparent .9px) center/16px 16px}
.pid-legend,.pid-live,.pid-track{display:flex;align-items:center;justify-content:space-between;gap:.6rem}
.pid-legend{font-size:.82rem;line-height:1.4;color:#c0d5ee;flex-wrap:wrap;justify-content:flex-start}
.pid-legend span{display:flex;gap:.4em;align-items:center}
.pid-legend span:before{content:"";width:1.2em;border-top:2px solid #6de4ff}
.pid-legend span+span:before{border-top:2px dashed #ffd183}
.pid-legend span+span+span:before{border-top-color:#caadff}
.pid-legend small{font: .75rem var(--mono);margin-left:auto}
.pid-live{font:.82rem/1.45 var(--mono);color:#d3e6fc}
.pid-live b{font:inherit;color:#75ebff}
.pid-live span:last-child b{color:#fed08a}
.pid-axes{--tick-gap:.45rem;position:relative;padding:0 5px 0 3em;margin-top:2px;font:500 .73rem/1 var(--mono);color:#acc3df}
.pid-axes svg{display:block;height:clamp(115px,20cqi,165px);width:100%;overflow:visible}
.pid-axes svg *{vector-effect:non-scaling-stroke}
.pid-axes aside{position:absolute;inset:0 auto calc(1em + var(--tick-gap)) 0;width:2.5em;text-align:right}
.pid-axes aside span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}
.pid-ticks{display:grid;grid-template-columns:repeat(4,1fr) 0;margin-top:var(--tick-gap)}
.pid-ticks span{width:max-content;transform:translateX(-50%)}
.pid-ticks span:last-child{transform:translateX(-100%)}
.pid-track{display:grid;grid-template-columns:auto minmax(0,1fr) max-content;font:.8rem var(--mono);text-align:right;gap:.85em}
.pid-bench button{display:flex;gap:.42rem;align-items:center;justify-content:center;min-height:44px;padding:.45rem .65rem;font:650 .88rem/1.22 var(--display);border:1px solid var(--line);border-radius:10px}
.pid-bench button:hover{background:var(--lift)}
.pid-bench button[aria-pressed="true"]{background:var(--blueglow);color:var(--accent);border-color:var(--accent)}
.pid-bench button[data-pid-run]{background:#215be6;color:#fff;min-width:6.3rem;border-color:#6998f972}
.pid-bench button[data-pid-run]:hover{background:#184dd2}
.pid-track :focus-visible{outline-color:#f1f9ff;outline-offset:2px}
.pid-bench input{margin:0;width:100%;height:44px;cursor:ew-resize;accent-color:var(--signal);touch-action:pan-y pinch-zoom}
.pid-track input{accent-color:#81dcff}
.pid-preset{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.36rem}
.pid-bench .pid-preset button{padding-inline:.15rem}
.pid-tune h3{font-size:clamp(1.4rem,2.8cqi,1.84rem);letter-spacing:-.038em}
.pid-tune p{font-size:.89rem;line-height:1.45}
.pid-tune>p{margin-top:-.48rem}
.pid-fields{display:grid;gap:2px;padding:5px 0;border-block:1px solid var(--line)}
.pid-fields label{display:grid;align-items:center;grid-template-columns:3.15rem minmax(40px,1fr) 4rem;font-size:.87rem;font-weight:650;gap:.6em}
.pid-fields label:first-child{color:var(--gold)}
.pid-fields label:first-child input{accent-color:var(--gold)}
.pid-fields b{font:500 .83rem/1 var(--mono);text-align:right}
.pid-stats{display:grid;grid-template-columns:1fr 1fr auto;gap:.38rem;align-items:center}
.pid-stats span{font-size:.75rem;color:var(--sub)}
.pid-stats b{font:600 clamp(1.01rem,2cqi,1.32rem)/1.45 var(--display);display:block;color:var(--fg);letter-spacing:-.03em}
.pid-stats button{font-size:.83rem}
.pid-stats button svg{width:16px;flex:none}
.pid-tune .pid-call{padding:.7rem .82rem;border-left:2px solid var(--gold);background:linear-gradient(90deg,var(--surface),transparent);color:var(--fg);font-size:.88rem}
.pid-tune .pid-call[data-met]{border-color:var(--ok);color:var(--ok)}
.pid-tune .pid-baseline{font:.77rem/1.6 var(--mono);color:var(--accent)}
.pid-tune summary{padding:.65rem 0;color:var(--accent);font-size:.87rem;min-height:44px;font-weight:650}
.pid-tune details p{font-size:.83rem}
.pid-tune details p+p{margin-top:.58rem}
@container pid (max-width: 706px) {
 .pid-shell{display:block}
 .pid-tune,.pid-plot{padding:14px;gap:10px}
 .pid-machine{max-height:156px}
 .pid-tune>p{margin-top:-.22rem}
 .pid-tune h3{font-size:1.31rem}
 .pid-fields{padding:0;gap:0}
 .pid-live{font-size:.75rem}
 .pid-legend{font-size:.76rem}
 .pid-axes svg{height:clamp(97px,29cqi,136px)}
}
@container pid (max-width: 340px) {
 .pid-tune,.pid-plot{padding:11px}
 .pid-track button[data-pid-run]{min-width:4.5rem;padding-inline:.3rem;font-size:.8rem}
 .pid-track button svg,.pid-legend small,.pid-stats button svg{display:none}
 .pid-live,.pid-legend{font-size:.7rem}
 .pid-fields label{grid-template-columns:2.7rem 1fr 3.5rem}
 .pid-fields b{font-size:.78rem}
 .pid-stats button{padding-inline:.38rem}
}
@supports not (container-type:inline-size){.pid-shell{display:block}}
`;

function machine(id) {
  const metal = 'url(#'+id+'a)', blue = 'url(#'+id+'b)', gold = 'url(#'+id+'c)';
  return `<svg class="pid-machine" aria-hidden="true" viewBox="0 0 500 165">
   <defs>
    <linearGradient id="${id}a" x2="0" y2="1">
     <stop stop-color="#edfaff"/><stop offset=".15" stop-color="#91acd4"/><stop offset=".38" stop-color="#273f63"/>
     <stop offset=".67" stop-color="#0a162c"/><stop offset=".96" stop-color="#748eaf"/>
    </linearGradient>
    <linearGradient id="${id}b" x2=".24" y2="1">
     <stop stop-color="#8bbdff"/><stop offset=".13" stop-color="#407bf5"/><stop offset=".6" stop-color="#184caf"/><stop offset=".87" stop-color="#072256"/><stop offset="1" stop-color="#3777dc"/>
    </linearGradient>
    <radialGradient id="${id}c" cx=".37" cy=".27" r=".77">
     <stop stop-color="#fffdeb"/><stop offset=".13" stop-color="#ffea9c"/><stop offset=".49" stop-color="#dd9431"/>
     <stop offset=".77" stop-color="#703700"/><stop offset=".9" stop-color="#472006"/><stop offset="1" stop-color="#f7c369"/>
    </radialGradient>
   </defs>
   <g stroke="#80aedd" stroke-width="1">
    <path d="M20 92H480M250 17V151" stroke-dasharray="4 6" opacity=".45"/>
    <path d="M14 92h12M20 86v12M474 92h12M480 86v12M244 15h12M250 9v12"/>
    <path d="M166 150V142H334V150ZM184 142L230 83H270L316 142" fill="${metal}"/>
    <path d="M202 141L233 86H267L298 141Z" fill="${blue}"/>
    <path d="M227 141L250 99L273 141Z" fill="#091933"/>
    <path d="M177 151H323" stroke="#52baff" stroke-width="2"/>
    <g data-pid-arm>
     <rect x="-215" y="-10" width="430" height="22" rx="3" fill="${metal}"/>
     <rect x="-210" y="-9" width="420" height="15" fill="#142e51"/>
     <path d="${Array.from({length:81},(_,i)=>'M'+(i*5-200)+' -9v'+(i%5?3:8)).join('')}" stroke="#9bbadf"/>
     <path d="M-207 -10H207" stroke="#fff0bf" stroke-width="2"/>
     <path d="M-217 10V-33H-200V10ZM217 10V-33H200V10Z" fill="${blue}"/>
     <g data-pid-marker fill="none" stroke="#ffd487">
      <line y1="-57" y2="4" stroke-dasharray="3 3"/>
      <path d="M-6 -57H6L0 -50Z" fill="#ffda8b"/>
      <path d="M-12 -41V-16M12 -41V-16" stroke-width="2"/>
     </g>
     <g data-pid-ball>
      <ellipse cy="18" rx="16" ry="2" fill="#061326a8" stroke="none"/>
      <circle r="18" fill="${gold}" stroke="#ffda8f"/>
      <g data-pid-roll stroke="#5e33067a" fill="none" stroke-width="1.6">
       <ellipse rx="10" ry="17.5"/><path d="M-17.5 0H17.5"/>
      </g>
      <circle cx="-5" cy="-7" r="3" fill="#fffae1" stroke="none"/>
     </g>
    </g>
    <circle cx="250" cy="92" r="18" fill="${blue}"/>
    <circle cx="250" cy="92" r="14" fill="${metal}"/>
    <circle cx="250" cy="92" r="9" fill="#0b1b32" stroke="#6fe5ff"/>
    <path data-pid-encoder d="M250 92V85" stroke="#7cebff" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="250" cy="92" r="2.3" fill="#bff9ff" stroke="none"/>
   </g>
  </svg>`;
}

let mountId = 0;
function panel(id) {
  return `<style>${styles}</style>
  <div class="pid-bench">
   <div class="pid-shell">
    <div class="pid-plot">
     <div class="pid-live"><span>Ball <b data-pid-x></b></span><span>Tilt <b data-pid-angle></b></span></div>
     ${machine(id)}
     <div class="pid-legend"><span>Position</span><span data-pid-goal>Target</span><span data-pid-held hidden>Pinned</span><small>mm</small></div>
     <figure class="pid-axes" role="img" aria-label="Position over eight seconds">
      <aside aria-hidden="true"></aside>
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
       <path stroke="#365275" fill="none" d="M0 0V120H400V0H0M100 0V120M200 0V120M300 0V120M0 60H400"/>
       <rect data-pid-band x="0" width="400" fill="#ffd48a21"/>
       <line data-pid-ref x1="0" x2="400" stroke="#ffd183" stroke-width="1.5" stroke-dasharray="5 4"/>
       <path data-pid-pinned fill="none" stroke="#caadff" stroke-width="1.7" stroke-dasharray="3 5"/>
       <path data-pid-line fill="none" stroke="#6de4ff" stroke-width="2" stroke-linejoin="round"/>
       <line data-pid-cursor y1="0" y2="120" stroke="#b6dafa" stroke-opacity=".72"/>
       <circle data-pid-dot r="4" fill="#7af6ff" stroke="#0c213e" stroke-width="1.5"/>
      </svg>
      <div class="pid-ticks" aria-hidden="true"><span>0</span><span>2</span><span>4</span><span>6</span><span>8 s</span></div>
     </figure>
     <div class="pid-track">
      <button type="button" data-pid-run></button>
      <input aria-label="Playback time" type="range" min="0" max="8" step=".01" data-pid-time>
      <span data-pid-timer></span>
     </div>
    </div>
    <div class="pid-tune">
     <h3>Balance the ball</h3>
     <p>Settle within 1.5 seconds with less than 5% overshoot. Try changing the damping first.</p>
     <div class="pid-preset" role="group" aria-label="Controller presets">
      ${Object.keys(tunes).map(name=>`<button type="button" data-pid-preset="${name}">${name}</button>`).join('')}
     </div>
     <div class="pid-fields">
      ${controls.map(([k,title,desc,min,max,step])=>`<label title="${desc}"><span aria-hidden="true">${title}</span>
       <input type="range" data-pid-k="${k}" min="${min}" max="${max}" step="${step}" aria-label="${title} · ${desc}">
       <b aria-hidden="true"></b></label>`).join('')}
     </div>
     <div class="pid-stats">
      <span>Overshoot<b data-pid-over></b></span>
      <span>Settling time<b data-pid-settle></b></span>
      <button type="button" data-pid-pin aria-pressed="false">
       <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m16 3 5 5m-6-4L8 9l-3 1 9 9 1-3 5-7M4 20l6-6"/></svg>
       <span>Pin curve</span>
      </button>
     </div>
     <p data-pid-summary class="sr-only" role="status" aria-atomic="true"></p>
     <p class="pid-baseline" hidden></p>
     <p class="pid-call"></p>
     <details><summary>How the simulation works</summary>
      <p>This is a simplified model inspired by my beam project at KMITL. The ball starts at the pivot. Kp reacts to the gap, Ki adds up past errors and Kd brakes the ball as it moves.</p>
      <p>The beam tilts up to 10° with no servo delay. A solid ball rolls without slipping, with acceleration (5/7)g sin(θ) − 0.9v. The model updates every 5 ms. A hit at ±180 mm stops the ball.</p>
      <p>Overshoot measures how far the ball passes its target. Settling starts when it stays within ±2% through the end of the run, with at least 0.5 seconds of evidence. Pin one set of gains to compare two curves at the same target.</p>
     </details>
    </div>
   </div>
  </div>`;
}

const pct = result => result.overshoot < 5 && result.overshoot >= 4.95 ? '<5%' : result.overshoot.toFixed(1) + '%';
const duration = result => result.settling == null ? 'Unsettled' : result.settling.toFixed(2) + ' s';

function hint(result, gains) {
  if (result.hitStop) return 'The ball hit an end stop. Add damping with Kd and reduce Ki to limit the swing.';
  if (!gains.kp && !gains.ki) return 'The ball is at rest. Kd only reacts to motion. Raise Kp to get the ball moving.';
  if (result.overshoot >= 5 && gains.kd >= 15) return 'Damping is already at its limit. Try reducing Ki to see if the ball still goes past the target.';
  if (result.overshoot >= 5) return gains.ki > 3
    ? 'The accumulated error keeps pushing the ball past the mark. Reduce Ki and check the peak again.'
    : 'The ball passes the mark too fast. Raise Kd to brake sooner, then check the peak.';
  if (result.settling == null || result.settling > 1.5) return gains.kp < 10
    ? 'The approach is slow. Raise Kp and watch the first second of the trace.'
    : 'The ball takes too long to settle. Try a little less Kd if the curve is flat near the goal.';
  return 'Both targets met. Pin this curve and try another setting to compare the two approaches.';
}

export function mount(root, key, quiet = () => false) {
  root.innerHTML = panel('kpbeam' + (++mountId));
  const el = name => root.querySelector('[data-pid-' + name + ']');
  const config = {target:90, ...preset('Low D')};
  const body = root.querySelector('.pid-plot'), graph = root.querySelector('.pid-axes');
  const mark = el('marker'), beam = el('arm'), ball = el('ball'), roll = el('roll');
  const encoder = el('encoder'), cursor = el('cursor'), dot = el('dot');
  const timer = el('timer'), time = el('time'), position = el('x'), angle = el('angle');
  const run = el('run'), pin = el('pin'), note = root.querySelector('.pid-call');
  const compare = root.querySelector('.pid-baseline');
  const fields = Array.from(root.querySelectorAll('[data-pid-k]'));
  const choices = Array.from(root.querySelectorAll('[data-pid-preset]'));
  const controller = new AbortController();
  const on = (target, event, fn) => target.addEventListener(event, fn, {signal:controller.signal});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || quiet();
  let pinned, result, mapY, frame = 0, origin, t = .50, preview = true;

  function button() {
    const label = frame ? 'Pause' : t >= SECONDS ? 'Replay' : still() ? 'Step' : 'Play';
    if (run.textContent === label) return;
    const glyph = frame ? 'M8 5V19M16 5V19' : t >= SECONDS ? 'M3 4V11H10M3 11A9 9 0 1 1 6 19' : 'M6 4L19 12L6 20Z';
    run.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${glyph}"/></svg>${label}`;
  }
  function pose() {
    const i = Math.round(t * HZ / 2) * 2, mm = result.x[i], a = result.tilt[i] * 180 / Math.PI;
    beam.setAttribute('transform', 'translate(250 92) rotate(' + a + ')');
    encoder.setAttribute('transform','rotate(' + a + ' 250 92)');
    ball.setAttribute('transform', 'translate(' + mm + ' -29)');
    roll.setAttribute('transform','rotate(' + mm * 10 / Math.PI + ')');
    const tick = i / HZ;
    const x = tick * 400 / SECONDS;
    cursor.setAttribute('x1', x);
    cursor.setAttribute('x2', x);
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', mapY(mm));
    const seconds = (Math.round(tick * 100) / 100).toFixed(2);
    timer.textContent = seconds + ' s';
    position.textContent = Math.round(mm) + ' mm';
    angle.textContent = (Math.round(a * 10) / 10).toFixed(1) + '°';
    time.value = seconds;
    time.setAttribute('aria-valuetext', seconds + ' seconds, ' + position.textContent + ', tilt ' + angle.textContent);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    button();
  }
  function advance(now) {
    if (document.hidden || !root.isConnected || still()) {stop();return}
    t = clamp((now - origin) / 1000, 0, SECONDS);
    pose();
    if (t >= SECONDS) stop();
    else frame = requestAnimationFrame(advance);
  }
  function update() {
    result = simulate(config);
    const reference = pinned && simulate({...pinned, target:config.target});
    mark.setAttribute('transform', 'translate(' + config.target + ' 0)');
    for (const field of fields) {
      const k = field.dataset.pidK;
      field.value = config[k];
      const value = k === 'target' ? config.target + ' mm' : config[k].toFixed(1);
      field.nextElementSibling.textContent = value;
      field.setAttribute('aria-valuetext', value);
    }
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(config.kp === 22 && config.ki === .5 && config.kd === tunes[choice.dataset.pidPreset]));
    }
    const low = Math.min(0, Math.min(...result.x), reference ? Math.min(...reference.x) : 0);
    const min = Math.floor(low / 20) * 20;
    const max = Math.ceil((Math.max(config.target, result.peak, reference?.peak || 0) + 5) / 20) * 20;
    mapY = y => 120 * (max - y) / (max - min);
    graph.querySelector('aside').innerHTML = [max, (max+min)/2, min].map((v,i) =>
      `<span style="top:${i*50}%">${v}</span>`).join('');
    function draw(samples) {
      let d = '';
      // One point every 20 ms for display. Metrics use every 5 ms sample.
      for (let j = 0; j <= 400; j++) d += (j ? 'L' : 'M') + j + ' ' + mapY(samples[j*4]).toFixed(2);
      return d;
    }
    const targetY = mapY(config.target);
    el('ref').setAttribute('y1', targetY);
    el('ref').setAttribute('y2', targetY);
    el('band').setAttribute('y', mapY(config.target * 1.02));
    el('band').setAttribute('height', mapY(config.target * .98) - mapY(config.target * 1.02));
    el('line').setAttribute('d',draw(result.x));
    el('pinned').setAttribute('d',reference ? draw(reference.x) : '');
    el('goal').textContent = 'Target ' + config.target + ' mm';
    el('held').hidden = !reference;
    pin.setAttribute('aria-pressed', String(!!reference));
    pin.querySelector('span').textContent = reference ? 'Unpin' : 'Pin curve';
    compare.hidden = !reference;
    compare.textContent = reference
      ? `Pinned · Kp ${pinned.kp} · Ki ${pinned.ki} · Kd ${pinned.kd}. Overshoot ${pct(reference)} · ${duration(reference)}`
      : '';
    el('over').textContent = pct(result);
    el('settle').textContent = duration(result);
    note.textContent = hint(result, config);
    note.toggleAttribute('data-met', !result.hitStop && result.overshoot < 5 && result.settling != null && result.settling <= 1.5);
    const outcome = `Target ${config.target} mm. Peak ${result.peak.toFixed(1)} mm. Overshoot ${pct(result)}. Settling time ${duration(result)}.`;
    graph.setAttribute('aria-label', 'Eight-second simulation. ' + outcome);
    el('summary').textContent = outcome + ' ' + note.textContent + ' ' + compare.textContent;
    pose();
    button();
  }
  on(run, 'click', () => {
    if (frame) {stop();return}
    if (still()) {
      t = t >= SECONDS ? 0 : Math.min(SECONDS, t + .25);
      pose();
    } else {
      if (preview || t >= SECONDS) t = 0;
      origin = performance.now() - t*1000;
      frame = requestAnimationFrame(advance);
    }
    preview = false;
    button();
  });
  on(time, 'input', () => {
    preview = false;
    t = time.valueAsNumber;
    stop();
    pose();
  });
  on(pin, 'click', () => {
    pinned = pinned ? null : {...config};
    update();
  });
  for (const field of fields) on(field, 'input', () => {
    stop();
    config[field.dataset.pidK] = field.valueAsNumber;
    update();
  });
  for (const choice of choices) on(choice, 'click', () => {
    stop();
    Object.assign(config, preset(choice.dataset.pidPreset));
    update();
  });
  const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
    if (!entries[entries.length-1].isIntersecting) stop();
  });
  observer?.observe(body);
  if (reduced.addEventListener) on(reduced,'change',stop);
  on(document,'visibilitychange',stop);
  update();
  return () => {
    stop();
    observer?.disconnect();
    controller.abort();
  };
}

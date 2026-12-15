// Sources are linked next to each chart. Weekly percentages are independent observations.
// Week, five picks, Nasdaq-100, S&P 500, XLK, then the five mean scores (0–10).
const weeks = [
  ['Aug 4–8',9.25,1.16,1.17,1.96,8.5,8.1,8.6,8.6,7.6],
  ['Aug 11–15',-1.4,.3,.86,-.36,6.2,5.8,6.5,8.4,6.1],
  ['Aug 18–22',-1.23,-.71,.36,-1.16,5.9,6.1,6,8.3,5.8],
  ['Aug 25–29',1.27,-.12,.06,.17,6.8,6.5,7,8.2,6.9],
  ['Sep 2–5',3.53,2,1.26,1.42,7.4,7,7.6,8.4,7.2],
  ['Sep 8–12',2.52,1.2,1.37,2.15,7.2,6.8,7.4,8.3,7],
  ['Sep 15–19',3.19,1.68,.71,2.44,7.6,7.3,7.8,8.5,7.4],
  ['Sep 22–26',2.83,-.52,-.26,-.01,7.5,7.1,7.7,8.4,7.3],
  ['Sep 29–Oct 3',9.59,.28,.67,1.15,8.5,8.4,8.5,8.3,8]
];
const agents = ['Momentum','Catalyst','Technical','Liquidity','Risk'];
const percent = n => (n > 0 ? '+' : '') + n.toFixed(2) + '%';

function compareWeeks(el) {
  const x = i => 38 + i * 40, y = n => 109 - n * 9.5;
  const series = k => weeks.map((row,i) => x(i) + ',' + y(row[k])).join(' ');
  el.innerHTML = `
    <div class="week-legend">
      <div><span>Five picks</span><b></b></div>
      <div><select aria-label="Benchmark" id="paper-index">
        <option value="2">Nasdaq-100</option><option value="3">S&amp;P 500</option><option value="4">XLK</option>
      </select><b></b></div>
    </div>
    <div class="week-rail">
      <label for="paper-week" class="paper-row">Week <span></span></label>
      <div class="week-axis" aria-hidden="true">
        ${[10,5,0,-2].map(n=>`<span style="top:${100*y(n)/142}%">${n}%</span>`).join('')}
        <svg class="week-plot" viewBox="32 0 332 142" fill="none">
          ${[10,5,0,-2].map(n=>`<path stroke="var(--line)" d="M38 ${y(n)}h320"/>`).join('')}
          <polyline stroke="var(--accent)" stroke-width="2.4" points="${series(1)}" pathLength="1" class="weekly-line"/>
          <polyline stroke="var(--gold)" stroke-width="2" stroke-dasharray="4 3"/>
          <line y1="3" y2="138" stroke="var(--sub)" stroke-opacity=".55" />
          <circle r="5" stroke="var(--paper)" stroke-width="1.5" fill="var(--accent)"/>
          <rect width="8" height="8" stroke="var(--paper)" fill="var(--gold)"/>
        </svg>
      </div>
      <div class="week-slide"><input id="paper-week" type="range" min="1" max="9" value="2" step="1"></div>
    </div>
    <p>Mean agent scores out of 10</p>
    <div class="agent-tally">${agents.map(a=>`<div>${a}<b></b><i aria-hidden="true"></i></div>`).join('')}</div>
    <span class="week-readout" role="status"></span>`;
  const slider = el.querySelector('input'), select = el.querySelector('select');
  const [picks, benchmark] = el.querySelectorAll('.week-legend b');
  const date = el.querySelector('label span'), status = el.querySelector('[role=status]');
  const scores = el.querySelectorAll('.agent-tally div');
  const cursor = el.querySelector('line'), dot = el.querySelector('circle'), square = el.querySelector('rect');
  const label = () => select.options[select.selectedIndex].text;
  function draw() {
    const i = Number(slider.value)-1, k = Number(select.value), row = weeks[i];
    date.textContent = `${i+1} of 9  ·  ${row[0]}, 2025`;
    picks.textContent = percent(row[1]);
    benchmark.textContent = percent(row[k]);
    slider.setAttribute('aria-valuetext', date.textContent);
    cursor.setAttribute('x1', x(i));
    cursor.setAttribute('x2', x(i));
    dot.setAttribute('cx', x(i));
    dot.setAttribute('cy', y(row[1]));
    square.setAttribute('x', x(i)-4);
    square.setAttribute('y', y(row[k])-4);
    scores.forEach((item,j) => {
      item.querySelector('b').textContent = row[j+5].toFixed(1);
      item.querySelector('i').style.setProperty('--fraction', row[j+5]/10);
    });
    status.textContent = `Five picks ${picks.textContent}, ${label()} ${benchmark.textContent}`;
  }
  function compare() {
    el.querySelector('polyline:last-of-type').setAttribute('points', series(Number(select.value)));
    draw();
  }
  // The native range is the keyboard control. The plot also accepts a direct tap.
  const plot = el.querySelector('.week-plot');
  plot.addEventListener('click', event => {
    const matrix = plot.getScreenCTM();
    if (!matrix || matrix.a <= 0) return;
    const chartX = (event.clientX - matrix.e) / matrix.a;
    const nearest = Math.round((chartX - x(0)) / (x(1) - x(0)));
    slider.value = String(1 + Math.max(0, Math.min(weeks.length - 1, nearest)));
    draw();
  });
  select.addEventListener('change', compare);
  slider.addEventListener('input', draw);
  compare();
}

// F1 in percent. Only the first series reports standard deviations.
const f1 = [
  [['WangchanBERTa',87.11,2.02],['CNN-BiLSTM',77.96,1.92],['BiLSTM',76.82,1.37],['CNN',74.72,2.38],['GRU',64.10,8.82]],
  [['Fine-tuned GPT-4o',89.17],['GPT-4o',52.33],['GPT-4o-mini',31.11],['GPT-3.5 Turbo',14.63]]
];
function compareModels(el) {
  el.innerHTML = `
    <div id="paper-models" role="group" aria-label="Model family">
      <button type="button">Classifiers</button><button type="button">GPT models</button>
    </div>
    <div class="f1-rows" aria-live="polite" aria-atomic="true"></div>`;
  const buttons = el.querySelectorAll('button');
  function render(k) {
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed', i===k));
    el.querySelector('.f1-rows').innerHTML = `
      <p>${k ? 'F1 as reported for each model' : 'F1 · mean ± standard deviation over five runs'}</p>
      ${f1[k].map(([name,score,sd])=>`<div class="paper-row">${name}<b>${score.toFixed(2)}${sd ? ' ± '+sd.toFixed(2) : ''}%</b></div><i aria-hidden="true" style="--fraction:${score/100}"></i>`).join('')}`;
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>render(i)));
  render(0);
}

export function mount(details) {
  const view = details.querySelector('.paper-stage');
  if (details.dataset.paper === 'weeks') compareWeeks(view);
  else compareModels(view);
}

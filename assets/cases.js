// Local illustration only. Minutes from 30 June 00:00 ICT, amounts in satang.
;(()=>{
  const day=1440, order={ref:'A17',amount:482000,minute:1438};
  const samples={
    cutoff:[{ref:'A17',amount:482000,minute:day+2}],
    same:[{ref:'A17',amount:482000,minute:1439}],
    missing:[{ref:'A71',amount:482000,minute:day+2}],
    duplicate:[{ref:'A17',amount:482000,minute:day+1},{ref:'A17',amount:482000,minute:day+2}]
  };
  function assess(rows,extended){
    const hits=rows.filter(row=>row.ref===order.ref);
    if(!hits.length){
      if(!extended)return ['pending','June 30 only','No transfer for A17 appears in this file. What happens after midnight?',
        'The order arrived two minutes before the cutoff. Check the July 1 file before treating this as a missing payment.','July 1'];
      return ['review','Needs review','No A17 transfer in either file. The amount matches, but the bank reference is A71.',
        'Two different orders can have the same amount. Check the original transfer receipt for a reference error before linking these records.','A71'];
    }
    if(hits.length>1)return ['review','Needs review','Two transfers share the same reference and amount. Neither is selected.',
      'The first transfer is closer in time. That alone can’t tell us which entry belongs to the order. Compare the bank transaction IDs and receipts for both entries.','2 entries'];
    const hit=hits[0];
    if(hit.amount!==order.amount){
      const diff=hit.amount-order.amount, distance=Math.abs(diff)+' satang '+(diff<0?'short':'over');
      return ['review','Needs review','The reference matches. The transfer is '+distance+'.',
        'The order is for THB 4,820.00. This example compares whole satang, so even a one-satang difference goes to a reviewer. Check the receipt before linking the payment.', 'Check'];
    }
    const gap=hit.minute-order.minute;
    return ['candidate','One candidate','Reference and amount agree. The transfer arrived '+(gap===1?'one minute':gap+' minutes')+' after the order.',
      'A17 and THB 4,820.00 appear on both records. Check the original receipt and bank transaction ID before confirming the payment.','+'+gap+' min'];
  }
  function money(satang){
    return 'THB '+Math.floor(satang/100).toLocaleString('en-US')+'.'+String(satang%100).padStart(2,'0');
  }
  function bankRow(row){
    const clock=[Math.floor(row.minute/60)%24,row.minute%60].map(n=>String(n).padStart(2,'0')).join(':');
    const next=row.minute>=day;
    const line=document.createElement('div'),label=document.createElement('div');
    const ref=document.createElement('strong'),time=document.createElement('time'),amount=document.createElement('span');
    line.className='a17-row';
    ref.textContent='Transfer '+row.ref;
    time.dateTime=(next?'2026-07-01':'2026-06-30')+'T'+clock+':00+07:00';
    time.textContent=(next?'1 Jul':'30 Jun')+' · '+clock;
    amount.textContent=money(row.amount);
    label.append(ref,time);line.append(label,amount);
    return line;
  }
  document.querySelector('#project-info').addEventListener('click',event=>{
    const button=event.target.closest('.a17 button');
    if(!button)return;
    const box=button.closest('.a17'), get=selector=>box.querySelector(selector);
    const proof=get('.a17-proof'),detail=get('.a17-detail'),toggle=get('.a17-day');
    const adjust=button.hasAttribute('data-delta'), changeDay=button===toggle;
    const revealing=adjust||(button===proof&&detail.hidden);
    proof.setAttribute('aria-expanded',String(revealing));
    proof.textContent=revealing?'Hide evidence':'Review evidence';
    detail.hidden=!revealing;
    if(button===proof&&!revealing)return;
    const key=changeDay||revealing?box.dataset.scenario:button.dataset.case||'cutoff';
    const extended=changeDay?box.dataset.extended!=='true':
      revealing?box.dataset.extended==='true':key==='duplicate'||key==='missing';
    // Carry the edited transfer across day filters. Each new case starts clean.
    const delta=adjust?Number(button.dataset.delta):
      changeDay||revealing?Number(box.dataset.adjustment||0):0;
    box.dataset.adjustment=String(delta);
    const rows=samples[key].filter(row=>extended||row.minute<day)
      .map(row=>({...row,amount:row.amount+delta}));
    const [state,title,summary,reason,end]=assess(rows,extended);
    get('.a17-reason').textContent=reason;
    const canAdjust=rows.length===1&&rows[0].ref===order.ref;
    get('.a17-compare').hidden=!canAdjust;
    if(canAdjust){
      get('.a17-receipt output').textContent=money(rows[0].amount);
      for(const b of box.querySelectorAll('[data-delta]'))b.setAttribute('aria-pressed',String(Number(b.dataset.delta)===delta));
    }
    if(button===proof){
      detail.scrollIntoView({block:'nearest',behavior:motionOff()?'instant':'smooth'});
      return;
    }
    box.dataset.scenario=key;
    box.dataset.extended=String(extended);
    box.dataset.outcome=state;
    for(const b of box.querySelectorAll('[data-case]'))b.setAttribute('aria-pressed',String(b.dataset.case===key));
    toggle.textContent=extended?'Show June 30 only':'Include July 1';
    get('.a17-source span').textContent=extended?'June 30 + July 1':'June 30';
    get('.a17-times span:nth-child(2)').textContent=key==='same'?'23:59':'00:00';
    get('.a17-end').textContent=end;
    get('.a17-bank').replaceChildren(...rows.map(bankRow));
    get('.a17-verdict strong').textContent=title;
    get('.a17-verdict span').textContent=summary;
  });
})();

// The dialog clones fresh markup each time a project opens.
document.getElementById('project-info').addEventListener('click',event=>{
  const choice=event.target.closest('.plc-trace [data-signal]');
  if(!choice||choice.getAttribute('aria-pressed')==='true')return;
  const trace=choice.closest('.plc-trace'), state=choice.dataset.signal;
  trace.dataset.state=state;
  for(const btn of trace.querySelectorAll('[data-signal]'))btn.setAttribute('aria-pressed',String(btn===choice));
  for(const note of trace.querySelectorAll('[data-reading]'))note.hidden=note.dataset.reading!==state;
  const packet=trace.querySelector('.plc-packet');
  for(const animation of packet.getAnimations?.()||[])animation.cancel();
  if(!motionOff()&&packet.animate){
    packet.animate([{strokeDashoffset:0,opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.88},{strokeDashoffset:-96,opacity:0}],{duration:510,easing:'ease-in-out'});
  }
});
document.documentElement.classList.add('cases-ready');

// Illustrative records only. The three clues follow the diagram from left to right.
const samples={
  'p-sales-reports':[
    'Where did Tuesday’s report go?',
    'The shop returned orders for Tuesday. The report wasn’t empty.',
    'The retry ran just after midnight. It used Wednesday’s date for the filename.',
    'The folder has a Wednesday file. Open it and the orders are all from Tuesday.',
    'I’d name the file for the sales day. A late retry should still produce Tuesday’s file.'
  ],
  'p-request-tracking':[
    '“Is my request done yet?”',
    'The message arrived in a new chat. There’s no ticket number in the conversation.',
    'Two tickets belong to this person. One is open and the other is closed.',
    '“Done” would be true for just one of the two requests.',
    'I’d ask which ticket they mean before giving a status. The newest one could be the wrong one.'
  ],
  'p-election-ocr':[
    'All the rows are there. Why is the total off by six?',
    'A crease runs through the last digit of a handwritten count.',
    'The digits read as 27. The same count written out in Thai says twenty-one.',
    'The table contains 27. The row count passes because the cell has a value.',
    'I’d send that crop for review. The six-vote gap points to a cell, but it can’t tell us which reading is right.'
  ],
  'p-fahmai':[
    'Is the branch open on Sunday?',
    'The customer names a real branch in the fictional store directory.',
    'Its listing gives opening hours for Monday through Saturday. Sunday is missing.',
    'Two choices sound plausible. “Closed” makes a claim the listing never makes.',
    'I’d choose “not enough information.” The question is about the store, so it still belongs in scope.'
  ],
  'p-thaisarc':[
    'Did the model recognize sarcasm or remember a quote?',
    'Two outlets ran the same quote. Only the punctuation differs.',
    'The annotators gave both headlines the same label.',
    'One version was in training and the other was in the test set.',
    'I’d keep both versions in the same split and run the comparison again.'
  ],
  'p-stock-selection':[
    'Could Monday’s ranking use this headline?',
    'The study freezes its sample list on Monday morning.',
    'The news agent cites a story first published on Tuesday.',
    'Replaying the ranking with that story moves a stock from sixth to fifth.',
    'I’d rerun the ranking with only the news available by Monday’s cutoff. The later story changes who makes the list.'
  ],
  'p-plc-batteries':[
    'Three alerts. How many separate warnings?',
    'Three consecutive readings show the low-battery flag.',
    'All three readings came from the same controller.',
    'The history shows one change from normal to low. The flag stayed low.',
    'I’d show one open warning and keep all three readings in its history.'
  ],
  'p-suggestions':[
    'Which team should read this suggestion?',
    '“Maintenance fixed the label printer. Could we add a label check to the packing checklist?”',
    'The first sentence describes a finished repair. The second asks for a process change.',
    'The packing team owns the checklist. Maintenance owns the repair.',
    'I’d route this to packing. The first department mentioned has already done its part.'
  ],
  'p-co2-forecast':[
    'Why did CO₂ use fall short of the forecast?',
    'The previous two shifts each ran for eight hours.',
    'The estimate for the next shift assumes another eight hours of production.',
    'The line ran for six hours. CO₂ use was 25% below the estimate.',
    'Six hours is 75% of the planned run. I’d compare use per running hour before changing the model.'
  ],
  'p-production-costs':[
    'CO₂ spending rose by 20%. Did each bottle cost more?',
    'The line filled 1,200 bottles this week, up from 1,000.',
    'CO₂ cost for the same run rose from THB 100 to THB 120.',
    'Both totals grew by a fifth. The chart looks different when you divide cost by output.',
    'The CO₂ cost stayed at THB 0.10 per bottle. The higher total came from filling more bottles.'
  ],
  'p-streaming':[
    'Which five-minute window gets this page view?',
    'The visit happened at 09:59. The event reached Kafka at 10:01.',
    'The regional lookup matched. The query grouped visits by their arrival time.',
    'The view appears in the 10:00 window, two minutes after the user visited.',
    'For a chart of visit times, I’d count it in 09:55–10:00 and allow late events to update that window.'
  ],
  'p-forecasting':[
    'Which price belongs next to the forecast?',
    'The observed price changes between 10:00 and 10:05.',
    'At 10:00 the model predicts the price for 10:05.',
    'The error report joins on the time the forecast was made. It picks the 10:00 price.',
    'I’d compare the prediction with the 10:05 price. I’d keep 10:00 as the time the model made its call.'
  ],
  'p-image-classification':[
    'What if the model learned the backdrop?',
    'Many training photos of one person come from the same press conference.',
    'A Grad-CAM heatmap highlights the banner behind the speaker.',
    'The model gets the familiar setting right but misses a photo taken outdoors.',
    'I’d test the same photo with the banner cropped out. That tests whether the banner actually affects the prediction.'
  ],
  'p-dosing':[
    'Can this screen still say “Live”?',
    'At 14:20, the panel shows the same reading as it did five minutes ago.',
    'The latest update received from the controller is stamped 14:15.',
    'A flat line could mean a steady reading or a gap in the updates.',
    'I’d put the time of the last reading next to its value. The panel can’t confirm the current state.'
  ],
  'p-rfid':[
    'Two taps, one visit. How many forms?',
    'The same card was tapped twice, a second apart.',
    'The first tap created a queue number. The printer is still finishing the form.',
    'The separate results app has no role in deciding whether a form needs reprinting.',
    'I’d show the existing queue number and offer a reprint. A second tap alone shouldn’t create another visit.'
  ]
};

export function caseTrace(id,chart,toggle,buttons,panels){
  const [question,...answers]=samples[id];
  const outcome=answers.pop(),seen=new Set();
  const original=Array.from(panels,p=>p.textContent);
  const header=chart.querySelector('#wf-sample'), list=chart.querySelector('ol');
  const label=toggle.querySelector('span');
  const footer=document.createElement('div'), response=document.createElement('div');
  footer.className='wf-result';
  footer.dataset.answer=outcome;
  footer.hidden=true;
  response.setAttribute('role','status');
  footer.append(response);
  chart.append(footer);
  header.querySelector('span').textContent=question;
  let active=false;
  function see(i){
    if(!active||seen.has(i))return;
    seen.add(i);
    buttons[i].classList.add('wf-checked');
    const left=Array.from(buttons, (button,k)=>!seen.has(k)&&button.querySelector('.wf-name').textContent).filter(Boolean);
    response.textContent=left.length?'Check '+left.join(' and ')+' to complete the case.':outcome;
    if(!left.length)footer.classList.add('wf-solved');
  }
  function flip(){
    active=!active;
    toggle.setAttribute('aria-expanded',String(active));
    label.textContent=active?'Back to workflow':'Trace a case';
    header.hidden=footer.hidden=!active;
    chart.classList.toggle('tracing',active);
    list.setAttribute('aria-label',active?'Fictional case. '+question:'Workflow steps');
    panels.forEach((panel,i)=>{
      panel.textContent=active?answers[i]:original[i];
      if(panel.tabIndex===0)see(i);
    });
  }
  return {flip,see};
}

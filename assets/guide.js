// Three stops per route. Project links reuse the archive, so the visitor's filters survive.
const paths={
  ai:['AI Engineering','Where does the answer come from?',[
    ['Read the ticket','I use the ticket API for status questions. A language model doesn’t get to guess the answer.','request-tracking'],
    ['Check the source','Take a page out of a sample manual. See which questions still have a supported answer.','lab:rag'],
    ['Look for disagreement','Follow two independent checks on a payment. Decide whether the records belong together.','lab:agents']
  ]],
  fde:['Forward deployed engineering','Start at the branch desk.',[
    ['Sit with the reviewer','We went through buyback records alongside bank files to see which exceptions needed a second look.','reconciliation'],
    ['Recreate an exception','Widen the date range by one day. What evidence would you ask for before closing the case?','lab:reconciliation'],
    ['Make it easy to follow up','The ticket desk gives a request an owner. Staff can check where it stands without starting over.','request-tracking']
  ]],
  plant:['Industrial automation','From a signal to a maintenance decision.',[
    ['Tune the loop','Compare overshoot and settling time on a model of a ball and beam.','lab:control'],
    ['Move a reading','Follow a flare gas reading from a remote tank to the operators’ dashboard.','flare'],
    ['Plan the repair','Find the controller with a failing battery before the next maintenance window.','plc-batteries']
  ]],
  data:['Data Science','Choose what to measure.',[
    ['Pick the clock','A late event changes the count. Compare the time of measurement with the time of arrival.','lab:pipeline'],
    ['Forecast demand','Production plans shape how much CO₂ the brewery will need.','co2-forecast'],
    ['Read the results','Inspect nine weeks of returns and compare Thai language models under their own evaluation protocols.','#research']
  ]],
  lead:['Technical Leadership','Where does the team need a decision?',[
    ['Set priorities','I work with AI, data and software colleagues to decide what to build and which cases to test first.','#experience'],
    ['Define the handoff','Look at how a request moves from the person who raised it to the colleague who can act on it.','request-tracking'],
    ['Keep a person in the loop','Two transfers look alike. Decide what the software can rule out and what still needs a reviewer.','lab:agents']
  ]]
};
export function present(target,key,{$btn,project,arrow}){
  const [topic,heading,steps]=paths[key];
  target.innerHTML='<small>'+topic+'</small><h3>'+heading+'</h3><ol>'+steps.map(([title,body,link],i)=>{
    const content='<b>0'+(i+1)+'</b><strong>'+title+'</strong><span>'+body+'</span>';
    const el=link.startsWith('lab:')?$btn(link.slice(4),content+arrow):link.startsWith('#')?
      '<a href="'+link+'">'+content+arrow+'</a>':project(link,content);
    return '<li>'+el+'</li>';
  }).join('')+'</ol>';
}

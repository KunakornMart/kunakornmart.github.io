// Points on the full, stationary illustration. The animation can have a
// different pose, so the coordinates never depend on its last decoded frame.
const stops={
  ledger:[
    ['Order',.32,.45,'The order is dated 30 June. A report for that day alone cannot tell you whether the bank credited the transfer.'],
    ['Credit',.55,.36,'00:02 is only four minutes later. Compare the full timestamps before deciding that two records are unrelated.'],
    ['Amount',.56,.51,'Equal amounts can occur on several orders. I’d look for a unique reference and check for a second credit.']
  ],
  workspace:[
    ['Queue',.31,.48,'A request needs an owner. The queue shows colleagues who can pick it up.'],
    ['Status',.56,.40,'The browser and chat assistant both read ticket status from the same service.'],
    ['Ticket',.70,.44,'A short ticket number lets a colleague ask a precise question in chat. The service still needs to check who can see the record.']
  ],
  arm:[
    ['Gripper',.36,.32,'What confirms the pickup? A command to close the gripper only tells you what the controller asked for.'],
    ['Conveyor',.27,.55,'The belt can keep moving while a pickup fails. Compare the count at each end of the line.'],
    ['Joint',.64,.29,'If the gripper misses by a few centimetres, I’d check when the belt started moving.']
  ],
  core:[
    ['Silicon',.50,.37,'A fast chip helps, but a reviewer waits for the whole answer. I’d time retrieval and generation separately.'],
    ['Memory',.68,.43,'The model shares memory with the conversation. Longer prompts leave less room for simultaneous requests.'],
    ['Contacts',.44,.77,'The gold pins connect the package to the board. Moving data can take longer than computing the result.']
  ],
  agents:[
    ['Signal',.91,.49,'A story published on Tuesday can’t explain a pick made on Monday. I’d check the publication time first.'],
    ['Network',.5,.49,'Several agents can agree because they read the same data. I want to see the evidence behind each vote.'],
    ['Orbit',.30,.22,'The agents revisit the same question every week. Keeping a cutoff makes each decision easier to check later.']
  ],
  stack:[
    ['Switches',.34,.40,'An app can be up while its database is out of reach. Test the connection from the machine that runs the app.'],
    ['Cooling',.46,.53,'Short tests can miss a drop in performance under sustained load. I’d watch response time as the machine warms up.'],
    ['Storage',.50,.73,'If an import runs twice, a reviewer should still see one payment. That starts with how the record is identified.']
  ],
  brew:[
    ['Bottles',.38,.62,'A gap here can start further up the line. I’d line up the alarms by time to find the first stop.'],
    ['Vessels',.50,.34,'Two tanks, two level readings. Can the operator tell which tank the chart is showing?'],
    ['Panel',.74,.5,'Which controller raised the warning, and when? Those are the first two things I’d put on the panel.']
  ],
  iot:[
    ['Gauge',.44,.43,'The dial gives one reading. A timestamp lets an operator compare it with the last shift.'],
    ['Pipe',.60,.66,'A reading only makes sense with its location and units. Even two points on the same pipe can differ.'],
    ['Trend',.67,.35,'A signal that goes quiet can look steady. Show the last update time so the operator can spot stale data.']
  ],
  vision:[
    ['Lens',.36,.38,'For the planned pilot, I want to compare the same scene in daylight and low light.'],
    ['Mount',.55,.50,'A small change in camera angle can put part of the scene behind an obstruction. I’d test that before tuning the model.'],
    ['Base',.45,.63,'If the camera moves, an area marked on the original image may no longer line up. The pilot needs a way to check that.']
  ]
};

export function createInspection({studio,panel,source,motionOff,locate}){
  const plane=document.createElement('div');
  plane.className='optic';
  plane.tabIndex=0;
  plane.setAttribute('role','group');
  plane.setAttribute('aria-label','2× magnifier. Drag or use the arrow keys to move. Home returns to the first detail.');
  const glass=document.createElement('canvas');
  glass.className='optic-glass';
  glass.setAttribute('aria-hidden','true');
  const pen=glass.getContext('2d');
  if(!pen)throw new Error('Canvas unavailable');
  const note=panel.querySelector('p');
  const buttons=[...panel.querySelectorAll('button')];
  let refs,image,frame=0,tween,drag,box,revision=0;
  let x=.5,y=.5;
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const enqueue=()=>{if(image&&!frame)frame=requestAnimationFrame(paint)};
  function measure(){
    const w=studio.clientWidth,h=studio.clientHeight;
    if(!image||!w||!h)return;
    const iw=image.naturalWidth||image.width,ih=image.naturalHeight||image.height;
    const scale=Math.min(w/iw,h/ih);
    const width=iw*scale,height=ih*scale;
    const size=Math.min(224,Math.round(Math.min(w,h)*.455));
    box={width,height,w,h,left:(w-width)/2,top:(h-height)/2,size};
    Object.assign(plane.style,{left:studio.offsetLeft+'px',top:studio.offsetTop+'px',width:w+'px',height:h+'px'});
    glass.style.width=size+'px';
    const px=Math.round(size*Math.min(2,devicePixelRatio||1));
    if(glass.width!==px)glass.width=glass.height=px;
    // Resizing clears the backing store. Paint before the next composite.
    cancelAnimationFrame(frame);
    paint(performance.now());
  }
  // Only the small circular crop needs repainting. The full image stays put.
  function paint(now){
    frame=0;
    if(!image||!box)return;
    if(tween){
      const t=motionOff()?1:clamp((now-tween.start)/330,0,1);
      x=tween.tx+(tween.x-tween.tx)*(1-t)**3;
      y=tween.ty+(tween.y-tween.ty)*(1-t)**3;
      if(t<1)enqueue();else tween=null;
    }
    const {w,h,left,top,width,height,size}=box,r=size/2;
    const cx=clamp(left+x*width,r+7,w-r-7),cy=clamp(top+y*height,r+7,h-r-7);
    const k=glass.width/size;
    glass.style.transform='translate3d('+(cx-r)+'px,'+(cy-r)+'px,0)';
    pen.setTransform(k,0,0,k,0,0);
    pen.clearRect(0,0,size,size);
    pen.drawImage(image,r-x*width*2,r-y*height*2,width*2,height*2);
    const tint=pen.createLinearGradient(0,0,size*.65,size);
    tint.addColorStop(0,'#d4edff70');tint.addColorStop(.42,'#cceaff00');tint.addColorStop(1,'#0b34743d');
    pen.fillStyle=tint;
    pen.fillRect(0,0,size,size);
    pen.translate(r,r);
    for(let i=0;i<40;i++){
      pen.fillStyle=i%10?'#e5f4ffb0':'#ffcf80';
      if(i%10)pen.fillRect(-.5,4-r,1,3);
      else pen.fillRect(-1,3-r,2,9);
      pen.rotate(Math.PI/20);
    }
  }
  function select(index,animate=true){
    const [,tx,ty,text]=refs[index];
    for(const [i,b] of buttons.entries())b.setAttribute('aria-pressed',String(i===index));
    note.textContent=text;
    locate(index);
    if(animate&&!motionOff())tween={x,y,tx,ty,start:performance.now()};
    else {tween=null;x=tx;y=ty}
    enqueue();
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
  function move(u,v){
    tween=null;
    x=clamp(u,0,1);y=clamp(v,0,1);
    for(const b of buttons)if(b.getAttribute('aria-pressed')==='true')b.setAttribute('aria-pressed','false');
    const hint='Move the lens over the illustration, or pick a detail above to jump to it.';
    if(note.textContent!==hint){note.textContent=hint;locate(-1)}
    enqueue();
  }
  plane.addEventListener('pointerdown',e=>{
    if(!box||e.button!==0||!e.isPrimary)return;
    const rect=plane.getBoundingClientRect();
    drag={id:e.pointerId,left:rect.left+box.left,top:rect.top+box.top};
    plane.setPointerCapture(e.pointerId);
    pan(e);
  });
  function pan(e){
    if(drag?.id===e.pointerId)move((e.clientX-drag.left)/box.width,(e.clientY-drag.top)/box.height);
  }
  plane.addEventListener('pointermove',pan);
  plane.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null});
  plane.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return;
    const delta=e.shiftKey ? .1 : .035;
    switch(e.key){
      case 'Home':select(0);break;
      case 'ArrowUp':move(x,y-delta);break;
      case 'ArrowDown':move(x,y+delta);break;
      case 'ArrowRight':move(x+delta,y);break;
      case 'ArrowLeft':move(x-delta,y);break;
      default:return;
    }
    e.preventDefault();e.stopPropagation();
  });
  const observer=window.ResizeObserver&&new ResizeObserver(measure);
  function clear(){
    revision++;
    cancelAnimationFrame(frame);frame=0;
    observer?.disconnect();
    window.removeEventListener('resize',measure);
    plane.remove();
    plane.replaceChildren();
    glass.width=glass.height=1;
    image=box=drag=tween=null;
  }
  async function show(name,stop=0){
    clear();
    const id=revision;
    refs=stops[name];
    buttons.forEach((b,i)=>{b.textContent=refs[i][0]});
    select(stop,false);
    const result=await source(name);
    if(id!==revision)return;
    image=result;
    image.className='optic-still';
    image.setAttribute('aria-hidden','true');
    plane.replaceChildren(image,glass);
    studio.before(plane);
    measure();
    if(observer)observer.observe(studio);
    else window.addEventListener('resize',measure);
  }
  return {show,clear};
}

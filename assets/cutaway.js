// Orthographic studio. Model coordinates are millimetres on a 240 × 184 carrier.
// No background render loop. Paint on a new pose and sleep between interactions.
const tau=Math.PI*2;
const ink='#89c1ff', frost='#e3f6ff', amber='#ffce73',cyan='#6cf0da';
function draw(ctx,scene,yaw,spread,wire){
  const c=Math.cos(yaw),s=Math.sin(yaw),sin=.58,cos=Math.sqrt(1-sin*sin);
  const point=(x,y,z)=>[c*x-s*y,(s*x+c*y)*sin-z*cos+37];
  const colour=(a,b,w=240)=>{
    const grad=ctx.createLinearGradient(-w/2,-42,w/2,42);
    grad.addColorStop(0,a);grad.addColorStop(1,b);return grad;
  };
  function line(pts,stroke,width=1,fill=null){
    ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function dot(x,y,r,color){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=color;ctx.fill();
  }
  function face(z,fn){
    ctx.save();
    ctx.transform(c,s*sin,-s,c*sin,0,37-z*cos);
    fn();
    ctx.restore();
  }
  const corners=(w,d,r)=>[[-w+r,-d],[w-r,-d],[w,-d+r],[w,d-r],[w-r,d],[-w+r,d],[-w,d-r],[-w,-d+r]];
  function slab(z,h,w,d,fill,edge,bevel=10,x=0,y=0,shrink=0,metal=false){
    const outer=corners(w,d,bevel).map(([a,b])=>point(a+x,b+y,z));
    const top=corners(w-shrink,d-shrink,bevel).map(([a,b])=>point(a+x,b+y,z+h));
    for(let i=0;i<8;i++){
      const j=(i+1)%8;
      if(!wire&&outer[i][0]<outer[j][0])continue;
      const light=i%2===1;
      const shade=metal?(light?'#ffdd7e':i%4?'#7b4413':'#c38126'):(light?'#527fc1':i%4?'#11294f':'#183d7b');
      line([outer[i],outer[j],top[j],top[i]],wire?ink:edge,.7,wire?'#1c64b33a':shade);
      if(!metal&&h>5&&outer[i][0]-outer[j][0]>48){
        const ticks=Math.round((outer[i][0]-outer[j][0])/4);
        for(let k=2;k<ticks-1;k++){
          const u=k/ticks;
          const a=outer[i][0]*(1-u)+outer[j][0]*u,b=outer[i][1]*(1-u)+outer[j][1]*u;
          line([[a,b-2],[a,b-h*cos+1]],k%9===1?amber:'#091930',1.6);
        }
      }
    }
    line(top,wire?ink:edge,1.35,wire?'#092950a0':fill);
  }
  const rect=(x,y,w,h,fill)=>{ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)};
  const label=(v,x,y,sz=10,col=frost)=>{
    ctx.font='700 '+sz+'px Mono, monospace';ctx.fillStyle=col;ctx.fillText(v,x,y);
  };
  function contacts(){
    for(let side=0;side<4;side++){
      ctx.save();ctx.rotate(Math.PI*side/2);
      const y=side%2?114:86;
      for(let x=-62;x<63;x+=4)rect(x,y-6,1.9,5,x%12===2?frost:'#dcab56');
      ctx.restore();
    }
    for(let x of [-104,104])for(let y of [-76,76]){
      dot(x,y,5,'#061124');dot(x,y,3.7,ink);dot(x,y,2,'#091938');
    }
  }
  function wires(){
    for(let side=0;side<4;side++){
      ctx.save();ctx.rotate(Math.PI*side/2);
      for(let i=0;i<11;i++){
        const x=i*6-30,l=side%2?97:74,shift=i<5?-13:13;
        line([[x,22],[x,41+i%3*3],[x+shift,55+i%3*3],[x+shift,l]],i%5?'#618eba':'#96e0ff',1);
        dot(x+shift,l,1.6,i%5?ink:amber);
      }
      ctx.restore();
    }
  }
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  // A fixed reference ring makes depth legible even when the assembly turns.
  face(-18,()=>{
    for(const r of [153,171,180]){
      ctx.beginPath();ctx.arc(0,0,r,0,tau);
      ctx.setLineDash(r===171?[1,7]:[44,5,3,6]);ctx.lineWidth=r===171?4:1;
      ctx.strokeStyle=r===171?'#76b0ef89':'#649ad357';ctx.stroke();
    }
    ctx.setLineDash([]);
    const shadow=ctx.createRadialGradient(0,0,35,0,0,147);
    shadow.addColorStop(0,'#010611e3');shadow.addColorStop(1,'#01061100');
    dot(0,0,150,shadow);
  });
  slab(-7,11,123,95,colour('#203459','#091830'),ink,13);
  slab(4,3,122,94,'#1555ad','#82d9ff',13);
  const mid=19+spread*19,top=mid+22+spread*24;
  // The light guides stay attached through the entire explosion.
  for(let x of [-103,103])for(let y of [-75,75]){
    line([point(x,y,7),point(x,y,top)],'#8ec7fb70',1.2);
    const [a,b]=point(x,y,mid*.65);dot(a,b,1.8,amber);
  }
  slab(mid-7,7,119,91,colour('#26529a','#0a254d'),'#579cff',10);
  face(mid,()=>{contacts();wires()});
  slab(top-6,6,120,92,colour('#254b8fee','#061531f8'),frost);
  face(top,()=>{
    contacts();
    line(corners(96,69,7),'#72baff80',1,'#0a1b35a8');
    if(scene===0){
      // Bank statement and transfer reference, two independent sources.
      for(const [x,col] of [[-87,ink],[4,cyan]]){
        rect(x,-58,82,111,'#122f58');rect(x,-58,82,3,col);
        label(x<0?'ORDER':'CREDIT',x+6,-39,10,col);
        label(x<0?'23:58':'00:02',x+6,-15,19);
        for(let j=0;j<3;j++)rect(x+7,13+j*10,58-j*7,2,col+'85');
      }
    }else if(scene===1){
      rect(-89,-59,178,22,'#315b9a');
      for(let i=0;i<3;i++)dot(i*9-79,-48,2.8,[amber,frost,cyan][i]);
      rect(-88,-32,40,88,'#133464');
      for(let j=0;j<5;j++)rect(-84,-25+j*16,25,3,ink);
      for(let i=0;i<3;i++){
        const y=i*30-30;
        rect(-43,y,131,25,i===1?'#244681':'#173564');
        dot(-31,y+12,3.5,[amber,cyan,ink][i]);
        rect(-20,y+8,49+i*11,3,frost);rect(-20,y+15,35+i*6,2,ink);
        line([[68,y+12],[72,y+16],[80,y+7]],cyan,2.5);
      }
    }else if(scene===2){
      wires();
    }else if(scene===3){
      for(let j=0;j<4;j++){
        const v=j*32-48;
        for(let i=0;i<5;i++){
          const x=i*36-73;
          line([[x-12,v],[x+13,v]],ink,1.5);
          rect(x-9,v-9,18,18,(i+j)%6?'#386abe':amber);
          rect(x-6,v-5,10,2,frost);
        }
      }
    }else if(scene===4){
      for(let j=0;j<8;j++)line([[-89,j*15-54],[89,j*15-54]],'#29476b');
      const samples=Array.from({length:88},(_,i)=>[2*i-88,Math.sin(i/10)*13+Math.sin(i/4)*5+(i<38?23:-17)]);
      line(samples,cyan,3);dot(...samples[38],5,amber);
      label('MQTT',-83,-34,13);label('01 / 08',20,51,12,ink);
    }else if(scene===5){
      for(let i=0;i<6;i++){
        const x=i*30-88;
        rect(x,-56,25,112,'#204982');rect(x,-50,25,18,i?ink:amber);
        for(let j=0;j<7;j++){dot(x+7,j*10-23,2,j%4?cyan:amber);rect(x+12,j*10-24,9,2,ink)}
      }
    }else{
      for(let i=0;i<3;i++){
        const y=i*40-57;
        rect(-86,y,172,33,'#284e87');
        for(let j=0;j<12;j++)rect(-77+j*9,y+5,6,22,'#061833');
        for(let j=0;j<4;j++)dot(42+j*10,y+16,3,j===2?amber:cyan);
      }
    }
  });
  if(scene===0){
    slab(top+2,14,49,23,colour('#fff3b2','#e09926',73),'#ffe793',4,3,28,5,true);
    face(top+16,()=>{label('Au',-24,35,18,'#79501c');label('999',5,34,12,'#916629')});
  }else if(scene===1){
    slab(top+12+spread*8,3,40,17,'#195acd','#8ccaff',4,63,39);
    face(top+15+spread*8,()=>label('TKT 024',36,43,12));
  }else if(scene===2){
    slab(top,10,43,43,colour('#3674c9','#07132b',72),frost,6);
    face(top+10,()=>label('AI',-22,13,35));
  }
  ctx.restore();
}

export function mount(canvas,quiet,initial){
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('No 2D context');
  let scene=initial,yaw=-.58,angle=yaw,open=false,spread=0,visible=false,frame=0,prev=0,drag;
  function paint(){
    const w=canvas.width,h=canvas.height;
    const k=Math.min(w/386,h/362);
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
    ctx.setTransform(k,0,0,k,w/2,h*.47);
    draw(ctx,scene,yaw,spread,document.documentElement.classList.contains('drafting'));
  }
  const allowed=()=>visible&&!document.hidden&&!document.querySelector('dialog[open]');
  function update(t){
    frame=0;
    if(!allowed())return;
    const dt=Math.min(64,t-prev||16);
    prev=t;
    const a=quiet()?1:1-Math.exp(-dt/(drag?26:78));
    yaw+=(angle-yaw)*a;spread+=(Number(open)-spread)*a;
    const done=Math.abs(angle-yaw)<.001&&Math.abs(Number(open)-spread)<.003;
    if(done){yaw=angle;spread=Number(open)}
    paint();
    if(!done)frame=requestAnimationFrame(update);
  }
  function refresh(){
    if(!frame&&allowed()){prev=performance.now()-16;frame=requestAnimationFrame(update)}
  }
  function size(){
    const dpr=Math.min(2,devicePixelRatio||1);
    if(!canvas.clientWidth)return;
    canvas.width=Math.round(canvas.clientWidth*dpr);
    canvas.height=Math.round(canvas.clientHeight*dpr);
    refresh();
  }
  if('ResizeObserver' in window)new ResizeObserver(size).observe(canvas);
  else addEventListener('resize',size);
  size();
  let first=true;
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{
    visible=e.isIntersecting;
    if(visible&&first&&!quiet()){yaw-=.39;spread=1;first=false}
    refresh();
  }).observe(canvas);else{visible=true;refresh()}
  document.addEventListener('visibilitychange',refresh);
  for(const dialog of document.querySelectorAll('dialog'))new MutationObserver(refresh).observe(dialog,{attributeFilter:['open']});
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,angle};canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id===e.pointerId){angle=drag.angle+(e.clientX-drag.x)*tau/canvas.clientWidth;refresh()}
  });
  for(const event of ['lostpointercapture','pointercancel','pointerup'])canvas.addEventListener(event,e=>{
    if(e.pointerId===drag?.id)drag=null;
  });
  return {refresh,show(next){scene=next;angle=Math.round(angle/tau)*tau-.58;if(!quiet()){yaw-=.12;spread=open ? .6 : .48}refresh()},
    turn(){angle+=Math.PI/4;refresh()},separate(){open=!open;refresh();return open}};
}

// The full-size scene viewer and the loupe use the same zero pose.
export function renderFrame(ctx,name,index){
  const {width:w,height:h}=ctx.canvas,t=index/135;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,w,h);
  const k=Math.min(w/354,h/346);
  ctx.setTransform(k,0,0,k,w/2,h*.45);
  draw(ctx,name==='ledger'?0:1,-.58+.46*Math.sin(t*tau),.11+.86*(1-Math.cos(t*tau))*.5,false);
  ctx.resetTransform();
}

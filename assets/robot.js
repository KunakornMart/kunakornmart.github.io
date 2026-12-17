// An illustrative cell in local units. Each timeline position is a pure
// sample, so scrubbing backward produces exactly the same tool pose.
const {cos,sin,sqrt,hypot,PI}=Math, rad=PI/180;
const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,u)=>a+(b-a)*u;
function ease(t,a,b){
  const u=limit((t-a)/(b-a),0,1);
  return u*u*u*(10+u*(6*u-15));
}
const add=(p,v,k=1)=>p.map((x,i)=>x+k*v[i]);
const between=(a,b,u)=>a.map((x,i)=>mix(x,b[i],u));
const pickup=[-1.43,-.34,.57],drop=[-.36,1.13,.57],base=[1.2,-.48,.96];
const upper=1.58,lower=1.72;
const axes=[
  ['Base',-4,48,3],
  ['Shoulder',48,65,55],
  ['Elbow',52,67,54]
];
const checkpoint=32;
const times=[0,22,checkpoint,54,78,100];
const channels=[
  ['Close request',22,78],
  ['Grip confirmed',30,81],
  ['Tray occupied',77,101]
];

export function sample(progress,miss){
  const t=limit(progress,0,miss?checkpoint:100);
  let stage=0;
  while(times[stage+1]<=t)stage++;
  const tool=between(pickup,drop,ease(t,44,66)-ease(t,91,100));
  tool[2]+=.93*(1-ease(t,6,22)+ease(t,32,46)-ease(t,65,77)+ease(t,85,97));
  const grip=ease(t,22,30)-ease(t,78,85);
  const held=!miss&&t>=30&&t<81;
  const part=held?tool.slice():(t<30||miss?pickup:drop).slice();
  part[1]+=1.05*(1-ease(t,0,14));
  if(miss)part[1]-=.68*ease(t,9,20);
  const wrist=add(tool,[0,0,.78]);
  // Solve the two link lengths in the vertical plane through the wrist.
  const [x,y,z]=add(wrist,base,-1),r=hypot(x,y),d=hypot(r,z);
  const along=(upper*upper-lower*lower+d*d)/(2*d),rise=sqrt(Math.max(0,upper*upper-along*along));
  const reach=(along*r-rise*z)/d;
  const elbow=add(base,[reach*x/r,reach*y/r,(along*z+rise*r)/d]);
  const axis=[y/r,-x/r,0];
  const bits=channels.map(([,start,end],i)=>t>=start&&t<end&&(!miss||!i));
  return {t,stage,tool,wrist,elbow,axis,part,grip,held,bits,stopped:miss&&t===checkpoint};
}

// Free pose is a separate forward-kinematics exercise. Its small range
// keeps the open tool above the stock and within the camera envelope.
function bounded(angles){
  return axes.map(([,min,max,home],i)=>limit(Number.isFinite(angles[i])?angles[i]:home,min,max));
}
export function pose(angles=[]){
  const [spin,lift,bend]=bounded(angles).map(x=>x*rad);
  const axis=[sin(spin),cos(spin),0], reach=[-axis[1],axis[0],0];
  function extend(start,length,elevation){
    const point=add(start,reach,length*cos(elevation));
    point[2]+=length*sin(elevation);
    return point;
  }
  const elbow=extend(base,upper,lift),wrist=extend(elbow,lower,lift-bend);
  return {axis,elbow,wrist,tool:add(wrist,[0,0,-.78]),manual:true,stopped:false,
    grip:0,part:pickup.slice(),bits:[false,false,false]};
}

const maxPoses=5, traceSteps=12;
// Both examples stay in free pose with the jaws open. Each joint moves
// through the same limits used by the sliders and shared links.
export function pathExamples(){
  return [
    {name:'My path',poses:[]},
    {name:'Sweep',poses:[[-4,48,67],[12,58,58],[31,60,56],[48,48,65]]},
    {name:'Lift',poses:[[3,48,67],[3,65,54],[45,65,54],[45,48,67]]}
  ];
}
const pathPrefix='#robot-lab?path=';
const pathHash=points=>pathPrefix+points.map(p=>p.join(',')).join('~');
// Only bounded integer joint positions are shareable. Never execute motion
// from a URL. A visitor must explicitly play or step through a loaded path.
export function decodePath(hash){
  if(!hash.startsWith(pathPrefix)||hash.length>80)return null;
  const parts=hash.slice(pathPrefix.length).split('~');
  if(parts.length<2||parts.length>maxPoses)return null;
  const result=[];
  for(const part of parts){
    if(!/^-?\d{1,2},\d{2},\d{2}$/.test(part))return null;
    const values=part.split(',').map(Number);
    if(values.some((n,i)=>n<axes[i][1]||n>axes[i][2]))return null;
    if(result.length&&result.at(-1).every((n,i)=>n===values[i]))return null;
    result.push(values);
  }
  return result;
}
const travel=(a,b)=>Math.max(...a.map((x,k)=>Math.abs(x-b[k])));
// Interpolate joint angles and solve the rigid links again on each frame.
// The quintic timing curve comes to rest at every recorded waypoint.
export function teachPath(saved){
  if(saved.length<2||saved.length>maxPoses)throw new RangeError('Record two to five poses.');
  const points=saved.map(bounded), times=[0], trace=[pose(points[0]).tool];
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i];
    times.push(times[i-1]+Math.max(750,travel(a,b)*34));
    // Cache the spatial path only when the recorded poses change.
    for(let j=1;j<=traceSteps;j++)trace.push(pose(between(a,b,j/traceSteps)).tool);
  }
  const duration=times[times.length-1];
  function at(ms){
    const t=limit(Number.isFinite(ms)?ms:0,0,duration);
    let i=1;
    while(i<times.length-1&&times[i]<t)i++;
    return between(points[i-1],points[i],ease(t,times[i-1],times[i]));
  }
  return {at,times,duration,trace};
}

// Orthographic projection. Structural members are drawn back to front in
// a bounded camera arc that keeps the conveyor on the left of the pedestal.
function renderer(canvas,plate){
  const front=canvas.getContext('2d'), back=plate.getContext('2d');
  let c=front,previous;
  if(!front||!back)throw Error('Canvas unavailable');
  let ca,sa,ce,se,draft,xray;
  const P=([x,y,z])=>[ca*x+sa*y,(ca*y-sa*x)*se-z*ce];
  const line=(a,b,ink,width=.01)=>{
    c.beginPath();c.moveTo(...a);c.lineTo(...b);
    c.strokeStyle=ink;c.lineWidth=width;c.stroke();
  };
  const path=(pts,ink,width=.009,fill)=>{
    c.beginPath();for(const p of pts)c.lineTo(...p);
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(ink){c.strokeStyle=ink;c.lineWidth=width;c.stroke()}
  };
  const grad=(a,b,...shades)=>{
    const g=c.createLinearGradient(...a,...b);
    shades.forEach((v,i)=>g.addColorStop(i/(shades.length-1),v));
    return g;
  };
  const steel=['#1a2b44','#7090b5','#f1faff','#758eb6','#3c577e','#101f36','#6f91bc'];
  const blue=['#09236b','#306af0','#85baff','#2d6cf1','#164bca','#092772','#040d28'];
  const gold=['#814413','#f9bc4a','#fff4b4','#e9aa3c','#a26116','#f9c662'];
  const carbon=['#050d1a','#415473','#293a53','#101d33','#061020'];
  const goldInk='#ffd882',ice='#9ddaff',cyan='#57e9ff';
  function box(o,w,l,h,palette,bevel=0,highlight=false){
    const [x,y,z]=o;
    const rect=(dz,k)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>P([x+a*(w/2-k),y+b*(l/2-k),z+dz]));
    const bottom=rect(0,0),top=rect(h,bevel);
    const wire=highlight?goldInk:ice,goldPart=palette===gold;
    const edge=draft?wire+'bb':'#b7dbff52';
    const side=(a,b,i)=>path([bottom[a],bottom[b],top[b],top[a]],edge,.007,
      draft?'#08295b':grad(bottom[a],bottom[b],palette[0],palette[i],palette[0]));
    if(sa<0)side(1,2,1);else side(3,0,1);
    side(2,3,3);
    path(top,goldPart?goldInk:edge,.008,draft?(highlight?'#614424':'#0b376b'):
      grad(top[0],top[2],palette[1],palette[2],palette[3]));
  }
  function disk(at,rx,ry,angle,fill,edge,width=.009){
    c.beginPath();c.ellipse(...at,rx,ry,angle,0,2*PI);
    if(fill){c.fillStyle=fill;c.fill()}
    if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke()}
  }
  function drum(x,y,z,r,h,palette){
    const a=P([x,y,z]),b=P([x,y,z+h]),ry=r*se;
    const m=draft?'#0d3361':grad([a[0]-r,0],[a[0]+r,0],...palette);
    const rim=draft?ice:'#95b9e0';
    c.beginPath();c.ellipse(...a,r,ry,0,0,PI);c.lineTo(b[0]-r,b[1]);
    c.ellipse(...b,r,ry,0,PI,2*PI);c.closePath();
    c.fillStyle=m;c.fill();c.strokeStyle=rim;c.lineWidth=.009;c.stroke();
    disk(b,r,ry,0,draft?'#113766':palette[1],rim);
  }
  function bar(p){
    const [x,y,z]=p;
    box([x,y,z-.12],.52,.78,.24,gold,.056,true);
    const a=[x,y,z+.126];
    c.save();c.translate(...P(a));c.transform(ca,-sa*se,sa,ca*se,0,0);
    c.fillStyle=draft?goldInk:'#714108';c.textAlign='center';c.font='bold 14px Arial';
    c.scale(.01,.01);c.fillText('KP',0,4);
    c.strokeStyle=c.fillStyle;c.lineWidth=1.4;c.strokeRect(-15,-11,30,20);
    c.restore();
  }
  function deck(){
    const lamp=draft?'#7ebfff':'#398aff';
    const shadows=P([0,0,-.34]);
    disk(shadows,2.36,1.72*se,0,'#00051b50');
    box([0,0,-.31],4.54,3.38,.13,carbon);
    box([0,0,-.18],4.63,3.46,.18,carbon,.026);
    for(const x of [-2.12,2.12])for(const y of [-1.52,1.52]){
      drum(x,y,.002,.055,.013,steel);
    }
    for(let i=0;i<5;i++){
      line(P([.88+i*.2,1.73,-.09]),P([1.01+i*.2,1.73,-.09]),i===0?goldInk:lamp,.038);
    }
    if(draft){
      for(let i=-8;i<=8;i++)line(P([i*.25,-1.65,0]),P([i*.25,1.65,0]),'#a2d8ff34',.006);
      for(let i=-6;i<=6;i++)line(P([-2.17,i*.25,0]),P([2.17,i*.25,0]),'#a2d8ff34',.006);
    }
    const x=pickup[0];
    for(const dx of [-.38,.38])for(const y of [-1.19,1.19])box([x+dx,y,.01],.15,.2,.22,steel);
    box([x,0,.2],1.12,2.99,.19,carbon);
    for(let i=0;i<26;i++){
      box([x,-1.402+i*.112,.39],.91,.098,.06,steel,.009);
    }
    for(const dx of [-.51,.51]){
      box([x+dx,0,.27],.105,3.05,.16,blue,.01);
      line(P([x+dx,-1.45,.431]),P([x+dx,1.45,.431]),ice,.015);
    }
    box([drop[0],drop[1],0],.95,1.07,.32,carbon);
    box([drop[0],drop[1],.32],1,1.12,.10,steel,.026);
    box([drop[0],drop[1],.42],.89,1.01,.03,carbon);
    for(const i of [-1,1])for(const j of [-1,1]){
      const corner=[drop[0]+i*.34,drop[1]+j*.45,.457];
      path([P(add(corner,[-i*.16,0,0])),P(corner),P(add(corner,[0,-j*.16,0]))],goldInk,.025);
    }
    for(const [z,r,h,m] of [[0,.77,.11,carbon],[.11,.72,.04,steel],[.15,.59,.13,blue],[.28,.55,.06,carbon],[.34,.55,.035,steel],[.375,.51,.22,blue]]){
      drum(base[0],base[1],z,r,h,m);
    }
    for(let i=0;i<10;i++){
      const a=i*PI/5;
      drum(base[0]+.659*cos(a),base[1]+.659*sin(a),.15,.034,.032,steel);
    }
    box([base[0],base[1],.55],.66,.6,.43,blue,.07);
  }
  // Tapered machined links, with a specular strip, cable channel and vents.
  function link(start,end,r,b){
    const a=P(start),d=P(end),L=hypot(d[0]-a[0],d[1]-a[1]);
    c.save();c.translate(...a);c.rotate(Math.atan2(d[1]-a[1],d[0]-a[0]));
    const edge=draft?ice:'#80b8ff';
    if(xray){
      path([[0,-r],[L,-b],[L,b],[0,r]],'#79d3ffb0',.014,'#4789ee42');
      // Cable trunk and adjacent signal line stay inside the projected shell.
      line([0,0],[L,0],'#3dc2ff3d',.15);
      line([0,0],[L,0],cyan,.034);
      line([0,.07],[L,.05],'#daedff',.011);
      if(L>.64)for(let i=-2;i<=2;i++){
        const x=L*.5+i*.058;
        line([x-.025,-.081],[x+.012,.123],'#92eafaad',.016);
      }
      c.restore();
      return;
    }
    path([[0,-r],[L,-b],[L,b],[0,r]],edge,.014,draft?'#0a3667':grad([0,-r],[0,r],...blue));
    path([[0,-r*.61],[L,-b*.61],[L,b*.36],[0,r*.36]],draft?'#78bbf7':'#072774',.01,draft?'#114d89':'#2c6cda');
    line([.1,-r*.6],[L-.08,-b*.6],draft?cyan:'#c2dfff',.018);
    line([.1,r*.65],[L-.12,b*.65],'#0b1c40',.018);
    for(let i=0;i<5;i++)line([L*.51+i*.05,-.034],[L*.51-.023+i*.05,.053],draft?ice:'#071940',.023);
    c.restore();
  }
  function joint(o,axis,r,rotation){
    const a=P(o),b=P(add(o,axis,r*.7)),v=[b[0]-a[0],b[1]-a[1]];
    const angle=Math.atan2(v[1],v[0]);
    const depth=Math.max(.14,Math.abs((ca*axis[1]-sa*axis[0])*ce));
    const edge=draft?ice:'#b4d4ff';
    c.save();c.translate(...a);c.rotate(angle);
    const d=hypot(...v),k=r*depth;
    c.beginPath();c.ellipse(-d,0,k,r,0,PI/2,1.5*PI);c.ellipse(d,0,k,r,0,-PI/2,PI/2);
    c.closePath();c.fillStyle=xray?'#06366488':draft?'#123b69':grad([0,-r],[0,r],...blue);c.fill();
    c.strokeStyle=xray?'#97deff99':edge;c.lineWidth=.012;c.stroke();
    if(xray){
      // The output shaft and front gear share the same projected axis.
      line([-d,0],[d,0],goldInk,r*.35);
      disk([-d,0],k*.59,r*.59,0,'#ffab3436',goldInk,.01);
      c.translate(d,0);c.scale(depth,1);
      disk([0,0],r,r,0,'#03274799',cyan,.014);
      disk([0,0],r*.91,r*.91,0,'#572d14cc','#fda853');
      disk([0,0],r*.64,r*.64,0,'#171f30',goldInk,.022);
      c.rotate(rotation);
      const teeth=r>.25?18:12;
      for(let i=0;i<teeth;i++){
        c.rotate(2*PI/teeth);
        line([r*.70,0],[r*.84,0],i===0?'#fff':goldInk,r*.105);
        if(i%3===0)line([r*.28,0],[r*.61,0],'#df8d42',.026);
      }
      disk([0,0],r*.32,r*.32,0,'#cd772e',goldInk,.014);
      disk([0,0],r*.14,r*.14,0,'#0a1629',ice,.009);
      c.restore();
      return;
    }
    c.translate(d,0);c.scale(depth,1);
    const ring=(s,shade,line,w=.009)=>disk([0,0],s*r,s*r,0,shade,line,w);
    ring(1,draft?'#0a2750':grad([-r,-r],[r,r],...blue),edge);
    ring(.84,draft?'#113a68':grad([-r,-r],[r,r],...steel),edge);
    ring(.67,'#081830',draft?ice:'#040b1c');
    ring(.46,draft?'#164073':grad([0,-r/2],[0,r/2],...carbon),cyan,.017);
    ring(.19,draft?'#276090':grad([0,-r/5],[0,r/5],...steel),ice,.008);
    for(let i=0;i<8;i++){
      const t=i*PI/4;
      disk([r*.755*cos(t),r*.755*sin(t)],.014,.014,0,draft?ice:'#101d38');
    }
    c.restore();
  }
  function cable(s){
    const p=P(s.elbow),q=P(s.wrist);
    for(const [width,color] of [[.094,'#030d1d'],[.06,draft?ice:'#5a769a'],[.034,'#0c1e38']]){
      c.beginPath();c.moveTo(p[0],p[1]-.2);
      c.bezierCurveTo(p[0]-.08,p[1]-.86,q[0]+.17,q[1]-.52,q[0],q[1]-.16);
      c.strokeStyle=color;c.lineWidth=width;c.stroke();
    }
  }
  function hand(s,side,spread){
    const [x,y,z]=s.tool;
    const dx=side*(.373-s.grip*.095+.16*spread);
    box([x+dx,y,z-.072],.066,.36,.41,steel,.004);
    box([x+dx,y,z+.27],.135,.42,.12,carbon);
    line(P([x+dx-.027,y+.182,z-.02]),P([x+dx-.027,y+.182,z+.23]),goldInk,.018);
  }
  function overlay(s){
    const pivots=[P(base),P(s.elbow),P(s.wrist),P(s.tool)];
    c.setLineDash([.055,.045]);
    path(pivots,'#c6ecffde',.012);
    for(const p of pivots)disk(p,.068,.068,0,'#082447',goldInk,.019);
    if(!s.manual)path([P(pickup),P(add(pickup,[0,0,.93])),P(add(drop,[0,0,.93])),P(drop)],goldInk,.014);
    c.setLineDash([]);
  }
  function stack(s,spread){
    const [x,y,z]=base, [tx,ty,tz]=s.tool;
    c.setLineDash([.045,.052]);
    for(const [u,v,h] of [[x,y,z],[tx,ty,tz+.6]]){
      line(P([u,v,h-.35]),P([u,v,h+spread]),goldInk,.014);
    }
    c.setLineDash([]);
    // Turntable coupling and two races, separated along the spindle.
    drum(x,y,z-.19+.12*spread,.355,.055,steel);
    drum(x,y,z-.12+.32*spread,.274,.08,gold);
    drum(x,y,z-.005+.57*spread,.35,.053,blue);
    for(let i=0;i<12;i++){
      const a=i*PI/6;
      disk(P([x+.265*cos(a),y+.265*sin(a),z+.055+.57*spread]),.036,.036,0,'#d2eeff','#273859');
    }
    drum(tx,ty,tz+.55+.24*spread,.16,.086,gold);
    drum(tx,ty,tz+.67+.54*spread,.14,.085,steel);
    for(const side of [-1,1]){
      line(P([tx,ty,tz+.35]),P([tx+side*(.373-s.grip*.095+.16*spread),ty,tz+.35]),ice,.015);
    }
  }
  return (s,yaw,pitch,mode,spread,trace)=>{
    ca=cos(yaw*rad);sa=sin(yaw*rad);ce=cos(pitch*rad);se=sin(pitch*rad);
    draft=mode===1;xray=mode===2;
    const w=canvas.width,h=canvas.height;
    // Fit the far end of the cable and the nearest corner of the cell,
    // without zooming in and out as the links move.
    const top=3.12-.007*(pitch-14)+spread*ce+(s.manual ? .73 : 0);
    const bottom=(2.315*Math.abs(sa)+1.73*ca)*se+.31*ce;
    const sc=Math.min(w/6.08,h/(top+bottom+.26));
    function prepare(context){
      c=context;
      c.setTransform(sc,0,0,sc,w*.5,h*.5+sc*(top-bottom)*.5);
      c.clearRect(-w/sc,-h/sc,w*2/sc,h*2/sc);
      c.lineJoin='round';c.lineCap='round';
    }
    // Redraw the fixed tooling only for a camera, finish or size change.
    const key=yaw+'|'+pitch+'|'+mode+'|'+top;
    if(previous!==key||plate.width!==w||plate.height!==h){
      if(plate.width!==w)plate.width=w;
      if(plate.height!==h)plate.height=h;
      prepare(back);
      if(xray)c.globalAlpha=.44;
      deck();c.globalAlpha=1;previous=key;
    }
    prepare(front);
    const glow=s.stopped?'#ff9455':s.bits[2]?'#62ffd8':'#5b95ff';
    line(P([drop[0]-.34,drop[1]+.56,.371]),P([drop[0]+.34,drop[1]+.56,.371]),glow,.038);
    // Side lights indicate the bar's position until it leaves the belt.
    if(!s.manual&&(s.t<32||s.stopped)){
      for(const dx of [-.51,.51]){
        const a=P([pickup[0]+dx,s.part[1]-.22,.432]);
        const b=P([pickup[0]+dx,s.part[1]+.22,.432]);
        line(a,b,s.stopped?'#ff954377':'#47d3ff55',.086);
        line(a,b,s.stopped?glow:s.held?'#62ffd8':cyan,.032);
      }
    }
    if(!draft){
      const clearance=limit((s.part[2]-.57)/.93,0,1);
      const shade=P([s.part[0],s.part[1],.463]);
      disk(shade,.35+clearance*.13,.33*se+.09,0,clearance>.42?'#00071b45':'#00071b85');
    }
    if(spread>0)stack(s,spread);
    c.save();
    c.translate(0,-spread*ce);
    cable(s);
    link(base,s.elbow,.32,.255);link(s.elbow,s.wrist,.26,.168);
    const shoulder=xray?Math.asin((s.elbow[2]-base[2])/upper):0;
    const arm=xray?Math.asin((s.wrist[2]-s.elbow[2])/lower):0;
    joint(base,s.axis,.384,shoulder);
    joint(s.elbow,s.axis,.325,arm-shoulder);
    joint(s.wrist,s.axis,.219,-arm);
    c.restore();
    const [x,y,z]=s.tool;
    drum(x,y,z+.44,.124,.27-.14*spread,steel);
    drum(x,y,z+.444,.169,.096,blue);
    hand(s,sa<0?-1:1,spread);
    bar(s.part);
    hand(s,sa<0?1:-1,spread);
    box([x,y,z+.356],.89,.456,.13,carbon,.024);
    line(P([x-.328,y+.222,z+.417]),P([x+.328,y+.222,z+.417]),s.bits[1]?'#5fffd3':glow,.031);
    if(draft)overlay(s);
    if(trace){
      // Keep the path readable on a short phone display.
      const unit=limit(58*Math.min(2,devicePixelRatio||1)/sc,1,2.5);
      const dots=trace.map(P),r=.057*unit;
      // A second projection on the work surface separates lift from travel.
      const floor=trace.map(([x,y])=>P([x,y,.43]));
      c.setLineDash([.044,.049]);
      path(floor,'#54cfff8c',.016*unit);
      for(let i=0;i<dots.length;i+=traceSteps)line(floor[i],dots[i],'#86ceff98',.014*unit);
      c.setLineDash([]);
      path(dots,'#001d34c9',.073*unit);
      path(dots,'#21dfff56',.064*unit);
      path(dots,s.travelled>=0?'#9edaff8c':cyan,.025*unit);
      if(s.travelled>0){
        const passed=dots.slice(0,Math.floor(s.travelled)+1);
        passed.push(P(s.tool));
        path(passed,cyan,.035*unit);
      }
      for(let i=0;i<dots.length;i+=traceSteps){
        disk(dots[i],r,r,0,'#081f37',goldInk,.02*unit);
        disk(dots[i],.39*r,.39*r,0,goldInk);
      }
      const live=P(s.tool);
      disk(live,r*1.89,r*1.89,0,'#41caff2a',cyan,.018*unit);
      disk(live,.68*r,.68*r,0,'#fff','#1a426d',.012*unit);
    }
  };
}

const notes=[
  ['Approach','The belt feeds one bar toward the open jaws. Watch the gap as the gripper comes down.'],
  ['Close','The close request is on. The controller still needs feedback from the gripper.'],
  ['Lift','The gripper reports a bar between its jaws. Now the arm can lift it clear of the belt.'],
  ['Transfer','The wrist stays level while the base turns. The dashed line in Blueprint shows the route.'],
  ['Release','The bar has reached the tray. The jaws open and the grip signal drops.'],
  ['Cycle complete','One bar on the tray, nothing in the gripper. Both readings agree with the move.'],
  ['Pickup missed','The bar slipped past the jaws. With no grip signal, the arm stops before lifting.'],
  ['Teach a path','Record two poses or try a sample.']
];
const icon=id=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#'+id+'"/></svg>';
const marks=[
  'M3 17V7h7v10h7V7h4',
  'M2 17Q12 -1 22 17',
  'M4 17V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9'
];
const markup=`
<style>
.rig-grid{display:grid;grid-template-columns:1.55fr 1fr;isolation:isolate}
.rig-bay{display:flex;flex-direction:column;min-width:0;color:#eef6ff;background-color:#050e1c;background-image:radial-gradient(ellipse at 50% 54%,#17489654,transparent 74%),radial-gradient(#619afa3a .7px,transparent .9px);background-size:auto,20px 20px;background-position:center}
.rig-bay.drawing{background-color:#092755;background-image:linear-gradient(#67c9ff15 1px,transparent 1px),linear-gradient(90deg,#67c9ff15 1px,transparent 1px);background-size:22px 22px}
.rig-bar,.rig-playback,.rig-grid button,.rig-tools{display:flex;align-items:center;justify-content:center}
.rig-grid button{gap:.48rem;min-height:44px;font-weight:620;font-size:.9rem;line-height:1.3;border-radius:9px}
.rig-grid button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.rig-grid button:active{opacity:.8;transform:none}
.rig-grid button .icon{width:1.12rem;height:1.12rem}
.rig-bar{position:relative;justify-content:space-between;gap:4px;padding:1rem var(--pad) 0}
.rig-bay :focus-visible{outline-color:#a8ceff}
.rig-tools{min-width:0;flex-wrap:wrap;padding:3px;border-radius:12px;background:var(--bg);border:1px solid var(--line)}
.rig-tools button{color:var(--sub);flex:auto;padding:.3rem .87rem}
.rig-tools button:is([aria-pressed=true],:hover){background:var(--lift);color:var(--fg)}
.rig-tools button[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--grid);color:var(--accent)}
.rig-bar .rig-tools{background:#081223;border-color:#253c5a}
.rig-bar .rig-tools button,#rig-view{color:#b7c9e4}
.rig-bar .rig-tools button:is([aria-pressed=true],:hover){background:#193665;color:#eef6ff}
#rig-view:hover{color:#fff}
#rig-view{min-width:44px}
.rig-bay.see-through{background-color:#021723;background-image:radial-gradient(ellipse at 50% 55%,#0a877b3d,transparent 75%),radial-gradient(#79eace47 .6px,transparent .85px)}
.rig-bay.see-through .rig-bar button[aria-pressed=true]{background:#0e4d54;box-shadow:inset 0 0 0 1px #46dfd26b}
.rig-legend{position:absolute;inset:auto 0 .48rem;text-align:center;color:#e1e9ff;font:500 clamp(.66rem,1.15vw,.8rem)/1.4 var(--mono);pointer-events:none}
.rig-legend b{color:#ffd882}
.rig-legend em{font-style:normal;color:#61ede4;padding-inline-start:1.4em}
.rig-bay:is(.see-through,.exploded) :is(.rig-angle,.rig-hint){display:none}
.rig-figure{position:relative;width:100%;aspect-ratio:1.41;flex:auto;min-height:264px}
.rig-figure canvas{position:absolute;width:100%;height:calc(100% - 25px);inset:0;display:block;touch-action:pinch-zoom;cursor:grab;outline-offset:-4px}
.rig-figure canvas[tabindex]{z-index:1}
.rig-figure .rig-plate{pointer-events:none}
.rig-joints{display:none;position:absolute;inset:auto 4px .53rem;text-align:center;white-space:pre-wrap;color:#bce8ff;font:500 clamp(.62rem,1.2vw,.8rem)/1.4 var(--mono);pointer-events:none}
.drawing .rig-joints{display:block}
.drawing :is(.rig-angle,.rig-hint){display:none}
.rig-figure canvas:active{cursor:grabbing}
.rig-hint,.rig-angle,.rig-pct{color:#b2c7e5;font:500 .73rem/1.3 var(--mono);pointer-events:none}
.rig-hint,.rig-angle{position:absolute;bottom:.72rem;text-shadow:0 1px 3px #000}
.rig-hint{left:var(--pad)}
.rig-angle{right:var(--pad)}
.rig-playback{background:#091527;border-top:1px solid #223857;gap:1.1rem;padding:.98rem var(--pad)}
#rig-run{flex:none;min-width:8rem;padding:.38rem .75rem;background:#245bed;color:white;box-shadow:inset 0 1px 0 #ffffff36,0 5px 20px #215bff30}
#rig-run:hover{background:#174edf}
.rig-pct{width:4ch;text-align:right;font-size:.86rem;color:#eff6ff}
#rig-speed{color-scheme:dark;border-radius:9px;border:1px solid #3a5072;background:#112341;color:#e8f2ff;font:600 1rem/1.1 var(--display);height:44px;min-width:4.35rem;text-align:center;cursor:pointer}
#rig-speed:disabled{opacity:.65;cursor:default}
.rig-grid input[type=range]{flex:1;height:44px;cursor:pointer;appearance:none;-webkit-appearance:none;touch-action:pan-y;margin:0;background:linear-gradient(to right,#77adff var(--now,0%),#354660 var(--now,0%)) center/100% 4px no-repeat}
.rig-grid input[type=range]::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:17px;height:17px;border:3px solid white;background:#4d97fd;box-shadow:0 0 0 5px #4d97fd38;border-radius:50%}
.rig-grid input[type=range]::-moz-range-thumb{width:12px;height:12px;border:3px solid white;background:#4d97fd;border-radius:50%}
.rig-readout{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.25rem .65rem;background:#091527;padding:.98rem var(--pad);min-height:76px;border-top:1px solid #223857;font:500 .83rem/1.35 var(--mono);color:#9fc0ff}
.rig-readout span{display:inline-flex;gap:.4em;align-items:center}
.rig-readout b{color:#fff}
.rig-axes label{display:flex;gap:.75rem;align-items:center;border-top:1px solid var(--line);min-height:3.45rem;font-size:.9rem}
.rig-axes label span{width:5.2rem}
.rig-axes label b{width:4ch;color:var(--accent);font:500 .85rem/1.15 var(--mono);text-align:end}
.rig-axes input[type=range]{background:linear-gradient(to right,var(--accent) var(--now,0%),var(--line) var(--now,0%)) center/100% 4px no-repeat}
.rig-guide{padding:var(--pad);align-self:center;min-width:0}
.rig-report{padding:clamp(20px,3.2vw,42px) 0 1rem;min-height:13rem}
.rig-report h3{font-size:clamp(1.7rem,2.55vw,2.25rem);margin-bottom:.55rem}
.rig-report p{font-size:.96rem;line-height:1.57}
.rig-monitor div{display:grid;grid-template-columns:8.2rem 1fr 3ch;align-items:center;gap:.6rem;min-height:3.45rem;color:var(--sub);border-top:1px solid var(--line);font-size:.9rem}
.rig-monitor svg{display:block;width:100%;height:26px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 10%);stroke:var(--muted);fill:none}
.rig-monitor svg>*{vector-effect:non-scaling-stroke;stroke-width:1.5px}
.rig-monitor line{stroke:var(--gold)}
.rig-monitor b{font:600 .84rem/1.2 var(--mono);text-align:right}
.rig-monitor .on b,.rig-monitor .on path{color:var(--ok);stroke:var(--ok)}
#rig-reset{margin-top:1.2rem;min-width:100%;border:1px solid var(--line);background:var(--surface)}
#rig-reset:hover{background:var(--lift)}
.rig-guide.missed h3,.rig-guide.missed #rig-reset{color:var(--gold)}
.rig-guide.missed #rig-reset{border-color:currentColor}
@media(max-width:1030px){
 .rig-grid .rig-tools button{padding-inline:.5rem;font-size:.84rem}
 #rig-view span{display:none}
 .rig-playback{gap:.8rem}
}
@media(max-width:935px){
 .rig-grid{grid-template-columns:1.28fr 1fr}
 .rig-report{min-height:12rem}
 .rig-monitor div{grid-template-columns:7.5rem 1fr 3ch}
 .rig-guide .rig-tools button{padding-inline:.3rem}
}
@media(max-width:770px){
 .rig-grid{display:block}
 .rig-bar{padding-top:.6rem}
 .rig-playback{gap:.72rem;padding-block:.5rem}
 .rig-readout{min-height:42px;padding-block:.5rem;font-size:.74rem}
 .rig-axes label{min-height:44px}
 .rig-figure{aspect-ratio:1.33;min-height:215px;max-height:min(32dvh,350px)}
 .rig-grid button{font-size:.85rem}
 .rig-hint,.rig-angle{font-size:.65rem;bottom:.4rem}
 #rig-run{min-width:6.75rem;padding-inline:.48rem}
 .rig-guide{padding-block:.85rem max(.88rem,env(safe-area-inset-bottom))}
 .rig-report{padding:.65rem 0;min-height:6.6rem}
 .rig-report h3{font-size:1.52rem;margin-bottom:.32rem}
 .rig-report p{font-size:.91rem;line-height:1.44}
 .rig-monitor div{font-size:.84rem;min-height:2.3rem}
 .rig-monitor svg{height:18px}
 #rig-reset{margin-top:.62rem}
}
@media(max-width:450px){
 .rig-grid .rig-tools button{padding-inline:.38rem;font-size:.8rem}
 .rig-guide .rig-tools button{padding-inline:.25rem}
 .rig-bar .rig-tools{flex:auto}
 .rig-playback{gap:.6rem}
}
@media(max-width:390px){
 .rig-pct{display:none}
}
@media(max-width:356px){
 #rig-view{position:absolute;z-index:2;right:4px;top:100%;background:#08162d87;border-radius:50%}
 .rig-grid .rig-tools button{padding-inline:.23rem;font-size:.75rem}
 .rig-readout{font-size:.7rem}
 .rig-playback{gap:.44rem}
 #rig-run{min-width:5.85rem;font-size:.8rem;padding-inline:.3rem;gap:.25rem}
 .rig-monitor div{grid-template-columns:7rem 1fr 3ch}
}
@media(min-width:613px) and (max-height:520px) and (orientation:landscape){
 #robot-lab .rig-head{padding-block:.1rem}
 .rig-grid{display:grid;grid-template-columns:minmax(300px,1.5fr) minmax(248px,1fr)}
 .rig-bay{align-self:start}
 .rig-bar{padding-top:.28rem}
 .rig-figure{min-height:190px;max-height:calc(94dvh - 158px)}
 .rig-guide{padding-block:.48rem}
 .rig-report{min-height:0;padding:.5rem 0}
 .rig-report h3{font-size:1.28rem;margin-bottom:.2rem}
 .rig-report p{font-size:.86rem;line-height:1.35}
 .rig-monitor div{min-height:2rem}
 .rig-readout,.rig-playback{padding-block:.16rem;min-height:46px}
 #rig-reset{margin-top:.4rem}
 #rig-view span{display:none}
 #rig-view{width:44px}
 .rig-grid .rig-tools button{padding-inline:.25rem;font-size:.75rem}
 .rig-guide{padding-inline:.72rem}
 .rig-pct{display:none}
}
@media(max-width:612px) and (orientation:landscape){.rig-grid{display:block}}
/* Taught motion uses only the space above the three angle inputs. */
.rig-teach{display:grid;grid-template-columns:1fr auto 1fr;gap:6px}
.rig-teach button{padding:0 .38rem;color:var(--accent);border:1px solid var(--grid);background:var(--surface);font-size:.84rem}
.rig-teach button:not(:disabled):hover{border-color:var(--accent)}
.rig-teach #rig-undo{min-width:52px}
.rig-teach #rig-play-path:not(:disabled){background:#2258e5;border-color:#497eff;color:white}
.rig-teach button:disabled{cursor:default;color:var(--muted);background:transparent;border-color:var(--line)}
.rig-teach-meter{display:flex;align-items:center;gap:12px;min-height:38px;font:500 .76rem/1.2 var(--mono);color:var(--accent)}
.rig-teach-meter i{flex:auto;height:4px;border-radius:3px;background:var(--line);overflow:hidden}
.rig-teach-meter em{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--ok));transform-origin:left;transform:scaleX(0)}
.rig-guide.teaching .rig-report{padding:.69rem 0;min-height:auto}
.rig-guide.teaching .rig-report h3{font-size:1.4rem;margin-bottom:.38rem}
.rig-guide.teaching .rig-report p{font-size:.9rem;line-height:1.45}
.rig-library{display:grid;grid-template-columns:1.1fr 1fr 1fr;gap:4px;margin-top:.38rem}
.rig-library button{
 border-radius:0;border-bottom:2px solid var(--line);padding:0 .15rem;
 color:var(--sub);font-size:.84rem;letter-spacing:-.01em;gap:.33rem
}
.rig-library svg{width:22px;flex:none;color:var(--accent);stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;fill:none}
.rig-library svg circle{fill:var(--paper)}
.rig-library button[aria-pressed=true]{color:var(--fg);border-color:var(--gold);background:linear-gradient(transparent 30%,var(--blueglow))}
.rig-library button[aria-pressed=true] svg{color:var(--gold)}
@media(hover:hover){
 .rig-library button:not([aria-pressed=true]):hover{color:var(--accent);border-color:var(--accent)}
}
.rig-tools [aria-controls=rig-axes] svg{width:15px;stroke:var(--gold);stroke-width:1.8;fill:none;stroke-linejoin:round}
@media(max-width:356px){.rig-tools [aria-controls=rig-axes] svg{display:none}}
.rig-bottom{display:flex;gap:6px}
.rig-guide.teaching .rig-bottom{margin-top:.42rem}
.rig-guide.teaching #rig-reset,#rig-clear{flex:1;min-width:0;margin:0;font-size:.83rem}
#rig-clear{color:var(--accent);border:1px solid var(--line)}
#rig-clear:disabled{color:var(--muted);cursor:default}
#rig-clear:not(:disabled):hover{background:var(--lift)}
@media(prefers-reduced-motion:no-preference){
 html:not(.still) .rig-library button{transition:color .16s,border-color .16s}
}
@media(max-width:935px){
 .rig-grid .rig-library button{font-size:.79rem;gap:.26rem}
 .rig-library svg{width:18px}
}
@media(max-width:356px){
 .rig-grid .rig-library button{font-size:.76rem;gap:.2rem}
 .rig-library svg{width:16px}
 .rig-guide.teaching #rig-reset,#rig-clear{font-size:.77rem}
}
@media(max-width:770px){
 .rig-library{margin-top:0}
 .rig-guide.teaching{padding-block:.43rem max(.58rem,env(safe-area-inset-bottom))}
 .rig-grid.teaching .rig-figure{max-height:min(28dvh,315px);min-height:195px}
}
@media(max-width:935px){
 .rig-teach button{padding-inline:.14rem;font-size:.8rem}
 .rig-teach #rig-undo{min-width:46px}
}
@media(max-width:770px),(max-height:550px){
 .rig-guide.teaching .rig-report h3{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
 .rig-guide.teaching .rig-report{padding:.48rem 0}
 .rig-guide.teaching .rig-report p{font-size:.85rem}
 .rig-teach-meter{min-height:32px}
}
@media(max-width:612px) and (max-height:720px){
 .rig-grid.teaching .rig-figure{min-height:156px;max-height:30dvh}
 .rig-grid.teaching .rig-guide,.rig-grid.teaching .rig-bar{padding-top:.32rem}
}
</style>
 <div class="rig-grid">
  <div class="rig-bay">
   <div class="rig-bar">
    <div role="group" aria-label="Robot finish" class="rig-tools">
     <button aria-pressed="true">Alloy</button><button aria-pressed="false">Blueprint</button>
     <button aria-pressed="false">X-ray</button><button aria-pressed="false">Exploded</button>
    </div>
    <button id="rig-view" title="Reset camera" aria-label="Reset camera">${icon('repeat')}<span>Reset view</span></button>
   </div>
   <div class="rig-figure">
    <canvas tabindex="0" role="group" aria-label="Robot arm and conveyor. Drag or use arrow keys to orbit. Press Home to reset."></canvas>
    <canvas class="rig-plate" aria-hidden="true"></canvas>
    <span class="rig-joints" aria-hidden="true"></span>
    <span class="rig-legend" hidden></span>
    <span class="rig-hint" aria-hidden="true">↔ Drag to orbit</span>
    <span class="rig-angle" aria-hidden="true"></span>
   </div>
   <div class="rig-playback">
    <button id="rig-run"></button>
    <input type="range" id="rig-seek" min="0" max="100" value="0" aria-label="Position in pickup cycle">
    <span class="rig-pct"></span>
    <select id="rig-speed" aria-label="Conveyor and arm speed" title="Conveyor and arm speed">
     <option value="0.5">0.5×</option><option value="1" selected>1×</option>
     <option value="1.5">1.5×</option><option value="2">2×</option>
    </select>
   </div>
   <div class="rig-readout" hidden>
    <span>Tool</span>${['X','Y','Z'].map(a=>'<span>'+a+'<b></b></span>').join('')}
   </div>
  </div>
  <div class="rig-guide">
   <div role="group" class="rig-tools" aria-label="Pickup scenario">
    <button aria-pressed="true">Normal</button><button aria-pressed="false">Missed pickup</button>
    <button aria-pressed="false" aria-controls="rig-axes"><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="4" cy="15" r="2.5"/><circle cx="10" cy="5" r="2.5"/><circle cx="16" cy="11" r="2.5"/><path d="M5.3 13L8.7 7M11.8 6.8l2.5 2.5"/></svg>Joints</button>
   </div>
   <div class="rig-library" role="group" aria-label="Editable paths" hidden>
    ${pathExamples().map(({name},i)=>`<button data-track="${i}" aria-pressed="${i===0}">
     <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${marks[i]}"/><circle cx="${[3,2,4][i]}" cy="17" r="1.65"/><circle cx="${[21,22,20][i]}" cy="${i?17:7}" r="1.65"/></svg>${name}</button>`).join('')}
   </div>
   <div class="rig-report" role="status" aria-atomic="true"><h3></h3><p></p></div>
   <div class="rig-monitor">
    ${channels.map(([name])=>'<div><span>'+name+'</span><svg aria-hidden="true" viewBox="0 0 100 18" preserveAspectRatio="none"><path/><line y1="0" y2="18"/></svg><b></b></div>').join('')}
   </div>
   <div class="rig-axes" id="rig-axes" hidden>
    <div class="rig-teach" role="group" aria-label="Teach a path">
     <button id="rig-record">Record pose</button>
     <button id="rig-undo" aria-label="Undo last pose" disabled>Undo</button>
     <button id="rig-play-path" disabled>Play path</button>
    </div>
    <div class="rig-teach-meter">
     <i aria-hidden="true"><em></em></i><span role="status"></span>
    </div>
    ${axes.map(([name,min,max,home])=>'<label><span>'+name+'</span><input type="range" id="rig-'+name.toLowerCase()+'" aria-label="'+name+' angle" min="'+min+'" max="'+max+'" value="'+home+'"><b aria-hidden="true"></b></label>').join('')}
   </div>
   <div class="rig-bottom">
    <button id="rig-reset">${icon('repeat')}<span>Start over</span></button>
    <button id="rig-clear" hidden>Clear path</button>
   </div>
  </div>
 </div>`;

// A local playhead drives both the kinematics and the digital traces.
// Draw only on interaction, during a run or while separating the parts.
export function mount(lab,quiet){
  const node=s=>lab.querySelector(s);
  node('#rig-body').innerHTML=markup;
  const canvas=node('canvas'),plate=node('.rig-plate'),draw=renderer(canvas,plate);
  const run=node('#rig-run'),seek=node('#rig-seek'),pct=node('.rig-pct');
  const angle=node('.rig-angle'),reset=node('#rig-reset span'),joints=node('.rig-joints');
  const speed=node('#rig-speed'),bay=node('.rig-bay'),key=node('.rig-legend');
  const coordinates=[...lab.querySelectorAll('.rig-readout b')];
  const sliders=[...lab.querySelectorAll('.rig-axes input')];
  const signals=[...lab.querySelectorAll('.rig-monitor div')].map(row=>({
    value:row.querySelector('b'),line:row.querySelector('line'),path:row.querySelector('path')
  }));
  let yaw=-26,pitch=25,miss=false,mode=0,t=0,playing=false;
  // The normal view looks along the travel direction. Rotate the default
  // view for taught paths, keeping any camera angle set by the visitor.
  let adjusted=false;
  let manual=false,rate=1,spread=0,transition;
  let drag,frame=0,last=0,prior=-1,was=-1,action='',inView=true;
  const end=()=>miss?checkpoint:100;
  const queue=()=>{if(!frame&&lab.open&&!document.hidden)frame=requestAnimationFrame(paint)};
  const pause=()=>{playing=false;last=0};
  function advance(now){
    // Each tick spans 78 ms at 1×. Settle elapsed time at the former
    // rate before changing speed, including on low-refresh displays.
    if(last)t=Math.min(end(),t+Math.max(0,now-last)*rate/78);
    last=Math.max(last,now);
  }
  speed.onchange=()=>{
    if(playing)advance(performance.now());
    rate=Number(speed.value);
  };
  const record=node('#rig-record'),undo=node('#rig-undo'),replay=node('#rig-play-path');
  const progress=node('.rig-teach-meter em'),summary=node('.rig-teach-meter span');
  // Each tab keeps its own editable poses and the unsaved slider position.
  // The public URL holds only the selected trajectory.
  const tracks=pathExamples();
  const tabs=[...lab.querySelectorAll('[data-track]')],clear=node('#rig-clear');
  let current=0,saved=tracks[0].poses,backup;
  function selectTrack(index){
    if(index===current)return;
    tracks[current].angles=angles();
    current=index;
    saved=tracks[current].poses;
    tabs.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
    showPose(tracks[current].angles||saved[0]||axes.map(a=>a[3]));
    updatePath();
  }
  tabs.forEach((button,i)=>button.onclick=()=>selectTrack(i));
  clear.onclick=()=>{
    if(current){
      tracks[current].edited=false;
      saved=tracks[current].poses=pathExamples()[current].poses;
      showPose(saved[0]);
    }else if(backup){
      const previous=backup;
      backup=saved.length?saved:null;
      saved=tracks[0].poses=previous;
      showPose(saved[0]);
    }else if(saved.length){
      backup=saved;
      saved=tracks[0].poses=[];
    }
    updatePath();
  };
  let path,elapsed=0,started=null,step=-1,actual,origin,lead=0;
  function pathProgress(){
    progress.style.transform='scaleX('+((elapsed+lead)/(path.duration+lead))+')';
  }
  function angles(){return sliders.map(el=>el.valueAsNumber)}
  function showPose(values){
    actual=values;
    sliders.forEach((input,i)=>{
      const next=Math.round(values[i]);
      if(input.valueAsNumber===next)return;
      input.value=next;
      showAxis(input);
    });
  }
  function teachUI(){
    const n=saved.length, active=started!==null;
    const full=n===maxPoses, complete=path&&elapsed===path.duration;
    const same=n>0&&angles().every((x,i)=>x===saved[n-1][i]);
    const canResume=path&&(elapsed!==0||lead>0)&&!complete;
    record.disabled=active||full||same;
    undo.disabled=active||!n;
    replay.disabled=!path;
    replay.textContent=quiet()?'Step':active?'Pause':complete?'Replay':canResume?'Resume':'Play path';
    clear.disabled=active||(!current&&!n&&!backup);
    const buttonText=current?'Reset sample':backup?'Restore path':'Clear path';
    if(clear.textContent!==buttonText)clear.textContent=buttonText;
    const description=active?'Follow the bright dot on the path.':
      full?'Five poses saved. Undo to edit.':
      same&&n===1?'Move a joint and record again.':
      current&&n>=2&&!tracks[current].edited?(current===1?'Sweep over the belt in an arc.':'Lift, swing level, then lower.'):
      n>=2?'The link above includes your poses.':
      current?'Record two poses or reset the sample.':
      backup?'Restore before recording again.':notes[7][1];
    const output=node('.rig-report p');
    if(output.textContent!==description)output.textContent=description;
    const text=complete?'Path complete':step>=0&&quiet()?'Pose '+(step+1)+' of '+n:
      active?'Playing · '+n+' poses':canResume?'Paused · '+n+' poses':n+' / '+maxPoses+' saved';
    if(summary.textContent!==text)summary.textContent=text;
    if(active||complete||canResume||step>=0)pathProgress();
    else progress.style.transform='scaleX('+(n/maxPoses)+')';
  }
  function stopPath(){
    started=null;elapsed=0;step=-1;actual=null;lead=0;
    teachUI();queue();
  }
  function linkPath(){
    if(!lab.open||history.state?.sheet!==lab.id)return;
    const sharing=manual&&!!path;
    const label=sharing?'Copy lab link with recorded poses':'Copy lab link';
    const share=node('.lab-share');
    share.title=label;
    share.setAttribute('aria-label',label);
    const hash=sharing?pathHash(saved):'#robot-lab';
    if(hash!==location.hash)history.replaceState(history.state,'',hash);
  }
  function updatePath(){
    path=saved.length>1?teachPath(saved):null;
    linkPath();
    stopPath();
  }
  record.onclick=()=>{
    if(!manual||record.disabled)return;
    if(current)tracks[current].edited=true;
    else backup=null;
    saved.push(angles());
    updatePath();
  };
  undo.onclick=()=>{
    if(!manual||undo.disabled)return;
    tracks[current].edited=true;
    saved.pop();
    updatePath();
  };
  replay.onclick=()=>{
    if(!manual||!path)return;
    if(quiet()){
      started=null;lead=0;
      step=(step+1)%saved.length;
      elapsed=path.times[step];
      showPose(saved[step]);
    }else if(started!==null)started=null;
    else{
      // Ease back to the first pose before tracing the saved path.
      if((elapsed===0&&!lead)||elapsed===path.duration){
        origin=angles();
        const delta=travel(origin,saved[0]);
        lead=delta?Math.max(420,delta*20):0;
        elapsed=-lead;
      }
      started=performance.now();
    }
    teachUI();queue();
  };
  function instruct(now){
    if(started===null)return;
    if(quiet()||!inView){
      started=null;
      teachUI();
      return;
    }
    elapsed=Math.min(path.duration,elapsed+Math.max(0,now-started));
    started=Math.max(started,now);
    showPose(elapsed<0?between(origin,saved[0],ease(elapsed,-lead,0)):path.at(elapsed));
    pathProgress();
    if(elapsed===path.duration){started=null;teachUI()}
    else queue();
  }
  function resetAxes(){
    sliders.forEach((input,i)=>{
      input.value=axes[i][3];
      input.oninput();
    });
  }
  function showAxis(input){
    input.nextElementSibling.textContent=input.value+'°';
    input.setAttribute('aria-valuetext',input.value+' degrees');
    input.style.setProperty('--now',100*(input.valueAsNumber-input.min)/(input.max-input.min)+'%');
  }
  sliders.forEach(input=>{
    input.oninput=()=>{
      showAxis(input);
      if(manual)stopPath();
      else queue();
    };
  });
  resetAxes();
  function jump(time){
    pause();t=limit(time,0,end());queue();
  }
  function view(x,y){
    adjusted=x!==undefined;
    yaw=adjusted?limit(x,-43,26):manual?22:-26;
    pitch=adjusted?limit(y,14,48):25;
    queue();
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!lab.open||!w||!h)return;
    const ratio=Math.min(2,devicePixelRatio||1,1350/w);
    const a=Math.round(w*ratio),b=Math.round(h*ratio);
    if(canvas.width!==a||canvas.height!==b){canvas.width=a;canvas.height=b;queue()}
  }
  function control(){
    const label=playing?'Pause':t>=end()?'Replay':quiet()?'Step':t?'Resume':'Run cycle';
    if(action===label)return;
    action=label;
    run.innerHTML=icon(playing?'pause':t>=end()?'repeat':'run')+'<span>'+label+'</span>';
    run.setAttribute('aria-label',label+' · robot cycle');
  }
  function paint(now){
    frame=0;
    if(!lab.open||document.hidden)return;
    if(playing){
      advance(now);
      if(t>=end()||quiet()||!inView)pause();
      else queue();
    }
    if(transition){
      const {at,from,to}=transition;
      const u=quiet()||!inView?1:ease(now-at,0,480);
      spread=mix(from,to,u);
      if(u>=1)transition=null;
      else queue();
    }
    if(manual)instruct(now);
    const state=manual?pose(actual||angles()):sample(t,miss);
    if(manual&&path&&elapsed>0){
      const i=path.times.findIndex(ms=>ms>=elapsed);
      state.travelled=traceSteps*(i-1+ease(elapsed,path.times[i-1],path.times[i]));
    }
    draw(state,yaw,pitch,mode,spread,manual&&path?.trace);
    if(mode===1){
      const a=add(state.elbow,base,-1),b=add(state.wrist,state.elbow,-1);
      const elevation=v=>Math.atan2(v[2],hypot(v[0],v[1]))/rad;
      const spin=Math.atan2(state.axis[0],state.axis[1])/rad;
      const shoulder=elevation(a),bend=shoulder-elevation(b);
      const label='Base '+Math.round(spin)+'°   Shoulder '+Math.round(shoulder)+'°   Elbow '+Math.round(bend)+'°';
      if(joints.textContent!==label)joints.textContent=label;
    }
    const degrees=Math.round(yaw)+'° / '+Math.round(pitch)+'°';
    if(degrees!==angle.textContent)angle.textContent=degrees;
    const i=manual?7:state.stopped?6:state.stage;
    if(i!==prior){
      prior=i;
      node('.rig-report h3').textContent=notes[i][0];
      node('.rig-report p').textContent=notes[i][1];
      node('.rig-guide').classList.toggle('missed',state.stopped);
      if(manual)teachUI();
      reset.textContent=manual?'Reset joints':state.stopped?'Realign and retry':'Start over';
    }
    if(manual){
      coordinates.forEach((label,index)=>{
        const value=state.tool[index].toFixed(2);
        if(label.textContent!==value)label.textContent=value;
      });
      return;
    }
    if(speed.disabled!==quiet()){
      speed.disabled=quiet();
      speed.title=speed.disabled?'Speed applies during continuous playback':'Conveyor and arm speed';
    }
    control();
    const tick=Math.floor(t);
    if(was===tick)return;
    was=tick;
    seek.value=tick;
    pct.textContent=tick+'%';
    seek.setAttribute('aria-valuetext',tick+'%, '+notes[i][0]);
    seek.style.setProperty('--now',tick+'%');
    signals.forEach(({value,path,line},j)=>{
      const on=state.bits[j], [name,start,stop]=channels[j];
      const word=on?'On':'Off';
      if(value.textContent!==word){
        value.textContent=word;
        value.parentElement.classList.toggle('on',on);
      }
      const active=(!miss||!j)&&tick>=start;
      const d=active?'M0 15H'+start+'V3H'+Math.min(stop,tick)+(tick>=stop?'V15H'+tick:''):'M0 15H'+tick;
      path.setAttribute('d',d);
      line.setAttribute('x1',tick);line.setAttribute('x2',tick);
    });
  }
  function toggle(selector,fn){
    const buttons=[...lab.querySelectorAll(selector+' .rig-tools button')];
    function choose(index){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
      fn(index);
    }
    buttons.forEach((b,i)=>b.onclick=()=>choose(i));
    return choose;
  }
  toggle('.rig-bay',index=>{
    if(mode===index)return;
    mode=index;
    const to=mode===3?1:0;
    transition=to!==spread?{from:spread,to,at:performance.now()}:null;
    bay.classList.toggle('drawing',mode===1);
    bay.classList.toggle('see-through',mode===2);
    bay.classList.toggle('exploded',mode===3);
    key.hidden=mode<2;
    key.innerHTML=mode===2?'<b>Drive gears</b><em>Wiring</em>':'<b>Base coupling · Wrist spindle</b>';
    queue();
  });
  const scenario=toggle('.rig-guide',index=>{
    const resume=manual&&index===Number(miss);
    started=null;
    manual=index===2;
    if(!adjusted)view();
    linkPath();
    node('.rig-guide').classList.toggle('teaching',manual);
    node('.rig-grid').classList.toggle('teaching',manual);
    node('.rig-library').hidden=clear.hidden=!manual;
    node('.rig-axes').hidden=node('.rig-readout').hidden=!manual;
    node('.rig-monitor').hidden=node('.rig-playback').hidden=manual;
    if(!manual)miss=index===1;
    was=-1;prior=-1;
    jump(manual||resume?t:0);
  });
  run.onclick=()=>{
    if(manual)return;
    if(playing){pause();queue();return}
    if(quiet()){
      jump(t>=end()?0:times.find(n=>n>t));
      return;
    }
    if(t>=end())t=0;
    playing=true;last=performance.now();queue();
  };
  seek.oninput=()=>{
    if(manual)return;
    jump(seek.valueAsNumber);
    // The unavailable part of a missed cycle cannot be scrubbed past.
    seek.value=t;
  };
  node('#rig-reset').onclick=()=>{
    if(manual)resetAxes();
    else if(miss&&t===checkpoint){scenario(0);run.click()}
    else jump(0);
  };
  node('#rig-view').onclick=()=>view();
  canvas.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const move={ArrowRight:[8,0],ArrowLeft:[-8,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];
    if(move)view(yaw+move[0],pitch+move[1]);
    else if(e.key==='Home')view();
    else return;
    e.preventDefault();e.stopPropagation();
  };
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  canvas.onpointermove=e=>{
    if(e.pointerId!==drag?.id)return;
    view(yaw+(e.clientX-drag.x)*.28,pitch+(drag.y-e.clientY)*.2);
    drag.x=e.clientX;drag.y=e.clientY;
  };
  canvas.onlostpointercapture=()=>drag=null;
  const halt=()=>{
    pause();started=null;
    if(manual)teachUI();
    cancelAnimationFrame(frame);frame=0;queue();
  };
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ro=window.ResizeObserver&&new ResizeObserver(resize);
  const io=window.IntersectionObserver&&new IntersectionObserver(entries=>{
    inView=entries[entries.length-1].isIntersecting;
    if(!inView)halt();
  });
  function open(){
    inView=true;drag=null;
    const poses=decodePath(location.hash);
    if(poses){
      // A shared path opens in the custom editor, separate from either
      // sample. Browser Forward preserves a sample already being edited.
      if(pathHash(saved)!==location.hash){
        if(current)selectTrack(0);
        if(saved.length)backup=saved;
        saved=tracks[0].poses=poses;
      }
      path=teachPath(saved);
      scenario(2);
      stopPath();
      showPose(saved[0]);
      teachUI();
    }else{
      if(manual&&path)scenario(0);
      linkPath();
    }
    resize();ro?.observe(canvas);io?.observe(canvas);
    if(!ro)window.addEventListener('resize',resize);
    document.addEventListener('visibilitychange',halt);
    reduced.addEventListener?.('change',halt);
    queue();
  }
  function close(){
    ro?.disconnect();io?.disconnect();drag=null;halt();
    window.removeEventListener('resize',resize);
    document.removeEventListener('visibilitychange',halt);
    reduced.removeEventListener?.('change',halt);
    canvas.width=canvas.height=plate.width=plate.height=1;
  }
  return {open,close};
}

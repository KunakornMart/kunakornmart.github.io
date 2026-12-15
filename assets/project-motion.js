// Decorative overlays in 619 × 410 photograph coordinates.
const ice='#75f4ff', warm='#ffe19a', mint='#6cffce';
const frac=x=>x-Math.floor(x);
const wave=x=>.5-.5*Math.cos(2*Math.PI*x);
const lerp=(a,b,t)=>a+(b-a)*t;
const point=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];

function line(p,path,color,width=2,alpha=1,fill=false){
  p.globalAlpha=alpha;
  p.beginPath();
  path.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));
  if(fill){p.fillStyle=color;p.fill()}
  else{p.strokeStyle=color;p.lineWidth=width;p.stroke()}
}
function ellipse(p,x,y,rx,ry,color,alpha=1,width=0,start=0,end=Math.PI*2,rotation=0){
  p.globalAlpha=alpha;p.beginPath();p.ellipse(x,y,rx,ry,rotation,start,end);
  if(width){p.strokeStyle=color;p.lineWidth=width;p.stroke()}
  else{p.fillStyle=color;p.fill()}
}
function light(p,x,y,r,color,alpha=1){
  const gradient=p.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,color);gradient.addColorStop(1,color+'00');
  p.globalAlpha=alpha;p.fillStyle=gradient;p.fillRect(x-r,y-r,r*2,r*2);
}
function spark(p,x,y,r,color,alpha=1){
  light(p,x,y,r*1.8,color,.46*alpha);
  line(p,[[x-r,y],[x-3,y-2],[x,y-r*.73],[x+3,y-2],[x+r,y],[x+3,y+2],[x,y+r*.73],[x-3,y+2]],'#ffffff',0,alpha,true);
}
function glimmer(p,path,x,spread,color,alpha){
  const g=p.createLinearGradient(x-spread,0,x+spread,0);
  g.addColorStop(0,color+'00');g.addColorStop(.5,color);g.addColorStop(1,color+'00');
  line(p,path,g,0,alpha,true);
}
function pulse(p,x,y,r,c,phase){
  light(p,x,y,r,c,.65*wave(phase));
  ellipse(p,x,y,r*phase,r*phase,c,1-phase,2);
  ellipse(p,x,y,3.5,3.5,'#ffffff',.9);
}
// Interpolate only the short section behind the head of a travelling pulse.
function travel(p,path,u,color,tail=.28){
  const at=f=>{
    const i=Math.min(path.length-2,Math.floor(f*(path.length-1)));
    return point(path[i],path[i+1],f*(path.length-1)-i);
  };
  const opacity=Math.min(1,u*14,(1-u)*14);
  let a=at(u);
  for(let i=1;i<=9;i++){
    const b=at(Math.max(0,u-tail*i/9));
    line(p,[a,b],color,3.8,(1-i/10)*opacity);
    a=b;
  }
  const [x,y]=at(u);
  light(p,x,y,17,color,.87*opacity);
  ellipse(p,x,y,3.3,3.3,'#ffffff',opacity);
}

const scenes={
  reconciliation(p,t){
    const u=wave(t/5.3),x=lerp(110,650,u);
    glimmer(p,[[143,150],[188,82],[274,60],[560,207],[484,249],[464,338]],x,97,'#fff4bd',.52);
    spark(p,...point([188,84],[485,247],u),23,warm,.8);
    const v=wave(t/3.8+.4);
    spark(p,...point([117,237],[219,202],v),16,warm,v);
  },
  'sales-reports'(p,t){
    const u=wave(t/2.25);
    for(const [a,b] of [
      [point([251,183],[252,223],u),point([309,160],[309,197],u)],
      [point([443,297],[434,332],1-u),point([527,303],[518,337],1-u)]
    ]){
      line(p,[a,b],'#ff3845',13,.22);line(p,[a,b],'#ff3443',4,.93);
      line(p,[a,b],'#fff8ee',1.3);
    }
    light(p,556,186,23,ice,.2+.8*wave(t));
  },
  'request-tracking'(p,t){
    const u=frac(t/4.8),i=Math.min(2,Math.floor(u*3)),s=frac(3*u);
    const card=[
      [[148,210],[289,214],[291,261],[149,259]],
      [[315,217],[433,222],[435,261],[317,261]],
      [[455,224],[558,228],[560,262],[457,262]]
    ];
    const target=card[i].map((pt,j)=>point(card[Math.max(0,i-1)][j],pt,Math.min(1,s*2.7)));
    const c=[ice,warm,mint][i],a=Math.min(1,u*12,(1-u)*12);
    line(p,target,c,0,.25*a,true);
    line(p,[...target,target[0]],c,2,a);
    const [x,y]=target[0];
    if(i===2&&s>.4)line(p,[[x+4,y+11],[x+10,y+17],[x+20,y+5]],mint,4,a);
  },
  'election-ocr'(p,t){
    // Light travels along the fixed scan line before each row is read.
    const u=frac(t/3.9),row=Math.floor(3*u),a=frac(u*3);
    const left=[[181,138],[146,189],[102,247],[49,312]];
    const right=[[522,169],[501,222],[479,285],[453,356]];
    const A=left[row],B=right[row],C=left[row+1],D=right[row+1];
    light(p,lerp(108,572,u),lerp(131,182,u),49,ice,.86);
    for(let j=0;j<3;j++){
      const r=j/3,s=r+.305,f=Math.max(0,Math.min(1,a*4-j,(1-a)*8));
      const area=[point(A,B,r),point(A,B,s),point(D,C,1-s),point(D,C,1-r)];
      line(p,area,'#339dff',0,.28*f,true);
      line(p,[...area,area[0]],'#2c8eff',2.8,.84*f);
    }
  },
  fahmai(p,t){
    for(let i=0;i<3;i++){
      const q=frac(t/2.4+i/3);
      ellipse(p,236,283,84+72*q,101+86*q,ice,.78*(1-q),2.8,0,Math.PI*2,-.37);
    }
    light(p,236,283,78,'#6ce2ff',.14+.23*wave(t*1.25));
    for(let i=-8;i<=8;i++){
      const h=3+(1-Math.abs(i)*.106)*(11+26*wave(t*1.65+.13*i)*wave(t*.6-i*.1));
      const x=236+i*6;
      line(p,[[x,283-h],[x,283+h]],'#e8fcff',3.2,.95);
    }
  },
  thaisarc(p,t){
    const u=frac(t/2.7);
    // A glint follows the cylinder, then a reader picks out a line of print.
    const x=lerp(215,120,u), y=202*u;
    line(p,[[x,y],[564,133+.4*y]],'#d8ecff',24,.17*wave(u));
    const a=wave(t/3.65);
    const from=point([137,191],[273,263],a),to=point([557,218],[619,257],a);
    line(p,[from,to],ice,11,.32);
    travel(p,[from,to],frac(t/1.65),'#b7edff',.42);
  },
  'stock-selection'(p,t){
    const traces=[
      [[17,209],[48,184],[65,156],[84,112],[114,153],[135,220],[148,177],[170,176],[199,102],[218,142],[240,96]],
      [[276,209],[303,136],[331,197],[352,165],[386,203],[429,161]],
      [[451,229],[470,186],[483,211],[497,171],[517,214],[544,188],[566,185]]
    ];
    traces.forEach((trace,i)=>{
      line(p,trace,mint,1.4,.29);
      travel(p,trace,frac(t/(4.3-i*.72)+i*.27),mint,.37);
    });
  },
  'plc-batteries'(p,t){
    const lamps=[[316,109],[365,141],[405,152],[437,162],[462,168],[483,174],[500,179],[514,183],[526,186],[538,189],[548,191],[558,194]];
    lamps.forEach(([x,y],i)=>{
      const a=wave(t/2.5-i*.073)**5,c=i===0?warm:'#77ff91';
      light(p,x,y+10,32,c,.88*a);
      for(let j=0;j<3;j++)ellipse(p,x,y+j*(i===0?14:10-i*.44),3,3,'#ffffff',a);
    });
    travel(p,[[232,410],[253,361],[269,318],[276,285]],frac(t*.68),ice);
    travel(p,[[285,390],[300,365],[325,326],[337,291]],frac(t*.68+.57),ice);
  },
  suggestions(p,t){
    const u=frac(t/4.5);
    glimmer(p,[[165,128],[360,130],[482,242],[321,288]],145+414*u,107,'#fff3d7',.55);
    const trunk=[[189,152],[349,198],[483,242]];
    travel(p,trunk,Math.min(1,u*2),warm,.6);
    for(let i=-1;i<=1;i++){
      const end=[566,242+67*i],v=Math.max(0,u*2-1);
      const branch=[[483,242],[507,242],[538,end[1]],end];
      line(p,branch,ice,1.7,.52*wave(u));
      travel(p,branch,Math.min(1,v*1.65),ice,.6);
      if(v>.5)pulse(p,...end,16,ice,(v-.5)*2);
    }
  },
  'co2-forecast'(p,t){
    [[226,75,148,302],[405,74,211,322],[537,51,283,346]].forEach(([x,r,a,b],i)=>{
      const y=lerp(a,b,wave(t/(5.3+i)+.29*i));
      ellipse(p,x,y,r,r*.16,ice,.18);
      ellipse(p,x,y,r,r*.16,ice,.93,2.7,0,Math.PI);
      light(p,x+r*.63,y+r*.12,18,ice,.86);
    });
  },
  'production-costs'(p,t){
    const bottles=[[541,146],[508,132],[468,123],[439,115],[405,110],[373,98],[339,89],[282,77],[213,61],[118,48]];
    const u=frac(t/4.6);
    bottles.forEach(([x,y],i)=>{
      const phase=frac(u-i*.078),r=13+i*2;
      if(phase<.27){
        const a=wave(phase/.27);
        light(p,x,y+88,r*2,'#ffb348',.82*a);
        spark(p,x,y,r,warm,a);
        line(p,[[x-r,y-12],[x-r,y-19],[x+r,y-19],[x+r,y-12]],warm,3,a);
      }
    });
  },
  streaming(p,t){
    const fibres=[
      [[192,164],[275,193],[371,215],[458,239],[526,266]],
      [[225,161],[306,182],[390,199],[477,178],[535,116],[555,78]],
      [[190,225],[313,268],[398,300],[455,362]],
      [[219,210],[320,227],[415,245],[517,290]],
      [[230,165],[316,208],[427,261],[489,323]]
    ];
    fibres.forEach((path,i)=>travel(p,path,frac(t/(1.75+i*.19)+.32*i),ice,.31));
  },
  forecasting(p,t){
    const u=frac(t/5.5),v=u*Math.PI*2;
    glimmer(p,[[139,127],[168,57],[226,23],[312,23],[401,61],[478,151],[488,227],[441,307],[378,333],[261,309],[181,248]],760*u-53,89,'#ffe59e',.62);
    // The edge follows the projected ellipse of the coin.
    const x=313+183*Math.cos(v)*.876-139*Math.sin(v)*.482;
    const y=177+183*Math.cos(v)*.482+139*Math.sin(v)*.876;
    spark(p,x,y,27,warm,.93);
  },
  'image-classification'(p,t){
    const s=wave(t/3.45)**2,r=81-36*s,c=s>.84?mint:'#b4caff';
    for(const a of [-1,1])for(const b of [-1,1]){
      const x=376+a*r,y=186+b*r;
      line(p,[[x-21*a,y],[x,y],[x,y-21*b]],c,3.5,.97);
    }
    light(p,377,185,64,'#816dff',.36*s);
    ellipse(p,377,185,96,121,c,.83,2.5,t*1.9,t*1.9+1.8);
    ellipse(p,377,185,16,16,c,.89*s,2);
  },
  dosing(p,t){
    for(let i=0;i<65;i++){
      const u=frac(t/(1.8+.23*(i%7))+.618*i);
      const x=139+i*53%354+Math.sin(i+u*11)*8+u*(i%2?14:-14),y=303-275*u;
      const a=Math.min(1,u*8,(1-u)*7),r=(2.6+i%5)*(.76+.58*u);
      ellipse(p,x,y,r,r,'#002b4b',.39*a);
      ellipse(p,x,y,r,r,'#c2f5ff',.79*a,1.6);
      ellipse(p,x-r*.31,y-r*.36,r*.31,r*.19,'#ffffff',a);
    }
  },
  industrial(p,t){
    // The flare is near the upper edge. Keep the top aligned at every card width.
    light(p,348,62,106,'#ff7325',.21+.22*wave(t*1.4));
    for(let i=0;i<15;i++){
      const u=frac(t/(1.4+i%4*.21)+.618*i);
      const x=312+126*u+Math.sin(u*14+i)*18*u,y=108-103*u+Math.sin(i*12)*34*u;
      light(p,x,y,(1-u)*19+6,i%2?'#ff6814':'#ffb820',.84*wave(u));
      ellipse(p,x,y,1.2+3*(1-u),1.8+5*(1-u),warm,wave(u));
    }
    const s=frac(t/2.9);
    for(let i=0;i<2;i++)ellipse(p,296,124,23+s*71+i*16,23+s*71+i*16,ice,.71*wave(s),2,2.5,3.82);
    pulse(p,296,124,20,ice,s);
  },
  rfid(p,t){
    const u=frac(t/2.65);
    for(let i=0;i<8;i++){
      const a=wave(frac(u-i*.062))**4;
      if(i<4)ellipse(p,313,194,29+i*9,36+i*10,ice,a,5,-.59,.6,-.12);
      else{
        const x=414+[0,10,20,30][i-4],r=14+(i-4)*11;
        const curve=Array.from({length:13},(_,j)=>[x+(3+3*(i-4))*Math.sin(Math.PI*j/12),184-r+j*r/6]);
        line(p,curve,'#dfffff',6,a);
        light(p,x+5,184,28,ice,.58*a);
      }
    }
    line(p,[[371,60],[479,38]],mint,5,wave(u)**4);
  }
};

export default scenes;

import { PALETTES, CAMERA } from './config.js';

/* Canvas landscape + particle sculpture. Framework-agnostic: createScene(canvas) returns a small control API. */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function mix(c1,c2,t){return [lerp(c1[0],c2[0],t),lerp(c1[1],c2[1],t),lerp(c1[2],c2[2],t)];}
function css(c,a){return 'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a==null?1:a)+')';}
function mk(w,hh){var c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,hh|0);return c;}
var WHITE=[255,255,255];

function hillTop(x,W,H){var k=x/W;return H*(0.60-0.06*Math.pow(Math.max(0,1-k/0.55),1.6)-0.010*Math.sin(k*7+1)+0.006*Math.sin(k*23));}
function shoreY(x,W,H){var k=x/W;return H*(0.655+0.006*Math.sin(k*9+2)+0.004*Math.sin(k*31));}

function buildSky(W,H,u,P,rand){
  var c=mk(W,H),g=c.getContext('2d');
  var gr=g.createLinearGradient(0,0,0,H*0.66);
  gr.addColorStop(0,css(P.skyTop));gr.addColorStop(.55,css(P.skyMid));gr.addColorStop(1,css(P.skyBot));
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  function cloud(x,y,r,sx,sy,col,a){
    g.save();g.translate(x,y);g.scale(sx,sy);
    var rg=g.createRadialGradient(0,0,0,0,0,r);
    rg.addColorStop(0,css(col,a));rg.addColorStop(.55,css(col,a*.45));rg.addColorStop(1,css(col,0));
    g.fillStyle=rg;g.beginPath();g.arc(0,0,r,0,6.2832);g.fill();g.restore();
  }
  cloud(W*.86,H*.13,W*.20,1.3,.55,P.tint,.55);
  cloud(W*.12,H*.24,W*.16,1.2,.6,P.tint,.45);
  cloud(W*.42,H*.10,W*.18,1.6,.45,P.tint,.30);
  cloud(W*.62,H*.31,W*.14,1.4,.4,P.tint,.25);
  for(var i=0;i<18;i++){cloud(rand()*W,H*(.04+rand()*.46),(60+rand()*150)*u,1.5+rand()*1.2,.32+rand()*.22,P.cloud,.22+rand()*.25);}
  cloud(W*.5,H*.58,W*.55,1,.28,P.glow,.55);
  for(var j=0;j<70;j++){
    g.fillStyle=css(WHITE,.25+rand()*.5);g.beginPath();
    g.arc(rand()*W,rand()*H*.55,(.5+rand()*1.3)*u*.9,0,6.2832);g.fill();
  }
  return c;
}

function desat(c,a){var l=c[0]*.3+c[1]*.59+c[2]*.11;return mix(c,[l,l,l],a);}

/* A weathered boulder: smooth rounded outline, light from the left, soft strata and fracture planes. */
function boulder(g,cx,base,w,hh,lit,dark,rand,u){
  var T=[[-.5,0],[-.49,.26],[-.4,.58],[-.25,.82],[-.06,.95],[.14,.93],[.31,.76],[.44,.42],[.5,0]],tilt=(rand()-.5)*.3,P=[];
  T.forEach(function(q,i){
    var e=(i===0||i===T.length-1);
    var y=e?0:clamp(q[1]*(.86+rand()*.22)*(1+tilt*q[0]),.05,1);
    P.push([cx+(q[0]+(e?0:(rand()-.5)*.07))*w,base-y*hh]);
  });
  function path(){
    g.beginPath();g.moveTo(P[0][0],P[0][1]);
    for(var i=1;i<P.length-1;i++){g.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);}
    g.lineTo(P[P.length-1][0],P[P.length-1][1]);g.closePath();
  }
  g.save();path();g.clip();
  var gr=g.createLinearGradient(cx-w*.5,0,cx+w*.5,0);
  gr.addColorStop(0,css(mix(lit,WHITE,.1)));gr.addColorStop(.42,css(lit));gr.addColorStop(.74,css(mix(lit,dark,.62)));gr.addColorStop(1,css(dark));
  g.fillStyle=gr;g.fillRect(cx-w*.6,base-hh*1.1,w*1.2,hh*1.2);
  var k,x1,x2;
  for(k=0;k<3;k++){
    x1=cx+(-.3+rand()*.6)*w;x2=x1+w*(.1+rand()*.2);
    g.fillStyle=css(dark,.05+rand()*.09);g.beginPath();
    g.moveTo(x1,base-hh*1.05);g.lineTo(x2,base-hh*1.05);g.lineTo(x2+(rand()-.5)*w*.2,base+6*u);g.lineTo(x1+(rand()-.5)*w*.2,base+6*u);g.closePath();g.fill();
  }
  var ns=3+Math.floor(rand()*4);
  for(k=0;k<ns;k++){
    var y=base-hh*(.14+rand()*.7),ty=(rand()-.5)*.08*w;
    g.strokeStyle=css(dark,.12+rand()*.1);g.lineWidth=(1+rand()*1.6)*u;g.beginPath();
    g.moveTo(cx-w*.56,y);g.quadraticCurveTo(cx,y+ty*.5+(rand()-.5)*hh*.05,cx+w*.56,y+ty);g.stroke();
    g.strokeStyle=css(WHITE,.06);g.lineWidth=u;g.beginPath();
    g.moveTo(cx-w*.56,y+1.8*u);g.quadraticCurveTo(cx,y+1.8*u+ty*.5,cx+w*.56,y+1.8*u+ty);g.stroke();
  }
  var tl=g.createLinearGradient(0,base-hh,0,base-hh*.5);
  tl.addColorStop(0,css(WHITE,.2));tl.addColorStop(1,css(WHITE,0));
  g.fillStyle=tl;g.fillRect(cx-w*.6,base-hh*1.1,w*1.2,hh*.7);
  var ao=g.createLinearGradient(0,base-hh*.4,0,base);
  ao.addColorStop(0,css(dark,0));ao.addColorStop(1,css(dark,.5));
  g.fillStyle=ao;g.fillRect(cx-w*.6,base-hh*.4,w*1.2,hh*.5);
  g.restore();
}

function buildRocks(W,H,u,P,rand,pad){
  function mist(g,baseFog,topFog){
    g.globalCompositeOperation='source-atop';
    var fg=g.createLinearGradient(0,H*.34,0,H*.64);
    fg.addColorStop(0,css(P.fog,topFog));fg.addColorStop(1,css(P.fog,baseFog));
    g.fillStyle=fg;g.fillRect(-pad,0,W+2*pad,H);
    g.globalCompositeOperation='source-over';
  }
  /* smooth, hazy ridge line: distant rolling hills */
  function ridge(g,y0,amps,ph,fogAmt,lift){
    var lit=mix(P.rockLit,P.fog,fogAmt),x,path=new Path2D();
    function ry(x){
      var k=x/W,y=y0;
      for(var i=0;i<amps.length;i++)y+=amps[i][0]*u*Math.sin(k*amps[i][1]*6.2832+ph+i*1.7);
      return y-lift*Math.max(0,1-k/.55);
    }
    path.moveTo(-pad-4,H*.7);
    for(x=-pad-4;x<=W+pad+4;x+=8)path.lineTo(x,ry(x));
    path.lineTo(W+pad+4,H*.7);path.closePath();
    var gr=g.createLinearGradient(0,y0-90*u,0,H*.64);
    gr.addColorStop(0,css(mix(lit,WHITE,.12)));gr.addColorStop(1,css(mix(lit,P.fog,.5)));
    g.fillStyle=gr;g.fill(path);
    return ry;
  }
  /* a few outcrops spread across the width, each a main boulder with small companions */
  function outcrops(g,n,cfg){
    var i,j;
    for(i=0;i<n;i++){
      var cx=(i+.25+rand()*.5)/n*(W+2*pad)-pad;
      var frame=1+.35*Math.max(0,1-cx/(W*.5));
      var w=(cfg.w[0]+rand()*(cfg.w[1]-cfg.w[0]))*u,hh=(cfg.h[0]+rand()*(cfg.h[1]-cfg.h[0]))*u*frame;
      var lit=desat(mix(P.rockLit,P.fog,cfg.fog),cfg.desat),dark=desat(mix(P.rockDark,P.fog,cfg.fog),cfg.desat);
      var comp=cfg.comp?1+Math.floor(rand()*2):0;
      for(j=0;j<comp;j++){
        var side=rand()<.5?-1:1,cw=w*(.38+rand()*.25),ch=hh*(.35+rand()*.3);
        var ccx=cx+side*w*(.42+rand()*.2);
        boulder(g,ccx,hillTop(ccx,W,H)+34*u,cw,ch,lit,dark,rand,u);
      }
      boulder(g,cx,hillTop(cx,W,H)+34*u,w,hh,lit,dark,rand,u);
    }
  }
  var back=mk(W+2*pad,H),gb=back.getContext('2d');gb.translate(pad,0);
  ridge(gb,H*.455,[[34,1.1],[16,2.7],[7,6.3]],.6,.8,H*.05);
  mist(gb,.5,.05);
  ridge(gb,H*.505,[[28,1.5],[13,3.4],[6,7.9]],2.4,.62,H*.045);
  outcrops(gb,4,{w:[260,400],h:[110,180],fog:.36,desat:.1,comp:false});
  mist(gb,.36,.03);
  var front=mk(W+2*pad,H),gf=front.getContext('2d');gf.translate(pad,0);
  outcrops(gf,4,{w:[210,340],h:[95,170],fog:.02,desat:0,comp:true});
  mist(gf,.16,0);
  return {back:back,front:front};
}

function buildHill(W,H,u,P,rand,pad){
  var c=mk(W+2*pad,H),g=c.getContext('2d');g.translate(pad,0);
  var x,path=new Path2D();
  path.moveTo(-pad-4,hillTop(-pad-4,W,H));
  for(x=-pad-4;x<=W+pad+4;x+=6)path.lineTo(x,hillTop(x,W,H));
  for(x=W+pad+4;x>=-pad-4;x-=6)path.lineTo(x,shoreY(x,W,H));
  path.closePath();
  var gr=g.createLinearGradient(0,H*.5,0,H*.66);
  gr.addColorStop(0,css(P.hillTop));gr.addColorStop(1,css(P.hillBot));
  g.fillStyle=gr;g.fill(path);
  g.save();g.clip(path);g.lineCap='round';
  var i,j,y0,y1,y,len,lean,col;
  for(i=0;i<5200;i++){
    x=-pad+rand()*(W+2*pad);y0=hillTop(x,W,H);y1=shoreY(x,W,H);y=y0+rand()*(y1-y0);
    col=mix(P.hillBot,P.grassLight,Math.pow(rand(),2)*.9);
    g.strokeStyle=css(col,.25+rand()*.35);g.lineWidth=(1+rand()*1.4)*u;
    len=(6+rand()*16)*u;lean=(rand()-.5)*6*u;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+lean,y-len);g.stroke();
  }
  for(i=0;i<1800;i++){
    x=-pad+rand()*(W+2*pad);y=hillTop(x,W,H)+rand()*12*u;
    g.strokeStyle=css(mix(P.grassLight,WHITE,.18),.25+rand()*.3);g.lineWidth=(1+rand())*u;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+(rand()-.5)*5*u,y-(8+rand()*18)*u);g.stroke();
  }
  for(i=0;i<46;i++){
    x=-pad+rand()*(W+2*pad);y0=hillTop(x,W,H);y1=shoreY(x,W,H);y=y0+rand()*(y1-y0);
    var pr=(90+rand()*190)*u,pc=rand()<.5?P.grassLight:P.hillBot;
    g.save();g.translate(x,y);g.scale(1,.28);
    var pg=g.createRadialGradient(0,0,0,0,0,pr);pg.addColorStop(0,css(pc,.16));pg.addColorStop(1,css(pc,0));
    g.fillStyle=pg;g.beginPath();g.arc(0,0,pr,0,6.2832);g.fill();g.restore();
  }
  var sg=g.createLinearGradient(0,H*.6,0,H*.66);
  sg.addColorStop(0,css(P.hillBot,0));sg.addColorStop(1,css(P.hillBot,.5));
  g.fillStyle=sg;g.fillRect(-pad,H*.55,W+2*pad,H*.13);
  g.restore();
  /* fringe: individual blades that poke above the ridge so the edge is not a hard cut-out */
  g.lineCap='round';
  for(i=0;i<3400;i++){
    x=-pad+rand()*(W+2*pad);y=hillTop(x,W,H)+(rand()*7-1)*u;
    var fl=(6+Math.pow(rand(),1.7)*24)*u*(.75+.25*Math.sin(x/(60*u)));
    col=mix(P.hillBot,P.hillTop,.3+rand()*.7);
    g.strokeStyle=css(col,.3+rand()*.4);g.lineWidth=(.8+rand()*1.1)*u;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(rand()-.5)*3*u,y-fl*.6,x+(rand()-.5)*9*u,y-fl);g.stroke();
  }
  /* depth: haze over the far part of the slope, fading to full colour near the water */
  g.globalCompositeOperation='source-atop';
  var hz=g.createLinearGradient(0,H*.5,0,H*.64);
  hz.addColorStop(0,css(desat(P.fog,.2),.55));hz.addColorStop(.5,css(desat(P.fog,.2),.2));hz.addColorStop(1,css(P.fog,0));
  g.fillStyle=hz;g.fillRect(-pad,H*.45,W+2*pad,H*.21);
  g.globalCompositeOperation='source-over';
  for(x=-pad-60*u;x<W+pad+60*u;x+=(70+rand()*60)*u){
    var my=hillTop(x,W,H)+(rand()*10-2)*u,mr=(110+rand()*120)*u;
    g.save();g.translate(x,my);g.scale(1,.2);
    var mg=g.createRadialGradient(0,0,0,0,0,mr);
    mg.addColorStop(0,css(P.fog,.26));mg.addColorStop(.6,css(P.fog,.1));mg.addColorStop(1,css(P.fog,0));
    g.fillStyle=mg;g.beginPath();g.arc(0,0,mr,0,6.2832);g.fill();g.restore();
  }
  g.strokeStyle=css(mix(P.water[0],WHITE,.5),.55);g.lineWidth=3*u;g.beginPath();
  for(x=-pad-4;x<=W+pad+4;x+=6){if(x<-pad)g.moveTo(x,shoreY(x,W,H)+1.5*u);else g.lineTo(x,shoreY(x,W,H)+1.5*u);}
  g.stroke();
  return c;
}

function buildWater(W,H,u,P,rand,pad){
  var c=mk(W+2*pad,H),g=c.getContext('2d');g.translate(pad,0);
  var y0=H*.62;
  var gr=g.createLinearGradient(0,y0,0,H);
  gr.addColorStop(0,css(P.water[0]));gr.addColorStop(.45,css(P.water[1]));gr.addColorStop(1,css(P.water[2]));
  g.fillStyle=gr;g.fillRect(-pad,y0,W+2*pad,H-y0);
  for(var i=0;i<46;i++){
    g.fillStyle=css(WHITE,.04+rand()*.06);
    g.fillRect(-pad+rand()*(W+2*pad),y0+rand()*(H-y0)*.8,(80+rand()*300)*u,(1+rand()*2)*u);
  }
  return c;
}

function buildVig(W,H,P){
  var c=mk(W,H),g=c.getContext('2d');
  var rg=g.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.78);
  var d=mix(P.hillBot,[0,0,20],.5);
  rg.addColorStop(0,css(d,0));rg.addColorStop(1,css(d,.32));
  g.fillStyle=rg;g.fillRect(0,0,W,H);
  return c;
}

/* Möbius-strip particle sculpture */
function makeParticles(N){
  var rand=mulberry32(21);
  var p={n:N,x:new Float32Array(N),y:new Float32Array(N),z:new Float32Array(N),ringX:new Float32Array(N),ringY:new Float32Array(N),ringZ:new Float32Array(N),c:new Float32Array(N),h:new Float32Array(N),s:new Float32Array(N),ph:new Float32Array(N)};
  for(var i=0;i<N;i++){
    var u=rand()*Math.PI*2;
    var v=(rand()+rand()-1);
    var w=v*.95;
    var jit=rand()<.1?.22:.035;
    p.x[i]=((1+w*Math.cos(u/2))*Math.cos(u))*.74+(rand()-.5)*jit;
    p.y[i]=((1+w*Math.cos(u/2))*Math.sin(u))*.74+(rand()-.5)*jit;
    p.z[i]=(w*Math.sin(u/2))*.74+(rand()-.5)*jit;
    var theta=rand()*Math.PI*2,minor=.18;
    var radius=.72+minor*Math.cos(theta);
    p.ringX[i]=radius*Math.cos(u)+(rand()-.5)*jit;
    p.ringY[i]=radius*Math.sin(u)+(rand()-.5)*jit;
    p.ringZ[i]=minor*Math.sin(theta)+(rand()-.5)*jit;
    p.c[i]=Math.min(1,Math.abs(v));
    p.h[i]=rand();p.s[i]=rand();p.ph[i]=rand();
  }
  return p;
}

export function createScene(canvas){
  var ctx=canvas.getContext('2d');
  var st={W:0,H:0,dpr:1,u:1,pad:0,yM:0,pal:PALETTES.blue,L:null,
    cam:{x:.5,y:.4,s:1},tgt:{x:.5,y:.4,s:1},raw:CAMERA.home,camInit:false,strip:0,
    mx:0,my:0,tx:0,ty:0,motion:1,count:10500,burst:0,t:0,angle:0,last:0,raf:0,dead:false,
    blades:[],groups:[],reeds:[],specks:[],ripples:[],    waterWaves:[],nextWaterWave:2};
  var sc=null,scS=0,refl=null,reflH=0,yR0=0,fRocks=null,fRocksB=null,fHill=null;
  var parts=makeParticles(11000);
  var X=new Float32Array(parts.n),Y=new Float32Array(parts.n),RR=new Float32Array(parts.n),BK=new Uint8Array(parts.n);

  function applyCam(){
    var c=st.raw,narrow=st.W/st.dpr<760;
    st.tgt=narrow
      ? c===CAMERA.home?{x:.5,y:.38,s:.95}:{x:.5,y:.12,s:.34}
      : {x:c.x,y:c.y,s:c.s};
    if(!st.camInit&&st.W){st.cam={x:st.tgt.x,y:st.tgt.y,s:st.tgt.s};st.camInit=true;}
  }

  function build(){
    var W=st.W=canvas.width,H=st.H=canvas.height;
    var u=st.u=Math.max(H/1200,W/1600),P=st.pal,pad=st.pad=Math.ceil(24*u);
    var rand=mulberry32(11),i;
    st.yM=H*.655;
    var skyC=buildSky(W,H,u,P,rand),rk=buildRocks(W,H,u,P,rand,pad);
    st.L={sky:skyC,rocks:rk.front,rocksB:rk.back,hill:buildHill(W,H,u,P,rand,pad),water:buildWater(W,H,u,P,rand,pad),vig:buildVig(W,H,P)};
    var Rmax=Math.min(.15*H,.32*W);
    scS=Math.ceil(Rmax*3.7);sc=mk(scS,scS);
    yR0=Math.floor(H*.635);reflH=Math.ceil(H*.26);refl=mk(W,reflH);
    /* Pre-flip rocks and hill about the shoreline itself (column by column) so each reflection starts exactly where the grass meets the water */
    function flipCol(src){
      var c=mk(src.width,reflH),g=c.getContext('2d'),sw=2,D=reflH;
      for(var cx=0;cx<src.width;cx+=sw){
        var w2=Math.min(sw,src.width-cx),sy=Math.round(shoreY(cx-pad+sw/2,W,H));
        g.setTransform(1,0,0,-1,0,2*sy-yR0);
        g.drawImage(src,cx,sy-D,w2,D,cx,sy-D,w2,D);
      }
      g.setTransform(1,0,0,1,0,0);
      return c;
    }
    fRocks=flipCol(st.L.rocks);fRocksB=flipCol(st.L.rocksB);fHill=flipCol(st.L.hill);
    /* foreground grass */
    var nb=Math.round(clamp(W/u/1600,.55,1.5)*1150);
    st.blades=[];
    for(i=0;i<nb;i++){
      var x=rand(),dep=Math.pow(rand(),.8),edge=Math.pow(Math.abs(x-.5)*2,1.4);
      var hg=(30+rand()*80)*u*(.55+edge*1.1)*(.6+dep*.8);
      st.blades.push({x:x,y:H*(.905+dep*.12),h:hg,w:(2.6+rand()*4)*u*(.7+dep*.8),lean:(rand()-.5)*hg*.5,ph:rand()*6.28,sp:.6+rand()*.8,dep:dep,shade:Math.min(5,Math.floor(dep*6))});
    }
    st.groups=[[],[],[],[],[],[]];
    st.blades.sort(function(a,b){return a.dep-b.dep;}).forEach(function(b){st.groups[b.shade].push(b);});
    st.reeds=[];
    for(i=0;i<12;i++){
      var rl=[],nl=3+Math.floor(rand()*3),q;
      for(q=0;q<nl;q++)rl.push({off:(rand()-.5)*14,lean:(rand()-.5)*.5,len:.5+rand()*.3,w:2.4+rand()*2.2,ph:rand()*6.28});
      st.reeds.push({x:rand()<.5?rand()*.2:.8+rand()*.2,h:(.16+rand()*.15)*H,ph:rand()*6.28,leaves:rl});
    }
    st.specks=[];
    for(i=0;i<30;i++){st.specks.push({x:rand(),y:.05+rand()*.55,vx:(.004+rand()*.01)*(rand()<.5?-1:1),ph:rand()*6.28,r:(1.4+rand()*2.6)*u,rot:rand()*3});}
    st.ripples=[];
    for(i=0;i<70;i++){
      var yy=st.yM+H*.02+rand()*(H*.9-st.yM-H*.02),d=(yy-st.yM)/(H-st.yM);
      st.ripples.push({x:rand(),y:yy,len:(20+rand()*90)*u*(.5+d),ph:rand()*6.28});
    }
    st.waterWaves=[];
    st.nextWaterWave=1.5+rand()*2;
    applyCam();
  }

  function resize(){
    var dpr=Math.min(window.devicePixelRatio||1,1.75);
    var w=Math.max(1,Math.round(canvas.clientWidth*dpr)),hh=Math.max(1,Math.round(canvas.clientHeight*dpr));
    if(st.L&&w===canvas.width&&hh===canvas.height)return;
    canvas.width=w;canvas.height=hh;st.dpr=dpr;build();
  }
  var rt=0;
  function onResize(){clearTimeout(rt);rt=setTimeout(resize,140);}
  function onMove(e){st.tx=e.clientX/window.innerWidth*2-1;st.ty=e.clientY/window.innerHeight*2-1;}
  window.addEventListener('resize',onResize);
  window.addEventListener('pointermove',onMove,{passive:true});

  function drawSculpture(R,t){
    var g=sc.getContext('2d'),P=st.pal,u=st.u,c=scS/2,i,b;
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,scS,scS);
    g.globalCompositeOperation='source-over';
    var gl=g.createRadialGradient(c,c,R*.1,c,c,R*1.6);
    gl.addColorStop(0,css(WHITE,.28));gl.addColorStop(.45,css(P.p1,.10));gl.addColorStop(1,css(P.p3,0));
    g.fillStyle=gl;g.fillRect(0,0,scS,scS);
    var n=Math.min(parts.n,st.count);
    var a=st.angle+st.mx*.7,b2=-.38-st.my*.3;
    var ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b2),sb=Math.sin(b2);
    for(i=0;i<n;i++){
      var ph=parts.ph[i];
      var morph=st.strip;
      var x0=parts.x[i]+Math.sin(t*.7+ph*6.283)*.012;
      var y0=parts.y[i]+Math.cos(t*.6+ph*5)*.012;
      var z0=parts.z[i];
      var x1=x0*ca+z0*sa,z1=-x0*sa+z0*ca;
      var y2=y0*cb-z1*sb,z2=y0*sb+z1*cb;
      x1+=(parts.ringX[i]-x1)*morph;
      y2+=(parts.ringY[i]-y2)*morph;
      z2+=(parts.ringZ[i]-z2)*morph;
      var k=1/(1-z2*.22);
      X[i]=c+x1*R*k;Y[i]=c+y2*R*k;
      var d=clamp((z2+1.4)/2.8,0,1),lit=clamp(.5+z2*.35,0,1);
      var w=Math.pow(1-parts.c[i],1.6)*.75+lit*.35-.1;
      var wb=clamp(Math.floor(w*5),0,4),db=d<.38?0:d<.66?1:2;
      BK[i]=db*10+wb*2+(parts.h[i]<.5?0:1);
      RR[i]=(1.5+parts.s[i]*2.1)*u*(.7+d*.6)*.9;
    }
    var alphas=[.6,.82,1];
    for(b=0;b<30;b++){
      var db2=Math.floor(b/10),r=b%10,wb2=Math.floor(r/2),hue=r%2;
      var col=mix(hue?P.p3:P.p1,WHITE,wb2/4*.9+.05);
      g.fillStyle=css(col,alphas[db2]);g.beginPath();
      for(i=0;i<n;i++){if(BK[i]===b){g.moveTo(X[i]+RR[i],Y[i]);g.arc(X[i],Y[i],RR[i],0,6.2832);}}
      g.fill();
    }
    g.fillStyle=css(mix(P.p1,WHITE,.6),.06);g.beginPath();
    for(i=0;i<n;i+=9){if(BK[i]>=10){g.moveTo(X[i]+RR[i]*7,Y[i]);g.arc(X[i],Y[i],RR[i]*7,0,6.2832);}}
    g.fill();
    g.globalCompositeOperation='source-over';
  }

  function frame(now){
    if(st.dead)return;
    st.raf=requestAnimationFrame(frame);
    var W=st.W,H=st.H,u=st.u,P=st.pal,L=st.L;
    if(!L)return;
    var dt=Math.min(.05,Math.max(.001,(now-(st.last||now))/1000));st.last=now;
    var m=st.motion;
    st.t+=dt*m;var t=st.t;
    if(m){
      st.nextWaterWave-=dt;
      if(st.nextWaterWave<=0){
        st.waterWaves.push({x:(.12+Math.random()*.76)*W,y:(.69+Math.random()*.13)*H,life:0});
        st.nextWaterWave=2.5+Math.random()*3.5;
      }
    }
    var km=1-Math.exp(-dt*4),kc=1-Math.exp(-dt*3.2);
    st.mx+=(st.tx*m-st.mx)*km;st.my+=(st.ty*m-st.my)*km;
    st.cam.x+=(st.tgt.x-st.cam.x)*kc;st.cam.y+=(st.tgt.y-st.cam.y)*kc;st.cam.s+=(st.tgt.s-st.cam.s)*kc;
    st.strip+=((st.raw===CAMERA.home?0:1)-st.strip)*kc;
    st.burst*=Math.exp(-dt*2.2);
    st.angle+=dt*(.20+st.burst*2.6)*m;
    var pad=st.pad,yM=st.yM,mx=st.mx,my=st.my,i,j;

    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    ctx.drawImage(L.sky,-W*.02-mx*5*u,-H*.02-my*3*u,W*1.04,H*1.04);

    function lay(img,ox,sy,sh){ctx.drawImage(img,0,sy,img.width,sh,-pad+ox,sy,img.width,sh);}
    var rox=-mx*9*u,roxB=-mx*5*u;
    lay(L.rocksB,roxB,H*.18,H*.52);
    lay(L.rocks,rox,H*.18,H*.52);

    var R=Math.min(.15*H,.32*W)*st.cam.s*(1+st.burst*.05);
    var innerRoute=st.raw!==CAMERA.home;
    var cx=st.cam.x*W-(innerRoute?0:mx*14*u);
    var cy=st.cam.y*H-(innerRoute?0:my*8*u)+(innerRoute?0:Math.sin(t*.6)*4*u);
    var sculptureX=cx-scS/2,sculptureY=cy-scS/2;
    drawSculpture(R,t);
    ctx.drawImage(sc,sculptureX,sculptureY);

    lay(L.water,0,H*.6,H*.4);

    var rc=refl.getContext('2d');
    rc.setTransform(1,0,0,1,0,0);rc.globalAlpha=1;rc.clearRect(0,0,W,reflH);
    rc.drawImage(fRocksB,-pad+roxB,0);
    rc.drawImage(fRocks,-pad+rox,0);
    rc.setTransform(1,0,0,-1,0,2*yM-yR0);
    rc.globalAlpha=.9;rc.drawImage(sc,sculptureX,sculptureY);rc.globalAlpha=1;
    rc.setTransform(1,0,0,1,0,0);
    rc.drawImage(fHill,-pad-mx*14*u,0);
    var step=Math.max(2,Math.round(3*u));
    for(j=0;j<reflH;j+=step){
      var ry=yR0+j,dd=ry-yM,f=clamp(dd/(H*.22),0,1);
      ctx.globalAlpha=.55*Math.pow(1-f,1.3);
      var off=Math.sin(dd/u*.09+t*1.6)*(1.2+f*5)*u+Math.sin(dd/u*.031-t*.9)*(.8+f*3)*u;
      ctx.drawImage(refl,0,j,W,step,off,ry,W,step);
    }
    ctx.globalAlpha=1;

    ctx.strokeStyle=css(WHITE,.3);ctx.lineWidth=Math.max(1,u);ctx.lineCap='round';ctx.beginPath();
    for(i=0;i<st.ripples.length;i++){
      var rp=st.ripples[i],rx=rp.x*W+Math.sin(t*.5+rp.ph)*8*u,al=Math.sin(t*.8+rp.ph);
      if(al>-.2){ctx.moveTo(rx,rp.y);ctx.lineTo(rx+rp.len*(.7+.3*al),rp.y);}
    }
    ctx.stroke();

    for(i=st.waterWaves.length-1;i>=0;i--){
      var wave=st.waterWaves[i];
      wave.life+=dt*m;
      if(wave.life>=3.2){st.waterWaves.splice(i,1);continue;}
      var progress=wave.life/3.2;
      ctx.strokeStyle=css(WHITE,(1-progress)*.38);
      ctx.lineWidth=Math.max(1,u*(1-progress));
      ctx.beginPath();
      for(j=0;j<3;j++){
        var radius=(progress*96-j*24)*u;
        if(radius>0)ctx.ellipse(wave.x,wave.y,radius,radius*.32,0,0,6.2832);
      }
      ctx.stroke();
    }

    /* duck */
    /* swims slowly left to right and re-enters from the left edge off screen, so the loop never shows a jump */
    var du=u*1.6;
    var dx=((((.545+t*.011+.07)%1.14)+1.14)%1.14-.07)*W,dy=yM+H*.03+Math.sin(t*1.3)*.6*du;
    ctx.strokeStyle=css(WHITE,.22);ctx.lineWidth=Math.max(1,du*.8);ctx.beginPath();
    ctx.moveTo(dx-8*du,dy+1.5*du);ctx.lineTo(dx-46*du,dy-1*du+Math.sin(t*.9)*1.2*du);
    ctx.moveTo(dx-8*du,dy+2.6*du);ctx.lineTo(dx-46*du,dy+5.2*du+Math.sin(t*.9+1)*1.2*du);ctx.stroke();
    ctx.strokeStyle=css(WHITE,.35);ctx.lineWidth=Math.max(1,du*.9);
    for(i=0;i<2;i++){
      var rr=((t*.35+i*.5)%1);
      ctx.globalAlpha=(1-rr)*.6;ctx.beginPath();ctx.ellipse(dx,dy+2*du,(8+rr*26)*du,(2+rr*6)*du,0,0,6.2832);ctx.stroke();
    }
    ctx.globalAlpha=1;
    ctx.fillStyle=css(mix(P.rockDark,[0,0,30],.45));
    ctx.beginPath();ctx.ellipse(dx,dy,8*du,3.4*du,0,0,6.2832);ctx.fill();
    ctx.beginPath();ctx.arc(dx+7*du,dy-4.4*du,2.5*du,0,6.2832);ctx.fill();
    ctx.beginPath();ctx.moveTo(dx+6.4*du,dy-3*du);ctx.lineTo(dx+7.6*du,dy-3*du);ctx.lineTo(dx+7*du,dy+.5*du);ctx.fill();
    ctx.beginPath();ctx.moveTo(dx-7*du,dy-1*du);ctx.lineTo(dx-11*du,dy-3.2*du);ctx.lineTo(dx-6*du,dy+1*du);ctx.fill();

    lay(L.hill,-mx*14*u,H*.46,H*.24);

    /* drifting seeds */
    ctx.fillStyle=css(mix(P.rockDark,[0,0,40],.3),.8);
    for(i=0;i<st.specks.length;i++){
      var sp=st.specks[i];
      sp.x+=sp.vx*dt*m*.6;if(sp.x>1.02)sp.x=-.02;if(sp.x<-.02)sp.x=1.02;
      ctx.beginPath();
      ctx.ellipse(sp.x*W-mx*20*u,(sp.y+Math.sin(t*.4+sp.ph)*.012)*H,sp.r,sp.r*.6,sp.rot+t*.2*m,0,6.2832);ctx.fill();
    }

    /* foreground grass */
    var gg=ctx.createLinearGradient(0,H*.9,0,H);
    gg.addColorStop(0,css(P.grassDark,0));gg.addColorStop(1,css(P.grassDark,.95));
    ctx.fillStyle=gg;ctx.fillRect(0,H*.9,W,H*.1);
    ctx.strokeStyle=css(P.grassDark);ctx.lineCap='round';
    for(i=0;i<st.reeds.length;i++){
      var rd=st.reeds[i],bx=rd.x*W-mx*30*u,sw=Math.sin(t*.7+rd.ph)*rd.h*.05+mx*-rd.h*.03,q2;
      ctx.fillStyle=css(P.grassDark);
      /* cattail leaves: long flat straps rising from the base */
      for(q2=0;q2<rd.leaves.length;q2++){
        var lf=rd.leaves[q2],lx=bx+lf.off*u,lh=rd.h*lf.len,lsw=Math.sin(t*.8+lf.ph)*lh*.05+sw*.5;
        var ltx=lx+lf.lean*lh+lsw,lty=H-lh;
        ctx.beginPath();ctx.moveTo(lx-lf.w*u,H*1.01);
        ctx.quadraticCurveTo(lx-lf.w*.4*u+lf.lean*lh*.2+lsw*.3,H-lh*.55,ltx,lty);
        ctx.quadraticCurveTo(lx+lf.w*.4*u+lf.lean*lh*.2+lsw*.3,H-lh*.55,lx+lf.w*u,H*1.01);ctx.fill();
      }
      /* tall stem with the sausage shaped brown seed head and a thin tip */
      var tx=bx+sw+(rd.x<.5?1:-1)*rd.h*.1,ty=H-rd.h,cx2=bx+sw*.2,cy2=H-rd.h*.55;
      ctx.strokeStyle=css(P.grassDark);ctx.lineWidth=1.8*u;ctx.beginPath();ctx.moveTo(bx,H*1.01);ctx.quadraticCurveTo(cx2,cy2,tx,ty);ctx.stroke();
      var ang=Math.atan2(tx-cx2,-(ty-cy2)),cw=7.4*u,cl=Math.max(24*u,rd.h*.14),ct=11*u;
      ctx.save();ctx.translate(tx,ty);ctx.rotate(ang);
      ctx.fillStyle=css(mix(P.grassDark,[24,16,10],.42));
      ctx.beginPath();ctx.moveTo(-cw/2,ct+cw/2);ctx.arc(0,ct+cw/2,cw/2,Math.PI,0);ctx.lineTo(cw/2,ct+cl-cw/2);ctx.arc(0,ct+cl-cw/2,cw/2,0,Math.PI);ctx.closePath();ctx.fill();
      ctx.strokeStyle=css(mix(P.grassLight,WHITE,.2),.3);ctx.lineWidth=1.1*u;ctx.beginPath();ctx.moveTo(-cw*.22,ct+cw*.5);ctx.lineTo(-cw*.22,ct+cl-cw*.5);ctx.stroke();
      ctx.restore();
    }
    for(var s=0;s<6;s++){
      ctx.fillStyle=css(mix(P.grassLight,P.grassDark,s/5));ctx.beginPath();
      var grp=st.groups[s];
      for(i=0;i<grp.length;i++){
        var b=grp[i],bx2=b.x*W-mx*26*u*b.dep;
        var sway=Math.sin(t*b.sp+b.ph+b.x*6)*b.h*.09-mx*b.h*.05;
        var tipX=bx2+b.lean+sway,tipY=b.y-b.h;
        ctx.moveTo(bx2-b.w,b.y);
        ctx.quadraticCurveTo(bx2-b.w*.3+b.lean*.2+sway*.3,b.y-b.h*.55,tipX,tipY);
        ctx.quadraticCurveTo(bx2+b.w*.3+b.lean*.2+sway*.3,b.y-b.h*.55,bx2+b.w,b.y);
      }
      ctx.fill();
    }
    ctx.drawImage(L.vig,0,0);
  }
  st.raf=requestAnimationFrame(frame);
  resize();

  return {
    setPalette:function(p){st.pal=p;if(st.W)build();},
    setCamera:function(c){st.raw=c;applyCam();},
    setMotion:function(v){st.motion=v?1:0;},
    setDetail:function(v){st.count=v==='low'?4000:10500;},
    pulse:function(){if(st.motion)st.burst=1;},
    destroy:function(){st.dead=true;cancelAnimationFrame(st.raf);clearTimeout(rt);window.removeEventListener('resize',onResize);window.removeEventListener('pointermove',onMove);}
  };
}

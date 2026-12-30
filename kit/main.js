import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
await document.fonts.load('900 80px O');await document.fonts.load('600 80px O');
const VO=await (await fetch('vo/vo.json')).json();
let c0=.2;for(const v of VO){v.s=c0;c0+=v.d+.2;v.e=c0}
VO.at(-1).e+=1.3;export const DUR=VO.at(-1).e;window.VO=VO;window.DUR=DUR;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.prepend(R.domElement);
const S=new T.Scene();{const c=document.createElement('canvas');c.width=8;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#2a0f4a');g.addColorStop(.45,'#7a1a4e');g.addColorStop(.62,'#e0405a');g.addColorStop(1,'#e0405a');x.fillStyle=g;x.fillRect(0,0,8,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;S.background=t}S.fog=new T.Fog('#a82a50',20,62);
const cam=new T.PerspectiveCamera(42,1080/1920,.1,120);
S.add(new T.HemisphereLight('#fff0f2','#5a1a2a',2.1));
const sun=new T.DirectionalLight('#fff',2.6);sun.position.set(7,15,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,far:45});sun.shadow.bias=-.001;S.add(sun);
const rim=new T.DirectionalLight('#ff2d4d',2.5);rim.position.set(-6,6,-10);S.add(rim);
const M=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
const geo={};const box=(w,h,d,m,r=.09)=>{const k=[w,h,d,r]+'';geo[k]??=new RB(w,h,d,2,r);const x=new T.Mesh(geo[k],m);x.castShadow=x.receiveShadow=true;return x};
// floor: a field of keyboard keys
const N=30,fl=new T.InstancedMesh(new RB(1.86,.5,1.86,2,.14),M('#ffffff'),N*N);fl.receiveShadow=true;
{const m=new T.Matrix4(),c=new T.Color();let i=0;for(let a=0;a<N;a++)for(let b=0;b<N;b++){m.setPosition((a-N/2+.5)*2,-.25,(b-N/2+.5)*2);fl.setMatrixAt(i,m);const h=(a*37+b*61+a*b*13)%23;c.set(h==0?'#e02443':h<4?'#8a3350':'#4c3346');fl.setColorAt(i++,c)}}S.add(fl);
// far towers
const tw=new T.Group();for(let i=0;i<34;i++){const a=i/34*6.283,r=25+(i*7%9),h=4+(i*13%12);const b=box(3.2,h,3.2,M(i%5==0?'#c22a48':'#5a2348'),.2);b.castShadow=false;b.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);tw.add(b)}S.add(tw);
function tex(txt,o={}){const c=document.createElement('canvas');c.width=o.w||256;c.height=o.h||256;const x=c.getContext('2d');if(o.bg){x.fillStyle=o.bg;x.beginPath();x.roundRect(4,4,c.width-8,c.height-8,o.r??40);x.fill()}
 x.font=`900 ${o.s||180}px O`;x.textAlign='center';x.textBaseline='middle';if(o.st){x.lineWidth=16;x.lineJoin='round';x.strokeStyle='#000';x.strokeText(txt,c.width/2,c.height/2+6)}x.fillStyle=o.c||'#fff';x.fillText(txt,c.width/2,c.height/2+6);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const tc={};const TX=(t,o)=>tc[t+JSON.stringify(o||0)]??=tex(t,o);
function tag(t,c='#fff',s=1){const m=new T.Sprite(new T.SpriteMaterial({map:TX(t,{w:512,h:128,s:84,c,st:1}),depthTest:false,transparent:true,fog:false}));m.scale.set(3.4*s,.85*s,1);m.renderOrder=5;return m}
function tile(l,hot=true,s=1){const g=new T.Group();const b=box(1.1,1.1,.35,M(hot?'#ff2d4d':'#22161b',hot?{emissive:'#7a0c1e'}:{}),.12);const p=new T.Mesh(new T.PlaneGeometry(.95,.95),new T.MeshBasicMaterial({map:TX(l),transparent:true}));p.position.z=.185;g.add(b,p);g.p=p;g.b=b;g.scale.setScalar(s);g.set=(q)=>{p.material.map=TX(q)};return g}
function guy(o){const g=new T.Group(),sk=M(o.skin||'#f2c48d'),sh=M(o.shirt),pa=M(o.pants||'#26324f'),dk=M('#17131a');
 const body=new T.Group();g.add(body);
 const to=box(1.3,1.35,.72,sh);to.position.y=1.98;body.add(to);
 const hd=new T.Group();hd.position.y=2.68;const hb=box(1.08,1.02,1.02,sk,.16);hb.position.y=.5;hd.add(hb);
 for(const s of[-1,1]){const e=box(.15,.24,.06,dk,.03);e.position.set(.24*s,.56,.51);hd.add(e);const w=box(.05,.06,.02,M('#fff',{emissive:'#fff'}),.01);w.position.set(.24*s+.03,.63,.545);hd.add(w)}
 const mo=box(o.mad?.3:.36,.08,.05,dk,.02);mo.position.set(0,.24,.51);hd.add(mo);if(!o.mad)for(const s of[-1,1]){const q=box(.08,.13,.05,dk,.02);q.position.set(.2*s,.285,.51);hd.add(q)}
 if(o.mad)for(const s of[-1,1]){const b=box(.3,.07,.06,dk,.02);b.position.set(.24*s,.77,.52);b.rotation.z=.35*s;hd.add(b)}
 if(o.hair){const h=box(1.18,.36,1.14,M(o.hair),.12);h.position.set(0,.96,-.03);hd.add(h);const k=box(1.18,.7,.3,M(o.hair),.1);k.position.set(0,.72,-.46);hd.add(k)}
 if(o.hood){const h=box(1.24,1.2,.95,sh,.2);h.position.set(0,.56,-.14);hd.add(h)}
 if(o.cap){const h=box(1.16,.34,1.12,M(o.cap),.12);h.position.set(0,.98,0);hd.add(h);const b=box(1,.1,.55,M(o.cap),.05);b.position.set(0,.86,.7);hd.add(b)}
 if(o.crown){const y=M('#ffc52e',{emissive:'#6b4500'});const r=box(1.05,.26,1.05,y,.05);r.position.y=1.12;hd.add(r);for(let i=0;i<4;i++){const s=box(.22,.4,.22,y,.04);s.position.set(i<2?-.41:.41,1.38,i%2?-.41:.41);hd.add(s)}}
 body.add(hd);const lim=(x,y,m,m2,w)=>{const p=new T.Group();p.position.set(x,y,0);const a=box(w,.85,.56,m);a.position.y=-.38;const b=box(w,.45,.56,m2);b.position.y=-1.0;p.add(a,b);body.add(p);return p};
 const la=lim(-.95,2.6,sh,sk,.5),ra=lim(.95,2.6,sh,sk,.5),ll=lim(-.34,1.28,pa,dk,.58),rl=lim(.34,1.28,pa,dk,.58);
 Object.assign(g,{body,hd,la,ra,ll,rl,to});g.parts=[to,hd,la,ra,ll,rl];g.home=g.parts.map(p=>p.position.clone());
 g.reset=()=>{g.parts.forEach((p,i)=>{p.position.copy(g.home[i]);p.rotation.set(0,0,0)});body.position.set(0,0,0);body.rotation.set(0,0,0);g.visible=true;g.scale.setScalar(1);g.rotation.set(0,0,0);g.position.set(0,0,0)};
 g.walk=(t,a=.8)=>{const s=Math.sin(t*10)*a;la.rotation.x=s;ra.rotation.x=-s;ll.rotation.x=-s;rl.rotation.x=s;body.position.y=Math.abs(Math.cos(t*10))*.12*a};
 g.idle=t=>{la.rotation.z=-.06-.03*Math.sin(t*3);ra.rotation.z=.06+.03*Math.sin(t*3);hd.rotation.y=.12*Math.sin(t*1.7);body.position.y=.03*Math.sin(t*4)};
 g.burst=u=>{if(u<=0)return;const D=[[0,3,-1],[.6,6,-.5],[-4,4,1],[4,4.4,.5],[-2,2.5,1.5],[2.2,2.4,1.2]];g.parts.forEach((p,i)=>{const d=D[i],h=g.home[i];p.position.set(h.x+d[0]*u,Math.max(.4,h.y+d[1]*u-7*u*u),h.z+d[2]*u);p.rotation.set(u*(3+i),u*(2+i),u*4)})};
 S.add(g);return g}
const hero=guy({shirt:'#ff2d4d',pants:'#23263a',hair:'#3b2417'});
const P=[guy({shirt:'#2f7dff',cap:'#143f91',mad:1}),guy({shirt:'#1fb97a',hair:'#111',skin:'#a8693e',mad:1}),guy({shirt:'#8a4dff',hood:1,mad:1}),guy({shirt:'#ffa51f',hair:'#e8c24a',mad:1,skin:'#f7d3b0'}),guy({shirt:'#17c3d6',hood:1,skin:'#c98b5c',mad:1}),guy({shirt:'#f25fb4',hair:'#6b2340',mad:1})];
const F=[guy({shirt:'#2f7dff',cap:'#143f91'}),guy({shirt:'#1fb97a',hair:'#111',skin:'#a8693e'}),guy({shirt:'#8a4dff',hair:'#2a1a55'}),guy({shirt:'#ffa51f',hair:'#e8c24a',skin:'#f7d3b0'})];
const own=guy({shirt:'#1b1b22',pants:'#111',crown:1,skin:'#f2c48d'});
const crowd=[];{const cs=['#ff2d4d','#2f7dff','#1fb97a','#ffa51f','#8a4dff'],sk=['#f2c48d','#a8693e','#f7d3b0','#c98b5c'];for(let i=0;i<25;i++)crowd.push(guy({shirt:'#ff2d4d',pants:cs[(i*3+1)%5],skin:sk[i%4],[i%3?'hair':'cap']:['#222','#5b3216','#d9b13f'][i%3]}))}
// props
const X=new T.Group();S.add(X);const mk=(o)=>{X.add(o);return o};
const ht=mk(tile('K')),five=[...'KXQZA'].map(l=>mk(tile(l))),vt=mk(tile('?',false));
const shards=[...Array(26)].map((_,i)=>mk(box(.28,.28,.28,M(i%2?'#ff2d4d':'#ffd9df',{emissive:'#5a0918'}),.04)));
const coinG=new T.CylinderGeometry(.42,.42,.13,20),coinM=M('#ffc52e',{emissive:'#6b4500'});const coins=[...Array(30)].map(()=>{const c=new T.Mesh(coinG,coinM);c.castShadow=true;return mk(c)});
const pod=[['1',3.0,0,'#ffc52e'],['2',2.0,-2.7,'#c9ced8'],['3',1.3,2.7,'#d08a4a']].map(([n,h,x,c])=>{const g=new T.Group(),b=box(2.5,h,2.2,M(c),.1);b.position.y=h/2;const p=new T.Mesh(new T.PlaneGeometry(1.3,1.3),new T.MeshBasicMaterial({map:TX(n,{c:'#1a0710'}),transparent:true}));p.position.set(0,h/2,1.12);g.add(b,p);g.position.x=x;g.h=h;return mk(g)});
const conf=[...Array(60)].map((_,i)=>mk(new T.Mesh(new T.PlaneGeometry(.2,.3),new T.MeshBasicMaterial({color:['#ff2d4d','#ffc52e','#2f7dff','#1fb97a','#fff'][i%5],side:2}))));
const shop=mk(new T.Group());{const ct=box(6,1.5,1.3,M('#7a3b22'),.1);ct.position.set(0,.75,0);shop.add(ct);for(const s of[-1,1]){const p=box(.3,5.2,.3,M('#e9e0dc'),.05);p.position.set(2.8*s,2.6,-.3);shop.add(p)}for(let i=0;i<8;i++){const a=box(.78,.25,2.4,M(i%2?'#fff':'#ff2d4d'),.05);a.position.set(-2.73+i*.78,5.1,.2);a.rotation.x=.3;shop.add(a)}const sg=new T.Mesh(new T.PlaneGeometry(4,1.3),new T.MeshBasicMaterial({map:TX('SHOP',{w:512,h:166,s:130,bg:'#14040a'}),transparent:true}));sg.position.set(0,6.3,.5);shop.add(sg)}
const items=['#2f7dff','#8a4dff','#1fb97a'].map((c,i)=>{const g=box(.75,.75,.75,M(c,{emissive:c,emissiveIntensity:.25}),.12);return mk(g)});
const notes=[...Array(6)].map((_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:TX('♪',{s:210,c:['#ff6b82','#ffc52e','#7db1ff'][i%3],st:1}),transparent:true}));return mk(s)});
const throne=mk(new T.Group());{const y=M('#b3122b');const a=box(3.4,.8,3,y);a.position.y=.4;const b=box(3,4.6,.5,M('#ffc52e'));b.position.set(0,3,-1.2);throne.add(a,b)}
const names=['K1LLSWITCH','BYTE','GHOST','NOVA','PIXEL','ZED'].map((n)=>{const t=tag(n);S.add(t);return t});
const ownT=tag('👑 OWNER','#ffc52e',1.2);S.add(ownT);
const nm=['#ff4a64','#ffc52e','#4fd1ff','#a77bff','#4be39b'].map(c=>{const t=tag('YOU',c,1.3);S.add(t);return t}),og=tag('[ OG ]','#fff',1);S.add(og);
const signs=['ADMINS','MODS','TESTERS'].map(n=>{const g=new T.Group(),b=box(2.9,1.15,.16,M('#fff'),.06),p=new T.Mesh(new T.PlaneGeometry(2.75,1),new T.MeshBasicMaterial({map:TX(n,{w:512,h:186,s:112,c:'#c3112f'}),transparent:true}));p.position.z=.09;g.add(b,p);return mk(g)});
const bub=['IDEA','BUG','WOW'].map((n,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:TX(n,{w:400,h:200,s:118,bg:['#ffc52e','#ff2d4d','#2f7dff'][i],r:60}),transparent:true,depthTest:false}));return mk(s)});
const beam=mk(new T.Mesh(new T.BoxGeometry(.13,.13,1),new T.MeshBasicMaterial({color:'#ff5a73'})));
const cl=x=>Math.max(0,Math.min(1,x)),ea=x=>1-Math.pow(1-cl(x),3),pop=x=>{x=cl(x);return x==0?0:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},lerp=(a,b,u)=>a+(b-a)*u;
const ui=document.getElementById('ui'),cap=document.getElementById('cap');let html='';const U=h=>html+=h;
const C=(x,y,z,a,b,c,f=42)=>{cam.position.set(x,y,z);cam.lookAt(a,b,c);cam.fov=f;cam.updateProjectionMatrix()};
const over=(s,g,h=4.75)=>{s.visible=true;s.position.set(g.position.x,g.position.y+h*g.scale.y,g.position.z)};
const boom=(u,x,y,z)=>{if(u<=0||u>1.3)return;shards.forEach((s,i)=>{s.visible=true;const a=i*2.4,r=(3+i%4)*u;s.position.set(x+Math.cos(a)*r,Math.max(.15,y+(2+i%5)*u-8*u*u),z+Math.sin(a)*r);s.rotation.set(u*9+i,u*7,i);s.scale.setScalar(1-u*.5)})};
const SH={
hook(t,d){hero.reset();hero.idle(t);hero.hd.rotation.y=.5*Math.sin(t*4);ht.visible=true;ht.set('K');ht.position.set(0,4.75+.12*Math.sin(t*5),0);ht.scale.setScalar(1.25*pop(t/.35));ht.rotation.y=.5*Math.sin(t*2.5);
 P.forEach((p,i)=>{p.reset();const a=i/6*6.283+.55,r=lerp(9.5,3.6,ea((t-.7)/(d-.9)));p.position.set(Math.cos(a)*r,0,Math.sin(a)*r);p.lookAt(0,0,0);const w=cl((t-.7)*3)*cl((d-t)*2);p.walk(t+i*.3,.75*w+.05);p.la.rotation.x=p.ra.rotation.x=-1.35*ea((t-1.4)*1.5)+.1*Math.sin(t*9+i)});
 const u=ea(t/1.4),a=lerp(.05,.45,t/d);C(Math.sin(a)*lerp(6,12.5,u),lerp(4.2,7.2,u),Math.cos(a)*lerp(6,12.5,u),0,lerp(3.9,2.6,u),0)},
start(t,d){hero.reset();hero.position.z=-t*3;hero.walk(t);hero.rotation.y=Math.PI*0;hero.position.z=-6+t*2.2;C(1.6*Math.sin(t*.5),3.7,hero.position.z+14,0,3.1,hero.position.z);
 if(t<2.75){U(`<div class=title style="font-size:136px;top:240px;transform:scale(${pop(t/.4)})">DON'T GET<br>HACKED</div>`)}
 else if(t<4.35){const k=t-2.75,n='YOU'.slice(0,Math.floor(k/.16)),l=k>.95?'K':'';U(`<div class=card style="top:250px;transform:translateY(${(1-ea(k/.3))*-500}px)"><h3>Create account</h3><div class=f>${n||'<i>Username</i>'}</div><div class=f style="${l?'border-color:#ff2d4d':''}">${l||'<i>1-letter password</i>'}</div></div>`)}
 else{const k=t-4.35;U(`<div class=timer style="top:150px;transform:scale(${pop(k/.3)})">00:0${Math.floor(k)}.${Math.floor(k*10)%10}</div>`)}
 if(t>3.7){ht.visible=true;ht.set('K');ht.scale.setScalar(1.1*pop((t-3.7)/.3));ht.rotation.y=0;ht.position.set(0,4.7,hero.position.z)}},
hack(t,d){hero.reset();const v=P[2];v.reset();hero.position.set(-2.1,0,.5);hero.rotation.y=1.0;v.position.set(2.1,0,-.5);v.rotation.y=-.9;hero.idle(t);v.idle(t);hero.ra.rotation.x=hero.la.rotation.x=-1.5*ea(t/.3);
 const h=1.45,u=t-h;vt.visible=u<0;vt.position.set(2.1,4.75,-.5);vt.scale.setScalar(1.25);vt.set(u>-.25?'G':'QWERTZUIOPASDF'[Math.floor(t*14)%14]);
 if(u<.12){beam.visible=true;const a=new T.Vector3(-1.1,2.6,1.1),b=new T.Vector3(2.1,4.7,-.4);beam.position.lerpVectors(a,b,.5);beam.lookAt(b);beam.scale.set(1+.6*Math.sin(t*50),1+.6*Math.sin(t*50),a.distanceTo(b))}
 v.burst(u*.95);boom(u,2.1,4.7,-.5);if(u>0){hero.la.rotation.x=hero.ra.rotation.x=-2.9;hero.body.position.y=.5*Math.abs(Math.sin(u*7));U(`<div class=lab style="top:300px;transform:rotate(-5deg) scale(${pop(u/.25)})"><span class=chip style="font-size:130px">HACKED!</span></div>`)}
 const s=u>0&&u<.3?.15*Math.sin(u*90):0;C(s+.6-t*.2,4.6,17.2-t*.4,s,3.3,0)},
levels(t,d){hero.reset();hero.idle(t);hero.la.rotation.x=hero.ra.rotation.x=-2.7;const n=Math.min(5,1+Math.floor(cl((t-.35)/(d-.75))*4.99));five.forEach((f,i)=>{const on=i<n;f.visible=on;const st=.35+(d-.75)*i/4.99;f.scale.setScalar(1.05*pop((t-(i?st:0))/.25));f.position.set((i-(n-1)/2)*1.25,5.1+.1*Math.sin(t*6+i),0);f.rotation.y=0});C(0,4.6,16.2-t*.3,0,3.7,0);
 U(`<div class=lab style="top:260px"><span class="chip w">${n} ${n>1?'LETTERS':'LETTER'}</span></div>`)},
rank(t,d){pod.forEach(p=>p.visible=true);hero.reset();const u=ea((t-.1)/.6),j=Math.sin(Math.PI*u)*2.5;hero.position.set(0,lerp(0,3,u)+j,lerp(5,0,u));[[F[0],-2.7,2.0],[F[3],2.7,1.3]].forEach(([g,x,h],i)=>{g.reset();g.position.set(x,h,0);g.idle(t+i);g.ra.rotation.x=g.la.rotation.x=-1.6+.5*Math.sin(t*12+i);g.rotation.y=-x*.12});if(t>.7){hero.la.rotation.x=hero.ra.rotation.x=-2.9;hero.la.rotation.z=-.3;hero.ra.rotation.z=.3;hero.position.y=3+.4*Math.abs(Math.sin((t-.7)*8))}
 conf.forEach((c,i)=>{const k=t-.6-(i%7)*.05;c.visible=k>0;c.position.set(Math.sin(i*12.9)*5,11-k*(3+i%4)+(i%5)*.6,Math.cos(i*7.7)*3+1);c.rotation.set(k*5+i,k*4,i)});C(2-t*.8,6.8,21,0,4.4,0)},
shop(t,d){shop.visible=true;shop.position.set(0,0,-1.5);hero.reset();hero.position.set(-1.1,0,1.6);hero.rotation.y=.35;hero.idle(t);hero.ra.rotation.x=-1.4+.3*Math.sin(t*8);hero.body.position.y=.15*Math.abs(Math.sin(t*6));items.forEach((o,i)=>{o.visible=true;o.position.set(-1.7+i*1.7,2.15+.12*Math.sin(t*4+i),-1.4);o.rotation.set(.4,t*2+i,0);o.scale.setScalar(1.1)});
 coins.forEach((c,i)=>{const k=(t*1.0+i*.137)%1.6,g=i<22;c.visible=g;const x=Math.sin(i*9.1)*4.2,z=Math.cos(i*5.3)*2+1.8;c.position.set(x,Math.max(.4,9.5-k*7),z);c.rotation.set(Math.PI/2,0,t*6+i)});C(-1+t*.5,4.9,17.5,0,3.6,0);
 if(t>1.75){const k=t-1.75;U(`<div class=lab style="top:235px;transform:scale(${pop(k/.3)})"><span class=chip style="background:#ffc52e;color:#2b1600;box-shadow:0 10px 0 #9a6a00">YOU KEEP YOUR COINS</span></div>`)}},
style(t,d){hero.reset();const b=t*8;hero.body.rotation.z=.12*Math.sin(b);hero.la.rotation.x=-1.5+1.2*Math.sin(b);hero.ra.rotation.x=-1.5-1.2*Math.sin(b);hero.ll.rotation.x=.5*Math.sin(b);hero.rl.rotation.x=-.5*Math.sin(b);hero.body.position.y=.25*Math.abs(Math.sin(b));hero.rotation.y=.6*Math.sin(t*2);over(og,hero,5.6);over(nm[Math.floor(t*3)%5],hero,4.75);og.scale.set(3.4*pop(t/.3),.85*pop(t/.3),1);
 if(t>1.7)notes.forEach((n,i)=>{const k=(t*.7+i/6)%1;n.visible=true;n.position.set((i%2?1:-1)*(1.7+k*1.2+.2*Math.sin(t*5+i)),1.6+k*4,1);n.scale.setScalar(1.2*Math.sin(Math.PI*k))});const a=.5*Math.sin(t*.8);C(Math.sin(a)*10.5,3.8,Math.cos(a)*10.5,0,3.3,0)},
clan(t,d){crowd.forEach((g,i)=>{const r=Math.floor(i/5),c=i%5,k=t-.05-i*.035;g.reset();g.visible=k>0;g.scale.setScalar(Math.max(.01,pop(k/.3)));g.position.set((c-2)*2.15+(r%2?.4:0),0,-r*2.3+1);g.idle(t+i);const w=Math.max(0,Math.sin(t*7-r*.8-c*.3));g.body.position.y=.8*w;g.la.rotation.x=g.ra.rotation.x=-2.8*w});C(1.5-t*.7,9.6,23,0,2,-2.5);U(`<div class=lab style="top:250px;transform:scale(${pop((t-.8)/.3)})"><span class=chip>CLANS UP TO 25</span></div>`)},
owner(t,d){throne.visible=true;own.reset();own.scale.setScalar(1.25);own.position.set(0,.8,.1);own.idle(t);const u=t-1.05;own.burst(u);if(u<0){own.la.rotation.z=-.5;own.ra.rotation.z=.5;over(ownT,own,4.9)}boom(u,0,5,0);const s=u>0&&u<.3?.2*Math.sin(u*90):0;C(s,3.2,12.5-t,0,4,0);if(u>0)U(`<div class=lab style="top:300px;transform:rotate(4deg) scale(${pop(u/.2)})"><span class=chip style="font-size:130px">HACKED!</span></div>`)},
team(t,d){[F[0],F[2],F[3]].forEach((g,i)=>{g.reset();const st=[1.75,2.25,3.1][i],k=t-st;g.position.set((i-1)*3.05,0,i==1?.6:0);g.rotation.y=-(i-1)*.15;g.idle(t+i);const s=signs[i],u=pop(k/.3);s.visible=k>0;g.la.rotation.x=g.ra.rotation.x=k>0?-2.95:0;g.body.position.y=k>0?.25*Math.abs(Math.sin(k*8)):0;s.position.set(g.position.x,4.55+g.body.position.y,g.position.z+.35);s.scale.setScalar(Math.max(.01,u))});hero.reset();hero.visible=false;
 U(`<div class=title style="top:240px;font-size:150px;transform:scale(${pop((t-.35)/.35)})">WE NEED<br>YOU!</div>`);C(.8-t*.4,4.2,23.6-t*.35,0,3.9,0)},
feedback(t,d){hero.reset();hero.idle(t);hero.rotation.y=.2*Math.sin(t*2);hero.ra.rotation.x=-2.6;hero.ra.rotation.z=.3+.35*Math.sin(t*11);bub.forEach((b,i)=>{const k=t-.35-i*.55;b.visible=k>0;const u=Math.max(.01,pop(k/.3));b.scale.set(2.3*u,1.15*u,1);b.position.set([-1.95,1.95,0][i],[5,5.4,6.6][i]+.12*Math.sin(t*4+i),.5)});C(-.6+t*.3,4,16,0,4,0);U(`<div class=lab style="top:200px;transform:scale(${pop((t-1.3)/.3)})"><span class="chip w">GIVE US FEEDBACK</span></div>`)},
cta(t,d){hero.reset();hero.position.z=1.5;[...F,...P.slice(2,4)].forEach((g,i)=>{g.reset();const x=[-2.3,2.3,-4.1,4.1,-1.4,1.4][i];g.position.set(x,0,[-1,-1,-2.6,-2.6,-3.8,-3.8][i]);g.idle(t+i);const w=Math.abs(Math.sin(t*6+i));g.body.position.y=.5*w;g.la.rotation.x=g.ra.rotation.x=-2.7*w});hero.idle(t);hero.ra.rotation.x=-1.55;hero.body.position.y=.1*Math.abs(Math.sin(t*6));C(0,4.4,18.5-t*.6,0,3.7,0);
 U(`<div class=title style="font-size:136px;top:230px;transform:scale(${pop(t/.35)})">DON'T GET<br>HACKED</div>`);U(`<div class=lab style="top:530px;transform:scale(${pop((t-.4)/.3)*(1+.03*Math.sin(t*9))})"><span class="chip w" style="font-size:62px">LINK ON OUR CHANNEL</span></div>`)}};
const words=v=>{const w=v.t.split(' '),L=w.map(x=>x.length+(/[.,!?]$/.test(x)?5:1)),s=L.reduce((a,b)=>a+b);let q=0;const o=w.map((x,i)=>{const a=q/s*v.d;q+=L[i];return{x,a}});const g=[];let c=[];for(const x of o){c.push(x);if(c.length>=4||/[.,!?]$/.test(x.x)||c.map(y=>y.x).join(' ').length>17){g.push(c);c=[]}}if(c.length)g.push(c);return g};
VO.forEach(v=>v.g=words(v));
window.draw=t=>{html='';for(const o of S.children)if(o.isGroup&&o!==tw&&o!==X||o.isSprite)o.visible=false;X.children.forEach(o=>o.visible=false);
 const v=VO.find(v=>t<v.e)||VO.at(-1),i=VO.indexOf(v),st=i?VO[i-1].e:0,l=t-st;SH[v.k](l,v.e-st);
 const f=l<.1&&i?`<div style="position:absolute;inset:0;background:#fff;opacity:${.45*(1-l/.1)}"></div>`:'';ui.innerHTML=html+f;
 const k=t-v.s;let g=v.g[0];for(const q of v.g)if(q[0].a<=k)g=q;const done=k>v.d+.35;cap.innerHTML=done?'':g.map((w,j)=>{const n=g[j+1];const on=k>=w.a&&(!n||k<n.a);const x=w.x.replace(/&/g,'&amp;');return on?`<b>${x}</b>`:x}).join(' ');
 cap.style.transform=`scale(${.9+.1*ea((k-g[0].a)/.12)})`;R.render(S,cam)};
draw(0);window.ready=1;

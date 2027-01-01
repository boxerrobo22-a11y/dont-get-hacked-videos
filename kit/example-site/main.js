// Example 2: real website recordings. Copy the files of this folder into kit/ and write your OWN script, order, background, captions and music.
import {clips,phone,LEN} from './site.js';
await document.fonts.load('900 80px O');await document.fonts.load('600 80px O');
const VO=await (await fetch('vo/vo.json')).json();{let c=.12;for(const v of VO){v.s=c;c+=v.d+(v.k.startsWith('more')?.06:.2);v.e=c}VO.at(-1).e+=.9}
const DUR=VO.at(-1).e;window.VO=VO;window.DUR=DUR;
const x=document.querySelector('#c').getContext('2d'),W=1080,H=1920,CX=475,R='#ff2d4d';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>1-(1-cl(t))**3,back=t=>{t=cl(t);return 1+2.9*(t-1)**3+1.9*(t-1)**2},mix=(a,b,t)=>a+(b-a)*t;
// k: [clip, first second, speed, zoom from, zoom to, fx, fy, caption]  (*red* words)
const S={
hook:['01-start',0,1,1.1,1.1,.5,.3,'*ONE LETTER* is all that|protects you'],
timer:['02-timer',0,1,1,1.07,.5,.12,'Every second you|*survive* counts'],
hack:['03-hack-one-letter',.3,1,1,1.12,.5,.36,'*2 tries.* Every wrong|letter gives a hint'],
granted:['04-access-granted',.4,1.2,1,1.12,.5,.36,'Crack it: *their timer*|*is gone*'],
words:['16-four-letters-cracked',.3,1.25,1,1.12,.5,.36,'Later: passwords|are *whole words*'],
hacked:['05-you-got-hacked',.7,1.5,1,1.07,.5,.15,'But they can|*hack you, too*'],
revenge:['06-revenge',.6,1.9,1,1.12,.5,.36,'*Revenge:* half of your|time comes back'],
more1:['08-missions',4.3,1.7,1,1,.5,.3,'*50* missions'],
more2:['09-heist',.7,1.7,1,1,.5,.3,'Rob a *vault*'],
more3:['12-boss',.5,1.5,1,1,.5,.3,'Fight a *boss*|together'],
more4:['11-hideout',1,1.7,1,1,.5,.3,'Build your|*hideout*'],
rank:['07-leaderboard',0,1,1,1,.5,.2,'How long can you|stay *on top?*']};
await clips([...new Set(Object.values(S).map(s=>s[0]))]);
function bg(t){
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a0713');g.addColorStop(.5,'#16060b');g.addColorStop(1,'#08070a');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.font='900 74px O';x.textAlign='center';for(let i=0;i<40;i++){const a=(i*197)%W,v=40+(i*31)%70,y=((i*311+t*v)%2100)-90;x.globalAlpha=.05+.05*(i%3);x.fillStyle=i%4?'#fff':R;x.fillText(String.fromCharCode(65+(i*7+Math.floor(t*1.5+i*.3))%26),a,y)}x.restore();
}
function cap(s,y,size,u){ // lines split by |, *red*
  s.split('|').forEach((l,i)=>{const k=back((u-i*.1)/.28);if(k<=0)return;x.save();x.font=`900 ${size}px O`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';
    const p=l.split('*').map((q,j)=>[q,j%2]),w=p.reduce((n,[q])=>n+x.measureText(q).width,0);x.translate(CX+20,y+i*size*1.12);x.scale(k,k);let a=-w/2;
    for(const [q,r] of p){x.lineWidth=18;x.strokeStyle='#0b0507';x.strokeText(q,a,0);x.fillStyle=r?'#ff4a66':'#fff';x.fillText(q,a,0);a+=x.measureText(q).width}x.restore()});
}
function box(y,n,s,u,hot){const k=back(u/.3);if(k<=0)return;x.save();x.translate(CX+20,y);x.scale(k,k);x.fillStyle=hot?R:'#22161b';x.beginPath();x.roundRect(-400,-105,800,210,48);x.fill();x.fillStyle=hot?'#fff':R;x.beginPath();x.arc(-290,0,64,0,7);x.fill();x.textAlign='center';x.textBaseline='middle';x.font='900 84px O';x.fillStyle=hot?R:'#fff';x.fillText(n,-290,6);x.textAlign='left';x.font='900 74px O';x.fillStyle='#fff';x.fillText(s,-190,5);x.restore()}
window.draw=t=>{
  const i=Math.max(0,VO.findIndex((v,j)=>t<v.e||j==VO.length-1)),v=VO[i],u=t-(i?v.s:0),d=v.e-v.s;bg(t);
  if(v.k!=='cta'){
    const s=S[v.k],q=ease(u/.28),z=mix(s[3],s[4],ease(u/d)),last=i&&S[VO[i-1].k];
    if(last&&u<.28)phone(x,last[0],last[1]+(VO[i-1].e-VO[i-1].s)*last[2],{w:870,top:445,zoom:last[4],fx:last[5],fy:last[6],cx:CX-q*1150,r:-q*.12});
    phone(x,s[0],s[1]+u*s[2],{w:870,top:445,zoom:z,fx:s[5],fy:s[6],cx:i?CX+(1-q)*1150:CX,r:i?(1-q)*.12:0});
    cap(s[7],s[7].includes('|')?205:255,s[7].includes('|')?84:112,i?u:u+.3);
    x.font='600 30px O';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffffff99';x.fillText('real game screens, demo players',CX+20,385);
  }else{
    phone(x,'07-leaderboard',3,{w:870,top:445+ease(u/.5)*700,a:1-.55*ease(u/.5)});
    cap("DON'T GET|*HACKED*",300,150,u);
    if(u>1.1){x.save();x.globalAlpha=ease((u-1.1)/.3);x.font='600 50px O';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffd9df';x.fillText('Free browser game, no download',CX+20,610);x.restore()}
    const c=d-.9-2.05;box(830,'1','Tap our name',u-c,1);box(1090,'2','Tap the link',u-c-.75,1);
  }
};
draw(0);window.ready=1;

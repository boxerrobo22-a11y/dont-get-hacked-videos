// Real website recordings on a 2D canvas.
// await clips(['06-revenge',...]) once, then phone(ctx,'06-revenge',second,{...}) inside draw(t).
const F={};
export const LEN={};
export async function clips(names){
  const n=await (await fetch('fr_site/index.json')).json();
  await Promise.all(names.map(async k=>{if(!n[k])throw Error('no clip '+k);LEN[k]=n[k]/30;F[k]=await Promise.all([...Array(n[k])].map((_,i)=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=`fr_site/${k}/${String(i+1).padStart(4,'0')}.jpg`})))}));
}
// The page is twice as high as wide. zoom>1 enlarges around the page point fx,fy (0..1). Times after the end hold the last frame.
export function phone(x,k,t,{cx=475,top=430,w=800,zoom=1,fx=.5,fy=.35,r=0,a=1,frame=true}={}){
  const f=F[k],m=f[Math.max(0,Math.min(f.length-1,Math.floor(t*30+1e-6)))],h=w*2,b=16;
  x.save();x.globalAlpha=a;x.translate(cx,top+h/2);x.rotate(r);x.translate(-w/2,-h/2);
  if(frame){x.save();x.shadowColor='#000a';x.shadowBlur=60;x.shadowOffsetY=24;x.fillStyle='#15161c';x.beginPath();x.roundRect(-b,-b,w+2*b,h+2*b,76);x.fill();x.restore();x.strokeStyle='#4a4d5c';x.lineWidth=3;x.beginPath();x.roundRect(-b,-b,w+2*b,h+2*b,76);x.stroke()}
  x.beginPath();x.roundRect(0,0,w,h,60);x.clip();
  const s=w/m.width*zoom,dw=m.width*s,dh=m.height*s,lim=(v,lo)=>Math.max(lo,Math.min(0,v));
  x.imageSmoothingQuality='high';x.drawImage(m,lim(w/2-fx*dw,w-dw),lim(h*.35-fy*dh,h-dh),dw,dh);x.restore();
}

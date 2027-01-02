const L=12,TAU=Math.PI*2;
const rnd=i=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};
const fleck={};
function tupf(g,farbe,x,y,rx,ry,a){
 let s=fleck[farbe];
 if(!s){s=fleck[farbe]=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d'),v=c.createRadialGradient(32,32,0,32,32,32);
  v.addColorStop(0,`rgba(${farbe},1)`);v.addColorStop(.5,`rgba(${farbe},.5)`);v.addColorStop(1,`rgba(${farbe},0)`);c.fillStyle=v;c.fillRect(0,0,64,64)}
 if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(s,x-rx,y-ry,rx*2,ry*2)}
const q=(t,p,i,n)=>((t/p+i/n)%1+1)%1;
const welle=(t,k,ph)=>Math.sin(t/L*TAU*k+ph);
function rauch(g,t,farbe,x,y,n,hoch,wind,r0,r1,a,seed,p=12){
 for(let i=0;i<n;i++){const u=q(t,p,i,n),w=Math.sin(u*TAU+seed+i)*r1*.35;
  tupf(g,farbe,x+wind*u+w,y-hoch*u,r0+(r1-r0)*u,(r0+(r1-r0)*u)*.8,a*Math.sin(u*Math.PI))}}
const ARENA={
 skorpion(g,t){
  rauch(g,t,'110,85,72',560,660,9,300,120,14,70,.40,1);
  rauch(g,t,'120,92,75',70,470,8,250,110,12,56,.32,4);
  for(const[y,a,n,rx,p]of[[790,.46,6,200,12],[900,.32,5,240,12],[1190,.18,4,260,6]])
   for(let i=0;i<n;i++){const u=q(t,p,i,n);tupf(g,'246,204,148',-rx+u*(900+2*rx),y+Math.sin(u*TAU*2+i)*14,rx,rx*.22,a*Math.sin(u*Math.PI))}
  for(let i=0;i<26;i++){const p=i%2?12:6,u=q(t,p,i,26);tupf(g,'255,226,176',rnd(i)*900+u*120-60,560+rnd(i+40)*480-u*60,4.5,4.5,.85*Math.sin(u*Math.PI))}
  g.globalCompositeOperation='lighter';
  for(const[x,y,r,ph]of[[762,392,80,0],[227,487,66,2.4]])tupf(g,'255,214,140',x,y,r,r*.75,.16+.09*welle(t,3,ph)+.03*welle(t,17,ph*3));
  g.globalCompositeOperation='source-over';
 },
 titan(g,t){
  rauch(g,t,'28,18,18',625,300,11,300,110,16,80,.55,2);
  rauch(g,t,'34,22,22',262,415,8,220,80,12,52,.45,5);
  rauch(g,t,'30,18,18',150,250,8,270,90,20,75,.40,7);
  for(let i=0;i<10;i++){const u=q(t,12,i,10),sx=i%2?1:-1;tupf(g,'196,128,116',450+sx*(255-u*150)+Math.sin(u*TAU+i)*20,1035-u*45+rnd(i)*30,120+u*60,40+u*20,.24*Math.sin(u*Math.PI))}
  g.globalCompositeOperation='lighter';
  for(const[x,y,rx,ry,ph,a]of[[195,958,130,56,0,.20],[703,958,130,56,1.9,.20],[165,845,75,90,.7,.15],[730,845,75,90,2.9,.15],[125,300,100,80,4,.18],[455,690,200,130,1.2,.07]])
   tupf(g,'255,122,34',x,y,rx,ry,a+a*.4*welle(t,5,ph)+a*.2*welle(t,23,ph*2));
  for(const S of[[[165,852],[183,885],[190,920],[193,955]],[[733,852],[715,885],[708,920],[704,955]]])
   for(let i=0;i<4;i++){const u=q(t,.75,i,4),k=Math.min(2,Math.floor(u*3)),f=u*3-k,[ax,ay]=S[k],[bx,by]=S[k+1];tupf(g,'255,226,150',ax+(bx-ax)*f,ay+(by-ay)*f,9,17,.55*Math.sin(u*Math.PI))}
  for(let i=0;i<16;i++){const u=q(t,1.5,i,16),x0=i%2?193:704,vx=(rnd(i+7)-.5)*150;tupf(g,'255,190,90',x0+vx*u,955-(70+rnd(i)*60)*4*u*(1-u),4,4,.9*(1-u))}
  for(let i=0;i<34;i++){const p=[4,6,12][i%3],u=q(t,p,i,34),x=rnd(i)*900+Math.sin(u*TAU*2+i)*22+u*40,y=300+rnd(i+70)*760-u*260;
   tupf(g,'255,150,55',x,y,4+rnd(i+3)*2,4+rnd(i+3)*2,.85*Math.sin(u*Math.PI))}
  g.globalCompositeOperation='source-over';
 }
};
export function arenaLeben(g,wer,t){g.save();g.translate(-6,-6);g.scale(552/900,982/1600);ARENA[wer](g,t%L);g.restore()}

export async function bossBild(c, WER) {
const g=c.getContext('2d');
const figurBild=document.createElement('canvas');figurBild.width=760;figurBild.height=960;const fg=figurBild.getContext('2d');
const gc=document.createElement('canvas');gc.width=760;gc.height=960;const GX=-110;
const gl=gc.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true});
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function weich(P,f){return(x,y)=>{let d=1e9,in_=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[ax,ay]=P[i],[bx,by]=P[j];if((ay>y)!=(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)in_=!in_;const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,Math.hypot(x-ax-t*dx,y-ay-t*dy))}return in_?1:1-sm(0,f,d)}}
const box=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const kf=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*sm(K[i-1][0],K[i][0],t);return K[K.length-1][1]};
const stoss=(t,t0,ab)=>t<t0?0:t<t0+.05?(t-t0)/.05:Math.exp(-(t-t0-.05)/ab);
const SCHUSS={skorpion:[[5.0,0],[5.12,0],[5.24,0],[5.36,0],[5.48,0],[5.60,0],[6.35,1]],titan:[[4.9,0],[4.98,0],[5.06,0],[5.14,0],[5.22,0],[5.30,0],[5.38,0],[5.9,1],[6.1,2]]};
const TREFFER=[8.4,9.3,10.2];
const ruck=t=>TREFFER.reduce((s,h)=>s+stoss(t,h,.12),0);
const atem=t=>Math.sin(t*Math.PI*2/2.4);
const B={
skorpion:{bild:'skorpion.webp',arena:'arena-tag.webp',s:.37,x:12,y:440,treff:[640,430],
 muend:[[[15,697],[-1,0]],[[553,122],[-1,0]]],
 bones(t){const a=atem(t),h=ruck(t);
  const lade=kf(t,[[5.75,0],[6.3,1],[6.4,0]]),feuer=stoss(t,6.35,.22);
  const mg=SCHUSS.skorpion.filter(s=>!s[1]).reduce((s,[k])=>s+stoss(t,k,.04),0);
  const hoch=kf(t,[[4.3,0],[4.9,1],[5.8,1],[6.9,0]]);
  const tl=box(1140,40,1390,575),tl2=box(540,0,1390,300);
  return[
   {w:weich(box(45,595,280,690),22),p:[285,650],r:hoch*.16},
   {w:weich(box(55,765,300,845),18),p:[300,790],r:-hoch*.13},
   {w:weich([[540,15],[1090,15],[1090,215],[540,215]],20),p:[1090,105],r:.012*atem(t-.5)+lade*.05,dx:feuer*55},
   {w:weich([[540,0],[1240,30],[1390,230],[1390,330],[1270,310],[1080,180],[540,215]],45),p:[1320,315],r:.022*atem(t-.35)+lade*.07-feuer*.05+h*.04},
   {w:weich([[540,0],[1240,30],[1390,230],[1380,400],[1300,520],[1200,560],[1160,440],[1270,330],[1200,200],[1080,180],[540,215]],55),p:[1180,500],r:.02*atem(t-.2)-hoch*.02+lade*.07-feuer*.05+h*.05},
   {w:weich([[265,560],[290,450],[380,385],[490,370],[560,420],[530,530],[420,600],[290,595]],30),p:[560,440],r:.025*atem(t-.6)-hoch*.07+h*.09},
   {w:weich([[0,590],[200,580],[330,600],[470,640],[560,600],[580,660],[500,780],[330,845],[190,850],[60,790],[0,750]],45),p:[540,640],r:.016*atem(t-.9)+hoch*.07-h*.05,dx:mg*14},
   {w:(x,y)=>Math.max(1-sm(560,860,y),(1-sm(500,640,x))*(1-sm(850,900,y))),p:[800,600],r:h*.028-hoch*.012,dx:h*34+feuer*20,dy:a*11+hoch*14-h*8}
  ]}},
titan:{bild:'titan.webp',arena:'arena-woche.webp',s:.31,x:100,y:335,treff:[650,600],
 muend:[[[775,935],[-.88,.47]],[[450,132],[-.96,-.28]],[[240,212],[-.97,-.24]]],
 bones(t){const a=atem(t),h=ruck(t);
  const mg=SCHUSS.titan.filter(s=>!s[1]).reduce((s,[k])=>s+stoss(t,k,.04),0);
  const k1=stoss(t,5.9,.2),k2=stoss(t,6.1,.2);
  const arm=kf(t,[[6.4,0],[7.0,-1],[7.3,-1],[7.5,1],[7.9,1],[8.4,0]]);
  return[
   {w:weich([[430,95],[640,150],[760,140],[960,230],[950,300],[830,300],[650,250],[430,165]],22),p:[860,270],dx:k1*55,dy:k1*16},
   {w:weich([[225,185],[520,230],[650,245],[640,340],[520,345],[430,310],[230,245]],18),p:[640,300],dx:k2*48,dy:k2*12},
   {w:weich([[520,380],[640,370],[670,440],[640,520],[545,520],[520,450]],24),p:[610,500],r:.035*atem(t-.6)+h*.07},
   {w:weich([[750,860],[960,720],[1000,640],[1200,610],[1275,700],[1250,860],[1130,930],[1060,880],[840,985],[750,975]],30),p:[1080,640],r:.014*atem(t-.8)+kf(t,[[4.3,0],[4.8,.05],[5.5,.05],[5.9,0]]),dx:mg*16+(mg>0.2?Math.sin(t*90)*3:0),dy:-mg*9},
   {w:weich([[15,690],[100,665],[330,630],[420,660],[520,690],[540,760],[450,860],[300,880],[200,830],[60,840],[20,770]],40),p:[520,720],r:.022*atem(t-.4)+(arm<0?-arm*.2:-arm*.1)-h*.03,name:'arm'},
   {w:(x,y)=>Math.max(1-sm(780,1290,y),(1-sm(440,520,x))*(1-sm(900,940,y))),p:[760,800],r:h*.022+arm*-.025,dx:h*26+(k1+k2)*16+(arm>0?-arm*18:arm*-14),dy:a*13-h*6+kf(t,[[6.4,0],[7.0,-10],[7.5,18],[8.2,0]])}
  ]},
 kugel:{poly:[[22,815],[75,805],[150,1000],[165,1038],[250,1045],[315,1105],[315,1225],[240,1300],[90,1300],[18,1220],[18,1090],[95,1040],[60,950]],p:[50,815],
  a:t=>.05*Math.sin(t*2.6)+kf(t,[[6.4,0],[7.05,-.85],[7.28,-.85],[7.55,1.0],[7.75,.9],[8.15,-.2],[8.55,.08],[9,0]])+ruck(t)*.06}}
};

function verforme(bones,x,y,W){let px=x,py=y;for(let i=0;i<bones.length;i++){const w=W[i];if(w<=0)continue;const b=bones[i],r=(b.r||0),co=Math.cos(r),si=Math.sin(r),ux=px-b.p[0],uy=py-b.p[1];px+=w*(b.p[0]+ux*co-uy*si+(b.dx||0)-px);py+=w*(b.p[1]+ux*si+uy*co+(b.dy||0)-py)}return[px,py]}
const lade=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=new URL('../bilder/boss-event/'+u,import.meta.url).href});
let bild,arena,V,WW,idx,prog,pb,ub,ballImg;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
const D=B[WER];
async function start(){
 [bild,arena]=await Promise.all([lade(D.bild),lade(D.arena)]);
 let basis=bild;
 if(D.kugel){const P=D.kugel.poly,pfad=x=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()};
  const neu=()=>{const o=document.createElement('canvas');o.width=bild.width;o.height=bild.height;return o};
  ballImg=neu();let x=ballImg.getContext('2d');pfad(x);x.clip();x.drawImage(bild,0,0);
  basis=neu();x=basis.getContext('2d');x.drawImage(bild,0,0);x.globalCompositeOperation='destination-out';pfad(x);x.fill()}
 const N=Math.ceil(bild.width/14),M=Math.ceil(bild.height/14);V=[];idx=[];const uv=[];
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){V.push([i/N*bild.width,j/M*bild.height]);uv.push(i/N,j/M)}
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;idx.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}
 const bs=D.bones(0);WW=V.map(([x,y])=>bs.map(b=>b.w(x,y)));
 prog=gl.createProgram();
 gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p,u;varying vec2 v;void main(){v=u;gl_Position=vec4(p.x/380.-1.,1.-p.y/480.,0,1);}'));
 gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;uniform float f;void main(){vec4 c=texture2D(t,v);gl_FragColor=vec4(min(c.rgb+vec3(1.,.72,.45)*c.a*f,vec3(c.a)),c.a);}'));
 gl.linkProgram(prog);gl.useProgram(prog);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,basis);
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 const buf=(a,d,typ=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(typ,b);gl.bufferData(typ,d,gl.STATIC_DRAW);if(a){const l=gl.getAttribLocation(prog,a);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}return b};
 buf('u',new Float32Array(uv));buf(null,new Uint16Array(idx),gl.ELEMENT_ARRAY_BUFFER);pb=buf('p',new Float32Array(V.length*2));ub=gl.getUniformLocation(prog,'f');
}
const rnd=(i)=>{const x=Math.sin(i*127.1)*43758.5;return x-Math.floor(x)};
function blitz(x,y,d,gr){g.save();g.translate(x,y);g.rotate(Math.atan2(d[1],d[0]));g.globalCompositeOperation='lighter';
 for(const[l,b,f]of[[46,15,'#ff8a1e'],[28,8,'#ffe27a']]){g.fillStyle=f;g.beginPath();g.moveTo(0,-b*gr*.5);g.lineTo(l*gr,0);g.lineTo(0,b*gr*.5);g.fill();g.beginPath();g.moveTo(4,0);g.lineTo(14*gr,-b*gr);g.lineTo(9*gr,0);g.lineTo(14*gr,b*gr);g.fill()}g.restore()}
function funken(x,y,alter,seed,n){if(alter<0||alter>.35)return;g.save();g.globalCompositeOperation='lighter';g.lineWidth=2.5;
 for(let i=0;i<n;i++){const a=Math.PI+(rnd(seed+i)-.5)*2.6,v=251+rnd(seed+i+50)*260,X=x+Math.cos(a)*v*alter,Y=y+Math.sin(a)*v*alter+380*alter*alter;g.strokeStyle=i%2?'#ffd25a':'#ff7b22';g.globalAlpha=1-alter/.35;g.beginPath();g.moveTo(X,Y);g.lineTo(X-Math.cos(a)*11,Y-Math.sin(a)*11);g.stroke()}g.restore()}
function male(t){
 const bs=D.bones(t),P=new Float32Array(V.length*2),sc=D.s;
 const welt=(x,y)=>[D.x+x*sc,D.y+y*sc];
 V.forEach(([x,y],i)=>{const q=welt(...verforme(bs,x,y,WW[i]));P[i*2]=q[0]-GX;P[i*2+1]=q[1]});
 gl.viewport(0,0,760,960);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,P,gl.DYNAMIC_DRAW);
 gl.uniform1f(ub,Math.min(.12,TREFFER.reduce((s,h)=>s+(t>=h&&t<h+.09?.12:0),0)));gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
 const h=ruck(t),beb=h*3+(D.kugel?stoss(t,7.55,.12)*8:stoss(t,6.35,.1)*4);
 g.save();g.clearRect(0,0,540,960);g.translate(Math.sin(t*70)*beb,Math.cos(t*83)*beb*.6);
 g.drawImage(arena,-6,-6,552,982);
 const boden=D.y+bild.height*D.s-14;g.translate(540,boden);g.scale(.84,.84);g.translate(-540,-boden);
 const fuss=D.y+bild.height*sc-14;g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(D.x+bild.width*sc*.6,fuss,bild.width*sc*.4,22,0,0,7);g.fill();
 g.drawImage(gc,GX,0);
 const punkt=(x,y)=>{const W=bs.map(b=>b.w(x,y));return welt(...verforme(bs,x,y,W))};
 if(D.kugel){const K=D.kugel,[x,y]=punkt(...K.p);g.save();g.translate(x,y);g.rotate(K.a(t));g.scale(sc,sc);g.translate(-K.p[0],-K.p[1]);g.drawImage(ballImg,0,0);g.restore();
  const al=t-7.55;if(al>=0&&al<.6){g.fillStyle=`rgba(150,130,115,${.5*(1-al/.6)})`;for(let i=0;i<7;i++){g.beginPath();g.arc(x-150*sc*2+(rnd(i)-.5)*120*(1+al*3),fuss-rnd(i+9)*30-al*40,9+al*40,0,7);g.fill()}}}
 SCHUSS[WER].forEach(([t0,m],n)=>{const al=t-t0;if(al<0||al>.7)return;const[[mx,my],d]=D.muend[m];const[x,y]=punkt(mx,my);const gross=WER=='skorpion'?m==1:m>0;
  if(al<.08)blitz(x,y,d,gross?1.5:.8);
  const v=gross?760:1000,X=x+d[0]*v*al,Y=y+d[1]*v*al+(gross?220*al*al:0),l=gross?26:20;g.save();g.lineCap='round';g.strokeStyle=gross?'#3a2d22':'#ffdf80';g.lineWidth=gross?9:4;g.beginPath();g.moveTo(X,Y);g.lineTo(X-d[0]*l,Y-d[1]*l);g.stroke();
  if(gross){g.strokeStyle='#ffb347';g.lineWidth=5;g.beginPath();g.moveTo(X-d[0]*l,Y-d[1]*l);g.lineTo(X-d[0]*(l+18),Y-d[1]*(l+18));g.stroke();
   for(let i=0;i<5;i++){g.fillStyle=`rgba(120,110,100,${Math.max(0,.4-al*.7)})`;g.beginPath();g.arc(x+d[0]*i*12+(rnd(i+n)-.5)*14,y-al*40+(rnd(i+3)-.5)*14,8+al*30,0,7);g.fill()}}g.restore()});
 TREFFER.forEach((h0,k)=>{const[x,y0]=punkt(D.treff[0]+(k-1)*70,D.treff[1]+(k%2)*60),al=t-h0;
  if(al>-.22&&al<0){const X=x+al*1500;g.strokeStyle='#ffdf80';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(X,y0);g.lineTo(X-34,y0);g.stroke()}
  funken(x,y0,al,k*31,16);if(al>=0&&al<.07){g.fillStyle='#fff1c0';g.beginPath();g.arc(x,y0,13*(1-al/.07)+4,0,7);g.fill()}});
 if(WER=='titan')for(let i=0;i<9;i++){const q=(t*.35+i/9)%1,[x,y]=punkt(...[[1045,135],[895,145],[1135,215]][i%3]);g.fillStyle=`rgba(45,38,36,${.32*Math.sin(q*Math.PI)})`;g.beginPath();g.arc(x+q*38+Math.sin(i+t*2)*5,y-q*100,6+q*20,0,7);g.fill()}
 g.restore();
}
await start();
male.figur=(t)=>{
 const bs=D.bones(t),P=new Float32Array(V.length*2),welt=(x,y)=>[D.x+x*D.s,D.y+y*D.s];
 V.forEach(([x,y],i)=>{const q=welt(...verforme(bs,x,y,WW[i]));P[i*2]=q[0]-GX;P[i*2+1]=q[1]});
 gl.viewport(0,0,760,960);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,P,gl.DYNAMIC_DRAW);
 gl.uniform1f(ub,0);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
 fg.clearRect(0,0,760,960);fg.drawImage(gc,0,0);
 if(D.kugel){const K=D.kugel,W=bs.map(b=>b.w(...K.p)),[x,y]=welt(...verforme(bs,...K.p,W));fg.save();fg.translate(x-GX,y);fg.rotate(K.a(t));fg.scale(D.s,D.s);fg.translate(-K.p[0],-K.p[1]);fg.drawImage(ballImg,0,0);fg.restore()}
 return figurBild;
};
male.masse={x:D.x-GX,y:D.y,w:bild.width*D.s,h:bild.height*D.s,muend:D.muend.map(([[x,y]])=>[x*D.s,y*D.s])};
return male;
}

(()=>{
if(typeof letterExtras!=='function'||typeof main==='undefined'||typeof window.summerMemory==='function')return;
const style=document.createElement('style');style.textContent=".summerButton,.summerStage button{border-radius:32px;background:#852f4e;color:#fff6ed;padding:12px 20px;font:16px Sans;min-height:44px}\n.summerButton{display:block;margin:22px auto 0}\n.summerStage{width:min(94vw,490px);height:min(85dvh,780px);margin:auto;padding:0;border:0;border-radius:26px;background:#281729;color:#fff8ed;text-align:center;overflow:hidden}\n.summerStage::backdrop{background:#150910db}\n.summerStage img,.summerStage .sky{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.summerStage .sky{height:69%;background:linear-gradient(#190c2326,#200b23c9);box-shadow:0 10vh 0 10vh #200b23c9}\n.summerStage i{position:absolute;width:4px;height:4px;background:#fff4c8;box-shadow:0 0 8px 2px #ffc586;border-radius:100%}\n.summerStage .caption{position:absolute;inset:auto 0 0;padding:24px 20px 78px;font:clamp(18px,5vw,24px)/1.55 Book;white-space:pre-line;text-shadow:0 1px 4px #160611;background:linear-gradient(transparent,#200b23)}\n.summerStage .caption div:dir(rtl){line-height:2}\n.summerStage small{display:block;font:15px/1.6 Sans;color:#ffcfdb;margin-bottom:8px}\n.summerStage button{position:absolute;top:12px;right:12px;min-width:44px;padding:10px;background:#3f1b31cc}\n.summerStage .summerNext{top:auto;bottom:14px;right:50%;transform:translateX(50%);width:max-content;padding-inline:20px}\n";style.textContent+=".summerButton+.summerButton{background:transparent;border:1px solid #954461;color:#7d284b;margin-top:10px}\n#world .painting .floralSpot{position:absolute;z-index:5;left:50%;top:31%;transform:translate(-50%,-50%);width:clamp(104px,31%,162px);padding:0;background:none;border:none;display:block;pointer-events:auto;filter:drop-shadow(0 3px 5px #24152196);overflow:visible}\n#world .painting .floralSpot[hidden],#world .near .floralSpot{display:none}\n#world .floralSpot svg{width:100%;height:auto;display:block}\n#world .floralSpot canvas.floret{display:block;position:absolute;inset:auto;left:8%;top:3%;width:33%;height:auto;transform:rotate(-16deg);pointer-events:none;filter:saturate(.85)}\n#world .floralSpot canvas.floret:nth-of-type(2){left:38%;top:21%;width:23%;transform:none;filter:saturate(1.4)}\n#world .floralSpot canvas.floret:nth-of-type(3){left:58%;top:0;transform:rotate(15deg)}\n#world .floralSpot span{display:block;margin:-2px auto 0;background:linear-gradient(140deg,#76394b,#361a26);color:#fff2d0;border:1px solid #f1ce96;border-radius:7px;padding:4px 2px;font:600 14px/1.2 Book;box-shadow:inset 0 0 0 2px #542331}\n#world .floralSpot small{font:10px/1.35 Sans;letter-spacing:0;text-transform:none;display:block}\n#world .floralSpot b{font:14px/1.9 LetterArabic,Book,serif;display:block;color:#ffd5df}\n@media(prefers-reduced-motion:no-preference){#world .floralSpot canvas.floret{transform-origin:bottom center;animation:floralBloom .9s both}#world .floralSpot canvas.floret:nth-of-type(2){animation-delay:.5s}#world .floralSpot canvas.floret:nth-of-type(3){animation-delay:1s}}\n@keyframes floralBloom{from{scale:0;opacity:0}to{scale:1;opacity:1}}\n";style.textContent+=".miniStory{width:100%;height:auto;display:block;border-radius:16px;overflow:hidden;background:#452338}\n.leafPage>.storyFrame{margin:22px auto;box-shadow:0 2px 0 #d9b595,0 8px 20px #5e293324}\n.memoryBook{border:1px solid #d8a9a0;background:#fff6e9;color:#753144;border-radius:24px;width:min(93vw,440px);max-height:82dvh;overflow-y:auto;padding:20px;margin:auto}\n.memoryBook::backdrop{background:#251322ca}\n.memoryBook h2{font:italic 32px Book;margin:10px auto 24px}\n.memoryBook .exitBook{position:sticky;top:0;z-index:2;float:right;width:44px;height:44px;border-radius:50%;background:#703041;color:white;font-size:24px}\n.memoryBook .memoryTile{display:block;width:100%;background:none;color:#712342;padding:0;margin-bottom:18px}\n.memoryTile small{display:block;font:14px Sans;margin-top:12px}\n.memoryTile b{font:24px/1.85 Book}\n#world .memoryIndex{margin:15px auto}\n#world .storyFrame{background:#301728;overflow:hidden;border-radius:18px;border:1px solid #d4af87;position:relative;width:100%;line-height:1}\n.storyFrame .miniStory{cursor:pointer;border-radius:0}\n#world .filmBar{display:flex;align-items:center;height:44px;background:linear-gradient(110deg,#49263a,#261727);gap:4px;padding:0 3px}\n#world .filmBar button{min-width:44px;width:44px;height:44px;padding:0;background:none;color:#ffe0c4;border:none;box-shadow:none;font:18px system-ui;cursor:pointer}\n#world .filmBar button:last-child{font-size:25px}\n#world .filmBar input{flex:1;min-width:0;appearance:none;-webkit-appearance:none;margin:0;height:40px;padding:0;border:0;background:linear-gradient(to right,#ffcaac var(--played),#ffe0d444 var(--played)) center/100% 3px no-repeat;cursor:pointer}\n.filmBar input::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;border-radius:50%;background:#ffe3c7;box-shadow:0 0 8px #ff907b}\n";document.head.append(style);
function summerMemory(i){
 if(i!==180&&i!==199)return;
 const page=main.querySelector('.leafPage'),heart=i===199;
 const button=document.createElement('button');
 button.type='button';button.className='summerButton';button.dir='ltr';
 button.textContent=heart?'✧  200 lights for you':'Replay six memories';
 page.append(button);
 button.onclick=()=>{
 const stage=document.createElement('dialog');stage.className='summerStage';stage.dir='ltr';
 stage.setAttribute('aria-label',button.textContent);
 stage.innerHTML='<img alt=""><div class="sky"></div><div class="caption" aria-live="polite"><small></small><div dir="auto"></div></div><button aria-label="Close">×</button>';
 document.body.append(stage);
 let timer,idx=0;
 const img=stage.querySelector('img'),sky=stage.querySelector('.sky'),label=stage.querySelector('small'),line=stage.querySelector('[dir=auto]'),close=stage.querySelector('button');
 stage.onclose=()=>{clearTimeout(timer);stage.remove();button.focus()};
 close.onclick=()=>stage.close();stage.showModal();
 const show=()=>{
 if(!stage.isConnected)return;
 const m=heart?6:idx;
 img.src=asset('garden'+m+'.webp');
 if(!motion.matches)img.animate([{opacity:.28,transform:'scale(1.02)'},{opacity:1,offset:.22},{opacity:1,transform:'scale(1.09)'}],{duration:6500,fill:'forwards'});
 if(heart){
 for(let j=0;j<200;j++){
 const t=2*Math.PI*j/200,x=50+38*Math.sin(t)**3,y=43-2.45*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
 const light=document.createElement('i');sky.append(light);light.style.left=x+'%';light.style.top=y+'%';
 if(!motion.matches){const a={left:Math.random()*100+'%',top:Math.random()*100+'%'};
 light.animate([{...a,opacity:0},{...a,opacity:1,offset:.36},{left:x+'%',top:y+'%',opacity:1}],{duration:3600,delay:j*5,fill:'both'})}
 }
 label.textContent='200 days of loving you in writing.';
 line.textContent='A lifetime of loving you in person.\nأحبج للأبد ❤️';
 if(!motion.matches)stage.querySelector('.caption').animate([{opacity:0},{opacity:1}],{duration:1300,delay:4300,fill:'both'});
 }else{
 const ids=letters.map((_,k)=>k).filter(k=>k<181&&monthOf(k)===m&&(preview||s.opened.includes(k))&&letters[k][3]);
 const k=ids.find(k=>s.stars.includes(k))??ids.at(-1);
 label.textContent=months[m];
 const parts=k==null?[]:letters[k][3].split('\n\n');
 line.textContent=parts.find(x=>x.length>=36&&x.length<=120)||parts.find(x=>x.length<=120)||'A garden of our own';
 }
 };
 if(!heart){
 const next=document.createElement('button');next.className='summerNext';stage.append(next);
 const advance=()=>{clearTimeout(timer);if(idx===5){stage.close();return}idx++;play()};
 function play(){show();next.textContent=idx===5?'Finish':'Next garden ›';if(!motion.matches&&idx<5)timer=setTimeout(advance,6500)}
 next.onclick=advance;play()
 }else show()
 }
}


const marker=readerProfile.gardenMarker;
const target=Number.isInteger(marker?.index)&&marker.index>=0&&marker.index<365?marker.index:-1;
const bedMonth=target<0?-1:monthOf(target);
function gardenActions(i,page){
 if(i!==180&&i!==target)return;
 const link=document.createElement('button');
 link.className='summerButton';link.dir='ltr';link.type='button';
 link.textContent=i===180?'❀  Our first six gardens':marker.button;
 link.onclick=e=>{
  e.stopPropagation();
  Landscape.openMonth(i===180?0:bedMonth,-1,false,preview,false);
 };
 page.append(link)
}
function floralSpot(){
 const bed=main.querySelector('.painting');
 if(!bed||!main.classList.contains('monthBed')||target<0||Number(main.dataset.season)!==bedMonth||bed.querySelector('.floralSpot'))return;
 if(!preview&&!s.opened.includes(target))return;
 const b=document.createElement('button');b.type='button';b.className='floralSpot';
 b.setAttribute('aria-label',marker.label+' · '+marker.caption);
 b.dir='ltr';
 b.innerHTML='<svg viewBox="0 0 190 89" aria-hidden="true"><defs><linearGradient id="floralLeaf" x2="1" y2="1"><stop stop-color="#b2c887"/><stop offset="1" stop-color="#345039"/></linearGradient></defs><ellipse cx="95" cy="82" rx="76" ry="6" fill="#241423" opacity=".38"/><g fill="none" stroke="#698442" stroke-width="3"><path d="M65 84Q60 53 46 35M94 84Q91 76 94 57M124 84Q124 52 141 29"/></g><g fill="url(#floralLeaf)"><path d="M66 84Q30 83 16 55Q53 61 66 84M65 82Q65 60 78 49Q80 68 65 82M95 85Q69 83 70 66Q85 69 95 85M96 84Q107 65 116 63Q115 83 96 84M126 84Q144 52 171 56Q154 84 126 84M126 82Q106 66 114 45Q132 61 126 82"/></g></svg>'+floret(2,140)+floret(2,104)+floret(2,140)+'<span><small></small><b lang="ar" dir="rtl"></b></span>';
 b.querySelector('span').prepend(document.createTextNode(marker.label));
 b.querySelector('small').textContent=marker.caption;
 b.querySelector('b').textContent=marker.note;
 b.onclick=e=>{e.stopPropagation();choose(target)};
 bed.append(b);Landscape.paintIcons();
 const meter=main.querySelector('#seasonLine'),count=main.querySelector('#grownCount');
 if(meter&&count){
  const syncBloom=()=>{b.hidden=preview?Number(meter.value)<=target-starts[bedMonth]:!s.opened.filter(k=>monthOf(k)===bedMonth).slice(0,Number(meter.value)).includes(target)};
  syncBloom();new MutationObserver(syncBloom).observe(count,{childList:true,characterData:true,subtree:true})
 }
}
new MutationObserver(floralSpot).observe(main,{childList:true});
floralSpot();

const plates=readerProfile.memories||{};
const validPlate=i=>Object.hasOwn(plates,i)&&i>=0&&i<365&&(preview||s.opened.includes(i))&&letters[i]?.[3];

const reelSources={railway:['railway','carriage'],album:['album',...Array.from({length:10},(_,i)=>'garden'+i)],grill:['base','cut'],shoes:['pair','shoes']};
function loadReel(key){
 return Promise.all((reelSources[key]||[key]).map(id=>new Promise((ok,fail)=>{
 const a=new Image();a.onload=()=>ok(a);a.onerror=fail;a.src=id.startsWith('garden')?asset(id+'.webp'):'./art/reel-'+id+'.webp'
 })))
}
function paintMemory(a,key,t,images,pan=0){
 const c=a.getContext('2d'),{sin,cos,PI,abs}=Math,T=2*PI,v=t*T/14,phase=(1-cos(v))/2;
 const noise=i=>{let x=sin(i*315.66+2)*2564;return x-Math.floor(x)},mod=x=>x-Math.floor(x);
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},rise=(p,q)=>ease((t-p)/(q-p)),show=(p,q,r,s)=>rise(p,q)*(1-rise(r,s));
 const group=(x,y,r,k,f)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);f();c.restore()};
 const alpha=(x,f)=>{if(x<=0)return;c.save();c.globalAlpha*=Math.min(1,x);f();c.restore()};
 const glow=(x,y,r,color='#ffc077',opacity=.23)=>alpha(opacity,()=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)});
 const light=(x,y,r)=>{glow(x,y,r,'#ff9e4c',.34+.09*sin(11*v+x));glow(x,y,r*.34,'#ffdf89',.48+.13*sin(7*v+y))};
 const steam=(x,y,w,h)=>{for(let i=0;i<7;i++){
 let q=mod(i/7+3*t/14);
 c.beginPath();for(let j=0;j<30;j++){let p=q*.72+j/99;let X=x+w*(noise(i)-.5)+p*(sin(v*3+p*9+i)*19+26*sin(5*p+i)),Y=y-p*h;if(!j)c.moveTo(X,Y);else c.lineTo(X,Y)}
 let g=c.createLinearGradient(0,y-q*.72*h,0,y-(q*.72+.29)*h);
 g.addColorStop(0,'#fff5de00');g.addColorStop(.5,'#fff5de24');g.addColorStop(1,'#fff5de00');c.strokeStyle=g;
 alpha(sin(PI*q)*.8,()=>{for(let width of [3,7,13]){c.lineWidth=width*(.6+q);c.stroke()}})
 }};
 const pic=(i)=>c.drawImage(images[i],0,0,640,420);
 c.setTransform(a.width/640,0,0,a.height/420,0,0);
 c.save();c.translate(320,210);
 let z=1.035+phase*(key==='shoes'?.039:key==='rain'?.25:key==='grill'?.143:.107);
 c.scale(z,z);c.translate(-320+pan*5+sin(v)*(key==='shoes'?4:9),-210+sin(2*v)*4);
 pic(0);
 if(key==='wedding'){
  light(451,148,55);glow(451,148,128,'#ffdaa7',.24+.12*sin(v*3));
  for(let i=0;i<12;i++)glow(75+i*43,44+19*sin(i*9),25,'#ffdf8f',.24+.18*cos(5*v+i));
  for(let i=0;i<2;i++)glow(375+57*i+26*sin(v*2),379+6*cos(v*2),13,'#ffffda',.65);
 }else if(key==='railway'){
  c.drawImage(images[1],-618+1210*ease(t/14),0,640,420);
  for(let i=0;i<42;i++){
   let p=mod(t/14*(1+i%2)+noise(i)),x=700*noise(i+71)-30+sin(i+v*2)*64,y=p*465-20;
   group(x,y,i+v*2,.23+.8*noise(i+7),()=>{
    c.fillStyle=i%2?'#e96828':'#ffb837';c.beginPath();for(let j=0;j<16;j++){let a=T*j/16,r=j%2?9:3;c.lineTo(r*cos(a),r*sin(a))}c.closePath();c.fill()
   })
  }
 }else if(key==='album'){
  for(let i=0;i<10;i++){
   const f=show(.35+i*.49,1.55+i*.49,11.2+(9-i)*.16,12.45+(9-i)*.16),im=images[i+1],w=im.width,h=im.height,sw=Math.min(w,h*.81),sh=sw/.81;
   alpha(f,()=>group(136+(i%5)*92,151+118*Math.floor(i/5)+(1-f)*54,(1-f)*.29,1,()=>{
    c.scale(.06+.94*f,1);c.fillStyle='#a36c37';c.fillRect(-44,-55,88,110);c.drawImage(im,(w-sw)/2,(h-sh)/2,sw,sh,-42,-53,84,106)
   }))
  }
  let q=show(6,7.2,10,11);glow(89+462*ease((t-6)/5),208,132,'#ffeca5',q*.35)
 }

 if(key==='grill'){
 const lift=show(2.1,5,8.2,11.4),dx=-lift*35,dy=-lift*(89+3*sin(v*5));
 for(let i=0;i<32;i++)glow(90+noise(i)*449,244+noise(i+6)*105,18,'#ff6909',.08+.08*sin(i+v*5));
 c.save();c.translate(437,186);c.scale(1,.37);glow(0,0,128,'#1d0b11',.8-.57*lift);c.restore();
 group(443+dx,184+dy,-.08*lift,1+.09*lift,()=>{c.translate(-443,-184);pic(1)});
 steam(215,206,145,165);steam(438+dx,153+dy,103,115);
 for(let i=0;i<23;i++){let p=mod(4*t/14+noise(i));let x=130+noise(i+65)*394+sin(6*p+i)*17,y=343-p*199;alpha(sin(p*PI)*.82,()=>{glow(x,y,7,'#ff8315',.77);c.fillStyle='#ffd984';c.fillRect(x,y,1.3,2.4)})}
 }else if(key==='shoes'){
 for(let i=0;i<2;i++){
 const q=show(1.6+i*1.18,3.25+i*1.18,11+i*.47,12.7+i*.47);
 c.save();c.beginPath();c.rect(243+77*i,145,77,175);c.clip();
 alpha(q,()=>pic(1));c.restore();
 glow(289+62*i,272-116*q,97,'#ffdfab',sin(PI*q)*.89)
 }
 }else if(key==='rain'){
 const q=show(1.5,4.7,11.7,13.8);
 alpha(q,()=>{c.fillStyle='#ba2445';c.fillRect(316,190,7,27);glow(320,204,93,'#ff8196',.2)});
 for(let i=0;i<16;i++){let p=mod(t/7+i/16);alpha(q*sin(PI*p),()=>group(318+sin(i*7)*p*208,212-215*p,.3*sin(9*p+i),.24+noise(i)*.53,()=>{glow(0,0,32,'#ffcd8c',.47);c.fillStyle=i%2?'#fff4df':'#f790a3';c.fill(new Path2D('M0 11C-28 -7 -9 -19 0 -9C9 -19 28 -7 0 11'))}))}
 }else if(key==='tea'){steam(418,122,84,124);light(184,50,82);light(263,39,70)}
 else if(key==='evening'){steam(314,210,125,158);light(279,76,66);for(let i=0;i<2;i++)glow(129+349*i,154,85,'#ffe0a2',.12+.1*sin(v*3+i))}
 else if(key==='scent'){
 light(134,167,84);
 for(let start of [1,7])for(let i=0;i<225;i++){
 let p=(t-start-noise(i)*.45)/(2.8+noise(i+29)*2.43);
 if(p<0||p>1)continue;
 let x=319+(1-(1-p)**3)*(162+noise(i+21)*228),y=87+p*(noise(i+73)*176-99+68*sin(4*p+i))+141*p*p;
 alpha(sin(PI*p),()=>{glow(x,y,4+p*10,'#ffe7be',.25);c.fillStyle='#ffefdcba';c.beginPath();c.arc(x,y,.43+noise(i+9)*1.32,0,T);c.fill()})
 }}
 else if(key==='park'){
 for(let j=0;j<140;j+=2){let y=278+j,dx=sin(v*3+j*.34)*2+sin(v*2+j*.21)*1.6;c.drawImage(images[0],0,y*1.3,832,2.6,dx,y,640,2.1)}
 for(let [x,y] of [[116,346],[283,266],[385,384],[475,341]])light(x,y,63);
 glow(400,82,135,'#ffb367',.24+.11*cos(v));
 }else if(key==='night'){
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
 const q=show(1+i*1.68+j*.33,1.48+i*1.68+j*.33,11.55,13.2),r=(i+j)%2;
 alpha(q,()=>group((j?464:174)+(r?13:-13)+(j?1:-1)*i*2,157+i*47+12*(1-q),0,.82+.18*q,()=>{
 c.fillStyle=r?'#9f264b':'#ffefda';c.beginPath();c.roundRect(-66,-17,132,35,16);c.fill();c.font='bold 14px sans-serif';c.textAlign='center';c.fillStyle=r?'#fff5e8':'#74213e';
 c.fillText(['Favourite colour?','Pink','Dream trip?','Japan','♡'][i],0,5,118)
 }))
 }}
 if(key==='wedding'||key==='park'||key==='shoes'||key==='scent'){
 for(let i=0;i<26;i++){let p=mod(t/14*(1+i%2)+noise(i)),x=700*noise(i+71)-30+sin(i+v*2)*56,y=p*477-22;
 alpha(.8*sin(PI*p),()=>group(x,y,i+v*2,.23+noise(i+2)*.65,()=>{c.scale(.28+.7*abs(cos(v*3+i)),1);let g=c.createLinearGradient(0,-11,0,12);g.addColorStop(0,'#fff4ed');g.addColorStop(1,'#ff7290');c.fillStyle=g;c.fill(new Path2D('M0 13Q-15 -5 -3 -12L0 -8L3 -12Q16 -4 0 13'))}))
 }}
 c.restore();
 let g=c.createRadialGradient(320,180,102,320,180,404);g.addColorStop(0,'#280c1900');g.addColorStop(1,'#24071c91');c.fillStyle=g;c.fillRect(0,0,640,420)
}
function artwork(key){return '<canvas class="miniStory" width="512" height="336" aria-hidden="true"></canvas>'}
function posters(book){
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){
 const a=e.target;io.unobserve(a);loadReel(a.dataset.scene).then(images=>{if(a.isConnected)paintMemory(a,a.dataset.scene,6,images)}).catch(()=>a.hidden=true)
 }},{root:book,rootMargin:'80px'});
 book.querySelectorAll('canvas').forEach(a=>io.observe(a));book.onclose=()=>{io.disconnect();book.remove()}
}
function illustrate(i){
 const page=main.querySelector('.leafPage');
 if(!page||!validPlate(i)||page.querySelector('.miniStory'))return;
 const stamp=page.querySelector('.postmark');if(!stamp)return;
 const frame=document.createElement('div');frame.className='storyFrame';frame.dir='ltr';
 frame.innerHTML='<canvas class="miniStory" width="832" height="546" role="img"></canvas><div class="filmBar"><button type="button"></button><input type="range" aria-label="Memory position in seconds" min="0" max="13.99" step=".01" value="0"><button type="button" aria-label="Replay memory">↺</button></div>';
 stamp.after(frame);
 const a=frame.firstChild,bar=frame.lastChild,[play,seek,replay]=bar.children,key=plates[i];
 a.setAttribute('aria-label',letters[i][0]);
 let cache;let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,t=playing?0:8.5,visible=false,raf=0,last=0,pan=0,target=0;
 const label=()=>{play.textContent=playing?'Ⅱ':'▶';play.setAttribute('aria-label',playing?'Pause memory':'Play memory')};
 const draw=()=>{if(!cache)return;paintMemory(a,key,t,cache,pan);seek.value=t;seek.style.setProperty('--played',t/14*100+'%')};
 function tick(now){
 raf=0;if(!cache||!visible||!playing||!frame.isConnected||document.hidden)return;
 if(!last||now-last>=32){t=(t+(last?Math.min(80,now-last):0)/1000)%14;last=now;pan+=(target-pan)*.12;draw()}
 raf=requestAnimationFrame(tick)
 }
 function sync(){cancelAnimationFrame(raf);last=0;label();if(visible&&!document.hidden&&playing)raf=requestAnimationFrame(tick)}
 play.onclick=()=>{playing=!playing;sync()};
 replay.onclick=()=>{t=0;playing=true;draw();sync()};
 seek.oninput=()=>{t=+seek.value;playing=false;draw();sync()};
 a.onclick=play.onclick;
 a.onpointermove=e=>{const b=a.getBoundingClientRect();target=(e.clientX-b.left)/b.width*2-1};
 a.onpointerleave=()=>target=0;
 const io=new IntersectionObserver(entries=>{visible=entries.at(-1).isIntersecting;sync()});
 io.observe(frame);document.addEventListener('visibilitychange',sync);
 const clean=new MutationObserver(()=>{if(!frame.isConnected){clean.disconnect();io.disconnect();document.removeEventListener('visibilitychange',sync);cancelAnimationFrame(raf)}});
 clean.observe(main,{childList:true,subtree:true});label();
 loadReel(key).then(images=>{if(frame.isConnected){cache=images;draw();sync()}}).catch(()=>frame.remove())
}
function mountBook(){
 const bar=main.querySelector('.edition .tools');
 if(!bar||!main.querySelector('#prints')||main.querySelector('.memoryIndex'))return;
 const ids=Object.keys(plates).map(Number).filter(validPlate);
 if(!ids.length)return;
 const link=document.createElement('button');link.className='memoryIndex summerButton';link.textContent='Our little world  ·  '+ids.length;
 bar.before(link);
 link.onclick=()=>{
 const book=document.createElement('dialog');book.className='memoryBook';
 book.setAttribute('aria-label','Our little world');
 book.innerHTML='<button class="exitBook" aria-label="Close">×</button><h2>Our little world</h2>';
 for(const id of ids){
 const tile=document.createElement('button');tile.className='memoryTile';
 tile.innerHTML=artwork(plates[id])+'<small></small><b dir="auto"></b>';
 tile.firstChild.dataset.scene=plates[id];
 tile.querySelector('small').textContent=shortDate(id);tile.querySelector('b').textContent=letters[id][0];
 tile.onclick=()=>{book.close();choose(id)};
 book.append(tile)
 }
 book.querySelector('.exitBook').onclick=()=>book.close();book.onclose=()=>book.remove();document.body.append(book);book.showModal();posters(book)
 }
}
new MutationObserver(mountBook).observe(main,{childList:true});mountBook();

const original=letterExtras;
function decorate(i){
 if(i<151||i>=365)return;
 const page=main.querySelector('.leafPage');
 if(!page||page.dataset.summer)return;
 page.dataset.summer='1';
 if(i===334||i===364){
  const closing=page.querySelector('.sign');
  if(closing)closing.style.display='none'
 }
 if(i===362){
  const lines=[...page.querySelectorAll(':scope > p:not(.sign)')];
  if(lines.length===4){
   const reveal=document.createElement('button');
   reveal.type='button';reveal.className='summerButton';reveal.textContent='🌸  جوفي الحل';
   reveal.onclick=()=>{
    reveal.disabled=true;
    lines.forEach((line,j)=>{
     const range=document.createRange();
     if(!line.firstChild)return;
     range.setStart(line.firstChild,0);range.setEnd(line.firstChild,1);
     const first=document.createElement('span');range.surroundContents(first);
     if(!matchMedia('(prefers-reduced-motion: reduce)').matches)first.style.transition='color .5s '+j*.36+'s';
     first.style.color='#cb285c';first.style.textShadow='0 0 9px #ee839999'
    });
    reveal.textContent=lines.map(x=>x.textContent[0]).join('')+' ❤️'
   };
   lines[3].after(reveal)
  }
 }
 const first=page.querySelector('.letterQuiz p');
 if(first&&first.textContent===letters[i][3])first.hidden=true;
 if(letters[i][3].endsWith('بو '+readerProfile.childAr)){const sign=page.querySelector('.sign');if(sign)sign.hidden=true}
 const title=page.querySelector('h1');
 if(title&&/^(?:حبيبتي[ ،,]|ام عبدالرزاق\s|ام شيخة حبيبتي)/.test(letters[i][3]))title.style.display='none';
 gardenActions(i,page);summerMemory(i)
}
letterExtras=function(i){original(i);decorate(i);illustrate(i)};
if(typeof selected==='number'){decorate(selected);illustrate(selected)}
})();

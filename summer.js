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

function paintMemory(canvas,key,time,cache,pan=0){
 let c=canvas.getContext('2d'),W=640,H=420,pi=Math.PI,T=2*pi,t=time%14,v=t*T/14;
 const {sin,cos,pow,abs,sqrt}=Math;
 const N=i=>{let r=sin(i*1245.652+142)*93276;return r-Math.floor(r)},each=(n,f)=>{for(let i=0;i<n;i++)f(i)},cl=x=>Math.max(0,Math.min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x)),ramp=(a,b)=>ease((t-a)/(b-a)),mod=x=>x-Math.floor(x);
 const stops=(g,l)=>{l.forEach((k,i)=>g.addColorStop(i/(l.length-1),k));return g},Y=(y,h,...s)=>stops(c.createLinearGradient(0,y,0,y+h),s),X=(x,w,...s)=>stops(c.createLinearGradient(x,0,x+w,0),s);
 const draw=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||1;c.stroke()}};
 const rect=(x,y,w,h,f,r=0,s,l)=>{c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);draw(f,s,l)};
 const oval=(x,y,w,h,f,s,l)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,T);draw(f,s,l)};
 const path=(p,f,s,w=1)=>{let d=new Path2D(p);if(f){c.fillStyle=f;c.fill(d)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(d)}};
 const line=(x,y,a,b,s,w=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(a,b);draw(null,s,w)};
 const group=(x,y,rot,fn,k=1,h=k)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(k,h);fn();c.restore()};
 const alpha=(a,fn)=>{c.save();c.globalAlpha*=cl(a);fn();c.restore()};
 const glow=(x,y,r,f)=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');rect(x-r,y-r,2*r,2*r,g)};
 const ivory='#fff3d8',gold='#f8be79',ink='#24182f',plum='#762c48',rose='#ed8493';
 const shine=(x,y,k)=>group(x,y,.14,()=>{glow(0,0,14,'#ffdc8c99');path('M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10',ivory)},k);
 const heart=(x,y,k,f)=>group(x,y,0,()=>path('M0 10 C-28 -9 -6 -17 0 -7 C6 -17 28 -9 0 10',f),k);
 const fresh=()=>{let o=document.createElement('canvas');o.width=canvas.width;o.height=canvas.height;return o};
 const layer=(id,fn)=>{if(!cache[id]){const old=c,o=cache[id]=fresh();c=o.getContext('2d');c.scale(o.width/W,o.height/H);c.lineJoin=c.lineCap='round';fn();c=old}c.drawImage(cache[id],0,0,W,H)};
 c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.lineJoin=c.lineCap='round';
 const shadow=(x,y,w,h)=>{group(x,y,0,()=>glow(0,0,w,'#120b20df'),1,h/w)};
 const bloom=(x,y,k,col='#ffcccb')=>group(x,y,x,()=>{each(5,i=>group(0,0,T*i/5,()=>path('M0 0 Q-11 -11 -2 -15 L0 -12 L2 -15 Q11 -11 0 0',col)));oval(0,0,2,2,gold)},k);
 const floaters=(petals=false,n=32)=>each(n,i=>{let a=mod(N(i+63)+v/T*(i%2+1)),x=N(i+54)*760-60+sin(v*2+i)*36,y=petals?a*486-34:440-465*a;
 alpha(sin(pi*a)*.85,()=>{if(petals)group(x,y,6*v+i,()=>oval(0,0,3+2*cos(i+v*5),7,'#ffe1dc'),.45+N(i));else{let r=1+2*N(i+77);glow(x,y,5*r,'#ffb04788');oval(x,y,r,r,ivory)}})});
 const wood=(y,col='#925348')=>{rect(0,y,640,425-y,Y(y,425-y,col,'#492530','#261723'));each(130,i=>line(N(i)*720-100,y+N(i+9)*(420-y),N(i)*720+60,y+N(i+9)*(420-y)+.6,i%3?'#fec68213':'#11091826',N(i+8)*2));each(8,i=>line(i*130-132,420,160+(i-3)*87,y,'#1a14243d',2))};
 const moon=(x,y,k)=>{glow(x,y,k*4,'#ffe5ab88');oval(x,y,k,k,Y(y-k,k*2,'#fffee6','#ffc389'));glow(x,y,k*1.2,'#fff8c999')};
 const city=(y,day=false)=>{each(3,j=>each(36,i=>{let x=i*21-15,h=12+N(i+j*53)*89+(2-j)*27,w=14+N(i+411)*26;
 rect(x,y-h,w,h,day?['#af7881','#805b73','#564461'][j]:['#4d415b','#332d4a','#201f36'][j]);
 if(i%4===0)rect(x+5,y-h-6,3,7,ink);
 each(Math.floor(h/10),k=>each(3,l=>{if(N(i*9+k*48+l)>.63)rect(x+4+l*5,y-h+5+k*10,2.6,4,l%2?'#ffe292b0':'#ffac7d90')}))}))};
 const branch=(x,y,ang,len,width,depth,seed)=>{
 let ex=x+len*cos(ang),ey=y+len*sin(ang);line(x,y,ex,ey,'#482535',width);line(x,y-1,ex,ey-1,'#b7786377',width*.24);
 if(depth)each(3,i=>branch(ex,ey,ang+(i-1)*.58+N(seed+i)*.6-.3,len*(.49+.32*N(seed+10*i)),width*.63,depth-1,seed*3+i));
 else each(9,i=>bloom(ex+N(seed+i)*39-19,ey+N(seed-i)*30-15,.12+N(seed+21*i)*.32,['#d86780','#f39da5','#ffd1c3','#fff1e3'][i%4]))};
 const twinkle=()=>each(29,i=>{let x=640*N(i),y=15+156*N(i+37);alpha(.5+.5*sin(v*3+i),()=>shine(x,y,N(i+4)*.54))});
 const steam=(x,y,h=100)=>each(5,i=>{let a=mod(t/3.5+i*.2);for(let j=0;j<18;j++){let u=j/18,p=a+u*.22;let xx=x+(i-2)*11+sin(p*9+v*2+i)*12*p,yy=y-p*h;alpha(.09*sin(a*pi)*sin(u*pi),()=>oval(xx,yy,2+p*7,4+p*6,ivory))}});
 const park=key==='park',rain=key==='rain',night=key==='night',shoes=key==='shoes',grill=key==='grill',tea=key==='tea',scent=key==='scent';
 rect(0,0,W,H,ink);c.save();c.translate(320,210);let z=1.065+.03*sin(v-.8);c.scale(z,z);c.translate(-320+6*sin(v)+pan*5,-210+2*cos(v));
 if(park||rain||night){
 layer('city',()=>{
 rect(0,0,W,H,Y(0,255,...(park?['#5d719b','#fca092','#ffdc9c']:rain?['#162743','#4b5777','#e6a17f']:['#1a1535','#633b64','#d97c77'])));
 moon(park?405:482,park?104:91,park?42:34);
 each(80,i=>oval(N(i)*640,N(i+108)*160,N(i)*1.3,1,'#ffefdcb0'));
 city(park?217:262,park);
 if(park){
 rect(0,208,W,212,Y(208,220,'#618079','#2c504a','#112c35'));
 path('M395 216 Q167 239 329 263 T264 380H432 Q491 305 350 257 Q216 237 409 216','#e7b78d');
 each(2000,i=>oval(N(i)*640,213+N(i+91)*185,1+N(i)*4,.8,i%2?'#fff6ae33':'#102a363b'));
 each(11,i=>{let x=i*67-18; if(i!==6)branch(x,240+i%3*9,-1.6,22,4,3,i+3)});
 branch(-25,338,-.78,102,17,4,53);branch(675,351,-2.56,101,17,4,37);
 path('M264 276Q377 216 485 274','none','#9a3942',11);path('M264 258Q377 198 485 256','none','#ff7e56',5);
 each(12,i=>{let x=264+i*20,y=256-29*sin(i*pi/11);line(x,y,x,y+22,'#9f2738',5)});
 }else{
 rect(0,258,W,160,Y(258,165,'#8b6678','#23334d','#161528'));
 each(510,i=>{let x=N(i)*640;rect(x,255+N(i+432)*140,N(i+52)*22,1.7,i%3?'#fcb97550':'#ffe2ce55')});
 if(rain){group(150,29,0,()=>{
 rect(-26,106,52,125,X(-25,53,'#462e38','#bf8453','#402939'));
 each(6,i=>rect(i*8-23,106,3,120,'#ffd17b77'));
 path('M-38 114L-32 57L-22 53L0 4L22 53L32 57L38 114Z',ink,gold,1.5);line(0,0,0,32,ink,3);
 rect(-30,60,60,54,'#ab7247',3);moon(0,86,23);each(12,i=>group(0,86,i*pi/6,()=>line(0,-19,0,-21,ink,2)));line(0,86,-8,74,ink,2);line(0,86,13,86,ink,2);
 });path('M0 227H342V252Q309 217 275 252H253Q215 218 177 252H153Q110 220 76 252H0Z','#302336');each(30,i=>oval(i*12,226,2,2,gold))}
 }
 });
 twinkle();
 if(park)floaters(true,52);
 if(rain){
 group(365-440*mod(t/14),202,0,()=>{rect(0,0,65,29,'#b64340',5);each(12,i=>rect(4+i%6*10,4+Math.floor(i/6)*10,7,6,gold,1));oval(61,24,3,2,ivory)});
 each(150,i=>{let a=mod(N(i)+t/14*(i%7+6)),x=N(i+27)*720-46*a,y=a*420;line(x,y,x-3,y+17,'#d3eaff4d',1)});
 each(70,i=>{let x=N(i+14)*640,y=mod(N(i)+t/14*(i%9?0:1))*355;oval(x,y,2,4,'#1d264879');oval(x-1,y-1,1,1.7,'#fffffbb0')});
 }
 if(!night){each(2,i=>group(i?640:0,0,0,()=>{
 let offset=(park?124:39)*(1-ramp(0,4)+ramp(11,14))+sin(v*3)*7;
 rect(0,0,31,365,X(0,31,ink,'#6d4045',ink));
 group(offset,0,0,()=>{path('M-200 0H180Q161 105 73 239Q91 289 114 391H-200Z',X(-15,191,'#571c3a','#a4495d','#60213b','#bd6272','#5c1d39'),gold,2);each(5,i=>path('M'+(i*34)+' 0 Q'+(i*23)+' 136 62 237L'+i*25+' 390','none','#ffc1a428',6));path('M-5 224Q42 244 77 233L77 245Q43 257 -5 237Z',gold);line(71,239,85,277,gold,3);oval(85,277,6,13,gold)})},i?-1:1,1))}
 if(park){
 group(pan*10+sin(v)*4,0,0,()=>{layer('sill',()=>{wood(354);rect(0,354,640,5,gold);shadow(300,395,165,24);each(6,i=>bloom(132+i*77,376+N(i)*30,.62))})});
 }else layer('desk',()=>wood(293));
 }else{
 layer('wall',()=>{
 rect(0,0,W,H,Y(0,300,grill?'#48131f':'#15142c',grill?'#a44832':'#543249','#e68a55'));
 each(44,i=>rect(i*15,0,6,300,'#24182f33'));
 each(65,i=>{let x=640*N(i),y=N(i+63)*260;glow(x,y,16+N(i)*27,i%3?'#ff955366':'#ffe6aaa0');oval(x,y,2+i%4,2+i%4,'#ffd595a0')});
 if(!grill&&!shoes){rect(190,6,320,212,ink,4,gold,1);rect(199,15,302,191,Y(15,181,'#202246','#be6c71'));moon(406,74,28);each(2,j=>{let st=199;each(22,i=>{let x=st+i*14;rect(x,164-N(i+2*j)*51,15,44+N(i+2*j)*51,j?'#302039':'#54364f')})});each(60,i=>rect(201+N(i)*296,147+N(i+1)*52,3,5,gold)) }
 wood(shoes?197:258);
 });
 }


 const shade=(x,y,k=1)=>group(x,y,0,()=>{let f=sin(8*v)*.03;glow(0,0,126,'#ffa24085');rect(-4,12,8,110,ink);oval(0,120,41,8,ink);path('M-34 -40H34L57 38H-57Z',Y(-40,78,'#c85b42','#ffe292'),gold,2);each(6,i=>line(i*12-30,-40,i*19-48,38,'#a94a3536'));glow(0,29,73+f*160,'#ffc47495')},k);
 if(rain){
 layer('note',()=>{shadow(313,360,227,43);group(311,344,-.19,()=>{
 rect(-164,-24,328,48,Y(-24,48,'#ffffff','#e2d6dc','#b698a4'),23,ivory);
 rect(69,-24,98,48,Y(-24,48,'#ffc6d2','#eb7895','#9e365d'),21);rect(68,-23,13,46,'#e37990',3);
 rect(-64,-13,100,27,'#957682',10);rect(-62,-10,96,23,'#ffede8',9);rect(-42,-9,6,20,'#b7285c',2);heart(115,0,1,ivory);
 });bloom(541,342,1.2);bloom(82,366,1.5)});
 group(311,344,-.19,()=>alpha(ramp(1,5)*(1-ramp(12,14)),()=>{rect(2,-9,6,20,'#bd2c69',2);glow(5,0,41,'#ffb5b955')}));
 each(9,i=>{let a=mod((t-i*.28-4)/10);alpha(ramp(4,6)*sin(pi*a)*(1-ramp(12,14)),()=>heart(335+sin(7*a+i)*60+i*6,338-a*220,.4+.5*a,pinkColor(i)))})
 }
 function pinkColor(i){return i%2?'#ff94b1':'#ffdfcf'}
 if(night){
 each(2,i=>group(i?454:190,216+sin(v*2+i)*4,i?.15:-.15,()=>{
 shadow(0,151,131,36);
 rect(-88,-169,176,338,X(-88,176,'#975559','#ffe2c9','#a76757'),26);rect(-85,-166,170,332,ink,25);
 rect(-78,-159,156,318,Y(-159,318,i?'#713b60':'#14314e','#241830'),21);
 rect(-30,-151,60,10,'#10091b',7);oval(19,-146,2,2,'#566f87');oval(0,-116,13,13,pinkColor(i));heart(0,-116,.6,plum);
 rect(-25,148,50,3,ivory,2);
 each(5,j=>{let a=ramp(.7+j*1.74+i*.49,1.2+j*1.74+i*.49)*(1-ramp(12,13.8)),r=(j+i)%2;
 let y=-65+40*j;alpha(a,()=>group(r?18:-18,y+13*(1-a),0,()=>{
 rect(-46,-15,92,30,r?rose:'#f8d9b9',13);
 if(j===4)heart(0,0,.93,plum);else{rect(-34,-6,58,3,'#783b51aa',2);rect(-34,2,37,3,'#783b51aa',2)}
 },.75+.25*a))});
 each(3,j=>oval(-11+11*j,126+sin(12*v+j)*2,3,3,ivory))
 }));
 each(6,i=>{let a=mod(t/7+i/6);alpha(sin(pi*a),()=>heart(316+sin(T*a)*14,315-244*a,.3+.4*sin(pi*a),rose))})
 }
 if(grill){
 each(5,i=>group(51+i*135,-10,.1*sin(v*2+i),()=>{
 line(0,0,0,46,ink,3);glow(0,89,122,'#ff842a99');rect(-31,39,62,95,X(-31,62,'#a01e22','#ffd179','#b8321c'),28);
 each(11,j=>line(-26,51+j*7,26,51+j*7,'#b920303a',2));rect(-18,34,36,10,ink);rect(-18,129,36,8,ink);bloom(0,86,1.2,ivory)
 }));
 layer('rim',()=>{shadow(320,321,329,94);oval(320,288,277,104,Y(200,191,'#633942','#321d2c'),gold,4);oval(320,268,269,101,X(40,540,'#865044','#ffe2a2','#7a4239','#cb874b'),ivory,2);oval(320,266,248,87,'#240f1c')});
 c.save();c.beginPath();c.ellipse(320,266,245,85,0,0,T);c.clip();
 each(71,i=>glow(89+N(i)*470,195+N(i+33)*164,22+10*sin(v*6+i),i%2?'#ff5b1395':'#fd982399'));
 each(30,i=>{line(55+i*22,158,2+i*22,370,'#3b2229',6);line(55+i*22,158,2+i*22,370,'#df9963',1)});
 each(13,i=>line(60,180+14*i,585,180+14*i,'#271726',4));c.restore();
 const steak=(x,y,k,turn)=>group(x,y,-.15,()=>{
 shadow(0,21,112,26);group(0,0,0,()=>{
 rect(-80,-33,160,72,Y(-30,63,turn?'#a14d27':'#e66871',turn?'#6d271a':'#952640'),17,'#f8bd8d',4);
 each(10,i=>group(-67+i*14,0,0,()=>path('M0 -29 Q18 -20 5 0 T8 33','none',turn?'#4b1e17':'#ffd9bd',turn?6:3)));
 each(57,i=>oval(N(i)*139-70,N(i+71)*55-27,1.4,.9,'#ffd3a9'));
 },1,k)});
 steak(208,282,.86,false);
 let lift=ramp(2,4)-ramp(5,6.5),flip=ramp(4,5);
 steak(422-lift*23,242-lift*83,cos(pi*flip)*.9,flip>.5&&t<13.9);
 group(414-lift*23,239-lift*83,-.48+.13*lift,()=>{
 each(2,i=>{let off=(i?1:-1)*(9+22*(1-lift));path('M0 '+off+' l422 -10v13Z','#d68e5e',ink,1)})});
 steam(190,243,123);steam(401,209-lift*62,96);
 let a=ramp(6,8.5);
 alpha(ramp(5.9,6.4)*(1-ramp(11.8,13)),()=>group(386+130*a,104+194*a*a-abs(sin(a*pi*3))*45*(1-a),a*6.8,()=>{glow(0,0,47,'#ffd683b3');path('M0 -14C-26 -25 -21 4 -14 18Q-8 32 -4 12Q0 -3 5 13Q10 31 15 18C25 -11 15 -23 0 -14',ivory,plum,2);shine(13,-13,1.3)}));
 each(22,i=>{let u=mod(t/3.5+N(i));alpha(sin(pi*u),()=>oval(102+N(i+63)*401+12*sin(7*u+i),325-u*143,2,3,gold))});
 }
 const mug=(x,y,k,col,foam)=>group(x,y,0,()=>{
 shadow(0,8,101,21);
 path('M46 -92C127 -114 107 -18 45 -22','none','#ffc182',14);
 rect(-59,-119,118,127,X(-59,118,ink,col,'#ffb865',col,ink),18,'#ffe4b3',3);
 rect(-53,-112,106,110,X(-56,112,'#ffffff42','#fdd59326','#68284026'),13);rect(-45,-100,6,77,'#fff6cf77',3);
 oval(0,-113,59,16,ivory);oval(0,-112,53,12,'#763219');
 if(foam){
 each(38,i=>{let a=mod(t/3.5+N(i));alpha(.75*sin(a*pi),()=>oval(N(i+22)*90-45,-8-a*95,1+N(i)*2,1+N(i)*2,null,'#ffdd87',1))});
 each(21,i=>oval(N(i)*97-49,-118-N(i+9)*10+2*sin(v*4+i),10+N(i)*6,10+N(i)*6,i%2?ivory:'#fdd3a0'));
 }else {each(4,i=>bloom(-24+i*15,-53+cos(i*2)*7,.7));oval(0,-112,31+14*sin(v*4),6,null,'#ffdf9988')}
 steam(0,-123,115)
 },k);
 if(tea||key==='evening'){
 shade(89,136,1.05);
 if(tea){
 layer('paper',()=>{group(227,327,-.1,()=>{
 shadow(0,0,236,73);
 path('M-183 -58L-16 -50H170L197 60Q100 38 0 68Q-92 40 -194 60Z','#146359',gold,4);
 for(const side of [-1,1])group(0,0,0,()=>{
 path('M0 -52Q53 -79 159 -70L182 43Q54 33 0 59Z',X(0,174,'#c59469','#fff2cf','#f7dfad'),gold,2);
 path('M14 -45Q73 -63 150 -60L166 33Q70 26 14 46Z','none','#bd874d',2);
 each(12,i=>path('M25 '+(-36+i*6.2)+' Q80 '+(-50+i*6)+' 143 '+(-49+i*6),'none','#97735b',1.2));bloom(83,-13,1.1,'#c79a59')
 },side,1);
 path('M-3 -50Q-8 36 2 92L17 80L22 87Q2 50 4 -51Z',plum)})});
 mug(479,320,1.04,'#277074',false);
 each(3,i=>group(417+i*13,377+i*4,-.31,()=>{rect(0,-6,96,12,Y(-6,12,'#f1aa6f','#873c28','#4d2020'),5);oval(95,0,5,6,'#693224','#dfa577',2)}));
 }else{
 rect(158,29,326,176,ink,9,gold,2);rect(168,39,306,156,Y(39,156,'#161737','#8b6980'));
 moon(392,84,26);
 each(9,i=>{let x=180+i*28,y=75+N(i)*53;rect(x,y+20,26,175-y,'#19152e');path('M'+(x-3)+' '+(y+22)+'l16 -40l16 40Z',ink);each(4,j=>rect(x+6+j%2*9,y+32+Math.floor(j/2)*13,4,7,gold))});
 let p=mod(t/7);alpha(sin(p*pi),()=>{line(175+269*p,97-p*43,142+269*p,107-p*43,gold,1.5);shine(175+269*p,97-p*43,1.2)});
 mug(136,329,.84,'#b46714',true);mug(466,323,.78,'#b46714',true);
 shadow(319,380,145,21);path('M198 308Q211 395 319 383Q424 386 443 308Z',Y(309,79,'#dc6464','#702038'),gold,2);oval(320,306,123,29,ivory);oval(320,306,114,23,'#b46715');
 each(94,i=>group(320+sin(i)*sqrt(N(i))*99,305+cos(i)*sqrt(N(i))*18,N(i)*6,()=>path('M-7 -4 Q-5 7 7 2','none',i%3?'#ffbf4d':'#ffe093',7)));
 steam(303,277,83)
 }
 }


 if(scent){
 shade(82,132);
 layer('bouquet',()=>{branch(630,354,-2.07,104,8,4,4);branch(-30,395,-.94,98,6,4,18);
 shadow(301,364,202,41);
 each(18,i=>bloom(44+N(i)*535,349+N(i+17)*79,.42+N(i+46)*.79,pinkColor(i)))});
 group(275,223,0,()=>{
 glow(0,0,169,'#ffa35b55');
 rect(-46,-105,92,57,X(-46,92,'#683221',ivory,'#bb6b34',gold,ink),6);
 let press=ramp(2,2.4)-ramp(2.85,3.1)+ramp(7,7.4)-ramp(7.85,8.1);
 group(0,-122+press*10,0,()=>{rect(-27,-15,54,35,X(-27,54,'#976647',ivory,'#6f392f'),4);oval(19,-3,4,5,ink)});
 rect(-99,-75,198,211,X(-99,198,'#fbd5ac','#81403c','#fdac68','#823138','#fef5d7'),33,ivory,3);
 rect(-89,-64,178,184,Y(-64,184,'#fedb9999','#a03b32','#481628'),26,gold,2);
 rect(-72,-51,6,152,'#ffffff5c',4);
 rect(-57,-28,114,115,plum,9,gold,3);rect(-51,-22,102,103,null,6,gold);
 bloom(0,5,1.55,gold);path('M-34 40H34 M-24 48H24','none',gold,1.6);heart(0,66,.64,ivory);
 shine(-78,-52,1+sin(v*3));shine(83,118,1+cos(v*3));
 });
 for(const start of [2.25,7.25])each(145,i=>{let a=cl((t-start-N(i)*.28)/(2.3+N(i+27)*2.5));if(a<=0||a>=1)return;
 let x=304+320*(1-(1-a)**3)*(.59+.49*N(i+45)),y=104+((N(i+73)-.5)*167+64*sin(i*5+a*4))*a+66*a*a;
 alpha(sin(pi*a)**.7,()=>{if(i%12===0)bloom(x,y,.24+a*.4);else oval(x,y,1+a*3,1+a*3,i%2?'#fff0c1aa':'#fdd6e8aa')})})
 }
 if(shoes){
 layer('doorway',()=>{
 rect(50,-4,540,208,Y(0,205,'#f98b7b','#ffcf8b','#a37760'));moon(314,110,48);
 for(const side of [-1,1])group(320,0,0,()=>{
 branch(-270,216,-1.04,92,13,4,73);rect(-333,0,124,203,'#421c2b');rect(-314,0,87,177,'#f2a673');each(6,i=>rect(-315,i*33,90,5,'#532b30'));rect(-274,0,5,181,'#532b30')
 },side,1);rect(0,188,640,17,ink);
 each(15,i=>bloom(45+N(i)*550,216+N(i+32)*162,.49,pinkColor(i)))});
 glow(320,163,209,'#ffe7a7a6');
 const shoe=(x,y,k,a,col,bow)=>group(x,y,a,()=>{
 shadow(5,77,68,103);
 path('M-33 29Q-32 -15 0 -12Q34 -14 35 32L31 112Q29 148 0 144Q-30 144 -31 115Z',Y(-12,160,col,'#522538'),ivory,4);
 oval(0,96,24,39,'#321b2b',gold,2);oval(0,111,15,16,'#7c4848');
 path('M-30 40Q1 24 33 40','none',gold,2);
 if(!bow)each(4,i=>{line(-18,37+i*7,18,43+i*7,ivory,3);line(18,37+i*7,-18,43+i*7,ivory,3)});
 else {path('M0 49Q-36 18 -24 61L0 50Q39 21 25 63Z',gold);bloom(0,49,.78,ivory)}
 },k);
 for(let i=0;i<2;i++){shoe(120+i*78,219,1,i?.03:-.14,'#805649',false);shoe(451+i*71,237,.91,i?.12:-.05,'#cd5e79',true)}
 each(2,i=>{let a=ramp(1.1+i*.85,2.4+i*.85),out=ramp(12,13.9);shoe(299+48*i,471-176*a*(1-out),.58,(i?.1:-.13)+(.55-a*.55)*(i?1:-1),'#ff99ac',true)});
 alpha(ramp(3,4)*(1-ramp(11,13)),()=>{heart(324,249+sin(3*v)*7,1.25,rose);glow(324,248,48,'#ffceda66')});
 floaters(true,23)
 }
 if(!rain&&!park&&!shoes)floaters(false,18);
 c.restore();
 layer('patina',()=>{
 const g=c.createRadialGradient(318,183,115,320,215,396);
 g.addColorStop(0,'#30112800');g.addColorStop(.66,'#38172f18');g.addColorStop(1,'#140920a9');rect(0,0,W,H,g);
 each(12500,i=>rect(N(i)*640,N(i+71)*420,1.6,1.5,i%2?'#ffffdd12':'#200f2317'))
 })
}


function artwork(key){return '<canvas class="miniStory" width="512" height="336" aria-hidden="true"></canvas>'}
function posters(book){
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){
 const a=e.target;io.unobserve(a);paintMemory(a,a.dataset.scene,8.5,{})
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
 const a=frame.firstChild,bar=frame.lastChild,[play,seek,replay]=bar.children,cache={},key=plates[i];
 a.setAttribute('aria-label',letters[i][0]);
 let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,t=playing?0:8.5,visible=false,raf=0,last=0,pan=0,target=0;
 const label=()=>{play.textContent=playing?'Ⅱ':'▶';play.setAttribute('aria-label',playing?'Pause memory':'Play memory')};
 const draw=()=>{paintMemory(a,key,t,cache,pan);seek.value=t;seek.style.setProperty('--played',t/14*100+'%')};
 function tick(now){
 raf=0;if(!visible||!playing||!frame.isConnected||document.hidden)return;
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
 clean.observe(main,{childList:true,subtree:true});label();draw()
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
 const title=page.querySelector('h1');
 if(title&&letters[i][3].startsWith('حبيبتي '))title.style.display='none';
 gardenActions(i,page);summerMemory(i)
}
letterExtras=function(i){original(i);decorate(i);illustrate(i)};
if(typeof selected==='number'){decorate(selected);illustrate(selected)}
})();

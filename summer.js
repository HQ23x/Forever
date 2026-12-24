(()=>{
if(typeof letterExtras!=='function'||typeof main==='undefined'||typeof window.summerMemory==='function')return;
const style=document.createElement('style');style.textContent=".summerButton,.summerStage button{border-radius:32px;background:#852f4e;color:#fff6ed;padding:12px 20px;font:16px Sans;min-height:44px}\n.summerButton{display:block;margin:22px auto 0}\n.summerStage{width:min(94vw,490px);height:min(85dvh,780px);margin:auto;padding:0;border:0;border-radius:26px;background:#281729;color:#fff8ed;text-align:center;overflow:hidden}\n.summerStage::backdrop{background:#150910db}\n.summerStage img,.summerStage .sky{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.summerStage .sky{height:69%;background:linear-gradient(#190c2326,#200b23c9);box-shadow:0 10vh 0 10vh #200b23c9}\n.summerStage i{position:absolute;width:4px;height:4px;background:#fff4c8;box-shadow:0 0 8px 2px #ffc586;border-radius:100%}\n.summerStage .caption{position:absolute;inset:auto 0 0;padding:24px 20px 78px;font:clamp(18px,5vw,24px)/1.55 Book;white-space:pre-line;text-shadow:0 1px 4px #160611;background:linear-gradient(transparent,#200b23)}\n.summerStage .caption div:dir(rtl){line-height:2}\n.summerStage small{display:block;font:15px/1.6 Sans;color:#ffcfdb;margin-bottom:8px}\n.summerStage button{position:absolute;top:12px;right:12px;min-width:44px;padding:10px;background:#3f1b31cc}\n.summerStage .summerNext{top:auto;bottom:14px;right:50%;transform:translateX(50%);width:max-content;padding-inline:20px}\n";style.textContent+=".summerButton+.summerButton{background:transparent;border:1px solid #954461;color:#7d284b;margin-top:10px}\n#world .painting .floralSpot{position:absolute;z-index:5;left:50%;top:31%;transform:translate(-50%,-50%);width:clamp(104px,31%,162px);padding:0;background:none;border:none;display:block;pointer-events:auto;filter:drop-shadow(0 3px 5px #24152196);overflow:visible}\n#world .painting .floralSpot[hidden],#world .near .floralSpot{display:none}\n#world .floralSpot svg{width:100%;height:auto;display:block}\n#world .floralSpot canvas.floret{display:block;position:absolute;inset:auto;left:8%;top:3%;width:33%;height:auto;transform:rotate(-16deg);pointer-events:none;filter:saturate(.85)}\n#world .floralSpot canvas.floret:nth-of-type(2){left:38%;top:21%;width:23%;transform:none;filter:saturate(1.4)}\n#world .floralSpot canvas.floret:nth-of-type(3){left:58%;top:0;transform:rotate(15deg)}\n#world .floralSpot span{display:block;margin:-2px auto 0;background:linear-gradient(140deg,#76394b,#361a26);color:#fff2d0;border:1px solid #f1ce96;border-radius:7px;padding:4px 2px;font:600 14px/1.2 Book;box-shadow:inset 0 0 0 2px #542331}\n#world .floralSpot small{font:10px/1.35 Sans;letter-spacing:0;text-transform:none;display:block}\n#world .floralSpot b{font:14px/1.9 LetterArabic,Book,serif;display:block;color:#ffd5df}\n@media(prefers-reduced-motion:no-preference){#world .floralSpot canvas.floret{transform-origin:bottom center;animation:floralBloom .9s both}#world .floralSpot canvas.floret:nth-of-type(2){animation-delay:.5s}#world .floralSpot canvas.floret:nth-of-type(3){animation-delay:1s}}\n@keyframes floralBloom{from{scale:0;opacity:0}to{scale:1;opacity:1}}\n";style.textContent+=".miniStory{width:100%;height:auto;display:block;border-radius:16px;overflow:hidden;background:#452338}\n.leafPage>.miniStory{margin:22px auto;box-shadow:0 2px 0 #d9b595,0 8px 20px #5e293324}\n.memoryBook{border:1px solid #d8a9a0;background:#fff6e9;color:#753144;border-radius:24px;width:min(93vw,440px);max-height:82dvh;overflow-y:auto;padding:20px;margin:auto}\n.memoryBook::backdrop{background:#251322ca}\n.memoryBook h2{font:italic 32px Book;margin:10px auto 24px}\n.memoryBook .exitBook{position:sticky;top:0;z-index:2;float:right;width:44px;height:44px;border-radius:50%;background:#703041;color:white;font-size:24px}\n.memoryBook .memoryTile{display:block;width:100%;background:none;color:#712342;padding:0;margin-bottom:18px}\n.memoryTile small{display:block;font:14px Sans;margin-top:12px}\n.memoryTile b{font:24px/1.85 Book}\n#world .memoryIndex{margin:15px auto}\n@media(prefers-reduced-motion:no-preference){\n.miniStory .mist{animation:whisp 3.5s infinite ease-out}\n.miniStory .rain{animation:downpour 1.9s infinite linear}\n.miniStory .drape{animation:unveil 4s ease both}\n.miniStory .appear{animation:revealInk 3s ease both}\n.miniStory .msg{animation:revealInk 1s both}\n.miniStory .tooth{animation:toothFall 3.7s both}\n.miniStory .scent{animation:spritz 3s infinite both}\n.miniStory .m1{animation-delay:-.9s}.miniStory .m2{animation-delay:-1.8s}\n.miniStory .msg.m1{animation-delay:.65s}.miniStory .msg.m2{animation-delay:1.3s}.miniStory .msg.m3{animation-delay:1.95s}.miniStory .msg.m4{animation-delay:2.6s}}\n@keyframes whisp{0%{opacity:0;transform:translateY(8px)}35%{opacity:.8}100%{opacity:0;transform:translate(6px,-35px)}}\n@keyframes downpour{from{transform:translate(10px,-40px);opacity:0}50%{opacity:1}to{transform:translate(-10px,40px);opacity:0}}\n@keyframes unveil{from{transform:scaleX(2.3)}to{transform:scaleX(.85)}}\n@keyframes revealInk{0%,30%{opacity:0;transform:translateY(10px)}100%{opacity:1;transform:translateY(0)}}\n@keyframes spritz{0%,100%{opacity:0;transform:translate(-12px,0)}35%{opacity:1}90%{opacity:0;transform:translate(70px,-42px)}}\n@keyframes toothFall{0%,30%{opacity:0;transform:translateY(-62px)}50%{opacity:1}75%,100%{transform:translate(42px,133px) rotate(40deg)}87%{transform:translate(35px,108px) rotate(20deg)}}\n";document.head.append(style);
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
function artwork(key){
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
 const oval=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>';
 const gold='#efbf83',ivory='#fff1d4',dark='#3c2034',pink='#f5a7b3',sea='#375060';
 const wrap=(t,g,cl='')=>'<g transform="'+t+'"><g class="'+cl+'">'+g+'</g></g>';
 const path=(d,c,st='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+st+'" stroke-width="'+w+'"/>';
 const steam=(x,y)=>seq(3,i=>wrap('translate('+(x+12*i)+' '+y+')',path('M0 0 Q-9 -10 0 -22 T0 -45','none','#fff3d8aa',2),'mist m'+i));
 const stars=seq(45,i=>oval(11+i*119%382,7+i*i*71%138,i%3?1:1.7,i%3?1:1.7,ivory));
 const windows=seq(16,i=>{let h=45+i*43%85;return rect(26*i,201-h,25,h,sea)+seq(5,j=>rect(26*i+5+j%3*6,208-h+Math.floor(j/3)*14,3,7,(i+j)%3?gold:dark))});
 const moon=oval(298,61,48,48,'#fff1bd21')+oval(298,61,32,32,ivory);
 const sill=rect(0,194,400,76,'#58333f')+rect(0,194,400,5,gold)+seq(7,i=>rect(0,210+8*i,400,1,'#efc7ad1c'));
 const tree=(x,y,c)=>wrap('translate('+x+' '+y+')',path('M-4 5 L0 -55 L4 5','#4b3332')+seq(27,i=>oval(Math.sin(i*5)*i*1.45,-53+Math.cos(i*6.7)*i,13,11,c)));
 const cup=(x,y,c)=>wrap('translate('+x+' '+y+')',oval(0,6,42,8,'#180e2066')+path('M23 -43 C63 -52 48 -9 23 -14','none',gold,7)+rect(-28,-54,56,57,c,10)+rect(-24,-43,5,33,'#fff5d757',2)+oval(0,-51,29,9,ivory)+oval(0,-50,24,6,'#8e4727')+steam(-12,-61));
 let pic=moon+windows+sill;
 if(key==='park'){
 pic=moon+windows+rect(0,147,400,48,'#51756a')+path('M245 148 Q100 163 226 194 L290 194 Q152 164 259 148',gold)+seq(9,i=>tree(i*54,190-i%3*7,['#91465e','#bc6575','#e59291'][i%3]))+sill;
 const curtain=path('M0 0H135 Q112 74 55 137 Q80 177 87 219 H0Z','#762b4a',gold,3)+path('M29 0 Q32 90 49 136 L31 218 M83 0 Q68 110 50 136 L65 218','none','#b96473',5)+rect(4,133,55,10,gold);
 pic+=wrap('',curtain,'drape')+wrap('translate(400 0) scale(-1 1)',curtain,'drape');
 }else if(key==='rain'){
 pic+=wrap('translate(42 10)',path('M0 184V87H6L19 25L32 87H38V184Z',dark,gold,2)+oval(19,112,14,14,ivory)+path('M19 102V112L26 116','none',dark,2));
 pic+=seq(36,i=>wrap('translate('+i*73%400+' '+i*79%214+')',path('M0 0l-6 23','none','#f8eff588',1.4),'rain m'+i%3));
 pic+=wrap('translate(109 210) rotate(-7)',rect(0,-15,182,32,ivory,14)+rect(125,-15,57,32,pink,12)+rect(49,-9,52,20,'#edd9ca',6)+rect(64,-6,4,14,'#c43160')+wrap('',rect(82,-6,4,14,'#c43160'),'appear'));
 }else if(key==='night'){
 pic=stars+moon+sill+seq(2,i=>wrap('translate('+(99+i*117)+' 46) rotate('+(i?8:-8)+' 42 82)',rect(0,0,85,169,dark,14)+rect(4,4,77,161,sea,11)+rect(28,9,29,4,dark,3)+seq(5,j=>wrap('',rect((j+i)%2?11:25,32+j*24,48,17,j%2?pink:ivory,8)+rect((j+i)%2?17:31,39+j*24,31,2,'#8e5467',1),'msg m'+j))));
 }else if(key==='tea'){
 pic+=cup(282,207,'#a04551')+wrap('translate(43 146)',path('M0 6 Q46 -4 81 16 Q120 -4 164 6 L174 66 Q126 53 81 73 Q46 53 -10 66Z',ivory,gold,4)+path('M81 16V73','none','#a27550',2)+seq(6,i=>path('M9 '+(15+7*i)+'q30 -5 60 6 M96 '+(21+7*i)+'q30 -11 60 -6','none','#a67757',1.5)))+path('M222 231l83 8M226 237l74 8','none','#d78b4f',5);
 }else if(key==='evening'){
 pic=rect(61,19,278,146,dark,12)+rect(70,28,260,128,sea,5)+stars+moon+path('M108 154V109L123 70L139 109V128H166V94L183 45L202 94V106H234V86L248 58L262 86V154Z',dark)+seq(8,i=>rect(120+i*18,135-i%3*9,5,10,gold))+sill+cup(80,215,'#c6812c')+cup(320,215,'#c6812c')+seq(2,j=>seq(8,i=>oval(59+j*240+6*i,161-i%3*2,9,6,ivory)))+path('M129 203Q138 256 200 248Q262 256 271 203Z','#c05b4c')+oval(200,203,71,16,ivory)+seq(38,i=>oval(150+i*23%103,196+i*7%15,7,4,i%3?gold:'#dc8530'));
 }else if(key==='scent'){
 pic+=oval(200,225,95,12,'#240e2566')+rect(143,100,114,122,'#f1b179',18)+rect(151,108,98,102,'#984b42',13)+rect(164,135,72,49,ivory,5)+oval(200,160,14,14,gold)+rect(175,76,50,27,gold,4)+rect(185,57,30,21,dark,4)+seq(14,i=>wrap('translate('+(220+i*7)+' '+(67+Math.sin(i)*i*1.4)+')',oval(0,0,2+i*.37,2+i*.37,'#fff5ec88'),'scent m'+i%3));
 }else if(key==='grill'){
 pic=seq(9,i=>rect(i*47,0,6,210,'#5d3343'))+seq(4,i=>rect(24+i*102,-8,43,62,'#fa8868',20))+sill+oval(200,177,166,63,dark)+oval(200,165,161,54,gold)+oval(200,165,150,47,'#9a3a32')+seq(21,i=>{let x=(i-10)*14,y=45*Math.sqrt(1-x*x/22500);return rect(200+x,165-y,4,2*y,dark)})+wrap('translate(120 126) rotate(7)',rect(0,0,132,58,'#df7973',17)+seq(6,i=>path('M'+(9+i*18)+' 7q-6 10 8 19t4 24','none','#ffd7ba',4)))+steam(153,119)+steam(218,128)+wrap('translate(282 74)',path('M0 0Q-20 -7 -13 11Q-6 34 -3 20Q0 9 4 20Q11 34 15 10Q20 -9 0 0',ivory),'tooth');
 }else if(key==='shoes'){
 pic=moon+windows+rect(0,0,17,212,dark)+rect(383,0,17,212,dark)+sill;
 const pair=seq(2,i=>wrap('translate('+i*43+' 0)',rect(0,0,39,82,ivory,18)+rect(2,0,35,78,'currentColor',16)+oval(19,56,13,18,dark)+path('M10 21h18M10 28h18M10 35h18','none',ivory,2)));
 pic+=wrap('translate(64 140) rotate(-9)','<g color="#806451">'+pair+'</g>')+wrap('translate(268 134) rotate(9)','<g color="#d9818c">'+pair+'</g>')+wrap('translate(180 181) scale(.53)','<g color="#ffaaba">'+pair+'</g>','appear')
 }
 return '<svg class="miniStory" viewBox="0 0 400 270" aria-hidden="true">'+rect(0,0,400,270,'#362743')+seq(30,i=>rect(0,i*7,400,8,'rgba(240,133,111,'+i/40+')'))+pic+'</svg>'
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
 tile.querySelector('small').textContent=shortDate(id);tile.querySelector('b').textContent=letters[id][0];
 tile.onclick=()=>{book.close();choose(id)};
 book.append(tile)
 }
 book.querySelector('.exitBook').onclick=()=>book.close();book.onclose=()=>book.remove();document.body.append(book);book.showModal()
 }
}
new MutationObserver(mountBook).observe(main,{childList:true});mountBook();
function illustrate(i){
 const page=main.querySelector('.leafPage');
 if(!page||!validPlate(i)||page.querySelector('.miniStory'))return;
 const stamp=page.querySelector('.postmark');
 if(stamp)stamp.insertAdjacentHTML('afterend',artwork(plates[i]))
}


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

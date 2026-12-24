(()=>{
if(typeof letterExtras!=='function'||typeof main==='undefined'||typeof window.summerMemory==='function')return;
const style=document.createElement('style');style.textContent=".summerButton,.summerStage button{border-radius:32px;background:#852f4e;color:#fff6ed;padding:12px 20px;font:16px Sans;min-height:44px}\n.summerButton{display:block;margin:22px auto 0}\n.summerStage{width:min(94vw,490px);height:min(85dvh,780px);margin:auto;padding:0;border:0;border-radius:26px;background:#281729;color:#fff8ed;text-align:center;overflow:hidden}\n.summerStage::backdrop{background:#150910db}\n.summerStage img,.summerStage .sky{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.summerStage .sky{height:69%;background:linear-gradient(#190c2326,#200b23c9);box-shadow:0 10vh 0 10vh #200b23c9}\n.summerStage i{position:absolute;width:4px;height:4px;background:#fff4c8;box-shadow:0 0 8px 2px #ffc586;border-radius:100%}\n.summerStage .caption{position:absolute;inset:auto 0 0;padding:24px 20px 78px;font:clamp(18px,5vw,24px)/1.55 Book;white-space:pre-line;text-shadow:0 1px 4px #160611;background:linear-gradient(transparent,#200b23)}\n.summerStage .caption div:dir(rtl){line-height:2}\n.summerStage small{display:block;font:15px/1.6 Sans;color:#ffcfdb;margin-bottom:8px}\n.summerStage button{position:absolute;top:12px;right:12px;min-width:44px;padding:10px;background:#3f1b31cc}\n.summerStage .summerNext{top:auto;bottom:14px;right:50%;transform:translateX(50%);width:max-content;padding-inline:20px}\n";style.textContent+=".summerButton+.summerButton{background:transparent;border:1px solid #954461;color:#7d284b;margin-top:10px}\n#world .painting .floralSpot{position:absolute;z-index:5;left:50%;top:31%;transform:translate(-50%,-50%);width:clamp(104px,31%,162px);padding:0;background:none;border:none;display:block;pointer-events:auto;filter:drop-shadow(0 3px 5px #24152196);overflow:visible}\n#world .painting .floralSpot[hidden],#world .near .floralSpot{display:none}\n#world .floralSpot svg{width:100%;height:auto;display:block}\n#world .floralSpot canvas.floret{display:block;position:absolute;inset:auto;left:8%;top:3%;width:33%;height:auto;transform:rotate(-16deg);pointer-events:none;filter:saturate(.85)}\n#world .floralSpot canvas.floret:nth-of-type(2){left:38%;top:21%;width:23%;transform:none;filter:saturate(1.4)}\n#world .floralSpot canvas.floret:nth-of-type(3){left:58%;top:0;transform:rotate(15deg)}\n#world .floralSpot span{display:block;margin:-2px auto 0;background:linear-gradient(140deg,#76394b,#361a26);color:#fff2d0;border:1px solid #f1ce96;border-radius:7px;padding:4px 2px;font:600 14px/1.2 Book;box-shadow:inset 0 0 0 2px #542331}\n#world .floralSpot small{font:10px/1.35 Sans;letter-spacing:0;text-transform:none;display:block}\n#world .floralSpot b{font:14px/1.9 LetterArabic,Book,serif;display:block;color:#ffd5df}\n@media(prefers-reduced-motion:no-preference){#world .floralSpot canvas.floret{transform-origin:bottom center;animation:floralBloom .9s both}#world .floralSpot canvas.floret:nth-of-type(2){animation-delay:.5s}#world .floralSpot canvas.floret:nth-of-type(3){animation-delay:1s}}\n@keyframes floralBloom{from{scale:0;opacity:0}to{scale:1;opacity:1}}\n";document.head.append(style);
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
letterExtras=function(i){original(i);decorate(i)};
if(typeof selected==='number')decorate(selected)
})();

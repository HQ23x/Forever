'use strict';
window.gardenConfig={"url":"https://mjbzilfreftprnmlqxcc.supabase.co","publishableKey":"sb_publishable_h9KXZAhjEzkrqYOZAtr2cQ_VsU8cYK6"};
const {url,publishableKey}=window.gardenConfig, form=document.querySelector('form'), message=document.getElementById('status'),retry=document.getElementById('retry');
const sessionKey='forever-session';
const launch=Date.UTC(2026,11,31,21);
const stage=document.querySelector('main'),note=document.getElementById('salute').parentElement;
const cover=document.getElementById('envelope'),glints=document.querySelector('.glints');
let fetched=false;
cover.onclick=async()=>{
 note.showModal();
 if(!validKey(invitation)||fetched)return;
 const title=document.getElementById('salute');
 title.textContent='لحظة…';
 try{
 const response=await fetch(url+'/functions/v1/forever-gate',{method:'POST',cache:'no-store',headers:{apikey:publishableKey,'Content-Type':'application/json'},body:JSON.stringify({invite:invitation,answer:'',previewNote:true})});
 if(!response.ok)throw Error();
 const {lines}=await response.json();
 if(!Array.isArray(lines)||lines.length!==6)throw Error();
 title.textContent=lines[0];
 note.querySelectorAll('p,.signed').forEach(n=>n.remove());
 lines.slice(1).forEach((text,i)=>{const el=document.createElement(i===4?'div':'p');if(i===4)el.className='signed';el.textContent=text;note.append(el)});
 fetched=true
 }catch{title.textContent='سنة من الورد'}
};
document.getElementById('closeNote').onclick=()=>note.close();
note.onclick=e=>{if(e.target!==note)return;const b=note.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)note.close()};
for(let j=0;j<32;j++){
 const light=document.createElement('i');
 light.className=j<13?'petal':'firefly';
 light.style.cssText='left:'+((j*47)%101)+'%;top:'+(j<13?-6:44+j*13%20)+'%;--d:-'+(j*2.79%17)+'s;--s:'+(j<13?13+j%7:3+j%4)+'s;--a:'+(j*137)+'deg;--w:'+(5+j%6)+'px';
 glints.append(light)
}
const input=document.getElementById('answer'),submit=form.querySelector('button');
const invitationKey='forever-invitation-v1';
const validKey=k=>/^[a-f0-9]{64}$/.test(k);
function readLocal(k){try{return localStorage.getItem(k)}catch{return null}}
function remember(k,v){try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch{}}
let invitation=new URLSearchParams(location.hash.slice(1)).get('invite');
if(validKey(invitation)){
 remember(invitationKey,invitation);
 if(readLocal(invitationKey)===invitation)history.replaceState(null,'',location.pathname+location.search);
}else invitation=readLocal(invitationKey);
function say(t){message.lang='ar';message.dir='rtl';message.textContent=t}
function showLogin(t){
 if(!validKey(invitation)){form.hidden=true;say('حبيبتي بطلي الرابط الخاص الي طرشته لج عشان تدخلين حديقتج 🌸');return}
 form.hidden=false;submit.disabled=false;say(t||'تلميح — يبتدي بحرف القاف 👀')
}
function sealed(){say('باقي شوي يا حبيبتي 🌸');retry.hidden=false;retry.style.display='block'}
function keepSession(auth){
 window.liveSession=auth;
 remember(sessionKey,JSON.stringify(auth));
 try{sessionStorage.setItem(sessionKey,JSON.stringify(auth))}catch{}
}
function forget(){
 window.liveSession=null;remember(sessionKey,null);
 try{sessionStorage.removeItem(sessionKey)}catch{}
}
function signOut(){
 const token=window.liveSession?.access_token;
 forget();remember(invitationKey,null);
 if(token)fetch(url+'/auth/v1/logout?scope=local',{method:'POST',keepalive:true,headers:{apikey:publishableKey,Authorization:'Bearer '+token}}).catch(()=>{});
 location.replace(location.pathname)
}
retry.onclick=()=>location.reload();
async function token(grant,body){
 const response=await fetch(url+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{apikey:publishableKey,'Content-Type':'application/json'},body:JSON.stringify(body)});
 if(!response.ok){if([400,401,403].includes(response.status))forget();throw Error('Sign-in failed')}
 const auth=await response.json();keepSession(auth);return auth
}
async function enter(auth){
 form.hidden=true;message.lang='en';message.dir='ltr';
 message.textContent='Opening your garden…';
 if(auth.expires_at*1000<Date.now()+90000)auth=await token('refresh_token',{refresh_token:auth.refresh_token});
 const read=async path=>{
 const r=await fetch(url+'/rest/v1/'+path,{headers:{apikey:publishableKey,Authorization:'Bearer '+auth.access_token},cache:'no-store'});
 if(!r.ok)throw Error('Unavailable');return r.json()
 };
 const info=await read('forever_private?item=eq.profile&select=payload');
 if(!info.length){forget();return showLogin()}
 const p=JSON.parse(info[0].payload);
 if(!['child','childAr','nick','also'].every(k=>typeof p[k]==='string'&&!/[<>&]/.test(p[k])))throw Error('Profile unavailable');
 if(!(await read('forever_letters?id=eq.0&select=id')).length)return sealed();
 window.readerProfile=p;remember(invitationKey,null);
 const pieces=[];let ready=0;
 for(let start=0;start<32;start+=4){
 const chunk=await read('forever_private?item=eq.art&part=gte.'+start+'&part=lt.'+(start+4)+'&select=part,payload&order=part.asc');
 for(const x of chunk){pieces[x.part]=x.payload;ready++}
 message.textContent='Gathering the flowers… '+Math.round(ready/32*100)+'%'
 }
 if(ready!==32)throw Error('Incomplete garden');
 window.bundle=JSON.parse(pieces.join(''));
 const view=document.createElement('iframe');view.title='Forever';view.src='./garden.html?v=27invite';view.allow='autoplay';view.addEventListener('load',()=>{
   const doc=view.contentDocument;
   if(!doc||!doc.location.pathname.endsWith('/garden.html'))return;
   const milestones=doc.createElement('script');
   milestones.src='./summer.js';
   doc.head.append(milestones)
 });document.body.append(view)
}

function problem(){say('ما قدرت ابطل الحديقة، جربي مرة ثانية يا حبيبتي ❤️');retry.hidden=false;retry.style.display='block';submit.disabled=false}
let attempts=0;
form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled||!input.value.trim())return;
 submit.disabled=true;say('لحظة يا حبيبتي 🌸');
 try{
 const response=await fetch(url+'/functions/v1/forever-gate',{method:'POST',cache:'no-store',headers:{apikey:publishableKey,'Content-Type':'application/json'},body:JSON.stringify({invite:invitation,answer:input.value})});
 if(response.status===401){
 input.value='';showLogin(++attempts===1?'بعطيج تلميح ثاني، اول حرفين «قل» 🤭':'فكري في قلبي و زيدي عليه شوي 😂❤️');input.focus();return
 }
 if(response.status===403){remember(invitationKey,null);invitation=null;showLogin();return}
 if(response.status===423)return sealed();
 if(!response.ok)throw Error();
 const auth=await response.json();keepSession(auth);form.reset();await enter(auth)
 }catch{problem()}
};
let timeout,started=false;
function start(){
 if(started)return;
 clearTimeout(timeout);
 const left=Math.ceil((launch-Date.now())/1000);
 if(left>0){
  [Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].forEach((v,i)=>{
   const el=document.getElementById('t'+i),next=String(v).padStart(2,'0');
   if(el.textContent!==next)el.textContent=next
  });
  timeout=setTimeout(start,Math.max(40,(launch-Date.now())%1000+12));return
 }
 started=true;
 if(note.open)note.close();
 stage.className='open';
 try{const saved=JSON.parse(readLocal(sessionKey));if(saved){keepSession(saved);enter(saved).catch(()=>readLocal(sessionKey)?problem():showLogin())}else showLogin()}catch{forget();showLogin()}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)start()});
window.addEventListener('pageshow',start);
start();
'use strict';
window.gardenConfig={"url":"https://mjbzilfreftprnmlqxcc.supabase.co","publishableKey":"sb_publishable_h9KXZAhjEzkrqYOZAtr2cQ_VsU8cYK6"};
const {url,publishableKey}=window.gardenConfig, form=document.querySelector('form'), message=document.getElementById('status'),retry=document.getElementById('retry');
const sessionKey='forever-session';
const launch=Date.UTC(2026,11,31,21);
for(let j=0;j<27;j++){
 const petal=document.createElement('i');
 petal.style.cssText='left:'+((j*47)%101)+'%;top:'+((j*71)%111-12)+'%;--d:-'+(j%13)+'s;--a:'+(j*137)+'deg;opacity:'+(j%4+1)*.14;
 document.querySelector('main').append(petal)
}
function showLogin(text){form.hidden=false;form.elements[2].disabled=false;message.textContent=text}
function sealed(){message.textContent='Your first letter is still sealed. Come back soon, my love.';retry.hidden=false;retry.style.display='block'}
function signOut(){sessionStorage.removeItem(sessionKey);location.reload()}
retry.onclick=()=>location.reload();
async function token(grant,body){
 const response=await fetch(url+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{apikey:publishableKey,'Content-Type':'application/json'},body:JSON.stringify(body)});
 if(!response.ok)throw Error('Sign-in failed');
 const auth=await response.json();sessionStorage.setItem(sessionKey,JSON.stringify(auth));return auth
}
async function enter(auth){
 form.hidden=true;
 message.textContent='Opening your garden…';
 if(auth.expires_at*1000<Date.now()+90000)auth=await token('refresh_token',{refresh_token:auth.refresh_token});
 const read=async path=>{
 const r=await fetch(url+'/rest/v1/'+path,{headers:{apikey:publishableKey,Authorization:'Bearer '+auth.access_token},cache:'no-store'});
 if(!r.ok)throw Error('Unavailable');return r.json()
 };
 const info=await read('forever_private?item=eq.profile&select=payload');
 if(!info.length){sessionStorage.removeItem(sessionKey);return showLogin('This garden is reserved for its invited reader.')}
 const p=JSON.parse(info[0].payload);
 if(!['child','childAr','nick','also'].every(k=>typeof p[k]==='string'&&!/[<>&]/.test(p[k])))throw Error('Profile unavailable');
 if(!(await read('forever_letters?id=eq.0&select=id')).length)return sealed();
 window.readerProfile=p;
 const pieces=[];let ready=0;
 for(let start=0;start<32;start+=4){
 const chunk=await read('forever_private?item=eq.art&part=gte.'+start+'&part=lt.'+(start+4)+'&select=part,payload&order=part.asc');
 for(const x of chunk){pieces[x.part]=x.payload;ready++}
 message.textContent='Gathering the flowers… '+Math.round(ready/32*100)+'%'
 }
 if(ready!==32)throw Error('Incomplete garden');
 window.bundle=JSON.parse(pieces.join(''));
 const view=document.createElement('iframe');view.title='Forever';view.src='./garden.html';view.allow='autoplay';view.addEventListener('load',()=>{
   const doc=view.contentDocument;
   if(!doc||!doc.location.pathname.endsWith('/garden.html'))return;
   const milestones=doc.createElement('script');
   milestones.src='./summer.js';
   doc.head.append(milestones)
 });document.body.append(view)
}
function problem(){showLogin('Please check your sign-in details and connection.')}
form.onsubmit=async e=>{e.preventDefault();form.elements[2].disabled=true;try{
 const login=await token('password',{email:form.elements[0].value.trim(),password:form.elements[1].value});form.reset();await enter(login)
}catch{problem()}};
function start(){
 const left=Math.ceil((launch-Date.now())/1000);
 if(left>0){message.textContent='Your first flower opens at midnight in Bahrain on 1 January. '+Math.floor(left/86400)+'d '+Math.floor(left/3600)%24+'h '+Math.floor(left/60)%60+'m '+left%60+'s';setTimeout(start,1000);return}
 try{const saved=JSON.parse(sessionStorage.getItem(sessionKey));if(saved)enter(saved).catch(problem);else showLogin('For your eyes only.')}catch{problem()}
}
start();

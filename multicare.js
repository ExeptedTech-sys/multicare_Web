'use strict';
// Measurement is opt-in. Never send quote contents, URL destinations, contact or medical data.
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
const key='multicare_measurement_v1';
let permission=null, loaded=false;
try{permission=localStorage.getItem(key);}catch(e){}
const panel=document.getElementById('privacy-panel');
function loadTag(){
 if(loaded)return; loaded=true;
 gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtm.js?id=GTM-T6GZWZZ9';document.head.appendChild(script);
}
function setPermission(value){
 permission=value;try{localStorage.setItem(key,value);}catch(e){}
 panel.hidden=true;
 if(value==='yes'){loadTag();}else if(loaded){gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});location.reload();}
}
if(permission==='yes')loadTag();
// Non-blocking preference panel: no interstitial over the urgent calling controls.
if(permission===null)panel.hidden=false;
document.getElementById('allow-measure').addEventListener('click',()=>setPermission('yes'));
document.getElementById('deny-measure').addEventListener('click',()=>setPermission('no'));
document.querySelectorAll('[data-privacy]').forEach(b=>b.addEventListener('click',()=>{panel.hidden=false;panel.scrollIntoView({block:'nearest'});document.getElementById('deny-measure').focus();}));
function record(action){if(permission==='yes'&&['call','whatsapp','quote','quote_open'].includes(action)){window.dataLayer.push({event:'multicare_contact_action',contact_action:action});}}
document.addEventListener('click',e=>{const target=e.target.closest('[data-action]');if(target)record(target.dataset.action);});
const form=document.getElementById('quote-form');
if(form)form.addEventListener('submit',e=>{
 e.preventDefault();
 const service=document.getElementById('q-service').value;
 const region=document.getElementById('q-region').value;
 const message='Hola MultiCare, quisiera solicitar una cotización. Servicio: '+service+'. Región: '+region+'.';
 const url='https://wa.me/522211036006?text='+encodeURIComponent(message);
 const feedback=document.getElementById('quote-feedback');
 feedback.replaceChildren(document.createTextNode('Si WhatsApp no se abre, '));const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='abre la conversación aquí';feedback.append(link,document.createTextNode('. Recuerda enviar el mensaje.'));
 record('quote_open');window.open(url,'_blank','noopener,noreferrer');
});

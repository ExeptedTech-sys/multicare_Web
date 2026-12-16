'use strict';
// Contact actions contain no form fields, phone numbers or URLs.
const measurement=window.MultiCareMeasurement;
const panel=document.getElementById('privacy-panel');
const status=document.getElementById('measurement-status');
const allow=document.getElementById('allow-measure');
const deny=document.getElementById('deny-measure');
function showState(){
 if(!measurement||!status)return;
 const messages={idle:measurement.permission==='no'?'Medición desactivada.':'Medición opcional: todavía no autorizada.',loading:'Conectando con Google Tag Manager…',loaded:'Contenedor GTM cargado. La recepción de conversiones se comprueba en Tag Assistant.',error:'Google Tag Manager no pudo cargarse. Comprueba la conexión o el bloqueador de anuncios y vuelve a pulsar Permitir medición.'};
 status.textContent=messages[measurement.state]||'';
 if(measurement.state==='error'&&measurement.permission==='yes'&&panel)panel.hidden=false;
}
if(measurement&&panel){
 panel.hidden=measurement.permission!==null;
 allow?.addEventListener('click',()=>{measurement.set('yes');panel.hidden=measurement.state!=='error';showState();});
 deny?.addEventListener('click',()=>{measurement.set('no');panel.hidden=true;showState();});
 document.querySelectorAll('[data-privacy]').forEach(b=>b.addEventListener('click',()=>{panel.hidden=false;showState();panel.scrollIntoView({block:'nearest'});deny?.focus();}));
 window.addEventListener('multicare:measurement',showState);showState();
}
function record(action){if(measurement?.permission==='yes'&&['call','whatsapp','quote','quote_open'].includes(action)){window.dataLayer.push({event:'multicare_contact_action',contact_action:action});}}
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
 record('quote_open');window.location.assign(url);
});

// Native details works even when JavaScript is unavailable.
const menu=document.querySelector('.mobile-menu');
if(menu){menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});}
const selectService=document.getElementById('q-service');const quoteAlert=document.getElementById('quote-alert');
if(selectService&&quoteAlert){const sync=()=>{quoteAlert.hidden=!/urgencia/i.test(selectService.value);};selectService.addEventListener('change',sync);sync();}
const copyButton=document.getElementById('copy-phone');if(copyButton){copyButton.addEventListener('click',async()=>{const output=document.getElementById('copy-status');try{await navigator.clipboard.writeText('2211036006');output.textContent='Número copiado.';}catch(e){output.textContent='Número: 221 103 6006';}});}

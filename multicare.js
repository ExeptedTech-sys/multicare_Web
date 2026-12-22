'use strict';
(() => {
 const menu=document.querySelector('.mobile-menu');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const narrow=window.matchMedia('(max-width:900px)');
 if(menu){
  const setMenu=()=>{document.body.classList.toggle('menu-open',menu.open&&narrow.matches);};
  menu.addEventListener('toggle',setMenu);
  window.addEventListener('pageshow',()=>{menu.open=false;setMenu();});
  menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});
  document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
  window.matchMedia('(min-width:901px)').addEventListener?.('change',e=>{if(e.matches)menu.open=false;});
 }
 const form=document.getElementById('quote-form');
 if(form){
  const service=document.getElementById('q-service'),region=document.getElementById('q-region'),alert=document.getElementById('quote-alert'),preview=document.querySelector('.quote-preview'),message=document.getElementById('message-preview'),direct=form.querySelector('.quote-direct');
  const timing=document.getElementById('q-time'),extra=form.querySelector('.quote-extra');
  const build=()=>`Hola MultiCare, quisiera solicitar una cotización. Servicio: ${service.value}. Región: ${region.value}.${timing?.value?` Cuándo: ${timing.value}.`:''}`;
  if(extra)extra.hidden=false;
  const url=()=>`https://wa.me/522211036006?text=${encodeURIComponent(build())}`;
  const sync=()=>{alert.hidden=!/urgencia/i.test(service.value);message.textContent=build();direct.href=url();};
  [service,region,timing].filter(Boolean).forEach(el=>el.addEventListener('change',sync));
  form.addEventListener('submit',e=>{e.preventDefault();window.location.assign(url());});
  const copyMessage=form.querySelector('.copy-message');
  if(copyMessage)copyMessage.addEventListener('click',async()=>{const status=form.querySelector('.message-status');try{await navigator.clipboard.writeText(build());status.textContent='Mensaje copiado.';}catch{status.textContent='Puedes seleccionar y copiar el texto de arriba.';}});
  sync();preview.hidden=false;form.querySelector('.quote-submit').hidden=false;
 }
 const copy=document.getElementById('copy-phone');
 if(copy)copy.addEventListener('click',async()=>{const out=document.getElementById('copy-status');try{await navigator.clipboard.writeText('2211036006');out.textContent='Número copiado.';}catch{out.textContent='Número: 221 103 6006';}});
 const gallery=document.querySelector('.gallery');
 if(gallery){
  const filters=document.querySelector('.gallery-filters'), figures=Array.from(gallery.querySelectorAll('figure'));
  filters.hidden=false;
  const count=document.querySelector('.gallery-count');
  const updateCount=()=>{if(count){count.hidden=false;const n=figures.filter(f=>!f.hidden).length;count.textContent=`${n} fotografías · toca una para ampliar`;}};updateCount();
  filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));figures.forEach(f=>{f.hidden=b.dataset.filter!=='all'&&f.dataset.category!==b.dataset.filter;});updateCount();});
  const dialog=document.createElement('dialog');
  if(typeof dialog.showModal==='function'){
   dialog.className='lightbox';dialog.setAttribute('aria-label','Fotografía ampliada');dialog.innerHTML='<div class="controls"><button type="button" data-prev aria-label="Fotografía anterior">←</button><button type="button" data-next aria-label="Fotografía siguiente">→</button><button type="button" data-close>Cerrar ×</button></div><img alt=""><p aria-live="polite"></p>';document.body.append(dialog);
   let list=[],index=0,trigger=null;const im=dialog.querySelector('img'),caption=dialog.querySelector('p'),prev=dialog.querySelector('[data-prev]'),next=dialog.querySelector('[data-next]');
   const show=()=>{const f=list[index];im.src=f.querySelector('img').src;im.alt=f.querySelector('img').alt;caption.textContent=`${index+1} / ${list.length} · ${f.querySelector('figcaption').textContent}`;prev.disabled=index===0;next.disabled=index===list.length-1;};
   const move=n=>{if(index+n>=0&&index+n<list.length){index+=n;show();}};
   gallery.addEventListener('click',e=>{const a=e.target.closest('.gallery-open');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();list=figures.filter(f=>!f.hidden);index=list.indexOf(a.closest('figure'));trigger=a;show();dialog.showModal();dialog.querySelector('[data-close]').focus();});
   prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});dialog.addEventListener('close',()=>trigger?.focus());
   let start=null;im.addEventListener('touchstart',e=>{if(e.touches.length===1)start=[e.touches[0].clientX,e.touches[0].clientY];else start=null;},{passive:true});im.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1);start=null;},{passive:true});im.addEventListener('touchcancel',()=>{start=null;});
  }
 }
 const norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const filterText=(id,selector,singular,plural)=>{
  const input=document.getElementById(id);if(!input)return;
  const box=input.closest('.filter-search'),items=Array.from(document.querySelectorAll(selector)),status=box.querySelector('.filter-count'),clear=box.querySelector('[data-clear]');
  const update=()=>{const terms=norm(input.value).split(/\s+/).filter(Boolean);let n=0;items.forEach(el=>{const txt=norm(el.textContent);el.hidden=!terms.every(t=>txt.includes(t));if(!el.hidden)n++;});clear.hidden=!input.value;status.textContent=n?`${n} ${n===1?singular:plural}`:'No encontramos coincidencias. Prueba con otra palabra.';};
  box.hidden=false;input.addEventListener('input',update);clear.addEventListener('click',()=>{input.value='';update();input.focus();});update();
 };
 filterText('service-search','.service-grid .service-card','servicio','servicios');
 filterText('faq-search','#faq details','pregunta','preguntas');
 const progress=document.querySelector('.reading-progress span'),topLink=document.querySelector('.float-top');let ticking=false;
 const paint=()=>{const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;if(topLink)topLink.hidden=scrollY<innerHeight*1.5;ticking=false;};
 const requestPaint=()=>{if(!ticking){ticking=true;requestAnimationFrame(paint);}};
 window.addEventListener('scroll',requestPaint,{passive:true});window.addEventListener('resize',requestPaint,{passive:true});requestPaint();
 if('IntersectionObserver' in window&&!motion.matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.13});document.querySelectorAll('.service-card,.gallery figure,.coverage>div,.location-action').forEach(el=>{el.classList.add('reveal-card');observer.observe(el);});}
})();

const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});const slides=[...document.querySelectorAll('.slide')],dots=[...document.querySelectorAll('[data-slide]')];let current=0,timer;function show(i){current=i;slides.forEach((s,j)=>s.classList.toggle('active',j===i));dots.forEach((d,j)=>{d.classList.toggle('active',j===i);d.setAttribute('aria-pressed',j===i)})}function start(){timer=setInterval(()=>show((current+1)%slides.length),6500)}if(slides.length){show(0);dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));const pause=document.querySelector('.pause');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start();else pause.textContent='Play';pause.addEventListener('click',()=>{if(timer){clearInterval(timer);timer=null;pause.textContent='Play'}else{start();pause.textContent='Pause'}})}document.querySelector('#enquiry')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const msg=`Hello, I would like to enquire about an appointment.\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nPreferred date: ${f.get('date')||'Flexible'}\nService: ${f.get('service')}`;location.href='https://wa.me/971569148789?text='+encodeURIComponent(msg)});
// Local, accessible gallery: all image links remain usable without JavaScript.
(() => {
 const modal = document.getElementById('portfolio-modal');
 if (!modal || typeof modal.showModal !== 'function') return;
 const photo = modal.querySelector('#portfolio-modal-img');
 const heading = modal.querySelector('#portfolio-modal-title');
 const counter = modal.querySelector('.portfolio-counter');
 const prev = modal.querySelector('.portfolio-prev');
 const next = modal.querySelector('.portfolio-next');
 let items = [], index = 0, trigger = null;
 function show(i) {
  index = Math.min(Math.max(i, 0), items.length - 1);
  const item = items[index];
  photo.src = item.href;
  photo.alt = item.dataset.title;
  heading.textContent = item.dataset.title;
  counter.textContent = (index + 1) + ' / ' + items.length;
  prev.disabled = index === 0;
  next.disabled = index === items.length - 1;
 }
 document.querySelectorAll('[data-gallery-item]').forEach(link => {
  link.addEventListener('click', event => {
   if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
   event.preventDefault();
   trigger = link;
   items = Array.from(link.closest('[data-gallery]').querySelectorAll('[data-gallery-item]'));
   show(items.indexOf(link));
   modal.showModal();
  });
 });
 prev.addEventListener('click', () => show(index - 1));
 next.addEventListener('click', () => show(index + 1));
 modal.querySelector('.portfolio-close').addEventListener('click', () => modal.close());
 modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
 modal.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
 });
 modal.addEventListener('close', () => { photo.removeAttribute('src'); trigger?.focus(); trigger = null; });
})();


// Preselect the clinical service when arriving from a service enquiry link.
(() => {
 const select = document.querySelector('#enquiry select[name="service"]');
 if (!select) return;
 const service = new URLSearchParams(location.search).get('service');
 if (service && Array.from(select.options).some(option => option.value === service)) select.value = service;
})();

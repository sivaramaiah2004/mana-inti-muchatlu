import {foodServices,weddingService,chefService} from './config/celebrations';
const header=document.querySelector('header')!;
const hero=document.querySelector<HTMLElement>('.hero')!;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(pointer: fine)');
let scheduled=false;
function onScroll(){if(scheduled)return; scheduled=true; requestAnimationFrame(()=>{header.classList.toggle('scrolled',scrollY>10);hero.style.setProperty('--parallax',`${!motion.matches && fine.matches?Math.min(scrollY*.04,10):0}px`);scheduled=false;});}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=document.querySelector<HTMLButtonElement>('.menu')!;
const nav=document.querySelector('#navigation')!;
function toggle(open:boolean){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus();}});
if('IntersectionObserver' in window&&!motion.matches){const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('seen');observer.unobserve(item.target);}}),{threshold:.12});document.querySelectorAll('.section-heading,.service-card,.benefits article,.about-photo').forEach(x=>observer.observe(x));}
const dialog=document.querySelector<HTMLDialogElement>('#lightbox')!;
const img=dialog.querySelector('img')!;
document.querySelectorAll<HTMLButtonElement>('.gallery-item').forEach(item=>item.addEventListener('click',()=>{img.src=item.dataset.image!;img.alt=item.dataset.label!;dialog.querySelector('p')!.textContent=img.alt;dialog.showModal();}));
dialog.querySelector('button')!.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
const form=document.querySelector<HTMLFormElement>('#enquiry')!;
const date=form.querySelector<HTMLInputElement>('[name=date]')!;
date.min=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const phone=form.querySelector<HTMLInputElement>('[name=phone]')!;
phone.addEventListener('input',()=>phone.setCustomValidity(/^\+?[1-9]\d{9,14}$/.test(phone.value.replace(/[\s()-]/g,''))||!phone.value?'':'Enter a valid mobile number, including country code if needed.'));
const select=form.querySelector<HTMLSelectElement>('select[name=service]')!;
const notes=form.querySelector<HTMLTextAreaElement>('textarea')!;
function syncFields(){
 const chef=select.value===chefService;
 const food=foodServices.includes(select.value);
 const wedding=select.value===weddingService;
 for(const [id,visible] of [['food-fields',food],['wedding-fields',wedding]] as const){
  const group=document.getElementById(id)!;group.hidden=!visible;
  group.querySelectorAll<HTMLInputElement|HTMLSelectElement>('input,select').forEach(field=>field.disabled=!visible);
 }
 const guests=form.querySelector<HTMLInputElement>('[name=guests]')!;guests.required=food;
 document.getElementById('guest-label')!.textContent=chef?'Approximate Number of Guests':'Number of Guests';
 document.getElementById('date-label')!.textContent=chef?'Required Cooking Date':'Event Date';
 document.getElementById('venue-label')!.textContent=chef?'Cooking Venue':'Event Location';
}
select.addEventListener('change',syncFields);syncFields();
document.querySelectorAll<HTMLElement>('[data-service]').forEach(a=>a.addEventListener('click',()=>{select.value=a.dataset.service!;if(a.dataset.topic && a.dataset.topic!==select.value && !notes.value.trim())notes.value=`Interested in: ${a.dataset.topic}`;syncFields();}));
form.addEventListener('submit',async e=>{e.preventDefault();const button=form.querySelector('button')!;const status=document.querySelector('#form-status')!;button.disabled=true;status.textContent='Sending enquiry…';try{const response=await fetch(form.action,{method:'POST',body:new URLSearchParams(new FormData(form) as unknown as Record<string,string>),headers:{Accept:'application/json'}});const data=await response.json();status.textContent=data.message;if(response.ok){form.reset();syncFields();}}catch{status.textContent='The enquiry could not be sent. Please try again.';}finally{button.disabled=false;}});

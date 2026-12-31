
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});}
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>nav&&nav.classList.remove('open')));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Explore With Muntazir — '+d.get('topic'));const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nTopic: '+d.get('topic')+'\n\n'+d.get('message'));window.location.href='mailto:cswithmuntazir@gmail.com?subject='+subject+'&body='+body;});}

const lightbox=document.getElementById('photo-lightbox');
if(lightbox){
 const preview=lightbox.querySelector('img');
 const close=()=>{lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');preview.removeAttribute('src');document.body.classList.remove('lightbox-open')};
 document.querySelectorAll('.creator-gallery [data-full]').forEach(item=>item.addEventListener('click',()=>{preview.src=item.dataset.full;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('lightbox-open')}));
 lightbox.querySelector('.lightbox-close').addEventListener('click',close);
 lightbox.addEventListener('click',e=>{if(e.target===lightbox)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lightbox.classList.contains('open'))close()});
}

{
const page=document.body.dataset.page||'';
const TEL='+4792324242',TELT='923 24 242',MAIL='post@focustrafikkskole.no';
const BK='book.html';
const cur=page==='tjeneste'?(location.hash.slice(1)||'bil'):(page==='regler'?'blogg':page);
const L=(h,t,k)=>`<a href="${h}"${k===cur?' aria-current="page"':''}>${t}</a>`;
const LIC=L('tjeneste.html#bil','Bil','bil')+L('tjeneste.html#mc','MC <span class="status soon">Kommer snart</span>','mc')+L('tjeneste.html#tilhenger','Tilhenger','tilhenger')+L('tjeneste.html#bobil','Bobil <span class="status soon">Kommer snart</span>','bobil');
const REST=L('kurs.html','Kurs','kurs')+L('priser.html','Priser','priser')+L('blogg.html','Aktuelt','blogg')+L('om-oss.html','Om oss','om')+L('jobb.html','Jobb hos oss','jobb')+L('kontakt.html','Kontakt','kontakt');
const h=document.createElement('div');
h.innerHTML=`<header class="top"><div class="wrap">
<a class="logo" href="index.html" aria-label="Focus Trafikkskole"><img class="lt" src="img/logo-hvit.png" alt="Focus Trafikkskole" width="128" height="34"><img class="dk" src="img/logo.png" alt="" aria-hidden="true" width="128" height="34"></a>
<nav class="nav" aria-label="Hovedmeny"><div class="dd"><button type="button" aria-haspopup="true">Førerkort</button><div class="menu">${LIC}</div></div>${REST}</nav>
<a class="util" href="elevside.html">Elevside</a>
<div class="lang" role="group" aria-label="Språk"><button type="button" data-l="no" aria-pressed="true">NO</button><button type="button" data-l="en" aria-pressed="false">EN</button></div>
<a class="btn" href="${BK}">Book time</a>
<button class="burger" aria-label="Meny" aria-expanded="false"><span></span><span></span><span></span></button></div></header>
<div class="sheet" aria-hidden="true"><button class="x" aria-label="Lukk">×</button>${(LIC+REST).replace(/ aria-current="page"/g,'')}<a class="sm" href="elevside.html">Elevside</a><a class="sm" href="faq.html">Spørsmål og svar</a><a class="btn" href="${BK}">Book time</a></div>`;
document.body.prepend(...h.children);
const top=document.querySelector('.top'),sheet=document.querySelector('.sheet'),bg=document.querySelector('.burger');
const tog=o=>{sheet.classList.toggle('open',o);sheet.setAttribute('aria-hidden',String(!o));bg.setAttribute('aria-expanded',String(o));document.body.style.overflow=o?'hidden':''};
bg.addEventListener('click',()=>tog(true));sheet.querySelector('.x').addEventListener('click',()=>tog(false));
sheet.addEventListener('click',e=>{if(e.target.tagName==='A')tog(false)});
const f=document.createElement('div');
f.innerHTML=`<footer class="foot"><div class="wrap"><div class="g">
<div><img src="img/logo-hvit.png" alt="Focus Trafikkskole" width="150" height="40" style="height:40px;width:auto"><p style="margin-top:20px;max-width:28ch"><b style="color:#fff;letter-spacing:.04em">DRIVE YOUR FREEDOM</b><br>Trafikkskole i Stavanger siden 2017.</p><a href="https://www.facebook.com/focustrafikkskole/" style="margin-top:16px">Facebook</a></div>
<div><h4>Førerkort</h4><a href="tjeneste.html#bil">Bil</a><a href="tjeneste.html#mc">MC</a><a href="tjeneste.html#tilhenger">Tilhenger</a><a href="tjeneste.html#bobil">Bobil</a><a href="kurs.html">Kurs</a><a href="priser.html">Priser</a></div>
<div><h4>Focus</h4><a href="om-oss.html">Om oss</a><a href="regler.html">Nye regler</a><a href="blogg.html">Tips og råd</a><a href="jobb.html">Jobb hos oss</a><a href="faq.html">Spørsmål og svar</a><a href="elevside.html">Elevside</a></div>
<div><h4>Kontakt</h4><p>Madlaveien 12, 4010 Stavanger</p><p>Hverdager 08–16</p><a href="tel:${TEL}">Tlf ${TELT}</a><a href="mailto:${MAIL}">${MAIL}</a></div>
</div><div class="b"><span>© Focus Trafikkskole AS</span><span><a href="personvern.html" style="display:inline">Personvern</a> · <button type="button" class="ckopen">Informasjonskapsler</button> · Prototype. Bildene byttes ut med godkjente bilder fra Focus før lansering.</span></div></div></footer>
<div class="bar"><a class="btn ghost" href="tel:${TEL}">Ring</a><a class="btn" href="${BK}">Book time</a></div>
<div class="ck" role="dialog" aria-label="Informasjonskapsler" hidden><p>Vi bruker informasjonskapsler for å forbedre nettsiden. <a href="personvern.html">Les mer</a></p><div class="b2"><button class="btn" data-ck="all">Godta alle</button><button class="btn ghost" data-ck="min">Kun nødvendige</button></div></div>`;
document.body.append(...f.children);
const ck=document.querySelector('.ck');let seen=null;try{seen=localStorage.getItem('ft-ck')}catch(e){}
if(!seen)ck.hidden=false;
ck.addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;try{localStorage.setItem('ft-ck',b.dataset.ck)}catch(_){}ck.hidden=true});
document.querySelector('.ckopen').addEventListener('click',e=>{e.preventDefault();ck.hidden=false});
const bar=document.querySelector('.bar');
const onScroll=()=>{const y=scrollY;top.classList.toggle('solid',y>innerHeight*.5);bar.classList.toggle('on',y>innerHeight*.8)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const MSG={
enquiry:['Takk! Vi har fått forespørselen din.',[['Vi ringer deg på','{tel}','i arbeidstiden, hverdager 08–16.'],['Sammen finner vi riktig opplæring og første time.'],['Haster det? Ring kontoret på 923 24 242.']]],
interest:['Takk! Du står på interesselisten.',[['Vi gir deg beskjed når tilbudet åpner, før det blir kjent for andre.'],['Du forplikter deg ikke til noe ved å melde interesse.']]],
contact:['Takk for meldingen!',[['Vi svarer så snart vi kan i arbeidstiden, hverdager 08–16.'],['Haster det? Ring kontoret på 923 24 242.']]],
job:['Takk for søknaden!',[['Daglig leder går gjennom søknaden.'],['Vi tar kontakt med deg på telefon eller e-post.'],['Alle henvendelser behandles konfidensielt.']]]};
const esc2=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.addEventListener('submit',e=>{const fm=e.target.closest('form.form');if(!fm)return;e.preventDefault();
const m=MSG[fm.dataset.kind||'enquiry']||MSG.enquiry;const tel=(fm.querySelector('input[type=tel]')||{}).value||'';
const d=fm.querySelector('.done');if(d){d.innerHTML=`<h3>${m[0]}</h3><p class="small" style="margin-top:14px">Dette skjer nå:</p><ul class="next">${m[1].map(parts=>`<li>${parts.map(x=>x==='{tel}'?`<b>${esc2(tel)}</b>`:`<span>${x}</span>`).join(' ')}</li>`).join('')}</ul><p class="proto">Prototype: skjemaet er ikke koblet til et system ennå, så ingenting er sendt.</p>`}
fm.classList.add('sent');d&&d.scrollIntoView({block:'nearest',behavior:'smooth'})});
window.FT?.init();
{const RV='.sec h2,.sec .lead,.facts>div,.roster>*,.diff>div,.arts>a,.rows>div,.quotes blockquote,.tl>div,.road>div,.lad>div,.paths>div,.nums>div,.facts3>div,.steps li,.choose a,.links a,.faq details,.prof article,.crew>*,.roles a,.facts-j>div,.seats,.cmp>div,.ov a,.vm>div,.pbox,.side,.list li,.note2>div,.chk';
const RC='.why .ph,.ins .ph,.book .ph,.arts .im,.feat,.sh .pic,.comp .a,.comp .b';
const ok='IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(ok){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const tag=(sel,cls)=>document.querySelectorAll(sel).forEach(el=>{if(el.dataset.rv||el.closest('.hero,.top,.sheet,.foot,.ck,.done,.phead'))return;el.dataset.rv='1';
if(el.getBoundingClientRect().top<innerHeight*.9)return;const i=[...el.parentElement.children].indexOf(el);el.style.setProperty('--d',Math.min(i,6)*.08+'s');el.classList.add(cls);io.observe(el)});
const scan=()=>{tag(RV,'rv');tag(RC,'rvc')};let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(scan,60)}).observe(document.body,{childList:true,subtree:true});
requestAnimationFrame(scan)}}
document.querySelectorAll('[data-rotate]').forEach(box=>{const it=[...box.querySelectorAll('.qw')];const dots=box.querySelector('.qd');if(it.length<2)return;let k=0,timer;
const show=n=>{k=(n+it.length)%it.length;it.forEach((x,j)=>x.classList.toggle('on',j===k));dots&&[...dots.children].forEach((d,j)=>d.setAttribute('aria-current',String(j===k)))};
dots&&[...dots.children].forEach((d,j)=>d.addEventListener('click',()=>{show(j);clearInterval(timer)}));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){timer=setInterval(()=>show(k+1),6500);box.addEventListener('mouseenter',()=>clearInterval(timer))}show(0)});
}
/* Reviews carousel */
document.querySelectorAll('[data-rcar]').forEach(car=>{
const t=car.querySelector('.rtrack'),cards=[...t.children],bar=car.querySelector('.rprog i'),cnt=car.querySelector('.rcount b'),[pv,nx]=car.querySelectorAll('.rbtn');
const step=()=>cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(t).columnGap||0);
const upd=()=>{const max=t.scrollWidth-t.clientWidth,i=Math.round(t.scrollLeft/step());
const vis=Math.max(1,Math.round(t.clientWidth/step()));
pv.disabled=t.scrollLeft<4;nx.disabled=t.scrollLeft>max-4;
cnt.textContent=nx.disabled?cards.length:Math.min(cards.length,i+vis);
bar.style.width=(max>0?Math.min(1,(t.scrollLeft+t.clientWidth)/t.scrollWidth):1)*100+'%';
const L=t.getBoundingClientRect();cards.forEach(c=>{const r=c.getBoundingClientRect();c.classList.toggle('off',r.left<L.left-8||r.right>L.right+8)})};
let raf;t.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(upd)},{passive:true});
[pv,nx].forEach(b=>b.addEventListener('click',()=>t.scrollBy({left:+b.dataset.dir*step()})));
t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();t.scrollBy({left:(e.key==='ArrowRight'?1:-1)*step()})}});
const clamp=()=>cards.forEach(c=>{const p=c.querySelector('p'),m=c.querySelector('.more');if(c.classList.contains('open'))return;m.hidden=p.scrollHeight<=p.clientHeight+2});
cards.forEach(c=>{const m=c.querySelector('.more');m.addEventListener('click',()=>{const o=c.classList.toggle('open');m.textContent=o?'Vis mindre':'Les hele';m.setAttribute('aria-expanded',o)})});
const go=()=>{clamp();upd()};go();addEventListener('resize',go);document.fonts?.ready.then(go);
new MutationObserver(()=>requestAnimationFrame(go)).observe(t,{characterData:true,subtree:true});
});
/* Star ratings: rendered only from real data-stars values */
document.querySelectorAll('.rc[data-stars]').forEach(c=>{const n=Math.max(0,Math.min(5,+c.dataset.stars||0));if(!n)return;const s=document.createElement('div');s.className='stars';s.setAttribute('role','img');s.setAttribute('aria-label',n+' av 5 stjerner');
const st='<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"/></svg>';
s.innerHTML=Array.from({length:5},(_,i)=>i<n?st:st.replace('aria-hidden','class="e" aria-hidden')).join('');(c.querySelector('.rmeta')||c.querySelector('figure')).append(s)});
/* Staggered card entrance for cinematic sections */
document.querySelectorAll('.diffx').forEach(s=>{if(!('IntersectionObserver' in window)){s.classList.add('seen');return}const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){s.classList.add('seen');o.disconnect()}}),{threshold:.15});o.observe(s)});

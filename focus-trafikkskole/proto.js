{
const page=document.body.dataset.page||'';
const MARK='<svg class="mark" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="14.5" fill="none" stroke="var(--petrol)" stroke-width="5"/><path d="M17 2.5v8M17 23.5v8M2.5 17h8M23.5 17h8" stroke="var(--bg)" stroke-width="3"/><circle cx="17" cy="17" r="5" fill="var(--signal)"/></svg>';
const NAV=[['hjem.html','Hjem','hjem'],['tjeneste.html#klasse-b','Bil (B)','b'],['tjeneste.html#tilhenger','Tilhenger','tilhenger'],['tjeneste.html#mc','MC','mc'],['tjeneste.html#bobil','Bobil','bobil'],['hjem.html#priser','Priser','priser'],['hjem.html#nye-regler','Nye regler','regler'],['jobb.html','Jobb hos oss','jobb']];
const cur=page==='tjeneste'?(location.hash.slice(1)||'tilhenger').replace('klasse-b','b'):page;
const links=NAV.filter(n=>n[2]!=='hjem').map(n=>`<a href="${n[0]}"${n[2]===cur?' aria-current="page"':''}>${n[1]}</a>`).join('');
const top=document.createElement('div');
top.innerHTML=`<div class="proto-note">Prototype for Focus Trafikkskole. Bilder er midlertidige, kontaktinfo og enkelte priser er eksempler. <a href="index.html">Tilbake til forslaget</a></div>
<header class="top"><div class="wrap"><a class="logo" href="hjem.html">${MARK}<span>focus<small>Trafikkskole · Stavanger</small></span></a>
<nav class="nav" aria-label="Hovedmeny">${links}</nav>
<a class="tel" href="tel:+4751000000">51 00 00 00</a><a class="btn btn-go" href="#kontakt">Book time</a>
<button class="menu" aria-expanded="false" aria-label="Meny">☰</button></div>
<div class="drawer wrap" hidden>${links}<a href="#kontakt">Book time eller send forespørsel</a></div></header>`;
document.body.prepend(...top.children);
const m=document.querySelector('.menu'),d=document.querySelector('.drawer');
m.addEventListener('click',()=>{d.hidden=!d.hidden;m.setAttribute('aria-expanded',String(!d.hidden))});
d.addEventListener('click',e=>{if(e.target.tagName==='A'){d.hidden=true}});
const f=document.createElement('div');
f.innerHTML=`<footer class="foot"><div class="wrap"><div class="grid">
<div><a class="logo" href="hjem.html" style="color:#fff">${MARK}<span>focus<small style="color:#8fb2ba">Trafikkskole · Stavanger</small></span></a><p style="margin-top:16px;max-width:30ch">Trygg opplæring for bil, tilhenger, MC og bobil siden 2017.</p></div>
<div><h4>Førerkort</h4><a href="tjeneste.html#klasse-b">Bil, klasse B</a><a href="tjeneste.html#tilhenger">Tilhenger, BE og B96</a><a href="tjeneste.html#mc">MC, alle klasser</a><a href="tjeneste.html#bobil">Bobilkurs</a><a href="hjem.html#kurs">Trafikalt grunnkurs</a></div>
<div><h4>Focus</h4><a href="hjem.html#nye-regler">Nye førerkortregler</a><a href="hjem.html#team">Våre lærere</a><a href="jobb.html">Jobb hos oss</a><a href="hjem.html#faq">Spørsmål og svar</a><a href="#">Blogg og tips</a></div>
<div><h4>Besøk oss</h4><p>Madlaveien 12, 4009 Stavanger</p><p style="margin-top:8px">Hverdager 08–16<br>Kvelder og helg etter avtale</p><p style="margin-top:8px">Tlf 51 00 00 00<br>post@focustrafikkskole.no</p></div>
</div><div class="legal"><span>© 2026 Focus Trafikkskole AS</span><span>Personvern · Informasjonskapsler · English</span></div></div></footer>
<div class="bar"><a class="btn btn-ghost" href="tel:+4751000000">Ring oss</a><a class="btn btn-go" href="#kontakt">Book time</a></div>`;
document.body.append(...f.children);
document.querySelectorAll('form.form').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();fm.classList.add('sent');fm.querySelector('.done')?.scrollIntoView({block:'center',behavior:'smooth'})}));
}

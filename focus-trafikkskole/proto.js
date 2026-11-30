{
const page=document.body.dataset.page||'';
const LOGO='<img class="lg lg-d" src="img/logo.png" alt="Focus Trafikkskole" width="150" height="40"><img class="lg lg-l" src="img/logo-hvit.png" alt="Focus Trafikkskole" width="150" height="40">';
const NAV=[['tjeneste.html#klasse-b','Bil (B)','b'],['tjeneste.html#tilhenger','Tilhenger','tilhenger'],['tjeneste.html#mc','MC','mc'],['tjeneste.html#bobil','Bobil','bobil'],['index.html#priser','Priser','priser'],['index.html#nye-regler','Nye regler','regler'],['jobb.html','Jobb hos oss','jobb']];
const cur=page==='tjeneste'?(location.hash.slice(1)||'tilhenger').replace('klasse-b','b'):page;
const links=NAV.map(n=>`<a href="${n[0]}"${n[2]===cur?' aria-current="page"':''}>${n[1]}</a>`).join('');
const LANG='<div class="lang" role="group" aria-label="Språk"><button type="button" data-l="no" aria-pressed="true">NO</button><button type="button" data-l="en" aria-pressed="false">EN</button></div>';
const top=document.createElement('div');
top.innerHTML=`<header class="top"><div class="wrap"><a class="logo" href="index.html">${LOGO}</a>
<nav class="nav" aria-label="Hovedmeny">${links}</nav>${LANG}
<a class="tel" href="tel:+4751000000">51 00 00 00</a><a class="btn btn-go" href="#kontakt">Book time</a>
<button class="menu" aria-expanded="false" aria-label="Meny">☰</button></div>
<div class="drawer wrap" hidden>${links}<a href="#kontakt">Book time eller send forespørsel</a></div></header>`;
document.body.prepend(...top.children);
const m=document.querySelector('.menu'),d=document.querySelector('.drawer');
m.addEventListener('click',()=>{d.hidden=!d.hidden;m.setAttribute('aria-expanded',String(!d.hidden))});
d.addEventListener('click',e=>{if(e.target.tagName==='A'){d.hidden=true}});
const f=document.createElement('div');
f.innerHTML=`<footer class="foot"><div class="wrap"><div class="grid">
<div><a href="index.html"><img src="img/logo-hvit.png" alt="Focus Trafikkskole" width="170" height="46" style="height:46px;width:auto"></a><p style="margin-top:16px;max-width:30ch">Trygg opplæring for bil, tilhenger, MC og bobil siden 2017.</p></div>
<div><h4>Førerkort</h4><a href="tjeneste.html#klasse-b">Bil, klasse B</a><a href="tjeneste.html#tilhenger">Tilhenger, BE og B96</a><a href="tjeneste.html#mc">MC, alle klasser</a><a href="tjeneste.html#bobil">Bobilkurs</a><a href="index.html#kurs">Trafikalt grunnkurs</a></div>
<div><h4>Focus</h4><a href="index.html#nye-regler">Nye førerkortregler</a><a href="index.html#team">Våre lærere</a><a href="jobb.html">Jobb hos oss</a><a href="index.html#faq">Spørsmål og svar</a><a href="#">Blogg og tips</a></div>
<div><h4>Besøk oss</h4><p>Madlaveien 12, 4009 Stavanger</p><p style="margin-top:8px">Hverdager 08–16<br>Kvelder og helg etter avtale</p><p style="margin-top:8px">Tlf 51 00 00 00<br>post@focustrafikkskole.no</p></div>
</div><div class="legal"><span>© 2026 Focus Trafikkskole AS</span><span>Personvern · Informasjonskapsler</span></div></div></footer>
<div class="bar"><a class="btn btn-ghost" href="tel:+4751000000">Ring oss</a><a class="btn btn-go" href="#kontakt">Book time</a></div>`;
document.body.append(...f.children);
document.querySelectorAll('form.form').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();fm.classList.add('sent');fm.querySelector('.done')?.scrollIntoView({block:'center',behavior:'smooth'})}));
window.FT?.init();
}

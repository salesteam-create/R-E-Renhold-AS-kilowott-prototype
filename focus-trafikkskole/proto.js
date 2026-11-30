{
const page=document.body.dataset.page||'';
const TEL='+4792324242',TELT='923 24 242';
const BK=page==='jobb'?'index.html#book':'#book';
const NAV=[['tjeneste.html#bil','Bil','bil'],['tjeneste.html#mc','MC','mc'],['tjeneste.html#tilhenger','Tilhenger','tilhenger'],['tjeneste.html#bobil','Bobil','bobil'],['regler.html','Nye regler','regler'],['jobb.html','Jobb hos oss','jobb']];
const cur=page==='tjeneste'?(location.hash.slice(1)||'bil'):page;
const links=NAV.map(n=>`<a href="${n[0]}"${n[2]===cur?' aria-current="page"':''}>${n[1]}</a>`).join('');
const h=document.createElement('div');
h.innerHTML=`<header class="top"><div class="wrap">
<a class="logo" href="index.html" aria-label="Focus Trafikkskole"><img class="lt" src="img/logo-hvit.png" alt="Focus Trafikkskole" width="128" height="34"><img class="dk" src="img/logo.png" alt="" width="128" height="34"></a>
<nav class="nav" aria-label="Hovedmeny">${links}</nav>
<div class="lang" role="group" aria-label="Språk"><button type="button" data-l="no" aria-pressed="true">NO</button><button type="button" data-l="en" aria-pressed="false">EN</button></div>
<a class="btn" href="${BK}">Book time</a>
<button class="burger" aria-label="Meny" aria-expanded="false"><span></span><span></span><span></span></button></div></header>
<div class="sheet" aria-hidden="true"><button class="x" aria-label="Lukk">×</button>${links.replace(/ aria-current="page"/g,'')}<a class="btn" href="${BK}">Book time</a></div>`;
document.body.prepend(...h.children);
const top=document.querySelector('.top'),sheet=document.querySelector('.sheet'),bg=document.querySelector('.burger');
const tog=o=>{sheet.classList.toggle('open',o);sheet.setAttribute('aria-hidden',String(!o));bg.setAttribute('aria-expanded',String(o));document.body.style.overflow=o?'hidden':''};
bg.addEventListener('click',()=>tog(true));sheet.querySelector('.x').addEventListener('click',()=>tog(false));
sheet.addEventListener('click',e=>{if(e.target.tagName==='A')tog(false)});
const f=document.createElement('div');
f.innerHTML=`<footer class="foot"><div class="wrap"><div class="g">
<div><img src="img/logo-hvit.png" alt="Focus Trafikkskole" width="150" height="40" style="height:40px;width:auto"><p style="margin-top:20px;max-width:28ch">Sjåfører for livet. Trafikkskole i Stavanger siden 2017.</p></div>
<div><h4>Førerkort</h4><a href="tjeneste.html#bil">Bil</a><a href="tjeneste.html#mc">MC</a><a href="tjeneste.html#tilhenger">Tilhenger</a><a href="tjeneste.html#bobil">Bobil</a></div>
<div><h4>Focus</h4><a href="regler.html">Nye regler</a><a href="jobb.html">Jobb hos oss</a><a href="index.html#lærere">Lærerne</a></div>
<div><h4>Kontakt</h4><p>Madlaveien 12, Stavanger</p><p>Hverdager 08–16</p><a href="tel:${TEL}">Kontor ${TELT}</a></div>
</div><div class="b"><span>© Focus Trafikkskole AS</span><span>Prototype. Bildene er midlertidige.</span></div></div></footer>
<div class="bar"><a class="btn ghost" href="tel:${TEL}">Ring</a><a class="btn" href="${BK}">Book time</a></div>`;
document.body.append(...f.children);
const bar=document.querySelector('.bar');
const onScroll=()=>{const y=scrollY;top.classList.toggle('solid',y>innerHeight*.6);bar.classList.toggle('on',y>innerHeight*.8)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.addEventListener('submit',e=>{const fm=e.target.closest('form.form');if(!fm)return;e.preventDefault();fm.classList.add('sent')});
window.FT?.init();
}

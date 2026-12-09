
const $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
const num=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2});
function one(){ const w=+$('w').value||0,h=+$('h').value||0,p=+$('p').value||0; const kwh=w/1000*h;
 $('r-kwh').textContent=num(kwh)+' kWh'; $('r-dia').textContent=fmt(kwh*p); $('r-mes').textContent=fmt(kwh*p*30.42); $('r-ano').textContent=fmt(kwh*p*365); }
function casa(){ const p=+$('p').value||0; let t=0;
 document.querySelectorAll('#casa tbody tr').forEach(tr=>{ const w=+tr.querySelector('.w').value||0,h=+tr.querySelector('.h').value||0; const m=w/1000*h*p*30.42;
  tr.querySelector('.c-mes').textContent=fmt(m); if(tr.querySelector('.on').checked) t+=m; });
 $('r-casa').textContent=fmt(t)+' /mes'; $('r-casa-ano').textContent='≈ '+fmt(t*12)+' al año (solo energía, sin término de potencia ni impuestos)'; }
document.addEventListener('input',()=>{document.querySelectorAll('#presets button').forEach(b=>{ b.onclick=()=>{ $('w').value=b.dataset.w; $('h').value=b.dataset.h; document.querySelectorAll('#presets button').forEach(x=>x.classList.toggle('on',x===b)); one(); window.siteTrack&&siteTrack('preset'); }; });
async function shareCalc(btn){ const t=`¿Cuánto gasta? ${$('w').value} W × ${$('h').value} h/día a ${$('p').value} €/kWh = ${$('r-mes').textContent} al mes (${$('r-ano').textContent} al año). Calcúlalo tú:`;
  try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); btn.textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); }
$('share1').onclick=()=>shareCalc($('share1'));
one();casa();});
let tracked=false; document.addEventListener('change',()=>{if(!tracked&&window.siteTrack){siteTrack('calc-used');tracked=true;}});
document.querySelectorAll('#presets button').forEach(b=>{ b.onclick=()=>{ $('w').value=b.dataset.w; $('h').value=b.dataset.h; document.querySelectorAll('#presets button').forEach(x=>x.classList.toggle('on',x===b)); one(); window.siteTrack&&siteTrack('preset'); }; });
async function shareCalc(btn){ const t=`¿Cuánto gasta? ${$('w').value} W × ${$('h').value} h/día a ${$('p').value} €/kWh = ${$('r-mes').textContent} al mes (${$('r-ano').textContent} al año). Calcúlalo tú:`;
  try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); btn.textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); }
$('share1').onclick=()=>shareCalc($('share1'));
one();casa();

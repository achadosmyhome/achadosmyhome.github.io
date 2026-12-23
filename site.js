const q=document.getElementById('q'),b=[...document.querySelectorAll('.ch button')],p=[...document.querySelectorAll('.pd')];let c='';
const s=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function f(){const w=s(q.value).split(/\s+/).filter(Boolean);let n=0;p.forEach(e=>{const ok=(!c||e.dataset.c===c)&&w.every(x=>s(e.dataset.n).includes(x));e.hidden=!ok;n+=ok});document.getElementById('vz').hidden=n>0}
q.oninput=f;b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.classList.toggle('on',y===x));c=x.dataset.c;f()});

document.querySelectorAll('.ct').forEach(a=>a.addEventListener('click',()=>b.find(x=>x.dataset.c===a.dataset.c).click()));
const cm=document.getElementById('cmp'),rg=cm.querySelector('input'),$=i=>document.getElementById(i);let mexeu=false;
const vai=v=>{cm.style.setProperty('--x',v+'%');rg.value=v};
rg.oninput=()=>{mexeu=true;vai(rg.value)};
function balanca(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;mexeu=false;const t0=performance.now();(function q(t){if(mexeu)return;const u=(t-t0)/2600;if(u>=1)return vai(50);vai(50+36*Math.sin(u*Math.PI*2)*(1-u*.35));requestAnimationFrame(q)})(t0)}
document.querySelectorAll('.ab button').forEach(x=>x.onclick=()=>{const c=CENAS[x.dataset.i];document.querySelectorAll('.ab button').forEach(y=>y.classList.toggle('on',y===x));$('ia').src='img/'+c.s+'-a.jpg';$('ib').src='img/'+c.s+'-b.jpg';$('hn').textContent=c.n;$('hv').textContent=c.p;$('hb').href=c.l;balanca()});
setTimeout(balanca,900);

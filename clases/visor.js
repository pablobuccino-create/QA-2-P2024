/* Visor de clases teóricas · Química Analítica II
   Cada clase está en clases/<clave>.js (diapositivas convertidas del PowerPoint, textos sin cambios)
   y sus preguntas de autoevaluación en clases/<clave>-auto.js. */
(function(){
const V='20261222a';
const CL=(window.TEORICOS_QA2||[]).concat(window.PRACTICOS_QA2||[]);
const byK=Object.fromEntries(CL.map(c=>[c.k,c]));
const $=id=>document.getElementById(id);
const dk=$('dk'),sl=$('dksl'),ix=$('dki'),dks=$('dks');
let C=null,S=[],n=0,K=null;

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const loadJS=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=f+'?v='+V;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const load=async k=>{window.CLASES=window.CLASES||{};window.AUTO=window.AUTO||{};
  if(!window.CLASES[k])await loadJS('clases/'+k+'.js');
  if(!window.AUTO[k])try{await loadJS('clases/'+k+'-auto.js')}catch(e){}};

const tex=el=>{const go=()=>window.MathJax&&MathJax.typesetPromise&&MathJax.typesetPromise([el]).then(()=>fit()).catch(()=>{});if(window.MathJax&&MathJax.typesetPromise)go();else{let k=0;const t=setInterval(()=>{if(window.MathJax&&MathJax.typesetPromise){clearInterval(t);go()}else if(++k>60)clearInterval(t)},250)}};
/* ajusta el contenido al cuerpo de la diapositiva: agranda hasta 1,5× o achica hasta 0,45× */
const fit=()=>{if(dk.hidden||!S.length)return;const s=S[n],sb=sl.querySelector('.sb'),bi=sl.querySelector('.sbi');if(!sb||!bi||s.cover)return;
  bi.style.zoom='';bi.style.marginTop='';const cs=getComputedStyle(sb),avail=sb.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),W=sb.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  const clip=()=>[...bi.querySelectorAll('.call,.tb,p,li,td,th,.sn,.txt,.media')].some(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth>0);
  const ok=z=>{bi.style.zoom=z;return bi.getBoundingClientRect().height<=avail-4&&bi.getBoundingClientRect().width<=W+2&&!clip()};
  let lo=.45,hi=s.quiz?1.15:1.5;if(ok(hi))lo=hi;else{for(let k=0;k<9;k++){const m=(lo+hi)/2;if(ok(m))lo=m;else hi=m}}
  bi.style.zoom=lo;bi.style.marginTop=Math.max(0,(avail-bi.getBoundingClientRect().height)*.3)+'px'};
window.addEventListener('resize',fit);

const coverHTML=(s,i)=>{const subs=(s.subs||[]);
  return `<div class="sl cv"><div class="cvt"><p class="ins">${subs[0]||''}</p><h1>${s.t}</h1></div><div class="cvl"></div><div class="cvb">${s.ftr?`<p class="by">${s.ftr}</p>`:''}${subs.slice(1).map(x=>`<p class="sub">${x}</p>`).join('')}</div><span class="num">${i+1} / ${S.length}</span></div>`};
/* las opciones se muestran en un orden fijo pero distinto en cada pregunta */
const quizHTML=(q,j,tot)=>{const L=q.o.length,r=(j*3+1+(K||'').length)%L,ord=q.o.map((_,i)=>(i+r)%L);
  return `<p class="qn">Pregunta ${j+1} de ${tot}</p><p class="q">${q.q}</p><div class="opts">${ord.map((i,p)=>`<button type="button" class="opt" data-ok="${i==q.ok?1:0}"><b>${'ABCDE'[p]}</b><span>${q.o[i]}</span></button>`).join('')}</div><div class="xp"><span class="rs2"></span>${q.xp}</div>`};

const render=()=>{const s=S[n];ix.hidden=true;
  sl.className='slw';
  sl.innerHTML=s.cover?coverHTML(s,n):`<div class="sl${s.sec?' sec':''}"><div class="hd"><h2 class="st">${s.t||''}</h2></div><div class="stripe"></div><div class="sb"><div class="sbi">${s.quiz?quizHTML(s.quiz,s.qi,s.qt):(s.h||'')}</div></div><div class="sf"><span>Química Analítica II · <b>${esc(byK[K].l)}</b></span><span>${n+1} / ${S.length}</span></div></div>`;
  $('dk-n').textContent=(n+1)+' / '+S.length;$('dk-pg').style.width=((n+1)/S.length*100)+'%';
  sl.querySelectorAll('.opts').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const ex=g.parentNode.querySelector('.xp'),good=b.dataset.ok=='1';g.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(o.dataset.ok=='1')o.classList.add('good');else if(o===b)o.classList.add('bad');else o.classList.add('dim')});ex.querySelector('.rs2').textContent=good?'¡Correcto!':'No es esa.';ex.classList.add('on');fit()}));
  tex(sl);fit();sl.querySelectorAll('img').forEach(i=>{if(!i.complete)i.addEventListener('load',fit)});
  try{history.replaceState(null,'','#clase-'+K+'-'+(n+1))}catch(e){}};
const go=i=>{n=Math.max(0,Math.min(S.length-1,i));render()};
const buildIx=()=>{ix.innerHTML='<h3>'+esc(C.titulo)+'</h3><ol>'+S.map((s,i)=>'<li><button type="button" data-i="'+i+'" class="'+(i==n?'cur':'')+'"><b>'+(i+1)+'</b><span>'+(s.cover?'Portada':s.t)+'</span></button></li>').join('')+'</ol>';ix.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.i)))};
const open=async(k,i)=>{if(!byK[k])return;try{await load(k)}catch(e){return}
  K=k;C=window.CLASES[k];const Q=(window.AUTO[k]||[]);
  S=C.slides.concat(Q.map((q,j)=>({t:'AUTOEVALUACIÓN',quiz:q,qi:j,qt:Q.length})));
  if(dk.hidden){document.body.classList.add('dko');dk.hidden=false}go(i||0);$('dk-x').focus()};
const close=()=>{if(dk.hidden)return;dk.hidden=true;document.body.classList.remove('dko');try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}if(location.hash.startsWith('#clase-'))location.hash='menu-teorico'};
$('dk-x').addEventListener('click',close);$('dk-p').addEventListener('click',()=>go(n-1));$('dk-nx').addEventListener('click',()=>go(n+1));
$('dk-i').addEventListener('click',()=>{if(ix.hidden){buildIx();ix.hidden=false}else ix.hidden=true});
const fs=()=>{try{document.fullscreenElement?document.exitFullscreen():dk.requestFullscreen&&dk.requestFullscreen().catch(()=>{})}catch(e){}};
$('dk-f').addEventListener('click',fs);
document.addEventListener('keydown',e=>{if(dk.hidden)return;const k=e.key;
  if(k=='ArrowRight'||k=='PageDown'||k==' '){e.preventDefault();go(n+1)}else if(k=='ArrowLeft'||k=='PageUp'){e.preventDefault();go(n-1)}else if(k=='Home')go(0);else if(k=='End')go(S.length-1);else if(k=='f'||k=='F')fs();else if(k=='Escape'&&!document.fullscreenElement){if(!ix.hidden)ix.hidden=true;else close()}});
let x0=null;dks.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});dks.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(n+(d<0?1:-1));x0=null});
document.addEventListener('click',e=>{const b=e.target.closest('[data-clase]');if(b){e.preventDefault();location.hash='clase-'+b.dataset.clase+'-1'}});
window.__dkRoute=()=>{const m=/^clase-([a-z0-9_]+)-(\d+)$/.exec(location.hash.slice(1));if(m&&byK[m[1]]){if(K!==m[1]||dk.hidden)open(m[1],+m[2]-1);else if(+m[2]-1!==n)go(+m[2]-1);return true}if(!dk.hidden){dk.hidden=true;document.body.classList.remove('dko')}return false};
})();

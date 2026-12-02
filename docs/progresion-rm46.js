(()=>{'use strict';
 const b=document.body,key='rm43:'+b.dataset.course;
 const id=n=>'U'+String(n).padStart(2,'0');
 const read=()=>{try{let d=JSON.parse(localStorage.getItem(key)||'{}');return d&&typeof d==='object'&&!Array.isArray(d)?d:{};}catch{return {};}};
 const pass=(d,n)=>Number.isInteger(d[id(n)])&&d[id(n)]>=4&&d[id(n)]<=5;
 const can=(d,n)=>Array.from({length:n-1},(_,i)=>i+1).every(i=>pass(d,i));
 function sync(){const d=read();
  document.querySelectorAll('[data-rm46-target]').forEach(a=>{const n=Number(a.dataset.rm46Target),ok=can(d,n);if(ok){a.href='unidad-'+n+'.html';a.removeAttribute('aria-disabled');a.textContent=a.dataset.rm46Label||'Abrir unidad';}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.textContent='Bloqueada · supera las unidades anteriores';}});
  const guard=document.querySelector('[data-rm46-guard]'),main=document.querySelector('[data-rm46-content]');
  if(guard&&main){const n=Number(b.dataset.unit.slice(1)),ok=can(d,n);guard.hidden=ok;main.hidden=!ok;if(!ok){const first=Array.from({length:n-1},(_,i)=>i+1).find(i=>!pass(d,i));guard.querySelector('a[data-rm46-resume]').href='unidad-'+first+'.html';}}
 }
 sync();window.addEventListener('pageshow',sync);window.addEventListener('storage',sync);
 document.addEventListener('submit',()=>queueMicrotask(sync));
})();

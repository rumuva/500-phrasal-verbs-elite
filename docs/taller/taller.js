'use strict';
const byId = id => document.getElementById(id);
const key = 'rm-phrasal-taller-v1';
let progress = {};
try {progress = JSON.parse(localStorage.getItem(key)) || {};} catch {}
if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};
let cards = [], position = 0;
const option = (value, label) => new Option(label, value);
byId('tense').replaceChildren(option('', 'Todos'), ...bank[0].examples.map(t => option(t.tense,t.tense)));
function rebuild(resetVerbs) {
  const query = byId('search').value.toLocaleLowerCase().trim();
  const matches = bank.filter(e => (!byId('day').value || e.day == byId('day').value) && (e.verb+' '+e.meaning).toLocaleLowerCase().includes(query));
  if (resetVerbs) {
    const current = byId('verb').value;
    byId('verb').replaceChildren(option('', 'Todos'), ...matches.map(e => option(e.verb,e.verb)));
    if (matches.some(e=>e.verb===current)) byId('verb').value=current;
  }
  cards=[];
  for(const entry of matches) {
    if(byId('verb').value && byId('verb').value!==entry.verb) continue;
    for(const t of entry.examples) {
      if(byId('tense').value && byId('tense').value!==t.tense) continue;
      for(const form of ['affirmative','negative','question']) {
        const id=[entry.id,t.tense,form].join('|');
        if(byId('form').value && byId('form').value!==form) continue;
        if(byId('hard').checked && progress[id]!=='repasar') continue;
        cards.push({id,entry,tense:t.tense,...t[form]});
      }
    }
  }
  position=0; show();
}
function show() {
  const card=cards[position];
  if('speechSynthesis' in window) speechSynthesis.cancel();
  byId('model').hidden=true;
  for(const id of ['ok','miss']) byId(id).hidden=true;
  byId('reveal').disabled=!card; byId('next').disabled=cards.length<2;
  byId('heading').textContent=card ? card.entry.verb+' · '+card.tense : 'Sin tarjetas con estos filtros';
  byId('count').textContent=card ? 'Tarjeta '+(position+1)+' de '+cards.length : '0 tarjetas';
  byId('cue').textContent=card?.es || 'Cambia los filtros o desmarca «Solo frases difíciles».';
  byId('english').textContent=card?.en || ''; byId('status').textContent='';
}
byId('reveal').onclick=()=>{byId('model').hidden=false;byId('miss').hidden=false;byId('ok').hidden=false;byId('reveal').disabled=true;};
function mark(value) {
  progress[cards[position].id]=value;
  let saved=true;try{localStorage.setItem(key,JSON.stringify(progress));}catch{saved=false;}
  if(byId('hard').checked && value==='recuperada') rebuild(false);
  byId('status').textContent=(value==='repasar'?'Marcada para repaso.':'Marcada como recuperada.')+(saved?'':' Registro disponible solo durante esta visita.');
}
byId('ok').onclick=()=>mark('recuperada');byId('miss').onclick=()=>mark('repasar');
byId('next').onclick=()=>{position=(position+1)%cards.length;show();};
byId('listen').onclick=()=>{
  if(!('speechSynthesis' in window)){byId('status').textContent='Este navegador no dispone de síntesis de voz.';return;}
  const speech=new SpeechSynthesisUtterance(cards[position].en);speech.lang='en-GB';speech.rate=.9;
  speech.onerror=()=>{byId('status').textContent='No se pudo reproducir el modelo en este dispositivo.';};
  speechSynthesis.cancel();speechSynthesis.speak(speech);
};
byId('theme').onclick=()=>document.documentElement.classList.toggle('dark');
for(const id of ['day','verb','tense','form','hard']) byId(id).onchange=()=>rebuild(id==='day');
byId('search').oninput=()=>rebuild(true);
rebuild(true);

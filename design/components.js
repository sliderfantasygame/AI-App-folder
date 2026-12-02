import {statusMarkup, tabIcons} from './icons.js';

const asset = '../assets/';
const motoLabels=Object.freeze({'moto-red':'rossa','moto-blue':'blu','moto-green':'verde','moto-orange':'arancione','moto-yellow':'gialla'});
const isMoto=value=>Object.hasOwn(motoLabels,value);
const homeMotoArt=Object.freeze({'moto-red':'rider-red.png','moto-blue':'rider-blue.png','moto-green':'rider-green.png','moto-orange':'rider-orange.png','moto-yellow':'rider-yellow.png'});
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const chevron = `<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>`;
const icons = {
 calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h3m4 0h3m-10 4h3"/></svg>',
 completed: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4 3 3 6-5"/></svg>',
 waiting: svg('M6 3h12M6 21h12M7 3v4l5 5-5 5v4M17 3v4l-5 5 5 5v4'),
 empty: svg('M5 4h14v16H5zM8 8h8M8 12h8M8 16h4'),
 error: svg('M12 3 2 21h20zM12 9v5M12 17v1')
};

export function ActionButton({label, action, disabled=false, description='', kind=''}) {
 return `<button class="cta ${kind}" type="button" data-action="${escape(action)}" ${disabled?'disabled':''}><span class="action-copy">${escape(label)}${description?`<small>${escape(description)}</small>`:''}</span>${chevron}</button>`;
}

export function BrandHeader() {
 return `<header class="brand"><div class="status" aria-hidden="true">${statusMarkup}</div><div class="wordmark"><img src="${asset}brand/slider-logo-original.png" alt=""><strong>Slider</strong></div></header>`;
}

export function TeamHero(team) {
 const bike=isMoto(team.moto)?`<img class="race-bike" src="${asset}design-proposals/home-directions-v2/${homeMotoArt[team.moto]}" alt="Pilota e moto squadra ${motoLabels[team.moto]}">`:`<svg class="race-bike" viewBox="0 0 260 154" role="img" aria-label="Moto squadra non disponibile"><rect x="34" y="24" width="192" height="106" rx="22" fill="#edf1f6"/><g fill="none" stroke="#7a8798" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="86" cy="99" r="20"/><circle cx="178" cy="99" r="20"/><path d="m86 99 24-37h28l18 37h22l-20-51h-17m-31 14 24 37H86m22-48h22"/></g></svg>`;
 return `<div class="hero"><img class="track" src="${asset}design-proposals/home-track-background-r2.png" alt=""><div class="checker"></div><div class="team-head"><div class="league">CAMPIONATO <button class="league-hit" type="button" data-action="league"><span class="chip">${escape(team.league)}</span></button></div><h2>${escape(team.name)}</h2></div>${bike}</div>`;
}

export function GrandPrixCard(circuit, state, previous=false) {
 const live = !previous && state.status === 'live';
 const blocked = previous ? !state.calculated : !live && !state.editable;
 const label = previous ? 'Ultimo GP' : live ? 'GP in corso' : 'Prossimo GP';
 const cta = previous ? 'Mostra risultati' : live ? 'Visualizza lineup' : 'Modifica lineup';
 const action = previous ? 'results' : live ? 'lineup-readonly' : 'lineup-edit';
 const description = blocked ? previous ? 'Risultati in elaborazione' : 'In attesa dei risultati precedenti' : '';
 const status = previous ? 'Gara completata' : live ? 'GP in corso' : state.timeLabel;
 return `<article class="gp" aria-label="${escape(label+' '+circuit.country)}"><div class="gp-identity"><img class="track-outline" src="${escape(circuit.outline)}" alt="Tracciato ${escape(circuit.circuitName)}"><img class="flag" src="${escape(circuit.flag)}" alt="${escape(circuit.country)}"><div class="gp-title"><small>${label}</small><h3>${escape(circuit.country)}</h3><p>${escape(circuit.circuitName)}</p></div>${chevron}</div><div class="state-line ${live?'live':''}">${live?'<span class="live-dot" aria-hidden="true"></span>':previous?icons.completed:icons.calendar}<span>${escape(status)}</span></div>${ActionButton({label:cta,action,disabled:blocked,description,kind:previous&&!blocked?'results':''})}</article>`;
}

const badgeLabels = {finished:'Gara conclusa',chrono:'Pole position',overtake:'Sorpassi',motorcycle:'Punti gara',injured:'Pilota infortunato',crash:'Caduta','red-helmet':'Pilota più veloce di categoria'};
export function RiderScoreRow(rider, position) {
 const points = rider.points.toLocaleString('it-IT',{minimumFractionDigits:1,maximumFractionDigits:1});
 return `<button type="button" class="score" data-action="rider:${escape(rider.id)}" aria-label="Posizione ${position}. ${escape(rider.name)}, ${points} punti. ${escape(rider.badges.map(b=>badgeLabels[b]||b).join(", "))}"><span class="rank">${position}</span><img class="helmet" src="${escape(rider.helmet)}" alt=""><span class="rider"><strong>${escape(rider.name)}</strong><span class="badges">${rider.badges.map(b=>`<img src="${asset}badges-drive-selected/${escape(b)}.png" alt="${escape(badgeLabels[b]||b)}">`).join('')}</span></span><span class="points">${points}</span></button>`;
}

export function StateMessage({type,title,message,retry=false}) {
 return `<div class="state-message" role="${type==='error'?'alert':'status'}">${icons[type]||icons.empty}<h3>${escape(title)}</h3><p>${escape(message)}</p>${retry?ActionButton({label:'Riprova',action:'retry'}):''}</div>`;
}

export function ResultSection(state, results) {
 const ready=state.resultsStatus==='ready';
 const heading=`<div class="scores-title"><h3>Punteggi ultimo GP</h3>${ready?chevron:''}</div>`;
 if(ready)return heading+[...results].sort((a,b)=>b.points-a.points).map((r,i)=>RiderScoreRow(r,i+1)).join('');
 if(state.resultsStatus==='loading')return `<div aria-busy="true" aria-label="Caricamento della Home"><span class="sr-only">Caricamento in corso</span>${[0,1,2,3].map(()=>'<div class="skeleton" aria-hidden="true"><i></i><i></i><i></i></div>').join('')}</div>`;
 if(state.resultsStatus==='error')return StateMessage({type:'error',title:'Impossibile caricare la Home',message:'Non è stato possibile recuperare i dati. Riprova.',retry:true});
 if(state.resultsStatus==='waiting')return heading+StateMessage({type:'waiting',title:'Risultati in elaborazione',message:'La formazione resta bloccata fino al calcolo dei risultati precedenti.'});
 if(state.id==='noCircuit')return StateMessage({type:'empty',title:'Nessun GP disponibile',message:'Non ci sono circuiti da mostrare per questa squadra.'});
 return heading+StateMessage({type:'empty',title:'Nessun risultato disponibile',message:'Non ci sono risultati da mostrare.'});
}

export function BottomNavigation() {
 return `<nav class="tabbar" aria-label="Navigazione principale">${['Home','Classifiche','Leghe','News','Impostazioni'].map((label,i)=>`<button class="tab ${i===0?'active':''}" type="button" data-action="tab:${label}" ${i===0?'aria-current="page"':''}>${tabIcons[i]}<span>${label}</span></button>`).join('')}<div class="home-indicator" aria-hidden="true"></div></nav>`;
}

export function HomeScreen(state, data) {
 const cards=(state.next?GrandPrixCard(data.circuits[state.next.circuit],state.next):'')+(state.previous?GrandPrixCard(data.circuits[state.previous.circuit],state.previous,true):'');
 return BrandHeader()+`<div class="scroll-area" tabindex="0" aria-label="Contenuto Home scorrevole">${TeamHero(data.team)}<div class="content">${state.banner?`<p class="info-banner" role="note">${escape(state.banner)}</p>`:''}${cards}${ResultSection(state,data.results)}</div></div>`+BottomNavigation();
}

const data = await fetch('./fixtures.json?v=home-approved-a-20261201-r1').then(r=>{if(!r.ok)throw Error('Fixture non disponibile');return r.json();});
const params=new URLSearchParams(location.search);
const stateControl=document.querySelector('#state'),widthControl=document.querySelector('#width'),textControl=document.querySelector('#text-size'),motoControl=document.querySelector('#moto');
stateControl.innerHTML=data.states.map(s=>`<option value="${escape(s.id)}">${escape(s.label)}</option>`).join('');
stateControl.value=data.states.some(s=>s.id===params.get('state'))?params.get('state'):'upcoming';
widthControl.value=['320','390','430'].includes(params.get('width'))?params.get('width'):'430';
textControl.value=params.get('text')==='large'?'large':'normal';
motoControl.value=params.has('moto')?(isMoto(params.get('moto'))?params.get('moto'):'missing'):'fixture';
if(params.get('capture')==='1')document.body.classList.add('capture');
if(params.get('scale'))document.documentElement.style.setProperty('--capture-scale',String(Math.max(.2,Math.min(1,Number(params.get('scale'))||.82))));
function render() {
 const state=data.states.find(s=>s.id===stateControl.value),width=Number(widthControl.value),height={320:740,390:844,430:956}[width];
 const phone=document.querySelector('#phone');phone.style.setProperty('--preview-width',width+'px');phone.style.setProperty('--preview-height',height+'px');phone.classList.toggle('large-text',textControl.value==='large');phone.innerHTML=HomeScreen(state,{...data,team:{...data.team,moto:motoControl.value==='fixture'?data.team.moto:motoControl.value==='missing'?null:motoControl.value}});
 document.querySelector('#state-note').textContent=state.note;
 document.querySelector('#evidence').textContent=`Inventario ${state.inventory.join(', ')} · ${state.evidence}. Conteggio e date sono fixture.`;
 document.querySelector('#font-info').textContent=`Stack preservato dalla baseline: ${getComputedStyle(phone).fontFamily}. La famiglia selezionata dal renderer deve essere confermata nella revisione, non dedotta da questa stringa. Testo ingrandito: stress test personalizzato, non simulazione completa di Dynamic Type.`;
 const url=new URL(location.href);url.searchParams.set('state',state.id);url.searchParams.set('width',width);url.searchParams.set('text',textControl.value);if(motoControl.value==='fixture')url.searchParams.delete('moto');else url.searchParams.set('moto',motoControl.value);history.replaceState({},'',url);
 document.querySelector('#phone').dataset.state=state.id;
}
[stateControl,widthControl,textControl,motoControl].forEach(c=>c.addEventListener('change',render));
document.querySelector('#phone').addEventListener('click',e=>{
 const button=e.target.closest('[data-action]');if(!button||button.disabled)return;
 const action=button.dataset.action;
 const localRoutes={'lineup-edit':'./group2/index.html?state=edit','lineup-readonly':'./group2/index.html?state=readonly',results:'./group3/index.html?state=lastGp','tab:Classifiche':'./group3/index.html?state=classic','tab:Leghe':'./group3/index.html?state=teams'};if(localRoutes[action]){const target=new URL(localRoutes[action],location.href);if(action.startsWith('lineup-')){target.searchParams.set('return','home');target.searchParams.set('homeState',stateControl.value)}location.assign(target.href);return}
 if(action.startsWith('rider:')){const target=new URL('./group2/index.html',location.href);target.searchParams.set('state','result');target.searchParams.set('source','home');target.searchParams.set('rid',action.slice(6));target.searchParams.set('homeState',stateControl.value);location.assign(target.href);return}
 if(['tab:News','tab:Impostazioni'].includes(action)){const target=new URL('./group5/index.html',location.href);target.searchParams.set('state',action==='tab:News'?'news':'settings');target.searchParams.set('league','general');location.assign(target.href);return}
 const descriptions={league:'Selettore lega: riuso del contesto squadra; flusso dettagliato nei gruppi successivi.','lineup-edit':'Modifica formazione → gruppo 2, con controllo delle finestre e dei risultati precedenti.','lineup-readonly':'Visualizza formazione → gruppo 2, sola lettura e nessun salvataggio.',results:'Risultati ultimo GP → classifica dedicata nel gruppo 3.',retry:'Riprova è una proposta di interazione locale: nessuna richiesta backend è stata inviata.'};
 document.querySelector('#action-note').textContent=descriptions[action]||(action.startsWith('rider:')?'Dettaglio punteggio pilota → gruppo 2.':action==='tab:Home'?'Home corrente.':`Destinazione ${action.replace('tab:','')}: fuori dal gruppo 1.`);
 if(action==='tab:Home')document.querySelector('.scroll-area').scrollTo({top:0,behavior:'smooth'});
});
render();

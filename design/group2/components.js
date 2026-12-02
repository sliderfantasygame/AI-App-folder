import {statusMarkup} from '../icons.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>Number(v).toLocaleString('it-IT',{maximumFractionDigits:2});
const A='../../assets/';
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const swap=svg('M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4');
const data=await fetch('./fixtures.json?v=g2-20261119-r5').then(r=>{if(!r.ok)throw Error('Fixture non disponibile');return r.json()});
const riders=new Map(data.riders.map(r=>[r.id,r]));
const params=new URLSearchParams(location.search);
// Cross-group results are resolved only against local fixture identities.
let entryResult=null, externalLoadError=false;
const entrySource=['home','team'].includes(params.get('source'))?params.get('source'):null;
if(entrySource){
 try{
  const source=await fetch(entrySource==='home'?'../fixtures.json':'../group3/fixtures.json').then(r=>{if(!r.ok)throw Error('Missing source');return r.json()});
  const rid=params.get('rid'),team=params.get('team');
  const row=entrySource==='home'?source.results.find(r=>r.id===rid):(Object.hasOwn(source.teamResults,team)?source.teamResults[team].find(r=>r.riderId===rid):null);
  if(row){
   const rider=entrySource==='home'?{...row,helmet:'../'+row.helmet,price:null,category:'',number:null}:source.riders.find(r=>r.id===rid);
   const values=entrySource==='home'?row.breakdown:{race:row.racePoints,finish:row.badges.includes('finished')?1:0,pole:row.badges.includes('chrono')?10:0};
   const defs=[['race','Punti gara','motorcycle'],['finish','Gara conclusa','finished'],['pole','Pole position','chrono'],['overtakes','Sorpassi','overtake'],['fastest','Pilota più veloce di categoria','red-helmet'],['crash','Crash','crash']];
   const breakdown=defs.filter(([key])=>Number.isFinite(values[key])&&values[key]!==0).map(([key,label,badge])=>({label,badge,value:values[key]}));
   if(rider&&breakdown.reduce((n,b)=>n+b.value,0)===row.points)entryResult={rider,total:row.points,breakdown,evidence:row.evidence};
  }
 }catch{externalLoadError=true;/* Fetch/parse failure is not an empty result. */}
}
function entryBack(){
 if(entrySource==='team'){
  const target=new URL('../group3/index.html',location.href);target.searchParams.set('state','teamPoints');
  if(['pordenone','apex','pordenone-friends'].includes(params.get('team')))target.searchParams.set('team',params.get('team'));
  target.searchParams.set('league',params.get('league')==='friends'?'friends':'general');location.assign(target.href);return true;
 }
 if(entrySource==='home'||params.get('return')==='home'){
  const target=new URL('../index.html',location.href);const homeState=params.get('homeState');
  if(['upcoming','live','waiting','previousAbsent','empty','loading','error','noCircuit','afterLastGP','liveCreated'].includes(homeState))target.searchParams.set('state',homeState);
  location.assign(target.href);return true;
 }
 return false;
}
const control=document.querySelector('#state'),widthControl=document.querySelector('#width'),textControl=document.querySelector('#text-size');
control.innerHTML=data.states.map(s=>`<option value="${esc(s.id)}">${esc(s.label)}</option>`).join('');
control.value=data.states.some(s=>s.id===params.get('state'))?params.get('state'):'edit';
widthControl.value=['320','390','430'].includes(params.get('width'))?params.get('width'):'430';
textControl.value=params.get('text')==='large'?'large':'normal';
if(params.get('capture')==='1')document.body.classList.add('capture');
document.documentElement.style.setProperty('--capture-scale',String(Math.max(.2,Math.min(1,Number(params.get('scale'))||.82))));
let activeState, transientState=entrySource?{...data.states.find(s=>s.id==='result'),externalResult:true,riderId:params.get('rid'),evidence:entryResult?.evidence||'P: dati contestuali non disponibili'}:null;
const navigationStack=[];

export function BrandHeader(){return `<header class="brand"><div class="status" aria-hidden="true">${statusMarkup}</div><div class="brand-row"><button class="back" data-action="back" aria-label="Indietro">${svg('m15 4-8 8 8 8')}</button><img src="${A}brand/slider-logo-original.png" alt=""><strong>Slider</strong></div></header>`}
export function Notice(message,type='warning',title=''){return `<div class="notice ${type}" role="${type==='error'?'alert':'status'}">${title?`<strong>${esc(title)}</strong>`:''}${esc(message)}</div>`}
export function GPCard(previous=false){return `<div class="gp-summary"><img class="flag" src="${A}flags/${previous?'id':'my'}.svg" alt=""><div><small>${previous?'Ultimo GP':'Prossimo GP'}</small><h2>${previous?'Indonesia':'Malaysia'}</h2><p>${previous?'Mandalika':'Sepang'} International Circuit</p></div><img class="outline" src="${A}circuits/slider-${previous?'mandalika':'sepang'}.png" alt="Tracciato ${previous?'Mandalika':'Sepang'}"></div>`}
function stateMessage(status,context){
 if(status==='loading')return `<div role="status" aria-label="Caricamento ${esc(context)}" aria-busy="true"><p class="small-note">Caricamento ${esc(context)}…</p>${[0,1,2].map(()=>'<div class="loading-block" aria-hidden="true"></div>').join('')}</div>`;
 const error=status==='error';return `<div class="state-card" role="${error?'alert':'status'}"><h2>${error?'Dati non disponibili':'Nessun risultato'}</h2><p>${error?'Non è stato possibile caricare i dati. Riprova.':`Non ci sono ${esc(context)} da mostrare.`}</p>${error?'<button class="primary" data-action="retry">Riprova</button>':''}</div>`;
}
export function RiderTile(id,slot,s){
 const r=riders.get(id),readonly=s.mode==='readonly',winter=s.mode==='winter',busy=s.status==='saving'||s.status==='success'||s.status==='unknown';
 if(!r)return `<button class="empty-slot" data-action="slot:${slot}" ${winter||readonly||busy?'disabled':''} aria-label="Aggiungi pilota ${esc(data.slotCategories[slot])}, posto ${slot%2+1}"><span class="plus" aria-hidden="true">+</span><span>${winter?'Non disponibile':'Aggiungi pilota'}</span></button>`;
 return `<article class="rider-tile"><div class="tile-art">${r.number?`<span class="rider-number" aria-hidden="true">${esc(r.number)}</span>`:''}<img src="${esc(r.helmet)}" alt=""></div><h3 class="tile-name">${esc(r.name)}</h3>${readonly?`<span class="tile-price"><b>${num(r.price)}</b> crediti</span>`:`<button class="tile-action" data-action="slot:${slot}" ${busy?'disabled':''} aria-label="Sostituisci ${esc(r.name)}">${swap} Sostituisci</button>`}</article>`;
}
export function Lineup(s){
 const edit=s.mode==='edit',readonly=s.mode==='readonly',winter=s.mode==='winter';
 let html=`<div class="content"><div class="screen-heading"><div><h1>${edit?'Modifica lineup':'La tua lineup'}</h1><p class="subtitle">${esc(data.team.name)} · <span class="league-pill">${esc(data.team.league)}</span></p></div>${!edit?`<div class="credit-pill"><small>Crediti disponibili</small><strong>${num(s.balance)}</strong></div>`:''}</div>`;
 if(edit)html+=GPCard()+`<div class="summary-strip"><div><small>Crediti disponibili</small><strong>${num(s.balance)}</strong></div><div><small>Cambi rispetto alla formazione precedente</small><strong>${s.changes===null?'—':num(s.changes)+' / 2'}</strong></div></div>`;
 if(readonly)html+=Notice('La lineup è bloccata durante lo svolgimento del GP.','warning','GP in corso · Modifiche non disponibili');
 if(winter)html+=Notice('Potrai scegliere i piloti quando la selezione sarà disponibile.','warning','Pausa invernale');
 if(s.message&&!winter&&s.id!=='noBaseline')html+=Notice(s.message,s.validation||s.status==='rejected'?'error':s.status==='success'?'success':'warning');
 if(s.id==='noBaseline')html+=Notice('Non ci sono piloti nella formazione precedente.','info');
 for(let category=0;category<3;category++){
 const indexes=[category*2,category*2+1],count=indexes.filter(i=>s.roster[i]).length;
 html+=`<section class="category ${category===1?'moto2':''}"><div class="category-head"><h2>${data.slotCategories[category*2]}</h2><span>${count}/2 piloti</span></div><div class="roster-grid">${indexes.map(i=>RiderTile(s.roster[i],i,s)).join('')}</div></section>`;
 }
 html+=`<div class="budget-total"><div><small>Totale utilizzato</small><strong>${num(s.spent)} <em>/ ${num(s.budget)}</em></strong></div><div><small>Residuo</small><strong>${num(s.balance)}</strong></div></div></div>`;return html;
}
export function LineupFooter(s){
 if(s.mode==='readonly')return '<footer class="bottom"><div class="home-indicator" aria-hidden="true"></div></footer>';
 let label=s.mode==='create'?'Avanti':s.mode==='winter'?'Procedi':'Salva lineup',action='save',disabled=Boolean(s.validation);
 if(s.mode==='winter'){action='winter';disabled=false}
 if(s.status==='saving'){label='Salvataggio in corso…';disabled=true}
 if(s.status==='success'){label='Fatto';action='done'}
 if(s.status==='unknown'){label='Verifica formazione';action='verify'}
 return `<footer class="bottom"><button class="primary" data-action="${action}" ${disabled?'disabled':''}>${label}</button>${s.mode==='edit'?'<p class="footnote">Le modifiche saranno applicate al salvataggio</p>':''}<div class="home-indicator" aria-hidden="true"></div></footer>`;
}
export function PickerRow(r,s,current=false){
 const duplicate=s.roster.includes(r.id)&&!current,expensive=r.price>s.availableCredits,disabled=current||duplicate||expensive;
 return `<div class="picker-row ${current?'current':''}"><button class="picker-select" data-action="select:${esc(r.id)}" ${disabled?'disabled':''} aria-label="${esc(r.name)}, ${num(r.price)} crediti${current?', attuale':duplicate?', già in formazione':expensive?', crediti insufficienti':''}"><img src="${esc(r.helmet)}" alt=""><span class="rider-copy"><strong>${esc(r.name)}</strong><small>${current?'Pilota attuale':duplicate?'Già in formazione':expensive?'Crediti insufficienti':esc(r.category)}</small></span><span class="value">${num(r.price)}</span></button><button class="info" data-action="info:${esc(r.id)}" aria-label="Statistiche di ${esc(r.name)}">ⓘ</button></div>`;
}
export function Picker(s){
 let html=`<div class="content"><div class="picker-heading"><p class="eyebrow">${s.replacingId?'Sostituisci pilota':'Scegli un pilota'}</p><h1>${esc(s.category)}</h1></div><div class="picker-credit"><p>Crediti disponibili</p><strong>${num(s.availableCredits)}</strong></div>`;
 if(s.status!=='ready')return html+stateMessage(s.status,'piloti')+'</div>';
 if(s.replacingId)html+=`<h2 class="section-label">Attuale</h2>${PickerRow(riders.get(s.replacingId),s,true)}<h2 class="section-label">Piloti</h2>`;
 html+=data.riders.filter(r=>r.category===s.category&&r.id!==s.replacingId).map(r=>PickerRow(r,s)).join('');
 return html+'</div>';
}
export function RiderHero(r){return `<div class="rider-hero"><img src="${esc(r.helmet)}" alt=""><div class="hero-name"><h1>${esc(r.name)}</h1>${r.number?`<div class="big-number">${esc(r.number)}</div>`:''}</div></div><div class="rider-meta"><strong>${esc(r.category)}</strong><span>Quotazione pilota</span><span class="valuation">${r.price==null?'—':num(r.price)}<small>crediti</small></span></div>`}
export function ResultDetail(s){const result=s.externalResult?entryResult:data.result;if(!result)return stateMessage(s.externalResult&&externalLoadError?'error':'empty','risultati per il pilota selezionato');return `<section class="result-panel">${GPCard(true)}<div class="points-total"><strong>${num(result.total)}</strong><span>punti</span></div>${result.breakdown.map(b=>`<div class="bonus-row"><img src="${A}badges-drive-selected/${esc(b.badge)}.png" alt=""><b>${num(b.value)}</b><span>${esc(b.label)}</span></div>`).join('')}</section>`}
const metricDefs=[['avgGamePoints','Punti Slider medi',null],['numberOfPolePosition','Pole position','chrono'],['numberOfFastestLap','Giri veloci','red-helmet'],['avgOvertakes','Sorpassi medi','overtake'],['numberOfCrash','Cadute','crash']];
export function RiderStats(s){
 const stats=!s.externalResult&&s.riderId===data.result.riderId?data.stats[s.statsKey||String(s.selectedSeason)]:null;
 let html=`<div class="season-control"><label for="season">Stagione</label><select id="season">${data.seasons.map(y=>`<option ${y===s.selectedSeason?'selected':''}>${y}</option>`).join('')}</select></div>`;
 if(s.status!=='ready')return html+stateMessage(s.status,'statistiche');
 if(!stats?.metrics)return html+stateMessage('empty','statistiche');
 html+=`<div class="metrics">${metricDefs.map(([key,label,badge])=>`<div class="metric">${badge?`<img src="${A}badges-drive-selected/${badge}.png" alt="">`:''}<b>${num(stats.metrics[key])}</b><span>${label}</span></div>`).join('')}</div>`;
 html+=(stats.charts||[]).map(StatsChart).join('');return html;
}
export function StatsChart(chart){
 const values=chart.data;
 if(!values?.length)return `<section class="chart"><h3>${esc(chart.label)}</h3><p class="small-note">Serie non disponibile nella fixture di design.</p></section>`;
 const position=chart.key==='position';
 const max=Math.max(...values.map(p=>Number(p.value)||0),1),limit=position?max+1:max;
 const y=p=>position?25+((p.value===0||p.value===null?limit:p.value)-1)/Math.max(limit-1,1)*105:130-p.value/max*105;
 const coords=values.map((p,i)=>`${20+i*260/(values.length-1||1)},${y(p)}`);
 const label=p=>position?(p.value===0||p.value===null?'n.d.':num(p.value)+'°'):num(p.value);
 const marker=p=>!position?'standard':p.value===0||p.value===null?'nd':p.value===1?'gold':p.value===2?'silver':p.value===3?'bronze':'standard';
 const graphic=['creditsValue','position'].includes(chart.key)?`<svg class="line-chart" viewBox="0 0 300 165" aria-hidden="true"><path class="chart-grid" d="M20 25h260M20 78h260M20 130h260"/><polyline points="${coords.join(' ')}"/>${coords.map((point,i)=>{const [x,y]=point.split(',');return `<circle class="marker-${marker(values[i])}" cx="${x}" cy="${y}" r="${position?5:4}"/>${position?`<text x="${x}" y="${Number(y)-10}" text-anchor="middle">${label(values[i])}</text>`:''}`}).join('')}</svg>`:`<div class="chart-bars" aria-hidden="true">${values.map(p=>`<div class="bar-cell"><b>${num(p.value)}</b><div class="bar" style="--value:${Math.max(3,p.value/max*105)}"></div></div>`).join('')}</div>`;
 const legend=position?'<p class="chart-legend">Oro · 1° &nbsp; Argento · 2° &nbsp; Bronzo · 3°<br>Rosso · n.d. &nbsp; Blu · altre posizioni</p>':'';
 return `<section class="chart"><h3>${esc(chart.label)}</h3>${graphic}<div class="chart-labels" aria-hidden="true">${values.map(p=>`<span>${esc(p.label)}</span>`).join('')}</div>${legend}<details><summary>Dati del grafico</summary><table><caption>${esc(chart.label)} · dati sintetici</caption><thead><tr><th scope="col">GP</th><th scope="col">${position?'Posizione':'Valore'}</th></tr></thead><tbody>${values.map(p=>`<tr><th scope="row">${esc(p.label)}</th><td>${label(p)}</td></tr>`).join('')}</tbody></table></details></section>`;
}
export function RiderScreen(s){
 const r=s.externalResult?(entryResult?.rider||{name:'Pilota selezionato',helmet:A+'design-proposals/helmet-red-demo.png',price:null,category:''}):(riders.get(s.riderId)||riders.get(data.result.riderId));
 const tabs=s.statsOnly?'':`<div class="segmented" aria-label="Contenuto pilota"><button data-action="view:result" ${s.view==='detail'?'class="active" aria-current="page"':''}>Ultimo GP</button><button data-action="view:stats2026" ${s.view==='stats'?'class="stats-active" aria-current="page"':''}>Statistiche</button></div>`;
 return RiderHero(r)+`<div class="content">${tabs}${s.view==='detail'?ResultDetail(s):RiderStats(s)}</div>`;
}
function render(){
 const s=transientState||data.states.find(x=>x.id===control.value);activeState=s;
 const width=Number(widthControl.value),phone=document.querySelector('#phone');phone.style.setProperty('--preview-width',width+'px');phone.style.setProperty('--preview-height',({320:740,390:844,430:956})[width]+'px');phone.classList.toggle('large-text',textControl.value==='large');phone.dataset.state=s.id;
 const content=s.view==='lineup'?Lineup(s):s.view==='picker'?Picker(s):RiderScreen(s);
 phone.innerHTML=BrandHeader()+`<div class="scroll-area" tabindex="0" aria-label="Contenuto scorrevole">${content}</div>`+(s.view==='lineup'?LineupFooter(s):'<footer class="bottom"><div class="home-indicator" aria-hidden="true"></div></footer>');
 document.querySelector('#state-note').textContent=s.note||s.message||s.label;document.querySelector('#evidence').textContent=`ID ${s.inventory.join(', ')} · ${s.evidence}. Importi e date sono fixture, non dati correnti.`;
 const url=new URL(location.href);url.searchParams.set('state',s.id);url.searchParams.set('width',width);url.searchParams.set('text',textControl.value);history.replaceState({},'',url);
 document.querySelector('#season')?.addEventListener('change',e=>{const id=e.target.value==='2025'?'stats2025':s.statsOnly?'statsOnly':'stats2026';const next=data.states.find(x=>x.id===id);transientState={...next,statsOnly:s.statsOnly,riderId:s.riderId,externalResult:s.externalResult};control.value=id;render()});
}
function go(id){const next=data.states.find(s=>s.id===id);if(!next)return;transientState=activeState.externalResult?{...next,externalResult:true,riderId:activeState.riderId,evidence:activeState.evidence}:null;control.value=id;render()}
control.addEventListener('change',()=>{transientState=null;navigationStack.length=0;render()});
[widthControl,textControl].forEach(c=>c.addEventListener('change',render));
document.querySelector('#phone').addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;
 const action=b.dataset.action,parts=action.split(':');let note='';
 if(parts[0]==='view'){go(parts[1]);return}
 if(action==='back'&&navigationStack.length){const previous=navigationStack.pop();transientState=previous;control.value=previous.id;render();return}
 if(action==='back'&&entryBack())return;
 if(action==='back'&&params.get('return')==='group4-team'){const target=new URL('../group4/index.html',location.href);target.searchParams.set('state','createTeam');target.searchParams.set('entry',params.get('entry')==='leagues'?'leagues':'onboarding');target.searchParams.set('league',params.get('league')==='friends'?'friends':'general');location.assign(target.href);return}
 if(parts[0]==='slot'){navigationStack.push(activeState);const previous=activeState,slot=Number(parts[1]),id=previous.roster[slot],base=data.states.find(s=>s.id===(id?'pickerReplacement':'pickerCreate'));transientState={...base,mode:previous.mode,roster:previous.roster,category:data.slotCategories[slot],slotIndex:slot,replacingId:id,availableCredits:Math.round((previous.balance+(riders.get(id)?.price||0))*100)/100};control.value=base.id;render();note='Selezione nella categoria e nel saldo della bozza di ingresso. Nessuna scrittura persistente.'}
 else if(parts[0]==='select'){
  const picker=activeState,source=navigationStack.length?navigationStack.pop():data.states.find(s=>s.id===(picker.mode==='create'?'createEmpty':'edit'));
  const roster=[...picker.roster];roster[picker.slotIndex??0]=parts[1];
  const spent=Math.round(roster.reduce((total,id)=>total+(riders.get(id)?.price||0),0)*100)/100;
  const baseline=source.baseline,changes=baseline?.length?roster.filter(id=>id&&!baseline.includes(id)).length:null;
  const duplicate=roster.filter(Boolean).length!==new Set(roster.filter(Boolean)).size;
  const validation=duplicate?'duplicate':spent>source.budget?'budget':changes>2?'maxChanges':null;
  const messages={duplicate:'Non puoi selezionare lo stesso pilota più volte.',budget:'Crediti insufficienti per questa formazione.',maxChanges:'Puoi cambiare al massimo due piloti rispetto alla formazione precedente.'};
  transientState={...source,roster,spent,balance:Math.round((source.budget-spent)*100)/100,changes,validation,message:validation?messages[validation]:null,status:'ready'};control.value=source.id;render();
  note='Bozza locale aggiornata: saldo e nuovi piloti ricalcolati rispetto alla baseline. Nessun salvataggio o modifica delle fixture.';
 }
 else if(parts[0]==='info'){navigationStack.push(activeState);const base=data.states.find(s=>s.id==='statsOnly');transientState={...base,riderId:parts[1],status:parts[1]===data.result.riderId?'ready':'empty'};control.value=base.id;render();note='Ingresso solo statistiche. I dati non presenti nella fixture restano assenti; non vengono riutilizzati i risultati di un altro pilota.'}
 else if(action==='winter')note='Avviso pausa invernale: dopo la conferma il ramo previsto prosegue con formazione vuota. Nessun team creato da questa preview.';
 else if(action==='save'){if(activeState.roster.filter(Boolean).length<6){transientState={...activeState,validation:'incomplete',message:'Completa la formazione con sei piloti.'};render();note='Validazione locale della bozza: sei piloti richiesti. Nessuna richiesta inviata.'}else note='Invio dimostrativo. Esiti saving, saved, rejected e unknown sono selezionabili nella galleria, senza richiesta backend.'}
 else if(action==='verify')note='Verificare la formazione ricevuta prima di un nuovo tentativo. L’esito precedente non è noto; la preview non legge dati reali.';
 else if(action==='done')note='Chiusura dopo conferma del salvataggio (fixture).';
 else if(action==='retry')note='Riprova è una proposta di presentazione del recupero. Nessuna richiesta backend effettuata.';
 else note='Ritorno al contesto di ingresso: Home, creazione squadra o picker. Nessuna vista di altri gruppi viene aperta.';
 document.querySelector('#action-note').textContent=note;
});
render();

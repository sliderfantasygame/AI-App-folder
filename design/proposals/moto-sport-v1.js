// Isolated visual proposal. No changes without both explicit allowlisted flags.
const params=new URLSearchParams(location.search);
if(params.get('art')==='sport-v1'&&params.get('moto')==='moto-blue'){
 const style=document.createElement('style');
 style.textContent=".phone .hero img.track[data-scene='garage-v1']{mask-image:linear-gradient(180deg,transparent 0%,transparent 15%,#000 50%,#000 88%,transparent 100%)}.phone img.race-bike[data-art-proposal='sport-v1']{width:220px;height:112px;right:28px;bottom:5px}@container(max-width:350px){.phone img.race-bike[data-art-proposal='sport-v1']{width:200px;height:112px;right:16px}}";
 document.head.append(style);
 const master=new URL('../../assets/design-proposals/moto-sport-v1/moto-blue.png',import.meta.url).href;
 const garage=new URL('../../assets/design-proposals/moto-sport-v1/home-garage-v1.png',import.meta.url).href;
 const observer=new MutationObserver(apply);
 function apply(){observer.disconnect();const phone=document.querySelector('#phone');if(phone){
  phone.querySelectorAll('.hero img.track').forEach(img=>{img.src=garage;img.dataset.scene='garage-v1'});
  phone.querySelectorAll('img.race-bike,.moto-stage img,.moto-card img').forEach(img=>{img.src=master;img.alt='Moto sportiva blu · proposta grafica';img.dataset.artProposal='sport-v1'});
  phone.querySelectorAll('.moto-caption,.moto-card p').forEach(el=>el.textContent='Blu');
  phone.querySelectorAll('[data-action^="moto:"],[data-action="moto-sheet"],[data-action^="color:"]').forEach(button=>{button.disabled=true;button.setAttribute('aria-disabled','true');if(button.hasAttribute('aria-pressed'))button.setAttribute('aria-pressed',String(button.dataset.action==='moto:moto-blue'))});
  // Visual-only proposal: no draft submission with a substituted artwork value.
  phone.querySelectorAll('form button[type="submit"]').forEach(button=>{button.disabled=true;button.setAttribute('aria-disabled','true')});
 }
 const control=document.querySelector('#moto');if(control){control.value='moto-blue';control.disabled=true}
 if(!document.querySelector('#art-proposal-note')){const note=document.createElement('p');note.id='art-proposal-note';note.textContent='PROPOSTA GRAFICA: unico master blu nelle tre viste. La direzione della moto è approvata; le altre quattro tinte non sono incluse in questa revisione. Cambio colore e invio bozza disabilitati solo qui; nessun trasferimento della scelta tra gruppi.';note.style.cssText='padding:14px;border:1px solid #b394db;border-radius:12px;background:#f5efff';document.querySelector('.review-panel')?.prepend(note)}
 if(phone)observer.observe(phone,{childList:true,subtree:true});else observer.observe(document.body,{childList:true,subtree:true});
 }
 apply();
}

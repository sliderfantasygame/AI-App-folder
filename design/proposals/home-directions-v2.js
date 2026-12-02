// Home-only proposal. Approved default and previous sport-v1 proposal remain independent.
const query=new URLSearchParams(location.search),direction=query.get('homeArt'),colour=query.get('moto');
if(!query.has('art')&&['action','softGarage','studio'].includes(direction)&&(colour==='moto-blue'||direction==='action'&&colour==='moto-red')){
 const asset=p=>new URL('../../assets/design-proposals/'+p,import.meta.url).href;
 const bike=direction==='action'?asset(colour==='moto-red'?'home-race-bike-r2.png':'home-directions-v2/rider-blue.png'):asset('moto-sport-v1/moto-blue.png');
 const style=document.createElement('style');style.textContent=`
 .phone .hero[data-home-art="action"] .race-bike{width:260px;height:120px;right:36px;bottom:0}
 .phone .hero[data-home-art="softGarage"] .race-bike,.phone .hero[data-home-art="studio"] .race-bike{width:220px;height:112px;right:28px;bottom:5px}
 .phone .hero[data-home-art="softGarage"] .track{mask-image:linear-gradient(180deg,transparent 0%,#000 46%,#000 90%,transparent 100%)}
 .phone .hero[data-home-art="studio"]{background:radial-gradient(ellipse at 62% 88%,#e5ecf5 0%,#f5f8fd 37%,#fff 76%)}
 .phone .hero[data-home-art="studio"] .track,.phone .hero[data-home-art="studio"] .checker{display:none}
 .phone .hero[data-home-art="studio"]::before{content:"";position:absolute;right:26px;bottom:12px;width:210px;height:16px;border-radius:50%;background:#536a8422;filter:blur(7px)}
 @container(max-width:350px){.phone .hero[data-home-art="action"] .race-bike{width:225px;right:12px;height:120px}.phone .hero[data-home-art="softGarage"] .race-bike,.phone .hero[data-home-art="studio"] .race-bike{width:200px;right:16px}}
 `;document.head.append(style);
 const observer=new MutationObserver(apply);
 function apply(){observer.disconnect();const hero=document.querySelector('#phone .hero');if(hero){hero.dataset.homeArt=direction;const image=hero.querySelector('img.race-bike'),track=hero.querySelector('img.track');if(image){image.src=bike;image.alt=direction==='action'?`Pilota e moto ${colour==='moto-red'?'rossa':'blu'} · proposta scena dinamica`:'Moto sportiva blu · proposta';image.dataset.homeProposal=direction}if(track){track.src=direction==='softGarage'?asset('home-directions-v2/garage-soft.png'):asset('home-track-background-r2.png')}}
 const select=document.querySelector('#moto');if(select)select.disabled=true;
 if(!document.querySelector('#home-art-note')){const note=document.createElement('p');note.id='home-art-note';note.textContent=`PROPOSTA HOME ${direction}: confronto grafico separato, asset ${colour==='moto-red'?'rosso originale':'blu di prova'}. Nessun cambiamento a creazione/modifica squadra o ai dati. Le altre tinte non sono ancora prodotte.`;note.style.cssText='padding:14px;border:1px solid #c6b1e2;border-radius:12px;background:#f5efff';document.querySelector('.review-panel')?.prepend(note)}
 const phone=document.querySelector('#phone');observer.observe(phone||document.body,{childList:true,subtree:true});
 }
 apply();
}

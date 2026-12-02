// Review only: no DOM changes or fetches when the query does not opt in.
const query=new URLSearchParams(location.search);
if(query.get('locale')==='en'||query.get('names')==='long'){
 const [data,proposals]=await Promise.all(['stress-data.json','proposed-en.json'].map(f=>fetch(new URL(f,import.meta.url)).then(r=>r.json())));
 const english=query.get('locale')==='en',long=query.get('names')==='long';
 const protectedSelector='.legal-content,.legal-source,.credit-row,.news-copy,.news-item,.news-date,.url-bar,script,style,textarea';
 const originals=new WeakMap();let sourceCount=0,proposalCount=0,expanded=0,fallback=new Set();
 function change(value){const trimmed=value.trim();let result=trimmed;
  if(long&&data.names[trimmed]){result=data.names[trimmed];expanded++}
  else if(english&&data.translations[trimmed]){result=data.translations[trimmed];sourceCount++}
  else if(english&&proposals[trimmed]){result=proposals[trimmed];proposalCount++}
  else if(english&&/[A-Za-zÀ-ÿ]{3}/.test(trimmed)&&!data.names[trimmed]&&!/^(Slider|Moto[23]|MotoGP|Malaysia|Indonesia|Sepang|Mandalika|News|Home|Email|Password|OK|Privacy|Feedback|Apple|Pordenone)/.test(trimmed))fallback.add(trimmed);
  return result===trimmed?value:value.replace(trimmed,result)
 }
 const observer=new MutationObserver(apply);
 function apply(){observer.disconnect();sourceCount=0;proposalCount=0;expanded=0;fallback=new Set();const phone=document.querySelector('#phone');
  if(phone){const walker=document.createTreeWalker(phone,NodeFilter.SHOW_TEXT);let node;
   while(node=walker.nextNode()){if(node.parentElement.closest(protectedSelector))continue;const previous=originals.get(node),original=previous&&node.nodeValue===previous.rendered?previous.original:node.nodeValue;const rendered=change(original);if(node.nodeValue!==rendered)node.nodeValue=rendered;originals.set(node,{original,rendered})}
   phone.querySelectorAll('[aria-label],[placeholder],[alt]').forEach(el=>{if(el.closest(protectedSelector))return;let map=originals.get(el)||{};for(const key of ['aria-label','placeholder','alt'])if(el.hasAttribute(key)){const val=el.getAttribute(key),prev=map[key],original=prev&&val===prev.rendered?prev.original:val;let rendered=change(original);if(long){for(const [name,replacement]of Object.entries(data.names))if(original.includes(name)&&rendered===original){rendered=original.replace(name,replacement);break}}if(val!==rendered)el.setAttribute(key,rendered);map[key]={original,rendered}}originals.set(el,map)});
   phone.dataset.reviewLocale=english?'en-partial':'it';phone.dataset.reviewNames=long?'long':'default';
  }
  let note=document.querySelector('#stress-review-note');if(!note){note=document.createElement('section');note.id='stress-review-note';note.style.cssText='padding:12px;border:1px solid #b89ae0;border-radius:10px;font-size:13px;line-height:1.5';document.querySelector('.review-panel')?.append(note)}
  note.replaceChildren();const text=document.createElement('p');text.textContent=`REVIEW ${english?`EN parziale: ${sourceCount} stringhe fonte, ${proposalCount} proposte P, ${fallback.size} fallback distinti. `:''}${long?`${expanded} nomi sintetici lunghi. `:''}Legali, autori e notizie preservati. Nessuna modifica fixture o azioni.`;note.append(text);if(english&&fallback.size){const details=document.createElement('details'),summary=document.createElement('summary'),list=document.createElement('ul');summary.textContent='Fallback da verificare (include nomi e testi composti)';for(const value of fallback){const li=document.createElement('li');li.textContent=value;list.append(li)}details.append(summary,list);note.append(details)}
  window.sliderReviewStress={sourceCount,proposalCount,expanded,fallbackCount:fallback.size,fallback:[...fallback]};
  if(parent!==window)parent.postMessage({type:"slider-review-stress",report:window.sliderReviewStress},location.origin);
  observer.observe(document.querySelector('#phone')||document.body,{subtree:true,childList:true,characterData:true});
 }
 apply();
}

await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('3:46'));
await Promise.all(['Regular','Medium','Semi Bold','Bold'].map(style=>figma.loadFontAsync({family:'Inter',style})));
const ids=[],vars=Object.fromEntries((await figma.variables.getLocalVariablesAsync()).map(v=>[v.name,v]));
const svg=(path)=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="'+path+'" stroke="#101A29" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Original simple vector construction, not replica brand artwork. SDS imports should replace
// Home/Users/Settings with exact discovered keys if remote imports remain available.
const paths={Home:'M3 10L12 3l9 7v11h-6v-7H9v7H3z',Classifiche:'M8 3h8v7a4 4 0 0 1-8 0z M8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 14v6m-4 1h8',Leghe:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m6-7a4 4 0 0 1 0 7M2 21v-3a7 7 0 0 1 14 0v3m3-7a6 6 0 0 1 3 5v2',News:'M5 3h15v18H5zM5 8H2v13h3m3-14h9M8 11h9m-9 4h3m3 0h3m-9 3h3m3 0h3',Impostazioni:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z'};
const roots=figma.currentPage.children.filter(n=>n.type==='FRAME'&&/^\d/.test(n.name));
for(const root of roots){
 const nav=root.findAllWithCriteria({types:['FRAME']}).find(n=>n.name==='Navigation / 5 tabs');
 if(nav){for(const tab of nav.children){const label=tab.name.replace('Tab/','');const old=tab.children.find(n=>n.type==='TEXT'&&n.fontSize>=20);if(old&&paths[label]){const n=figma.createNodeFromSvg(svg(paths[label]));tab.insertChild(0,n);n.name='Icon/'+label;old.visible=false;ids.push(old.id,n.id,...n.findAll(()=>true).map(x=>x.id));}tab.minHeight=48;ids.push(tab.id);}}
 else if(!root.name.startsWith('01 · ')){const header=root.findAllWithCriteria({types:['FRAME']}).find(n=>n.name==='Brand logo row');if(header&&!header.children.some(n=>n.name==='Back / 48 target')){const target=figma.createAutoLayout('HORIZONTAL');header.insertChild(0,target);target.name='Back / 48 target';target.resize(48,48);target.primaryAxisSizingMode='FIXED';target.counterAxisSizingMode='FIXED';target.primaryAxisAlignItems='CENTER';target.counterAxisAlignItems='CENTER';target.fills=[];const arrow=figma.createNodeFromSvg(svg('M15 5l-7 7 7 7'));target.appendChild(arrow);ids.push(target.id,arrow.id,...arrow.findAll(()=>true).map(x=>x.id));}}
}
return {createdAndMutatedNodeIds:ids,pending:'Wire real destinations after functional review; root Login may omit back in final flow'};

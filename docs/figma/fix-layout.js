// Run only after a fresh read confirms ledger nodes still exist. No nodes deleted.
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('3:46'));
await Promise.all(['Regular','Medium','Semi Bold','Bold'].map(style=>figma.loadFontAsync({family:'Inter',style})));
const frames=figma.currentPage.findAllWithCriteria({types:['FRAME']});
const affected=[];
// Root cause: generic stack helper had fixed cross-axis height60 for HORIZONTAL rows.
// Resolve children first, then parent; horizontal rows hug height, vertical stacks hug height.
for(const f of frames.reverse()){
 if(f.layoutMode==='HORIZONTAL'){f.primaryAxisSizingMode='FIXED';f.counterAxisSizingMode='AUTO';f.clipsContent=false;affected.push(f.id);}
 else if(f.layoutMode==='VERTICAL'){f.primaryAxisSizingMode='AUTO';f.counterAxisSizingMode='FIXED';f.clipsContent=false;affected.push(f.id);}
}
const top=figma.currentPage.children.filter(n=>n.type==='FRAME'&&/^\d/.test(n.name));
let y=80;
for(let i=0;i<top.length;i+=6){const row=top.slice(i,i+6);let max=0;for(const[n,j]of row.map((n,j)=>[n,j])){n.x=80+j*470;n.y=y;max=Math.max(max,n.height);affected.push(n.id);}y+=max+220;}
// Move technical notes beneath their exact matching screen to avoid overlaps after reflow.
for(const n of figma.currentPage.children.filter(n=>n.type==='TEXT')){const key=n.characters.split(' | ')[0];const f=top.find(f=>f.name.startsWith(key+' · '));if(f){n.x=f.x;n.y=f.y+f.height+24;affected.push(n.id);}}
return {mutatedNodeIds:[...new Set(affected)],frames:top.map(n=>({id:n.id,name:n.name,width:n.width,height:n.height})),pending:'Visual verify lineup/card names/buttons and Home compaction'};

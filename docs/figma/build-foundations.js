await Promise.all(['Regular','Medium','Semibold','Bold'].map(style=>figma.loadFontAsync({family:'SF Pro',style})));
const existing=await figma.variables.getLocalVariableCollectionsAsync();
if(existing.some(c=>c.name==='Slider / Primitives')) return {alreadyExists:true};
// Based on skill helper createVariableCollection.js; one approved Light mode.
async function createVariableCollection(name,modeNames){const collection=figma.variables.createVariableCollection(name);collection.renameMode(collection.modes[0].modeId,modeNames[0]);return {collection,modeIds:{[modeNames[0]]:collection.modes[0].modeId}}}
const p=(await createVariableCollection('Slider / Primitives',['Value'])).collection;
const s=(await createVariableCollection('Slider / Semantic',['Light'])).collection;
const v={};
function add(name,type,value,scope,col=s){const n=figma.variables.createVariable(name,col,type);n.scopes=scope;n.setValueForMode(col.modes[0].modeId,value);n.setVariableCodeSyntax('WEB','var(--slider-'+name.replace(/\//g,'-')+')');n.setVariableCodeSyntax('iOS','Slider.'+name.replace(/\//g,'_'));n.setVariableCodeSyntax('ANDROID','slider_'+name.replace(/\//g,'_'));v[name]=n;return n;}
const colors={mainBlue:{r:0,g:0.5688244048,b:0.9686274529},mainPurple:{r:0.6760926863,g:0.5405423641,b:1},ink:{r:0.035,g:0.055,b:0.10},muted:{r:0.31,g:0.36,b:0.45},white:{r:1,g:1,b:1},canvas:{r:0.969,g:0.980,b:0.992},tint:{r:0.92,g:0.96,b:1},border:{r:0.84,g:0.89,b:0.94},success:{r:0,g:0.36,b:0.20},danger:{r:0.72,g:0.12,b:0.17},gold:{r:0.61,g:0.40,b:0.06}};
for(const[n,c]of Object.entries(colors))add('primitive/'+n,'COLOR',c,[],p);
for(const[n,prim,scope]of [['brand/blue','mainBlue',['FRAME_FILL','SHAPE_FILL']],['brand/purple','mainPurple',['FRAME_FILL','SHAPE_FILL']],['text/primary','ink',['TEXT_FILL']],['text/secondary','muted',['TEXT_FILL']],['text/inverse','white',['TEXT_FILL']],['surface/base','white',['FRAME_FILL','SHAPE_FILL']],['surface/canvas','canvas',['FRAME_FILL','SHAPE_FILL']],['surface/tint','tint',['FRAME_FILL','SHAPE_FILL']],['border/default','border',['STROKE_COLOR']],['status/success','success',['TEXT_FILL','SHAPE_FILL']],['status/danger','danger',['TEXT_FILL','SHAPE_FILL']],['status/gold','gold',['TEXT_FILL','STROKE_COLOR']]])add(n,'COLOR',{type:'VARIABLE_ALIAS',id:v['primitive/'+prim].id},scope);
for(const n of[0,4,8,12,16,24,32])add('space/'+n,'FLOAT',n,['GAP']);
for(const n of[8,12,16,24,999])add('radius/'+n,'FLOAT',n,['CORNER_RADIUS']);
const styles={};for(const[n,size,line,weight]of[['display',34,40,'Bold'],['title',28,34,'Bold'],['heading',20,26,'Bold'],['body',16,22,'Regular'],['label',16,22,'Semibold'],['caption',13,18,'Regular'],['micro',11,14,'Medium']]){const t=figma.createTextStyle();t.name='Slider/'+n;t.fontName={family:'SF Pro',style:weight};t.fontSize=size;t.lineHeight={unit:'PIXELS',value:line};styles[n]=t.id;}
figma.currentPage.name='01 · Foundations & components';const screens=figma.createPage();screens.name='02 · Screens & flows';const handoff=figma.createPage();handoff.name='03 · Handoff';
return {createdNodeIds:[screens.id,handoff.id],mutatedNodeIds:[figma.currentPage.id],pages:{foundations:figma.currentPage.id,screens:screens.id,handoff:handoff.id},collections:{primitives:p.id,semantic:s.id},variables:Object.fromEntries(Object.entries(v).map(([k,n])=>[k,n.id])),styles};

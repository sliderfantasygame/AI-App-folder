"""Prepare native SVG sources from the same HTML, never a complete-UI raster.
Usage after Figma asset upload: python3 home-sample-prepare.py hashes.json
hashes.json must contain bike,track,sepang,mandalika,finished,chrono,overtake image hashes from actual uploads.
No Figma calls or uploads are performed here.
"""
import json,re,sys
from pathlib import Path
base=Path(__file__).resolve().parent
html=(base/'home-sample.html').read_text()
assets=json.loads(Path(sys.argv[1]).read_text())
for name in ('bike','track','sepang','mandalika','finished','chrono','overtake'):
    if not assets.get(name): raise ValueError('Missing actual uploaded hash: '+name)
def svg_sources(section,color='#53617e',size=24):
    result=[]
    for attrs,body in re.findall(r'<svg([^>]*)>(.*?)</svg>',section,re.S):
        attrs=re.sub(r'\sclass="[^"]*"','',attrs)
        attrs+=' width="'+str(size)+'" height="'+str(size)+'" xmlns="http://www.w3.org/2000/svg"'
        result.append(('<svg'+attrs+' fill="none" stroke="'+color+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>').replace('currentColor',color))
    return result
nav=html.split('<nav class="tabbar">')[1].split('</nav>')[0]
assets['tabSvgs']=svg_sources(nav)
assets['tabSvgs'][0]=assets['tabSvgs'][0].replace('fill="none"','fill="#0091f7"',1).replace('stroke="#53617e"','stroke="#0091f7"',1)
status=html.split('<div class="status">')[1].split('</div>')[0]
assets['statusSvg']=svg_sources(status,'#0b1220')[0].replace('width="24" height="24"','width="76" height="16"')
line=html.split('<div class="state-line">')[1].split('</div>')[0]
assets['calendarSvg']=svg_sources(line,'#0091f7',21)[0]
for key,filename in [('mySvg','my.svg'),('idSvg','id.svg')]:
    source=(base.parent.parent/'assets'/'flags'/filename).read_text()
    if 'width=' not in source.split('>')[0]:source=source.replace('<svg ','<svg width="640" height="480" ',1)
    assets[key]=source
assert len(assets['tabSvgs'])==5
out='const HOME_ASSETS='+json.dumps(assets,ensure_ascii=False)+';\n'+(base/'home-sample-build.js').read_text()
(base/'home-sample-ready.js').write_text(out)
print('Prepared only: '+str(base/'home-sample-ready.js'))

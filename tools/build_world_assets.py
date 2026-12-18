"""Build deterministic collision masks and registered alpha cutouts from the original paintings.
Usage: python tools/build_world_assets.py (requires Pillow and Node for shared config).
Does not modify source paintings. Re-run after changing authored polygons.
"""
from pathlib import Path
import json,subprocess
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parent.parent
data=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("./world-config.js")))'],cwd=ROOT))
for area in data['AREAS'].values():
    w,h=area['width'],area['height'];mask=Image.new('L',(w,h),0);d=ImageDraw.Draw(mask)
    for r in area['regions']:d.polygon([tuple(p) for p in r['poly']], fill=255)
    for r in area['regions']:
        if r.get('slow'):d.polygon([tuple(p) for p in r['poly']],fill=128)
    for o in area['blocked']:d.polygon([tuple(p) for p in o['poly']],fill=0)
    path=ROOT/area['mask'];path.parent.mkdir(parents=True,exist_ok=True);mask.save(path,optimize=True)
    if not area['foreground']:
        print(area['id'],w,h,'walk mask; no foreground cutouts')
        continue
    # Assemble the exact shipped tiles (lossless base atlas); cut each overlay
    # using its world-space origin. Terrace also uses this same pipeline.
    bg=Image.new('RGBA',(w,h))
    for key,source in area['tiles'].items():
        r,c=map(int,key.split(','))
        bg.paste(Image.open(ROOT/source).convert('RGBA').resize((1280,720),Image.Resampling.LANCZOS),(c*1280,r*720))
    for f in area['foreground']:
        points=[(round(x),round(y)) for x,y in f['poly']]
        minx=min(x for x,y in points);miny=min(y for x,y in points)
        maxx=max(x for x,y in points)+1;maxy=max(y for x,y in points)+1
        box=(round(f['x'])+minx,round(f['y'])+miny,round(f['x'])+maxx,round(f['y'])+maxy)
        crop=bg.crop(box)
        alpha=Image.new('L',crop.size)
        ImageDraw.Draw(alpha).polygon([(x-minx,y-miny) for x,y in points],fill=255)
        crop.putalpha(alpha)
        crop.save(ROOT/f['path'],optimize=True)
    print(area['id'],w,h,'walk mask and',len(area['foreground']),'registered overlays')

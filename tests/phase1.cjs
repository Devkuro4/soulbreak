/* Phase 1 geometry, camera, movement and resource lifecycle; no browser required. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const {harness,old}=require('./phase0.cjs'),config=require('../world-config.js');
// Read the actual shipped 8-bit grayscale PNGs, including PNG row filters.
function maskPNG(file){
 const b=fs.readFileSync(path.join(__dirname,'..',file));let offset=8,w,h,parts=[];
 while(offset<b.length){const n=b.readUInt32BE(offset),tag=b.toString('ascii',offset+4,offset+8),data=b.subarray(offset+8,offset+8+n);if(tag==='IHDR'){w=data.readUInt32BE(0);h=data.readUInt32BE(4);assert.equal(data[8],8);assert.equal(data[9],0);assert.equal(data[12],0)}if(tag==='IDAT')parts.push(data);offset+=12+n}
 const raw=zlib.inflateSync(Buffer.concat(parts)),out=new Uint8Array(w*h);
 const paeth=(a,b,c)=>{let p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c};
 for(let y=0;y<h;y++){let f=raw[y*(w+1)];for(let x=0;x<w;x++){let i=y*w+x,a=x?out[i-1]:0,b=y?out[i-w]:0,c=x&&y?out[i-w-1]:0;out[i]=raw[y*(w+1)+x+1]+([0,a,b,Math.floor((a+b)/2),paeth(a,b,c)][f])}}
 return {w,h,out};
}
const masks=Object.fromEntries(Object.values(config.AREAS).map(a=>[a.id,maskPNG(a.mask)]));
let h=harness();h.run('adventure()');const t=h.env.auditTest;
for(const a of Object.values(config.AREAS)){
 const m=masks[a.id];assert.equal(m.w,a.width);assert.equal(m.h,a.height);
 t.resetArea(a.id,...a.spawn);
 for(const mask of [null,m.out]){
  t.setMask(mask);
  for(const n of a.entities){assert(t.allowed(n.x,n.y),a.id+' '+n.key+' blocked');assert(t.planRoute(...a.spawn,n.x,n.y),a.id+' '+n.key+' unreachable')}
  assert(t.allowed(...a.spawn));assert(!t.allowed(-1,30));assert(!t.allowed(a.width,0));assert(!t.allowed(0,a.height));
 }
}
t.resetArea('haven',...config.AREAS.haven.spawn);t.setMask(masks.haven.out);
const ap=(x,y)=>[x*3840/1672,y*2160/941];
assert.equal(t.maskValue(...ap(836,369)),0);assert.equal(t.maskValue(...ap(677,350)),128);assert.equal(t.maskValue(...ap(800,500)),255);
for(const area of Object.values(config.AREAS)){for(const zoom of [.5,1,1.1,2])for(const x of [-10000,0,800,9000]){const c=t.clampCamera({x,y:x,zoom},area);assert(c.x>=0&&c.y>=0);assert(c.x+1280/c.zoom<=area.width+1e-8);assert(c.y+720/c.zoom<=area.height+1e-8)}}
const c={x:1700,y:910,zoom:1.08};
for(const [width,height] of [[1280,720],[640,360],[400,900],[1920,900]]){const rect={width,height,left:25,top:50};const world={x:2100,y:1200},p=t.worldToScreen(world.x,world.y,c),s=Math.min(width/1280,height/720);const result=t.pointerToWorld(rect.left+(width-1280*s)/2+p.x*s,rect.top+(height-720*s)/2+p.y*s,rect,c);assert(Math.abs(result.x-world.x)<1e-8);assert(Math.abs(result.y-world.y)<1e-8);const inv=t.screenToWorld(p.x,p.y,c);assert(Math.abs(inv.x-world.x)<1e-8);if(width/height<1280/720)assert.equal(t.pointerToWorld(rect.left+width/2,rect.top+1,rect,c),null)}
// Actual pointer handler after scrolling; use a blank outer tile to avoid NPC clicking.
t.resetArea('haven',2900,1100);t.setMask(masks.haven.out);t.followCamera(1);assert(t.camera.x>1280);const dest=[3100,1130],screen=t.worldToScreen(...dest);
h.el('awMap').onpointerdown({clientX:screen.x,clientY:screen.y});assert(t.target);
for(let i=0;i<1600&&t.target;i++){t.move(.016);t.followCamera(.016);assert(t.allowed(t.hero.x,t.hero.y))}
assert(Math.hypot(t.hero.x-dest[0],t.hero.y-dest[1])<1,'pointer did not land on clicked world point');
// Border recovery and movement away from an invalid saved position.
t.resetArea('haven',-300,-300);assert(t.allowed(t.hero.x,t.hero.y));assert(t.setTarget(1530,1230));for(let i=0;i<2000&&t.target;i++)t.move(.016);assert(t.allowed(t.hero.x,t.hero.y));
// Resource entries must remain bounded and be released on 20 area transitions.
t.resetArea('haven',...config.AREAS.haven.spawn);
const sizes={};for(let i=0;i<20;i++){const origin=t.area.id,exit=t.area.exits[0],n=t.points.find(n=>n.key===exit.key);h.advanceTime(1000);t.areaExit(n);h.flush();assert.equal(t.area.id,exit.to);assert.equal(t.hero.x,exit.spawn[0]);assert.equal(t.hero.y,exit.spawn[1]);const saved=JSON.parse(h.store['soulbreak-v1']).animeAdventure;assert.equal(saved.areaId,exit.to);assert.equal(saved.x,t.hero.x);assert.equal(saved.y,t.hero.y);assert(t.cache.size<=15);if(sizes[t.area.id]!==undefined)assert.equal(t.cache.size,sizes[t.area.id]);sizes[t.area.id]=t.cache.size;t.areaExit(t.points.find(n=>n.key===t.area.exits[0].key));assert.equal(t.area.id,exit.to);assert.equal(h.timers.size,0);assert.notEqual(origin,t.area.id)}
// Reopen an already migrated save: no repeat coordinate translation.
h=harness(JSON.parse(h.store['soulbreak-v1']));h.run('adventure()');assert.equal(h.env.auditTest.a.worldVersion,2);assert.equal(h.env.auditTest.hero.x,config.AREAS.terrace.exits[0].spawn[0]);assert.equal(h.env.auditTest.hero.y,config.AREAS.terrace.exits[0].spawn[1]);
// Daily interactables and gradual day/night tint.
const state=h.env.auditTest.a;h.run('auditTest.a.time=420');assert.equal(h.env.auditTest.dayDarkness(),.5);
h.run('auditTest.a.time=1140');assert.equal(h.env.auditTest.dayDarkness(),.5);
let ore=state.ore;h.run('auditTest.interact(auditTest.points.find(n=>n.key==="well"));auditTest.closeDialog();auditTest.interact(auditTest.points.find(n=>n.key==="well"));auditTest.closeDialog()');assert.equal(state.ore,ore+config.fx.wellOre);
state.vigor=50;h.run('auditTest.interact(auditTest.points.find(n=>n.key==="cherry"));auditTest.closeDialog();auditTest.interact(auditTest.points.find(n=>n.key==="cherry"));auditTest.closeDialog()');assert.equal(state.vigor,50+config.fx.cherryVigor);
console.log('PASS Phase 1 daily rewards: well and cherry tree once per simulated day; midpoint dawn and dusk tint.');
console.log('PASS Phase 1: all area entities reachable on fallback and shipped PNG masks; obstacle/slow/bounds samples; camera clamps and scaled/letterboxed coordinate round trips; scrolled click walking; invalid border recovery; 20 exits with saved positions, loop guard and bounded resource entries; migration idempotence.');

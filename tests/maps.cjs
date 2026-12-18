/* Full-world traversal and discovery regressions. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {harness}=require('./phase0.cjs'),config=require('../world-config.js');
for(const a of Object.values(config.AREAS))for(const file of Object.values(a.tiles)){
 const b=fs.readFileSync(path.join(__dirname,'..',file));assert.equal(b.toString('ascii',0,4),'RIFF',file);assert.equal(b.toString('ascii',8,12),'WEBP',file)
}
const h=harness();h.run('adventure()');const t=h.env.auditTest;
assert.equal(t.areaRoute('terrace','forest'),null);
t.routeTo('forest','forestCrystal');assert.equal(t.crossDestination,null);
t.a.floorsCleared=[1];
assert.equal(t.areaRoute('terrace','forest').map(x=>x.key).join(','),'lower,road,forestTrail');
assert.equal(t.areaRoute('forest','terrace').map(x=>x.key).join(','),'forestHome,upper');
t.resetArea('terrace',...config.AREAS.terrace.spawn);t.routeTo('forest','forestCrystal');
for(let i=0;i<2500;i++){
 h.advanceTime(50);t.draw(h.env.performance.now());h.flush();
 assert(t.allowed(t.hero.x,t.hero.y),'travel stepped off walkable ground');
 if(t.a.discoveredLandmarks.includes('forest:forestCrystal'))break;
}
assert.equal(t.area.id,'forest');assert(t.a.discoveredLandmarks.includes('forest:forestCrystal'));
assert.equal(t.crossDestination,null);
const saved=JSON.parse(h.store['soulbreak-v1']).animeAdventure;
assert.equal(saved.areaId,'forest');assert(saved.discoveredLandmarks.includes('forest:forestCrystal'));
assert(Math.hypot(saved.x-845,saved.y-245)<85);
t.closeDialog();t.routeTo('haven','guild');
for(let i=0;i<2500;i++){h.advanceTime(50);t.draw(h.env.performance.now());h.flush();if(t.area.id==='haven'&&!t.target&&!t.crossDestination)break;}
assert.equal(t.area.id,'haven');assert.equal(t.crossDestination,null);assert(!t.target);
console.log('PASS World maps: all shipped tiles present, locked floor paths, automatic three-passage walking route and return, walkable steps, persisted landmark discovery and position.');

/* Regression: even small walking steps immediately move the follow camera. */
const assert=require('node:assert/strict'),{harness}=require('./phase0.cjs'),cfg=require('../world-config.js');
const h=harness();h.run('adventure()');const t=h.env.auditTest;
const ap=(x,y)=>[x*3840/1672,y*2160/941];
t.resetArea('haven',...ap(810,505));
assert.equal(t.camera.x,t.hero.x-640);assert.equal(t.camera.y,t.hero.y-360);
const start={x:t.hero.x,y:t.hero.y,cx:t.camera.x,cy:t.camera.y};
h.event('keydown','ArrowRight');t.move(.05);t.followCamera(.05);h.event('keyup','ArrowRight');
assert(t.hero.x>start.x);assert(t.camera.x>start.cx,'camera did not respond to first walking frame');
const x=t.camera.x;h.event('keydown','ArrowDown');for(let i=0;i<20;i++){t.move(.016);t.followCamera(.016)}h.event('keyup','ArrowDown');
assert(t.hero.y>start.y);assert(t.camera.y>start.cy,'camera did not track vertical walking');assert(t.camera.x>=x);
for(let i=0;i<180;i++){t.move(.016);t.followCamera(.016)}
assert(Math.abs(t.worldToScreen(t.hero.x,t.hero.y).x-640)<.1);
assert(Math.abs(t.worldToScreen(t.hero.x,t.hero.y).y-360)<.1);
// Snap on reduced motion and keep bounds in each area.
t.a.worldPrefs.reduceMotion=true;
for(const a of Object.values(cfg.AREAS)){
 t.resetArea(a.id,...a.spawn);assert(t.camera.x>=0&&t.camera.y>=0);
 if(a.width===1280)assert(t.camera.zoom>1);
 const left=t.camera.x;t.hero.x=a.width-1;t.hero.y=a.height-1;t.followCamera(.016);
 assert(t.camera.x>=left);
 assert(Math.abs(t.camera.x-(a.width-1280/t.camera.zoom))<1e-8);
 assert(Math.abs(t.camera.y-(a.height-720/t.camera.zoom))<1e-8);
}
// All nine Haven base tiles must use the same atlas naming, including the center.
assert.equal(Object.keys(cfg.AREAS.haven.tiles).length,9);
for(let r=0;r<3;r++)for(let c=0;c<3;c++)assert.equal(cfg.AREAS.haven.tiles[r+','+c],`assets/areas/haven/base-r${r}-c${c}.webp`);
console.log('PASS Continuous atlas and camera: first-frame horizontal follow, vertical follow, centered settle, reduced-motion snap, small-area zoom, clamped edges and all nine atlas tiles.');

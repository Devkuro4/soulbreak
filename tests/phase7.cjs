const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{harness}=require('./phase0.cjs');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),bridge=fs.readFileSync(path.join(root,'anime-adventure.js'),'utf8');
assert(Buffer.byteLength(html)<150000);assert(!html.includes('data:image/png;base64,'));
const win={};vm.runInNewContext(fs.readFileSync(path.join(root,'assets/sprites/fallback.js'),'utf8'),{window:win});
for(let i=0;i<2;i++){const data=Buffer.from(win.SOULBREAK_SPRITE_FALLBACK[i].split(',')[1],'base64');assert(data.equals(fs.readFileSync(path.join(root,'assets/sprites/fighter-'+i+'.png'))));assert(html.includes('assets/sprites/fighter-'+i+'.png'))}
assert(!/(?:^|;)\s*(view|launch|scene|resolveBattle|advanceBattle|home|awaken|persist|pollPad|setupTower)\s*=\s*function/m.test(bridge));
const h=harness();h.run('launch("arcade")');assert.equal(h.env.SOULBREAK_ENGINE.getPlayer().id,h.run('p.id'));assert.equal(h.env.SOULBREAK_ENGINE.getEnemy().id,h.run('b.id'));assert.equal(h.env.SOULBREAK_ENGINE.getMode(),'arcade');
for(const key of ['beforeView','onBattleStart','onBattleEnd','onLaunch','onAdvance','onHome','drawScene'])assert.equal(typeof h.env.SOULBREAK_HOOKS[key],'function');
console.log('PASS Phase 7: original PNG byte-identical external assets and local base64 fallback, compact HTML, named hooks and engine accessors; legacy mode launch remains intact.');

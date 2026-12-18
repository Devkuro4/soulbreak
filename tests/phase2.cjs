/* Phase 2: MMO presentation, settings migration and existing action integration. */
const assert=require('node:assert/strict'),{harness,old}=require('./phase0.cjs'),config=require('../world-config.js');
let h=harness(),t=h.env.auditTest;
h.run('adventure()');assert.equal(t.a.schemaVersion,6);assert.equal(t.a.worldPrefs.opacity,config.ui.opacityDefault);assert.equal(h.el('awParty').hidden,true);
// HUD uses exactly the same starting HP and energy as the ordinary arena.
t.a.vigor=63;t.a.guide=true;t.a.tonics=1;t.updateMMOHUD();const stats=t.hudStats();
assert.equal(h.el('awHP').value,stats.hp);assert.equal(h.el('awHP').max,stats.max);assert.equal(h.el('awSoul').value,50);assert.equal(h.el('awParty').hidden,false);assert.equal(h.el('awRowanHP').value,100);
t.a.talked=true;t.visit('slime');h.el('awConfirm').onclick();h.flush();assert.equal(h.run('p.hp'),stats.hp);assert.equal(h.run('p.maxHp'),stats.max);assert.equal(h.run('p.energy'),stats.soul);
h.run('p.hp=0;resolveBattle();advanceBattle()');h.flush();assert(t.screen);
assert.equal(h.el('awHP').value,t.hudStats().hp);
assert.equal(t.tagKind({type:'enemy',key:'guardian'}),'boss');assert.equal(t.tagKind({type:'enemy',key:'slime'}),'hostile');assert.equal(t.tagKind({type:'ambient',key:'flower'}),'friendly');assert.equal(t.tagKind({type:'service',key:'guild'}),'quest');
for(const area of Object.values(config.AREAS)){const p=t.minimapPoint(0,0,area),q=t.minimapPoint(area.width,area.height,area);assert(p.x>=0&&p.y>=0&&q.x<=config.ui.mapW&&q.y<=config.ui.mapH);assert(q.x>p.x&&q.y>p.y)}
t.drawMinimap();
// All seven tabs share the existing dialog/actions; M and Escape safely release input.
h.event('keydown','m');assert.equal(t.menuTab,'Status');assert(h.el('awServiceRows').innerHTML.includes('Open Fighters'));
for(const tab of ['Skills','Items','Equipment','Map','Quests','Settings','Status']){h.el('awTab'+tab).onclick();assert.equal(t.menuTab,tab);assert(h.el('awServiceRows').innerHTML.length>0)}
h.event('keydown','Escape');assert.equal(t.menuTab,'');assert(h.el('awService').hidden);h.event('keydown','ArrowRight');assert(t.held.arrowright);h.event('keydown','m');assert(!t.held.arrowright);h.event('keydown','m',undefined,true);assert.equal(t.menuTab,'Status');h.event('keydown','m');assert.equal(t.menuTab,'');
// Actual Items action and Equipment/Quests contents retain earlier functionality.
t.a.rations=1;t.a.vigor=35;t.openMenu('Items');t.serviceAt(1);assert.equal(t.a.rations,0);assert.equal(t.a.vigor,65);assert.equal(t.menuTab,'Items');t.openMenu('Equipment');assert(h.el('awServiceRows').innerHTML.includes('Weapon'));t.openMenu('Quests');assert(h.el('awServiceRows').innerHTML.includes('Cleanse the village'));t.closeService();
// Map route remains wired to actual clickable locations.
h.el('awMiniButton').onclick();assert.equal(t.menuTab,'Map');assert(h.el('awServiceRows').innerHTML.includes('Upper terrace'));t.closeService();
// Accessibility settings, preference persistence and reduced-motion priority.
t.openMenu('Settings');t.changePreference('shake',false);t.changePreference('flash',false);assert.equal(h.env.SOULBREAK_A11Y.shake,false);assert.equal(h.env.SOULBREAK_A11Y.flash,false);t.changePreference('shake',true);t.changePreference('reduceMotion',true);assert.equal(h.env.SOULBREAK_A11Y.shake,false);t.changePreference('opacity',.72);t.closeService();let saved=JSON.parse(h.store['soulbreak-v1']);assert.equal(saved.animeAdventure.worldPrefs.opacity,.72);assert.equal(saved.animeAdventure.worldPrefs.reduceMotion,true);
// System events derive from real XP/quest/recruit state, not invented rewards.
h=harness(old);t=h.env.auditTest;h.run('adventure()');t.a.guide=false;t.persistWorld();t.a.guide=true;t.persistWorld();assert(t.log.some(e=>e.line==='Rowan joined your party'));
h.run('grant(save.team[0],40);auditTest.persistWorld()');assert(t.log.some(e=>e.line==='Gained 40 XP'));t.a.quests.frontier='active';t.persistWorld();assert(t.log.some(e=>e.line.includes('Quest updated')));
for(let i=0;i<10;i++)t.systemEvent('Test '+i);assert.equal(t.log.length,config.ui.logLimit);h.advanceTime(config.ui.logLifeMs+1);t.renderSystemLog();assert.equal(t.log.length,0);assert(h.el('awLog').hidden);
t.openMenu('Settings');t.changePreference('systemLog',false);t.systemEvent('hidden');assert.equal(t.log.length,0);t.closeService();
// Prior v2 world coordinates are not migrated twice; corrupt preference values normalize.
saved.animeAdventure.schemaVersion=2;saved.animeAdventure.worldPrefs={opacity:'bad',systemLog:'bad',futureOption:42};let x=saved.animeAdventure.x,y=saved.animeAdventure.y;
h=harness(saved);t=h.env.auditTest;h.run('adventure()');assert.equal(t.a.schemaVersion,6);assert.equal(t.hero.x,x);assert.equal(t.hero.y,y);assert.equal(t.a.worldPrefs.opacity,config.ui.opacityDefault);assert.equal(t.a.worldPrefs.systemLog,true);assert.equal(t.a.worldPrefs.futureOption,42);
console.log('PASS Phase 2: projected HP/soul match real arena, companion panel, four name-tag categories, minimap bounds, seven menu tabs and keyboard close/release, Items action, Map/Quests/Equipment, persisted accessibility/opacity settings, bounded expiring optional system log and v2 migration.');

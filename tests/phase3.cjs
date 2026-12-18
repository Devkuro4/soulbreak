const assert=require('node:assert/strict'),{harness,old}=require('./phase0.cjs'),cfg=require('../world-config.js');
let h=harness(old),t=h.env.auditTest;h.run('adventure()');
assert(cfg.AREAS.haven.safe);assert(!cfg.AREAS.haven.entities.some(n=>n.type==='enemy'));assert(!cfg.AREAS.outskirts.safe);assert.equal(cfg.AREAS.forest.entities.filter(n=>n.type==='enemy').length,4);
t.floorSelect();t.serviceAt(1);h.flush();assert.equal(t.area.id,'haven');t.closeService();
t.visit('guardian');assert.equal(t.pending,null);h.el('awConfirm').onclick();
function fight(key){t.visit(key);h.el('awConfirm').onclick();h.flush();h.run('for(let i=0;i<3&&mode==="fight";i++){b.hp=0;resolveBattle()}advanceBattle()');h.flush()}
fight('scout');fight('guardian');assert(t.a.floorsCleared.includes(1));assert(t.a.bossesDefeated.includes('guardian'));
t.floorSelect();t.serviceAt(1);h.flush();assert.equal(t.area.id,'forest');assert.equal(JSON.parse(h.store['soulbreak-v1']).animeAdventure.areaId,'forest');
t.visit('forestBoss');assert.equal(t.pending,null);h.el('awConfirm').onclick();for(const key of ['forestWisp','forestHunter','forestGolem','forestBoss'])fight(key);assert(t.a.floorsCleared.includes(2));assert(t.a.bossesDefeated.includes('forestBoss'));
t.bountyBoard();t.serviceAt(0);assert(t.a.bounties.active);t.closeService();t.huntBounty();h.el('awConfirm').onclick();h.flush();h.run('for(let i=0;i<3&&mode==="fight";i++){b.hp=0;resolveBattle()}advanceBattle()');h.flush();assert.equal(t.a.bounties.active.status,'ready');t.bountyBoard();let credits=h.run('save.credits');t.serviceAt(0);assert.equal(t.a.bounties.claimedTotal,1);assert(h.run('save.credits')-credits<=cfg.progression.bountyCreditCap);t.a.bounties.claimedTotal=cfg.progression.bountyLifetimeMax;t.serviceAt(0);assert.equal(t.a.bounties.active,null);
console.log('PASS Phase 3: safe town, floor locks, four forest encounters and boss gate, teleport/save location, floor clear persistence, bounded bounty payout.');

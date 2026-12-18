const assert=require('node:assert/strict'),{harness,old}=require('./phase0.cjs'),cfg=require('../world-config.js');
let h=harness(old),t=h.env.auditTest;h.run('adventure();auditTest.visit("scout")');h.el('awConfirm').onclick();h.flush();
h.run('p.energy=100;attack(p,"light")');assert.equal(t.a.skillProgress[h.run('p.id')].light,1);let energy=h.run('p.energy');h.run('p.cool=p.attack=0;attack(p,"light")');assert.equal(t.a.skillProgress[h.run('p.id')].light,1);assert.equal(h.run('p.energy'),energy);
h.run('window.SOULBREAK_HOOKS.onParry(p,b)');assert.equal(h.run('window.SOULBREAK_HOOKS.modifyDamage(p,b,10)'),12);assert.equal(h.run('window.SOULBREAK_HOOKS.modifyDamage(p,b,10)'),10);
let gold=h.run('save.credits');h.run('p.hp=0;resolveBattle();advanceBattle()');h.flush();assert.equal(h.run('save.credits'),gold);assert.equal(t.a.hardcore,false);
t.a.hardcore=true;t.visit('scout');h.el('awConfirm').onclick();h.flush();h.run('p.hp=0;resolveBattle();advanceBattle()');h.flush();assert.equal(h.run('save.credits'),gold-Math.min(cfg.skills.hardcoreGoldCap,Math.floor(gold*cfg.skills.hardcoreGoldRate)));
assert.equal(JSON.parse(h.store['soulbreak-v1']).animeAdventure.hardcore,true);
console.log('PASS Phase 4: accepted attack skill proficiency, cooldown with base strike retained, one-use parry bonus, normal defeat without gold loss, opt-in capped Hardcore loss.');

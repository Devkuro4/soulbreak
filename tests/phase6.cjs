const assert=require('node:assert/strict'),{harness}=require('./phase0.cjs');
let h=harness(),t=h.env.auditTest;h.run('adventure()');t.setAudio('volume',.25);assert.equal(h.env.SOULBREAK_AUDIO.volume,.25);t.setAudio('mute',true);assert(h.run('muted'));t.audioCue('step');assert.equal(h.run('sponsorSound.size'),0);
const saved=JSON.parse(h.store['soulbreak-v1']);h=harness(saved);t=h.env.auditTest;h.run('adventure()');assert(h.run('muted'));assert.equal(h.env.SOULBREAK_AUDIO.volume,.25);t.setAudio('mute',false);t.audioCue('step');assert(h.run('sponsorSound.has("assets/sponsor/step.mp3")'));assert.equal(h.run('sponsorSound.get("assets/sponsor/step.mp3").volume'),.25);
console.log('PASS Phase 6: volume/mute persistence, muted cue suppression and optional local MP3 path/volume.');

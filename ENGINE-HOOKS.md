# Engine integration
The inline fighting engine remains in index.html. Its optional hook
registry is window.SOULBREAK_HOOKS. If absent, original engine behavior
runs. Bridge registration is in anime-adventure.js; no replacement of
view, launch, scene, resolveBattle, advanceBattle, home, awaken, persist,
pollPad or setupTower functions is required.

- beforePersist(): false blocks write; afterPersist() verifies storage.
- beforeView(id): save/cleanup village, invalidate obsolete transition.
- beforePollPad(), beforeTower(): false means handled/abort validation.
- onLaunch(mode), onHome(), onAdvance(): true means handled.
- onBattleStart(player, enemy, mode): resets presentation state. Adventure
  setup subsequently applies existing encounter configuration.
- onBattleEnd(): true means handled, including rounds and single payout;
  false falls through to the original mode's settlement.
- drawScene(): true means custom local arena drawn; otherwise original.
- onMove(fighter,key): after accepted base attack/awaken.
- onAwaken(fighter): apply existing adventure oaths.
- onParry(defender,attacker), modifyDamage(attacker,defender,damage):
  adventure-only stagger reward.
- onImpact(attacker,defender,damage): adventure presentation.
- holdSimulation(now), holdResolution(now): adventure intro/KO hold.
- arenaTransform(context): true means custom camera applied; arenaHUD()
  is then drawn in screen space. afterArenaDraw(now): cinematic/result.
- setMute(value): persist original mute toggle.
window.SOULBREAK_ENGINE.getPlayer(), getEnemy(), getMode(): read current
objects/mode; callers should not cache fighter objects across new rounds.

Gameplay state is still shared with the inline engine's existing variables
for compatibility; this is a seam, not a complete module decomposition.
The engine must load before the adventure bridge; world-config.js defines
content/tuning. No runtime bundler, server API, or dependency necessary.

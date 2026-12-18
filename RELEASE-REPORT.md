# SOULBREAK — Phase 3–7 release QA
**Release candidate.** Phase 0–2 reports included. The owner authorized
working through all remaining checkpoints. All gameplay art is existing
original/user project art or labeled placeholders; no third-party anime
or fighting-game names/characters/UI/music were added.

## Phase 3 — World structure
**Changes:** world-config.js AREAS/floors/progression adds Outer Ward and
Whispering Forest, three ordinary forest encounters + boss, safe zones;
anime-adventure.js migrateAdventure/travelArea/areaExit/floorSelect/
bountyBoard/huntBounty/questDefs/resolveBattle/interact/guideMap/updateQuest.
The original corruption encounters move outside town, preserving IDs,
quests and cleared flags. Return crystal and Eastern Gate floor selector.
Two forest contracts. One active randomized bounty, at most two payouts
per simulated day and 20 per save, low capped level-scaled gold/XP.
Floor 3 unlocks as an explicitly unbuilt content slot after Floor 2.
Both new areas have shipped walk masks and placeholder tile rendering.
**Save:** schema 4 adds floorsCleared, bossesDefeated, bounties; converts
prior Warden clear to Floor 1 completion; area positions retain world v2.
**Test:** phase3.cjs tests safety, floor locks/boss gates, teleport/save,
bounty cap. Phase 1 checks decode actual masks and reach all new entities.
Earlier tests use real repositioning into the new areas rather than
assuming the three enemies remain in town.
**Choice:** separate area via a trail rather than reauthoring Haven art;
floor 3 is not presented as playable.

## Phase 4 — Skills and progression
**Changes:** world-config.js skills; anime-adventure.js skillMove/
skillUses/skillProficiency/skillsMenu/skillHotbar/rarity/equipmentMenu/
worldSettings; index.html accepted move/parry/damage hooks. Five original
skill names, levels, cooldown, extra optional soul cost on light/heavy;
base moves always work subject to original engine conditions. Special,
awaken, ultimate use their existing costs. Skill trigger spark and
proficiency count. Parry opens a configured 100-frame window for one
unguarded +20% hit. Weapon/armor rarities reflect existing upgrade
levels. Charm is cosmetic; not a new damage modifier. Hardcore defaults
off, caps defeat gold loss at 20 or 10% of credits, whichever is smaller.
**Save:** schema 5 skillProgress per fighter, equipment charm and hardcore.
**Test:** phase4.cjs accepted use/cooldown, one-use parry modifier and
normal vs hardcore capped loss.
**Choice:** reuse actual move system, no alternate controls or full
skill tree. Skill trigger is additive; balance changes limited to optional
skill soul spend and requested parry damage boost.

## Phase 5 — Arena presentation
**Changes:** world-config.js cinema; anime-adventure.js startCinema/
advanceCinema/skipCinema/continueRound/finishCinema/arenaCamera and
arena hooks; CSS rift; engine frame gets render and simulation hook seams.
Original Warden and forest boss now best-of-three; regular and training
one round. Rounds reset to configured initial player/enemy stats including
HP/soul. Tonics spent once at match entry; first-to-two rewards only once.
Rift effect, VS, round/fight overlays, warning, portraits, wide top bars,
round wins, bottom soul meters/hotkey cooldown, combo damage numbers,
heavy hit-stop, final-blow hold (a short freeze instead of full slow-
motion simulation), stylized soul shatter and +15 credits/+1 ore first
boss clear, result deltas and exact return. Forest/Heartwood use marked
different Tower placeholders; Warden uses shrine; optional slots supplied.
Reduced motion disables extra hit-stop, cinematic zoom, shake/flashes;
original normal hit-stop remains. Flash/shake toggles gate rift effect.
**Save:** no additional schema fields. Rounds are transient.
**Test:** phase5.cjs cinematic skip, freeze, two wins/one reward, tonic
consumption once, finisher, exact return, camera clamps/reduced motion.
Earlier boss test helpers execute the required match rounds.
**Choice:** brief time-based holds and use current arena renderer rather
than introduce a second combat physics clock. No gore.

## Phase 6 — Audio
**Changes:** world-config.js audio values; anime-adventure.js applyAudio/
audioCue/ambientAudio/setAudio; index.html sound/localAudio/mute hook;
assets/sponsor/manifest.json local optional path list. Local synth always
available; supplied MP3s layer onto the synth. Night is intermittent
notes, not a composed ambient track. No audio downloaded/generated.
**Save:** schema 6 adds audioPrefs volume and mute.
**Test:** phase6.cjs persistence, muted suppression, MP3 path and volume.
**Choice:** WebAudio fallback instead of adding dependencies or external
accounts. Drop-in MP3s remain optional.

## Phase 7 — Structure and shipping
**Changes:** index.html hook dispatch and SOULBREAK_ENGINE accessors;
anime-adventure.js hooks.{beforePersist,afterPersist,beforeView,
beforePollPad,beforeTower,onLaunch,onBattleStart,onBattleEnd,onAdvance,
onHome,onAwaken,drawScene} plus move/render hooks. Original inline engine
remains, with explicit seam rather than assignment overrides. See
ENGINE-HOOKS.md. Existing shared variables still used for compatibility.
Extracted original two PNG sheets into assets/sprites/fighter-{0,1}.png,
with lazy local base64 fallback.js. index.html is now ~64 KB (from
6.93 MB); total unpacked assets grow due to retaining fallback. Same
original image bytes. No changes to legacy/. README, ASSET-PROMPTS,
CHANGELOG and test logs included.
**Save:** schema stays 6; no new field needed.
**Test:** phase7.cjs verifies extracted bytes, fallback, no original
function assignment overrides, engine accessors, and original Arcade.
**Choice:** preserve original engine and use minimal hook calls instead
of replacing it with a new module architecture.

## Manual playtest
Extract complete ZIP and open index.html (or run python -m http.server
8000 from extracted directory and visit http://localhost:8000).
Use same origin as prior saves. Enter Haven, M opens menu. Accept contracts
and use trail, defeat Floor 1 wards/Warden, return/claim, enter Forest
from gate crystal, defeat Forest's three enemies/boss, verify floor clear.
Use bounties, equipment and skills; test Hardcore only on disposable save
if desired. Confirm Enter skips scenes, two boss wins settle only once,
result return matches exact saved position. Toggle reduced motion,
shake/flash, mute and volume and reload. Try mobile and original modes.
Run node tests/smoke.cjs locally. See PHASE-VERIFICATION.txt for exact
smoke logs at checkpoints. All automated tests pass.

## Limits and assets outstanding
- No real browser visual, touch, real heap or audio-listening playtest
  performed. Tests use mocked browser APIs; no Chromium executable was
  available previously in this workspace. Rendering, feel and balancing
  need owner playtesting. A correct automated state test is not visual QA.
- Original painted plaza and terrace are supplied; eight unfinished Haven
  exterior tiles plus outer ward and forest are clearly labeled grids.
  Final forest, Warden and Heartwood arena images are optional slots, with
  existing arena images as placeholders. ASSET-PROMPTS.txt has file names,
  sizes, layout, masks and all drop-in audio filenames.
- Floor 3 is unlocked but not playable content. Rowan remains support-only.
  No independent damageable party simulation, charm is cosmetic.
- The boss final blow is a short hold, not a true time-dilated physics
  simulation. New skill sparks and presentation are simple engine effects,
  not custom full-animation assets. Arena cinematic art is provisional.
- The current local fallback file retains original base64 data: file
  opening relies on standard local browser asset access; HTTP serving
  recommended. No external network calls.
- New mechanics intentionally change adventure-only boss rounds, optional
  skill soul cost, stagger bonus, first-clear boss bonus and Hardcore.
  Existing legacy modes do not use these hooks. Normal mode still uses
  prior vigor recovery rules, not gold or gear loss.

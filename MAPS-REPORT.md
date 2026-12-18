# SOULBREAK — World exploration update
## Scope
Original anime-style full-dive fantasy world: safe settlement, guarded
field routes, floor unlocks and checkpoints. No franchise artwork, names,
characters or layouts were copied. This is a local single-player game
with simulated MMO presentation, not an online multiplayer service.

## Changes
- assets/areas/haven: eight 1280x720 exterior paintings replace grid
  placeholders. Existing center plaza and upper terrace preserved.
- assets/areas/outskirts and forest: new 1280x720 painted environments.
- world-config.js: authored walkable street corridors, district landmarks,
  ward/forest clearing geometry, forest passage and return portal. Renamed
  Floor 1 “First Light”; area and fighter IDs unchanged.
- anime-adventure.js: areaRoute, routeTo, continueWorldRoute, travelArea,
  guideMap, inspectObject, migrateAdventure. Saved discoveries are
  additive; multi-area routes use actual exits instead of teleporting.
  Spatial polygon index accelerates file:// collision fallback.
- tools/build_world_assets.py: regenerated shipped masks; clarified output.
- tests/maps.cjs, tests/phase0.cjs, tests/smoke.cjs: full traversal and
  tile-presence checks, locked routes, return trip and saved discovery.
- README.txt, ASSET-PROMPTS.txt, CHANGELOG.md: guide and art production notes.

## Verification
Baseline all-phase smoke test passed. Updated test output follows.
Automated tests exercise the real JS in a mocked DOM, storage, animation
clock and canvas. Phase 1 checks the actual shipped PNG mask samples and
reachability of every area entity. No real-browser or mobile playtest,
audio quality evaluation or actual browser memory profiling was done.
Existing legacy files are unchanged. No combat balance or controls changed.
Existing save schema and area coordinates are retained; newly blocked
positions recover to the nearest walkable point or valid spawn as before.

## Visual caveats and decisions
Painted maps are original generated art, with manually authored roads and
mask geometry. The eight exterior tiles come from one upscaled atlas,
not nine independent generations. This improves continuity between
outer tiles but the original plaza is visibly joined at its perimeter;
art scale and some boundary details differ. Lower-risk choice: keep the
original center artwork, existing NPC positions and saves, rather than
replace all central buildings and re-author them. Outer/forest paths
are approximate hand-authored corridors; painted foreground cutouts
remain limited to the existing plaza/terrace. Dedicated arena art and
optional audio are still pending. Floor 3 is not included; clearing
Whispering Forest completes the current floor progression.

## Smoke output
```text
PASS: engine + map, movement and bounds, NPC dialogue, quest accept/claim and idempotence, ore/gear, daily ration, guide, training, arena gating/transition, gear/guide battle stats, victory/defeat/return position, vigor recovery, consumables, shrine awakening, frontier, shop hours, persisted progress.
PASS Phase 0 lifecycle: 20 village/arena returns, repeated advance ignored, repeated retry key suppressed, listener count unchanged, mock timers drained.
PASS Phase 0: fresh/v1/corrupt migration + unknown fields; recovery backup and blocked storage; focused Cancel/Enter and repeat; stale transition cancellation; visibility, keyboard, gamepad, touch release; original battle launch modes; invalid Tower snapshot retained.
PASS Phase 1 daily rewards: well and cherry tree once per simulated day; midpoint dawn and dusk tint.
PASS Phase 1: all area entities reachable on fallback and shipped PNG masks; obstacle/slow/bounds samples; camera clamps and scaled/letterboxed coordinate round trips; scrolled click walking; invalid border recovery; 20 exits with saved positions, loop guard and bounded resource entries; migration idempotence.
PASS Phase 2: projected HP/soul match real arena, companion panel, four name-tag categories, minimap bounds, seven menu tabs and keyboard close/release, Items action, Map/Quests/Equipment, persisted accessibility/opacity settings, bounded expiring optional system log and v2 migration.
PASS Phase 3: safe town, floor locks, four forest encounters and boss gate, teleport/save location, floor clear persistence, bounded bounty payout.
PASS Phase 4: accepted attack skill proficiency, cooldown with base strike retained, one-use parry bonus, normal defeat without gold loss, opt-in capped Hardcore loss.
PASS Phase 5: skippable versus, simulation freeze, boss two round wins, single reward/bonus, tonic once, finisher/result, exact return and clamped arena zoom.
PASS Phase 6: volume/mute persistence, muted cue suppression and optional local MP3 path/volume.
PASS Phase 7: original PNG byte-identical external assets and local base64 fallback, compact HTML, named hooks and engine accessors; legacy mode launch remains intact.
PASS World maps: all shipped tiles present, locked floor paths, automatic three-passage walking route and return, walkable steps, persisted landmark discovery and position.
```

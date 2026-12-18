# SOULBREAK — Phase 1: Village foundation

## 1. Summary
- Haven is a 3,840 × 2,160 world rendered through a 1,280 × 720 follow camera. The 3 × 3 layout uses the original painted plaza in its middle and labeled test grids for eight unfinished exterior tiles.
- Services move to building approaches: guild to banner hall, Havel to timber house, market to stall, Nessa to inn doorstep, dojo to southeast house, shrine to torii, gate to eastern approach, Elder to well. The western stairs link to a separate illustrated upper terrace. The right stairs and shrine approach are walkable.
- A grayscale walk mask controls movement, with authored polygon fallback, slow stairs, obstacle collision, click pathfinding and world-space target conversion. Foreground alpha cutouts have depth anchors, so feet behind a structure draw behind it and feet in front draw ahead.
- More village life: ambient villagers and Havel's evening presence at the inn, visible corruption patches that glow green after victory, re-routed Mara after cleansing, daily well and cherry actions, lantern lore and guild board. Night tint is gradual; petals, birds, smoke and light flicker are configurable.
- Local service windows are compact, with portrait greetings that vary by time/rank. Journal, Inventory, Fighters, all existing services, contracts and arena encounters retained.
- No combat balance/control change. Arena cinematic/camera and advanced MMO HUD remain later phases.

## 2. Files and functions
- `world-config.js`: shared area data, walk/block regions, entity locations, entrances, lighting, foreground polygons, movement/camera/FX tuning.
- `anime-adventure.js`: `migrateAdventure`, `loadWalkMask`, `polygonValue`, `allowed`, `nearestWalkable`, `clampCamera`, `followCamera`, `worldToScreen`, `screenToWorld`, `pointerToWorld`, `requestImage`, `syncTiles`, `dropResources`, `resetArea`, `areaExit`, `planRoute`, `setTarget`, `walkTo`, `move`, `draw`, `drawTiles`, `drawGround`, `drawForeground`, `drawAtmosphere`, `drawMaskDebug`, `updateNPCs`, `dayDarkness`, `greeting`, `service`, `inspectObject`, `worldSettings`, `guideMap`, `adventure`.
- `anime-adventure.css`: compact service windows, greetings, loading status, focus rings, reduced-motion rule.
- `index.html`: one additional script tag only (shared world config); original fighting engine inline source untouched.
- `assets/areas/`: masks, registered foreground crops, terrace painting. Five original ambient villager sprites under `assets/`. Original art and legacy files unchanged.
- `tools/build_world_assets.py`: regenerate shipped masks/overlays; build tool only, not required to play.
- `tests/smoke.cjs`, `tests/phase0.cjs`, `tests/phase1.cjs`: existing smoke coverage retained; new environment/config and camera/collision/lifecycle tests.
- `README.txt`, `ASSET-PROMPTS.txt`: updated player instructions, tile/crop pipeline, filenames and seams.
- Lower-risk decision: use an extra illustrated area linked by stairs, rather than distorting the existing painted plaza into a single continuous upper terrace. Likewise, use deterministic, hand-authored mask/crop shapes rather than automatic segmentation.

## 3. Save changes
Same original localStorage keys; animeAdventure schemaVersion 2, worldVersion 2, areaId, worldPrefs (ambient, maskDebug, reduceMotion), wellDay and cherryDay. Old plaza-local x/y are translated once by (+1280,+720). Existing progression, quest state, roster and unknown fields are kept. Invalid positions recover to a nearby walkable point or spawn. Normal play accepts the same battle controls as before.

## 4. Verification
Baseline Phase 0 smoke suite passed before the changes. Full post-change output:
```text
PASS: engine + map, movement and bounds, NPC dialogue, quest accept/claim and idempotence, ore/gear, daily ration, guide, training, arena gating/transition, gear/guide battle stats, victory/defeat/return position, vigor recovery, consumables, shrine awakening, frontier, shop hours, persisted progress.
PASS Phase 0 lifecycle: 20 village/arena returns, repeated advance ignored, repeated retry key suppressed, listener count unchanged, mock timers drained.
PASS Phase 0: fresh/v1/corrupt migration + unknown fields; recovery backup and blocked storage; focused Cancel/Enter and repeat; stale transition cancellation; visibility, keyboard, gamepad, touch release; original battle launch modes; invalid Tower snapshot retained.
PASS Phase 1 daily rewards: well and cherry tree once per simulated day; midpoint dawn and dusk tint.
PASS Phase 1: all area entities reachable on fallback and shipped PNG masks; obstacle/slow/bounds samples; camera clamps and scaled/letterboxed coordinate round trips; scrolled click walking; invalid border recovery; 20 exits with saved positions, loop guard and bounded resource entries; migration idempotence.
```

New automated tests decode the actual shipped PNG masks, test every entity's destination from default spawn with both mask and fallback, check a blocked well footprint and slow stairs, camera bounds, letterboxed pointer transforms, actual pointer handler with camera scroll, border recovery, 20 area transitions and spawn persistence, immediate exit guard, bounded cache record count, idempotent save migration, daily reward caps and dawn/dusk values. Regression tests use mocked browser APIs, not a real rendered session.

## 5. Manual playtest
1. Extract full ZIP. Open index.html, preferably use `python -m http.server 8000` and visit http://localhost:8000 on the same origin as your previous saves.
2. Enter Haven, walk with arrows or WASD. Click the ground after the camera scrolls. Try walking into well, inn walls and fences.
3. Visit guild, market, inn, forge, shrine, dojo and gate via Village map. Walk up the northwest stairs, check the terrace board, approach lower stairs and return. Reload on the terrace and check the saved location.
4. Inspect well and cherry tree twice during the same simulated day. Move near corruption, decline an encounter, then win one and inspect restored patch.
5. Enable mask debug in World settings. Toggle ambient and reduced motion. Observe light positions, depth cutouts, service opening/closing and route behavior. Test on mobile and compare day/night.
6. Return to Home and try Tower/Arcade/Wild/Versus/Training. Existing controls remain unchanged.

## 6. Not verified and remaining risks
- No human visual, mobile touch, audio or browser heap playtest in this phase. The 20-transition cache check measures managed references/entries only, not decoded browser memory or actual heap leakage. File-origin canvas reads can be blocked, so polygon fallback remains available.
- Lantern, foreground cutout and building placement are manually aligned approximations; check visually. Ambient NPC patrols are simple waypoint motions, not full independent schedules/animated directional walk sheets.
- No final art for outside extensions; placeholder masks/routes are provisional. Pathfinding is grid-based and narrow future routes may require tuning. No automatic crossing without explicit portal interaction; this avoids accidental repeated transitions.
- The far layer is optional with a procedural fallback; no final parallax painting. Camera zoom is currently fixed at 1× in normal play, though clamps/transforms support zoom. Arena camera, shake/flash settings and cinematic effects are deferred to Phase 5. Weather is decorative only.
- The existing introductory corruption quests remain in Haven to preserve progression; moving them to danger zones belongs in Phase 3. Repeatable randomized contracts are also Phase 3. The board currently opens existing contracts.
- No changes to original engine balance, legacy, audio or original assets. Old saves are migration-tested, but browser storage is origin-specific.

## 7. Art/audio still needed
Eight 1280×720 final exterior tile WebPs; each has ready-to-paste prompt and seam directions in ASSET-PROMPTS.txt. Optional far painting, final masks and foreground cutouts for those tiles after art arrives, optional directional motion sprite sheets. Existing center and terrace art, masks and crops are supplied. Future Forest/floor and boss arenas and optional local sponsor audio remain later phase tasks.

**Checkpoint:** Pause until the user playtests Phase 1 and explicitly approves Phase 2.

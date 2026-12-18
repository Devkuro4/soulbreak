# SOULBREAK — Seamless world and follow-camera correction

## Changes
- Nine Haven base tiles now derive from the same 3840×2160 painting.
  Lossless WebP crops were verified pixel-for-pixel against the atlas.
  Previously the central tile was a different piece of artwork, which
  caused abrupt seams. Original plaza artwork is retained, not rendered.
- world-config.js: authored central plaza, reanchored all NPCs and services,
  rebuilt walkways and stairs, refreshed lights, moved return spawn points,
  and registered foreground overlays from the actual continuous atlas.
- anime-adventure.js: resetCamera centers on the hero immediately;
  followCamera continuously interpolates toward a clamped hero-centered
  target rather than waiting for a large dead zone. Small maps start
  at configurable 1.25x zoom. Reduced motion snaps without interpolation.
- tools/build_world_assets.py now builds foreground crops from the actual
  shipped tile pixels. New walk masks replace prior geometry.
- tests/camera-follow.cjs covers immediate horizontal response, vertical
  movement, centered settling, reduced-motion snapping, small-area zoom,
  edge clamps and nine contiguous tile paths. tests/phase1.cjs now checks
  new obstacle/slow samples and configured return coordinates.

## Decisions and limitations
The lower-risk repair was to keep the 3840×2160 world and existing
area/quest/character IDs, then re-author the city geometry against one
painting rather than warp the old separate plaza into the atlas.
The same old save coordinates are retained if valid; blocked positions
recover using the existing nearest-walkable or spawn fallback.
The atlas is upscaled from the original 1672×941 generated painting.
Walk masks and foreground outlines are manually authored approximations.
Different zones still intentionally use different paintings and fades.
No changes to legacy, combat controls, fighter IDs, balance, or modes.

## Verification
Visual: inspected a composite of the entire continuous atlas with mask and
NPC locations. All nine decoded WebP tiles matched their exact corresponding
atlas slices, pixel-for-pixel. No live browser was available in the build
environment (Chromium launcher exists but executable is absent).
Automated tests run against the actual engine and mocked canvas/UI, not a
real-time browser/mobile playtest. Baseline smoke passed before edits.
Updated smoke output:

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
PASS Continuous atlas and camera: first-frame horizontal follow, vertical follow, centered settle, reduced-motion snap, small-area zoom, clamped edges and all nine atlas tiles.
```

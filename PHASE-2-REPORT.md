# SOULBREAK — Phase 2: MMO interface

## What changed
- Persistent player portrait/name/level and HP, vigor, soul bars. HP and soul are projected for the next **regular** adventure fight, calculated from the engine's fighter profile and current vigor, tonic and guide status. They do not introduce a second health or energy system. Existing boss/training entry rules remain.
- Support party panel appears only after recruiting Captain Rowan. The HP display stays full because Rowan is a support-only guide rather than a damageable combatant. His existing +10% max HP / +10 starting soul bonuses are unchanged.
- Drawn minimap of current area's authored walk regions and obstacles, camera viewport, hero, NPCs, quest markers and gate/stair exits. The map button opens the existing pathfinding guide.
- Floating nearby name labels: white friendly, gold quest, orange hostile, red boss. Mini-map uses the same categories.
- Unified Menu (M or button): Status, Skills, Items, Equipment, Map, Quests, Settings. Fighter roster accessible through Status; Journal is Quests; Inventory split into Items and Equipment; existing ration use shares one function.
- Bounded optional system log derives XP/level/quest/recruitment messages from actual state changes and keeps short-lived system messages. No new reward/currency granted. Current log is session-only.
- Persistent glass opacity, optional ambient life, reduced motion, shake, hit flashes, mask debug and log settings. Mobile layout moves vitals/minimap above the map so they don't cover its walking lanes; menus offer larger wrapped controls with scrollable lists. Keyboard uses M, Escape, Tab and native button activation.
- No changes to movement, fight balance, roster IDs, original modes, art or audio. Floor structure and repeatable contracts remain Phase 3; actual combo skill progression Phase 4; cinematic and arena-camera changes Phase 5.

## Changes by file / function
- anime-adventure.js: migrateAdventure, hudStats, setMeter, updateMMOHUD, tagKind, tagColor, minimapPoint, drawMinimap, systemSnapshot, systemEvent, trackSystemChanges, renderSystemLog, statusMenu, skillsMenu, itemsMenu, equipmentMenu, useRation, openMenu, syncMenuTabs, closeMenuState, changePreference, applyUIPrefs, worldSettings; updateQuest, service, closeService, closeDialog, persistWorld, toast, leave, pointDraw, adventure and keyboard routing integrated.
- anime-adventure.css: glass panels, progress meters, party card, minimap legend, menu tabs, mobile layout, focus and reduced motion rules.
- world-config.js: ui object (colors, map geometry, log refresh/lifetime/cap, opacity options, support HP display).
- index.html: only visual guards added to existing render expressions for shake translation, white hit tint and sprite opacity. No change to update/hit/round logic. Existing rendering cutin remains unchanged.
- tests/phase0.cjs: additive schema assertion and test-only inspection hooks. tests/phase2.cjs: new integration cases. tests/smoke.cjs: loads Phase 2 tests.
- README.txt and ASSET-PROMPTS.txt updated.
- **Lower-risk choice:** reuse existing service windows, quest definitions and route selection rather than maintain a separate duplicated UI/state subsystem. Rowan is displayed as a support-only companion instead of adding damage simulation, which would require modifying the combat engine.

## Save compatibility
animeAdventure.schemaVersion advances to 3. worldVersion stays 2 and no coordinates are translated again. New worldPrefs keys systemLog (boolean), opacity (0.72, 0.88 or 1), shake (boolean) and flash (boolean) are additive. Existing unknown fields preserved; malformed known settings normalized. prefers-reduced-motion sets defaults and overrides the enabled shake/flash flags during render. No new combat progression fields.

## Verification
Baseline Phase 1 test suite passed before edits. After edits, run:
```sh
node tests/smoke.cjs
```
Output:
```text
PASS: engine + map, movement and bounds, NPC dialogue, quest accept/claim and idempotence, ore/gear, daily ration, guide, training, arena gating/transition, gear/guide battle stats, victory/defeat/return position, vigor recovery, consumables, shrine awakening, frontier, shop hours, persisted progress.
PASS Phase 0 lifecycle: 20 village/arena returns, repeated advance ignored, repeated retry key suppressed, listener count unchanged, mock timers drained.
PASS Phase 0: fresh/v1/corrupt migration + unknown fields; recovery backup and blocked storage; focused Cancel/Enter and repeat; stale transition cancellation; visibility, keyboard, gamepad, touch release; original battle launch modes; invalid Tower snapshot retained.
PASS Phase 1 daily rewards: well and cherry tree once per simulated day; midpoint dawn and dusk tint.
PASS Phase 1: all area entities reachable on fallback and shipped PNG masks; obstacle/slow/bounds samples; camera clamps and scaled/letterboxed coordinate round trips; scrolled click walking; invalid border recovery; 20 exits with saved positions, loop guard and bounded resource entries; migration idempotence.
PASS Phase 2: projected HP/soul match real arena, companion panel, four name-tag categories, minimap bounds, seven menu tabs and keyboard close/release, Items action, Map/Quests/Equipment, persisted accessibility/opacity settings, bounded expiring optional system log and v2 migration.
```

New checks: HUD projection equals actual normal arena HP/energy with gear/Rowan/tonic state; guide panel; four tag categories; map transforms across both areas; all seven tab selections; M repeat/Escape and held-key release; actual ration use; map and quest content; settings saved, reduced motion priority; real XP/quest/recruit log changes, bounded log, expiry and disable; corrupted v2 prefs normalize without repeat world migration. Legacy and assets directories matched Phase 1 byte-for-byte.

## Manual playtest
1. Extract ZIP and open index.html. Prefer python -m http.server 8000 and visit http://localhost:8000 on the prior save origin.
2. Enter Haven. Press M; visit all seven tabs. Press Escape; check movement resumes. Open Map by clicking minimap and choose a destination. Walk to stairs and verify minimap switches to terrace.
3. Recruit Rowan at the inn after a guild contract. Check party display, buy a tonic, use a ration from Items, inspect equipment and roster. Check projected vs actual combat starting resources.
4. Accept/claim a quest and defeat a regular enemy. Check notifications for XP and updates. Log should disappear automatically and remain hidden if disabled.
5. Toggle opacity, shake, flashes and reduced motion; replay an arena; reload and inspect settings. Test keyboard Tab/Enter, mobile touch and scrolling menus.
6. Verify all prior modes and original controls still work.

## Limits / unverified
- Tests are mocked-DOM integration tests. Chromium executable is missing in this environment (launcher exists but executable does not); no real browser, desktop visual, mobile touch, audio or real heap playtest performed.
- Rowan's health is informational and fixed full: no independent targetable health or party combat introduced. Adventure bars project regular starting values rather than separately simulating combat outside arenas.
- Skills shows existing move names/costs and unlocked Battle Focus; proficiency and new skill mechanics intentionally deferred.
- Arena hit-tint/opacity and shake now respect settings; broader cinematic effects will be wired in Phase 5. Existing animations and hit-stop are unchanged.
- No new art needed. Eight outside Haven tile placeholders and Phase 1 risks remain. Existing introductory corruption remains in village until world-structure Phase 3.
- Existing source relies on global bridge overrides; replacement is Phase 7.

**Checkpoint:** Wait for user playtest and permission before starting Phase 3.

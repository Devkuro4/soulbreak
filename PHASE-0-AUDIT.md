# SOULBREAK — Phase 0 audit and critical fixes

## 1. Summary
Phase 0 only. The shipped Adventurer's Hub is the baseline. No new gameplay, visual, camera, map or balance changes. Baseline smoke test passed before changes.

### Critical (fixed)
| Finding | Risk / resolution |
|---|---|
| Enter capture ignored a focused Cancel button | Accidentally entered combat or purchased items. Preserve native activation and suppress repeated focused Enter; Escape cancels queued entry. |
| Delayed transition callbacks survived navigation | Stale encounter might start after opening another mode. Tokenized cancelable timers, navigation invalidation, duplicate advance guard and exception recovery. |
| Input could remain held on visibility loss, gamepad disconnect or lost touch capture | Clear walking, pressed and pad state on view change, blur, visibility loss and pagehide; release disconnected gamepad and battle touch inputs. |
| Holding R repeatedly restarted campaign encounters | Could unintentionally consume tonics. Suppress auto-repeat and transition-time R in adventure only; intentional single retry remains. |
| Invalid adventure save fields reset unrelated progress or produced NaN | Versioned additive migration; normalize invalid known types/ranges, retain valid and unknown fields. Guard malformed XP and ascension dictionaries and invalid root counters. |
| Original persist silently caught errors; malformed save could be overwritten | Verify stored value, show temporary progress warning, back up unreadable raw save before replacement; block writes if backup fails. |
| Invalid Tower snapshot passed directly to setupTower | Could crash on resume. Validate shape; decline invalid resume while retaining original stored snapshot. |
| Stale campaign pending encounter after navigation | Clear pending state and result controls when leaving arena outside intended return flow. |

### Should fix (later phases)
- **Global overrides:** view, launch, awaken, scene, resolveBattle, advanceBattle and home depend on wrapping order and shared globals. Phase 0 adds narrow persistence, gamepad and Tower guards. Phase 7 replaces wrappers with documented engine hooks. Handlers are installed once, while map DOM nodes are recreated; RAF cancellation exists. Twenty mocked round trips show stable listener registration and drained timers, not browser heap.
- **Input:** keyboard, touch and gamepad share boolean engine keys; releasing one source can clear another. Multiple pointers on one direction are not tracked individually. Original village polygon steering can slide against edges, stop at concave corners, or fail on long routes. Fix using Phase 1 collision/routing and data-driven areas. Preserve native focus and explicit fight confirmation.
- **Combat:** current campaign win is player alive AND (enemy KO OR timeout with player HP strictly greater). Equal HP at timeout and simultaneous KO are defeats. Retry deliberately starts a fresh attempt and can consume another tonic; retreat keeps pre-battle vigor but supplies already consumed are not refunded. Phase 5 should clarify settlement and tie policies. Current bosses are single round. Do not change balance in Phase 0.
- **Quest/economy:** current accept/claim guards and tests prevent duplicate rewards. Future bounties need explicit unlocked/active/ready validation, day caps and idempotency. Free inn rest advances a day and enables another ration; rations are not sellable today. Do not remove free rest. Local save edits are outside offline single-player trust guarantees.
- **Clock:** fractional minutes advance 2.4 per simulated second using capped dt. Drift is small at normal durations but long-running values and day-boundary logic benefit from integer ticks and monotonic day indices when schedules and daily rewards are added.
- **Storage:** origin-specific localStorage varies between browsers and file URLs; multiple tabs can overwrite each other's saves. Prefer localhost. Add export/import and optional multi-tab warning later; no cross-device promise. A recovery backup preserves raw bytes, not necessarily usable corrupted progress.
- **Performance:** index.html is 6,929,263 bytes (6.93 MB decimal). Two embedded PNG data URIs account for 3,311,210 + 3,556,122 = 6,867,332 encoded bytes. Main inline script ~6.915 MB. Parsing, decoding, image cache and GPU upload cost need measurement. getImg retains loaded images. Village draw re-allocates filter/map arrays, closures, sorted entities and night gradients and updates HUD text every frame. A 1280×720 RGBA surface is ~3.52 MiB; 3840×2160 RGBA is ~31.64 MiB before extra layers. Stream area tiles with a separate bounded cache, dirty HUD updates, preload and cancellation. Phase 7 externalizes embedded images with file fallback. No measured FPS or RAM claim.
- **Collision/depth:** only central walk polygon, blocked list empty, no true scenery occlusion, unanchored service markers and inaccessible stairs. Phase 1 adds actual doors, walk masks, named regions and depth layers.
- **Accessibility:** old shake, flashes and slow-motion settings do not implement a global reduced-motion policy or flash-frequency limiter. Phase 2 adds settings and keyboard/focus styling, Phase 5 applies them through every effect. No new flashing effect in Phase 0; do NOT claim the present engine is reduced-motion-safe.
- **Audio:** synthesized and optional relative sponsor assets exist; no physical audio test. Missing optional assets need graceful local fallback and volume/context-resume policy in Phase 6. No external API/CDN.
- **README:** click-to-walk is coarse routing, not universal pathfinding; local saves depend on permitted storage; exact return holds for valid coordinates, invalid positions fall back to spawn. Mobile controls are implemented but not device verified. Legacy is an older campaign, Frontier is an arena patrol rather than a full forest, and front/back NPC walking frames are absent. README already notes several of these; added storage/QA caveats.

### Nice to have
Optional remapping, destination shortcuts, accessible color+icon cues, authored interiors, save export/import, object-pooled particles, asset manifests, real-browser screenshot tests and representative device profiling.

### Feasibility and precise future integration points
1. Skills: adventure-only U/I/O handlers after input routing, before update consumes input. Wrap attack(f,kind) to schedule scripted strikes, not replace J/K/L/Q/E. Check soul/cooldown once, apply scoped per-strike multipliers around hit(f,o), observe HP before/after to record successful hits/proficiency, and do not call hit twice. Verify all original P1, P2, controller and menu bindings.
2. Rounds: intercept resolveBattle for campaign bosses only. Settle each KO/timeout into round state; freeze then reset position, HP and clock according to explicit policy. Only reset settled for a new round; use a match-level guard so final reward code runs exactly once. Noncampaign single-round modes unchanged. Keep current timeout semantics unless approved.
3. Impact: hit already sets stop and shake; hook post-hit, reuse frame stop ticks while render continues. Terminal slow-motion needs an elapsed-time simulation accumulator; do not change update damage or movement. Camera transform applies to scene/sprites/particles only, restoring context before fixed HUD. In Phase 5 add minimal render seam in original frame, rather than replacing the engine. Reduced motion uses static cues, no flashing/shake/slow-motion.

**Lower-risk approach:** preserve the engine byte-for-byte, harden the bridge now and add narrowly scoped hooks later. Alternative: rewrite engine around a new framework; rejected due to save, legacy, mode and roster regressions.

## 2. Files changed
- anime-adventure.js → CONFIG (exported as window.SOULBREAK_CONFIG), preserveUnreadableSave, migrateAdventure, persist wrapper, updateSaveStatus, clearInput, view, launch, pollPad and setupTower wrappers, cancelTransition, transition, advanceBattle guard, adventure entry, keydown/keyup/blur/visibility/pagehide/lost-pointer-capture routing.
- tests/phase0.cjs → targeted mock-browser regression harness.
- tests/smoke.cjs → imports new suite; original checks retained.
- README.txt → Phase 0 storage and testing notes.
- ASSET-PROMPTS.txt → proposed scrolling-world art pipeline (not implemented).
- PHASE-0-AUDIT.md → report.

index.html, anime-adventure.css, assets and legacy are byte-identical to the shipped hub. The 63 PNG/WebP images passed decoder integrity checks. Manifest unchanged. No dependencies, APIs, modified fighter IDs or intentionally changed combat controls/balance.

## 3. New/changed save fields
- save.animeAdventure.schemaVersion = 1. Root v1 and original save key unchanged.
- Valid and unknown fields retained; invalid known counts normalized nonnegative, existing gear levels 0–3, vigor 0–100; invalid time/default position recovers safely. Completed guardian implies prerequisite clears.
- Guard XP/asc dictionaries and invalid root counters.
- Unreadable root save copied verbatim to soulbreak-v1-recovery-<epoch milliseconds> (or crossover equivalent) before fresh save. If backup cannot be confirmed, writing is blocked.
- No area/floor/skills/equipment/bounty save fields introduced yet.

## 4. Tests added + full smoke output
Baseline passed before edits. After edits: node tests/smoke.cjs
```
PASS: engine + map, movement and bounds, NPC dialogue, quest accept/claim and idempotence, ore/gear, daily ration, guide, training, arena gating/transition, gear/guide battle stats, victory/defeat/return position, vigor recovery, consumables, shrine awakening, frontier, shop hours, persisted progress.
PASS Phase 0 lifecycle: 20 village/arena returns, repeated advance ignored, repeated retry key suppressed, listener count unchanged, mock timers drained.
PASS Phase 0: fresh/v1/corrupt migration + unknown fields; recovery backup and blocked storage; focused Cancel/Enter and repeat; stale transition cancellation; visibility, keyboard, gamepad, touch release; original battle launch modes; invalid Tower snapshot retained.
```
JS syntax and asset integrity checks passed. No mock-console errors observed. Arcade, Wild, Versus, Training and Tower launch paths exercised. Bestiary, roster, Legacy inspected for coupling and unchanged, not manually played. Mock combat sets HP to force outcomes; does not prove balance or human input feel.

## 5. Manual test checklist
1. Extract ZIP; serve from folder with python -m http.server 8000. Open http://localhost:8000. Existing valid save should load if same origin; back up browser data before changing origin or clearing storage.
2. Walk, click paths, speak to Elder. Tab to Not yet; Enter must NOT start fight. Focus Fight; Enter once starts. Escape during queued entry cancels it.
3. Hold a movement key, switch tabs, release, return. Hero stops. Repeat on touch/controller and disconnect controller.
4. Win/lose, return and check exact original position and rewards/vigor. Rapidly press Return twice; no duplicates. Hold R in battle; no repeat restart after deliberate press.
5. Resume legitimate Tower run; open Arcade, Wild, Versus, Training, Bestiary, Fighters, Legacy. Check controls, pause, retreat and return.
6. Disposable browser profile only: simulate blocked storage; check save warning. Back up raw data before testing corrupt storage and recovery key. Never alter a live saved run for testing.
7. Check desktop/mobile visuals; no map layout change expected in Phase 0.

## 6. Not verified / remaining risks
Real browser rendering, native button activation on hardware, touch multi-pointer behavior, audio feel, physical controllers, reduced motion, measured FPS, heap use and cross-tab storage are NOT verified. Test measures mock listener count/timers, not runtime memory. No claim of release readiness.

### Follow-camera addendum (pending Phase 1)
- Declarative AREAS; existing design as center tile of Haven 3840×2160, viewport 1280×720. Migrate coordinates once by (1280,720), retaining relative position and a versioned area ID only when Phase 1 begins. Door approach coordinates in world space, reachable stairs and terrace.
- Camera smoothing, dead-zone, clamp and zoom; inverse pointer mapping subtracts canvas letterbox then applies camera and zoom. Layer order: parallax, base, ground FX, sorted entities, foreground, lighting, ambient, screen UI.
- Separate bounded area tile cache with visible+preload radius; release far references and cancel load when exiting. Do not use unbounded global getImg for streaming chunks. Walk mask sampled once to Uint8Array, white/black/grey; polygon fallback for missing or unreadable file:// images. Debug toggle.
- Placeholder coordinate-grid tiles until final art supplied. Test camera clamp, scaled/letterboxed pointer round trips, click after scroll, mask samples, exit cooldown and landing, border recovery and stable cache after 20 area changes. Profile actual FPS/heap separately.
- Phase 2 MMO UI and settings; Phase 3 floor safe/danger zones, teleport and bounties; Phase 4 skills; Phase 5 original cinematic transport, rounds, arena midpoint camera and reduced-motion effects; Phase 6 audio; Phase 7 hooks/assets/shipping.

## 7. Art or audio still required
Nothing for Phase 0. Phase 1: user-generated base tiles, overlays, walk mask, parallax plate, ambient NPC sprites and walk frames (see ASSET-PROMPTS.txt). Later: Whispering Forest, separate Frontier/Forest boss arena plates, original skill glyphs and optional voices/sfx/music as each phase specifies. Existing assets preserved. No new franchise-specific art, names or audio.

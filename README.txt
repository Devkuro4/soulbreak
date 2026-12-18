SOULBREAK — THE FIRST FRACTURE / PHASE 7 RELEASE CANDIDATE
Original 2D anime adventure with separate fighting arenas.

PLAY
Extract the complete ZIP and open index.html. Select Enter Haven Village.
For reliable local saves, run python -m http.server 8000 in the extracted
folder and visit http://localhost:8000. No account or external service needed.

EXPLORATION
Move with WASD/arrow keys, click paths or characters, and interact with Enter.
Press M or Menu: Map walks to locations, Quests tracks contracts, Items
contains supplies, Equipment shows gear and oath, Status opens Fighters.
On mobile use the D-pad and Interact. No jumps or fights during exploration.
Speak with Elder Soren, accept guild contracts, prepare supplies or train,
then challenge monsters. Fight only begins after explicit confirmation.

THE HUB
- Guild / Lyra: six story contracts, capped repeatable bounties, rank, credits, ore and XP.
- Forge / Havel: upgrade weapon and armor up to Lv. 3 using credits and ore;
  each level adds 12% attack power or defense in the adventure arena.
- Market: buy soul tonics (+25 starting soul), travel rations (+30 vigor),
  or sell one ore. Forge and market close at night; wait until morning.
- Lantern Inn / Nessa: paid full rest or free recovery to at least 75% vigor,
  daily free ration, rumors, and recruit Captain Rowan after one completed
  guild contract (+10% maximum HP and +10 starting soul during adventure).
- Dojo / Rowan: spar in a dedicated illustrated practice courtyard;
  the first victory grants Battle Focus (+8% attack) and 20 XP. Practice does
  not consume vigor or tonics, and repeat wins do not farm the unlock.
- Shrine: offer fragments for tonics, and after Warden victory bind either
  Ember (WRATH damage bonus) or Veil (PHANTOM plus temporary ward).
- Gate: after defeating the Warden, challenge the Frontier Sentry. Claim
  the frontier contract at the Guild. Select Floor 2 at the teleport crystal
  to visit Whispering Forest after clearing Floor 1.
- Simulated village time, night tint and lights, shop hours, guard patrol.

COMBAT & PROGRESSION
Arrow left/right: move. W: jump. S: shield/parry. J: light. K: heavy.
L: special. Shift: dash. Q: awaken. E: ultimate. Battle entry and return
preserve village position. Regular encounters award XP, credits, materials,
and affect vigor (starting HP in the next battle). Defeat reduces vigor;
the inn provides a free recovery option. The original combat engine and
Tower, Arcade, Wild, Versus, Training, roster and Legacy campaign remain.
Old anime village saves migrate additively into the current hub state using
the original save object; existing encounters can be claimed via contracts.

ASSETS
Existing user-provided characters/monsters and previously generated anime
village, elder and shrine visuals reused. New original NPC sprites (Lyra,
Havel, Nessa, Rowan) and a distinct training courtyard were generated for
this build. Original walking sprites face left/right; dedicated front/back
walking frames and full NPC walking frame sets are not implemented.

VALIDATION
Run node tests/smoke.cjs. Mock-browser integration tests exercise the
original engine and exploration script: movement, dialogue, quest states,
no duplicate claim, gear bonuses, training, guide perks, arena transitions,
vigor, rations and tonics, shrine awakening, patrol contract, shop hours and
save persistence. Browser/device visual playtesting is still pending.

PHASE 0 — AUDIT CHECKPOINT
See PHASE-0-AUDIT.md for fixes, known risks and manual checklist.
Valid progress remains in the same localStorage key; additive
animeAdventure.schemaVersion supports migrations. Save status
distinguishes confirmed local writes from blocked/failed storage.
Unreadable root saves are backed up under a recovery key before a
new save is allowed; if backup fails, writes are blocked. Storage
depends on browser origin; moving folders/origins may not carry saves.
Smoke tests now include Phase 0 regression checks and 20 mocked round
trips. This does not verify visual, audio, device or heap behavior.
Phase 0 did not modify camera, map, art, layout or balance.

PHASE 1 — SCROLLING VILLAGE
Haven is 3840×2160, formed by nine contiguous lossless slices of a
single painting, including the plaza. Use the central stone stairs to
enter the illustrated upper terrace, and its lower stairs to return. Use Village map
to select reachable destinations. The World settings menu controls
ambient motion, reduced motion and the collision-debug overlay. The
walk mask is read once per entry when canvas pixel access is allowed;
polygon collision is the offline fallback. Service NPCs are at building
approaches. Well and cherry tree grant a capped once-per-day trinket/rest.
The upper notice board opens the existing Guild contracts. Corruption
encounters still require confirmation and use the original arena engine.
Old saves translate plaza-local coordinates once; area ID and world
position are saved. Preserve the same browser origin for existing saves.
See PHASE-1-REPORT.md for the test log and limitations.


PHASE 2 — MMO INTERFACE
Press M or click Menu to open Status, Skills, Items, Equipment, Map,
Quests and Settings. Click the minimap to open the Map (walking routes
to services). Fighter roster is in Status; the Journal is in Quests;
inventory functions are in Items and Equipment. Escape closes menus.
HP and soul values show the next ordinary adventure encounter projection;
bosses and training follow their existing different entry rules. Vigor
is the actual saved recovery resource. Rowan appears as a support-only
companion with a full HP indicator; he is not separately damageable.
Skills displays actual existing moves; skill progression is Phase 4.
The optional system log shows local quest, reward and party updates.
Settings saves panel opacity, ambient movement, reduced motion,
collision debug, shake, hit flashes and system log preferences.
The original fight engine's presentation honors shake and hit flash
toggles without affecting damage/timing. Schema 3 adds UI preferences;
world coordinates remain worldVersion 2. See PHASE-2-REPORT.md.


PHASES 3–7 — RELEASE CANDIDATE
1. Haven is a safe zone. Talk to Elder Soren, accept Guild quests,
   then walk to the Outer Ward Trail near the east gate. Defeat the
   Slime and Scout, then the Warden (best of three). Return to town.
2. Floor 1 clear unlocks the Floor 2 teleport at the Eastern Gate.
   Forest contains three ordinary encounters and Heartwood Sovereign,
   another best-of-three guardian. Clearing it unlocks the Floor 3
   entry in the selector; Floor 3 is a future content slot only.
3. Bounties: at Guild or terrace board, accept one bounty and hunt
   on an outer ward/forest bounty trail. Claim at the board. Two
   claims per simulated day, twenty per save total and capped payouts.
4. Menu Skills displays fighter-specific existing moves and five
   named combo skills. Existing J/K/L/Q/E controls trigger unlocked
   skills when their cooldown and soul budget permit, without blocking
   the base move. Perfect parries open a one-hit +20% damage window.
   Weapon/armor rarity reflects forge levels; Soulglass Charm is
   cosmetic, crafted with three fragments. Hardcore is OFF by default.
5. Battle entry shows rift, versus and round announcements. Enter
   skips the cinematic; ordinary fights are one round, bosses first to
   two wins. Full initial HP/soul reset each boss round; tonic spent
   once per match. Final blow holds briefly; soul shatter rewards
   +15 credits/+1 ore on first boss victory. Reduced motion disables
   the additional hit-stop, arena zoom, shake and flashes. Results show
   real reward deltas. Return restores exact exploration area/position.
6. Settings saves volume, mute, opacity, ambient and accessibility
   preferences. Optional local sponsor MP3s are used when supplied;
   missing files use the existing synth. Night ambience is intermittent
   synth notes, not a composed loop.
7. Complete ZIP is required; index.html alone needs its local assets.
   Original embedded sheets are external PNG files; local lazy base64
   fallback is supplied. Direct file opening is supported via relative
   local assets (polygon fallback if file canvas pixels are denied).
   HTTP local serving is recommended, especially for reliable storage.
   Browser origin determines which save is loaded.

Original controls and modes remain. No external service, API key or
network dependency. Phase 3–7 changes and full smoke output are in
RELEASE-REPORT.md. Exploration base art is now supplied; optional
foreground and dedicated arena paintings are still pending. See
MAPS-REPORT.md and ASSET-PROMPTS.txt for details.

WORLD EXPLORATION UPDATE
Menu > Map (or the minimap) > Walk there takes you along actual roads
and across area exits. Start in Haven; visit the guild and elder, then
walk to the Outer ward trail. Defeat Stonebound Warden to unlock the
Forest passage. Return by foot or use the floor-select teleport.
Discover landmarks by interacting with them to save their visited status.
Keyboard or pointer movement cancels automatic navigation.

SEAMLESS MAP AND FOLLOW CAMERA UPDATE
Haven no longer inserts a separate plaza picture. A single painting
provides all nine base tiles; the original plaza asset is retained but
is not used in the scrolling Haven view. Follow camera centers on the
hero with smooth tracking and clamps at map edges. Smaller zones start
with a 1.25x camera zoom so tracking can operate inside their bounds.
Old save positions remain when walkable; newly blocked ones enter the
existing safe-position recovery. See SEAMLESS-QA.md.

# SOULBREAK — Changelog
## Seamless world & player camera
- Replaced mismatched center tile with the identical continuous atlas.
- Re-authored all plaza interactions, roads, stairs, lights and cutouts.
- Camera tracks player continuously and centers on entry; smaller areas zoom.
- New follow-camera regression checks and tile pixel validation.
## World exploration update
- Painted eight Haven exterior tiles and both danger-zone maps.
- Authored walkable roads, landmarks, discovery saves and connected floor paths.
- Added multi-area walking from the world guide, including guardian gating.
- Renamed Floor 1 First Light to preserve original world identity.
- Added automated full-route and discovery regressions.
## Phase 7 release candidate
- Extracted the two original embedded sprite sheets as byte-identical PNGs.
  Local fallback JS data is loaded only on image failure.
- Added explicit engine hook registration and player/enemy accessors,
  replacing adventure assignment overrides. Original modes remain.
- Updated instructions, art/audio prompts and cumulative QA.
## Phase 6
- Saved volume and mute, original WebAudio cues for menu, actions,
  quest/level, footsteps, announcements and night; optional MP3 paths.
## Phase 5
- Rift transition, VS portraits, round announcements, boss best-of-three,
  arena midpoint zoom/clamp, round and soul HUD, hit numbers, hit-stop,
  final-blow hold, soul-shatter bonus, actual reward result and return.
## Phase 4
- Named move skills tied to existing controls, unlock/cooldown/soul budget,
  use proficiency, hotbar, perfect parry stagger, gear rarities, charm and
  explicitly opt-in Hardcore defeat cost.
## Phase 3
- Haven safe zone, separate Outer Ward, Floor 2 Whispering Forest,
  floor gates and teleport, Forest contracts, bounded randomized bounties.
## Phases 0–2
- Critical lifecycle/save/input fixes; scrolling world/collision/terrace,
  ambient villagers and door-led services; MMO interface and accessibility.
  Earlier detailed reports included.

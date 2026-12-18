# Sponsor assets (not generated yet)

The game works with existing sprites and synthesized sounds. See assets/sponsor/manifest.json for the exact fighter IDs, dialogue and paths.

- ElevenLabs: generate the ultimate lines and narrator lines as MP3, using licensed original voices. Save ultimate-ID.mp3, boss5.mp3, boss10.mp3 and victory.mp3 inside assets/sponsor/. Optional light.mp3 and heavy.mp3 replace/add impact sounds.
- fal.ai: use the existing character sprite as visual reference and generate original anime portraits. Save portrait-ID.webp (square or portrait aspect ratio). Avoid copyrighted characters. Existing sprite fallback is automatic. Do not replace combat sprites with portraits.
- Meshy: generate original monster models using the corresponding monster sprite as reference. Export a low-poly mesh; convert to JSON with vertices [x,y,z] and faces [index,index,index], centered and scaled to fit a 180-unit bounding box. Save monster-ID.json (IDs 2–26). The bestiary renders the mesh with a draggable camera; its built-in block model is only a placeholder and is not Meshy output.

Do not put API secrets in the HTML. Generate assets through the provider dashboards or private tooling. Check sponsor eligibility and licenses before submission.

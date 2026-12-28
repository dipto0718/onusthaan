# Onusthaan reel generator

Code-drawn, frame-by-frame animated wedding-invite reels (Bengali-first). Every frame is a pure function of time, so renders are deterministic and identical every run.

## Make a new version
1. Edit `src/data.js`: names, dates, venue, prices, package features, tagline. Set `avatarImage` to use an AI-generated couple PNG.
2. Render (PowerShell):
   ```powershell
   cd D:\onusthaan.com\reels
   $env:FFMPEG = (Get-Command ffmpeg).Source; $env:PYTHON = (Get-Command python).Source
   node render.mjs              # all 5 reels
   node render.mjs t5000        # just one: t2000 | t5000 | t10000 | t20000 | compare
   ```
3. Output lands in `out/`: the `.mp4` with music, a `_no-music.mp4`, and a `_cover.jpg` for each reel.

## Preview live in a browser
Open `src/index.html?reel=t10000&play=1`. Add `&safe=1` to overlay Instagram's top and bottom UI zones.

## Files
- `src/engine.js`: easing, keyframes, particles (petals, gold dust, hearts, haldi powder), film grain
- `src/art.js`: vector art: Bengali bride & groom avatar (wedding / casual / gaye-holud outfits), prajapati butterfly, alpana mandala, kolka corners, rajbari arches, chandelier, diya, Howrah bridge
- `src/components.js`: shared scenes: price hook, budget card, call-to-action
- `src/tiers.js`: the four invitation designs (₹2k / ₹5k / ₹10k / ₹20k)
- `src/reels.js`: assembles reels and the comparison reel
- `audio.py`: original soundtrack (tanpura, santoor, tabla, strings, dhak) plus SFX synced to on-screen cues
- `render.mjs`: headless Chrome → ffmpeg pipeline
- `still.mjs`: grab single frames for checking: `node still.mjs t5000 out/stills 3 6 9`

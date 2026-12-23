# Sketch (stick-figure) cartoon kit, rebuilt 12-21
The look of the 12-16 to 12-18 stick-figure skits (barber, no-show, café line: 1,200-1,900 views each). Their original source was never saved, so this is a fresh canvas kit in the same style.
Setup: pip install --break-system-packages kokoro-onnx soundfile pyloudnorm; Kokoro model files into /home/claude/tts; npm i @sparticuz/chromium playwright-core@1.63.0 in /home/claude/rec and run once to extract /tmp/chromium; fonts Pacifico, CaveatBrush, Baloo2 from google/fonts into /home/claude/sk/fonts; copy this folder to /home/claude/sk.
Sounds: python3 sfx.py; beds: python3 tools/music.py /home/claude/sk/snd/bed_play.wav --dur 22 --bpm 112 --style bright and bed_end.wav --dur 12 --style warm.
Per reel: <k>/script.json -> python3 tts.py <k>/script.json <k> -> write <k>/scene.js -> ./build.sh <k> --stills 1,5,9 (check) -> ./build.sh <k> -> python3 events.py <k> -> python3 mix.py <k>/timeline_mix.json <k>/events.json <k>/mix.wav -> ffmpeg frames + mix (crf 17).
Story shape: same question repeated (DAY 1 / DAY 2 / DAY 5 cards), the excuse escalates, one "something's off" beat, a twist reveal, then a dimmed scene with a drawn phone showing the website fix, narrator on top, "DM us WEBSITE" pill. "WATCH TILL THE END" pill from frame 0. 22-29 s.

## v2 (12-22): real demo endings
Ending = "YOU CAN HAVE WEBSITES LIKE THESE" + phone playing real demo recordings (demoEnding in lib.js), then "DM us WEBSITE". Never the restaurant/bakery demo.
Recording: run the Ayinhet site (pnpm next dev -p 3123), then node cap.mjs plan.json (clock-stepped video; good for coffee, luxury-watch, fashion drag) into /home/claude/cap/<name>.
3D scroll scenes that lag behind a stepped clock (sky-residences, soda) look broken in video capture: use node stills.mjs <slug> <outdir> <scrollY...> (real-time waits) and python3 mkclip.py <dir> <outdir> a.jpg,b.jpg,c.jpg (slow zoom + crossfade). skyt = sky-residences 1300/1900/3700 (floor plan, living room, bedroom; skips the high aerial spin), sodat = soda 0/1500/3000.
Story scripts: v2/<k>/script.json (POV hook card, e1/e2 narrator ending). events2.py for sound.

## d1224 (12-23): reach endings + Comment pill
tools/sketch/d1224/common.js is loaded after lib.js (build.sh concatenates TL + common.js + scene.js): dmPill now reads "Comment WEBSITE"; commentEnd(t, T0, bg, title[], typed, chips) = dimmed scene, question, 3 answer chips with a cycling highlight, a comment box that types the answer and taps Post, slow zoom (no static end card). final.sh <k> = events4.py + mix.py + ffmpeg. Demo plans in tools/sketch/plans (fashion = 3 drags along the rail; autocar = automation enquiry). DEMO_INFO gains autocar and perfume (offset 60).

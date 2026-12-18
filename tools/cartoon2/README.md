# Cartoon v2 (12-18): illustrated characters, replaces the stick-figure skits
Pipeline (all free/local):
1. Voices: pip kokoro-onnx soundfile; model files from github.com/thewh1teagle/kokoro-onnx releases model-files-v1.0 into /home/claude/tts. `python3 tts.py script_rN.json rN` -> rN/vo.wav + rN/timeline.json (line starts, word times, mouth envelopes). Voices: rafi am_onyx 1.0, zaid am_puck 1.05, maya af_heart 1.05, narrator am_michael 1.1.
2. Browser: npm i @sparticuz/chromium playwright-core@1.63.0 in /home/claude/rec, run once to extract /tmp/chromium (Playwright CDN is blocked here).
3. Scene: lib.js (characters rafi/zaid/maya, eye/mouth/limb, captions, pill, stickers) + rN.js (shots). Build: (echo -n "const TL="; cat rN/timeline.json; echo ";"; cat rN.js) > rN_full.js; `node rend.mjs rN_full.js frames_dir` (stills: --stills 1.5,3.4).
4. Sound: video-studio sound.py beds/SFX into snd/, `python3 events_rN.py`, `python3 mix.py rN/timeline.json rN/events.json rN/mix.wav`, then loudnorm I=-14.
5. Encode: ffmpeg -framerate 30 frames + mix, vf "eq=saturation=1.06:contrast=1.03,vignette=angle=PI/5,noise=alls=3:allf=t", crf 17.
Ending demos captured from the Ayinhet site repo (pnpm next dev -p 3123) with cap3.mjs (= tools/cap2.mjs pointed at /tmp/chromium): coffee, restaurant (3D menu), perfume. car-configurator capture is too slow on swiftshader (stalled at 88 frames).

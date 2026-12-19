# Cartoon v2 kit (12-19 run) — how the 12-20 reels were made, all free/local
Setup in a fresh container (about 2 min):
- pip install --break-system-packages kokoro-onnx soundfile pyloudnorm ; model files from github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/{kokoro-v1.0.onnx,voices-v1.0.bin} into /home/claude/tts
- fonts: curl ArchivoBlack-Regular.ttf, DMSerifDisplay-Regular.ttf, Anton-Regular.ttf, PlayfairDisplay[wght].ttf from raw.githubusercontent.com/google/fonts/main/ofl/... into /root/.video-studio/fonts
- browser: ln -sf /opt/pw-browsers/chromium-1243/chrome-linux64/chrome /tmp/chromium (and /usr/bin/google-chrome); mkdir -p /home/claude/rec/node_modules && ln -sfn /opt/npm-tools/node_modules/playwright-core /home/claude/rec/node_modules/playwright-core
- work dir: cp -r tools/cartoon2/* /home/claude/cart/ && cp tools/cartoon2/d1220/{kit.js,events.py,build.sh,mix2.py,page.html} /home/claude/cart/ (page.html loads lib.js + kit.js)
- sounds: video-studio sound.py sfx (whoosh whoosh-heavy riser impact sub-drop tick click shimmer pop hit) and music beds (warm 96, energetic 112, luxury 84, cinematic 90) into /home/claude/cart/snd/
- demo captures for the endings: tools/serve.sh <slug> then node tools/cap2.mjs d1220/plans/<x>.json (dpr 1.25, 20 fps, into /home/claude/cap/<name>)
Per reel: <k>/script.json -> python3 tts.py <k>/script.json <k> -> write <k>/scene.js -> ./build.sh <k> --stills 1,2,3 (check) -> ./build.sh <k> (frames, ~2-3 min per 24s) -> python3 events.py <k> (add a branch) -> python3 mix2.py <k>/timeline.json <k>/events.json <k>/mix.wav -> ffmpeg -framerate 30 frames + mix (vf eq/vignette/noise, crf 18, veryfast).
kit.js gives: person() (any character), cafe()/livingRoom(), banner(), chip(), sticker(), pipCall(), ringingPhone(), verdict(), endLead() (demo phones + WEBSITE box), commentBox(), finish() (captions, whip cuts, pill).

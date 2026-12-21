# 12-22 cartoon reels (made by the 12-21 run). Same kit as d1220b (lib.js + d1220/kit.js + common.js here).
Build: copy tools/cartoon2/* + d1220/{kit.js,mix2.py,page.html} into /home/claude/cart, this folder into /home/claude/cart/n; snd/ from d1220b/sfx.py + tools/music.py (new beds: bed_silk 88 dark, bed_drive 124 bright, bed_race 132 bright).
Per reel: python3 ../tts.py <k>/script.json <k>; ./b.sh <k> --stills ...; ./b.sh <k>; ./enc.sh <k> (ev22.py = sound events).
Demo captures (tools/cap2.mjs): plans/perfume.json (Ambre Fumé story: wall -> first second -> the opening -> the heart), plans/autocar.json (automation demo with a car-rental enquiry), plus d1221/plans clinic/hotel.
rafi3 reads VOTED from line 1 ("We went with A" vs "You picked A"); only the went-with-A version was built (Part 2 posts 12-21 14:00Z, after this run).

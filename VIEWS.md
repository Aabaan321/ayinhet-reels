# VIEWS playbook (@ayinhet) — read this before making or scheduling any reel
Written 2026-12-11 after Aabaan asked for 1,000-2,000 views on every reel. Rules he set still win over this file: 3 lead + 2 reach reels a day, Kettle 71 series continues, never reply to leads or DM anyone without his OK, free tools only, no invented clients, results, reviews, numbers or prices.

## What the numbers say (12-03 to 12-11, 18 followers)
- Average watch is 2-5 seconds on EVERY reel and skip rate is 70-90%, whatever the length. So almost nobody gets past the opening. The first frame is the whole game. Nothing else we change matters until that moves.
- Best reach so far: the two brand teasers (178, 251 reach) and the animated 2D stories (119-142). The 05:30Z slot was the worst three days running.
- At 18 followers, nearly every view is a non-follower test audience. Instagram shows a new reel to a small batch, then widens it only if that batch watches past the first seconds, rewatches and SENDS it. Sends (DM shares) are the strongest signal for reaching non-followers; likes barely matter.

## The look (quality bar, set 12-12 after Aabaan said the reels "look very bad")
Retired: the purple 2D line-art stories, kinetic-text reels and the yellow hook.py block. They read as cheap and AI-made. Every new reel must look like it came from a studio:
- **Real footage of our real 3D demo sites** (ayinhet.com/demos), filmed in a real browser with `tools/cap2.mjs` (desktop 1440x900, dpr 1), then staged with `tools/stage.py`: dark brand stage (void/night/violet), laptop or phone, screen light spill, floor reflection, grain, slow camera push-in, Sora headline with a lavender-to-peach accent line, Geist small type, Ayinhet mark at the bottom.
  `python3 tools/stage.py frames_dir out.mp4 --device laptop --hook "LINE ONE|LINE TWO" --accent 2 --eyebrow "Concept site · Car brand" --sub "One short supporting line." [--start N] [--clicks 2.4,3.8]`
- The headline is on screen at full strength from frame 0 (no fade-in), 2 lines, true to the clip.
- 6-9 seconds, one site per reel, real interaction on screen (paint swap, scroll story, spin, tour). Skip the first frames while a demo loads (use --start).
- No AI voiceover, no stock music, no emoji on screen, no fake UI. Quiet ambient bed only; trending audio can be added in the app by Aabaan.
- Always say "concept site" / "made-up brand" (no invented clients).
- Check a contact sheet of first and last frame before scheduling: the seam must loop cleanly.

## Formats that fit us (modeled on the reference reels Aabaan sent, REFERENCES.md #3, #5, #6, #7)
Instagram and YouTube can't be opened from the run's computer, so these come from his references plus our own numbers, not a scraped swipe file. Rotate them; judge after 3 days on avg watch and sends.
1. **"This isn't a video. It's a website."** Cinematic 3D site on a laptop in a dark room (cathweb.design). Lead. Best demos: car-configurator, luxury-watch, soda, perfume.
2. **"[Industry]: your customers can [do X] before [Y]."** One industry, one wow feature, e.g. "Walk through the flat before it's built" (residence-tour). Lead, local (Dubai real estate, clinics, hotels).
3. **"Rate this website from 1 to 10."** Gorgeous scroll story, comment a number. Reach.
4. **"Your product deserves a website like this."** Product brand sites (soda, perfume, watch). Lead.
5. **Kettle 71 build series** keeps its own look until Part 5.
Unused demo sites still to film: perfume, hotel, coffee, interior-design, sky-residences, restaurant, fashion, clinic-booking.

## Every reel, every day (the daily run does all of this)
1. **Hook in frame 1.** New reels get it from `tools/stage.py` (see The look). `tools/hook.py` is only for older reels already made in the retired style:
   `python3 tools/hook.py ready/X.mp4 ready/hk/X_hk.mp4 "LINE ONE|LINE TWO" "small sub line"` (add `--y 300 --bg-top 272` for Kettle parts so the "Part N/5" bar stays visible).
   It puts a big yellow block with a bold claim on screen from the very first frame, hides the reel's own headline behind it, punches the picture in, and adds an impact hit. Check a contact sheet (tools/sheet.py) before posting.
   Hook text rules: 2-3 short lines, a tension or a challenge the viewer recognises ("\"DM for prices\" is costing your gym members", "You have 5 seconds", "Why tourists skip your car rental"). It must be true to the reel. No invented numbers or results. Never a slow intro, logo, "Part 3." alone or a greeting.
2. **Under 12 seconds where you can.** Avg watch is 3-5s; a 9-11s reel that people finish and rewatch beats an 18s one. New reels: cut the story to the problem, the fix, the payoff. Keep the CTA end card to about 1.5s.
3. **Loop.** Make the last frame flow back into the first (same background, the hook line answered at the end) so the replay is seamless.
4. **Caption first line = the hook, as searchable words** (Instagram search reads captions). The "Comment WEBSITE" ask goes in the 2nd or 3rd paragraph, not the first line. 3-5 specific hashtags.
5. **Ask for the send, not the like.** One line like "Send this to a salon owner who misses calls all day." on every reel.
6. **One clear interaction.** Lead reels: Comment WEBSITE. Reach reels: comment a number / A or B.

## Posting times (UTC, Dubai = UTC+4)
- Do NOT use 05:30Z (9:30am Dubai). Weakest slot three days running.
- Default slots: 08:30Z, 11:30Z (best so far), 14:00Z (Kettle part), 16:00Z, 18:30Z. Put the reel you think is strongest at 11:30Z.
- Re-check after 3 more days of data and move the weakest slot again.

## What does NOT work for us right now (don't waste time on it)
- Trial Reels: need 1,000+ followers, and with 18 followers almost all our reach is already non-followers.
- Cross-posting: only Instagram is connected in Zernio (GET /accounts 12-11). TikTok / YouTube Shorts would need Aabaan to connect accounts; don't connect anything yourself.
- Hashtag stuffing, reposting other creators' clips or audio (originality penalty).

## Things only Aabaan can do (put them in the report as asks, never do them)
- Share each reel to his own story and to 2-3 WhatsApp groups / friends in the first 30 minutes (sends from real people are the strongest early signal).
- Collab posts: Zernio supports up to 3 `collaborators` on a reel. If Aabaan names an account that agrees (his personal account, a friend's business), add it; the reel then also shows to that account's followers.
- Trending audio has to be added in the Instagram app; the API can't attach it.
- Paid boost (costs money, his call only): a few dollars per reel in Ads Manager or the in-app Boost button can buy roughly 1,000+ views, far cheaper when targeted at India than at the UAE. Never boost without his yes.

## Honest expectations
A tiny account doesn't jump from ~150 to 1,000+ views per reel in one day just from better edits. The hook work is what makes a breakout possible; whether one breaks out depends on the first batch's watch time and sends. Track per reel: views, reach, avg watch, skip rate, shares. The target for the hook change is avg watch over 5s and skip rate under 65%.

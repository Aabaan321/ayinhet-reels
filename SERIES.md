# Kettle 71 series (concept karak café, Dubai) — 1 part per day, posted at the 6pm Dubai slot (14:00Z)
Aabaan's rule (2026-12-09): every day = 3 lead reels (demos, "Comment WEBSITE") + 2 reach reels (series part, polls, interaction) built so people watch and follow.
Kettle 71 is OUR concept brand; always say "concept brand" in captions. Brand: name KETTLE 71; colours Saffron #F2A93B, Cardamom #8FAF6B, Midnight #141B3D; logo = line kettle with "71". Two homepage directions: A dark gold "Karak after dark." / B warm bright "Good morning, karak." (drawn in tools/series/series.html homeA/homeB).
- Day 1 (12-10 14:00Z) posted: brief, name, colours, logo. Cliffhanger: Day 2 homepage, you pick.
- The A/B vote is INSIDE Day 1 itself (Aabaan: make the choice clear, 2 options, build what the comments say). COUNT the A/B comments on the Day 1 reel (GET /inbox/conversations or comments endpoint) the next morning and build the winner. If no votes, pick the one with better avg watch and say "you voted" ONLY if people actually voted; otherwise say "we went with A/B".
- Day 2: build the winning homepage as a real standalone HTML page (tools/series/kettle/index.html), capture it with cap.mjs (scroll + hover), reel = reveal + voting result + cliffhanger "Day 3: the menu that makes you order".
- Day 3: menu page with ordering (add to cart animation). Cliffhanger: "Day 4: we make it work on WhatsApp".
- Day 4: WhatsApp order flow / automation (order lands on WhatsApp). Cliffhanger: "Day 5: launch, and what it would cost".
- Day 5: full site walkthrough + honest price (Ayinhet pricing from POSTED.md) + "Comment WEBSITE for yours". Then start a new series (e.g. a salon, a gym) if this one's numbers beat the single reels.
Every part: "Part N/5" visible at the top in the first frame, recap in 1 line, new reveal, cliffhanger for the next part, Follow ending (compose2 end mode "follow", chip "Day N+1 · <topic>").

Every part ends with a clear 2-option choice for the next part (A or B), and the next part builds the option the comments picked and says the result.


## Status after the 12-10 run
- Part 1 (kettle_day1) posts 12-10 14:00Z. The daily run is at ~03:40Z and makes the NEXT day's reels, so Part 2 had to be built before Part 1 even went live. Fix: Part 2 was rendered in 3 variants (ready/kettle_day2_A_went.mp4 = "We went with A", kettle_day2_A_voted.mp4 = "You picked A", kettle_day2_B_voted.mp4 = "You picked B", captions specs/cap_kettle_day2_{wA,vA,vB}.txt). The "went with A" one is scheduled for 12-11 14:00Z (Zernio 6b1a25d3b22b1bc095ffbffe).
- >>> 12-11 RUN, FIRST THING: count A/B comments on the Part 1 reel (posted 12-10 14:00Z). If A wins -> swap post 6b1a25d3b22b1bc095ffbffe to kettle_day2_A_voted.mp4 + cap vA. If B wins -> kettle_day2_B_voted.mp4 + cap vB. Zero votes or a tie -> leave "went with A". Swap = PUT /posts/<id> with new mediaItems + content, or DELETE and re-POST at 14:00Z (media URL pinned to commit f31e64d). Never claim votes that did not happen.
- Part 2 ends with the Part 3 choice: A = build your own cup (sugar / saffron / size sliders), B = pick from the shelf (grid of 6 cups). Part 3 (12-12) has the same timing problem: build BOTH A and B menu versions on the 12-11 run (each with "you picked" / "we went with" opener as needed), schedule the default, swap on the 12-12 run after counting Part 2 votes.
- Homepage visuals live in tools/kin/scenes.js (site(), buildCup(), shelf(), TH themes A/B). Kettle 71 = concept brand, always say so.

## Status after the 12-11 run
- Part 1 votes (counted 12-11 03:42Z): A = 3 (raza.in31, aabaangr73, aabaanrg73; the last two are Aabaan's personal accounts), B = 0. Part 2 (12-11 14:00Z) swapped to "You picked A" (kettle_day2_A_voted.mp4, caption cap_kettle_day2_vA.txt), post 6b1a25d3b22b1bc095ffbffe.
- Part 3 (12-12 14:00Z) = the menu, dark-gold theme. Built 3 variants: ready/kettle_day3_A_went.mp4 (scheduled default, Zernio 6b1b757455b44d2d6f91d5fa, commit 53253aa, cap_kettle_day3_wA.txt), kettle_day3_A_voted.mp4 (cap vA), kettle_day3_B_voted.mp4 (cap vB). Scene k3 in tools/kin/sat.js (query v=A|B, went=1).
- >>> 12-12 RUN, FIRST THING: count A/B comments on Part 2 (posted 12-11 14:00Z). Since 12-11 evening the post uses the HOOK re-cuts (VIEWS.md): A wins -> swap the 12-12 14:00Z post to ready/hk/kettle_day3_A_voted_hk.mp4 + specs/d1212/hk/kettle_vA.txt; B wins -> ready/hk/kettle_day3_B_voted_hk.mp4 + specs/d1212/hk/kettle_vB.txt (media URL pinned to commit 08e6e02); keep scheduledFor 14:00Z; zero/tie -> leave "went with A". Swap = PUT /posts/<id> with content + mediaItems + scheduledFor + timezone (worked on 12-11).
- Part 3 ends with the Part 4 choice: A = order goes straight to WhatsApp (chat with the order), B = a live kitchen screen (order tickets). On the 12-12 run build Part 4 in both directions with the right opener for whichever menu won (3 variants again), ending with the Part 5 choice (e.g. A = launch with a loyalty card / B = launch with a pre-order countdown), then Part 5 = full walkthrough + honest Ayinhet price.
- Series vs single reels so far: Part 1 = 64 reach (below the 12-10 average of 75) but the only reel with comments. Judge after Part 2/3 numbers before starting series #2.

## Status after the 12-12 run
- Part 2 votes (counted 12-12 03:42Z): A 1 (aabaanrg73), B 1 (aabaangr73), both Aabaan's own accounts. Tie -> Part 3 (12-12 14:00Z, post 6b1b757455b44d2d6f91d5fa) stays "we went with A" (build your own cup). No swap.
- Part 2 numbers: 126 views / 103 reach, best reel of 12-11; Part 1 now 91 / 72. The series beats the single reach reels (texts_same 43, top5 96), so plan series #2 after Part 5.
- Part 4 (12-13 14:00Z) = where the order goes. Scene k4 in tools/kin/k4.js (query v=A|B, went=1), specs specs/d1213/k4_{wA,vA,vB}.json. Built 3 variants, pinned to commit 4440df0: ready/d1213/kettle_day4_wA.mp4 (scheduled default, Zernio 6b1cc853a14080cab26ee562, caption specs/d1213/cap_k4_wA.txt), kettle_day4_vA.mp4 (cap_k4_vA.txt), kettle_day4_vB.mp4 (cap_k4_vB.txt). Frame 1 shows Part 4/5 and "Where does your order go?" (no hook.py block, that look is retired).
- >>> 12-13 RUN, FIRST THING: count A/B comments on Part 3 (posted 12-12 14:00Z, Zernio 6b1b757455b44d2d6f91d5fa; GET /inbox/comments/<instagram media id>?accountId=...). A wins -> PUT post 6b1cc853a14080cab26ee562 with kettle_day4_vA.mp4 + cap_k4_vA.txt; B wins -> kettle_day4_vB.mp4 + cap_k4_vB.txt (media URL pinned to 4440df0, keep scheduledFor 2026-12-13T14:00Z, timezone UTC). Zero or tie -> leave "went with A". Never claim votes that did not happen.
- Part 4 ends with the Part 5 choice: A = launch with a loyalty card (a stamp per cup), B = launch with a pre-order countdown to opening day. Part 5 (12-14) = full walkthrough of everything built + honest Ayinhet price (one-page from $99 / AED 349 / ₹9,999; Basic from $499 / AED 999 / ₹24,999) + "Comment WEBSITE". Build it in 3 variants again (went A / voted A / voted B for the launch feature). Then start series #2 (salon, gym or perfume brand) on 12-15.

## Status after the 12-15 run
- Part 5 was NOT posted on 12-14 (that slot went to the hiring stories and the 12-14 run left no Part 5 on the schedule). Part 4 (12-13 14:04Z, 79 views) got 0 comments -> Part 5 = "we went with A" (loyalty card). Only one variant built.
- Part 5 (12-16 14:00Z) = scene k5 in tools/kin/k5.js (query v=A|B, went=1), spec specs/d1216/k5_wA.json, ready/d1216/kettle_day5_wA.mp4 (23.3s), caption specs/d1216/cap_kettle5.txt. Recap (name, homepage, menu, WhatsApp) -> "we went with A" -> loyalty card fills up -> Ayinhet prices as on ayinhet.com (one page from $99 / AED 349 / ₹9,999; Basic from $499 / AED 999 / ₹24,999) -> SERIES 2 CHOICE: A = a hair salon, B = a gym -> "Comment A or B. We build the winner."
- Series numbers: Part 1 95, Part 2 140, Part 3 88, Part 4 79 views. Parts 3-4 were below the single reels, so series 2 is on probation: if its Part 1 and 2 don't beat the day's single-reel average, end series and use slot 4 for standalone reach formats.
- >>> 12-16 RUN: Part 5 posts 12-16 14:00Z, AFTER the 12-16 run. So the 12-16 run builds Series 2 Part 1 in BOTH directions (salon = A, gym = B; each "we went with" default; voted variants only if needed) for 12-17 14:00Z, schedules the default ("we went with A" = salon), and the 12-17 run counts A/B comments on Part 5 and swaps if B wins (or if A won by votes, swaps to the "you picked A" variant). Never claim votes that did not happen. Series 2 brand = a concept brand we name in Part 1 (say "concept brand" in every caption). sat.js already has salonSite()/gymSite() line-art screens to start from.

## >>> 12-16 20:50Z CHANGE (overrides the 12-17 RUN steps below): Series 2 Part 1 post 6b2212513f79a3d0e8c0b830 was DELETED to make room for Aabaan's cartoon-reel test on 12-17. Do NOT PUT/recreate it on 12-17. Series 2 is paused; the built Part 1 variants stay in ready/d1217/. Aabaan will say how the cartoon reels do before anything is scheduled for 12-18; do not schedule 12-18 until he confirms.

## Status after the 12-16 run: SERIES 2 = LUNE HAIR STUDIO (concept salon) or FORGE 24 (concept gym)
- Kettle 71 Part 5 (Zernio 6b20c017b3ffa05d530ff54a) posts 12-16 14:00Z and ends with the Series 2 vote: A = hair salon, B = gym.
- Series 2 Part 1 (12-17 14:00Z, Zernio 6b2212513f79a3d0e8c0b830) is scheduled as the DEFAULT "we went with A, the salon" (ready/d1217/s2p1_salon_wA.mp4, caption specs/d1217/cap_s2p1_wA.txt). Built 3 variants, all pinned to commit c59bb66:
  - s2p1_salon_wA.mp4 + cap_s2p1_wA.txt (no votes or a tie)
  - s2p1_salon_vA.mp4 + cap_s2p1_vA.txt ("You picked A. The salon. Here it is.")
  - s2p1_gym_vB.mp4 + cap_s2p1_vB.txt ("You picked B. The gym. Here it is.", Forge 24, volt/carbon/steel, hexagon dumbbell logo)
- >>> 12-17 RUN, FIRST THING: count A/B comments on Kettle Part 5 (posted 12-16 14:00Z; GET /inbox/comments/<instagram media id>?accountId=...; ignore @ayinhet's own comments and note when a vote is from Aabaan's own accounts aabaangr73/aabaanrg73). A wins -> PUT post 6b2212513f79a3d0e8c0b830 with s2p1_salon_vA.mp4 + cap vA; B wins -> s2p1_gym_vB.mp4 + cap vB (then the whole series is FORGE 24; Part 2 homepage A dark & loud / B clean & bright). Keep scheduledFor 2026-12-17T14:00:00Z, timezone UTC, media URL pinned to c59bb66. Zero/tie -> leave "we went with A". Never claim votes that did not happen.
- Every Part 1 variant ends with the Part 2 choice: the homepage, A = dark & luxe (salon) / dark & loud (gym), B = soft & bright (salon) / clean & bright (gym). The homepages are drawn in tools/kin/s2.js (luneA/luneB, forgeA/forgeB). Part 2 (12-18) = build the winning homepage, 3 variants again (went A / voted A / voted B), ending with the Part 3 choice (e.g. booking flow A = pick the stylist first / B = pick the service first).
- Plan: Part 3 booking, Part 4 WhatsApp reminders / no-shows, Part 5 launch + honest Ayinhet price (one page from $99 / AED 349 / ₹9,999; Basic from $499 / AED 999 / ₹24,999).
- Probation (from 12-15): if Part 1 and Part 2 don't beat the same day's single-reel average views, end the series after Part 2's choice and use 14:00Z for standalone reach formats.

## Status after the 12-17 run
- Kettle Part 5 (12-16 14:05Z): 37 views / 27 reach, 3.1s avg watch, 93% skip, 0 comments. No votes -> Series 2 = "we went with A", the salon (Lune Hair Studio).
- Series 2 is still PAUSED (12-16 20:50Z). s2p1_salon_wA.mp4 is proposed for 12-18 14:00Z, waiting on Aabaan's yes with the rest of Friday's reels. Do not schedule it until he says so.
- Series vs singles: Kettle Parts 3/4/5 = 88 / 79 / 37 views vs that day's single reels ~100-150. The series is NOT beating single reels. Probation stands: if S2 Part 1 and Part 2 don't beat the same day's single-reel average, end the series and use 14:00Z for standalone reach formats (guess_business-style quizzes had the best watch time).
- If S2 Part 1 posts 12-18, the 12-19 run counts A/B on it (homepage: A dark & luxe / B soft & bright) and builds Part 2 (luneA/luneB in tools/kin/s2.js).

## Status after the 12-18 run
- 12-18 had nothing scheduled (Friday set waiting on Aabaan). Series 2 Part 1 (Lune Hair Studio, "we went with A") is scheduled for 12-19 14:00Z, pinned to the 12-18 commit. No votes exist yet, so no voted variants needed.
- >>> 12-20 RUN: Part 2 (homepage) is for 12-20 14:00Z, but Part 1 posts 12-19 14:00Z, AFTER the 12-19 run. So the 12-19 run builds Part 2 in 3 variants (went A / voted A / voted B: luneA dark & luxe, luneB soft & bright, tools/kin/s2.js), schedules "we went with A", and the 12-20 run... no: Part 2 posts 12-20 14:00Z, so the 12-20 run (03:41Z) counts A/B on Part 1 and swaps the 12-20 post if votes say so. Ends with the Part 3 choice: booking flow A = pick the stylist first / B = pick the service first. Never claim votes that did not happen.
- Probation still applies: Kettle Parts 3-5 did 88 / 79 / 51 views while the cartoon skits did 153-270. If S2 Part 1 lands below the same day's single-reel average, end Series 2 after Part 2 and use 14:00Z for a standalone format.

## 12-18 19:53Z: Series 2 Part 1 (Lune, 12-19 14:00Z, Zernio 6b24b15a) DELETED — Saturday became 5 cartoon v2 reels on Aabaan's word. Series 2 stays paused; nothing to count on 12-20.

## 12-19 run: SERIES 3 = RAFI'S CAFÉ (cartoon, concept café), Part 1 posts 12-20 14:00Z
- Kettle 71 numbers never beat single reels and Series 2 (Lune) is paused on Aabaan's word, so the series moved into the cartoon style that broke out on 12-18 (1,193-1,874 views per skit). Characters: Rafi (café owner, lib.js rafi), Maya (af_heart), Zaid the nephew (lib.js zaid). Rafi's Café = cartoon concept café; say so in every caption.
- Part 1 (tools/cartoon2/d1220/rafi1): "PART 1/5 · RAFI'S CAFÉ" badge from frame 1. Empty café -> Maya searches "coffee near me", Rafi's has no photos/menu, she skips it and walks past his window with another café's cup. Ends with the Part 2 choice: A = we build Rafi a website with his menu, B = his nephew runs his Instagram. Comment box "A or B".
- >>> 12-20 RUN: Part 1 posts 12-20 14:00Z, AFTER the 12-20 run, so there are no votes yet. Build Part 2 as "we went with A" (website) and schedule it for 12-21 14:00Z; ALSO render a B variant (Zaid's Instagram) if time allows. The 12-21 run counts A/B comments on Part 1 (ignore @ayinhet and note Aabaan's own accounts aabaangr73/aabaanrg73) and swaps the 12-21 post to "you picked A/B" only if real votes say so. Never claim votes that did not happen.
- Plan: Part 2 the fix (website or Instagram), Part 3 ordering ahead, Part 4 WhatsApp / loyalty, Part 5 launch + honest Ayinhet price (one page from $99 / AED 349 / ₹9,999; Basic from $499 / AED 999 / ₹24,999).
- Probation: if Part 1 lands well below the same day's cartoon singles, end the series after Part 2 and keep 14:00Z for standalone cartoon skits.

## 12-20 run: Rafi's Café Part 2 for 12-21 14:00Z
- Part 1 posts 12-20 14:00Z, after this run, so no votes could be counted. Part 2 = "we went with A" (website), Zernio 6b2753ea4b96248f76a2e5e3, ready/d1221/rafi2_wA.mp4, caption specs/d1221/cap_rafi2_wA.txt, commit 2d54de5. Frame 1: PART 2/5 badge + "LAST TIME: SHE WALKED PAST" + A/B cards, B slides away. Rafi "A website? I just make coffee!" -> site builds (photos, menu, open now) -> next day Maya searches, Rafi's shows up with menu + photos -> she walks in, "One karak, please." -> Part 3 choice.
- Also built: ready/d1221/rafi2_vA.mp4 + cap_rafi2_vA.txt ("You picked A"). NOT built: a B variant (nephew runs his Instagram).
- >>> 12-21 RUN, FIRST THING: count A/B comments on Part 1 (posted 12-20 14:00Z, Zernio 6b26039c3b51d7af1b9790aa; ignore @ayinhet, note Aabaan's own accounts aabaangr73/aabaanrg73). A wins -> PUT post 6b2753ea4b96248f76a2e5e3 with rafi2_vA.mp4 + cap_rafi2_vA.txt (media pinned to 2d54de5, keep scheduledFor 2026-12-21T14:00:00Z, timezone UTC). B wins -> build Part 2 B (Zaid runs the Instagram) from tools/cartoon2/d1221/rafi2/scene.js before 14:00Z and swap; it must still end with a Part 3 choice. Zero or tie -> leave "we went with A". Never claim votes that did not happen.
- Part 3 (12-22) = the Part 3 choice from Part 2's comments: A order ahead on the website / B loyalty card on her phone. Parts 4-5 per plan (WhatsApp, launch + honest Ayinhet price).
- Probation: compare Part 1 (12-20 14:00Z) with that day's 4 other reels. If it lands well below them, end the series after Part 2 and use 14:00Z for standalone cartoon skits.

## 12-21 run: Rafi's Café Part 3 for 12-22 14:00Z
- Part 1 (12-20 14:03Z): 161 views / 132 reach, 7.7s avg watch, 59% skip, 0 comments -> no votes -> Part 2 (12-21 14:00Z, 6b2753ea4b96248f76a2e5e3) left as "we went with A". No swap.
- Part 3 = "we went with A" (order ahead), Zernio 6b28a47bf716f8f04c94ac71, ready/d1222/rafi3.mp4, caption specs/d1222/cap_rafi3.txt, commit ac41a5a. Part 2 posts after this run, so no votes could be counted; only the went-with-A version was built (scene reads VOTED from line 1 if a "You picked A" variant is ever needed).
- Part 3 ends with the Part 4 choice: A = every order pings Rafi's WhatsApp / B = a loyalty card on her phone.
- >>> 12-22 RUN: count A/B comments on Part 2 (posted 12-21 14:00Z) for the record (Part 3 is already built as "went with A" because Part 2's choice was order ahead vs loyalty card and Part 3 can't wait). Then build Part 4 from the Part 3 choice: Part 3 posts 12-22 14:00Z, after the 12-22 run, so Part 4 = "we went with A" (WhatsApp order pings) unless Aabaan says otherwise. Part 5 = launch + honest Ayinhet price (one page from $99 / AED 349 / ₹9,999; Basic from $499 / AED 999 / ₹24,999). Never claim votes that did not happen.
- Probation: Part 1 landed well below that day's singles (161 vs 299). The series was continued because Part 2 already promises Part 3 and Aabaan's daily rule makes slot 4 the series; asked Aabaan in the 12-21 report whether to finish at Part 5 or end early. If Part 2 also lands well below the day's singles, recommend wrapping up at Part 5 and NOT starting a new series.

## 12-23 run: no series running
- Rafi's Café stopped at Part 2 on Aabaan's 12-22 swap (Part 3 deleted). Part 2 (12-21 14:04Z): 123 views, 77% skip, 0 comments, so 0 A/B votes.
- Series record: Kettle Parts 1-5 = 95 / 140 / 88 / 79 / 51 views; Rafi Parts 1-2 = 169 / 123. Every part landed below the same day's single reels, so per the daily-run rule no new series was started.
- Slot 4 (14:00Z) on 12-24 is a standalone sketch reach reel ("3 people who text your business at midnight", comment 1/2/3). Asked Aabaan in the 12-23 report whether he wants a sketch-style series anyway (e.g. a café built over 5 days); if he says yes, Part 1 goes in slot 4 with the A/B ending.

## 12-24 run: still no series running
- No reply from Aabaan on the 12-23 question (sketch-style series or not), so slot 4 (14:00Z) on 12-25 is again a standalone sketch reach reel: "Christmas morning when you run a small business" (comment SAME). Slot 5 = "Rate this shop 1-10" (comment a number). Reach formats so far in sketch style: list 1-2-3 (midnight, 12-24), A/B/C excuses (12-24), relatable moment + word (noel, 12-25), rate 1-10 (12-25).
- If Aabaan says yes to a sketch series, Part 1 goes in slot 4 with a clear A/B ending (show A and B one beat each, compose box "A or B"), and the next run builds what the comments pick (or "we went with A" if there are no votes).

## 12-25 run: still no series running
- No reply from Aabaan on a sketch series, so slot 4 (14:00Z) on 12-26 is a standalone sketch reach reel again: "your first customer is family" (comment AUNTY). Slot 5 = new format "Guess the ending" (comment A, B or C).
- Reach formats so far in sketch style: list 1-2-3 (midnight 180 views), A/B/C excuses (134), relatable moment + word (noel), rate 1-10 (rate), POV story + word (aunty), guess the ending (guess). Lists did worst, so reach reels now tell a POV story with a twist like the lead reels.


## 12-26 run: still no series running
- No reply from Aabaan on a sketch series, so slot 4 (14:00Z) on 12-27 is a standalone sketch reach reel again: "last price?" haggling with a next-day twist (comment LAST PRICE). Slot 5 = "Rate this restaurant 1-10" (repeats the 12-25 rate format, which got 672 views, the best reach reel since 12-18).
- Reach formats so far in sketch style: list 1-2-3 (midnight 198), A/B/C excuses (145), relatable moment + word (noel 136), rate 1-10 (rate 672), POV story + word (aunty, 12-26), guess the ending (guess, 12-26). Rate 1-10 is the only reach format that beat the leads.


## 12-29 run: still no series running
- No runs on 12-27/12-28, and still no reply from Aabaan on a sketch series, so slot 4 stays a standalone sketch reach reel: 12-29 "I'll come back tomorrow" (comment TOMORROW), 12-30 "a customer texts just Hi" (comment HI). Slot 5: 12-29 "would you go back?" (YES or NO, new), 12-30 "spot the mistakes" on a made-up bakery profile (a number, new).
- Reach formats so far in sketch style: list 1-2-3 (midnight 198), A/B/C excuses (145), relatable moment + word (noel 147), rate 1-10 (rate 817, table 396), POV story + word (aunty 294, last price 971), guess the ending (guess 143). "A moment every shop owner knows" + one word (LAST PRICE) and rate 1-10 are the only reach formats that beat the leads, so 12-29/12-30 lean on that.

## 12-30 run: still no series running
- Still no reply from Aabaan on a sketch series, and the series record (every Kettle and Rafi part below the same day's singles) still says no, so slot 4 (14:00Z) on 12-31 is a standalone NYE reach reel: "midnight on New Year's Eve when you run a business" (countdown of customer messages, comment 2027). Slot 5 = "rate this café on NYE 1-10" (Bean There, the made-up café from the 12-29 "would you go back?" reel).
- Reach formats so far in sketch style: list 1-2-3 (midnight 198), A/B/C excuses (145), relatable moment + word (noel 147, tomorrow 160, hi 12-30), rate 1-10 (rate 820, table 397), POV story + word (aunty 295, last price 972), guess the ending (144), YES/NO would you go back (266), spot the mistakes (12-30). Rate 1-10 and "last price" are still the only reach formats that beat the leads.
- 12-31 is the last day of the 10K / 2.5M target window. From 01-01 the plan needs Aabaan's word: keep the daily 3+2 sketch mix, or change the targets.

## 12-31 run: still no series running
- 12-31 was the last day of the 10K / 2.5M target window; still no reply from Aabaan on a sketch series or on the plan after 12-31, so the daily 3+2 sketch mix continues for 01-01 and the series stays off. Series record unchanged: every Kettle and Rafi part landed below the same day's singles.
- Slot 4 (14:00Z) on 01-01 = standalone sketch reach reel "I'll pay you next year" (comment NEXT YEAR). Slot 5 = NEW format "Would you rather" (comment 1 or 2).
- Reach formats so far in sketch style: list 1-2-3 (midnight 198), A/B/C excuses (145), relatable moment + word (noel 147, tomorrow 175, hi 41), rate 1-10 (rate 820, table 397), POV story + word (aunty 295, last price 972), guess the ending (144), YES/NO would you go back (388), spot the mistakes (41). The two 12-30 formats (hi, spot) were the worst of the sketch run; judging a business (rate, would you go back) and money moments (last price) are what still work.

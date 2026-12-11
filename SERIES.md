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
- >>> 12-12 RUN, FIRST THING: count A/B comments on Part 2 (posted 12-11 14:00Z). A wins -> swap the 12-12 14:00Z post to kettle_day3_A_voted + cap vA; B wins -> kettle_day3_B_voted + cap vB; zero/tie -> leave "went with A". Swap = PUT /posts/<id> with content + mediaItems + scheduledFor + timezone (worked on 12-11).
- Part 3 ends with the Part 4 choice: A = order goes straight to WhatsApp (chat with the order), B = a live kitchen screen (order tickets). On the 12-12 run build Part 4 in both directions with the right opener for whichever menu won (3 variants again), ending with the Part 5 choice (e.g. A = launch with a loyalty card / B = launch with a pre-order countdown), then Part 5 = full walkthrough + honest Ayinhet price.
- Series vs single reels so far: Part 1 = 64 reach (below the 12-10 average of 75) but the only reel with comments. Judge after Part 2/3 numbers before starting series #2.

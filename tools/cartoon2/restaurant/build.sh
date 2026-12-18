cd /home/claude/cart/restaurant
(echo -n "const TL="; cat tl/timeline.json; echo ";"; echo "const CLINIC_DIR='/home/claude/cap/clinic2', CLINIC_N=147, CLINIC_RATE=1.1;"; cat rs.js) > rs_full.js

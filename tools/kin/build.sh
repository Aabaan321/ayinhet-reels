#!/bin/bash
# kin.html = series.html helpers (without its render line) + scenes.js + sat.js (12-12 scenes)
D=$(dirname "$0")
grep -v '^window.render' $D/../series/series.html | sed '/<\/script><\/body><\/html>/d' > $D/kin.html
cat $D/scenes.js >> $D/kin.html
[ -f $D/sat.js ] && cat $D/sat.js >> $D/kin.html
[ -f $D/k4.js ] && cat $D/k4.js >> $D/kin.html
[ -f $D/k5.js ] && cat $D/k5.js >> $D/kin.html
[ -f $D/s2.js ] && cat $D/s2.js >> $D/kin.html
[ -f $D/myth.js ] && cat $D/myth.js >> $D/kin.html
echo '</script></body></html>' >> $D/kin.html

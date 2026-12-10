#!/bin/bash
# kin.html = series.html helpers (without its render line) + scenes.js
D=$(dirname "$0")
grep -v '^window.render' $D/../series/series.html | sed '/<\/script><\/body><\/html>/d' > $D/kin.html
cat $D/scenes.js >> $D/kin.html
echo '</script></body></html>' >> $D/kin.html

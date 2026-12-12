#!/bin/sh
# Vyrenderuje vybrané diagramy předmětu do PNG (tmavý i světlý motiv) pro kontrolu: tools/dgshot.sh <předmět> <OBJ> <výstup-bez-přípony> fn1 fn2 …
# Potřebuje zkompilovaný tools/shot.swift v $SHOT (výchozí /tmp/shot).
cd "$(dirname "$0")/.." || exit 1
s=$1 obj=$2 out=$3; shift 3
SHOT=${SHOT:-/tmp/shot}
for t in dark light; do
  f=_dg-$t.html
  { echo "<!doctype html><html data-theme=\"$t\"><head><meta charset=utf-8><link rel=stylesheet href=\"assets/style.css\"></head><body style=\"padding:16px;width:780px\">"
    for x in assets/dg.js assets/dg-net.js subjects/$s/diagrams.js; do echo "<script src=\"$x\"></script>"; done
    echo "<div id=o></div><script>document.getElementById('o').innerHTML=[$(printf "'%s'," "$@")].map(n=>'<p style=\"font:12px monospace;margin:14px 0 4px\">'+n+'</p><div class=dg>'+$obj[n]()+'</div>').join('')</script></body></html>"; } > "$f"
  SHOT_W=812 SHOT_H=${SHOT_H:-3000} "$SHOT" "$PWD" "$PWD/$f" "$out-$t.png"
  rm -f "$f"
done

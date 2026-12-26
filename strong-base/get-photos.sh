#!/usr/bin/env bash
# Downloads the demo photos plan.js uses into img/. They are not committed:
# free-exercise-db says not to assume its photos are public domain.
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p img
base=https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises
ids=$(node -e 'const s=require("fs").readFileSync("plan.js","utf8");const[E,M]=new Function(s+";return [EX,MOVE]")();console.log([...new Set([...Object.values(E).map(e=>e.img),...Object.keys(M)])].join("\n"))')
for id in $ids; do for n in 0 1; do curl -sfSL -o "img/${id}_$n.jpg" "$base/$id/$n.jpg"; done; done
echo "$(ls img | wc -l) photos ready"

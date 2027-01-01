#!/bin/bash
# run inside kit/ : turns the real website recordings (site/*.mp4) into frames for site.js
set -e
mkdir -p fr_site; echo "{" > fr_site/n.tmp
for f in site/*.mp4; do n=$(basename $f .mp4); mkdir -p fr_site/$n; ffmpeg -y -loglevel error -i $f -q:v 2 fr_site/$n/%04d.jpg; echo "\"$n\":$(ls fr_site/$n | wc -l)," >> fr_site/n.tmp; done
echo '"_":0}' >> fr_site/n.tmp; mv fr_site/n.tmp fr_site/index.json; echo ready

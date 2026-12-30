#!/bin/bash
# run inside kit/ after script.json, main.js and audio.py are ready: full render -> out.mp4
set -e
rm -f part*.mp4 out.mp4
python3 audio.py
python3 render.py 0 >r0.log 2>&1 & A=$!; python3 render.py 1 >r1.log 2>&1 & B=$!
wait $A; wait $B
printf "file part0.mp4\nfile part1.mp4\n" > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4
ffprobe -v error -show_entries format=duration,size -of compact out.mp4

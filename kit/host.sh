#!/bin/bash
# usage (inside kit/): ./host.sh <name>.mp4 -> puts out.mp4 alone on branch "upload" (replaces the last one, keeps the repo small) and prints its public URL
set -e
N=$1; U=$(git config --get remote.origin.url); T=$(mktemp -d); cp out.mp4 "$T/$N"; cd "$T"
git init -q -b upload; git add "$N"; git commit -qm "Video for upload: $N"; git push -q -f "$U" upload 1>&2
P=$(echo "$U" | sed -E 's#.*github.com/##; s#\.git$##'); echo "https://raw.githubusercontent.com/$P/$(git rev-parse HEAD)/$N"

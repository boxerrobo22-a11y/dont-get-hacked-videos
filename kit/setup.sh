#!/bin/bash
# run inside kit/ : installs 3D library, voice model and Python packages
set -e
pip install -q sherpa-onnx soundfile numpy scipy --break-system-packages 2>&1 | grep -i "^error" || true
python3 -c "import playwright" 2>/dev/null || pip install -q playwright --break-system-packages
[ -d node_modules/three ] || npm i --no-save --no-audit --no-fund three@0.188.0 >/dev/null
mkdir -p voice fr vo
[ -d voice/kokoro-multi-lang-v1_0 ] || curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2 | tar xj -C voice
python3 lexfix.py wants passwords admins "players'" "leaderboards=l ˈ i d ə ɹ b ˈ ɔ ɹ d z" "tries=t ɹ ˈ I z" "minutes=m ˈ ɪ n ə t s" "ayy=ˈ A" meteors "leaderboard=l ˈ i d ə ɹ b ˈ ɔ ɹ d"
echo ready

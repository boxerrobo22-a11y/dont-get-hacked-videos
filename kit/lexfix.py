"""Teach the voice missing plurals/inflections. usage: lexfix.py word1 word2 ...  (or word=phonemes)"""
import sys
p='voice/kokoro-multi-lang-v1_0/lexicon-us-en.txt';d={}
for l in open(p,encoding='utf8'):
    a=l.rstrip('\n').split(' ',1)
    if len(a)==2:d.setdefault(a[0].lower(),a[1])
with open(p,'a',encoding='utf8') as f:
    for w in sys.argv[1:]:
        if '=' in w:k,v=w.split('=',1)
        else:
            k=w.lower();b=k.rstrip("'")
            if k in d:continue
            v=d.get(b) or (d[b[:-1]]+(' s' if b[-2] in 'ptkf' else ' z') if b.endswith('s') and b[:-1] in d else None)
            if not v:print('NO PHONEMES for',k,'- reword the line');continue
        f.write(f'{k} {v}\n');d[k]=v;print('added',k,v)

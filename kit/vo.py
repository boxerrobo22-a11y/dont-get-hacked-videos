"""script.json [[key,text],...] -> vo/<key>.wav + vo/vo.json. Optional: VOICE=<id> SPEED=<x>"""
import json,os,sys,subprocess
if len(sys.argv)<2:
    p=subprocess.run([sys.executable,__file__,'run'],capture_output=True,text=True);print(p.stdout)
    bad=[l for l in p.stderr.splitlines() if 'OOV' in l];print('\n'.join(bad));
    if p.returncode:print(p.stderr[-1500:])
    sys.exit(p.returncode or (3 if bad else 0))
import sherpa_onnx as so,soundfile as sf,numpy as np
D='voice/kokoro-multi-lang-v1_0/';os.makedirs('vo',exist_ok=True)
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=D+'model.onnx',voices=D+'voices.bin',tokens=D+'tokens.txt',lexicon=D+'lexicon-us-en.txt',lang='en-us',data_dir=D+'espeak-ng-data'),num_threads=2)))
o=[]
for k,x in json.load(open('script.json')):
    a=t.generate(x,sid=int(os.environ.get('VOICE',18)),speed=float(os.environ.get('SPEED',1)));y=np.array(a.samples);n=np.where(abs(y)>.012)[0];y=y[max(0,n[0]-600):n[-1]+1800]
    sf.write(f'vo/{k}.wav',y,a.sample_rate);d=len(y)/a.sample_rate;o.append(dict(k=k,t=x,d=d));print(k,round(d,2))
json.dump(o,open('vo/vo.json','w'));print('total',sum(x['d'] for x in o))

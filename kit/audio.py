import numpy as np,json,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
R=48000;V=json.load(open('vo/vo.json'));c=.2
for v in V: v['s']=c;c+=v['d']+.2;v['e']=c
V[-1]['e']+=1.3;D=V[-1]['e'];n=int(D*R);vo=np.zeros(n+R);rng=np.random.default_rng(2)
for v in V:
    y,r=sf.read(f"vo/{v['k']}.wav");y=resample_poly(y,2,1) if r==24000 else y;i=int(v['s']*R);vo[i:i+len(y)]+=y
vo/=abs(vo).max()
mu=np.zeros(n+4*R);fx=np.zeros(n+4*R)
def add(b,t,y,g=1):
    i=int(t*R)
    if 0<=i<n:b[i:i+len(y)]+=g*y[:len(b)-i]
T=lambda d:np.arange(int(d*R))/R
f=lambda m:440*2**((m-69)/12)
bpm=140;b=60/bpm
def kick():t=T(.28);return np.sin(2*np.pi*(48*t+ 14*(1-np.exp(-t*32))/ .9))*np.exp(-t*13)
def hat():t=T(.05);return np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*75)*.3
def snare():t=T(.17);return (rng.standard_normal(len(t))*.6+np.sin(2*np.pi*190*t))*np.exp(-t*24)*.6
def pl(m,d=.22):t=T(d);x=f(m)*t;return (np.sign(np.sin(2*np.pi*x))*.35+np.sin(2*np.pi*x))*np.exp(-t*11)*np.minimum(1,t*400)
def bass(m,d):t=T(d);return np.tanh(2.2*np.sin(2*np.pi*f(m)*t))*np.exp(-t*3)*np.minimum(1,t*200)
ch=[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67])]
k=0
while k*b/2<D:
    t=k*b/2;root,no=ch[(k//8)%4]
    if k%2==0:add(mu,t,kick(),.85)
    if k%4==2:add(mu,t,snare(),.5)
    add(mu,t,hat(),.5 if k%2 else .25)
    if k%2 or k%8==0:add(mu,t,bass(root-12+ (12 if k%8==7 else 0),.2),.4)
    add(mu,t,pl(no[[0,2,1,3,2,0,3,1][k%8]]+12),.17);k+=1
mu=sosfilt(butter(2,9000,fs=R,output='sos'),mu)
def pop(p=700):t=T(.11);return np.sin(2*np.pi*(p*t+p*2.5*t*t))*np.exp(-t*32)
def whoosh():t=T(.35);return sosfilt(butter(2,[500,4500],'band',fs=R,output='sos'),rng.standard_normal(len(t)))*np.sin(np.pi*t/.35)**2
def boom():t=T(.7);return np.tanh(2*np.sin(2*np.pi*(95*t-45*t*t))*np.exp(-t*6)+rng.standard_normal(len(t))*np.exp(-t*13)*.7)
def coin(p=88):t=T(.35);return (np.sin(2*np.pi*f(p)*t)*(t<.07)+np.sin(2*np.pi*f(p+5)*t)*(t>=.07))*np.exp(-t*8)
def tick():t=T(.03);return np.sin(2*np.pi*1900*t)*np.exp(-t*170)
S={}
p=0
for v in V:S[v['k']]=(p,v['e']-p);p=v['e'];
for k,(s,d) in S.items():
    if s:add(fx,s-.1,whoosh(),.35)
at=lambda k,x:S[k][0]+x
add(fx,at('hook',.05),pop(),.5)
for x in(2.85,3.03,3.21,3.7):add(fx,at('start',x),tick(),.5)
for i in range(6):add(fx,at('start',4.35+i*.2),tick(),.35)
for i in range(18):add(fx,at('hack',i*.078),tick(),.3)
add(fx,at('hack',1.45),boom(),.6);add(fx,at('owner',1.05),boom(),.65)
d=S['levels'][1]
for i in range(5):add(fx,at('levels',.35+(d-.75)*i/4.99 if i else .05),pop(500+i*130),.5)
for i,m in enumerate((72,76,79,84)):add(fx,at('rank',.65+i*.09),pl(m,.4),.35)
for i in range(9):add(fx,at('shop',.2+i*.36),coin(86+i%3*2),.13)
for i in range(3):add(fx,at('style',.05+i*1.2),pop(800),.3)
for i in range(12):add(fx,at('clan',.05+i*.07),pop(420+i*50),.22)
for x in(.35,1.75,2.25,3.1):add(fx,at('team',x),pop(650),.45)
for x in(.35,.9,1.45):add(fx,at('feedback',x),pop(750),.45)
add(fx,at('cta',.05),boom(),.3);add(fx,at('cta',.4),pop(),.45)
vo=vo[:n];env=np.convolve(abs(vo),np.ones(6000)/6000,'same');duck=1-.45*np.minimum(1,env/.06)
m=vo*.92+mu[:n]*.2*duck+fx[:n]*.38;fo=np.minimum(1,(n-np.arange(n))/(R*.5));m*=fo;m=np.tanh(m*1.05)
sf.write('mix.wav',np.stack([m,m],1),R);print(D,abs(m).max())

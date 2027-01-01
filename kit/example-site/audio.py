import numpy as np,json,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
R=48000;V=json.load(open('vo/vo.json'));c=.12
for v in V:v['s']=c;c+=v['d']+(.06 if v['k'].startswith('more') else .2);v['e']=c   # same times as main.js
V[-1]['e']+=.9;D=V[-1]['e'];n=int(D*R);vo=np.zeros(n+R);rng=np.random.default_rng(5)
for v in V:
    y,r=sf.read(f"vo/{v['k']}.wav");y=resample_poly(y,2,1) if r==24000 else y;i=int(v['s']*R);vo[i:i+len(y)]+=y
vo/=abs(vo).max()
mu=np.zeros(n+4*R);fx=np.zeros(n+4*R)
def add(b,t,y,g=1):
    i=int(t*R)
    if 0<=i<n:b[i:i+len(y)]+=g*y[:len(b)-i]
T=lambda d:np.arange(int(d*R))/R
f=lambda m:440*2**((m-69)/12)
bpm=126;b=60/bpm
def kick():t=T(.3);return np.sin(2*np.pi*(46*t+12*(1-np.exp(-t*30))))*np.exp(-t*11)
def hat():t=T(.05);return np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*80)*.3
def snare():t=T(.3);return (rng.standard_normal(len(t))*.7+np.sin(2*np.pi*180*t))*np.exp(-t*13)*.5
saw=lambda m,t,d=0:2*((f(m)*(1+d)*t)%1)-1
def pl(m,d=.3):t=T(d);return (saw(m,t)+saw(m,t,.006))*.3*np.exp(-t*9)*np.minimum(1,t*300)
def bass(m,d):t=T(d);return np.tanh(1.5*(saw(m,t)+np.sin(2*np.pi*f(m)*t)))*np.exp(-t*5)*np.minimum(1,t*200)*.6
def pad(no,d):
    t=T(d);return sosfilt(butter(2,1400,fs=R,output='sos'),sum(saw(m,t,.003*(i-1)) for i,m in enumerate(no)))*np.minimum(1,t*3)*np.minimum(1,(d-t)*3)*.12
ch=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])];S={v['k']:v['s'] for v in V}
k=0
while k*b/4<D:
    t=k*b/4;root,no=ch[(k//16)%4];quiet=S['hacked']-.1<t<S['revenge'] or t>S['cta']+2.4
    if k%16==0:add(mu,t,pad(no,min(4*b,D-t+1)),.9)
    if not quiet:
        if k%4==0:add(mu,t,kick(),.9)
        if k%8==4:add(mu,t,snare(),.5)
        add(mu,t,hat(),.45 if k%4==2 else .2)
        add(mu,t,bass(root-(0 if k%4 else 12),.16),.34)
        if k%2==0 or k%16 in(7,15):add(mu,t,pl(no[[0,2,1,2,0,1,2,1][(k//2)%8]]+12),.16)
    k+=1
mu=sosfilt(butter(2,9000,fs=R,output='sos'),mu)
def pop(p=700):t=T(.11);return np.sin(2*np.pi*(p*t+p*2.5*t*t))*np.exp(-t*32)
def whoosh():t=T(.35);return sosfilt(butter(2,[500,4500],'band',fs=R,output='sos'),rng.standard_normal(len(t)))*np.sin(np.pi*t/.35)**2
def boom():t=T(.7);return np.tanh(2*np.sin(2*np.pi*(95*t-45*t*t))*np.exp(-t*6)+rng.standard_normal(len(t))*np.exp(-t*13)*.7)
def coin(p=88):t=T(.35);return (np.sin(2*np.pi*f(p)*t)*(t<.07)+np.sin(2*np.pi*f(p+5)*t)*(t>=.07))*np.exp(-t*8)
def tick():t=T(.03);return np.sin(2*np.pi*1900*t)*np.exp(-t*170)
for v in V[1:]:add(fx,v['s']-.12,whoosh(),.3)
for i in range(4):add(fx,S['hack']+.9+i*.5,tick(),.5)
add(fx,S['granted']+.1,boom(),.35)
for k in('granted','words','revenge'):
    for i,m in enumerate((76,79,83,88)):add(fx,S[k]+.35+i*.07,coin(m),.28)
t=T(1.3);add(fx,S['hacked'],np.sin(2*np.pi*(620+190*np.sign(np.sin(2*np.pi*2.6*t)))*t)*.25*np.minimum(1,(1.3-t)*3),.45);add(fx,S['hacked'],boom(),.4)
for k in('more1','more2','more3','more4'):add(fx,S[k],pop(600),.5)
c=V[-1]['e']-.9-2.05;add(fx,c,pop(),.6);add(fx,c+.75,pop(900),.6);add(fx,D-.8,coin(88),.3)
vo=vo[:n];env=np.convolve(abs(vo),np.ones(6000)/6000,'same');duck=1-.45*np.minimum(1,env/.06)
m=vo*.92+mu[:n]*.2*duck+fx[:n]*.34;fo=np.minimum(1,(n-np.arange(n))/(R*.5));m*=fo;m=np.tanh(m*1.05)
sf.write('mix.wav',np.stack([m,m],1),R);print(D,abs(m).max())

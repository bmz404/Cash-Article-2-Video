import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.ndimage import uniform_filter1d
R=48000
rng=np.random.default_rng(123456)
sin,cos,exp,pi=np.sin,np.cos,np.exp,np.pi
def time(d):return np.arange(round(R*d))/R
def phase(freq):return 2*pi*np.cumsum(freq)/R
def noise(t,l,h):
 q=sosfilt(butter(2,[l,h],fs=R,btype='bandpass',output='sos'),rng.normal(size=t.size))
 return q/q.std()
def hit(start,a,level,pan=0,send=.17):
 for dest in locations(start):emit(dest,a,level,pan,send)
def emit(start,a,level,pan=0,send=.17):
 if start<0 or start>=N/R:return
 i=int(start*R);n=min(len(a),N-i);z=a[:n];p=np.broadcast_to(pan,a.shape)[:n]
 z=z/(np.max(abs(z))+1e-10)*level
 b=z[:,None]*np.sqrt(np.stack([1-p,1+p],axis=1))
 Y[i:i+n]+=b;wet[i:i+n]+=send*b
def glass(at,f,g,p=0,d=.42,ratio=2.01,index=2.3,rev=False):
 t=time(d);ph=2*pi*t*f
 a=(sin(ph+index*exp(-t*39)*sin(ph*ratio))+.26*sin(ph*2.003)+.1*sin(ph*3.013))*exp(-5*t/d)*np.minimum(t/.002,1)
 hit(at,a[::-1] if rev else a,g,p,.39)
def glide(at,d,lo,hi,g,p=0,tail=.44,shape=1):
 t=time(d);u=t/d;ph=phase(lo*(hi/lo)**(1-(1-u)**shape))
 z=sin(ph+.42*sin(2*ph)*exp(-t*15))+.23*sin(ph*2.005)
 hit(at,z*np.sin(u*pi)**tail*np.exp(-2*u),g,p,.22)
def tactile(at,g,p,f,d=.061):
 t=time(d);h=2*pi*f*t
 a=(sin(h)+.43*sin(h*2.79)+.32*sin(h*1.38))*exp(-6*t/d)+noise(t,1300,7200)*.9*exp(-16*t/d)+noise(t,240,900)*.6*exp(-5*t/d)
 hit(at,a*np.minimum(t/.0007,1),g,p,.06)
def air(at,d,g,pan,low,high,dir=1):
 t=time(d);u=t/d;v=u if dir>0 else 1-u
 a=noise(t,low,high);b=noise(t,low*.51,low*1.55)
 z=(a*(1-v)+b*v)*.83
 z+=.32*sin(phase(102+505*(1-v)**2))
 hit(at,np.tanh(z)*sin(pi*u)**2.8,g,pan*(2*u-1),.18)
def pluck(at,f,g,p,d):
 t=time(d);z=0.
 for j in range(1,13):
  ph=2*pi*f*j*(1+.00008*j*j)*t
  z+=sin(pi*.23*j)/j**.82*exp(-(3+.56*j)*t/d)*(sin(ph)+.7*sin(ph*1.002))
 hit(at,(z+.17*noise(t,600,3800)*exp(-90*t))*np.minimum(t/.003,1),g,p,.32)
# Gesture-specific sounds for the full cut
def latch(a,f=480,p=.1,g=.17):
 tactile(a,g,p,f,.058);tactile(a+.039,g*.43,p,1.72*f,.032)
def sweep(a,d,low,high,g,p):
 t=time(d);u=t/d;f=low*(high/low)**u
 hit(a,(sin(phase(f)+.5*sin(phase(1.51*f)))+.3*noise(t,760,4200))*sin(pi*u)**2,g,p*cos(pi*u),.26)
def motor(a,d,f,p,g):
 t=time(d);u=t/d
 hit(a,(.72*sin(phase(f*(1+.37*sin(pi*u))))+.45*noise(t,220,970)+noise(t,1640,5200)*.24)*sin(pi*u)**1.7,g,p,.07)
def shortkeys(a,n,p,g=.14):
 for j in range(n):
  tactile(a,g*rng.uniform(.57,1.12),p+.05*sin(j),rng.uniform(381,903),rng.uniform(.031,.067));a+=rng.uniform(.046,.109)
def dust(a,d,g,p):
 t=time(d);u=t/d
 hit(a,noise(t,2300,8240)*sin(pi*u)**2*(.68+.23*sin(t*158)),g,p,.035)
def chime(a,notes,step,g,d,p):
 for j,f in enumerate(notes):glass(a+j*step,f,g*(1-.09*j),p+.07*j,d,1.45+.52*j,.63)
def locations(start):
 for o in shots:
  if o['kind'] in generic or 'fx' in o:continue
  a,b=spans[o['kind']]
  if a<=start<b:yield o['at']+(start-a)/(b-a)*(o['end']-o['at'])

generic={'point','steps','listen','still','footage','intro','hook','codex','suno','matrix','tracks'}
def design(plan,x):
 global Y,wet,N,shots,spans
 shots=plan['scenes'];spans=plan['spans'];N=len(x);Y=np.zeros((N,2),np.float32);wet=Y.copy()
 air(18.076,.44,.15,.38,330,2760)
 glide(18.752,.231,250,632,.122,.42,.43,2)
 tactile(18.925,.127,.18,617)
 glass(19.555,735,.091,.22,.34,1.52,.55);dust(19.59,.35,.073,.07)
 glide(21.733,.32,381,643,.058,-.13)
 sweep(23.34,.55,340,899,.112,-.5)
 for i,f in enumerate([360,498,660,791,996]):tactile(23.63+i*.18,.14,-.44+i*.22,f,.084)
 glass(24.414,991,.074,.4,.55,1.998,.57)
 air(26.475,.5,.139,-.37,510,2200,-1);latch(27.715,902,.1,.195)
 # Code and samples
 shortkeys(36.405,5,.2);pluck(37.563,293.66,.092,.25,.52);motor(38.44,.42,362,.4,.077);latch(39.53,414,.29)
 # Four distinct file types
 air(39.977,.45,.127,-.72,265,1440);glass(40.348,622,.082,.14,.36)
 for i in range(12):
  tactile(41.164+i*.034,.091,-.16+i*.064,295+i*49,.035)
 for j,f in enumerate([523,659,784,988]):pluck(43.02+j*.096,f,.093,.05+j*.123,.27)
 shortkeys(44.309,4,.3);tactile(44.985,.102,.42,504);tactile(45.64,.111,.48,786);glide(46.09,.178,718,360,.068,.12)
 # Drag one note up two semitones
 sweep(47.009,.54,828,239,.105,.56);tactile(48.941,.129,.14,1040)
 pluck(49.405,392,.158,.06,.408);pluck(50.095,440,.193,.08,.82);latch(50.173,601,.11,.109)
 glass(51.389,880,.058,.32,.391,1.5,.54)
 # Headphones, player
 motor(52.97,.546,140,-.37,.125);dust(53.165,.214,.097,-.25);glide(55.113,.305,512,233,.069,.11)
 air(57.574,.422,.147,-.68,610,4034);latch(58.72,747,-.16,.183);motor(59.59,.39,83,.2,.09)
 # Compare. Resolve glass plus sign and hand off to Codex.
 glass(68.291,539,.092,-.43,.364,1.41,1.04)
 tactile(70.346,.146,.44,237,.102);glass(70.433,808,.088,.41,.45)
 sweep(71.519,.671,206,510,.065,-.38)
 glass(73.252,745,.105,.12,.38,1.8,.77,True);glass(73.642,994,.089,0,.52,1.99,.39)
 dust(75.633,.335,.111,.21);latch(76.2,914,-.18);air(76.427,.83,.13,.58,481,3150)
 glide(77.421,.171,683,202,.127,.23,.11,4)
 # Unpack stem layers into MIDI, read timbre, turn on synth and level.
 for i,f in enumerate([268,425,570,730]):glide(78.521+i*.089,.125,f,f*1.41,.077,-.27+i*.145)
 chime(79.596,[554,830,1108],.068,.075,.214,-.04)
 sweep(80.418,.773,437,1640,.074,-.46);shortkeys(81.851,6,.38,.122)
 motor(83.299,.479,175,.36,.096);tactile(83.856,.138,.49,234)
 latch(84.918,685,.13,.157)
 # Editable rebuild, sample search and reordering
 tactile(93.456,.164,-.13,357,.129);pluck(94.681,329.63,.091,.03,.54)
 air(97.32,.41,.114,.37,330,1631)
 t=time(.493);hit(97.736,sin(2*pi*294*t+1.6*sin(2*pi*589*t))*exp(-11*t)*np.minimum(t/.008,1),.082,.31)
 for i,f in enumerate([196,246.94,293.66,392]):pluck(99.663+.043*i,f,.099,-.1+.13*i,.83)
 shortkeys(103.016,5,.27,.15);sweep(104.033,.56,641,1090,.087,.41)
 dust(105.578,.31,.105,-.19);shortkeys(105.94,5,-.09,.1)
 for i,f in enumerate([246.94,329.63,392,293.66]):pluck(106.583+i*.295,f,.092,-.4+i*.23,.34)
 for j in range(4):tactile(107.815+j*.231,.107,.48,660+j*122,.041)
 motor(109.056,.631,336,.17,.074);glass(109.94,1046,.093,.46,.42,1.52,.91);latch(110.728,726,.41,.134)
 # Vary velocity then length, not a musical bed.
 air(111.529,.41,.112,-.48,250,1940)
 for j,level in enumerate([.046,.091,.153]):pluck(114.552+j*.414,392,level,-.22,.31)
 pluck(116.29,440,.11,.14,.189);pluck(116.918,440,.105,.21,.665)
 # Mixer: different travel distances, fader end stops.
 for j in range(6):
  motor(120.09+.192*j,.39+.04*j,123+24*j,-.53+.2*j,.064)
  tactile(120.52+.218*j,.079,-.53+.2*j,217+j*32,.043)
 glide(122.672,.182,399,621,.061,.04)
 # Python code, local plug-ins, EQ dial detents and render
 sweep(124.096,.45,284,681,.091,.43);shortkeys(125.195,5,.29);shortkeys(126.152,3,.28,.108);shortkeys(127.949,4,.33,.096)
 latch(128.839,421,.1,.141);motor(130.084,.42,201,-.31,.093)
 sweep(131.297,.69,1146,331,.071,-.3);tactile(132.821,.122,.27,660);glass(134.061,660,.08,.33,.27,2.37,.44)
 air(136.115,.45,.114,-.47,379,1932);latch(136.622,822,.32,.182)
 for j in range(8):tactile(137.102+j*.115,.089+.024*sin(j),.13,420+j*31,.028)
 sweep(138.33,1.361,138,512,.085,-.56)
 chime(140.143,[554,830],.105,.099,.491,.03)
 # Recap: short identifier for each stage
 air(142.196,.495,.129,-.55,412,2972,-1)
 for j in range(5):tactile(142.517+.179*j,.071,-.45+j*.2,448+86*j)
 shortkeys(145.052,4,.26,.156)
 motor(146.534,.48,184,-.28,.092);dust(146.679,.34,.065,.13)
 glide(149.13,.198,780,293,.091,.25)
 for j,f in enumerate([587,440,330,220]):glass(149.38+.204*j,f,.076,-.15+.11*j,.161,1.83,.92)
 latch(152.211,973,.24,.125)
 pluck(154.623,246.94,.134,.21,.76);pluck(154.672,370,.088,.22,.81)
 motor(157.016,.48,256,.42,.087);tactile(158.356,.114,.29,311)
 chime(160.46,[494,740,988],.117,.078,.51,.19)
 # Render and deliver
 for i in range(5):air(162.183+.21*i,.26,.086,-.42+.21*i,390+80*i,3200)
 sweep(166.36,.98,932,218,.143,.62);glide(167.344,.292,367,83,.136,.0,.21,5)
 glass(167.37,659,.09,.18,.68,1.996,.68)
 shortkeys(171.043,4,.13,.118);tactile(172.39,.124,.38,310)
 air(173.21,.666,.117,.49,236,1624);latch(173.98,485,.22,.153)
 glass(177.397,784,.072,.31,.55,1.98,.56)
 # Cards, invitation and comment
 for j in range(5):dust(180.627+j*.144,.21,.075,.12+j*.11)
 tactile(181.431,.106,.18,407)
 air(186.589,.61,.113,-.36,260,2063)
 for j,f in enumerate([440,554,659]):glass(187.572+j*.55,f,.074,.3,.18,1.452,.82)
 glide(192.322,.26,242,632,.086,-.21,.39,1.28)
 for j in range(3):tactile(192.624+j*.127,.139,-.1+.1*j,486+128*j,.052)
 latch(193.988,991,.35,.172);chime(194.063,[740,1109],.089,.098,.396,.26)
 # Additional action cues in normalized local time.
 for i,o in enumerate(shots):
  kind=o['kind']
  base={'intro':[(0,'pop'),(.046,'tap'),(.08,'lock'),(.29,'swipe'),(.525,'zoom'),(.595,'keys'),(.75,'swipe')],'hook':[(.03,'pop'),(.14,'tap'),(.24,'lock')],'codex':[(.02,'swipe'),(.25,'keys'),(.59,'zoom'),(.64,'keys'),(.79,'keys'),(.89,'lock')],'suno':[(.01,'swipe'),(.44,'tap')],'tracks':[(.03,'zoom'),(.17,'keys'),(.69,'lock')],'steps':[(.09,'tap'),(.21,'lock'),(.35,'glass')],'matrix':[(.03,'zoom'),(.17,'keys'),(.5,'swipe')],'point':[(.05,'pop')],'still':[(.05,'swipe')]}
  for u,k in o.get('fx',base.get(kind,[])):
   assert 0<=u<1
   a=o['at']+(o['end']-o['at'])*u
   pan=rng.uniform(-.41,.41);f=rng.uniform(360,730)
   actions={'tap':lambda:tactile(a,.11,pan,f),'lock':lambda:latch(a,f,pan,.12),'keys':lambda:shortkeys(a,4,pan,.103),'swipe':lambda:air(a,.33,.11,pan,390,3210),'zoom':lambda:glide(a,.19,201,f,.104,pan),'pop':lambda:glide(a,.112,f,161,.141,pan),'glass':lambda:glass(a,f,.09,pan,.32),'motor':lambda:motor(a,.27,164,pan,.09),'dust':lambda:dust(a,.18,.07,pan)}
   global locations
   old=locations;locations=lambda s:[s]
   try:actions[k]()
   finally:locations=old
 for k in range(2):
  t=time(.39);ir=noise(t,490,6600)*exp(-17*t)*(t>.012);ir/=np.linalg.norm(ir)
  Y[:,k]+=fftconvolve(wet[:,k],ir.astype('f'),mode='full')[:N]
 from scipy.ndimage import maximum_filter1d
 env=np.sqrt(np.maximum(0,uniform_filter1d(x*x,4800)))
 Y*=np.clip(1.18-1.76*env,.79,1.16)[:,None]
 Y=sosfilt(butter(2,8200,fs=R,output='sos'),.44*np.tanh(Y*1.52/.44)*10**(-16/20),axis=0)
 peak=uniform_filter1d(maximum_filter1d(np.max(abs(Y),axis=1),size=2401),size=960)
 Y*=np.minimum(1,(.020/(peak+.0001))**.61)[:,None]
 for a,b in plan['mute']:
  i,j=round(a*R),round(b*R);Y[i:j]=0
  for z in (Y[max(0,i-1440):i],Y[j:j+1440][::-1]):z*=np.linspace(1,0,len(z))[:,None]
 Y[-960:]*=np.linspace(1,0,960)[:,None]
 return Y

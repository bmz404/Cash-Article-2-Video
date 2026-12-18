import sys,os,json,base64,shutil,subprocess as sp, tempfile,math
from pathlib import Path
import numpy as np
from playwright.sync_api import sync_playwright
from gestures import design
from PIL import Image
from scipy.signal import stft
from scipy.ndimage import map_coordinates,gaussian_filter
def spectrum(x,destination):
 R=48000
 h,w=528,1512
 hz=np.geomspace(22000,27,h)
 Y=np.zeros((h,w))
 for fft,low,high in [(16384,0,290),(4096,290,1570),(1024,1570,26000)]:
  f,t,S=stft(x.mean(axis=1),R,nperseg=fft,noverlap=fft-256)
  ix=(hz>=low)&(hz<high)
  coords=np.meshgrid(hz[ix]*fft/R,np.arange(w)*8*R/(256*w),indexing='ij')
  Y[ix]=map_coordinates(abs(S),coords,order=1,mode='nearest')
 db=20*np.log10(Y+1e-6)
 
 colors=['050714','081334','122b82','2251de','3975f4','7950c7','c3327d','ee324d','fc552c','ffba55','fff9c5']
 palette=np.array([list(bytes.fromhex(c)) for c in colors])
 def color(db):return np.stack([np.interp(db,[-92,-84,-75,-67,-61,-56,-51,-46,-40,-31,-19],v) for v in palette.T],axis=2).astype('uint8')
 Image.fromarray(color(gaussian_filter(db,(.52,.43)))).save(destination)
 meters=20*np.log10(np.maximum(1e-6,np.max(abs(x.reshape(480,800,2)),axis=1)))
 return meters.round(2).tolist()
def decode(f,channels=1,start=0,seconds=None):
 cmd=['ffmpeg','-v','error','-ss',str(start),'-i',str(f),'-vn','-ac',str(channels),'-ar','48000','-f','f32le']
 if seconds:cmd+=['-t',str(seconds)]
 return np.frombuffer(sp.check_output(cmd+['-']),'<f4')
def media(o,d):
 a=decode(o['source'],2,o.get('offset',0),d).reshape(-1,2)
 if len(a)<round(d*48000):raise ValueError('Source too short for '+o['source'])
 return a[:round(d*48000)]
def exact(f,n):
 b=f.read(n)
 if len(b)!=n:raise ValueError('Footage ends before shot')
 return b
def frames(page,shots,idx):
 import io
 for o in shots:
  ns=[n for n in idx if o['at']<=n/60<o['end']]
  if not ns:continue
  proc=None
  if o['kind']=='footage':
   proc=sp.Popen(['ffmpeg','-v','error','-ss',str(o.get('offset',0)),'-i',o['source'],'-an','-vf','fps=60,scale=1552:684:force_original_aspect_ratio=decrease,pad=1552:684:(ow-iw)/2:(oh-ih)/2','-frames:v',str(ns[-1]-math.ceil(o['at']*60)+1),'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
   pos=math.ceil(o['at']*60)
  try:
   for n in ns:
    url=None
    if proc:
     while pos<=n:
      b=exact(proc.stdout,1552*684*3);pos+=1
     tmp=io.BytesIO();Image.frombytes('RGB',(1552,684),b).save(tmp,'JPEG',quality=96)
     url='data:image/jpeg;base64,'+base64.b64encode(tmp.getvalue()).decode()
    yield n,base64.b64decode(page.evaluate('([n,url])=>frame(n,url)',[n,url]))
  finally:
   if proc:proc.stdout.close();proc.wait()
def run(tmp):
 root=Path(__file__).resolve().parents[1]/'assets'
 file=Path(sys.argv[1]).resolve();out=Path(sys.argv[2]).resolve()
 os.chdir(file.parent);p=json.loads(file.read_text());shots=p['scenes']
 dry='--proof' in sys.argv
 if out.exists() and any(out.iterdir()):raise ValueError('Choose a fresh output directory')
 out.mkdir(exist_ok=True,parents=True)
 x=decode(p['voice']);nf=math.ceil(len(x)/800);assert nf>=30
 x=np.pad(x,(0,nf*800-len(x)))
 p['duration']=nf/60;p['spans']=json.loads((root/'spans.json').read_text())
 p['amp']=np.minimum(1,np.std(x.reshape(-1,800),axis=1)*4).round(3).tolist()
 p['images']={k:Path(v).resolve().as_uri() for k,v in p.get('images',{}).items()}
 p['images']['studio']=(root/'studio.png').as_uri()
 p.setdefault('mute',[])
 if 'srt' in p:
  from captions import parse
  assert not p.get('words')
  p['words']=parse(file.parent/p['srt'])
 assert shots[0]['at']==0 and 1<=len(p['chapters'])<=6 and p['words']
 assert all(0<=a<b<=nf/60+.001 and txt.strip() and (not i or p['words'][i-1][1]<=a) for i,(a,b,txt) in enumerate(p['words']))
 for i,o in enumerate(shots):
  k=o['kind'];assert k in p['spans'] and 0<=o['chapter']<len(p['chapters'])
  o['end']=shots[i+1]['at'] if i+1<len(shots) else nf/60
  d=o['end']-o['at'];assert d>=.25
  if k in ['agent','steps','point']:assert len(o['title'])==3
  if k in ['map','recap']:assert len(o['labels'])==5
  if k in ['agent','steps']:assert 1<=len(o['labels'])<=3
  if k=='listen':
   p['mute'].append([o['at'],o['end']])
   a=media(o,d);w=np.array([np.std(q) for q in np.array_split(a,128)])
   o['wave']=(w/max(1e-8,w.max())).tolist()
  if k in ['spectral','signal','output']:
   dest=tmp/f'spec{i}.png';o['levels']=spectrum(media(o,8),dest);o['spec']=dest.stem;p['images'][dest.stem]=dest.as_uri()
  if k in ['intro','hook','matrix']:assert o.get('copy') or o.get('customized')
 assert all(0<=a<b<=nf/60+.001 for a,b in p['mute'])
 import re
 themes=json.loads((root/'themes.json').read_text())
 if any(o['kind']=='editor' for o in shots):
  assert p['theme'] in [f'c{i:02}' for i in range(1,10)]
  p['card']=json.loads((root/'coolors.json').read_text())[int(p['theme'][1:])-1]
  p['images'].setdefault('reelcue',p['images'].get('camera',(root/'reelcue.png').as_uri()))
 selected=themes[p['theme']]
 assert len(selected)==9 and all(re.fullmatch('[a-f0-9]{6}',c) for c in selected)
 colors=dict(zip(themes['gold'],selected))
 if p['theme']!='gold':
  for group,n in [('edcaa6 ecbc92 cfa885 e5b582 f4ad76 f2c594 ffcc85',5),('f3d1ac ffe4c2 fac893 ffe0b9 ffdbb7 f6e1c8 f5d1ab efc7a4',4),('ede2db e2dacd fff4e5 fff0dd',6)]:
   colors.update(dict.fromkeys(group.split(),selected[n]))
 for name in ['film','show','direct']:
  code=(root/(name+'.js')).read_text()
  (tmp/(name+'.js')).write_text(re.sub('#([a-f0-9]{6})',lambda m:'#'+colors.get(m[1],m[1]),code))
 html=tmp/'index.html';html.write_text('<meta charset=utf-8><canvas width=1920 height=1080></canvas><script>const plan='+json.dumps(p).replace('<','\\u003c')+'</script>'+''.join('<script src="'+((root if k in ('icons','editor') else tmp)/(k+'.js')).as_uri()+'"></script>' for k in ['icons','film','show','editor','direct']))
 idx=sorted({min(nf-1,round((o['at']+q*(o['end']-o['at']))*60)) for o in shots for q in [.12,.47,.88]}) if dry else range(nf)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROME') or shutil.which('chromium'),args=['--disable-gpu','--disable-dev-shm-usage','--allow-file-access-from-files'])
  page=b.new_page();errors=[];page.on('pageerror',lambda ex:errors.append(str(ex)))
  page.goto(html.as_uri());page.evaluate('window.ready');page.evaluate('document.fonts.ready')
  if errors:raise ValueError(errors)
  if dry:
   page.evaluate("""()=>{window.captures=new Set();const fn=g.fillText.bind(g);g.fillText=(str,...args)=>{if(g.globalAlpha>.01)captures.add(String(str));fn(str,...args)}}""")
   for n,data in frames(page,shots,idx):(out/f'{n:06}.jpg').write_bytes(data)
   (out/'visible.txt').write_text('\n'.join(page.evaluate('Array.from(captures)')))
   b.close();return
  proc=sp.Popen('ffmpeg -v error -f image2pipe -framerate 60 -c:v mjpeg -i - -an -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -threads 5 -crf 16 -preset veryfast -movflags +faststart'.split()+[str(tmp/'Video.mp4')],stdin=sp.PIPE)
  try:
   for n,data in frames(page,shots,idx):proc.stdin.write(data)
  finally:proc.stdin.close();proc.wait();b.close()
  assert proc.returncode==0 and not errors
 sfx=p.get('sfx',True)
 assert isinstance(sfx,bool)
 if sfx:
  y=design(p,x)
  assert np.isfinite(y).all() and abs(y).max()<=.06
  for a,b in p['mute']:assert not y[round(a*48000):round(b*48000)].any()
  sp.run('ffmpeg -v error -f f32le -ar 48000 -ac 2 -i - -c:a pcm_s24le'.split()+[str(tmp/'SFX.wav')],input=y.astype('<f4').tobytes(),check=True)
 def probe(f):
  streams=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(tmp/f)]))['streams']
  assert len(streams)==1
  return streams[0]
 v=probe('Video.mp4')
 assert v['codec_name']=='h264' and int(v['nb_frames'])==nf and v['avg_frame_rate']=='60/1'
 if sfx:
  s=probe('SFX.wav')
  assert s['codec_name']=='pcm_s24le' and s['channels']==2 and int(s['duration_ts'])==800*nf
 for name in ['Video.mp4']+(['SFX.wav'] if sfx else []):shutil.move(tmp/name,out/name)
 score=dict(duration=nf/60,frames=nf,chapters=p['chapters'],scenes=[{k:o[k] for k in ['at','end','kind','chapter']} for o in shots],speech=[dict(start=a,end=b) for a,b,_ in p['words']],mute=p['mute'])
 (out/'cues.json').write_text(json.dumps(score,ensure_ascii=False,indent=2))
 sp.run(['ffmpeg','-v','error','-i',str(p['voice']),'-vn','-map','0:a:0','-ar','48000','-af',f'aresample=48000,apad=whole_len={nf*800},atrim=end_sample={nf*800}','-c:a','pcm_s24le',str(out/'Voice.wav')],check=True)
 print('Verified',nf,'frames',abs(y).max() if sfx else 'SFX off')
if __name__=='__main__':
 with tempfile.TemporaryDirectory() as d:run(Path(d))

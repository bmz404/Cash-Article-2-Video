"""Usage: deliver.py work raw-score.wav ReelCue/scripts delivery"""
from pathlib import Path
import sys,subprocess as sp,json,shutil,tempfile
import numpy as np
work,raw,engine,out=map(lambda x:Path(x).resolve(),sys.argv[1:])
if out.exists():raise FileExistsError(out)
sys.path.insert(0,str(engine))
import arrange
plan=json.loads((work/'cues.json').read_text())
R=48000;N=800*plan['frames']
def streams(f):
 return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(f)]))['streams']
def audio(f):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(f),'-vn','-ar','48000','-ac','2','-f','f32le','-']),'<f4').reshape(-1,2)
v,=streams(work/'Video.mp4')
assert v['codec_type']=='video' and int(v['nb_frames'])*800==N and v['avg_frame_rate']=='60/1'
sfx=['SFX.wav'] if (work/'SFX.wav').exists() else []
assert all(not raw.samefile(work/file) for file in ['Voice.wav','Video.mp4']+sfx)
a=audio(raw)
if abs(len(a)-N)>800:raise ValueError('Recompose to the actual cut length')
a=np.pad(a[:N],((0,max(0,N-len(a))),(0,0)))
assert np.isfinite(a).all() and a.std()>1e-6
a=arrange.duck_for_dialogue(a,plan['speech'],duck_db=-7)
for start,end in plan['mute']:
 i,j=round(start*R),round(end*R)
 for part in (a[max(0,i-9600):i],a[j:j+4800][::-1]):part*=np.linspace(1,0,len(part))[:,None]
 arrange.insert_hard_stop(a,start,end,fade_ms=0)
a[-2400:]*=np.linspace(1,0,2400)[:,None]
a*=min(1,.75/np.max(abs(a).clip(min=1e-7)))
out.parent.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory(dir=out.parent) as d:
 d=Path(d)
 sp.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','2','-i','-','-c:a','pcm_s24le',str(d/'Music.wav')],input=a.astype('<f4').tobytes(),check=True)
 for name in ['Voice.wav','Music.wav']+sfx:
  f=(d if name=='Music.wav' else work)/name
  s,=streams(f)
  assert s['codec_name']=='pcm_s24le' and int(s['sample_rate'])==R and int(s['duration_ts'])==N
  x=audio(f)
  assert len(x)==N and np.isfinite(x).all()
  if name!='SFX.wav' and not x.any():raise ValueError('Empty stem '+name)
  if name!='Voice.wav':
   for lo,hi in plan['mute']:assert not x[round(lo*R):round(hi*R)].any()
  print(name,len(x),float(abs(x).max()))
 sp.run(['ffmpeg','-v','error','-xerror','-i',str(work/'Video.mp4'),'-f','null','-'],check=True)
 for f in ['Video.mp4','Voice.wav']+sfx:shutil.copyfile(work/f,d/f)
 d.rename(out)

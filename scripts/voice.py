"""Approved lines only. Use local preview or an explicitly authorized ElevenLabs voice."""
import argparse,base64,ctypes as c,json,os,re,subprocess,urllib.request
from pathlib import Path
import numpy as np
from scipy.signal import resample_poly
R=48000
def local():
 import espeakng_loader as e
 lib=c.CDLL(str(e.get_library_path()))
 lib.espeak_Synth.argtypes=[c.c_char_p,c.c_size_t,c.c_uint,c.c_int,c.c_uint,c.c_uint,c.c_void_p,c.c_void_p]
 sr=lib.espeak_Initialize(2,0,str(Path(e.get_data_path()).parent).encode(),0)
 if sr<=0 or lib.espeak_SetVoiceByName(b'cmn')!=0:raise RuntimeError('Mandarin voice unavailable')
 chunks=[]
 @c.CFUNCTYPE(c.c_int,c.c_void_p,c.c_int,c.c_void_p)
 def cb(ptr,n,events):
  if ptr and n:chunks.append(c.string_at(ptr,n*2))
  return 0
 lib.espeak_SetSynthCallback(cb)
 def say(line,keep_callback=cb):
  chunks.clear();raw=line.encode()
  if lib.espeak_Synth(raw,len(raw)+1,0,1,0,1,None,None):raise RuntimeError('local synthesis failed')
  lib.espeak_Synchronize()
  return resample_poly(np.frombuffer(b''.join(chunks),'<i2').astype('f')/32768,R,sr)
 return say
def cloud(lines,voice):
 key=os.environ['ELEVENLABS_API_KEY']
 if not re.fullmatch(r'[A-Za-z0-9_-]+',voice):raise ValueError('voice ID')
 text='\n'.join(lines)
 if len(text)>4000:raise ValueError('split into shorter sections')
 body=dict(text=text,model_id=os.getenv('ELEVENLABS_MODEL','eleven_multilingual_v2'))
 req=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/'+voice+'/with-timestamps',
  json.dumps(body).encode(),{'xi-api-key':key,'Content-Type':'application/json'})
 with urllib.request.urlopen(req,timeout=180) as conn:result=json.load(conn)
 raw=base64.b64decode(result['audio_base64'])
 x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-ac','1','-ar','48000','-f','f32le','-'],input=raw),'<f4')
 align=result.get('alignment') or {}
 if ''.join(align.get('characters',[]))!=text:return x,[]
 times=[];i=0
 for line in lines:
  times.append([align['character_start_times_seconds'][i],align['character_end_times_seconds'][i+len(line)-1],line])
  i+=len(line)+1
 return x,times
def main():
 ap=argparse.ArgumentParser()
 ap.add_argument('script');ap.add_argument('out')
 ap.add_argument('--provider',required=True,choices=['preview','elevenlabs'])
 ap.add_argument('--voice',default=os.getenv('ELEVENLABS_VOICE_ID',''))
 args=ap.parse_args()
 items=json.loads(Path(args.script).read_text(encoding='utf-8'))
 if not items or not all((isinstance(v,str) and v.strip() and '\n' not in v) or (isinstance(v,dict) and 0<v['pause']<=600) for v in items):raise ValueError('one caption per string or pause')
 out=Path(args.out);out.mkdir(parents=True,exist_ok=False)
 say=local() if args.provider=='preview' else None
 words=[];mute=[];chunks=[];n=0;aligned=True
 while items:
  if isinstance(items[0],dict):
   size=round(R*items.pop(0)['pause']);mute.append([n/R,(n+size)/R])
   chunks.append(np.zeros(size,'f'));n+=size;continue
  lines=[items.pop(0)]
  if say:
   x=say(lines[0]);times=[[0,len(x)/R,lines[0]]]
  else:
   while items and isinstance(items[0],str) and len('\n'.join(lines+[items[0]]))<=4000:lines.append(items.pop(0))
   x,times=cloud(lines,args.voice)
  if not len(x) or not np.isfinite(x).all() or max(abs(x))<1e-5:raise ValueError('empty voice')
  if not times:aligned=False
  for a,b,line in times:words.append([a+n/R,min(b,len(x)/R)+n/R,line])
  chunks.append(x);n+=len(x)
 y=np.concatenate(chunks)
 subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-c:a','pcm_s24le',str(out/'take.wav')],input=y.astype('<f4').tobytes(),check=True)
 if not aligned or any(a>=b or i and a<words[i-1][1] for i,(a,b,_) in enumerate(words)):
  print('Keep WAV, align it with ASR before rendering');words=[]
 (out/'timing.json').write_text(json.dumps(dict(voice='take.wav',words=words,mute=mute),ensure_ascii=False,indent=2))
if __name__=='__main__':main()

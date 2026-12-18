"""Mux a verified delivery folder into Final.mp4 without altering its sources."""
from pathlib import Path
import subprocess as sp, json, argparse, tempfile

def probe(f):
    return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(f)]))['streams']

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('folder',type=Path)
    parser.add_argument('--music',action='store_true')
    parser.add_argument('--sfx',action='store_true')
    args=parser.parse_args()
    folder=args.folder
    video=folder/'Video.mp4'
    out=folder/'Final.mp4'
    if out.exists(): raise FileExistsError(out)
    v,=probe(video)
    assert v['codec_type']=='video'
    t=float(v['duration'])
    tracks=['Voice.wav']
    if args.sfx: tracks.append('SFX.wav')
    if args.music: tracks.append('Music.wav')
    cmd=['ffmpeg','-v','error','-xerror','-i',str(video)]
    parts=[]
    refs=[]
    for i,name in enumerate(tracks,1):
        f=folder/name
        a,=probe(f)
        assert a['codec_type']=='audio' and abs(float(a['duration'])-t)<1/60
        cmd+=['-i',str(f)]
        parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo[a{i}]')
        refs.append(f'[a{i}]')
    parts.append(''.join(refs)+f'amix=inputs={len(tracks)}:duration=first:normalize=0,alimiter=limit=0.89:level=0:latency=1[m]')
    with tempfile.TemporaryDirectory(dir=folder) as tmp:
        path=Path(tmp)/'Final.mp4'
        sp.run(cmd+['-filter_complex',';'.join(parts),'-map','0:v:0','-map','[m]','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',str(path)],check=True)
        pic,aud=probe(path)
        assert pic['nb_frames']==v['nb_frames'] and aud['codec_name']=='aac'
        assert abs(float(aud['duration'])-t)<1/60
        sp.run(['ffmpeg','-v','error','-xerror','-i',str(path),'-f','null','-'],check=True)
        path.rename(out)

if __name__=='__main__': main()

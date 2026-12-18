"""Render the actual editor intro, indexed in Coolors Trending order, left to right."""
import os,json,sys,shutil,tempfile,base64
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'assets'
cards=json.loads((root/'coolors.json').read_text())
assert len(cards)==9
with tempfile.TemporaryDirectory() as folder,sync_playwright() as pw:
 path=Path(folder)/'grid.html'
 cfg={'images':{k:(root/(k+'.png')).as_uri() for k in ('reelcue','studio')}}
 path.write_text('<canvas width=1920 height=1080></canvas><script>let shot={};const plan='+json.dumps(cfg)+'</script>'+''.join('<script src="'+(root/(k+'.js')).as_uri()+'"></script>' for k in ('icons','film','editor')))
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROME') or shutil.which('chromium'),args=['--allow-file-access-from-files','--disable-gpu'])
 page=browser.new_page();page.goto(path.as_uri());page.evaluate('window.ready')
 result=page.evaluate("""cards=>{
 let canvas=document.createElement('canvas');canvas.width=4320;canvas.height=2430
 let ctx=canvas.getContext('2d');ctx.fillStyle='#101012';ctx.fillRect(0,0,4320,2430);ctx.imageSmoothingQuality='high'
 cards.forEach((card,i)=>{t=1.6;editorIntro(card,'0'+(i+1),card[2],card[3],.39+.045*i)
 ctx.drawImage(c,1440*(i%3)+4,810*Math.floor(i/3)+3,1432,804)})
 return canvas.toDataURL('image/jpeg',.965).split(',')[1]}""",cards)
 Path(sys.argv[1]).write_bytes(base64.b64decode(result));browser.close()

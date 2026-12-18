"""Use the checked transcript and real recording clock. No reading-speed estimates."""
import re,json,sys
from pathlib import Path
def parse(path):
 s=Path(path).read_text(encoding='utf-8-sig').strip()
 def seconds(time):
  h,m,v=time.replace(',', '.').split(':')
  return round(3600*int(h)+60*int(m)+float(v),3)
 out=[]
 for block in re.split(r'\n[ \t]*\n',s):
  lines=block.splitlines()
  if lines[0].isdigit():lines=lines[1:]
  a,b=map(seconds,lines[0].split(' --> '))
  text=''.join(x.strip() for x in lines[1:])
  if not (0<=a<b and text and (not out or a>=out[-1][1])):raise ValueError(block)
  out.append([a,b,text])
 return out
if __name__=='__main__':print(json.dumps(parse(sys.argv[1]),ensure_ascii=False))

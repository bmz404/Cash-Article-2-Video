let shot={},levels=[],clips=[],live=document.createElement('img')
function paint(o,sec){
 shot=o
 let [a,b]=plan.spans[o.kind],u=clamp((sec-o.at)/(o.end-o.at))
 t=a+(b-a)*u
 const st=a, labels=o.labels||[], h=()=>title(...o.title,st,o.detail||'',o.size||96)
 const table={intro,hook:intro,matrix:intro,codex,suno,tracks,question,map,files,midi,timbre,compare,transfer,split,gallery,splice,desk,pedal,equalizer,recap,signal,output,course,fan:course,invite:course,comment:course,
 rebuild:()=>midi(st,1),velocity:()=>midi(st,2),spectral:()=>spectral(st,false),
 dilemma:()=>{compare(68);fade(out(73.58,.43),()=>{rect(0,120,1920,790,0,'#000a');C(labels[0],960,416,98);C(labels[1],960,568,118,A)})},
 agent:()=>{h();agent(st,o.heading,o.action,labels,o.art||0,1.04)},
 point:()=>{h();pop(.1,1322,500,()=>sleeve(o.art||0,0,7*sin(t*2),518+15*u,-.08+.11*u))},
 steps:()=>{h();surf(802,210,951,590);labels.forEach((x,i)=>pop(.22+i*.51,1277,344+i*157,()=>{glass(-404,-60,808,120,30,.74);ic(o.icons?.[i]||'check',-335,0,44);L(x,-270,0,41,W,600);line(-264,42,-264+525*out(.4+i*.51,.65),42,A,2)}))},
 listen:()=>{pop(-.18,525,487,()=>sleeve(o.art||0,0,0,521+u*33,-.07+u*.1));pill(951,253,246,o.tag||'试听','headphones');L(o.label,946,414,94,W,700,-3)
 o.wave.forEach((z,k)=>{let h=141*z+6;rect(958+k*775/128,579-h/2,3.8,h,2,k/128<u?A:'#fff6')})
 rect(956+u*775,486,3,187,2,A);ic('pause',980,740,37);L((sec-o.at).toFixed(1)+' s',1050,739,26);rect(1285,737,350,5,3,'#fff4');rect(1285,737,350*u,5,3,A)},
 still:()=>evidence(media[o.image],u),footage:()=>evidence(live,u)}
 if(o.kind==='map'||o.kind==='recap')flow=o.labels
 if(o.levels){levels=o.levels;media.spec=media[o.spec]}
 let draw=()=>table[o.kind](st)
 if(['intro','hook','matrix','codex','suno','tracks','listen','footage'].includes(o.kind))draw()
 else {let z=out(st,.43);fade(z,()=>at(960+(o.dir||1)*(1-z)*324,504+55*(1-z),.92+.08*z,.026*(1-z),()=>{g.translate(-960,-504);draw()}))}
}
function evidence(img,u){
 let scale=Math.min(1552/img.width,684/img.height),w=img.width*scale,h=img.height*scale
 at(960,503,1+.025*u,0,()=>{glass(-w/2-16,-h/2-16,w+32,h+32,36,.8);box(-w/2,-h/2,w,h,22);g.drawImage(img,-w/2,-h/2,w,h)})
}
async function frame(n,url){
 let sec=n/60,i=plan.scenes.findIndex(o=>sec<o.end),o=plan.scenes[i],prev=plan.scenes[i-1]
 if(url){live.src=url;await live.decode()}
 t=sec;shot={};v=plan.amp[n]||0;bg()
 if(o.kind==='editor'){
  const card=plan.card
  editorIntro(card,o.number||plan.theme.slice(1),o.title[0],o.title[1],clamp((sec-o.at)/(o.end-o.at)))
  if(!o.showCaption) return c.toDataURL('image/jpeg',.952).split(',')[1]
  let sub=plan.words.find(([lo,hi])=>sec>=lo&&sec<hi)
  if(sub){rect(0,952,1920,128,0,grad(0,952,0,1080,'#0000','#000d'));C(sub[2],960,1014,45,'#fff')}
  return c.toDataURL('image/jpeg',.952).split(',')[1]
 }
 let e=s(o.at,.41)
 if(prev&&e<1&&!['footage','editor'].includes(prev.kind)&&!o.cut)fade(1-e,()=>at(-180*e,38*e,1-.07*e,0,()=>paint(prev,prev.end)))
 fade(prev&&!o.cut&&!['footage','editor'].includes(prev.kind)?outAt(sec-o.at):1,()=>paint(o,sec))
 t=sec;shot={}
 rect(0,0,1920,148,0,grad(0,0,0,148,'#080808ef','#0808089a','#08080800'));rect(0,865,1920,215,0,grad(0,865,0,1080,'#08080800','#080808e0','#080808'))
 let count=plan.chapters.length,w=1764/count,first=960-(count-1)*w/2
 let j=i;while(j>0&&plan.scenes[j-1].chapter===o.chapter)j--
 let k=plan.scenes[j-1]?.chapter??o.chapter,pos=k+(o.chapter-k)*s(plan.scenes[j].at,.52)
 plan.chapters.forEach((a,b)=>{let x=first+b*w;text(a,x,63,26,Math.abs(b-pos)<.51?W:'#aba8a5',500,'center',0);if(b)rect(x-w/2,54,1,21,0,'#fff4')})
 rect(first-60+pos*w,93,120,3,2,A)
 let q=plan.words.find(([a,b])=>sec>=a&&sec<b)
 if(q)fade(out(q[0],.108),()=>{g.shadowBlur=14;g.shadowColor='#000';C(q[2],960,976+9*(1-out(q[0],.12)),48)})
 fade(s(plan.duration-.23,.23),()=>rect(0,0,1920,1080,0,'#050505'))
 return c.toDataURL('image/jpeg',.952).split(',')[1]
}
function outAt(x){return 1-(1-clamp(x/.28))**4}

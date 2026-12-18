function editorIntro(card,number,head,sub,progress){
 const colors=card[1].split(' ').map(s=>'#'+s),[base,middle,side,shine,accent,end,hi,pane,dot]=card[4].map(i=>colors[i])
 const light=base==='#ffc8dd'||base==='#caf0f8',fg=base==='#ffc8dd'?'#241d34':light?colors[0]:hi
 const mark=base==='#ffc8dd'?'#614571':base==='#caf0f8'?colors[1]:end
 const x=progress,pr=clamp(x*7),rise=1-(1-pr)**4
 const ft=(s,X,Y,z,col,weight,space,max)=>{g.font=weight+' '+z+'px Inter,Arial,sans-serif';g.textAlign='left';g.textBaseline='middle';g.letterSpacing=space+'px';g.fillStyle=col;g.fillText(s,X,Y,max)}
 const plate=(X,Y,w,h,r,clr)=>{g.save();g.shadowBlur=61;g.shadowOffsetY=24;g.shadowColor='#00000046';rect(X,Y,w,h,r,clr);g.restore();rect(X,Y,w,h,r,grad(X,Y,X+w,Y+h,'#ffffff45','#ffffff08','#ffffff24'),grad(X,Y,X+w*.7,Y+h,'#ffffffde','#ffffff42','#ffffffb0'),2.4)}
 rect(0,0,1920,1080,0,grad(0,926,1880,160,base,middle,base))
 glow(1560,110,1050,shine,.8);glow(1550,990,964,side,.89)
 glow(40,784,1140,base,.86)
 at(1100,850,1,-.39+.025*sin(x*4),()=>{g.scale(1,.31);glow(0,0,1190,side,.44);glow(318,0,874,shine,.4)})
 if(!light)rect(0,0,1920,1080,0,grad(0,0,1260,100,'#00000055','#00000000'))
 let Y=112
 rect(103,Y-37,108,73,37,fg+'14',fg+'75',2)
 ft(number,129,Y+1,43,fg,600,-1,74)
 ft('Cash-Article-2-Video',244,Y+1,47,fg,600,-1.6,565)
 fade(rise,()=>{ft(head,102,450+50*(1-rise),144,fg,700,-7.3,747);ft(sub,102,607+72*(1-rise),151,mark,700,-7.6,756)})
 let len=colors.length,w=658/len
 g.save();box(112,886,658,56,28);colors.forEach((co,i)=>rect(112+i*w,886,w+1,56,0,co));g.restore()
 rect(112,886,658,56,28,null,fg+'80',2)
 let k=sp(.03)
 at(1362,525+8*sin(5*x)+130*(1-k),.83+.17*k,-.09*(1-k),()=>{
  for(let i of [-1,1])at(i*17*k,-16,1,i*.092*k,()=>plate(-454,-330,908,660,46,i===1?shine+'59':side+'94'))
  plate(-482,-354,964,708,40,pane+'b0')
  g.save();box(-466,-338,932,676,26)
  const im=media.reelcue
  if(im.src.endsWith('/reelcue.png')){
   g.scale(1.1,1.1);g.translate(-512,-320)
   g.drawImage(im,0,0)
   const label=(title,X,Y,W,bg='#15171a',fg='#e1e6ec',size=10)=>{
    rect(X-W/2,Y-7,W,14,2,bg)
    g.font='600 '+size+'px Inter,Arial,sans-serif';g.letterSpacing='0px';g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.fillText(title,X,Y+1,W-2)
   }
   label('Edit',297,39,36,'#373d46');label('Source',340,39,34,'#1f222a')
   label('EN',761,39,23,'#20232b');label('Reset',837,39,47,'#20232b');label('Export',896,39,36,'#292d35')
   label('Track',147,322,43,'#1c1e23');label('Vol',253,322,22);label('Pan',335,322,22)
   ;['Drums','Perc','Keys','SFX'].forEach((v,i)=>label(v,147,399+[0,28,58,91][i],36))
   ;['Video','Stems','Mix','Master'].forEach((v,i)=>label(v,193+i*60,598,42,i===1?'#232934':'#111217'))
   label('Describe the changes you want to make…',615,590,258,'#111217','#9ea5b4',11)
   label('Send',836,590,34,'#252a30')
   const p=203+691*x
   rect(p,352,2,152,1,'#ffffffcc');rect(p-4,351,10,8,2,'#fff')
  }else{
   const s=Math.max(932/im.width,676/im.height)
   g.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s)
  }
  g.restore()
  rect(-466,-338,932,676,26,null,'#ffffff55',1.7)
  let z=sp(.22)
  cursor(260+130*(1-z),157+42*(1-z),z)
 })
}

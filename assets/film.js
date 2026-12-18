const c=document.querySelector('canvas'),g=c.getContext('2d',{alpha:false}),{sin,cos,PI,exp,pow}=Math;
let t,v,light,ink,blue;
const clamp=a=>Math.max(0,Math.min(1,a)),p=(a,d)=>clamp((t-a)/d),ease=x=>x<.5?4*x*x*x:1-4*(1-x)**3,s=(a,d)=>ease(p(a,d)),out=(a,d)=>1-(1-p(a,d))**4,sp=a=>{let x=Math.max(0,t-a);return 1-exp(-11.5*x)*(cos(10*x)+1.15*sin(10*x))};
function fade(a,f){if(a<=0)return;g.save();g.globalAlpha*=clamp(a);f();g.restore()}
function grad(x,y,X,Y,...colors){let z=g.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>z.addColorStop(i/(colors.length-1),col));return z}
function rect(x,y,w,h,r,col,stroke,lw=1){g.beginPath();g.roundRect(x,y,w,h,r);if(col){g.fillStyle=col;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function text(str,x,y,size,clr=ink,weight=700,align='center',ls=-2){str=shot.copy?.[str]??str;g.font=weight+' '+size+'px Inter, "Noto Sans CJK SC"';g.letterSpacing=ls+'px';g.textAlign=align;g.textBaseline='middle';g.fillStyle=clr;g.fillText(str,x,y,size>=80?Math.max(640,size*6):1780)}
function glow(x,y,r,color,alpha=1){fade(alpha,()=>{let z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,color);z.addColorStop(1,(color==='#fff'?'#ffffff':color)+'00');g.fillStyle=z;g.fillRect(x-r,y-r,2*r,2*r)})}
const W='#faf9f6',M='#bcbab7',A='#f7d6b2',L=(str,x,y,size,col=W,w=500,ls=0)=>text(str,x,y,size,col,w,'left',ls),names=['After Rain','Orbit','Sundown','Silica','Echoes','Rose Valley','Phase','Oxygen','Dune']
let media={}
window.ready=Promise.all(Object.entries({...icons,studio:'studio.png',...plan.images}).map(async ([k,url])=>{let a=media[k]=new Image();a.src=url;await a.decode()}))
function at(x,y,z,r,f){g.save();g.translate(x,y);g.scale(z,z);g.rotate(r);f();g.restore()}
function ic(key,x,y,d,a=1){fade(a,()=>g.drawImage(media[key],x-d/2,y-d/2,d,d))}
function box(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);g.clip()}
function art(i,x,y,d,r=12,letter=false){fade(1,()=>{box(x,y,d,d,r);let img=media[shot.sheet||"studio"],w=img.width/3,idx=i%9;g.drawImage(img,idx%3*w+2,Math.floor(idx/3)*w+2,w-4,w-4,x,y,d,d);
if(!idx&&d>180&&!shot.sheet){for(let j=0;j<8;j++){let X=(j%4)*.106+.082+Math.floor(j/4)*.051,Y=.443-(j%4)*.057+Math.floor(j/4)*.097;glow(x+d*X,y+d*Y,d*.087,'#ffdb84',(.15+.62*v)*(.5+.5*cos(j*2+t*10)))}}})}
function glass(x,y,w,h,r,d=.32){
 if(w>600&&h<200||w===468&&t<2.55){g.save();box(x,y,w,h,r);g.filter='blur(17px)';g.resetTransform();g.drawImage(c,0,0);g.restore()}
 g.save();g.shadowColor='#0008';g.shadowBlur=33;g.shadowOffsetY=20;rect(x,y,w,h,r,'rgba(30,28,26,'+d+')');g.restore()
 rect(x,y,w,h,r,grad(x,y,x+w*.6,y+h,'#ffffff42','#ffffff17','#ede2db23','#fff4'),grad(x,y,x+w,y+h,'#fffe','#fff3','#fffa','#fff3'),1.8)
 rect(x+3,y+3,w-6,h-6,r-3,null,grad(x,y,x,y+h,'#fff3','#fff0','#fff2'),1)
}
function bg(){
 rect(0,0,1920,1080,0,'#0b0b0c')
 at(1080+sin(t*.65)*240,503+cos(t*.65)*70,1,-.32+sin(t*.34)*.09,()=>{g.scale(1,.44);glow(0,0,1340,'#827a73',.47);glow(-853,70,660,'#ffc695',.46);glow(710,120,700,'#fffbed',.55);g.scale(1,.23);glow(-80,-270,1460,'#e2dacd',.23)})
 glow(1500,190,610,'#bdb1a5',.15)
}
function wave(x,y,w,h,u,k=0,n=85,col=A){
 for(let j=0;j<n;j++){let b=j/n,f=.12+.88*Math.abs(sin(j*15.11+k)*cos(j*.17+k)+.31*sin(j*.71));let m=h*f*(.58+.42*sin(b*PI));rect(x+j*w/n,y-m*.5,w/n*.56,m,4,b<u?col:'#fff4')}
}
function head(s1,s2,tag,st,x=129){
 let b=out(st,.46)
 fade(b,()=>at(x,0,1,0,()=>{
 glass(0,285,207,54,27);ic('audio-lines',33,312,26);L(tag,58,311,23,W,500,1)
 ;[s1,s2].forEach((q,i)=>{let a=out(st+.09+i*.13,.55);fade(a,()=>L(q,-5,451+i*142+68*(1-a),q.length>6?93:125,i?grad(0,550,560,664,'#fffaf1','#edcaa6','#ecbc92'):W,700,-5))})
 }))
}
function intro(){
 let z=s(2.08,.69),shift=s(3.61,1.16),q=s(5.35,1.53)
 fade(1-shift,()=>at(-860*shift-85*z,0,1,0,()=>{
 fade(1-s(2,.31),()=>head('AI 音乐','超级大革命','音乐制作',-.14))
 fade(s(2.13,.28),()=>{head('以后，还叫','AI 音乐吗？','一个问题',2.12,215);let d=s(3.08,.42);rect(222,592,441*d,8,4,'#fff9')})
 }))
 let X=1340-196*z-806*shift,Y=476+22*z+7*sin(3*t),scale=1-.35*shift
 fade(1-s(5.43,.53),()=>at(X,Y,scale,-.05+.05*z,()=>{
 for(let i of [-1,1,0]){
 let b=sp(i===0?-.16:i<0?.28:.47),f=b*(1-z)
 fade(b*(i?1-z:1),()=>at(i*f*211,(i?20:-30)*f+130*(1-b),(.76+.24*b)*(i?.87:1),i*(.24*f+.04*sin(2*t)),()=>{
 glass(-234,-235,468,470,45,.77);art(i+(!i?0:2),-218,-219,436,32,true)
 }))
 }
 fade(out(.55,.44),()=>at(0,308+32*(1-sp(.55)),1,0,()=>{
 glass(-316,-55,632,110,55,.83);ic('pause',-254,0,40);wave(-200,0,405,60,t/6);L('0:0'+Math.floor(t),223,0,22)}))
 })
 )
 if(t<3.62)return
 fade(shift*(1-s(5.51,.51)),()=>at(0,0,1+q*.5,0,()=>{
 g.translate(-q*1130,-q*512)
 for(let i=0;i<2;i++){rect(504+404*i,500,i?236:166,2,1,'#fff5');glow(504+404*i+((t*1.67)%1)*(i?236:166),501,15,'#ffe5bb')}
 at(792,501,sp(3.89),0,()=>{glow(0,0,252,'#ffe0b9',.43);for(let i=0;i<4;i++){let a=(i+t*1.75)%4;rect(-91-a*16,-91-a*16,182+a*32,182+a*32,170,null,'rgba(255,244,211,'+(.62-a*.14)+')',1.7)}
 glass(-86,-86,172,172,86);text('AI',0,0,68,W)})
 for(let j=0;j<15;j++){let i=j%5,k=Math.floor(j/5),b=sp(4.16+i*.069+k*.096)
 fade(b,()=>at(1190+152*i,348+152*k+76*(1-b),b,.24*(1-b),()=>{art(j,-70,-70,140,10,true)}))}
 }))
 let u=s(5.33,.86),e=s(6.76,.67)
 fade(u*(1-e),()=>at(960,508,.34+.66*u+e*.6,-.12+.12*e,()=>{
 g.translate(1350*(1-u)-570*(t-6.12),0)
 for(let j=-1;j<2;j++)for(let i=-3;i<=3;i++)at(516*i+j*138,510*j,1,0,()=>{
 let x=(i*516+j*138-570*(t-6.12))/1600;g.transform(1-.18*x*x,.14*x,0,1,0,0);glass(-251,-251,502,502,34,.9);art((i+3+4*j+9)%9,-240,-240,480,25,true)
 })
 }))
}
function side(x,y,a,b,f=22){ic(a,x,y,f,.83);L(b,x+25,y,f-1,'#efeeeb')}
function cursor(x,y,a){fade(a,()=>at(x,y,1,0,()=>{g.shadowBlur=6;g.shadowColor='#0008';let path=new Path2D('M0 0L4 39L14 29L23 46L30 42L21 26L36 25Z');g.fillStyle='#121212';g.fill(path);g.strokeStyle=W;g.lineWidth=2.3;g.stroke(path)}))}
function codex(){
 let b=out(7,.75),u=s(9.49,.83),end=s(13.91,.57)
 fade(b*(1-end),()=>at(1297-339*u-1260*end,504+95*(1-b),(.73+.27*u)*(.76+.24*sp(7.01)),-.074*(1-u)+.13*(1-b),()=>{
 let focus=0
 at(-724-183*focus,-370-50*focus,1+.18*focus,0,()=>{
 glass(-10,-10,1468,760,39,.8)
 rect(0,0,1448,740,30,'#222221')
 rect(300,0,1148,740,[0,30,30,0],'#151515')
 ;['#ff625b','#febc44','#31c84a'].forEach((a,i)=>rect(25+i*24,28,15,15,8,a));ic('panel-left',256,35,23);ic('chevron-left',330,35,21,.68);ic('chevron-right',368,35,21,.36)
 L('Codex',405,35,23,W,700);L('音乐工程',500,35,21,M);ic('ellipsis',1397,35,25)
 ;[['square-pen','新建对话'],['search','搜索'],['blocks','技能'],['clock-3','自动化']].forEach(([a,b],i)=>side(38,100+i*49,a,b))
 L('项目',27,320,19,M);side(38,368,'folder-open','音乐制作');rect(17,396,266,48,12,'#ffffff16');L('重建音乐工程',57,420,21);L('整理音频素材',57,470,21,M);L('生成伴奏',57,518,21,M);side(38,695,'settings','设置')
 let a=out(7.52,.54);fade(a,()=>at(0,40*(1-a),1,0,()=>{
 rect(801,83,487,99,19,'#2d2d2d');art(0,813,95,75);L('原始音频.wav',909,116,22,W,700);wave(910,149,348,28,p(9.82,1.92),0,71)
 L('帮我听听这首歌，再用代码把它做出来。',827,216,24)
 }))
 let h=out(8.02,.55);fade(h,()=>{L('正在分析音频',440,278,22,M);ic('audio-lines',408,278,25);rect(600,275,Math.max(0,551*p(8,3.62)),4,2,A)
 let q=shot.reply||'先提取节奏和旋律，再分别处理乐器音色与混音。'
 L(q.slice(0,Math.round(p(8.24,1.41)*q.length)),397,333,26)
 })
 let zoom=s(11.23,.53)
 fade(zoom,()=>rect(0,0,1448,740,28,'#0009'))
 fade(out(9,.55),()=>{g.translate(839-114*zoom,473-64*zoom);g.scale(1+.56*zoom,1+.56*zoom);g.translate(-839,-473);fade(zoom,()=>glass(386,366,907,214,26,.95));rect(395,375,889,196,18,'#20201f','#ffffff26');ic('terminal',428,406,23);L('Python',453,406,21,M);ic('copy',1249,406,20,.7)
 let rows=shot.code?shot.code.map(([a,b],i)=>[a,b,[11.65,12.59,13.31][i]]):[['编曲','notes = arrange(melody, bpm=82)',11.65],['合成音色','keys = synthesize(notes, preset="felt")',12.59],['混音','mix = render_mix(keys, bass, drums)',13.31]]
 rows.forEach(([a,b,d],i)=>{let k=439+44*i,e=out(d,.24);fade(e,()=>{rect(408,k-19,860,41,9,'#fac89318');fade(out(d+.34,.18),()=>ic('check',1235,k,23))})
 L(a,427,k,21,e?A:M,600);let q=b.slice(0,Math.ceil(p(d-.13,.49)*b.length))
 g.font='23px monospace';g.fillStyle='#fff0dd';g.fillText(q,570,k);if(q&&q.length<b.length)rect(571+q.length*13.85,k-13,2,26,1,A)
 })
 })
 rect(391,598,894,114,25,'#242424','#ffffff2b');L('发送后续消息',418,631,22,'#999');ic('plus',430,679,24);L('GPT-6.3 Astra',470,679,20,M);ic('chevron-down',627,679,18);ic('mic',1192,679,21);rect(1222,657,43,43,24,'#fff3');ic('arrow-up',1244,678,23)
 })
 }))
 fade((1-u)*b,()=>{head('GPT-6.3','Astra','Codex',7.22);fade(out(8.53,.45),()=>L('听懂音乐，再动手制作。',132,716,31,'#e1dfdc'))})
}
function suno(){
 let b=out(14,.5),e=s(15.59,.7),z=sp(14.01),play=s(14.71,.12)
 fade(b*(1-e),()=>at(960+1130*(1-b),501-384*e,.9+.1*z-.18*e,.055*(1-z),()=>{
 g.translate(-806,-388)
 glass(-9,-9,1630,794,36,.9);rect(0,0,1612,776,28,'#101010')
 rect(0,0,1612,54,[26,26,0,0],'#242424');for(let i=0;i<3;i++)rect(24+i*22,21,12,12,6,'#fff5')
 rect(494,10,610,34,12,'#151515');text('suno.com/create',799,27,18,M,500,'center',0)
 L('SUNO',29,106,36,W,800,-2);rect(14,204,166,49,13,'#ffffff16')
 ;[['house','Home'],['music','Create'],['library','Library'],['search','Search'],['compass','Explore']].forEach(([a,b],i)=>side(42,175+i*53,a,b))
 rect(197,65,415,588,20,'#191919');rect(219,86,253,44,22,'#101010');rect(332,88,137,40,22,'#383838');L('Simple',240,107,19,M);L('Custom',363,107,19);L('v5',530,107,19);ic('chevron-down',571,108,18)
 ;['Audio','Persona','Inspo'].forEach((n,i)=>{rect(218+i*124,153,115,40,20,'#2c2c2c');L('+ '+n,231+i*124,173,18)})
 ;['Lyrics','Styles'].forEach((n,i)=>{rect(216,214+174*i,376,155,17,'#242424');L(n,236,244+174*i,22,W,700);ic('chevron-down',557,245+174*i,20);L(i?'Warm keys, ambient, soul':'[Instrumental]',236,292+174*i,20,M)})
 rect(218,567,375,61,31,grad(218,567,593,628,'#f8823d','#fc6267'));text('Create',405,598,24,W,700,'center',0)
 L('Workspaces',648,111,23,M);ic('chevron-right',810,112,22);L('My Workspace',839,110,30,W,700,-1);ic('search',1490,110,24);ic('sliders-horizontal',1551,110,24)
 for(let i=0;i<5;i++){let y=157+i*100;rect(632,y,958,95,15,i?'#161616':'#332821',i?null:'#ffb58a77');art(i,645,y+7,81,9);L(names[i],746,y+30,24,i?W:'#ffac82',700);L(['Warm keys, ambient, soul','Electronic, minimalist','Acoustic, cinematic','Ambient, instrumental','Indie pop, soft vocals'][i],746,y+66,19,M);L(['3:24','2:39','3:12','4:08','3:50'][i],1236,y+46,19,M)
 ;['thumbs-up','thumbs-down','share','ellipsis'].forEach((a,j)=>ic(a,1355+65*j,y+47,23,.72))}
 rect(0,665,1612,111,[0,0,28,28],'#242424');art(0,24,681,78);L('After Rain',120,707,23,W,700);L('Instrumental',120,738,18,M)
 ;['shuffle','skip-back',play>.5?'pause':'play','skip-forward','repeat'].forEach((a,i)=>ic(a,686+i*61,702,i===2?34:23))
 rect(478,743,664,5,3,'#fff4');let k=478+664*((38+Math.max(0,t-14.75))/204);rect(478,743,k-478,5,3,'#ff986e');rect(k-6,739,13,13,8,W);L(t<15.75?'0:38':'0:39',424,746,17);L('3:24',1159,746,17);ic('volume-2',1395,720,26);rect(1421,717,92,5,3,W);ic('list-music',1555,720,25)
 rect(645,164,81,81,9,'#0007');if(play<.5)ic('play',685,204,36);else for(let j=0;j<5;j++){let h=8+29*Math.abs(sin(t*11+j));rect(664+j*9,204-h/2,5,h,3,W)}
 cursor(689+265*(1-out(14.23,.52)),208+200*(1-out(14.23,.52)),p(14.19,.15)*(1-p(15.11,.27)))
 }))
}
function tracks(){
 let u=sp(15.69)
 fade(u,()=>at(960,502+350*(1-u),.84+.16*u,0,()=>{
 glass(-763,-347,1526,694,42,.87)
 art(0,-712,-305,91,14);L('分轨工程',-594,-276,37,W,700,-1);L('82 BPM     /     4⁄4',-593,-231,22,M)
 L('可编辑的音乐工程',327,-260,41,W,700)
 for(let j=0;j<16;j++){let x=-435+j*70;rect(x,-144,1,427,0,'#ffffff27');if(j%2===0)L(String(j+1),x,-169,18,M)}
 ;['钢琴','贝斯','鼓组','弦乐'].forEach((n,i)=>{
 let b=sp(15.91+i*.118),y=-89+107*i
 fade(b,()=>at(0,y+(1-b)*(40-y),1,0,()=>{
 ic(['piano','guitar','drum','music'][i],-681,0,33);L(n,-638,0,28,W,700);L(i>1?'WAV':'MIDI',-540,0,18,M)
 fade(1,()=>{box(-439,-48,1132*out(15.92+i*.118,.62),96,9)
 for(let j=0;j<4;j++){
 let x=-435+j*280;rect(x,-45,273,90,11,['#efc7a4','#d9d5cd','#ce9781','#abb6aa'][i])
 if(i>1)wave(x+9,0,254,61,1,j+i,68,'#352c26d9')
 else for(let k=0;k<8;k++){let selected=i===0&&j===2&&k===3;let h=(i?12:6)*sin(2*k+j)*2;rect(x+7+33*k,h-8-(selected?21*s(17.36,.3):0),29,8,3,selected?'#fff':'#45392d');if(!i)rect(x+7+33*k,19+h,24,6,3,'#45392dc9')}
 }
 })
 }))
 })
 let x=-435+Math.max(0,t-16.26)*112;rect(x,-154,3,443,1,W);rect(x-5,-159,13,15,4,W)
 cursor(237+263*(1-out(16.8,.63)),-104-21*s(17.36,.3)+208*(1-out(16.8,.63)),p(16.72,.27))
 }))
}

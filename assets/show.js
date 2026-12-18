const palette=['#f2c594','#c5cfc3','#e4a990','#d2cac5','#f6e1c8'],C=(a,x,y,d,k=W,b=700)=>text(a,x,y,d,k,b,'center',-.7)
function surf(x,y,w,h,r=36){rect(x,y,w,h,r,'#151413d9');glass(x,y,w,h,r,.72)}
function line(x,y,u,z,color='#fff4',w=2){g.beginPath();g.moveTo(x,y);g.lineTo(u,z);g.strokeStyle=color;g.lineWidth=w;g.stroke()}
function pill(x,y,w,str,ico){glass(x,y,w,56,28,.64);ic(ico,x+33,y+28,26);L(str,x+59,y+27,24,W,500)}
function pop(st,x,y,f,r=0){let b=sp(st);fade(b,()=>at(x,y+65*(1-b),.78+.22*b,r+.07*(1-b),f))}
function title(a,b,tag,st,det='',sz=99){
 let u=out(st,.46)
 fade(u,()=>at(131-46*(1-u),0,1,0,()=>{
 pill(0,271,Math.max(207,98+tag.length*23),tag,'audio-lines')
 ;[a,b].forEach((q,i)=>{let z=out(st+.08+i*.13,.55);fade(z,()=>L(q,-4,433+i*125+48*(1-z),sz,i?grad(0,505,580,624,'#fff4e5','#edbe8c'):W,700,-3))})
 fade(out(st+.43,.5),()=>L(det,1,692,30,'#efebe7'))}))
}
function sleeve(i,x,y,w,r=0){at(x,y,1,r,()=>{glass(-w/2-16,-w/2-16,w+32,w+32,43,.85);art(i,-w/2,-w/2,w,31)})}
function clipTime(tm,cb){let a=t;t=tm;cb();t=a}
function power(x,y,width,h,seed,rate){for(let i=0;i<44;i++){let b=(.16+.84*Math.abs(cos(i*.09+seed)*sin(i*5.84+t*rate)))*h;rect(x+width*i/44,y-b/2,width/66,b,6,palette[Math.floor(i/10)])}}
function scene(a,b,fn,dir=1){if(t<a||t>=b+.41)return;let u=out(a,.43),e=s(b,.41);fade(u*(1-e),()=>at(960+dir*(1-u)*324-270*e,504+55*(1-u),.92+.08*u-.095*e,.026*(1-u),()=>{g.translate(-960,-504);fn(a)}))}
function question(st){
 title('AI 音乐','算原创吗？','原创收益',st,'认定与收益以平台规则为准')
 pop(st+.14,1322,500,()=>{
 for(let i of [1,-1,0]){let d=sp(18.71)*i;sleeve(i==0?1:i<0?4:3,d*220,36*Math.abs(d)+sin(t*2+i)*7,i?335:421,d*.2)}
 pop(19.48,0,198,()=>{surf(-294,-55,588,110,55);ic('file-music',-236,0,43);L('作品如何制作？',-182,0,34,W,700);wave(94,0,160,49,p(19.6,3.4))})})
}
let flow=['初始编曲','Suno 重制','工程重建','音源替换','混音母带'],ids=[0,1,2,4,6]
function map(st){C('从第一颗音符，到最终母带',960,277,72);for(let i=0;i<5;i++){
 let x=330+i*315;if(i)rect(x-200,519,90*out(st+.18*i,.36),2,1,'#fff7')
 pop(st+.13+i*.18,x,523,()=>{sleeve(ids[i],0,0,195);C(flow[i],0,177,34,A)})}}
function shell(x,y,w,h,tag){surf(x,y,w,h);rect(x+9,y+9,w-18,h-18,29,'#161616');['#f66','#edb455','#68bb70'].forEach((a,i)=>rect(x+35+25*i,y+37,14,14,7,a));C(tag,x+w/2,y+44,25,M,500);line(x+12,y+83,x+w-12,y+83,'#fff2')}
function agent(st,heading,action,steps,img=0,dur=1){
 shell(763,179,1012,655,'Codex    /    音乐工程');ic('panel-left',1709,221,24);rect(822,304,893,117,22,'#2e2d2c');art(img,839,318,88);L(heading,956,342,28,W,700);L(action,956,384,24,M)
 steps.forEach((a,i)=>{let b=st+.48+dur*i,u=out(b,.52);fade(u,()=>{let y=488+i*81+19*(1-u);rect(827,y-30,881,65,14,'#ffffff09');ic(i?'file-code':'terminal',865,y,29);L(a.slice(0,Math.ceil(a.length*p(b,dur*.66))),905,y,29);fade(out(b+dur*.68,.23),()=>ic('check',1662,y,29))})});rect(832,727,867,70,22,'#ffffff0d','#fff3');L('发送后续消息',864,761,23,M);ic('arrow-up',1655,760,24)
}
function files(st){
 let j=t<41.13?0:t<42.95?1:t<44.16?2:3
 let starts=[st,41.13,42.95,44.16]
 shell(151,160,1618,697,'Codex    /    项目文件')
 ;['成品音频','独立分轨','MIDI 文件','工程源码'].forEach((q,i)=>{let y=346+i*123
 if(i==j)rect(196,y-49,477,98,21,'#ffffff1a','#fff3')
 ic(['file-audio','audio-lines','piano','file-code'][i],252,y,36,i<=j?1:.42);L(q,306,y,34,i===j?A:M,600)
 if(i<=j)ic('check',619,y,25)})
 line(721,277,721,811,'#fff2')
 let b=out(starts[j],.44)
 fade(b,()=>at(770,291+46*(1-b),1,0,()=>{
 if(!j){art(0,37,55,348,23);L('混音成品',438,161,52,W,700);L('WAV    /    MP3',438,236,32,A);wave(436,330,411,114,p(st,.94))}
 else if(j<3){let n=j==1?18:15;L(Math.round(n*b)+' 条',25,70,92,A,700);L(j==1?'独立音轨':'MIDI 文件',326,78,49,W,700)
 for(let i=0;i<n;i++){let x=27+i%3*303,y=164+Math.floor(i/3)*58;fade(out(starts[j]+i*.022,.24),()=>{rect(x,y,285,48,10,'#fff1');L(String(i+1).padStart(2,'0'),x+14,y+24,19,M);if(j==1)wave(x+60,y+24,205,29,1,i,49,palette[i%5]);else for(let k=0;k<12;k++)rect(x+56+18*k,y+20+sin(k*2+i)*13,15,6,2,A)})}}
 else{L('源代码',24,63,67,A,700);['编曲','音色合成','混音'].forEach((a,i)=>{let y=191+i*111;fade(out(44.17+i*.66,.35),()=>{ic('file-code',59,y,40);L(a,106,y,34);L(['arrange.py','synth.py','mix.py'][i],437,y,33,M);line(20,y+54,882,y+54,'#fff2')})})}
 }))
}
function midi(st,mode=0){
 let u=mode==0?s(49.72,.42):0,b=mode===2?s(114.26,1.4):0,k=mode===2?s(116.06,1.24):0
 surf(156,173,1608,664);ic('piano',234,245,46);L(['只改一颗音符','旋律与编曲','MIDI 演奏表情'][mode],287,244,46,W,700)
 L(mode===0?(u>.6?'其余音符保持不变':'钢琴轨道'):mode===1?'可编辑工程':t<114.35?'钢琴  /  力度与时值':t<116.14?'力度  ·  轻重变化':'时值  ·  长短变化',1193,244,32,A)
 let x=375,w=1320;rect(215,312,1488,458,17,'#101010ab')
 for(let i=0;i<12;i++){let y=312+28*i;rect(217,y,145,26,3,[1,3,5,8,10].includes(i)?'#454441':'#dbd8d0');line(x,y,1703,y,'#fff1',1)}
 for(let i=0;i<17;i++){let z=x+i*82.5;line(z,312,z,766,i%4?'#ffffff12':'#ffffff40',1.5)}
 for(let i=0;i<16;i++){let z=x+i*82.5+3,yy=314+28*[7,5,3,5,7,5,2,3,5,3,4,7,5,7,9,10][i],sel=i===8&&mode===0
 let h=58+38*b*sin(i*3.71+.5);rect(z,yy-(sel?56*u:0),60+17*k*cos(i*.82),23,5,sel?W:palette[i%4]);rect(z+1,751-h,10,h,4,sel?W:A)
 if(sel){glow(z+29,yy+9-56*u,74,'#ffcc85',.4);rect(z-5,yy-5-56*u,70,33,8,null,W,2)}
 }
 let q=x+w*p(st,mode===2?8:5.93);rect(q,312,2,448,1,'#fff9')
 if(!mode)cursor(1075+292*(1-out(48.13,1.25)),464+124*(1-out(48.13,1.25))-56*u,p(48,.3)*(1-p(51.6,.5)))
}
function timbre(st){
 title('旋律有了','音色呢？','初版回听',st,'接下来，听同一段旋律的变化。',97)
 sleeve(3,1312,455+sin(t*2)*6,480,-.087)
 glass(974,666,699,120,60,.9);power(1033,725,584,75,1,3.9)
}
function work(st){clipTime(14+Math.min(1.5,(t-st)*.69),suno)}
function compare(st){
 let q=s(71.57,.66),k=s(73.33,.58)
 ;['Suno','Codex'].forEach((a,i)=>{
 let u=out(st+i*2.32,.55),x=i?1312:615
 fade(u,()=>at(x+(i?1:-1)*(1-u)*200,488,.92+.08*(i?q:1-q),0,()=>{
 surf(-345,-303,690,631);art(i?0:1,-303,-260,160,22);L(a,-103,-195,63,W,700);L(i?'工程重建':'成品音频',-102,-132,29,M)
 if(i){for(let r=0;r<3;r++)for(let j=0;j<14;j++)rect(-289+j*42,-26+r*42+11*sin(j*4+r),35,11,4,palette[r])}
 else wave(-289,20,578,127,p(st,5.5),0,111)
 C(i?'编辑自由度':'音乐质感',0,205,60,A)}))
 })
 pop(73.35,960,505,()=>{surf(-65,-65,130,130,65);ic('plus',0,0,57)})
}
function transfer(st){
 let u=s(76.48,.9);at(960,510,1-u*.24,-.04*u,()=>{g.translate(-960,-510);clipTime(15.15, suno)})
 fade(u,()=>{rect(0,110,1920,810,0,'#090909d9');agent(76.58,'After Rain.wav','拆出乐器声部，重建可编辑工程。',['读取音频','分析音轨'],1,.59)})
 pop(76.05,720+400*u,467+36*u,()=>{let k=1-s(77.35,.55);fade(k,()=>{surf(-262,-63,524,126,23);art(1,-245,-48,96);L('After Rain.wav',-110,-5,39);cursor(161,21,1)})})
 fade(s(77.23,.36),()=>title('回到','Codex','工程重建',77.21))
}
function split(st){
 let u=s(79.35,.73),k=s(80.33,.72),h=s(81.65,.65),m=s(83.25,.54)
 let a=t<79.53?'分离音轨':t<80.44?'提取 MIDI':t<81.73?'分析音色':t<83.32?'重新合成':'编曲与混音'
 shell(151,164,1618,676,'Codex    /    After Rain')
 L(a,222,328,60,A,700)
 ;['分离','MIDI','音色','合成','混音'].forEach((v,i)=>{let b=[1,u,k,h,m][i],x=906+158*i;rect(x,298,139,59,30,b>.5?'#f3d1ac':'#fff1');C(v,x+70,327,25,b>.5?'#221f1a':M)})
 ;['键盘','吉他','贝斯','鼓组'].forEach((str,i)=>{
 let y=459+i*94,j=sp(st+i*.087)
 at(0,(600-y)*(1-j),1,0,()=>{ic(['piano','guitar','music','drum'][i],248,y,37);L(str,295,y,32)
 rect(439,y-39,1211,78,14,'#ffffff0d')
 fade(1-u,()=>wave(461,y,1159,54,j,i,141,palette[i]))
 fade(u*(1-k),()=>{for(let b=0;b<28;b++)rect(467+b*41,y+sin(i+3*b)*20,35,9,3,palette[i])})
 fade(k*(1-m),()=>{for(let b=0;b<75;b++){let l=4+45*Math.abs(sin(b*.31+i)*cos(b*.68+t*1.7))*exp(-b/65);rect(467+b*11,y+26-l,7,l,4,palette[i])}
 L(h>.5?['keys.py','guitar.py','bass.py','drums.py'][i]:['电钢琴','拨弦','指弹','底鼓'][i],1370,y,27,A)})
 fade(m,()=>{wave(464,y,875,57,.4+.55*m,i,121,palette[i]);rect(1390,y,190,4,2,'#fff6');rect(1408+m*(77+i*17),y-18,20,38,5,W)})
 })
 })
}
function gallery(st){
 title('换一套','真实采样','乐器音源',st,'按乐器和演奏方式匹配。',94)
 for(let i of [0,2,1]){let j=i-1;pop(st+i*.16,1300+246*j,518+Math.abs(j)*22,()=>sleeve([0,7,6][i],0,0,j?351:433),j*.145)}
}
function splice(st){
 const sort=s(109,.94),scoring=out(107.45,.54),zoom=s(107.38,.9),sel=s(110.34,.47)
 const rows=['Strum_Warm_Am.wav','Acoustic_Fingerstyle_Am.wav','Muted_Pluck_Em.wav','Nylon_Arp_Am.wav']
 let play=t<105.61?-1:t<107.5?Math.min(3,Math.floor((t-105.61)/.48)):1
 const pos=i=>443+85*(i+([3,0,2,1][i]-i)*sort)
 at(960-29*zoom,504+5*zoom,1+.043*zoom,0,()=>{
 g.translate(-960,-504)
 glass(103,129,1714,747,34,.92)
 rect(112,138,1696,729,27,'#141415')
 g.save();box(112,138,1696,729,27)
 rect(112,138,1696,75,0,'#222224')
 ;['#f67065','#f1c366','#74c888'].forEach((clr,i)=>rect(139+i*25,168,14,14,7,clr))
 ic('chevron-left',264,175,23);ic('chevron-right',314,175,23,.4)
 L('Sounds',393,175,24,W,700);rect(393,209,89,3,2,A);L('Create',528,175,23,M);L('Your Library',650,175,23,M)
 rect(893,151,636,49,25,'#0f0f10','#fff2');ic('search',925,175,23)
 let search=shot.query||'acoustic guitar',n=Math.ceil(search.length*p(st+.14,.88))
 L(search.slice(0,n),958,175,23);if(n<search.length)rect(959+g.measureText(search.slice(0,n)).width,162,2,26,1,A)
 L('采样匹配示意',1611,175,20,M)
 rect(112,213,246,568,0,'#1b1b1d');line(358,213,358,782,'#fff1',1)
 ;[['compass','Discover'],['search','Browse'],['library','Packs'],['music','Instruments'],['headphones','Genres'],['folder','Collections'],['arrow-down-to-line','Downloads']].forEach(([a,b],i)=>{
 let y=258+i*55+(i>4?62:0);if(i===1)rect(126,y-23,217,46,10,'#ffffff18');ic(a,159,y,23,i===1?1:.72);L(b,188,y,22,i===1?W:M,i===1?700:500)})
 L('LIBRARY',143,546,17,M,700,1.7)
 L('Acoustic Guitar',395,265,40,W,700,-1.4)
 ;['Samples','Packs','Presets'].forEach((a,i)=>{L(a,805+i*129,267,23,i===0?W:M,i?500:700)});rect(805,290,94,3,2,A)
 let x=396
 ;[['Instruments',186],['Loops',116],['Key',106],['BPM',112],['Genres',133],['Tags',118]].forEach(([a,w],i)=>{
 let on=t>st+1.09+i*.215&&i<2;rect(x,310,w,43,22,on?'#f3dec4':'#252527','#fff2');L(a,x+18,331,20,on?'#211e1a':W,500)
 if(!on)ic('chevron-down',x+w-21,332,17);else C('×',x+w-23,331,21,'#312a25');x+=w+11})
 ic('sliders-horizontal',1501,332,21);L(sort>.52?'Best match':'Relevance',1530,332,21,W,600);ic('chevron-down',1684,332,18)
 ;[['Sample',559],['Waveform',954],['Time',1341],['Key',1446],['BPM',1525],['匹配',1636]].forEach(([a,x])=>L(a,x,384,18,M,500))
 line(393,403,1771,403,'#fff2',1)
 ;[0,2,3,1].forEach(i=>{
 let active=play===i,y=pos(i),show=out(st+.35+.085*i,.42)
 fade(show,()=>at(45*(1-show),y,1,0,()=>{
 rect(387,-39,1388,79,11,active?'#35312d':'#19191a',active?'#f5d1ab77':'#fff1',1.3)
 art([4,7,0,1][i],400,-31,62,8)
 if(active)rect(480,-22,44,44,22,'#88593c')
 ic(active&&t<107.67?'pause':'play',502,0,23)
 L(rows[i],559,-13,23,active?A:W,600,-.4)
 L(['guitar   ·   strum   ·   warm','acoustic   ·   fingerstyle   ·   soft','muted   ·   electric   ·   pluck','nylon   ·   arpeggio   ·   mellow'][i],559,17,17,M)
 let prog=active?(t>107.5?p(107.5,3.8):p(105.61+i*.48,.48)):0
 wave(953,0,340,48,prog,i+3,86,A)
 L(['0:08','0:06','0:04','0:12'][i],1341,0,20);L(i===2?'Em':'Am',1447,0,20)
 L(['90','82','88','84'][i],1527,0,20)
 let q=out(107.51+.18*i,.55)
 fade(1-q,()=>ic('ellipsis',1658,0,22))
 fade(q,()=>C(Math.round([72,96,84,91][i]*q)+'%',1658,0,25,active?A:W))
 if(i===1&&sel>.5)ic('check',1732,0,24);else ic('plus',1732,0,23)
 }))
 })
 rect(112,771,1696,96,0,'#252527');line(112,771,1808,771,'#fff2',1)
 let m=Math.max(0,play)
 art([4,7,0,1][m],140,787,64,9);L(rows[m],227,819,22,W,600);ic('skip-back',642,819,21);ic(t>105.61&&t<107.67?'pause':'play',700,819,30);ic('skip-forward',757,819,21)
 wave(805,818,667,50,p(105.6,6),3+m,150);ic('volume-2',1545,819,24);rect(1576,817,145,4,2,'#fff4');rect(1576,817,104,4,2,W);rect(1673,812,13,13,7,W)
 g.restore()
 let b=s(107.63,.68),d=s(110.16,.48)
 cursor(516+1119*b+97*d,459+85*(s(105.96,.15)+s(106.44,.15)+s(106.92,.15)-2*s(107.4,.21))*(1-b)+b*(pos(1)-453),s(105.27,.33)*(1-s(111,.29)))
 })
}
function desk(st){
 shell(154,167,1612,666,'混音台    /    电平平衡')
 ;['钢琴','电吉他','木吉他','贝斯','底鼓','军鼓','弦乐','总线'].forEach((a,i)=>{
 let x=286+i*191,b=sp(st+i*.077),z=s(st+.5+i*.173,.88)
 fade(b,()=>at(x,340+65*(1-b),1,0,()=>{
 C(a,0,0,29);rect(-77,53,154,371,18,'#ffffff0a')
 for(let j=0;j<19;j++)rect(-23,72+j*18,j%3?16:27,2,1,'#fff4')
 rect(-48,74,8,327,4,'#090909');let y=211+71*sin(i*4.1+.41)+z*59*cos(i*2.53);rect(-71,y-30,54,70,9,grad(0,y-30,0,y+40,'#ccc','#fff','#7f7b79','#a8a39f','#fff','#888'));rect(-69,y,50,4,1,'#222')
 for(let k=0;k<2;k++)for(let j=0;j<23;j++)rect(29+16*k,390-j*14,11,11,2,j<12+7*Math.abs(sin(t*3+i*1.4+j*.045+k*.3))+2*cos(t*6+i)?j>18?'#f4ad76':j>14?'#f6dbab':'#adcbbe':'#fff1')
 }))
 })
}
function pedal(st){
 title('Spotify','Pedalboard','开源项目',st,'Python 音频处理工具',86)
 shell(741,194,1039,619,'Codex    /    Python')
 L('spotify / pedalboard',808,339,43,W,700)
 let rows=['from pedalboard import Pedalboard, load_plugin','fx = load_plugin(plugin_path)','chain = Pedalboard([fx])','output = chain(audio, sample_rate)']
 rows.forEach((r,i)=>{let u=p(125.05+i*.94,.89);g.font='27px monospace';g.fillStyle=i?W:A;g.fillText(r.slice(0,Math.ceil(r.length*u)),810,440+i*60)})
 fade(out(128.34,.54),()=>{ic('blocks',823,723,31);L('加载本地插件',859,723,28);wave(1147,723,546,56,p(128.56,1.44))})
}
function equalizer(st){
 shell(147,150,1626,716,'Codex    /    混音与母带处理示意')
 let u=s(137.05,1.1),v=s(138.3,1.69),e=s(139.95,.61)
 L(t<138.3?'参数调整':'渲染检查',214,317,44,W,700);L('Waves   /   FabFilter',1218,311,35,A,700)
 rect(212,386,1129,372,21,'#090909b8')
 for(let k=0;k<11;k++)line(235+108*k,407,235+108*k,734,'#fff2',1)
 for(let k=0;k<7;k++)line(235,418+k*51,1316,418+k*51,'#fff2',1)
 function eq(i){return 556+101*exp(-i*i*74)+u*62*exp(-((i-.31)**2)*140)-(31+66*u)*exp(-((i-.71)**2)*84)}
 g.beginPath();for(let i=0;i<=180;i++){let x=i/180;g.lineTo(235+x*1080,eq(x))}g.strokeStyle=A;g.lineWidth=5;g.stroke()
 for(let k=0;k<141;k++){let x=k/141,h=(92+60*cos(x*7)+27*cos(x*37+t*3)+18*sin(k*4.2+t*6))*(1.1-.6*x);rect(235+1080*x,731-h,6,h,3,grad(0,731-h,0,733,'#e5b582ab','#cfa88511'))}
 for(let x of [.1,.31,.71]){let z=235+x*1080;glow(z,eq(x),39,'#ffe4c2',.75);rect(z-10,eq(x)-10,20,20,10,W)}
 ;['试听','调参','渲染','复查'].forEach((a,i)=>{let y=425+i*96,ok=[136.62,137.73,139.58,140.96][i];rect(1390,y-36,307,74,17,t>ok-.52?'#fff2':'#fff1');ic(['headphones','sliders-horizontal','file-audio','search'][i],1432,y,30);L(a,1473,y,29);if(t>ok)ic('check',1654,y,28)})
 cursor(1008,eq(.71)+7,s(136.45,.48)*(1-s(138.25,.32)))
 rect(227,796,1444,4,2,'#fff2');rect(227,796,1444*v,4,2,A)
 fade(e,()=>{surf(459,490,613,144,28);ic('check',535,562,46);L('母带输出完成',601,560,43,A,700)})
}
let stamps=[144.92,146.47,149,154.44,156.85]
function recap(st){
 let j=stamps.filter(d=>t>=d).length-1
 if(j<0){map(st);return}
 let q=stamps[j],b=.18+.82*out(q,.49)
 for(let i=0;i<5;i++){let x=153+i*331,y=201;rect(x,y,304,73,37,j===i?A:'#ffffff0d','#fff3');C(flow[i],x+152,y+36,30,j===i?'#181614':W)}
 fade(b,()=>at(62*(1-b),0,1,0,()=>{
 let action=['初始编曲','创意与质感','重建工程','专业音源','混音与母带'][j]
 L(['Codex','Suno','Codex','采样库','Codex'][j],180,494,110,W,700,-4);L(action,184,626,71,A,700)
 at(1275,584,.62+.02*p(q,2),-.025,()=>{g.translate(-960,-504)
 if(j==1)clipTime(14.82+.54*p(q,2.4),suno)
 else if(j==2)clipTime(15.8+2.22*p(q,4.17),tracks)
 else if(j==3)clipTime(108.2+3.2*p(q,2.4),()=>splice(103.67))
 else if(j===0)clipTime(10.6+3.2*p(q,1.52),codex)
 else clipTime(136.37+5.58*p(q,5.3),()=>equalizer(136.37))
 })
 }))
}
function spectral(st,small){
 let u=p(st,small?4.16:7.49),cur=Math.min(479,Math.floor(u*480))
 let q=small?.78:1
 at(960,small?548:496,q,0,()=>{
 g.translate(-960,-496)
 surf(125,153,1670,692,33)
 rect(139,167,1642,664,22,'#101114')
 ic('audio-lines',202,225,34);L('频谱分析',242,222,37,W,700)
 L('SPECTROGRAM',429,224,21,M,600,2)
 L('Hz',182,280,20,M)
 let mm=small?'音频重建':'最终输出'
 L(mm,1144,223,25,W,500);L('48 kHz    /    Stereo',1292,224,23,M)
 rect(1552,196,181,56,16,'#26282e','#ffffff22');C((8*u).toFixed(2)+' s',1643,224,26,A,600)
 let X=272,Y=293,w=1325,h=457,z=X+u*w
 g.drawImage(media.spec,X,Y,w,h)
 rect(z,Y,w*(1-u),h,0,'#02061737')
 for(let f of [20000,10000,5000,2000,1000,500,200,100,50,30]){
 let y=Y+h*Math.log(22000/f)/Math.log(22000/27)
 line(X,y,X+w,y,'#ffffff20',1)
 text(f>=1000?f/1000+'k':String(f),X-19,y,21,'#d5d7de',500,'right',0)
 }
 for(let i=0;i<9;i++){let x=X+w*i/8;line(x,Y,x,Y+h,'#ffffff24',1);C('0:0'+i,x-(i===8?17:0),Y+h+34,20,M,500)}
 rect(X,Y,w,h,0,null,'#ffffff40',1)
 rect(z-1,Y,2,h,1,'#fff');rect(z-6,Y-5,12,12,4,'#fff')
 for(let i=0;i<2;i++){
 let x=1623+i*33,b=levels[cur][i],pk=Math.max(...levels.slice(Math.max(0,cur-20),cur+1).map(a=>a[i]))
 rect(x,Y,22,h,4,'#26292f')
 for(let j=0;j<65;j++)if(j/65<=1+b/60)rect(x,Y+h-7*(j+1),22,5.5,1,j>58?'#ff594a':j>51?'#ffd078':'#9cd9c3')
 rect(x,Y-h*pk/60,22,3,1,W);C(i?'R':'L',x+11,Y+h+34,20,M,500)
 }
 for(let i=0;i<=5;i++)L(i?'-'+i*12:'0',1699,Y+h*i/5,18,M)
 L('dBFS',1691,Y-26,17,M)
 })
}
function signal(st){
 let k=s(166.3,1.17)
 C(t<166.65?'AI 调度制作流程':'采样与 MIDI 重新渲染',960,221,61)
 for(let i=0;i<5;i++){
 let x=340+i*310+(960-340-i*310)*k,y=501+8*sin(t*2+i)
 fade(1-k,()=>{pop(st+i*.21,x,y,()=>{sleeve([0,1,4,6,8][i],0,0,211);C(['编曲','重制','换音源','混音','母带'][i],0,181,33)})})}
 fade(k,()=>spectral(166.35,true))
}
function output(st){
 let m=s(173.05,.69)
 fade(1-m,()=>{title('交给','Codex','自动操作',st,'无需逐项手动调整');agent(st,'项目导出','把分轨、MIDI 和成品分别保存。',['载入插件','处理各个声部','导出 WAV'],6,.62)})
 fade(m,()=>spectral(173.05,false))
}
function course(st){
 let u=s(186.71,.51),q=s(192.26,.53)
 fade(1-u,()=>{title('整套流程','怎么学？','音乐制作',st,'完整课件还在准备中',101)
 for(let i=4;i>=0;i--){let z=sp(st+i*.13),x=1037+125*i*z;pop(st+i*.14,x,492+94*sin(.95*i+t*.44),()=>sleeve(ids[i],0,0,327),.115*(i-2))}})
 fade(u*(1-q),()=>{title('私人指导','开放预约','完整流程',186.72,'跟着做完一个音乐工程',97)
 pop(186.84,1329,509,()=>{surf(-387,-274,774,548);art(0,-342,-230,191,22);L('AI 音乐制作',-108,-173,50,W,700);L('预约制   /   名额有限',-105,-89,31,A);line(-335,6,330,6)
 ;['编曲与工程重建','音源替换','混音与母带'].forEach((a,i)=>{let y=62+i*77;fade(out(187.43+i*.55,.49),()=>{ic('check',-298,y,33);L(a,-240,y,34)})})})})
 fade(q,()=>{C('想跟着做一遍？',960,277,61);surf(434,394,1052,243,121);ic('message-circle',564,514,78);for(let i=0;i<3;i++)pop(192.51+i*.127,849+i*115,507,()=>C('6',0,0,156,A));rect(1292,440,146,146,73,'#fff2');ic('arrow-up',1365,513,67);C('评论区留言',960,763,46);cursor(1361+80*(1-s(193.32,.66)),526+125*(1-s(193.32,.66)),s(193.28,.44));glow(1361,514,115,'#ffdbb7',.52*s(194,.24))})
}

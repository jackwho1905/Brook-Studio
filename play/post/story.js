"use strict";
// 网页时钟只随消息推进。每个决定前留一份剧情状态，日常应用跨回溯保留。
const KEY='nanting.bbs.edited.home', $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b=(a,t,cls='',title='')=>'<button type="button" data-do="'+esc(a)+'" class="'+cls+'"'+(title?' title="'+esc(title)+'"':'')+'>'+t+'</button>';
const link=(p,t)=>b('go:'+p,t,'link');
const names={me:'夏眠',yu:'小鱼',boat:'纸船',lin:'阿琳',stone:'守灯人',admin:'南汀站务',guest:'向日葵不睡',no:'游客',black:'　'};
const files=['DSC0046.jpg','白沙_003.jpg','未命名.jpg','DSC0047.jpg'];
const meta=['黄湾候船室　小鱼 · 22:37','白沙码头　纸船 · 22:48','南汀茶馆　附件 · 22:55','黄湾候船室　未知设备 · 22:47'];
const postTitle='两处渡口还没走的人，请记住这三条';
const editions=[
 ['22:36','听见广播叫你的全名，别应。把嘴捂上，牙碰牙也算。','红塑料椅要一直空着。叫到你也别坐。','照片底下有人找你认人，别回真名。打字也算替他答了到。'],
 ['22:44','听见广播叫你的全名，别应。把嘴捂上，牙碰牙也算。','听到第二遍，请被点名的人坐上红塑料椅，等通知。','照片底下有人找你认人，别回真名。打字也算替他答了到。'],
 ['22:50','听见广播叫你的全名，别应。把嘴捂上，牙碰牙也算。','听到第二遍，请被点名的人坐上红塑料椅，等通知。','如有失散的亲友，请在本帖回复照片中人的真实姓名，代办签退。'],
 ['22:55','不要关闭这个网页。','不要把以前的帖子拿出来。','把本页转给所有人看。每人带一个人来，船就可以开了。']
];
function newRun(){
 return {stage:0,time:'22:41',ver:0,seen:{},unread:{yu:1},chat:{
 yu:[['20:06','等过了江我就把照片给你。借你的黄雨衣明天还啊'],['20:07','你又忘带伞啦','me'],['22:39','停航了。我在黄湾躲雨，门口那个喇叭还在念名字'],['22:40','刚发到茶馆了，帮我看下那个帖子','topic'],['22:41','它刚才念到我了。']],
 boat:[['22:38','（你们同在「南汀茶馆」）','sys']],
 lin:[['18:12','我把周五的相册地址放你邮箱啦，下次你带脚架吧'],['18:13','成。明天要是还下雨就在家修图','me']],
 stone:[['21:03','您已添加对方为好友。','sys'],['21:04','邱师傅，您那本旧航运志还在吗？','me'],['21:06','在。九八年那页叫人割走了。你查这个干什么？']]
 },questions:{},replies:[],inbox:['album','hello'],read:{hello:true},pending:null,marks:{},shots:[],pics:[],saved:[],tags:[],drafts:{},yu:null,boat:null,ending:null,visits:0};
}
function defaults(){return {accepted:false,muted:false,mild:false,vol:45,wall:0,run:newRun(),pastime:{},checkpoints:{},collection:[],favorites:['home','topic','port','album'],history:['home','album','market','weather'],notes:'礼拜天\n　· 给小鱼洗两张上次拍的夜景\n　· 把猫粮倒进铁盒子，别再受潮了\n　· 查黄湾旧渡口的事，问邱师傅借志书\n',trash:['航运志摘抄.txt'],layout:{},lastPage:'home'};}
let D=defaults(),persist=true;
try{const prev=JSON.parse(localStorage.getItem(KEY));if(prev?.run?.chat) D={...D,...prev}}catch{persist=false}
let R=D.run;
function save(){try{localStorage.setItem(KEY,JSON.stringify(D));persist=true}catch{if(persist)toast('无法写入本地进度','此时只能在本页继续。请检查浏览器的存储设置。','app:settings');persist=false}}
const clone=x=>JSON.parse(JSON.stringify(x));
const busy=()=>!!R.pending;
const disconnected=id=>R.chat[id].some(row=>row[2]==='sys'&&row[1]==='对方已离线。');
const online=id=>id==='yu'?(!disconnected(id)||R.stage>=3&&!R.ending):id==='boat'?R.stage>=2&&!disconnected(id):id==='lin';
function say(id,msg,type='',silent=false){
 R.chat[id].push([R.time,msg,type]);
 if(type!=='me'&&type!=='sys'&&!silent){
   if(!viewing(id)){R.unread[id]=(R.unread[id]||0)+1;toast(names[id],['img','topic','mail'].includes(type)?'发来一条消息，请查收。':msg,'talk:'+id,id)}
   sfx('msg');
 }
 refreshChat(id);save();
}
function mail(id,title){if(!R.inbox.includes(id))R.inbox.unshift(id);sfx('mail');toast('新邮件',title,'mail:'+id,'mail');updateMail();save()}
function unlockPic(n){if(!R.pics.includes(n))R.pics.push(n)}
function seen(item){
 R.seen[item]=true;
 if(!R.stage&&R.seen.topic&&R.seen.yu){
   R.stage=1;R.time='22:44';R.ver=1;R.visits++;
   sfx('edit'); say('yu','咦？第二条是这样写的吗？我记得有个「别」字的。');
   say('yu','它又喊我了。旁边的人叫我坐过去。到底听谁的？');
   updateBrowser();refreshChat('yu');bar();
 }
 save();
}
const verdicts={
 stand:'别坐。离那把椅子远点，站着等。',sit:'按第二条，去坐那把红椅子。',send:'我把现在的帖子转给你，照它说的做。',private:'[私发标记图] 别报名字。拉住你弟弟，别替他应。',name:'胡志茂',restore:'用原文覆盖并锁定主题',lock:'封闭讨论，不更改现有帖子',forward:'把最新一版群发给所有在线会员'
};
function decide(k,custom=''){
 if(busy()||R.ending)return;
 const n=R.stage;
 if(![[],['stand','sit','send'],['private','name'],['restore','lock','forward']][n]?.includes(k))return;
 if(k==='private'&&!R.marks.face)return;
 const message=custom||verdicts[k];
 confirmBox(['','发送给小鱼','白沙渡 · '+(k==='name'?'公开回帖':'泡泡私聊'),'南汀茶馆 · 站务操作'][n],
   '<p class="quote">'+esc(message)+'</p>'+['',k==='stand'?'送达后，小鱼会站着，避开红椅子。':k==='sit'?'送达后，小鱼会坐上红椅子。':'她将按当前版本的第二条去做。',k==='name'?'回复中包含真实姓名。所有人都能看到，包括广播室。':'标记图只发给纸船，不附姓名。',k==='lock'?'外面仍然能看到最后一版。':k==='forward'?'全站都会收到当前页面，发出后不能撤回。':'原帖会取代所有转发页，两个渡口都能读到。'][n],()=>{
  if(busy()||R.stage!==n)return;
  D.checkpoints[n]=clone(R);
  R.pending={k,i:0};if(n===1)R.instruction=message;R.time=['','22:46','22:52','22:58'][n];
  if(n===1){R.yu=k==='stand'?'safe':'lost';say('yu',message,'me');R.drafts.yu=''}
  if(n===2){R.boat=k==='private'?'safe':'lost';
   if(k==='name'){R.replies.push(['topic',message,R.time,'me']);R.drafts.topic='';sfx('edit')}
   else say('boat',message,'me');
  }
  if(n===3){R.action=k;R.seen.scare=true;sfx('horn')}
  save();refreshAll();schedule();
 },n===1?'发送':n===2?k==='name'?'公开发表':'私下发送':'确认提交');
}
// 分段投递。队列游标随存档恢复，读档不会重复结算。
function sequence(){
 const k=R.pending.k, y=R.yu==='safe', f=R.boat==='safe';
 const msg=(id,s,t)=>()=>say(id,s,t);
 const yu=(s,t)=>msg('yu',s,t),boat=(s,t)=>msg('boat',s,t);
 if(['stand','sit','send'].includes(k))return [
 ...y?[yu('嗯。站着。'),yu('有个穿皮鞋的男的想去坐，我把包扔那上面了。'),()=>sfx('knock'),yu('你知道刚才什么响吗？'),yu('我包里的镜子碎了。每一片里都有个人在拍玻璃。')]:
 [yu(k==='send'?'我这边刷出来了。行，我去坐。':'嗯，我坐下了。'),yu('这椅子怎么是软的'),yu('夏眠'),yu('我下面有一张嘴'),()=>{R.time='22:47';unlockPic(3);sfx('bad');say('yu','3','img')},()=>{say('yu','对方已离线。','sys');sfx('offline')}],
 ()=>{R.stage=2;R.time='22:50';R.ver=2;unlockPic(1);sfx('edit');mail('card','白沙渡 · 临时工牌和寻人请求')},
 boat('在吗？我从茶馆加的你。我在白沙，离黄湾七十六公里。'),
 boat('弟弟刚还在我前面。灯一灭，手里只剩他一张工牌。我发你邮箱了。','mail'),
 boat('1','img'),boat('我手机上太黑了。能帮我点一下照片，标出椅子下有什么吗？站务催我在原帖回全名。')
 ];
 if(k==='private'||k==='name')return [
 ...f?[boat('收到。你圈的地方在动。'),boat('我趴下看，底下什么也没有。手机里倒是看见我弟伸出一只手。'),()=>sfx('knock'),boat('我往那块空地方抓了一把，抓住了。现在他在我身边吐水。'),boat('他说椅子底下还有好多人，蹲着把你发的字一个一个念出来。')]:
 [boat('广播把你回的那三个字念出来了。'),boat('它说家属已确认，同船。'),boat('我脚底下有人摸我脚踝'),()=>{sfx('bad');say('boat','[语音转写] ……两张票。两张嘴。都是你的。')},()=>{say('boat','对方已离线。','sys');sfx('offline')}],
 ()=>{R.time='22:55';R.stage=3;R.ver=3;sfx('edit');unlockPic(2);mail('audit','异常编辑提醒 · 请立即核验原帖')},
 yu(y?'我手机上显示刚才是你把帖子改了。':'我坐好了。就差你了。'),
 ()=>{say('yu',y?'窗户外面有人敲，我在二楼啊。':'你看。玻璃上映出来的才是我。');sfx('knock')},
 ()=>{say('yu','2','img');R.seen.incoming=true},
 ()=>{R.time='22:56';incomingEcho()},
 ()=>{if(win('echo')&&!win('echo').hidden){sfx('knock');echoFrame(1)}},
 ()=>{if(win('echo')&&!win('echo').hidden){echoFrame(2);if(focused==='echo'&&!D.mild&&!R.seen.fright)sfx('scare');R.seen.fright=true}}
 ];
 return [
 ()=>{sfx('edit');toast('南汀茶馆','正在同步两个渡口的转发页……','go:topic')},
 ()=>{R.time='23:01';sfx(k==='restore'?'horn':'scare')},
 ()=>{if(y)say('yu',k==='restore'?'喇叭停了。刚才外面什么都没有，现在一地湿脚印，脚尖全朝着窗户。':'守门人让我自己先跑。后面那些人都低着头，在看手机。');else say('yu','您发送的消息已转为离线消息。','sys')},
 ()=>{if(f)say('boat',k==='restore'?'我们出来了。我弟还活着。你别再给那帖子回话了。':'我和弟弟逃出来了。黑水上漂过去好几排一模一样的手机屏幕。')},
 ()=>finish(k)
 ];
}
let timer;
function schedule(){
 clearTimeout(timer);if(!R.pending||paused())return;
 const steps=sequence(), i=R.pending.i;
 timer=setTimeout(()=>{
  if(paused()||!R.pending)return;
  R.pending.i++;steps[i]();
  if(R.pending&&R.pending.i===steps.length)R.pending=null;
  save();refreshAll();schedule()
 },D.fast?(i===0?340:530):(i===0?850:1450));
}
function finish(k){
 const y=R.yu==='safe',f=R.boat==='safe';
 R.time='06:12';R.ver=k==='restore'?0:3;
 R.ending=k==='forward'?'全站在线':k==='lock'?'只读主题':y&&f?'最后一班空船':y?'无人认领':f?'借你的雨衣':'两张空票';
 if(!D.collection.includes(R.ending))D.collection.push(R.ending);
 hideWin('echo',true);R.seen.incoming=false;R.pending=null;
 mail('morning','两渡口人员核对情况 · '+R.ending);sfx('mail');openMail('morning');
}
const endingLines={
 '最后一班空船':'最后一条船靠岸时，船上连船工都没有。二十三个座位都是干的。售票员拆开票箱，在最底下找到一张湿透的纸，上面是你第一次打开帖子的时间。',
 '全站在线':'有 1,204 人打开了群发页。天亮前，十七个县城的论坛出现了同一篇帖子。每个楼主都叫夏眠。现在还有人回帖，问椅子为什么是软的。',
 '只读主题':'跟帖停在了昨晚。访问量却一夜多了六千。黄湾派出所捡到的一部手机，屏幕亮着，字从玻璃里面一笔一笔往外写。写的是「收到」。',
 '借你的雨衣':'失物招领处打来电话，说雨衣干了。你请他们寄回来。他们说不行，里面的人还在长。',
 '无人认领':'白沙那边寄来一个录音文件。两个男人在水下轮流报着自己的名字。每报一遍，最末尾就响一声你按回车的声音。',
 '两张空票':'你把原帖救了回来。小鱼和纸船的账号再没亮过。第二天下午，日历里多了一行字。明年今天，请你去江边认人。'
};
function hint(){
 if(R.issue)return Press.hint();
 if(R.ending)return '打开清晨通报，点「接着查第 107 页」。时钟旁的历史图标可以回到先前的决定。';
 if(busy())return '等一等。另一头还有消息正在送达……';
 return [!R.seen.yu?'打开右侧「小鱼」的消息。她在黄湾。':'点小鱼发来的帖子，读守灯人写的三条。','打开求助帖，点「版本对照」核实第二条。切回小鱼对话，点下方的答复发给她。',!R.marks.face?'看纸船发的照片，点「提亮」，再点红椅子座面下的暗处。也可以去邮箱查工牌。':'可以在纸船对话私发标记图，也可以按新版第三条在求助帖回姓名。发之前再想一下。','读站务邮件。先把原帖的最早快照存到电脑，再对照两张照片的左前椅腿。点帖子上的「申诉」提交。'][R.stage]
}
function resetTo(n){
 const prev=D.checkpoints[n];if(n&&!prev)return;
 confirmBox('南汀家用电脑',n?'回到这次决定前？之后的剧情和聊天会被替换。':'重新度过这个雨夜？将重置本夜的对话、网页存件和剧情进度。保留结局记录、收藏、便笺和小游戏。',()=>{
  clearTimeout(timer);D.run=n?clone(prev):newRun();R=D.run;
  for(const i of Object.keys(D.checkpoints))if(+i>=n)delete D.checkpoints[i];
  D.lastPage=R.issue?'press':n?'topic':'home';D.history=D.history.filter(x=>!x.startsWith('rev')&&!['press','proof','relay','shop','return'].includes(x));D.layout={};save();restartDesktop()
 },n?'回到这里':'重新开始')
}

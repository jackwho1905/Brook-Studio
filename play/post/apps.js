"use strict";
let contact='yu',mailView='',picture=0,zoom=1,bright=false;
const viewing=id=>id===contact&&win('chat')&&!win('chat').hidden&&focused==='chat';
function contacts(){
 const el=inside('contacts');if(!el)return;
 const labels={yu:disconnected('yu')?'我坐好了':'不下雨的时候找我',boat:online('boat')?'白沙渡　·　手机在线':'白沙渡　·　离线留言',lin:'出相机，详见茶馆',stone:'人在江边，勿扰'};
 const row=id=>b('talk:'+id,'<span class="avatar '+(!online(id)?'off':'')+'">'+face(id,38)+'</span><span class="grow ell">'+names[id]+' <small>'+(online(id)?'':'[离线]')+'</small><br><small>'+labels[id]+'</small></span>'+(R.unread[id]?'<em>'+R.unread[id]+'</em>':''),'friend '+(R.unread[id]?'new':''));
 el.innerHTML='<div class="stack buddies"><div class="profile row"><div>'+face('me',52)+'</div><div><b>夏眠</b>　<span class="green"></span> 在线<br><small>等风来，也等放假。</small></div></div><div class="imtools row">'+b('app:mail',ico('mail',19)+' 邮箱')+b('go:home',ico('web',17)+' 茶馆')+b('app:album',ico('photo',18)+' 图片')+'</div><div class="scroll"><div class="group">▼　我的好友　'+(1+Number(online('yu')))+'/3</div>'+row('yu')+row('lin')+row('stone')+'<div class="group">▼　论坛联系人　'+Number(online('boat'))+'/1</div>'+row('boat')+'</div>'+b('recent',ico('chat',20)+' <span class="grow">'+(Object.values(R.unread).some(Boolean)?'有新消息 · 点击查看':'消息记录')+'</span> »','imfoot row')+'</div>'
}
function talk(id){
 if(!R.chat[id])return;
 if(!D.accepted&&['yu','boat'].includes(id))return gate(()=>talk(id));
 contact=id;panel('chat');R.unread[id]=0;
 if(id==='yu')seen('yu');
 renderChat();contacts();bar();save()
}
function recent(){const id=Object.keys(R.unread).reverse().find(id=>R.unread[id]>0);talk(id||(R.stage===2?'boat':'yu'))}
function chatChoices(){
 const id=contact;
 if(R.issue)return Press.chat(id);
 if(busy())return '<span class="muted">消息传送中，请稍候…</span>';
 if(id==='yu'&&R.stage===1)return [['stand','让她站着'],['sit','让她坐下'],['send','转发当前页']].map(([k,t])=>b('decide:'+k,t,'primary',verdicts[k])).join(' ');
 if(id==='boat'&&R.stage===2)return (R.marks.face?b('decide:private','私发标记图（隐去姓名）','primary'):b('photo:1','标记照片','primary'))+' '+b('public','去原帖代签','btn');
 if(R.stage===3&&!R.ending)return b('app:echo','异地记录','btn')+' '+b('mail:audit','查看站务邮件','primary')+' '+b('go:appeal','处理异常编辑','btn');
 if(R.ending)return b('mail:morning','查看今晨通报','btn')+'　'+Press.invite(true);
 return id==='yu'?b('go:topic','看看她说的帖子','primary'):b('ask:在吗','在吗？','btn')
}
function renderChat(){
 const id=contact,el=inside('chat');if(!el)return;
 const active=document.activeElement?.id==='typing',pos=$('#typing')?.selectionStart;
 title('chat',names[id]+'　-　泡泡消息');
 const records=R.chat[id].map(([t,s,kind])=>{
  if(kind==='sys')return '<center class="sys">'+esc(s)+'</center>';
  let body=kind==='img'?(s==='2'?b('photo:2',ico('photo',18)+' 接收图片　未命名.jpg（68 KB）','btn'):thumb(+s)):esc(s);
  if(kind==='topic')body+='<br>'+link('topic','[茶馆] '+postTitle);
  if(kind==='mail')body+=' '+b('mail:card','查看工牌','link');
  return '<div class="line '+(kind==='me'?'self':'')+'"><small>'+(kind==='me'?'夏眠':names[id])+'　'+t+'</small><div>'+body+'</div></div>'
 }).join('');
 el.innerHTML='<div class="stack bubble"><div class="row buddyhead">'+face(id,41)+'<div><b>'+names[id]+'</b>　'+(online(id)?'<span class="green"></span> 在线':'离线')+'<br><small>泡泡号码　'+({yu:706316,boat:4350917,lin:271930,stone:910716})[id]+'</small></div><span class="grow"></span>'+b('go:topic',ico('web',18)+' 求助帖','btn')+b('app:contacts','好友','btn')+'</div><div class="scroll" id="records">'+records+'</div><div class="choices">'+chatChoices()+'</div><div class="compose row"><textarea id="typing" maxlength="220" placeholder="输入消息，回车发送。可问名字、广播、椅子…">'+esc(R.drafts[id]||'')+'</textarea>'+b('sendchat','发 送','primary')+'</div></div>';
 const box=$('#records');box.scrollTop=box.scrollHeight;
 if(active){$('#typing').focus();$('#typing').setSelectionRange(pos,pos)}
}
function refreshChat(id){contacts();if(contact===id)renderChat();bar()}
function ask(text){
 const id=contact,q=text.trim();if(!q)return;
 if(busy())return toast('泡泡消息','等这几条消息收完再回。','talk:'+id);
 if(id==='yu'&&R.stage===1){
  if(/站着|站住|站好|站起来|^站$|别坐|不坐|不要坐|不能坐|别去|不要去|离开|不许坐|躲开|远离|别碰/.test(q)&&!/[?？吗么呢]/.test(q))return decide('stand',q);
  if(/去坐|坐下|坐上|坐吧|坐到|请坐|你坐|^坐$/.test(q)&&!/[?？不别吗没么呢]/.test(q))return decide('sit',q)
 }
 R.drafts[id]='';say(id,q,'me');
 if(id==='stone'&&R.seen.ledger&&/bs[\s\-－]*107/i.test(q)&&!R.seen.tape){
  R.seen.tape=true;sfx('edit');
  R.chat.stone.push(['1998-07-16 22:56','[离线自动回复] 话筒收回来了。广播的声音还在。']);
  R.chat.stone.push(['1998-07-16 22:56','我把里头的东西倒在桌上。每一颗都是我自己的牙。']);
  say(id,'收到录音带保管回执，已转交江汀晚报。','sys');
  mail('tape','保管回执 · 已收到两地同号录音');updateBrowser();return
 }
 if(Press.reply(id,q))return;
 if(!online(id))return say(id,'对方不在线，消息将在下次登录后送达。','sys');
 const topics=[
 [/名|谁|弟|工牌|小鱼/,'name','许知雨。你怎么也问我的名字？刚才它念的连我小学的小名都有。','胡志茂。我这个做哥哥的都不敢在帖子上写。','知雨到家没有？她妈妈打了两遍电话。'],
 [/衣|白布|绳/,'coat','那块白布刚才还是干的。打的结跟我鞋带一模一样。','红椅子左腿系了条白布，码头叫招魂结。','你借给小鱼那件黄雨衣，扣子缝好了吗？'],
 [/猫|相机|相册|脚架|照片|图/,'pic','图就在帖子二楼。拍的时候黑着灯，手机里灯却亮了。','提亮一下。就看座面和地之间，点一下那块黑的给我标出来。','图给你放邮箱了。猫是修理铺的，拍照比我听话。'],
 [/广|喇叭|音|喊|声|鬼/,'horn','先是个男声，念到我就成了我妈的声音。我妈嘴里明明没有水。','这是第三声。下雨这么响，声音好像贴在我牙上。','客运所说机器都拆了，你看过他们的公告没？'],
 [/椅|坐|站|帖|快照|编辑|回|怎么/,'chair','我手机每刷新一次，字就少几个。你看过旧的没？','发那帖子的人头像一直灰着，我不敢点代签。','小舟搜索有网页快照。帖子的版本对照里能找到。'],
 [/在|好|雨|平安|哪|安全/,'here',R.yu==='safe'?'我站在窗口。没事。门外有我自己的脚步声。':'在黄湾二楼，雨大得看不见江。','白沙雨棚。黄湾过来要七十六公里。','刚在修照片，没下。你也失眠？']
 ];
 const found=topics.find(row=>row[0].test(q));
 const key=id+(found?.[1]||'misc')+R.stage,n=R.questions[key]=(R.questions[key]||0)+1;
 let reply=found?.[({yu:2,boat:3,lin:4})[id]]||({yu:'信号断断续续的。你要问我广播还是照片？',boat:'我在白沙。你那边能看清照片吗？',lin:'你是说相机吗？还是知雨的事？'})[id];
 if(n>1)reply=n%2?'刚才回过你啦，消息没到吗？':id==='yu'?'先别重复问了。喇叭在学你说话。':id==='boat'?'旧消息往上翻，我腾不出手了。':'查一下茶馆啦，站里都在讲。';
 if(R.ending&&id!=='lin')reply='到家了。以后别问我江上的事。';
 if(id==='yu'&&R.stage===3&&R.yu==='lost')reply='你往下看。椅子底下。看我。';
 if(id==='boat'&&R.stage<2)reply='对方还没有通过好友验证。';
 say(id,reply)
}
const letters={
 tape:['江汀晚报','保管回执 · 已收到两地同号录音','刚刚','<p>夏眠，守灯人发来的两份录音都有损坏，我们试着把两头接起来。修好后会附在周日的早报里。</p><p>还有，你怎么知道我们刚缺了一副牙模？</p>'+link('ledger','查阅航运志存底')],
 album:['阿琳','昨晚的夜景','20:50','<p>电线杆没避开。倒是山顶那盏红灯，昨晚一整晚都没灭过。</p>'+link('album','打开「夏夜的江」')+'　'+link('market','顺便帮我顶个帖子吧')],
 hello:['海风邮局','夏眠，欢迎回来','昨天','<p>本地信箱已启用。网页存件放在我的电脑里，任何时候都可以打开。</p>'],
 card:['纸船','白沙渡 · 临时工牌和寻人请求','22:50','<p>你也在看那篇帖子吧？他刚才明明还攥着我的手。我手心现在全是牙印。</p><div class="badge"><b>南汀客运所　/　临时工作证</b><hr>白沙渡　　胡志茂<br>检票员　　BS - 107</div><p>站务说，要是相片底下那个人是他，就到原帖快速回复他的全名。是你认出来的才行。我怎么觉得他们比我还急？</p>'+b('talk:boat','联系纸船','link')+'　'+link('topic','求助帖')+'　'+link('paper','翻看旧报')],
 audit:['南汀站务','异常编辑提醒 · 请立即核验原帖','22:55','<p>夏眠，你的账号在两个地方同时修改了同一条帖子。再有一次转发，置顶通知就会发到所有人的信箱。</p><p>我临时给你开了申诉权限。想还原，就把首次编辑前的网页存下来，在申诉页选它。还要核对两张照片，仔细看椅子腿。</p><div class="quote">登录地　黄湾 / 白沙　　编辑人　夏眠<br>正在输入　我看见你了我看见你了我看见你了</div><p>'+link('compare','查找原始快照')+'　'+link('appeal','去申诉')+'　'+b('photo:2','异常附件.jpg','link')+'</p>'],
 morning:['江汀晚报','两渡口人员核对情况','06:12','']
};
function openMail(id=''){
 if(id&&!R.inbox.includes(id))return;
 mailView=id;if(id)R.read[id]=true;panel('mail');updateMail();bar();save()
}
function updateMail(){
 const el=inside('mail');if(!el)return;
 const letter=letters[mailView];
 el.innerHTML='<div class="stack mailbox"><div class="row mailtop">'+ico('mail',26)+'<b>海风邮局</b><span class="grow"></span>'+b('mail','收件箱 ('+R.inbox.filter(x=>!R.read[x]).length+')','btn')+b('app:contacts','通讯录','btn')+'</div><div class="scroll">'+(!letter?R.inbox.map(id=>b('mail:'+id,ico('mail',19)+'<span>'+letters[id][0]+'</span><div class="grow ell">'+letters[id][1]+'</div><small>'+letters[id][2]+'</small>','row letter '+(R.read[id]?'':'unread'))).join(''):'<article><small>发件人　'+letter[0]+'　　　'+letter[2]+'</small><h3>'+letter[1]+'</h3><hr>'+(mailView==='morning'?report():letter[3])+'</article>')+'</div></div>'
}
function shot(n){return '<span class="shot q'+n+(n===2&&D.mild?' masked':'')+'"></span>'}
function thumb(n){return b('photo:'+n,shot(n)+'<small>'+files[n]+'</small>','thumb',meta[n])}
function photo(n){
 if(n===2&&!D.accepted)return;
 picture=n;zoom=1;bright=false;unlockPic(n);panel('photo');drawPhoto();updateFolders();
 if(n===2&&!R.seen.fright){
  R.seen.fright=true;
  if(!D.mild){$('#frame').classList.add('incoming');sfx('scare')}
 }
 save()
}
function drawPhoto(){
 const n=picture;
 title('photo',files[n]+' - 海风看图');
 inside('photo').innerHTML='<div class="stack photos"><div class="row photobar">'+b('zoom:-1','－','btn')+Math.round(zoom*100)+'%'+b('zoom:1','＋','btn')+b('light',bright?'原色':'提亮','btn')+b('photoSave',R.shots.includes(n)?'已另存':'另存','btn')+b('app:album','相册','btn')+'</div><div id="photoarea"><div id="frame" role="img" aria-label="'+meta[n]+'" style="--zoom:'+zoom+';filter:brightness('+(bright?2.25:1)+')">'+shot(n)+(n===1&&R.marks.face?'<i class="circle"></i>':'')+'</div></div><div class="caption">'+meta[n]+'　'+(n===1&&R.marks.face?b('talk:boat','已标记，联系纸船','link'):n<2?'点击照片检查细节':'')+'</div></div>';
 const area=$('#photoarea');area.scrollLeft=(area.scrollWidth-area.clientWidth)/2;area.scrollTop=(area.scrollHeight-area.clientHeight)/2
}
function inspect(e){
 const r=$('#frame').getBoundingClientRect(),x=(e.clientX-r.x)/r.width,y=(e.clientY-r.y)/r.height,n=picture;
 const result=msg=>{$('.caption').innerHTML=msg};
 if(n===1&&x>.41&&x<.64&&y>.63&&y<.83){
  R.marks.face=true;sfx('shutter');drawPhoto();refreshChat('boat');save();return result('座面下有张脸。两只眼睛都朝上翻着。　'+b('talk:boat','发给纸船','link'))
 }
 if((n===0&&x>.43&&x<.59&&y>.66&&y<.87)||(n===1&&x>.32&&x<.46&&y>.71&&y<.91)){
  R.marks['knot'+n]=true;save();return result('左前腿打着一个死结。系的是一条白布。')
 }
 result(n===0?'空的。透过靠背能看到后面的绿瓷砖。':n===1?'雨太大了。再看看椅子座面下方的黑影。':n===3?'雨衣还扣着。领口那粒扣子是你缝的。':D.mild?'已遮盖人脸。有人紧贴玻璃，嘴张得比脸还长。':'玻璃上有两只手。手纹都印在这一边。')
}
function folderView(id){
 const el=inside(id);if(!el)return;
 const entry=(a,icon,s)=>b(a,ico(icon,32)+'<span>'+s+'</span>','fileentry');
 let body='';
 if(id==='pc')body=['saved','album','note','trash','folder','settings','paint','games'].map(k=>entry('app:'+k,apps[k][1],apps[k][0])).join('')+(D.trash.length?'':entry('scrap','file','航运志摘抄.txt'));
 if(id==='trash')body=D.trash.length?entry('scrap','file','航运志摘抄.txt')+b('undelete','还原到我的电脑','btn'):'回收站是空的。';
 if(id==='saved')body=R.saved.map(p=>entry('clip:'+p,'web',esc(info(p)[0]))).join('')||'还没有存件。在浏览器中打开帖子，点「存网页」。';
 if(id==='album')body=entry('go:album','photo','夏夜的江.png')+R.pics.map(n=>'<div>'+thumb(n)+(R.shots.includes(n)?'<div class="muted">已另存</div>':'')+'</div>').join('');
 if(id==='folder')body=D.favorites.map(p=>entry('go:'+p,'star',esc(info(p)[0]))).join('')||'暂无收藏。';
 el.innerHTML='<div class="stack"><div class="row photobar">'+b('app:pc',ico('pc',22)+' 我的电脑','link')+'　›　'+apps[id][0]+'</div><div class="scroll filegrid">'+body+'</div><div class="webstatus">夏眠　/　家用电脑　　仅显示本机虚构文件</div></div>'
}
function updateFolders(){for(const id of ['pc','trash','album','saved','folder'])folderView(id)}
function optionsPage(id){
 let html='';
 if(id==='archive')html='<h2>本帖已编辑</h2><p>'+(persist?'自动存档':'本页临时进度')+'　'+R.time+'　'+(R.ending||'雨夜 · 南汀')+'</p><h4>回到决定之前</h4>'+([1,2,3].filter(n=>D.checkpoints[n]).map(n=>b('reset:'+n,['','小鱼的消息','白沙的照片','站务的申诉'][n],'btn')).join(' ')||'首次发出指示后可用。')+'<h4>今晨通报　'+D.collection.length+' / 6</h4><p>'+(D.collection.join('　')||'暂无')+'</p>'+Press.archive()+b('reset:0','从当晚重新开始','btn')+'　'+b('pause','暂停 / 退出','link');
 if(id==='help')html='<h2>夏眠的电脑</h2><p>单击图标打开。拖标题栏移动，双击最大化。右下角可以调整大小。任务栏切换窗口，右下角时钟旁有消息和邮件。</p><div class="quote">'+hint()+'</div>'+Press.help()+'<p>'+b('recent','泡泡消息','btn')+'　'+link('topic','求助帖')+'　'+b('app:mail','收件箱','link')+'</p><p>茶馆的停航帖下还有人求助。你可以替他发帖，再亲自改回帖。'+Press.bulletin()+'</p><p>打字聊天可以问名字、声音、照片等。关键行动会再次确认。不会因你查资料花时间而改变结果。</p><p>Esc 暂停，开始菜单可以回溯。所有网站、聊天和文件都是虚构的。仅在本浏览器保存。</p>';
 if(id==='settings')html='<h2>声音和显示</h2><p><label><input type="checkbox" id="muteopt" '+(D.muted?'checked':'')+'> 静音</label>　<label><input type="checkbox" id="softopt" '+(D.mild?'checked':'')+'> 减弱惊吓，遮挡惊悚人脸</label></p><div class="row">音量　<input type="range" min="0" max="100" id="volume" value="'+D.vol+'">'+b('testSound','试听','btn')+'</div><p class="muted">包含失踪情节、惊悚人脸及敲击声。首次打开求助帖或相关对话时启用声音。</p><p><label><input type="checkbox" id="fastopt" '+(D.fast?'checked':'')+'> 加快消息投递，适合重玩</label></p><h4>桌面背景</h4>'+['夏夜的江','暗色江面','纯色'].map((s,i)=>b('wall:'+i,s,D.wall===i?'primary':'btn')).join(' ')+'<hr>'+b('arrange','恢复窗口布局','btn')+'　'+b('pause','暂停或退出','link');
 inside(id).innerHTML='<div class="options">'+html+'</div>'
}
function openApp(id){
 if(!apps[id])return;
 if(id==='tape')return Press.deck();
 if(id==='web'){if(win('web'))return focusWin(id);return go(current)}
 if(id==='chat')return talk(contact);
 if(id==='mail')return openMail();
 if(id==='photo')return openApp('album');
 const exists=!!win(id),el=panel(id);
 if(id==='contacts')return contacts();if(id==='echo')return echoFrame(2);
 if(['games','paint'].includes(id)){if(!exists)Pastime.mount(id,el,D.pastime,save,sfx);return}
 if(id==='note'){if(!exists)el.innerHTML='<div class="stack"><div class="photobar">随手记.txt　　<span class="muted">自动保存</span></div><textarea id="notes" maxlength="20000" spellcheck="false" aria-label="随手记">'+esc(D.notes)+'</textarea></div>';return}
 if(['archive','help','settings'].includes(id))return optionsPage(id);
 folderView(id)
}
function refreshAll(){
 updateBrowser();contacts();renderChat();bar();updateFolders();updateMail();
 for(const id of ['archive','help'])if(win(id))optionsPage(id)
}

// 同一句话从另一端送回。只复述玩家在本局发给小鱼的指示。
function incomingEcho(){
 if(R.seen.fright||R.ending)return;
 panel('echo');echoFrame(0);sfx('edit')
}
function echoFrame(phase){
 const el=inside('echo');if(!el)return;
 title('echo','泡泡 2011　·　异地消息记录');
 const copy=R.instruction||'我在等你。',drowned=R.yu==='lost';
 el.innerHTML='<div class="stack echo"><header class="row">'+face('me',40)+'<div class="grow"><b>夏眠　（自己）</b><br><small>来自另一台电脑　·　黄湾渡口</small></div>'+ico('net',21)+'</header><div class="scroll"><div class="line self"><small>夏眠　22:46　发往小鱼</small><div>'+esc(copy)+'</div></div><div class="line"><small>夏眠　22:56　发往本机</small><div>'+(phase===0?'正在同步消息……':drowned?'我照你的话坐下了。你为什么把膝盖抵在我脸上？':'你不让她坐，那这把椅子就是留给你的。')+'</div></div>'+(phase<2?'<div class="upload">'+shot(0)+'<span>正在接收　'+(phase?'98':'16')+'%</span></div>':'<div class="reveal">'+shot(2)+'</div>')+'</div><footer class="row">'+(phase===2?'把帖子转出去。我就不找你了。':'接收自 2 台设备')+'<span class="grow"></span>'+b('mail:audit','站务邮件','primary')+'</footer></div>';
 if(phase===2){const sc=el.querySelector('.scroll');sc.scrollTop=sc.scrollHeight}
}

"use strict";
const postHost=typeof window.chrome?.webview?.postMessage==='function'?window.chrome.webview:null;
const apps={
 clip:['网页存件阅读器','file',620,510],echo:['异地消息记录','chat',444,487],pc:['我的电脑','pc',590,406],web:['海风浏览器','web',850,620],contacts:['泡泡 2011','chat',250,536],mail:['电子邮件','mail',680,472],
 folder:['收藏夹','folder',550,410],note:['记事本','note',454,354],photo:['看图','photo',660,600],games:['海湾扫雷','games',442,496],
 paint:['彩点画板','photo',588,458],trash:['回收站','trash',470,325],settings:['控制面板','settings',452,417],chat:['泡泡消息','chat',536,536],
 album:['我的图片','photo',545,388],saved:['网页存件','folder',566,402],help:['使用帮助','help',452,426],archive:['本帖已编辑','history',468,410]
};
const win=id=>$('#w-'+id), inside=id=>$('#w-'+id+' .body');
let z=20,focused='',toastT=0,callback=null;
const sfx=key=>window.Foley?.play(key);
function audioSet(){window.Foley?.set(D.accepted&&!D.muted&&$('#sleep').hidden,D.mild,D.vol/100)}
const paused=()=>!$('#overlay').hidden||!$('#sleep').hidden||document.hidden;
const workH=()=>innerHeight-42;
function bounds(id){
 let [,,w,h]=apps[id],W=innerWidth,H=workH();
 let x=(W-w)/2,y=(H-h)/2;
 const right=Math.min(296,Math.max(224,Math.round(W*.204))),m=Math.max(13,Math.min(48,W*.024));
 if(id==='web'){
  w=Math.min(1120,W<920?W-12:W-106-right-m-19); h=Math.min(883,H-52);
  x=W<920?6:Math.max(99,W-m-right-19-w);y=Math.max(12,(H-h)*.4)
 }
 if(id==='contacts'){w=right;x=W-w-m;h=Math.min(572,H-72);y=Math.max(12,(H-h)*.28)}
 if(id==='echo'){x=W*.54-w/2;y=H*.48-h/2}
 if(id==='chat'){x=W-w-m-(W>960?right+10:0);y=H-h-28}
 if(id==='photo'){w=Math.min(W-10,H+26,798);h=Math.min(760,H-16);x=W*.38-w/2;y=(H-h)/2}
 return {x,y,w,h}
}
function locate(id,box){
 const node=win(id), W=innerWidth,H=workH();
 if(!node)return;
 let {x,y,w,h}=box||D.layout[id]||bounds(id);
 w=Math.round(Math.min(W,Math.max(id==='web'?594:Math.min(375,apps[id][2]),w)));
 h=Math.round(Math.min(H,Math.max(270,h)));
 x=Math.max(0,Math.min(W-w,Math.round(x)));y=Math.max(0,Math.min(H-h,Math.round(y)));
 if(node.classList.contains('max')){x=y=0;w=W;h=H}
 else if(box)D.layout[id]={x,y,w,h};
 Object.assign(node.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
}
function title(id,name,icon){
 const left=$('#w-'+id+' .title .ell');
 if(left){left.textContent=name;left.title=name;if(icon)left.previousElementSibling.outerHTML=icon}
}
function bar(){
 const unread=Object.values(R.unread).reduce((a,x)=>a+x,0),unmail=R.inbox.filter(x=>!R.read[x]).length;
 const items=$$('.win').map(el=>{
  const id=el.dataset.id, [name,ic]=apps[id];
  return b('task:'+id,ico(ic,24)+'<span>'+esc(id==='chat'?names[contact]:name)+'</span>','task '+(focused===id?'active ':'')+(id==='contacts'&&unread||id==='mail'&&unmail?'ping':''),name)
 }).join('');
 $('#bar').innerHTML='<button id="start" data-do="start">'+ico('start',36)+'开始</button><div id="running">'+items+'</div><div class="tray">'+b('app:help','帮助','hideN','卡住了？')+b('app:archive',ico('history',18),'','存档和回溯')+b('app:mail',ico('mail',19)+(unmail?unmail:''),'',unmail+' 封未读邮件')+b('recent',ico('chat',21)+(unread?unread:''),'','泡泡消息')+b('app:settings',ico('net',17),'hideN','控制面板')+b('mute',ico(D.muted||!D.accepted?'mute':'sound',20),'','切换静音')+'<button id="time" data-do="calendar">'+R.time+'<br>2011/7/'+(R.ending?'17':'16')+'</button>'+b('peek','','peek','显示桌面')+'</div>';
}
function focusWin(id){
 const t=win(id);if(!t)return;
 if(t.hidden)t.hidden=false;if(id==='chat'&&R.unread[contact]){R.unread[contact]=0;contacts();save()}
 if(id===focused)return;
 $$('.win.active').forEach(n=>n.classList.remove('active'));t.classList.add('active');t.style.zIndex=++z;focused=id;bar()
}
function topmost(){
 focused='';const top=$$('.win:not([hidden])').sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];if(top)focusWin(top.dataset.id);else bar()
}
function toggleMax(id){win(id).classList.toggle('max');locate(id)}
function hideWin(id,remove=false){
 if(id==='tape')Press.stop();
 const w=win(id);if(!w)return;
 if(remove){if(['paint','games'].includes(id))Pastime.destroy(id);w.remove()}else{w.hidden=true;w.classList.remove('active')}
 topmost()
}
function panel(id){
 if(win(id)){focusWin(id);return inside(id)}
 const [name,ic]=apps[id],el=document.createElement('section');
 el.id='w-'+id;el.dataset.id=id;el.className='win';el.setAttribute('aria-label',name);
 el.innerHTML='<header class="title">'+ico(ic,18)+'<span class="ell">'+name+'</span><div class="wctl">'+b('min:'+id,'−','','最小化')+b('max:'+id,'□','','最大化或还原')+b('close:'+id,'×','','关闭')+'</div></header><div class="body"></div><i class="resize"></i>';
 $('#windows').append(el);locate(id);
 el.addEventListener('pointerdown',e=>{
  focusWin(id);
  if(e.button!==0||e.target.closest('button')||el.classList.contains('max'))return;
  const resize=e.target.closest('.resize'),handle=e.target.closest('.title')||resize;if(!handle)return;
  e.preventDefault();
  const r=el.getBoundingClientRect();handle.setPointerCapture(e.pointerId);
  handle.onpointermove=ev=>{
    let dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY;
    locate(id,resize?{x:r.x,y:r.y,w:Math.min(innerWidth-r.x,r.width+dx),h:Math.min(workH()-r.y,r.height+dy)}:{x:r.x+dx,y:r.y+dy,w:r.width,h:r.height})
  };
  handle.onlostpointercapture=()=>{handle.onpointermove=null;save()}
 });
 el.querySelector('.title').ondblclick=e=>{if(!e.target.closest('button'))toggleMax(id)};
 focusWin(id);return inside(id)
}
function toast(head,msg,action,avatar='chat',duration=5800){
 const n=$('#toast');n.hidden=false;clearTimeout(toastT);
 n.innerHTML='<header class="title">'+ico(avatar==='mail'?'mail':'chat',17)+'<span class="ell">'+esc(head)+'</span>'+b('dismiss','✕','','收起')+'</header>'+b(action,(names[avatar]?face(avatar,41):ico(avatar,38))+'<span>'+esc(String(msg).slice(0,72))+'</span>','tcontent');
 toastT=setTimeout(()=>n.hidden=true,duration)
}
function dialog(name,body,buttons,fn){
 Press.stop();
 clearTimeout(timer);$('#fly').hidden=true;$('#toast').hidden=true;
 const el=$('#overlay');el.hidden=false;callback=fn;
 if(postHost&&!$('#sleep').hidden){el.style.zIndex='10012';$('#sleep').inert=true}
 el.innerHTML='<section class="dialog" role="dialog" aria-modal="true"><header class="title">'+ico('pc',18)+'<span class="ell">'+name+'</span><div class="wctl">'+b('cancel','×','','取消')+'</div></header><div class="body"><div class="copy">'+body+'</div><footer>'+buttons+'</footer></div></section>';
 $('#windows').inert=true;$('#bar').inert=true;$('#desk').inert=true;
 el.querySelector('footer button')?.focus()
}
function dismiss(ok=false){
 const fn=callback;callback=null;$('#overlay').hidden=true;$('#windows').inert=false;$('#bar').inert=false;$('#desk').inert=false;
 if(postHost&&!$('#sleep').hidden){
  $('#sleep').inert=false;$('#overlay').style.zIndex='';
  for(const id of ['windows','bar','desk'])$('#'+id).inert=true;
  $('#sleep [data-do="resume"]')?.focus()
 }
 if(ok&&fn)fn();schedule()
}
function notice(name,body){dialog(name,body,b('cancel','知道了','btn'))}
function confirmBox(name,body,fn,yes='确定'){dialog(name,body,b('cancel','取消','btn')+b('ok',yes,'primary'),fn)}
function gate(fn){
 if(D.accepted){fn();return}
 dialog('本帖已编辑　·　上网提示','<h3>2011 年 7 月 16 日，雨</h3><p>你是「夏眠」。小鱼还在外地等船。查查她发来的帖子，回消息时留神，有人会照着做。</p><p>有失踪情节、惊悚人脸和突然的敲击声。减弱惊吓会遮住人脸并减轻声音。</p><label><input id="quiet" type="checkbox" '+(D.muted?'checked':'')+'>静音</label><label><input id="mild" type="checkbox" '+(D.mild?'checked':'')+'>减弱惊吓</label><p class="muted" style="margin:12px 0 0">本地虚构网络，自动存档。Esc 暂停或退出。</p>',b('cancel','等一会儿','btn')+b('ok','继续上网','primary'),()=>{
   D.muted=$('#quiet').checked;D.mild=$('#mild').checked;D.accepted=true;Press.preferences();save();audioSet();bar();sfx('boot');fn()
 })
}
function logout(){
 Press.stop();
 clearTimeout(timer);save();$('#sleep').hidden=false;Foley.stop();
 if(postHost){
  for(const id of ['windows','bar','desk'])$('#'+id).inert=true;
  $('#sleep').innerHTML='<div>'+ico('start',65)+'<h2>已注销</h2><p>'+(persist?'已保存在本机。':'本次未能写档，请保留窗口。')+'　F11 切换全屏　·　F10 窗口选项</p>'+b('resume','重新登录')+'　'+b('post-quit','关闭游戏')+'</div>';
  $('#sleep [data-do="resume"]').focus();
  return
 }
 $('#sleep').innerHTML='<div>'+ico('start',65)+'<h2>已注销</h2><p>'+(persist?'已在这台浏览器中存好进度，可以关闭本页。':'浏览器不能写档，请保留此页。')+'</p>'+b('resume','重新登录　→')+'</div>'
}
function closePost(){
 if(!postHost)return;
 confirmBox('关闭《本帖已编辑》','保存当前进度并关闭游戏窗口吗？正在投递的消息将在下次打开后继续。',()=>{
  save();
  if(!persist)return notice('没有关闭游戏','存档未能写入，请保留窗口，检查本机可用空间和存档目录。');
  postHost.postMessage('quit')
 },'保存并关闭')
}
function pause(){
 if(postHost){
  save();
  dialog('本帖已编辑　·　暂停','<h3>'+R.time+'　'+(R.ending?'星期日':'星期六')+'</h3><p>'+(persist?'已保存在本机。':'未能写入存档，请保留窗口。')+'消息暂停投递。</p><p>F11 切换全屏　·　F10 窗口选项</p>'+b('modal:settings','声音与惊吓设置','link')+'　'+b('modal:archive','回到之前的决定','link'),b('cancel','继续上网','primary')+b('logout','注销','btn')+b('post-quit','关闭游戏','btn'));
  return
 }
 dialog('本帖已编辑　·　暂停','<h3>'+R.time+'　'+(R.ending?'星期日':'星期六')+'</h3><p>'+(persist?'已自动保存。':'浏览器不可写，只能在本页继续。')+'消息暂停投递。</p>'+b('modal:settings','声音与惊吓设置','link')+'　'+b('modal:archive','回到之前的决定','link'),b('logout','注销并退出','btn')+b('cancel','继续上网','primary'))
}
function launchMenu(calendar){
 const el=$('#fly');if(!el.hidden){el.hidden=true;return}
 el.classList.toggle('right',calendar);el.hidden=false;
 const items=ids=>ids.split(' ').map(id=>b('app:'+id,ico(apps[id][1],24)+apps[id][0])).join('');
 el.innerHTML=calendar?'<section class="cal">2011 年 7 月　'+R.time+'<div class="days">'+Array.from('日一二三四五六').map(x=>'<span>'+x+'</span>').join('')+'<span></span>'.repeat(5)+Array.from({length:31},(_,i)=>i+1===(R.ending?17:16)?'<b>'+(i+1)+'</b>':'<span>'+(i+1)+'</span>').join('')+'</div><hr>周日　洗照片、还雨衣<br>周一　晚班调休</section>':
 '<div class="startgrid"><div>'+items('web contacts mail note paint games'+(R.issue?' tape':''))+'<hr>'+items('pc saved album')+'</div><div><div style="padding:8px">'+face('me',38)+'　夏眠</div>'+items('folder trash settings help archive')+'<hr>'+b('pause','暂停 / 退出　›')+'</div></div>'
}
function wallpaper(){$('#desk').className=['','dim','solid'][D.wall]}
function desktop(){
 wallpaper();$('#shortcuts').innerHTML=['pc','web','contacts','mail','note','games','paint','trash'].map(id=>b('app:'+id,ico(apps[id][1],43)+apps[id][0],'shortcut')).join('');
}
window.addEventListener('resize',()=>$$('.win').forEach(el=>locate(el.dataset.id)));
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);save()}else schedule()});
window.addEventListener('pagehide',save);

"use strict";
function runAction(action,button){
 const [cmd,...parts]=action.split(':'),arg=parts.join(':'),n=Number(arg);
 switch(cmd){
 case 'press':return Press.handle(...parts);
 case 'app':return openApp(arg);
 case 'go':if(arg==='home')webMode='all';return go(arg);
 case 'clip':{
  const saved=R.clips?.[arg];if(!saved)return go(arg);
  const el=panel('clip');title('clip',info(arg)[0]+'  - 网页存件阅读器');
  el.innerHTML='<div class="stack"><div class="cachebar">只读存件　·　'+saved.time+'　'+link(saved.source,'查看在线页')+'　'+(arg.startsWith('rev')?link('compare','版本对照'):'')+'</div><div class="scroll doc" style="margin:0;width:100%;white-space:pre-wrap">'+esc(saved.text)+'<hr>'+saved.photos.map(thumb).join(' ')+'</div></div>';return
 }
 case 'ok':return dismiss(true);
 case 'cancel':return dismiss();
 case 'dismiss':return $('#toast').hidden=true;
 case 'modal':dismiss();return openApp(arg);
 case 'pause':return pause();
 case 'logout':dismiss();return logout();
 case 'post-quit':return closePost();
 case 'resume':
  if(postHost)for(const id of ['windows','bar','desk'])$('#'+id).inert=false;
  $('#sleep').hidden=true;audioSet();return schedule();
 case 'min':return hideWin(arg);
 case 'max':return toggleMax(arg);
 case 'close':return hideWin(arg,true);
 case 'task':
  if(arg===focused)return hideWin(arg);
  if(arg==='chat')return talk(contact);
  return focusWin(arg);
 case 'peek':{
  Press.stop();
  const windows=$$('.win:not([hidden])');
  if(windows.length){windows.forEach(el=>{el.hidden=true;el.dataset.peek=1;el.classList.remove('active')});topmost()}
  else{$$('.win[data-peek]').forEach(el=>{el.hidden=false;delete el.dataset.peek});topmost()}
  return
 }
 case 'start':case 'calendar':return launchMenu(cmd==='calendar');
 case 'mute':
   if(!D.accepted)return gate(()=>{});
   D.muted=!D.muted;save();bar();audioSet();if(win('settings'))optionsPage('settings');return;
 case 'testSound':return gate(()=>{audioSet();sfx('msg')});
 case 'wall':D.wall=n;wallpaper();save();if(win('settings'))optionsPage('settings');return;
 case 'arrange':D.layout={};$$('.win').forEach(el=>{el.classList.remove('max');locate(el.dataset.id)});return save();
 case 'reset':return resetTo(n);
 case 'talk':return talk(arg);
 case 'ask':return ask(arg);
 case 'recent':return recent();
 case 'mail':return openMail(arg);
 case 'sendchat':return ask($('#typing').value);
 case 'decide':return decide(arg);
 case 'public':go('topic');bottomPost();return;
 case 'reply':return submitPost();
 case 'bottom':return bottomPost();
 case 'quote':{
  const target=$('#reply');if(!target)return notice('锁定主题','站方已关闭此帖回复。');
  const floor=button.closest('.floor');
  target.value='引用 '+floor.querySelector('aside b').textContent+'（'+(n+1)+'楼）「'+floor.querySelector('.prose').textContent.slice(0,68)+'」\n';
  R.drafts[current]=target.value;save();return bottomPost()
 }
 case 'tab':webMode=arg;return go('home');
 case 'query':case 'quick':return go(searchPage($('#'+cmd).value));
 case 'back':if(at>0)return go(trail[--at],false);return;
 case 'next':if(at<trail.length-1)return go(trail[++at],false);return;
 case 'reload':return go(current,false);
 case 'savepage':return savePage();
 case 'copy':return savePage('rev'+n);
 case 'fav':
  if(D.favorites.includes(current))D.favorites=D.favorites.filter(x=>x!==current);else D.favorites.push(current);
  save();updateFolders();return renderWeb(true);
 case 'restore':return restorePost();
 case 'lock':case 'forward':return decide(cmd);
 case 'photo':return photo(n);
 case 'zoom':zoom=Math.min(3,Math.max(.5,zoom+n*.5));return drawPhoto();
 case 'light':bright=!bright;return drawPhoto();
 case 'photoSave':
  if(!R.shots.includes(picture))R.shots.push(picture);
  save();drawPhoto();updateFolders();return toast('海风看图','图片已另存到「我的图片」。','app:album','photo');
 case 'undelete':D.trash=[];updateFolders();return save();
 case 'scrap':return notice('航运志摘抄.txt','<p>……当年，两处码头为给家属认领衣服，商量好在椅子腿上拴白布。黄湾领了一把椅子，白沙没领。</p><p>库房的签领单上总共只有一把。</p><p class="muted">抄到这儿，下一页被撕了。去小舟搜「航运志」试试。</p>');
 }
}
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#fly,[data-do="start"],[data-do="calendar"]'))$('#fly').hidden=true;
 if(e.target.closest('#windows')&&!e.target.closest('.win'))$('#toast').hidden=true
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-do]');
 if(!btn){if(e.target.closest('#frame'))inspect(e);return}
 if(btn.disabled)return;
 if(!['start','calendar'].includes(btn.dataset.do))$('#fly').hidden=true;
 if(btn.closest('#toast')||!btn.closest('#bar'))$('#toast').hidden=true;
 runAction(btn.dataset.do,btn)
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='typing')R.drafts[contact]=t.value;
 else if(t.id==='rescue')R.drafts.stray.text=t.value;
 else if(t.id==='resign')R.drafts.stray.sign=t.checked;
 else if(t.id==='fastopt')D.fast=t.checked;
 else if(t.id==='reply')R.drafts[current]=t.value;
 else if(t.id==='notes')D.notes=t.value;
 else if(t.id==='copySelect')R.drafts.copy=t.value;
 else if(t.id==='answer')R.drafts.answer=t.value;
 else if(['muteopt','softopt','volume'].includes(t.id)){
  D.muted=$('#muteopt').checked;D.mild=$('#softopt').checked;D.vol=Number($('#volume').value);
  audioSet();bar();if(win('photo'))drawPhoto();if(win('echo'))echoFrame(2);Press.preferences()
 }else return;
 save()
});
document.addEventListener('focusin',e=>{if(e.target.id==='address')e.target.select()});
document.addEventListener('keydown',e=>{
 if(e.isComposing||(!$('#sleep').hidden&&(!postHost||$('#overlay').hidden)))return;
 if(e.key==='Escape'){
  e.preventDefault();if(!$('#overlay').hidden)dismiss();else if(!$('#fly').hidden)$('#fly').hidden=true;else pause();return
 }
 if(!$('#overlay').hidden)return;
 if(e.key==='F1'){e.preventDefault();return openApp('help')}
 if(e.key==='Enter'&&!e.shiftKey){
  const t=e.target;
  if(['typing','quick','query','address','answer'].includes(t.id)){
   e.preventDefault();if(t.id==='typing')return ask(t.value);
   if(t.id==='address')return navigate(t.value);
   if(t.id==='answer')return restorePost();
   return go(searchPage(t.value))
  }
 }
 if(focused==='web'&&e.ctrlKey&&e.key.toLowerCase()==='s'){e.preventDefault();savePage()}
});
function restartDesktop(){
 Press.stop();
 clearTimeout(timer);clearTimeout(toastT);$('#toast').hidden=true;
 for(const app of ['games','paint'])Pastime.destroy(app);
 $('#windows').replaceChildren();z=20;focused='';current='home';trail=[];at=-1;webMode='all';contact='yu';mailView='';picture=0;
 desktop();go(D.lastPage||'home');openApp('contacts');
if(R.issue)Press.resume();
else if(R.ending)openMail('morning');
else if(R.stage===0){focusWin('web')}
else if(R.stage===1)talk('yu');
else if(R.stage===2)talk('boat');
else if(R.stage===3)openMail('audit');
if(!persist)toast('无法存档','当前浏览器不支持写入本地进度。','app:archive','pc',10000);
bar();audioSet();schedule()
}
restartDesktop()


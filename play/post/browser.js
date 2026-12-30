"use strict";
// 所有地址仅在这份目录中查找，未知内容进入本地检索。
const sites={
 home:['南汀茶馆 · 同城生活','bbs.nanting/'],
 topic:[postTitle,'bbs.nanting/t/0716'],
 rules:['版务公告｜怎么找回被改过的帖子','bbs.nanting/t/0012'],
 rain:['暴雨红色预警，黄湾、白沙停航了','bbs.nanting/t/0715'],
 market:['出一台二手数码相机，带读卡器','bbs.nanting/t/0714'],
 old:['有没有人记得九八年七月那艘船？','bbs.nanting/t/0561'],
 cat:['捡到一只橘色大脸，请失主速来','bbs.nanting/t/0710'],
 food:['桥头的馄饨摊怎么又不开门了','bbs.nanting/t/0709'],
 tune:['求一张江边的夜景做桌面，最好大图','bbs.nanting/t/0707'],
 ledger:['南汀档案室 · 遗失的第 107 页','archive.nanting/bs-107'],port:['南汀航运 · 防汛通告','ferry.nanting/notice'],
 paper:['江汀晚报 · 旧报合订本','news.jiangting/1998/0716'],
 weather:['南汀气象台 · 未来三天','sky.nanting/'],
 album:['夏夜的江 · 阿琳的相册','lin.album/027'],
 search:['小舟搜索','www.xiaozhou/'],history:['访问历史','sea:history'],favorites:['我的收藏','sea:fav'],compare:['版本对照','sea:compare'],
 appeal:['站务申诉 · 异常编辑','bbs.nanting/appeal'],news:['今晨的江面','news.jiangting/today']
};
const topics={
 rules:['admin','站务','07-01','茶馆提供历史快照。帖子标题下有「版本对照」，可以查看最早收录的内容。点工具栏「存网页」，本地的副本不会随帖子变动。','异常编辑可以从原帖点「申诉」。交一份没有改过的存件，并提供两地照片中共同的实物特征。新用户也可以替离站的楼主申诉。'],
 rain:['boat','交通','22:25','从县城骑车到白沙，结果最后一班船开不成了。我和弟弟准备在棚子底下凑合一宿。有没有知道什么时候能通航的？','黄湾也停了。点名登记完滞留的就撤了，喇叭的电池是我看着他们拿走的。'],
 market:['lin','二手','21:52','换单反啦，出小银砖一台。三倍光变，送 1G 的卡，左上角掉漆。只当面试，城南汽车站交货，二百不刀。','上次拍猫用的是这个？把我家小橘拍得跟个冬瓜一样大。'],
 old:['me','旧闻','07-12','在整理老街志，图书馆里同一天的几份晚报都缺一角。谁听过「点名船」这个叫法？','我爹在码头烧锅炉，他说红椅子是给水里捞上来的衣服坐的。捞不到人，也得摆成个人样，好让家里人来认。'],
 cat:['guest','寻物','20:26','城南修理铺卷帘门后面蹲了一只，叫馒头它会回头。脖子上挂着个鱼形的铝牌。','找着主人了。它叫扳手，隔壁店的常驻员工。大家散了吧。'],
 food:['no','吃喝','19:28','六点半过去扑了个空，馄饨摊连招牌都搬走啦？我就想吃口猪油拌的。','搬菜场北门了，跟卖磁带的挨着。汤里加了点紫菜，还是两块五。'],
 tune:['guest','摄影','昨日','求没水印的，老显示器，分辨率 1280 × 800。不要满屏都是高楼的那种。','阿琳那个雾蒙蒙的好看，照片底下可以直接设成桌面。']
};
const keyword={
 ledger:'BS-107 BS107 107 航运志 旧志 资料室 回收站 档案室 缺页 值班表 守灯人 点名船 邱师傅 工牌',
 topic:'守灯人 红椅子 规则 怪谈 回帖 原文 编辑 失踪 认人 小鱼 黄湾 白沙 点名 喇叭 广播 纸船',
 paper:'98 九八 年 失踪 红塑料椅 水鬼 衣冠 认领 姓名 名字 叫魂 代签 报纸 编辑 老船 白布条 失物 旧闻 黄湾 白沙',
 port:'黄湾 白沙 汛期 码头 间距 地图 航运 时刻表 纸船 工牌 胡志茂 渡船 停运 名单',
 compare:'缓存 快照 原帖 编辑 对照 历史 恢复 规则 第三条 黄湾',rules:'删帖 客服 举报 求助 申诉',old:'邱师傅 点名船 渡口 寻人 传说',album:'阿琳 风景 桌布 照片',cat:'小猫 吃鱼 橘猫 馒头 扳手',weather:'天气 气象 暴雨 预报 汛期',market:'单反 数码 阿琳 照相机',rain:'停航 通知 夜班 渡轮',food:'小吃 夜宵 菜场',tune:'壁纸 图片 下载 桌面',appeal:'投诉 证据 覆盖 恢复 举报 举报帖子'
};
let current='home',trail=[],at=-1,webMode='all';
const searchable=()=>['topic','rain','port','paper','old','ledger','compare','rules','weather','album','market','food','cat','tune','appeal','shop',...(R.ending?['news','press']:[]),...(R.issue?['relay','proof']:[])];
const searchPage=q=>'q/'+q.trim().slice(0,72);
const revision=p=>p.startsWith('rev')?Number(p.slice(3)):null;
function info(p){
 if(p.startsWith('q/'))return [p.slice(2)+' - 小舟搜索','www.xiaozhou/?q='+p.slice(2)];
 if(revision(p)!==null&&editions[revision(p)])return ['快照 '+(p==='rev0'?'22:38':editions[revision(p)][0])+' · '+postTitle,'cache.xiaozhou/0716/'+p.slice(3)];
 return sites[p]||sites.home
}
function go(p,track=true){
 if(['press','relay','proof','return'].includes(p)&&!R.ending)p='home';
 if(!D.accepted&&['topic','compare','appeal','rev0','ledger'].includes(p))return gate(()=>go(p,track));
 if(p==='news'&&!R.ending)p='home';
 if(revision(p)!==null&&revision(p)>maxRev())p='compare';
 if(track&&current!==p||at<0){trail.length=at+1;trail.push(p);at=trail.length-1}
 current=D.lastPage=p;
 if(p!=='history')D.history=[p,...D.history.filter(x=>x!==p)].slice(0,65);
 panel('web');
 if(p==='topic'){unlockPic(0);seen('topic');updateFolders()}
 if(p==='compare')seen('compare');if(p==='ledger')seen('ledger');
 if(p==='shop')R.seen.shop=true;if(p==='cat')R.seen.cat=true;
 renderWeb();save()
}
function navigate(raw){
 const q=raw.trim().replace(/^https?:\/\//i,'');if(!q)return go('search');
 const id=Object.keys(sites).find(x=>sites[x][1].replace(/\/$/,'')===q.replace(/\/$/,'').toLowerCase()||sites[x][0]===q);
 if(id)return go(id);
 if(/^cache\.xiaozhou\/0716\/[0-3]$/.test(q))return go('rev'+q.at(-1));
 go(searchPage(q.replace(/^www\.xiaozhou\/\?q=/,'')))
}
function navBtn(id,ic,t){return b(id,ico(ic,17)+t,'tool',t)}
function renderWeb(keep=false){
 const el=inside('web');if(!el)return;
 const pos=keep?$('#page')?.scrollTop||0:0;
 const [name,url]=info(current);title('web',name+' - 海风浏览器');
 el.innerHTML='<div class="stack browser"><div class="row navigation">'+b('back',ico('back',26),'navdir','后退')+b('next',ico('next',23),'navdir','前进')+'<div class="row address">'+ico('web',17)+'<input aria-label="地址栏" id="address" spellcheck="false" value="http://'+esc(url)+'">'+b('reload',ico('refresh',17),'','刷新')+'</div><div class="row address quick">'+ico('search',17)+'<input id="quick" aria-label="网页搜索" placeholder="小舟搜索">'+b('quick','↵','','搜索')+'</div></div><div class="row toolbar">'+navBtn('go:home','home','茶馆首页')+navBtn('go:favorites','star','收藏')+navBtn('go:history','history','历史')+navBtn('savepage','save','存网页')+navBtn('app:saved','folder','存件')+navBtn('go:compare','file','版本对照')+'<span class="grow"></span>'+b('fav',D.favorites.includes(current)?'★ 已收藏':'☆ 加收藏','tool')+'</div><div id="page" class="scroll">'+pageHtml(current)+'</div><div class="webstatus row">'+ico('net',14)+' 完成　<span class="grow ell">'+(busy()?'正在接收新消息…':R.ending?'7 月 17 日　早间版':R.stage?'已缓存网页　·　最后同步 '+R.time:'南汀市　·　暴雨　23°C')+'</span> 本地网络　 100%</div></div>';
 el.querySelector('[data-do=back]').disabled=at<=0;el.querySelector('[data-do=next]').disabled=at+1===trail.length;
 $('#page').scrollTop=pos;
}
function updateBrowser(){
 if(!inside('web'))return;
 if(['rescue','resign','reply','query','answer','address','quick','copySelect'].includes(document.activeElement?.id))return;
 renderWeb(true)
}
const maxRev=()=>R.ending?3:R.ver;
function savePage(p=current){
 if(['press','relay','proof'].includes(p))return notice('保存网页','报社工作页含有未刊材料。定稿后请保存当天的增刊。');
 const entry=p==='topic'?'rev'+R.ver:p;
 if(['compare','history','favorites','appeal'].includes(entry))return notice('保存网页','这是动态工具页。请先打开一份快照或需要保存的文章。');
 const list=R.saved,has=list.includes(entry);if(!has){
  list.push(entry);
  if(p===current&&(p==='home'||p==='topic'||topics[p]||['shop','news','return'].includes(p)||p.startsWith('q/'))){
   R.clips??={};
   const photos=[...$('#page').querySelectorAll('.thumb')].map(img=>Number(img.dataset.do.split(':')[1]));
   const text=$('#page').innerText.split('快速回复')[0].slice(0,16000);
   R.clips[entry]={text,photos,time:R.time,source:p}
  }
 }
 save();sfx('click');updateFolders();renderWeb(true);
 toast(has?'已有相同的存件':'已存入「我的电脑 / 网页存件」',info(entry)[0],'app:saved','folder')
}
function header(){
 return '<div class="bbs-top row"><span>欢迎回来，<b>夏眠</b>　'+b('app:mail','站内信','link')+'</span><span class="grow"></span>'+link('weather','南汀 · 暴雨 23℃')+'　'+link('search','小舟搜索')+'　'+link('rules','社区帮助')+'</div><div class="banner"><div class="brand">'+b('go:home','南汀茶馆')+'<small>N A N T I N G　·　B B S</small></div><span>一江两岸，街坊邻里</span></div><div class="tabs row">'+[['all','论坛首页'],['local','本地生活'],['old','老城往事'],['pic','摄影交流'],['market','跳蚤市场']].map(([k,v])=>b('tab:'+k,v,webMode===k&&current==='home'?'selected':'')).join('')+'<span class="grow"></span>'+b('go:port','渡口公告　»')+'</div>'
}
function home(){
 const lists={all:['rules','topic','rain','market','cat','old','food','tune'],local:['topic','rain','cat','food'],old:['old','topic'],pic:['tune','market','cat'],market:['market','food']};
 return header()+'<div class="forum"><div class="crumb row">'+ico('home',16)+' 南汀茶馆　›　'+(webMode==='all'?'最新帖子':'分区主题')+'<span class="grow"></span>今日 <b>136</b>　在线 <b>'+(R.action==='forward'?1204:217)+'</b> 人</div><div class="bulletin row">'+ico('sound',18)+'<b>公告</b>'+(R.ending?(R.issue?link('press','第 107 页 · 码头来电，返回编辑部'):link('news','今晨两渡口核对结果公布 · 增刊待核')):link('port','受强降雨影响，今晚起沿江渡口暂停通航'))+Press.bulletin()+'</div><table class="threadlist"><thead><tr><th>版内主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr></thead><tbody>'+lists[webMode].map((p,i)=>{
 const main=p==='topic',[id,cat,t]=main?['stone','求助',R.ver?editions[R.ver][0]:'22:40']:topics[p];
 const extra=R.replies.filter(r=>r[0]===p);
 return '<tr class="'+(main?'hot':'')+'"><td>'+ico(p==='rules'?'pin':main?'mail':'post',19)+' <span>['+cat+']</span> '+link(p,sites[p][0])+(main?' <em>'+(R.seen.topic?'更新':'新')+'</em>':'')+'</td><td>'+names[id]+'</td><td>'+(extra.length+(p==='rain'?Press.rain().length:0)+(['old','market','cat'].includes(p)?1:0)+(main&&R.ending?Press.posts().length:0)+(main?2+Number(maxRev()>=2)+Number(maxRev()>=3):1))+' / '+(main?341+R.stage*92:551-i*31)+'</td><td>'+(extra.at(-1)?.[2]||t)+'</td></tr>'
 }).join('')+'</tbody></table><div class="row footlinks">'+link('paper','江汀晚报 · 往期')+'　'+link('album','网友相册')+'　'+link('weather','天气预报')+'<span class="grow"></span>南汀茶馆 © 2004–2011</div></div>'
}
function laws(v){return editions[v].slice(1).map((x,i)=>'<div class="law">'+['一','二','三'][i]+'、'+x+'</div>').join('')}
function floor(id,t,text,n){
 return '<article class="floor"><aside>'+face(id,46)+'<b>'+names[id]+'</b><small>'+(id==='stone'?'渡口版主':id==='admin'?'管理员':'茶馆会员')+'</small></aside><section><div class="row stamp"><span class="grow">发表于 '+t+'</span>'+(['楼主','沙发','板凳'][n]||n+1+' 楼')+'</div><div class="prose">'+text+'</div><div class="actions">'+(R.chat[id]?b('talk:'+id,'泡泡私聊','link')+'　':'')+b('quote:'+n,'引用','link')+'</div></section></article>'
}
function thread(p){
 const main=p==='topic',v=R.ver;
 let rows=main?[
 ['stone','22:36',(maxRev()?'<div class="edited">本帖最后由 '+[R.ending?'南汀站务':'守灯人','守灯人','守灯人','夏眠'][v]+' 于 '+(R.ending&&!v?'23:01':editions[v][0])+' 编辑</div>':'')+'我在黄湾守了二十年夜灯。白沙的也听着。停航以后，喇叭不该有声音。<div class="laws">'+laws(v)+'</div>看到了帮我转给还在等船的人。'],
 ['yu','22:37','我在黄湾。刚才这屋里没这把椅子的。<br>'+thumb(0)],
 ['lin','22:40','邱师傅不是九点就下线了吗？我这边还留着一份。'+link('rev0','[小舟快照 22:38]')]
 ]:[[topics[p][0],topics[p][2],topics[p][3]],[({rules:'stone',rain:'stone',market:'me',food:'guest',old:'boat',cat:'guest',tune:'lin'})[p],p==='rain'?'22:31':'随后',topics[p][4]+({old:link('paper','　[晚报剪报]'),tune:link('album','　[阿琳的相册]'),rain:link('port','　[通告]'),rules:link('compare','　[版本对照]')}[p]||'')]];
 if(main&&maxRev()>=2)rows.push(['boat','22:50','白沙也有一把，连腿上系的东西都一样。求帮看。<br>'+thumb(1)]);
 R.replies.filter(x=>x[0]===p).forEach(x=>rows.push([x[3],x[4]?'次日 '+x[2]:x[2],esc(x[1])]));
 if(main&&maxRev()>=3)rows.push(['black','22:55','<span class="creepy">我也在读这个帖子。　夏眠，你还在吗？</span>']);
 if(p==='rain')rows.push(...Press.rain());
 if(p==='cat'||p==='market')rows.push(['lin','昨晚','在修理铺拍了个怪东西。没人来认领，年年都有人来拧一回螺丝。'+link('shop','[相册 · 第 2 张]')+Press.catLink()]);
 if(p==='old')rows.push(['stone','07-14','来认衣裳的家属都走了，凳子底下还捡着一件东西。给东头修理铺代存了。'+link('shop','[修理铺]')]);
 if(R.ending&&main)rows.push(...Press.posts());
 if(main||p==='rain')rows.sort((a,b)=>a[1].localeCompare(b[1]));
 const closed=main&&R.ending&&R.action!=='forward';
 return '<div class="pathbar row">'+link('home','南汀茶馆')+' › '+(main?'本地求助':topics[p][1])+'<span class="grow"></span>'+b('bottom','直达末楼 ↓','link')+'</div><div class="posthead"><h2>'+esc(sites[p][0])+'</h2><div class="row">'+(main?b('go:compare','版本对照（'+(maxRev()+1)+'）','link')+'　'+b('go:appeal','申诉','link')+'　':'')+b('savepage','保存此页','link')+'<span class="grow"></span>'+(closed?'已锁定':b('bottom','发表回复','primary'))+'</div></div>'+rows.map((r,i)=>floor(...r,i)).join('')+(p==='rain'?Press.editBox():'')+(closed?'<div class="bulletin">本帖已由站务锁定。</div>':'<div class="replybox"><b>快速回复</b>　<span class="muted">公开发表　·　登录名 夏眠</span><textarea id="reply" maxlength="360" placeholder="回复本帖…">'+esc(R.drafts[p]||'')+'</textarea>'+b('reply','发表回复','primary')+'</div>')
}

function submitPost(){
 const input=$('#reply'),msg=input.value.trim();if(!msg)return input.focus();
 if(current==='topic'&&msg.replace(/\s/g,'').includes('胡志茂')){
  if(busy()||R.stage<2)return notice('发帖暂缓','这条回复提到了真实姓名。白沙的寻人请求还没收全，草稿已保留。');
  if(R.stage===2)return decide('name',msg)
 }
 const p=current,reply=p==='topic'?(R.stage<2?'黄湾的消息直接发给小鱼吧，她手机上图都刷不出来。':R.stage===2?'代签窗口尚未核对到姓名。请查看工牌，或私聊纸船。':'申诉走站务，别在这里贴副本。'):p==='old'?'报纸落款是七月十六。你再翻一翻。':p==='market'?'站内联系吧，帮你留到明天下午。':'收到，多谢帮顶。';
 R.replies.push([p,msg,R.time,'me',!!R.ending],[p,reply,R.time,p==='topic'&&R.stage>=2?'admin':'guest',!!R.ending]);
 R.drafts[p]='';renderWeb();bottomPost();sfx('msg');save()
}
function bottomPost(){const el=$('#page');el.scrollTop=el.scrollHeight;$('#reply')?.focus()}
function snapshot(v){
 return '<div class="cachebar">小舟搜索　/　网页快照　　2011-07-16 '+(v===0?'22:38':editions[v][0])+'　'+link('topic','查看当前页')+'</div><div class="doc"><h2>'+postTitle+'</h2><p>发帖人　守灯人　/　发布时间 22:36</p><p>我在黄湾守了二十年夜灯。白沙的也听着。停航以后，喇叭不该有声音。</p>'+laws(v)+'<p>看到了帮我转给还在等船的人。</p><hr>'+b('savepage',ico('save',17)+(R.saved.includes('rev'+v)?'已存到电脑':'存这份快照'),'primary')+'　'+link('compare','查看不同版本')+'　'+link('appeal','站务申诉')+'</div>'
}
function compare(){
 const v=maxRev();
 return '<section class="doc"><h2>'+ico('history',25)+' 版本对照</h2>'+link('topic','« '+postTitle)+'<p class="muted">小舟搜索的原始收录与最后一次编辑并排显示。深红字表示改动。</p><div class="diff"><b>22:38　搜索快照</b><b>'+editions[v][0]+'　'+(v?'末次编辑':'原帖')+'</b>'+editions[0].slice(1).map((s,i)=>'<span>'+s+'</span><span class="'+(s===editions[v][i+1]?'':'red')+'">'+editions[v][i+1]+'</span>').join('')+'</div><h4>可查看的快照</h4>'+editions.slice(0,v+1).map(([t],i)=>'<div class="saverow row">'+link('rev'+i,(i?t:'22:38')+(i?'　编辑人　'+(i===3?'夏眠':'守灯人'):'　首次抓取　守灯人'))+'<span class="grow"></span>'+b('copy:'+i,ico('save',15)+(R.saved.includes('rev'+i)?'已保存':'存网页'),'btn')+'</div>').join('')+'<p>'+link('appeal','向站务申诉')+'　'+b('app:saved','我的网页存件','link')+'</p></section>'
}
function appeal(){
 if(R.ending)return '<div class="doc"><h2>处理已结束</h2>'+link('news','查看今晨通报')+'</div>';
 if(R.stage<3)return '<div class="doc"><h2>南汀茶馆 · 申诉中心</h2><p>还没有发给你的编辑核验请求。如果帖子被人用你的账号改过，站方会寄信给你。</p>'+link('topic','返回求助帖')+'　'+link('compare','保留一份快照')+'</div>';
 const options=R.saved.filter(p=>revision(p)!==null).map(p=>'<option value="'+p+'" '+(R.drafts.copy===p?'selected':'')+'>'+info(p)[0]+'</option>').join('');
 return '<section class="doc appeal"><h2>南汀茶馆　/　异常编辑处理</h2><div class="quote">使用者「夏眠」　编辑时间 22:55　来源　黄湾 / 白沙<br>两次登录相距 76 公里，间隔 0 秒。</div><h3>申请还原原文并锁帖</h3><p>一、选择保存在这台电脑上的未改动快照。 '+link('compare','查找并保存快照')+'</p><select id="copySelect" aria-label="站务存件">'+(options||'<option value="">未找到存件</option>')+'</select><p>二、核实附件。两张图里，红椅子左前腿都系着什么？</p><div class="row">'+thumb(0)+thumb(1)+'</div><p><input id="answer" maxlength="32" value="'+esc(R.drafts.answer||'')+'" placeholder="颜色 + 物品"> '+b('restore','核验并提交','primary')+'</p><hr><h3>其他处理</h3><div class="row">'+b('lock','只禁止跟帖','btn')+b('forward','全站转发当前页','btn')+'</div></section>'
}
function restorePost(){
 if(!$('#copySelect')?.value||$('#copySelect').value!=='rev0')return notice('核验失败','需要第一次编辑前的副本。点「版本对照」，保存 22:38 的快照。');
 const s=$('#answer').value.replace(/\s/g,'');
 if(!/白/.test(s)||!/[布帶带绳繩巾条條纱结]/.test(s))return notice('请核实照片','点照片，再点椅子左边的前腿。请填上颜色和系着的物件。');
 decide('restore')
}
function search(q){
 const match=s=>s.toLowerCase().replace(/[的在了有吗是怎么什么啊\s，？?]/g,'');
 const key=match(q),tokens=key.length>1?[...key.slice(1)].map((x,i)=>key[i]+x):[key];
 const found=searchable().map(p=>{
  const s=match(sites[p][0]+(keyword[p]||'')+(topics[p]?.slice(3).join('')||''));
  return [p,(s.includes(key)?10:0)+tokens.filter(t=>s.includes(t)).length]
 }).filter(([p,n])=>n>0&&key).sort((a,c)=>c[1]-a[1]);
 return '<div class="doc searchbox"><div class="row"><strong>'+ico('search',35)+'小舟</strong><input id="query" aria-label="小舟搜索" value="'+esc(q)+'" placeholder="搜一下本地网页">'+b('query','搜 索','primary')+'</div><p class="muted">大家在查　'+['黄湾','红椅子','天气','九八年','照片','原帖'].map(x=>link('q/'+x,x)).join('　')+'</p><hr>'+(q?(found.length?'找到 '+found.length+' 条相关网页':'没有找到「'+esc(q)+'」。试试地名、人名或两个字的关键词。'):'南汀本地导航')+(q?found.map(x=>x[0]):['home','port','paper','album','weather']).map(p=>'<div class="result">'+link(p,sites[p][0])+'<p>'+(topics[p]?.[3]||({topic:'我在黄湾守了二十年夜灯。停航以后，喇叭不该有声音……',ledger:'航运志残页转录。复查申请请附设备编号与末次值守时间。',paper:'1998 年七月十六日，旧客轮沉没一周年，家属认领……',port:'黄湾、白沙码头停航公告与轮渡线路图。',compare:'查看最早收录的规则，恢复旧版内容。'}[p]||sites[p][0]))+'</p><small>'+sites[p][1]+'</small>　'+(p==='topic'?link('rev0','网页快照'):'')+'</div>').join('')+'</div>'
}
function report(){
 const lost=[R.yu==='lost'?'黄湾一名穿黄雨衣的女性失联':'黄湾的小鱼已报平安',R.boat==='lost'?'白沙胡氏兄弟二人失联':'白沙的纸船和弟弟已回家'];
 const appendix=R.seen.tape?'<div class="quote"><b>附录　录音带 107</b><p>修复员把两盘磁带对齐。黄湾的点名和白沙的应答中间隔了十三年。两盘倒过来，都是同一个人在用牙齿敲一张椅子。</p>'+(R.action==='restore'?'最后的敲击声没有等到回应。':'带尾录满了昨晚的跟帖声。')+'</div>':'';
 return '<h2>'+R.ending+'</h2><p class="muted">江汀晚报　2011 / 07 / 17　06:12</p><p>'+lost.join('。')+'。</p><p>'+({restore:'原帖覆盖成功。其余十九名候船者全数点清。',lock:'主题于昨晚被封闭。照末次编辑转发的人里，另有七人失踪。',forward:'群发邮件已全部送达。十九名候船者无人接听电话。'}[R.action])+'</p><p>'+endingLines[R.ending]+'</p>'+(R.stray?'<p>'+Press.strayNote()+'</p>':'')+Press.invite()+appendix+'<hr>'+b('go:topic','查看事后的帖子','link')+'　'+b('app:archive','结局记录与回溯','link')
}
function pageHtml(p){
 if(['press','relay','shop','proof','return'].includes(p))return Press.page(p);
 if(p==='home')return home();
 if(p==='topic'||topics[p])return thread(p);
 if(p==='search'||p.startsWith('q/'))return search(p==='search'?'':p.slice(2));
 if(revision(p)!==null)return snapshot(revision(p));
 if(p==='compare')return compare();
 if(p==='appeal')return appeal();
 if(p==='history'||p==='favorites')return '<div class="doc"><h2>'+sites[p][0]+'</h2>'+(p==='history'?D.history:D.favorites).map(x=>'<div class="saverow row">'+ico('web',18)+link(x,esc(info(x)[0]))+'<span class="grow"></span><small>'+esc(info(x)[1])+'</small></div>').join('')+'</div>';
 const pages={
 news:R.ending?report():'',
 ledger:'<div class="agency">南汀地方志馆　/　修复中的资料</div><h2>航运志　·　缺页 107</h2><p class="muted">缩微胶片抄本　1998 年 7 月　管理人　邱师傅</p><div class="quote">7 月 16 日　22:36　黄湾<br>清点红椅一把。带血白布一截。收回话筒一支。<br>7 月 16 日　22:44　白沙<br>话筒在柜中自行播音。拆线，继续。剪断喇叭纸盆，继续。<br>7 月 16 日　22:50　两地<br>有人找我借牙，说念到他了，他答不出声。</div><p>保管员手记　他们把旧设备号改成了人的工号。我给值守账号留了自动回信。把白沙检票员工牌上的完整编号发给「守灯人」，字母也要。</p>'+b('talk:stone','给守灯人留离线消息','link')+'　'+link('old','老城往事')+(R.issue?'　'+link('press','回报社')+'　'+b('mail:card','查看工牌','link'):''),
 port:'<div class="agency">南汀市水上客运所</div><h2>关于暂停夜间渡运的通告</h2><p>7 月 16 日晚 20 时起，全线停航。黄湾旧候船楼和白沙临时雨棚均已停止检票。所有广播设备已于 21 时拆除，本站不提供网上代签业务。</p><div class="route">● 黄湾渡口　━━━━　76 公里　━━━━　● 白沙渡口</div><p>黄湾 值守 / 邱师傅　　白沙 临时工 / 胡志茂</p>'+link('rain','网友现场信息')+'　'+link('weather','查看雨情'),
 paper:'<div class="masthead">江 汀 晚 报</div><center>一九九八年七月十六日　星期四　第四版</center><hr><h2>第一百零七位乘客</h2><p>沉船周年，江面打捞告一段落。遇难者的空衣服被摆在红色胶椅上，椅脚系白布。亲属叫出名字，登记员便在名册上划掉一个。</p><p>当晚，一百零六个名字都已划去，票房外还坐着一位。记者问他姓名，没有回答。次日显影后才发现，椅子是空的。人脸在座面以下，恰好贴着坐下去的人的膝窝。</p><p>编后　收到读者的来信后，本报撤回了照片下的姓名。来信者称，自刊登那晚起，家中电话每隔七分钟就有人说「到」。</p>'+link('old','返回老城往事')+'　'+link('ledger','查阅同日航运志'),
 weather:'<div class="agency">南汀气象台　/　市区天气</div><h2>沿江仍有强降水</h2><div class="diff wx"><b>周六　16 日</b><span>暴雨　23～27℃</span><b>周日　17 日</b><span>雷雨转阴　24～29℃</span><b>周一　18 日</b><span>多云　26～32℃</span></div><p>江堤水位高出警戒线 0.4 米。南线客运受影响。</p>'+link('port','水上客运信息'),
 album:'<h2>阿琳的相册　/　夏夜的江</h2><p>07.15　那天架了两小时脚架，还是把电线拍进去了。</p><img src="assets/dusk.png" alt="南汀夜景" style="width:100%"><p>'+b('wall:0','设为桌面背景','primary')+'　'+b('wall:1','暗色桌面','btn')+'　'+link('tune','查看讨论')+'　'+link('shop','下一张 · 失物招领')+'</p>'
 };
 return '<div class="doc '+(p==='paper'?'paper':'')+'">'+pages[p]+'</div>'
}

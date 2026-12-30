'use strict';
// 晨刊篇的进度只在接取增刊后创建。存档仍由 story.js 一处写入。
const Press = (() => {
  Object.assign(sites,{
    press:['江汀晚报 · 增刊编辑部','news.jiangting/desk/107'],
    shop:['修理铺失物招领 · 阿琳的相册','lin.album/028'],
    relay:['南汀寻人台 · 双线校对','find.nanting/booth'],
    proof:['第 107 页 · 在线校样','news.jiangting/proof'],
    return:['江汀晚报 · 本日增刊','news.jiangting/extra']
  });
  Object.assign(keyword,{
    press:'107 增刊 磁带 录音 对齐 报社 邱禾',
    shop:'阿琳 修理铺 车铃 守灯人 老邱 风车 扳手 红纸 失物 纸条 无声',
    relay:'广播室 值班台 守灯人 邱师傅 黄湾 白沙',proof:'登报 油墨 涂黑 校样 名字 工号 签到'
  });
  apps.tape=['双声道复听机','music',766,614];
  letters.edition=['江汀晚报 · 邱禾','第一百零七位乘客还在上班','06:14','<p>夏眠，值夜编辑走之前给我留了你的账号。桌上多了张快要出片的讣告。死的是我爸。</p><p>我刚跟他吃了早饭，他非说豆浆咸了。我追到楼下，只有送奶的车。回屋两碗豆浆都还冒着热气，桌上印着一圈生锈的螺丝印。</p><p>我爸就是茶馆那个守灯人。1998 年那张撤稿，是我妈一个字一个字在电话里教编辑改的。我想知道那天他们究竟改掉了什么。</p>'+link('press','进编辑部，接收原带')];
  letters.hand=['南汀寻人台','接通了两位守灯人','06:26','<p>黄湾和白沙各有一个人用他的账号请求签字。其中一处是老播音柜，什么都学得会。你登记过的名字、说过的话，隔十三年它还能照念。</p><p>客运所的传真机只能把一份原稿发给一个人。先问几句。千万别对着公开频道说姓名。</p>'+link('relay','接通寻人台')+'　'+link('shop','修理铺失物照片')];
  letters.printed=['江汀晚报 · 收发室','最后一份样报已送到','07:16','<p>今早的事都在里面。请查收底稿和印刷记录。</p>'+link('return','翻开增刊')];
  const issue=()=>R.issue, addr=()=>issue()?.result?'return':'press';
  const btn=(key,name,cls='btn',title='')=>b('press:'+key,name,cls,title);
  const jump=(p,t)=>b('go:'+p,t,'primary');
  const useTape=()=>btn('deck',ico('music',16)+' 打开复听机','primary');
  const incoming=()=>R.seen.tape;
  const hasY=()=>R.yu==='safe', hasB=()=>R.boat==='safe';
  const prompts=[
    '先读编辑部的信。到旧航运志找回执方法，在泡泡对话里给守灯人发送临时工牌上的完整编号，或者在编辑部转交工牌。',
    '复听机上把乙带掉头，左右移动到钟声、闸杆、汽笛三处都重合。再点「合并复听」。不需要听声音。',
    '点击复听机下方三段新出现的录音，读完字幕，接通寻人台。',
    '看阿琳修理铺相册的背面，问两端的守灯人。广播会照抄问题，却不知道不能响的东西怎么报平安。',
    '打开校样，点文字涂黑，再试印。正反两面都读一下，留给活人的字和能作证的实物别弄反。',
    '收发室寄来了最后一份样报。点历史图标能翻阅往期剪报，也能回到发传真或提交前。'
  ];
  function phase(){
    if(!issue()||!incoming())return 0;
    const I=issue();
    return I.result?5:I.sent?4:I.listened===7?3:I.merged?2:1;
  }
  const hint=()=>prompts[phase()];
  function invite(short=false){
    const c=issue()?jump(addr(),issue().result?'翻开今晨增刊':'回到编辑部'):btn('begin','接着查第 107 页　›','primary');
    return short?c:'<div class="press-invite"><b>追加来信　·　江汀晚报校对室</b><br>你认识守灯人吧？他在自己的讣告下面回了个「到」。<br>'+c+'</div>';
  }
  function archive(){
    const points=[4,5,6].filter(n=>D.checkpoints[n]);
    return (R.ending?invite(true):'')+(points.length?'<p>'+points.map(n=>b('reset:'+n,['接收来信','选择收件人','最后校样'][n-4],'btn')).join(' ')+'</p>':'')+
      '<h4>报社留样　'+Object.keys(D.pressCuts||{}).length+' / 5</h4><p>'+
      (Object.keys(D.pressCuts||{}).map(k=>btn('cut:'+k,endings[k].title,'link')).join('　')||'收到第一份通报后可继续。')+'</p>';
  }
  function help(){return R.ending?'<p>'+invite(true)+' '+(phase()===1||phase()===2?useTape():'')+'</p>':''}
  function posts(){
    const rows=[['lin','次日 06:11',hasY()?'小鱼说她从窗口往下看，底下全是跟我们这里一模一样的网页。':'她家门口晾着一件黄雨衣。我不敢告诉她妈那件是谁的。']];
    if(issue())rows.push(['admin','次日 06:15','报社要求留存此帖，正在核实 107 号。'+link(addr(),'[值班记录]')]);
    if(issue()?.result)rows.push(['stone','次日 07:16',endings[issue().result].post]);
    return rows;
  }
  function begin(){
    if(!R.ending||issue())return go(addr());
    D.checkpoints[4]=clone(R);
    // 三种不同的引带长度。正确位置随首次结算确定，读档不重新抽取。
    const lead=[2,5,8][['restore','lock','forward'].indexOf(R.action)]||2;
    R.issue={lead,shift:0,dir:-1,merged:false,errors:0,listen:0,listened:0,asked:[],sent:'',mask:[],trial:false,result:''};
    R.time='06:14';
    mail('edition',letters.edition[1]);
    say('lin',hasY()?'小鱼在我这儿。她说早报上那个小姑娘，是修理铺照片里的。':'我找不到她。早报上把修理铺那幅照片登出来了，像是想让人认错。');
    refreshAll();go('press');openMail('edition');
  }
  function chat(id){
    if(id==='stone'&&!incoming())return b('mail:card','查看工牌','btn')+' '+link('ledger','查航运志')+' '+jump('press','回报社');
    return jump(addr(),issue().result?'读增刊':'回报社')+' '+(id==='lin'?link('shop','修理铺相册'):id==='stone'&&incoming()?useTape():link('topic','原帖'));
  }
  function reply(id,q){
    const I=issue();
    if(id==='lin'&&/车铃|风车|扳手|修理铺|老邱/.test(q)){
      say(id,'你翻相册下一张看背面。那丫头就喜欢用糖纸折东西。'+(I?'嘘。这话可别发到公屏。':''));return true;
    }
    if(!I)return false;
    if(id==='stone'){
      if(!incoming())say(id,'[自动回复] 只收纸船发的工牌号。前面还有两个字母。','sys');
      else if(I.result==='dry')say(id,'听见了。我在给她换辐条，慢些说。');
      else say(id,'[离线] 寻人台现有两路接线。请勿在此提供真名。','sys');
      return true;
    }
    if(id==='lin'){
      say(id,/邱|禾|女儿|耳|听|铃/.test(q)?'邱禾小时候听不见。放学是她爸接，一来就是二十分钟。每回都得在对岸报平安。':
        /报|登|校样|工牌|署名/.test(q)?'晚报爱自作主张，把校对人的名字也印在最下面。你记着先试印。':
        '我刚在修理铺洗完底片。拍车铃那张胶卷里全是折纸的声音，洗照片哪来的声音啊。');return true;
    }
    if(!online(id))return false;
    if(id==='yu')say(id,I.result==='dry'?'我把雨衣给你洗好啦。给你留早饭。':'那张椅子跟着我们的倒影往家走。你把人的东西遮好，别叫它找到我们。');
    else say(id,'我弟请我转告你，工号现在当他的名字用了。给报社看可以，可别往外登。');
    return true;
  }
  function resume(){
    if(issue().result)return go('return');
    if(phase()===4)return go('proof');
    if(phase()===3)return go('relay');
    go('press');
    if(phase()===1||phase()===2)deck();
  }
  function office(){
    const step=phase();
    return '<div class="press-office"><header><b>江汀晚报</b>　网络编校室<span>2011 年 7 月 17 日 · '+R.time+'</span></header>'+
      '<section><small>值班台　/　增刊 第 107 页　　校对　邱禾　　协助　夏眠</small><h2>第一百零七位乘客还在上班</h2>'+
      '<p>'+['有人把七月十六日的旧报塞进了印刷机。要查清谁在替它改字，我得先找齐那两盘值班录音。','两盘带子抵达。两地登记的是同一个工号，一盘录于昨夜，一盘录于十三年前。白沙那份用错了面，接头也错了位。','两地的水声抵掉以后，还有人夹在里面说话。把三段话分别听完，寻人台在等你的回音。','一个人不可能同时在两个渡口。可两头都说，今天早上回来喝过豆浆。','传真发出去了。机器刻了块旧版，印不印，怎么改，你说了算。','收发员把样报从门缝里推进来。玻璃门外有个人试了好几次，手指就是捏不起薄薄一页纸。'][step]+'</p>'+
      '<div class="press-ticket">'+ico(step<3?'music':'post',34)+'<div><b>'+['收带申请 · 缺签收号','BS-107　/　黄湾、白沙　两盘原带','BS-107　/　合并回声','南汀寻人台 · 两路待接','更正启事 · 一版待核','封存 · 一号机停印'][step]+'</b><br>'+
      [link('ledger','查航运志，找守灯人')+'　'+b('mail:card','查看纸船的工牌','link')+'　'+btn('transfer','转交工牌'),useTape(),useTape(),jump('relay','去寻人台'),jump('proof','我来校样'),jump('return','翻开增刊')][step]+'</div></div>'+
      '<p>'+b('mail:edition','值班来信','link')+'　'+link('paper','当年旧报')+'　'+link('shop','旧物照片')+'　'+b('talk:lin','问阿琳','link')+'　'+(incoming()?useTape():'')+'</p>'+
      '<h3>值班簿</h3><p>06:12　'+({restore:'原帖的名字擦掉了。把纸竖起来能看见笔尖戳的眼儿。',forward:'第一千二百零四个转发页，下面有一千二百零四种「夏眠」的写法。',lock:'不能发言以后，每个读这帖的人都成了末楼。'}[R.action])+'</p>'+
      '<p>06:14　'+(hasB()?'胡家兄弟打来电话，托我撕掉那张工牌。':'两个手机留声箱轮流说了一夜的「到」。')+(hasY()?'小鱼问能不能把玻璃照进报纸。':'报摊上的雨衣对折两次，还是露在外头一截袖子。')+'</p>'+
      (step>=3?'<p>06:26　寻人台来电。'+link('relay','查看两路记录')+'</p>':'')+
      (step>=4?'<p>06:41　'+which(issue().sent)+'签收了仅有的一份原稿。'+link('proof','查校样')+'</p>':'')+'</section></div>';
  }
  function transfer(){
    if(!issue()||incoming())return;
    if(!R.seen.ledger||!R.read.card){
      return notice('还缺签收手续','报社得知道带子在哪儿，归谁保管。请先打开'+(!R.seen.ledger?'「航运志」':'纸船发来的工牌')+'。');
    }
    talk('stone');ask('BS-107');
  }

  // 同一个事件同时生成刮擦声、纸带上的波峰和字幕标识；静音读带使用同一组坐标。
  const A=[1,0,4,2,0,0,5,0,3,0,6,0], B=[1,6,0,2,0,5,0,0,3,4,0,0];
  const marks=['雨声','闸杆','双钟','汽笛','碎步','咳嗽','牙响'];
  const mix=['','gate','chimes','horn','step','hiss','teeth'];
  const cuts=[
    ['闸杆 / 女声','今天逢周年，过世的人得清点一遍。人数要留着，年月日要留着，衣服搁过的那把椅子也要留着。东西没数清，他们就不肯下船。'],
    ['双钟 / 邱师傅','报上别再登我的名。工号他们也认识。谁说了那一个字，就是谁答到。麻烦把下面那行校对的名字也拿铅皮糊上。'],
    ['汽笛 / 电话串音','小禾，车铃在老铺子。爸把里头那颗铁珠子卸了。你又听不见，爸想了个别的法子。那边的柜子会学人倒着念字，别把法子告诉它。']
  ];
  const mod=n=>(n%12+12)%12;
  const mapIndex=(i,I)=>mod(I.dir*i+I.shift-I.lead);
  const track=I=>A.map((_,i)=>B[mapIndex(i,I)]);
  const pairCount=I=>[0,3,8].filter(i=>A[i]===track(I)[i]).length;
  let clock=0,drag=null;
  function stop(){
    clearTimeout(clock);clock=0;drag=null;
    const el=inside('tape');if(!el)return;
    el.classList.remove('turning');
    const play=el.querySelector('[data-do="press:play"]');if(play)play.textContent='▶ 连播';
  }
  const waveform=type=>{
    const peaks=[[14],[1,6,7],[2,10],[5,6,7,8,9,10],[2,6,10],[2,3,4,9],[1,3,11,13]][type];
    return '<svg viewBox="0 0 30 34" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:15},(_,j)=>{
      const d=Math.min(...peaks.map(x=>Math.abs(j-x)));
      const h=(type?13/(1+d*d*.72):0)+1.7*Math.sin(j*11+type)**2+.7;
      return '<path stroke="currentColor" stroke-width="1.4" d="M'+(2*j+1)+' '+(17-h)+'v'+h*2+'"/>';
    }).join('')+'</svg>';
  };
  function wheel(n){
    const teeth=Array.from({length:6},(_,j)=>'<path transform="rotate('+j*60+')" d="M-5-30Q0-38 5-30L3-20Q0-17-3-20Z" fill="#081619"/>').join('');
    return '<svg class="spool" viewBox="-60 -60 120 120" aria-hidden="true"><circle r="56" fill="#070e10" stroke="#546361" stroke-width="3"/><circle r="'+n+'" fill="#452c21" stroke="#261a18" stroke-width="5"/><circle r="35" fill="#adac95" stroke="#686960" stroke-width="2"/><circle r="31" fill="none" stroke="#d5ccb3"/>'+teeth+'<path d="M-8-8H8L12 0L7 9H-7L-12 0Z" fill="#071116"/><circle r="6" fill="#566466"/></svg>';
  }
  function deck(){
    if(!issue()||!incoming())return;
    panel('tape');renderTape();
  }
  function renderTape(){
    const el=inside('tape'),I=issue();if(!el||!I)return;
    const lane=(arr,id)=>'<div class="t-lane" data-track="'+id+'">'+arr.map((v,i)=>btn('seek:'+i,waveform(v)+'<span>'+marks[v]+'</span>','segment '+([1,2,3].includes(v)?'cue':''),id+'带 '+(i+1)+' 格　'+marks[v])).join('')+'</div>';
    title('tape','海风音频工作站　/　BS-107　'+(I.merged?'· 合并副本':'· 双带校准'));
    el.innerHTML='<section class="deck"><div class="t-housing">'+wheel(44)+'<div class="t-mid"><b>海风　<span>STEREO</span></b><em>◆　BS - 107　◆</em><small>南汀航运 · 值班通录</small></div>'+wheel(50)+'</div>'+
      '<div class="t-console"><div class="t-trans"><strong id="t-counter"></strong>'+btn('play',clock?'Ⅱ 暂停':'▶ 连播')+btn('rewind','■ 归零')+'<span id="t-caption" aria-live="polite"></span></div>'+
      '<div class="t-label">甲　黄湾　1998.07.16　/　原始磁带</div>'+lane(A,'甲')+
      '<div class="t-label">乙　白沙　2011.07.16　/　'+(I.dir>0?'正放':'倒放')+'　移位 '+I.shift+' 格</div>'+lane(track(I),'乙')+'</div>'+
      '<div class="t-linear">'+(I.merged?'<b>✓　已对齐　</b> 复制带中的人声分离完毕。':btn('move:-1','◀ 左移')+btn('flip','乙带掉头')+btn('move:1','右移 ▶')+btn('merge','合并复听','primary'))+btn('guide','说明')+link('press','回编辑部')+'</div>'+
      (I.merged?transcript(): '<p class="t-footer">'+(I.errors?'上次试合未通过。当前对齐 '+pairCount(I)+' / 3。':'两盘错面，接头移了几格。')+'移动乙带，对齐同名的三个橙色声标。点格试听，也可拖动乙带。'+(I.errors>=2?btn('nudge','请修复员示范一步','link'):'')+'</p>')+'</section>';
    cursor();
    if(!I.merged){
      const line=el.querySelector('[data-track=乙]');
      line.onpointerdown=e=>{if(e.button===0)drag={x:e.clientX,id:e.pointerId}};
      line.onpointercancel=()=>drag=null;
      line.onpointerup=e=>{
        if(!drag||e.pointerId!==drag.id)return;
        const steps=Math.round((e.clientX-drag.x)*12/line.getBoundingClientRect().width);drag=null;
        if(steps)move(steps);
      };
    }
  }
  function cursor(){
    const I=issue(),i=I.listen;
    $$('.t-lane').forEach(row=>[...row.children].forEach((s,k)=>s.classList.toggle('needle',k===i)));
    $('#t-counter').textContent='00:'+(i<10?'0':'')+i;
    $('#t-caption').textContent='甲 '+marks[A[i]]+'　乙 '+marks[track(I)[i]];
  }
  function listen(i){
    const I=issue();I.listen=i;cursor();save();
    const a=A[i],v=track(I)[i];sfx('tape');
    if(a)sfx(mix[a]);
    if(a!==v&&v)sfx(mix[v]);
  }
  function play(){
    if(clock)return stop();
    const el=inside('tape');el.classList.add('turning');
    el.querySelector('[data-do="press:play"]').textContent='Ⅱ 暂停';
    let n=0,start=issue().listen;
    const tick=()=>{
      if(++n>12||paused()||win('tape')?.hidden||!issue())return stop();
      listen(mod(start+n-1));clock=setTimeout(tick,1000);
    };tick();
  }
  function move(n,flip=false){
    stop();const I=issue();if(I.merged)return;
    if(flip)I.dir*=-1;
    I.shift=mod(I.shift-n*I.dir);
    sfx('spool');save();renderTape();
  }
  function transcript(){
    const I=issue();
    return '<div class="t-script">'+cuts.map(([name],i)=>btn('fragment:'+i,((I.listened>>i)&1?'✓ ':'▷ ')+name,I.frag===i?'primary':'btn')).join(' ')+
      '<div class="t-words">'+(I.frag===undefined?'逐段打开三处合并录音。语音以听写稿呈现，静音下可完整阅读。':cuts[I.frag][1])+'</div>'+
      (I.listened===7?jump('relay','接通寻人台　›')+'　'+link('shop','查修理铺的车铃'):'')+'</div>';
  }
  function combine(){
    const I=issue();if(I.merged)return;
    if(pairCount(I)<3){I.errors++;save();renderTape();sfx('bad');return notice('合并失败','两个时空里有 '+pairCount(I)+' 处声标重合。'+(I.dir<0?'乙带还是倒放，先把它掉头。':'看甲带第一个「闸杆」，把乙带的「闸杆」移到它正下面。')+'原带保留，可以继续试。')}
    I.merged=true;R.time='06:21';save();sfx('teeth');renderTape();refreshAll();
  }
  function fragment(n){
    const I=issue();if(!I.merged)return;
    const before=I.listened;
    I.frag=n;I.listened|=1<<n;sfx(['gate','teeth','spool'][n]);
    if(before!==7&&I.listened===7){
      R.time='06:26';mail('hand',letters.hand[1]);
      say('lin','那两盘带子里，有个我刚拍过的东西。我放相册第二张了。');
    }
    renderTape();save();refreshAll();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});

  // 老修理铺的物证相簿在第一晚也能找到，翻面记录会随该夜回溯。
  function shop(){
    const back=R.seen.bellBack&&R.seen.back;
    const art=back?
      '<div class="shop-back"><small>一九九八年七月　存物人　邱</small><p>小禾从小耳朵听不见，爸把车铃拆空，剪了张红糖纸，叠成风车插在铃盖上。</p><p>爸接班就在对岸转一下。你回家就冲灯打个圈。别人摁铃你可千万别回头。</p><div>爸记性差？再教你一句。</div><b>问你到没到，转给我看，不许写那个字。</b></div>':
      '<div class="shop-image" role="img" aria-label="修理铺旧木板上，黄铜车铃与一把褪色的红纸风车"><img src="assets/bell.svg" alt="黄铜旧车铃，铃盖上夹了个折纸风车。"><i></i></div>';
    return '<div class="album-page"><small>阿琳的网络相册　 /　'+link('album','夏夜的江　1')+'　›　2 / 2</small><h2>等人来取</h2><figure>'+art+
      '<figcaption>'+btn('flipphoto',back?'翻回正面':'翻到背面')+'　'+(back?'洗相片时，夹层里还粘着一张寄存条。':'07.15　修理铺老板说，十三年来只有螺丝换过。')+'</figcaption></figure><p>'+b('talk:lin','给阿琳发消息','link')+'　'+(phase()>=3?jump('relay','返回寻人台'):link('cat','猫就是在这儿捡的。'))+'</p></div>';
  }
  const which=k=>k==='hw'?'黄湾':'白沙';
  const isReal=k=>(k==='hw')===(hasY()===hasB());
  const qs=['刚才真是你回家过早了吗？','我发了什么给小鱼？','你女儿问，爸，到没到？','白沙还有人吗？'];
  function answer(k,n){
    const human=isReal(k);
    const good=[
      '我把两副碗筷摆好，叫外头送的豆浆。坐下才发觉，嘴里一颗牙都没了。咸不咸我哪喝得出来。',
      '等下，我这台电脑字小，看不清。你是东街那个找我借书的吧？',
      ' [正在发送自制表情] <div class="little-vane" role="img" aria-label="无声转动的红纸风车"><i></i></div> 给她看这个就行。别说话，别复述。',
      hasB()?'兄弟俩走了，一个只剩下左鞋，另一个也把右鞋给扔了。':'那边还是两张空票。我叫不回他们了。'
    ];
    const fake=[
      '我刚跟她吃了早饭，我非说豆浆咸了。我追到楼下，只有送奶的车。你听我牙碰牙，多响。',
      '「'+esc(R.instruction||'我在等你。')+'」　你看，一字不差。还用我再念一遍吗？',
      '到了。到了。［语音］叮铃，叮铃，叮铃。<br>听见了吧？她最爱听爸爸的铃了。',
      hasB()?'在我旁边呢。两张票。两张嘴。都是你的。':'已经到家。已经到家。已经到家。'
    ];
    return (human?good:fake)[n];
  }
  function relay(){
    const I=issue();
    const side=k=>'<section><header>'+face('stone',36)+'<span>守灯人<br><small>接入　'+which(k)+'　·　910716</small></span></header>'+
      I.asked.map(n=>'<div class="wire-answer">'+answer(k,n)+'</div>').join('')+
      (I.sent?(I.sent===k?'<b class="sent">✓ 已发送原稿</b>':'连接已断开'):I.asked.length>=2?btn('send:'+k,'把原稿给'+which(k),'primary'):'')+'</section>';
    return '<div class="desk-call"><h2>南汀寻人台　<small>文字转接</small></h2><p>同一个账号，两个人在打字。两边都会收到你的问题。至少核对两次，再选一处发原稿。'+link('shop','核对失物照片')+'　'+useTape()+'</p>'+
      '<div class="call-log">'+(I.asked.length?'你刚问　'+qs[I.asked.at(-1)]:'双线已接通，请选择一句话发出。')+'</div>'+
      '<div class="call-sides">'+side('hw')+side('bs')+'</div>'+
      (I.sent?(I.result?jump('return','查看增刊'):jump('proof','看校样')):'<div class="call-input">'+qs.map((q,n)=>I.asked.includes(n)?'':btn('q:'+n,q)).join(' ')+'</div>')+'<p>'+link('press','返回编辑部')+'　'+b('talk:lin','问阿琳','link')+'</p></div>';
  }
  function question(n){
    const I=issue();if(I.sent||I.asked.includes(n))return;
    I.asked.push(n);R.time='06:'+(26+I.asked.length*3);sfx(n===2?'bell':'msg');
    save();refreshAll();
    const box=$('.call-log');if(box)box.scrollIntoView({block:'start'});
  }
  function send(k){
    if(issue().sent||issue().asked.length<2||phase()!==3)return;
    confirmBox('寻人台 · 线路确认','仅有一份原稿。发给<b>'+which(k)+'</b>的守灯人，他就能改动你最后发排的版面。<p>要先查清谁真的来接过女儿吗？</p>',()=>{
      D.checkpoints[5]=clone(R);
      R.time='06:41';issue().sent=k;sfx('print');
      say('lin',isReal(k)?'打通了？修理铺门上那个生锈的风车刚才动了一下。':'她说她爸往办公室打电话了，听筒里跟倒了一把螺丝钉似的。');
      save();refreshAll();go('proof');
    },'传给'+which(k));
  }
  const fields={date:'1998 年 7 月 16 日',count:'一百零六',chair:'系白布的红塑料椅一把',name:'邱荣海',badge:'BS-107',word:'到',signature:'夏眠'};
  const ribbons=['name','badge','word','signature'];
  const anchors=['date','count','chair'];
  const labels={date:'日期',count:'人数',chair:'认领实物',name:'姓名',badge:'工号',word:'答词',signature:'校对署名'};
  function proof(){
    const I=issue();if(I.result)return printed(I.result);
    const marked=k=>I.mask.includes(k);
    const token=k=>btn('ink:'+k,fields[k],'ink '+(marked(k)?'inked':''),labels[k]+' · 点击'+(marked(k)?'擦除油墨':'涂黑'));
    return '<div class="p-room"><div class="p-tools">新闻编校　/　第二次清样　　'+b('press:trial','试印样报','primary')+'　'+btn('reverse',I.back?'查看正面':'透光看背面')+' '+useTape()+'</div>'+
      '<div class="p-tip">点方框涂黑，再点可擦掉。蓝框留在报上，黑块不刊。'+(I.trial?'发现一行自动署名，请复核。':'试印会加上最后一行。')+'</div>'+
      '<article class="galley '+(I.back?'show-back':'')+'"><div class="register">江 汀 晚 报 <small>·　更正启事</small></div>'+
      '<section><p>本报于 '+token('date')+' 刊发旧渡认领消息。经复核，名册共录 '+token('count')+' 人。</p>'+
      '<p>另录 '+token('chair')+' ，当时留在清点室中。底片冲洗失误，多印一人，今更正如下。</p>'+
      '<p>座上是当年值守员 '+token('name')+' ，领用器材号 '+token('badge')+' 。其在广播中应答「'+token('word')+'」一次，故误录为末位乘客。</p>'+
      (I.trial?'<p class="auto-sign">补版　'+which(I.sent)+'　　网络校对　'+token('signature')+'</p>':'')+'</section>'+
      (I.back?'<aside><strong>旧版背面　/　撤稿人的红色铅笔</strong><p>有年有月有日，有人数，有那把椅子，才算清点完。</p><p>人名和工号留不得，替人应的那个字也留不得。特别当心最后一行，报馆会把改稿人的名字补上来。</p><p>我把这页割下来，托老邱藏好。小禾长大了，别再教她念。</p></aside>':'')+'</article>'+
      '<div class="press-send">'+(I.trial?btn('publish','确认发排','primary'):'请先试印')+'　'+btn('shelve','撤下增刊')+'　'+link('relay','重读传真记录')+'　'+link('press','回报社')+'</div></div>';
  }
  function proofArt(mask){
    const hidden=k=>mask.includes(k);
    return '<div class="receipt"><h4>一 号 机　／　试 印</h4><p>'+Object.keys(fields).map(k=>hidden(k)?'<span class="cutblack">遮去</span>':fields[k]).join('　')+'</p><hr><p>'+(
        ribbons.some(k=>!hidden(k))?'这行字下面，洇出了第二行。<br><b>「'+ribbons.filter(k=>!hidden(k)).map(k=>fields[k]).join('　')+'」</b>':'只有器物在油墨里显影。认领人的手先从椅背上消失，随后是袖口。')+'</p>'+
        (anchors.some(hidden)?'<p>清点栏空了一块。小禾拿指头抠过一次，里面是湿沙。</p>':'')+
        '<p>'+(isReal(issue().sent)?'签收处印着四个小小的三角，连成一架歪风车。':'签收处全是齿痕。传真机里有人把你涂黑的字挨个念了一遍。')+'</p></div>';
  }
  // 发排顺序具有叙事含义。假终端会重写整页，错误落款优先于缺失物证。
  function outcome(I){
    if(!isReal(I.sent))return 'copy';
    if(ribbons.some(k=>!I.mask.includes(k)))return 'name';
    if(anchors.some(k=>I.mask.includes(k)))return 'blank';
    return 'dry';
  }
  const endings={
    dry:{title:'没有铃声的早班车',post:'明天要去拿车铃了，帮我跟修车的说一声，钱记我账上。',text:[
      '清样上只认得出那年那天、人数和剩下的一把椅子。更正出来以后，旧报那句「还有一位乘客」被顶到纸缝中间。小禾用指甲轻轻一夹，就这么夹出一根长长的鱼刺。',
      '有人推着自行车从报社门口经过。车铃空空的，风车沾了水，扇叶都贴在一起。那人拿嘴吹，一次不行，停下来，拿袖口把风车擦干了，又吹一回。小禾从二楼窗口往下扔了个纸团，刚好打在他头顶。',
      '邱师傅在原帖回了一句话。夏眠第一次见到他的消息下面没有那行「本帖已编辑」。'
    ]},
    name:{title:'铅字排成的牙',post:'你们报纸上登的人，知道自己有几颗牙吗？',text:[
      '值守员托编辑撤稿，说他已经把每个能认人的地方都用黑笔划过了。小禾拿那张稿子跟你桌上的试印样一比，有一行油墨从下面渗上来。',
      '开印以后，沿街小摊的收音机轮流念了一遍那行字。买菜的人嫌吵，把电池倒在筐里，筐底下还在说。最先接话的是排字房一个不识字的小学徒。他当晚就长出了第三排牙。',
      '邱师傅不肯再跟女儿吃饭。他咬一口苹果，果肉上整整齐齐印一行你留下的字。'
    ]},
    blank:{title:'清点未完',post:'捞到一把椅子。谁家丢的？',text:[
      '来领衣服的人都在登记簿上签了退。偏偏拿到你印的更正启事，柜台后面那个瘦男人又把木牌翻过来，写上「继续办理」。他说缺一格。哪一格，他也说不清。',
      '小禾下楼去找她爸。楼梯本来两折，走完一折就能看到街口的自行车。她走到第三折，拐角摆着两双湿鞋。第四折往下，每个台阶上都坐着一个人。',
      '她回到办公室，给你寄来这张纸。信封上邮票的位置，贴着一小截楼梯。'
    ]},
    copy:{title:'换版',post:'夏眠，你看，这回一个字都没改。',text:[
      '签收原稿的那个人让你放心。他把你的修改一笔一画重描了一遍，连墨迹边上的纸毛都描了下来。印刷工捧着两张样稿跑来，说他干了三十年，没见过两张纸连水印都能叠得这样齐。',
      '七点十六，报亭老板把这沓报纸摊开。每个黑块底下都有张小嘴，伸出舌头，替上一位顾客舔一下手指，再把报角揭起来。',
      '邱禾传来一段只有两秒的录像。办公室里摆着两碗豆浆，两只手同时朝碗沿伸去。两只都是她爸的右手。'
    ]},
    shelved:{title:'压在玻璃板底下',post:'留个底吧。她小时候的东西，扔一件就少一件了。',text:[
      '你撤下增刊，印刷机停了。老邱的名字没能登出去。小禾把原版折成四折，垫在桌上那块厚玻璃下边，用一碗凉透的豆浆压住。',
      '她说她不想翻案了。她爸每年都来陪她吃这一次早饭。十几年前是她够不着桌子，要搬张小板凳。现在是他坐下去以后，脚一点一点地够不着地。',
      '走以前她把糖纸摊平给你看。四个角上，各有一枚小小的指印。一年比一年浅。'
    ]}
  };
  function afterword(){
    return strayNote()+(hasY()?'小鱼把雨衣寄回来了。她把两张底片细细包好，缝在了那颗松动的扣子后头。':'小鱼的账号把头像换成一件干了的雨衣。你发去的照片一直是未读。')+
      (hasB()?'纸船的弟弟辞了检票的活，烧掉了工牌。':'白沙仍未找回失联的两兄弟。登记册上只有两枚重叠的指印。')+
      ({lock:'只读帖下面，阅读人数还在涨。',forward:'另外十七个县城的帖子没有随这次校样改动。',restore:'茶馆首页只剩下原来那三条。'}[R.action]);
  }
  function printed(k,cut=D.pressCuts?.[k]){
    const story=endings[k];
    return '<div class="extra-paper"><small>江汀晚报　／　2011 年 7 月 17 日　星期日　　增刊</small><h2>'+story.title+'</h2>'+story.text.map(t=>'<p>'+t+'</p>').join('')+
      (cut?'<hr><b>同日　·　'+esc(cut.first)+'</b><p>'+esc(cut.words)+'</p><small>原稿送达　'+which(cut.side)+'　　油墨位置　'+(cut.mask.map(x=>labels[x]).join('、')||'空白')+'</small>':'')+
      '<hr>'+link('topic','读事后留言')+'　'+b('app:archive','回溯与剪报','link')+'　'+b('mail:morning','重读早报','link')+'</div>';
  }
  function publish(shelve){
    const I=issue();if(phase()!==4||(!shelve&&!I.trial))return;
    confirmBox('江汀晚报 · 发排室',shelve?'原版将留在编辑部。撤下这份增刊吗？':'<p>样报送到'+which(I.sent)+'，最后一次复核。</p>'+proofArt(I.mask),()=>{
      D.checkpoints[6]=clone(R);
      I.result=shelve?'shelved':outcome(I);
      D.pressCuts??={};D.pressCuts[I.result]={mask:[...I.mask],side:I.sent,words:afterword(),first:R.ending};
      R.time='07:16';mail('printed',letters.printed[1]);
      say('lin',I.result==='dry'?'小禾趴在楼上冲下面挥手。我把相机收起来了，这张不拍。':'小禾让我下楼看一下，说报箱里有人叹气。');
      stop();save();refreshAll();go('return');sfx(I.result==='dry'?'bell':'print');
    },shelve?'撤稿':'送印');
  }
  function page(p){
    if(p==='shop')return shop();
    if(!issue())return '<div class="doc">'+invite()+'</div>';
    if(p==='return'&&issue().result)return printed(issue().result);
    if(p==='relay'&&phase()>=3)return relay();
    if(p==='proof'&&phase()>=4)return proof();
    return office();
  }
  function handle(cmd,arg){
    if(cmd.startsWith('cat'))return gate(()=>strayAction(cmd));
    const I=issue();
    if(cmd==='begin')return begin();
    if(cmd==='cut'&&D.pressCuts?.[arg])return notice('编辑部留样 · '+endings[arg].title,printed(arg).split('<hr>')[0]+'<p>'+esc(D.pressCuts[arg].words)+'</p></div>');
    if(cmd==='flipphoto'){
      R.seen.back=!R.seen.back;R.seen.bellBack=true;sfx('shutter');renderWeb(true);save();return;
    }
    if(!I)return;
    const n=Number(arg);
    if(cmd==='transfer')return transfer();
    if(cmd==='deck')return deck();
    if(cmd==='q')return question(n);
    if(cmd==='send')return send(arg);
    if(cmd==='publish'||cmd==='shelve')return publish(cmd==='shelve');
    if(phase()===4&&['reverse','ink','trial'].includes(cmd)){
      if(cmd==='reverse'){I.back=!I.back;sfx('spool')}
      if(cmd==='ink'){if(I.back)return;I.mask=I.mask.includes(arg)?I.mask.filter(k=>k!==arg):[...I.mask,arg];sfx('click')}
      if(cmd==='trial'){I.trial=true;I.back=false;sfx('print');notice('试印 · 注意新增的署名',proofArt(I.mask))}
      save();refreshAll();return;
    }
    if(!incoming()||!win('tape'))return;
    if(cmd==='play')return play();
    stop();
    if(cmd==='seek'||cmd==='rewind')return listen(cmd==='seek'?n:0);
    if(cmd==='flip')return move(0,true);
    if(cmd==='move')return move(n);
    if(cmd==='merge')return combine();
    if(cmd==='fragment')return fragment(n);
    if(cmd==='nudge')return I.dir<0?move(0,true):move(Math.sign(I.shift-I.lead));
    if(cmd==='guide')return notice('双声道复听机','<p>蓝色是底噪和人声，橙色是三个码头声标。点格子试听单格。连播从光标起绕一周。录音含合成杂音和敲击，所有话语提供听写稿，无须开声音。</p><p>方向不对就点「乙带掉头」。拖动乙带或点左右按钮，移出边缘的格子会从另一头回来。闸杆、双钟、汽笛全部对齐后，点「合并复听」。</p>');
  }
  function preferences(){
    document.documentElement.classList.toggle('mild-motion',!!D.mild);
  }
  // 跟帖支线不占主线投递队列。原始文本、被替换的正文和最后编辑分别保存。
  function strayNote(){
    if(!R.stray)return '';
    if(R.stray.final==='safe')return '修理铺找回了一人一猫。伙计说是听见小猫用嘴叼着铝牌敲卷帘门，才知道外头还站着人。';
    if(R.stray.final==='lost')return '卷帘门外只剩下一只猫。脖子上的铝牌翻过来，刻的是一张人脸，嘴里含着一个「到」。';
    return '修理铺里有人用爪子敲键盘。昨夜那条没有改完的帖子每七分钟被顶上来一次。';
  }
  function rain(){
    const S=R.stray;
    const rows=[['guest','22:40','借楼求个救。我是修理铺夜班的，昨晚在茶馆发过猫。取货路上困在黄湾货棚，脚给卷帘门卡住了。我抱着猫，手机打不了几个字。谁替我在这留一条求助，店里说刷到就来接。'+
      (!S&&!R.ending?'<p>'+btn('catstart','替他在本帖留一条求助','primary')+'</p>':'')]];
    if(!S)return rows;
    const stamp='<div class="wet-sign">向日葵不睡　·　到</div>';
    const mirror=[...S.raw].reverse().join('');
    rows.push(['me',S.at,(S.final?'<div class="edited">本帖最后由夏眠于 '+S.commit+' 编辑</div>':'')+
      esc(S.body)+(S.stamped?stamp:'')+(S.final||R.ending?'':'<p>'+btn('catedit','编辑我的回帖','primary')+'</p>')]);
    rows.push(['black',S.at,'<div class="wet-copy"><small>黄湾货棚　／　1998-07-16　'+S.at+'</small><br><span>'+esc(mirror)+'</span></div>']);
    rows.push(['guest',S.at,'喂喂！我看得见这条帖子，你那句求助倒过来从我脚底下往上冒。最底下一行怎么签了我的名，还替我喊了一声！门又压下来一截。<br>把回帖改一下。店里拿我家猫的名字当暗号，正文就留它的名字。底下千万别再签我。'+link('cat','[我发过的猫]')]);
    if(S.final)rows.push([S.final==='safe'?'guest':'black',S.commit,S.final==='safe'?'能把脚抽出来了！门缝里有人往外推我那只鞋。等等，猫都没开口，我怎么听见它在说我昨天跟你说过的话？':'收到。一位客人。猫票免收。']);
    if(R.ending)rows.push(['lin','次日 06:10',strayNote()]);
    return rows;
  }
  function editBox(){
    const S=R.stray,d=R.drafts.stray;
    if(R.ending||!d||S?.final)return '';
    return '<div class="rain-edit"><strong>'+(S?'编辑旧回帖　/　仅可再改一次':'帮向日葵不睡发布求助')+'</strong>'+
      (S?'<p>原样　'+esc(S.raw)+'</p>':'<p>请在下面写一句求助。这个渡口的手机显示不出长帖。</p>')+
      '<textarea id="rescue" aria-label="货棚求助文字" maxlength="80">'+esc(d.text)+'</textarea>'+
      (S?'<label><input type="checkbox" id="resign" '+(d.sign?'checked':'')+'> 显示帖子签名　「向日葵不睡　·　到」</label><p>'+link('cat','查猫的旧帖')+'　'+btn('catfill','只填猫名','link')+'</p>':'')+
      btn('catpost',S?'保存修改':'先发一条','primary')+'　'+btn('catclose','取消')+'</div>';
  }
  function strayAction(cmd){
    const S=R.stray,d=R.drafts.stray;
    if(cmd==='catback'){go('rain');bottomRescue();return}
    if(current!=='rain'||R.ending||S?.final)return;
    if(cmd==='catclose'){delete R.drafts.stray;save();return renderWeb(true)}
    if(cmd==='catstart'||cmd==='catedit'){
      R.drafts.stray??={text:S?.body||'黄湾货棚，修理铺夜班的困住了，快来帮忙。',sign:!!S};
      save();renderWeb(true);return bottomRescue();
    }
    if(!d)return;
    if(cmd==='catfill'){
      if(!R.seen.cat)return notice('还没确认猫名','点「查猫的旧帖」，看看失主最后怎么说的。');
      d.text='扳手';save();renderWeb(true);return bottomRescue()
    }
    const text=d.text.trim();
    if(!text)return $('#rescue')?.focus();
    if(!S){
      R.stray={raw:text,body:text,at:R.time,stamped:true};
      delete R.drafts.stray;sfx('edit');refreshAll();save();
      $('#page').querySelector('.wet-sign')?.scrollIntoView({block:'center'});return;
    }
    const valid=/^扳手[。！!.\s]*$/.test(text);
    if(!valid)return notice('修理铺没接收','暗号没对上。正文只填那只猫的名字，两字。点「查猫的旧帖」看看。');
    confirmBox('送往黄湾货棚','<p>这是对方将要看到的完整回帖。</p><div class="quote">'+esc(text)+(d.sign?'<div class="wet-sign">向日葵不睡　·　到</div>':'')+'</div><p>只能再改这一次。确认替他发出去？</p>',()=>{
      S.body=text;S.stamped=d.sign;S.final=d.sign?'lost':'safe';S.commit=R.time;
      delete R.drafts.stray;save();refreshAll();sfx(d.sign?'teeth':'msg');bottomPost();
    },'发表修改')
  }
  function bottomRescue(){
    const target=$('#rescue')||$('.wet-sign')||$('.rain-edit')||$('[data-do="press:catstart"]');
    target?.scrollIntoView({block:'center'});$('#rescue')?.focus();
  }
  function bulletin(){
    return R.ending||R.stray?.final?'':'<span class="grow"></span>'+btn('catback',R.stray?'货棚回帖异常':'货棚有人求助','link');
  }
  function catLink(){
    return R.stray&&!R.ending&&!R.stray.final?'　'+btn('catback','回货棚编辑求助','primary'):'';
  }
  preferences();
  return {hint,invite,help,archive,posts,chat,reply,begin,deck,resume,page,handle,stop,preferences,rain,editBox,bulletin,strayNote,catLink};
})();

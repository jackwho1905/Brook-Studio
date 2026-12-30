const $ = s => document.querySelector(s);
const paths={
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z',
 moon:'M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z',
 leaf:'M4 20 16 8M7 17C-1 5 16 6 21 3c0 11-3 19-14 14Z',
 down:'m6 9 6 6 6-6', arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',
 go:'M5 19 19 5M6 5h13v13', tick:'M4 12l5 5L20 6',
 dice:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM7.5 7.5h.2M16.3 7.5h.2M12 12h.2M7.5 16.5h.2M16.3 16.5h.2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
};
function ic(n,w=18){
 return `<svg width="${w}" height="${w}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==='dice'?2.2:1.9}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[n]}"/></svg>`
}
const pixel = (n)=>`<svg class="px" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" shape-rendering="crispEdges"><path fill-rule="evenodd" d="${n==='works'?'M3 3h7v7H3zM13 3h7v7h-7zM3 13h7v7H3zM13 13h7v7h-7z':'M16 2h3v2h2v3h-2v2h-2V7h-2V5h-2V4h3zM12 6h2v2h2v2h1v1h-2v2h-2v2h-2v2H9v2H7v2H2v-5h2v-2h2v-2h2v-2h2V8h2zM4 16v3h3v-2H6v-1zM12 19h10v2H12z'}"/></svg>`;
const themes=[['day','晴日','sun'],['night','夜航','moon'],['paper','秋笺','leaf']];
const pick=$('#pick'),menu=$('#themes');
function theme(value){
 const [id,label,icon]=themes.find(t=>t[0]===value)||themes[0];
 document.documentElement.dataset.theme=id;
 pick.innerHTML=ic(icon,20)+`<span>${label}</span>`+ic('down',14);
 pick.setAttribute('aria-label','切换主题，当前为'+label);
 menu.innerHTML=themes.map(([k,t,i])=>`<button data-theme-key="${k}" aria-pressed="${k===id}">${ic(i)}${t}${id===k?ic('tick',15):''}</button>`).join('');
}
theme(document.documentElement.dataset.theme);
function menuOpen(open){
 menu.hidden=!open;pick.setAttribute('aria-expanded',String(open));
}
pick.onclick=()=>menuOpen(menu.hidden);
menu.onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return;
 theme(btn.dataset.themeKey);menuOpen(false);pick.focus();
 try{localStorage.setItem('brook-theme',document.documentElement.dataset.theme)}catch{}
};
document.addEventListener('click',e=>{if(!e.target.closest('.picker'))menuOpen(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.picker'))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menuOpen(false);pick.focus()}});
$('#top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});

function button(text,url,primary=true){
 return `<a class="btn ${primary?'primary':''}" href="${url}">${text} ${ic('arrow')}</a>`;
}
const artwork=name=>`art/${name.includes(".")?name:name+".png"}`;
const cover=w=>`<img src="${artwork(w.image)}" alt="${w.title}封面" class="${w.id==='light'?'pixelated':''}">`;
function cards(list){
 return `<div class="cards">${list.map(w=>`<a href="#/works/${w.id}" class="card">
 <div class="cover">${cover(w)}</div>
 <div class="caption"><h3>${w.title}</h3><span>${w.tag}</span>${ic('go',17)}</div>
 <p>${w.intro}</p></a>`).join('')}</div>`;
}
const noteList=list=>`<div class="rows">${list.map(n=>`<a href="#/notes/${n.id}" class="row"><time>${n.date}</time><strong>${n.title}</strong><span>${n.topic}</span>${ic('arrow',17)}</a>`).join('')}</div>`;
const heading=(id,title)=>`<div class="heading"><h2>${pixel(id)}${title}</h2><a href="#/${id}">查看全部 ${ic('arrow',16)}</a></div>`;
function home(){return `<section class="hero">
<div><h1>你好，我是 <em>Brook</em><svg class="star" viewBox="0 0 28 28" aria-hidden="true"><path fill="currentColor" d="M10 3h4v6h3v3h5v4h-5v3h-3v6h-4v-6H7v-3H2v-4h5V9h3zM22 0h2v3h3v2h-3v3h-2V5h-3V3h3z"/></svg></h1>
<p>做游戏，写随笔，偶尔创造一个小世界。</p>
<div class="actions">${button('浏览作品','#/works')}<button class="btn" id="random">${ic('dice')}随便逛逛</button></div></div>
<button class="scene" aria-label="收起鱼竿，看看钓到了什么" title="试试收竿"><img src="art/river.png" alt="旅人与小白猫坐在树下的木栈桥上钓鱼"><i></i><i></i><i></i><span role="status"></span></button>
</section>
<section>${heading('works','精选作品')}${cards(works.slice(0,3))}</section>
<section class="recent">${heading('notes','最近随笔')}${noteList(notes.slice(0,3))}</section>`}
function back(type){return `<a class="back" href="#/${type}">${ic('back',16)}${type==='works'?'全部作品':type==='notes'?'全部随笔':'首页'}</a>`}
function work(w){return `<article class="work">${back('works')}
<div class="feature"><div class="featureArt">${w.video?`<video controls playsinline preload="none" poster="art/${w.image}" src="media/${w.video}.mp4" aria-label="${w.title}实机短片"></video><a class="clip" href="media/${w.video}.mp4" target="_blank" rel="noopener">单独打开实机短片 · 28 秒 ${ic('go',15)}</a>`:cover(w)}</div><div>
<small>${w.tag}　 /　 ${w.version}</small><h1>${w.title}</h1><p>${w.story}</p><p>${w.more}</p>
<div class="actions">${w.play?`<a class="btn primary" target="_blank" rel="noopener" href="./play/${w.play}.html">${w.playLabel||(w.kind==='实验'?'打开实验':w.kind==='工具'?'在线试读':'开始试玩')}${ic('go',17)}</a>`:''}
${w.portable?`<a class="btn ${w.play?'':'primary'}" href="./downloads/${w.portable}.zip" download>${w.downloadLabel||'Windows 分享版 · 29 MB'}</a>`:''}
 ${w.source?`<a class="btn" href="./downloads/${w.source}-source.zip" download>下载源码</a>`:''}
 ${w.note?button(w.noteLabel||'阅读随笔','#/notes/'+w.note,!w.play):''}</div></div></div>
${w.extra?`<figure><img loading="lazy" src="${artwork(w.extra)}" alt="${w.caption}"><figcaption>${w.caption}</figcaption></figure>`:''}</article>`}
function note(n){
 const related=works.find(w=>w.id===n.project);
 const paragraphs=lines=>lines.map(p=>`<p>${p}</p>`).join('')
 const experiment=n.interactive?'<div id="port-lab" aria-label="双城汇率模拟"></div><h2>回头看第一笔进货</h2>'+paragraphs(n.after):''
 return `<article class="reading">${back('notes')}<small>${n.date}　 /　 ${n.topic}</small><h1>${n.title}</h1>${paragraphs(n.paragraphs)}${experiment}${related?`<a class="related" href="#/works/${related.id}">${cover(related)}<div><small>相关作品</small><h3>${related.title}</h3></div>${ic('arrow')}</a>`:''}</article>`
}
function about(){return `<article class="reading">${back('')}<h1>关于 Brook Studio</h1>
<p>你好，我是 Brook。这里放着我做的游戏、想试的小实验，还有一些写给自己的开发手记。</p>
<p>我喜欢琢磨游戏里那些让人惦记的小事。一只精灵为什么会让人舍不得换掉？一根线怎样才能让人想出十种打法？有时一个问题足够做成一款游戏。</p>
<h2>我与 AI 怎么合作</h2><p>我提出想法和体验目标，参与挑选方案、试玩和调整方向。AI 参与玩法设计，也承担了大量代码、美术生成、文案整理和自动化测试。这里既有持续打磨的作品，也有用来验证一个点子的原型。</p>
<div class="actions">${button('看作品','#/works')}${button('读随笔','#/notes',false)}</div></article>`}
let timer;
function render(){
 const [,route,id]=location.hash.split('/');
 const view=['works','notes','about'].includes(route)?route:'';
 const item=(view==='works'?[...works,...archivedWorks]:notes).find(x=>x.id===id);
 const app=$('#app');
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#/'+view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(!view)app.innerHTML=home();
 else if(view==='about')app.innerHTML=about();
 else if(item)app.innerHTML=view==='works'?work(item):note(item);
 else if(view==='works'){
 app.innerHTML=`<section class="index"><h1>全部作品</h1><div class="filters">${['全部',...new Set(works.map(w=>w.kind))].map((k,i)=>`<button aria-pressed="${!i}">${k}</button>`).join('')}</div><div id="results">${cards(works)}</div></section>`;
 document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(f=>f.setAttribute('aria-pressed',String(f===b)));
 $('#results').innerHTML=cards(works.filter(w=>b.textContent==='全部'||w.kind===b.textContent));
 });
 }else app.innerHTML=`<section class="index"><h1>全部随笔</h1>${noteList(notes)}</section>`;
 if(!view){
 $('#random').onclick=()=>{const list=[...works.map(w=>'works/'+w.id),...notes.map(n=>'notes/'+n.id)];location.hash='/'+list[Math.floor(Math.random()*list.length)]};
 $('.scene').onclick=()=>{
 const status=$('.scene span');const fish=['钓到了一条小银鱼！','一只湿漉漉的纸鹤','钓到了今晚的月亮','小猫叼走了你的鱼…'];
 clearTimeout(timer);status.textContent=fish[Math.floor(Math.random()*fish.length)];timer=setTimeout(()=>status.textContent='',2350);
 }
 }
 if($('#port-lab'))window.openPortLab($('#port-lab'));
 document.title=(view?$('h1').textContent+' · Brook Studio':'Brook Studio · 作品与随笔');
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{render();$('#app').focus({preventScroll:true})});
render();


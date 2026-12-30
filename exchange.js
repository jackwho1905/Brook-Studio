// 余晖港的贸易实验。沿用《废土经济学》自由实验模型，省略议事厅专项干预钩子。
window.openPortLab=(()=>{
'use strict'
const Econ=(()=>{
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), sum=(xs,f=x=>x)=>xs.reduce((s,x)=>s+f(x),0);
function noise(s,t,i,j=0){
 let n=s^Math.imul(t+127,0x1f123bb5)^Math.imul(i+1,0x5f356495)^Math.imul(j+1,0x6c8e9cf5);
 n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);
 return ((n^(n>>>16))>>>0)/4294967296;
}
const goods=[
 // 名称，标价，家庭用量，投入配方，需求弹性
 ['电力',6,1,{},.3],['淡水',6,1,{0:.22},.14],['口粮',18,1,{0:.25,1:.4},.1],
 ['金属',12,0,{0:.4},0],['纤维',8,0,{1:.3},0],
 ['工具',12,.5,{3:.26,0:.25},.85],['成衣',9,1,{4:.34,0:.1},.9],
 ['药品',8,1,{1:.14,0:.17},.5],['住房',22,1,{3:.19,5:.16},.33],
 ['文娱',18,1,{0:.28,4:.14},1.35]
];
const target=goods.map(g=>g[2]*1000);
for(let i=9;i>=0;i--)for(const [k,v] of Object.entries(goods[i][3]))target[k]+=target[i]*v;
const value=goods.map(g=>g[1]-sum(Object.entries(g[3]),([k,v])=>v*goods[k][1]));
const knobs={
 herd:['跟风倾向',0,100,5,45,'%','接触抢购者后跟进的强度'],
 rumor:['缺粮传闻',0,100,5,0,'%','每月主动囤粮的额外概率'],
 harvest:['粮食产能',30,160,5,100,'%','改变粮食企业每人产量'],
 cap:['口粮限价',8,36,1,36,'银','36 为取消上限'],
 wage:['最低工资',70,165,5,75,'银','每位雇员每月的工资下限'],
 tax:['工资税率',0,45,1,12,'%','从雇员名义工资中扣缴'],
 benefit:['失业津贴',0,100,1,38,'银','每名失业者每月所得'],
 grant:['基础金及补贴',0,45,1,0,'银','每人每月收到的财政转移'],
 rent:['分红税率',0,80,5,25,'%','对企业现金分红征收'],
 share:['员工分红',0,100,5,25,'%','税后分红中由本厂员工平分的比例'],
 markup:['协同加价',0,65,5,0,'%','行业共同抬高目标售价的比例'],
 save:['储蓄意愿',0,55,1,8,'%','收紧非必需品支出预算'],
 rate:['贷款年息',0,48,1,6,'%','存量与新贷款按月收息'],
 credit:['授信额度',0,250,10,190,'%','相对基准月营业额的债务上限'],
 tech:['生产效率',70,160,5,100,'%','全部行业每位工人的产量乘数'],
 energy:['供电能力',30,150,5,100,'%','电力行业的额外产能系数'],
 fx:['官方汇率',.8,4,.1,2,'筹 / 银','一银币可换多少筹码，越高越利进口'],
 tariff:['进口关税',0,60,1,6,'%','本城进口商向财政缴纳'],
 trade:['港口运力',0,100,5,60,'%','限制双方每月跨城运输数量']
};
const defaults=()=>Object.fromEntries(Object.entries(knobs).map(([k,v])=>[k,v[4]]));
const names=['远帆','星火','海角','长风','白塔'];
const title=f=>names[f.id%5]+goods[f.g][0];
function city(s,z){
 const u=z?2:1, firms=[],hh=[],markets=goods.map(()=>[]);
 for(let i=0;i<1000;i++)hh.push({id:i,cash:u*(i<50?600:95+noise(s,0,i,z)*160),job:-1,food:.08+noise(s,1,i,z)*.18});
 for(let g=0;g<10;g++)for(let n=0;n<5;n++){
  let id=firms.length,p=goods[g][1]*u,q=target[g]/5,base=q*value[g]/100;
  let adv=(g===2||g===4?1:g===3||g===7?-1:0)*(z?-1:1);
  let f={id,g,base,q,p:p*(1-adv*.088),stock:q*.42,cash:q*p*1.85,debt:q*p*.62,
    equipment:1,productivity:q/base*(1+adv*.15)*(.95+noise(s,1,id,z+21)*.10),
    wage:u*(93+noise(s,6,id,z)*7),staff:[],plan:q,owner:id};
  firms.push(f);markets[g].push(f);
 }
 const c={hh,firms,markets,u,z,gov:25000*u,bank:52000*u,reserve:55000*u,panic:0,miss:0,index:100};
 c.start=balance(c);
 return c;
}
function balance(c){return c.gov+c.bank+c.reserve+sum(c.hh,h=>h.cash)+sum(c.firms,f=>f.cash-f.debt)}
function world(seed){return {seed,t:0,c:[city(seed,0),city(seed,1)]}}
function pay(a,b,v,reason){
 const x=Math.min(Math.max(0,v),a.cash);
 if(x<=0)return 0;
 a.cash-=x;b.cash+=x;
 if(reason){a.log.push([reason,-x]);b.log.push([reason,x])}
 return x;
}
function prepare(w,c,p){
 const {seed:s,t}=w,{z,hh,firms,u}=c;
 c.imports=0;c.exports=0;c.tax=0;c.spend=0;c.loss=0;c.newDebt=0;c.repaid=0;
 c.open=c.gov;c.openBank=c.bank;c.fxLog=[];
 for(let h of hh){h.log=[];h.income=0;h.wages=0;h.div=0;h.had=h.cash;h.prior=h.job;h.job=-1;h.bought=0}
 // 先保留老职工，再从求职队列补招
 for(let f of firms){
  const {id,g,base,q}=f, gross=q*goods[g][1]*u;
  f.log=[];f.had=f.cash;f.sold=f.rev=f.inputs=f.payroll=f.made=f.capex=f.imp=f.exp=f.interest=f.payout=0;
  f.bad=0;f.credit=(g===2&&p.agLoan?215:p.credit)/100*gross*Math.max(1,f.p/(goods[g][1]*u));
  f.eff=f.productivity*f.equipment*p.tech/100*(g===2?p.harvest/100:g===0?p.energy/100:1);
  const wanted=Math.max(g===2&&p.contract?q*1.19:0,clamp(f.plan*1.12-f.stock*.29,q*.25,q*1.35));
  f.wage=u*Math.max(p.wage,clamp(f.wage/u*.78+(.22*(94+(c.index-100)*.12+(c.employed/10-88||0)*.48)+noise(s,t,id,71)-.5),77,135));
  const laborCost=f.wage/f.eff;
  const mat=sum(Object.entries(goods[g][3]),([k,v])=>v*sum(c.markets[k],a=>a.p)/5);
  const cost=mat+laborCost, pressure=clamp((.43-f.stock/q)*.075,-.06,.046);
  const goal=cost*(1.115+(g===7&&p.medCap?0:p.markup/100))*(1+pressure);
  f.p=clamp(f.p*(.72+pressure*.28)+.28*goal,goods[g][1]*u*.38,goods[g][1]*u*4);
  if(g===2&&p.cap<36)f.p=Math.min(f.p,p.cap*u);
  f.want=Math.min(1.22*base,wanted/f.eff)*clamp(f.p/cost,.58,1);
  const owner=hh[f.owner];if(f.cash<gross*.92&&owner.cash>u*260)pay(owner,f,Math.min(owner.cash-u*260,gross*1.2-f.cash),"股东注资");
  const required=gross*.55+f.want*f.wage+mat*wanted+f.debt*.045;
  const loan=clamp(required-f.cash,0,Math.max(0,Math.min(f.credit-f.debt,c.bank*7-sum(firms,b=>b.debt))));
  if(loan){f.cash+=loan;f.debt+=loan;c.newDebt+=loan;f.log.push(['银行放贷',loan])}
  f.slots=Math.min(Math.floor(f.cash/(f.wage+mat*f.eff*1.15)),Math.floor(f.want+noise(s,t,id,9)));
  f.staff=p.bid?[]:f.staff.slice(0,f.slots);
  for(let i of f.staff)hh[i].job=id;
 }
 let pool=hh.filter(h=>h.job<0).map(h=>[noise(s,t,h.id,16),h]).sort((a,b)=>a[0]-b[0]);
 if(p.train)pool.sort((a,b)=>Number(a[1].prior<0)-Number(b[1].prior<0));
 for(let f of [...firms].sort((a,b)=>b.wage-a.wage)){
  while(pool.length&&f.staff.length<f.slots){
   let h=pool.pop()[1];h.job=f.id;f.staff.push(h.id);
  }
  for(let i of f.staff){
   const h=hh[i],x=pay(f,h,f.wage,'工资 · '+title(f)),tax=x*p.tax/100;
   f.log[f.log.length-1][0]='工资 · 居民 '+String(i+1).padStart(4,'0');
   h.cash-=tax;c.tax+=tax;c.gov+=tax;h.wages=x;h.income=x-tax;h.log.push(['工资税',-tax]);f.payroll+=x;
  }
 }
 c.employed=1000-pool.length;
 for(let h of hh){
  const x=(7+p.grant+(h.job<0?p.benefit:0))*u;
  if(x){h.cash+=x;h.income+=x;c.spend+=x;c.gov-=x;h.log.push([h.job<0?'津贴及补贴':'基础金及补贴',x])}
 }
}
// 同一买单可向多家采购，实际转账以余额和存货为限。
function order(c,b,g,want,budget,offset,industrial){
 let left=want,spent=0;
 const list=c.sorted[g];
 for(let j=0;j<5&&left>1e-7;j++){
  const a=list[j===0?offset:j===offset?0:j];
  const q=Math.min(left,a.stock,(budget-spent)/a.p,b.cash/a.p);
  if(q<1e-8)continue;
  const x=pay(b,a,q*a.p);
  a.stock-=q;a.sold+=q;a.rev+=x;left-=q;spent+=x;
  b.log.push([goods[g][0]+' × '+q.toFixed(2)+' · '+title(a),-x]);
  if(industrial)a.log.push(['供货 · '+title(b),x]);
  else a.retail+=x;
 }
 return [want-left,spent];
}
function produce(w,c,p={}){
 c.sorted=c.markets.map(ms=>[...ms].sort((a,b)=>a.p-b.p));
 for(const f of c.firms)f.retail=0;
 for(let g=0;g<10;g++){
  const recipe=Object.entries(goods[g][3]);if(p.scrap&&g===5)recipe.find(x=>x[0]==='3')[1]=.10;
  const shift=Math.floor(noise(w.seed,w.t,g,34)*5);
  for(let n=0;n<5;n++){
   let f=c.markets[g][(n+shift)%5],q=f.staff.length*f.eff*(.963+.074*noise(w.seed,w.t,f.id,22));
   let maxCost=0;
   for(const [k,v] of recipe){
    q=Math.min(q,sum(c.markets[k],a=>a.stock)/v);
    maxCost+=v*c.sorted[k][4].p;
   }
   if(maxCost>0)q=Math.min(q,f.cash/maxCost);
   for(let [k,v] of recipe)f.inputs+=order(c,f,k,q*v,f.cash,(f.id+w.t)%5,true)[1];
   f.made+=q;f.stock+=q;
  }
 }
}
// 余晖港金库同时持有两币。两地只在交货时结汇，运费归出口商。
function trade(w,p){
 const [a,b]=w.c;
 for(const g of (p.priority?[7,2,3,4,5,6]:[2,3,4,5,6,7])){
  for(const dest of [a,b]){
   const src=dest===a?b:a, rate=dest===a?p.fx:1/p.fx,tariff=(dest===a?(p.waive&&g===7?0:p.tariff):6)/100;
   let room=target[g]*(g===2&&p.boat?100:p.trade)*.003;if(g===2&&p.ban&&src===a)room=0;
   for(const seller of src.sorted[g]){
    for(const buyer of [...dest.sorted[g]].reverse()){
     const ask=seller.p*1.035,cost=ask/rate,full=cost*(1+tariff);
     if(full>=buyer.p*.985)continue;
     let q=Math.min(room,Math.max(0,seller.stock-seller.q*.76),Math.max(0,buyer.q*1.55-buyer.stock),buyer.cash/full,(src.reserve-(src===b&&p.guard?p.floor:0))/ask);
     if(q<1e-6)continue;
     let x=q*cost,y=q*ask,t=x*tariff;
     buyer.stock+=q;buyer.cash-=x+t;buyer.imp+=x+t;buyer.log.push(['进口含税 · '+title(seller),-x-t]);
     seller.stock-=q;seller.cash+=y;seller.rev+=y;seller.exp+=y;seller.sold+=q;seller.log.push(['出口 · '+title(buyer),y]);
     src.reserve-=y;dest.reserve+=x;dest.gov+=t;dest.tax+=t;room-=q;
     dest.imports+=x;src.exports+=y;
     a.fxLog.push({g,into:dest===a,q,silver:dest===a?x:y,chips:dest===a?y:x,tax:dest===a?t:0,seller:seller.id,buyer:buyer.id});
    }
   }
  }
 }
}
function shop(w,c,p){
 const {seed:s,t}=w;
 const queue=c.hh.map(h=>[noise(s,t,h.id,26),h]).sort((a,b)=>a[0]-b[0]);
 if(p.first)queue.sort((a,b)=>a[1].food-b[1].food);
 let missed=0,panic=0,hunger=0,gap=0,desired=0,cons=0,spent=0;
 let prob=clamp(.012+p.rumor/100+p.herd/100*(1.15*c.panic+.8*c.miss),0,.96);
 let position=0;
 for(const [,h] of queue){
  h.position=++position;h.before=h.food;
  h.follow=noise(s,t,h.id,51)<prob;panic+=+h.follow;
  let wallet=Math.min(h.cash,(h.income*.83+h.cash*.107+8*c.u)*(1-p.save/100)*( .9+.2*noise(s,t,h.id,52)));
  for(const g of [2,1,0,8,7,6,5,9]){
   const [name,price,need,,elastic]=goods[g];
   const r=noise(s,t,h.id,80+g);
   let n=r<.27?0:Math.floor(noise(s,t,h.id,121+g)*5);
   const ratio=c.sorted[g][n].p/(price*c.u);
   const demand=(g===9?1+Math.min(8,h.cash/c.u/600):1)*need*Math.pow(ratio,-elastic)*(.81+.38*noise(s,t,h.id,60+g));
   const q=g===2?Math.max(0,(h.follow?3.25:1.18)-h.food):demand;
   const needNow=g===2&&p.limit?Math.min(q,1):q;
   const [qty,x]=order(c,h,g,needNow,g===2?h.cash:wallet,n,false);
   spent+=x;wallet=Math.max(0,wallet-x);
   if(p.coupon&&g===6){const r=Math.min(5,x*.5);h.cash+=r;c.spend+=r;c.gov-=r;p.extra.paid+=r}
   if(g===2){
    desired+=q;h.bought=qty;h.goal=q;h.food+=qty;h.eaten=Math.min(1,h.food);h.empty=c.markets[2].every(a=>a.stock<1e-6);
    if(p.limit)p.extra.denied+=q-needNow;
    if(q-qty>.001)missed++;
    if(h.food<.999)hunger++;
    gap+=Math.max(0,1-h.food);h.food=Math.max(0,h.food-1);
   }
   cons+=qty*price;
  }
 }
 Object.assign(c,{panic:panic/1000,miss:missed/1000,hunger,gap,desired,cons,spent});
}
function invest(c,f,u,normal){
 const gain=f.rev-f.payroll-f.inputs-f.debt*.005-f.imp;
 f.equipment=1+(f.equipment-1)*.96;
 if(gain>0&&f.cash>normal*.9){
  let [q,x]=order(c,f,5,Math.min(gain*.13,normal*.034)/u/12,f.cash,(f.id%5),true);
  f.equipment=Math.min(1.19,f.equipment+.23*q*12*u/normal);f.capex=x;
 }
}
function close(w,c,p){
 const u=c.u;
 for(let f of c.firms){
  const normal=f.q*goods[f.g][1]*u;
  if(f.g===5)continue;
  invest(c,f,u,normal);
 }
 for(let f of c.firms){
  const normal=f.q*goods[f.g][1]*u;
  f.plan=clamp(.69*f.plan+.31*(f.sold+(f.stock<.01?.036*f.q:0)),f.q*.32,f.q*1.27);
  f.interest=Math.min(f.cash,f.debt*p.rate/1200);
  c.bank+=f.interest;f.cash-=f.interest;
  if(p.relief){const rebate=f.interest*.75;f.cash+=rebate;c.spend+=rebate;c.gov-=rebate;p.extra.paid+=rebate}
  const principal=p.grace?0:Math.min(f.debt,Math.max(f.debt*.03,f.debt-f.credit)*.7,f.cash*.2);
  f.cash-=principal;f.debt-=principal;c.repaid+=principal;
  f.net=f.rev-f.payroll-f.inputs-f.interest-f.imp;
  if(f.retail>0)f.log.push(['家庭零售合计',f.retail]);
  f.log.push(['利息与还本',-principal-f.interest]);
  if(f.cash<normal*.075&&f.debt>=f.credit*.95&&f.debt>1){
   f.bad=f.debt*.42;f.debt-=f.bad;c.bank-=f.bad;c.loss+=f.bad;
  }

  f.payout=Math.max(0,Math.min(f.cash-normal*1.5,Math.max(0,f.net-f.capex)*.52+Math.max(0,f.cash-normal*2.05)*.16));
  if(f.payout){
   const tax=f.payout*p.rent/100, after=f.payout-tax;
   c.gov+=tax;c.tax+=tax;f.cash-=f.payout;f.log.push(['分红含税',-f.payout]);
   const shared=f.staff.length?after*p.share/100:0;
   const part=(i,x)=>{const h=c.hh[i];h.cash+=x;h.div+=x;h.income+=x;h.log.push(['分红 · '+title(f),x])};
   part(f.owner,after-shared);if(shared)for(let i of f.staff)part(i,shared/f.staff.length);
  }
  f.stock*=f.g===2?.94:f.g===0||f.g>=8?.84:.97;
 }
 const avg=c.markets.map(fs=>sum(fs,f=>f.p)/5/u);
 const index=sum(goods,(g)=>g[1]*g[2]);
 const lastIndex=c.index;
 c.index=sum(goods.map((g,i)=>avg[i]*g[2]))*100/index;
 const wealth=c.hh.map(h=>h.cash).sort((a,b)=>a-b), total=sum(wealth);
 const gini=total?sum(wealth.map((x,i)=>(2*i-999)*x))/(1000*total):0;
 const output=sum(c.firms,f=>f.made*value[f.g]);
 return {t:w.t,price:avg[2]*u,cpi:c.index,inflation:(c.index/lastIndex-1)*100,job:100-c.employed/10,output,
  grain:sum(c.markets[2],f=>f.stock),want:c.desired,hunger:c.hunger/10,gap:c.gap,panic:c.panic*100,miss:c.miss*100,
  pantry:sum(c.hh,h=>h.food),wage:sum(c.hh,h=>h.wages)/Math.max(c.employed,1),real:sum(c.hh,h=>h.wages)/Math.max(c.employed,1)/c.index*100,
  gini,top:total?sum(wealth.slice(-100))/total*100:0,median:wealth[499],money:total,div:sum(c.hh,h=>h.div),
  credit:sum(c.firms,f=>f.debt),bank:c.bank,bad:c.loss,profit:sum(c.firms,f=>f.net),gov:c.gov,deficit:c.spend-c.tax,
  imports:c.imports,exports:c.exports,trade:c.exports-c.imports,fx:w.c[1].reserve,silver:w.c[0].reserve,
  cons:c.cons,sales:c.spent,invest:sum(c.firms,f=>f.capex),energy:avg[0]*u};
}
function step(w,p){
 w.t++;
 const [a,b]=w.c,base=defaults();

 prepare(w,a,p);prepare(w,b,base);

 produce(w,a,p);produce(w,b);

 trade(w,p);shop(w,a,p);shop(w,b,base);

 return [close(w,a,p),close(w,b,base)];
}
return {goods,target,value,title,knobs,defaults,world,step,balance,sum,noise};
})();

const fields={
 fx:['筹码储备','筹码'],cpi:['物价指数',''],imports:['当月进口','银币'],exports:['当月出口','银币'],trade:['贸易差额','银币']
}
const cache=new Map()
function run(rate,months){
 const id=rate===2?'base':rate+'-'+months
 if(cache.has(id))return cache.get(id)
 const world=Econ.world(2026)
 for(let t=0;t<12;t++)Econ.step(world,Econ.defaults())
 const rows=[]
 for(let t=0;t<6;t++){
   const [port]=Econ.step(world,{...Econ.defaults(),trade:100,fx:t<months?rate:2})
   rows.push(port)
 }
 cache.set(id,rows)
 return rows
}
const fmt=x=>x.toLocaleString('zh-CN',{maximumFractionDigits:1,minimumFractionDigits:1})
return function openPortLab(host){
 host.innerHTML=`<div class="lab-head"><h3>余晖港的半年账本</h3><button type="button" class="lab-reset">恢复初始值</button></div>
 <div class="lab-controls">
 <label>每枚银币兑换<select name="rate">${[1.3,1.6,2,2.3,2.6,2.9,3.2].map(x=>`<option value="${x}" ${x===2.9?'selected':''}>${x.toFixed(1)} 筹码</option>`).join('')}</select></label>
 <label>新汇率维持<select name="life"><option value="1">1 个月</option><option value="3">3 个月</option><option value="6" selected>6 个月</option></select></label>
 <label>观察指标<select name="measure">${Object.entries(fields).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label>
 </div>
 <div class="lab-legend"><span>原汇率 2.0</span><span class="lab-choice"></span></div>
 <div class="lab-plot"></div><div class="lab-result" role="status"></div>
 <details><summary>逐月明细</summary><table><thead><tr><th>月份</th><th>原汇率</th><th>你的方案</th></tr></thead><tbody></tbody></table></details>`
 const at=s=>host.querySelector(s)
 const [rate,life,measure]=host.querySelectorAll('select')
 function draw(){
  const r=Number(rate.value),m=Number(life.value),key=measure.value
  const [name,unit]=fields[key], [a,b]=[run(2,6),run(r,m)].map(row=>row.map(v=>v[key]))
  const low=Math.min(...a,...b),high=Math.max(...a,...b),span=high-low||1
  const y=v=>136-(v-low)*112/span
  const x=i=>84+74*i
  const points=v=>v.map((n,i)=>x(i)+','+y(n)).join(' ')
  const tick=v=>Math.abs(v)>=10000?(v/10000).toFixed(2)+'万':fmt(v)
  const grid=[high,(high+low)/2,low].filter((n,i,arr)=>arr.indexOf(n)===i)
  at('.lab-choice').textContent='新汇率 '+r.toFixed(1)+(m<6?'，第 '+(m+1)+' 月恢复':'，持续半年')
  at('.lab-plot').innerHTML=`<svg viewBox="0 0 480 180" aria-hidden="true">
  ${grid.map(v=>`<path d="M80 ${y(v)}H465" stroke="var(--rule)"/><text x="71" y="${y(v)+5}" text-anchor="end">${tick(v)}</text>`).join('')}
  ${a.map((_,i)=>`<text x="${x(i)}" y="169" text-anchor="middle">${i+1}月</text>`).join('')}
  <polyline fill="none" stroke="var(--accent)" stroke-width="3" points="${points(b)}"/>
  <polyline fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="6 5" points="${points(a)}"/>
  ${b.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--accent)"/>`).join('')}</svg>`
  const diff=b[5]-a[5]
  at('.lab-result').textContent='第 6 月的'+name+'为 '+fmt(b[5])+unit+'，'+(Math.abs(diff)<.05?'与原汇率相同。':'比原汇率'+(diff>0?'高 ':'低 ')+fmt(Math.abs(diff))+unit+'。')
  at('tbody').innerHTML=a.map((v,i)=>`<tr><th>${i+1} 月</th><td>${fmt(v)}</td><td>${fmt(b[i])}</td></tr>`).join('')
  at('summary').textContent='逐月明细'+(unit?'（'+unit+'）':'')
 }
 host.onchange=draw
 at('.lab-reset').onclick=()=>{rate.value='2.9';life.value='6';measure.value='fx';draw()}
 draw()
}
})()

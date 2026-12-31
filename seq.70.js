// Şahdağı arxada quran ardıcıl yükləyici: hər fayl hissə-hissə icra olunur, aralarda səhifə nəfəs alır
(()=>{
let t0=performance.now();const mc=new MessageChannel(),wt=[];mc.port1.onmessage=()=>{t0=performance.now();const r=wt.shift();r&&hw(r)};const hw=r=>{if(performance.now()<Y.hold)setTimeout(hw,50,r);else{t0=performance.now();r()}};
let cn=0;const Y=window.YLD_=()=>(cn++,performance.now()-t0>Y.b);Y.b=14;Y.hold=0;
Y.p=()=>new Promise(r=>{wt.push(r);mc.port2.postMessage(0)});
Y.s=ms=>new Promise(r=>setTimeout(hw,ms,r));
const Q=window.SEQ={q:[],log:[],w(p){p.catch(()=>0);Q.q.push(p)}};
const PF=[["three",63,[]],["world.js#1",37,[]],["world.js#2",22,[]],["world.js#6",265,[]],["world.js#10",86,[]],["world.js#14",1574,[]],["world.js#15",443,[]],["world.js#17",697,[4634,9267,13901,18534,23168,27802,32435,37069,41703,46336,50970,55603,60237,64871,69504,74138,109549,152670,198987,262155]],["world.js#24",1358,[1,3,4,5,7,8,9,10,12,13,14,16,17,18,20,21,22,23,25,39]],["world.js#29",98,[]],["world.js#31",524,[21797,43594,65390,87187,108984,137996,169598,201200,232802,264404,291744,307073,322401,337730,353058,368387,381032,392986,404941,416896]],["world.js#34",30,[]],["world.js#35",34,[]],["world.js#36",68,[]],["world.js#38",419,[8315,16630,24944,33259,41574,51587,62548,73509,84470,95431,106392,117353,126270,134774,143277,151781,160284,168788,177291,181200]],["world.js#39",39,[]],["world.js#41",22,[]],["world.js#44",30,[]],["world.js#45",3307,[56,74,76,79,83,593,1784,3113,4443,5768,5769,5771,5772,5776,5781,5820,6486,7223,7377,14105]],["world.js#47",2280,[57609,100041,119976,131916,143155,164651,191952,225610,263830,301019,353870,404914,442111,478690,506634,532958,570324,669580,775520,822042]],["world.js#48",24,[]],["world.js#50",16,[]],["world.js#53",14,[]],["nav.js#2",26,[]],["nav.js#4",228,[]],["nav.js#6",451,[6306,12611,18917,25309,31941,38573,45206,51838,58471,65103,71644,78182,84720,91258,97796,104334,110690,116948,123206,129464]],["nets.js#1",1022,[14987,22175,27938,33542,36530,39519,42514,45543,48571,54421,64921,75422,102730,141931,181133,211057,238539,266021,280028,293950]],["env.js#2",400,[2,3,5,7,9,1003,2377,3750,5123,6497,7870,9244,10100,10337,10573,10810,11046,11282,11519,11755]],["radio.js",36,[]],["people.js",990,[]],["gear.js",438,[]],["human.js#1",478,[8,15,23,30,38,45,53,60,68,72,73,73,74,74,75,75,76,78,97,117]],["game.js#0",4586,[23544,90071,94601,99132,103662,108193,169927,301099,401357,514576,646578,755592,885087,998134,1123191,1227682,1340369,1437867,1536471,1608814]],["posts",195,[]],["signs",103,[]],["frost",16,[]],["hour",2439,[]],["cells",561,[46,92,138,183,229,275,321,367,413,441,453,465,477,489,501,767,1132,1496,1861,2225]],["trees",29,[]],["frame",15519,[0,25,25,26,26,31,47,66,122,152,153,155,172,173,216,252,319,349,349,680]]];
// [fayl, bölünür, yazı]
const L=[['data.js',0,'Dağın relyefi qurulur'],['three',0],['land.js',0],['furn_d.js',0],['world.js',1],['fx.js',1,'Traslar hamarlanır'],['nav.js',1],['nets.js',1],['tree_d.js',0,'Meşəyə qar yağır'],['env.js',1],['audio.js',0],['radio.js',0],['people.js',0,'Xizəkçilər yamaca çıxır'],['gear.js',0],['anim.js',0],['human.js',1],['moves.js',1],['game.js',1,'Kanatlar işə düşür']];
const FR=async u=>{for(let n=0;;n++)try{const r=await fetch(u);if(r.ok||n>4)return r;throw 0}catch(e){if(n>4)throw e;await Y.s(400*(n+1))}};const NV=['load.js', 'seq.js', 'gar.js', 'gar_w.js', 'world.js', 'fx.js', 'nav.js', 'nets.js', 'env.js', 'audio.js', 'radio.js', 'human.js', 'moves.js', 'game.js'],N=f=>NV.includes(f)?f.replace('.js','.70.js'):f;
Q.T3='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
const add=(a,b)=>new Promise((ok,no)=>{const s=document.createElement('script');
if(a){let n=3;const go=()=>{const s=document.createElement('script');s.async=false;s.src=a;s.onload=()=>ok();s.onerror=()=>n--?setTimeout(go,700*(3-n)):no(new Error('yüklənmədi: '+a));document.head.append(s)};go()}
else{s.textContent=b;document.head.append(s);s.remove();ok()}});
const CU=[0];for(const p of PF)CU.push(CU.at(-1)+p[1]);let ip=0,c0=0,s0=performance.now();Q.ref={T:CU.at(-1),L:4265,m:{"world.js#6":264,"world.js#14":1574,"world.js#15":93,"world.js#17":696,"world.js#24":1357,"world.js#31":524,"world.js#35":60,"world.js#36":68,"world.js#38":418,"world.js#39":90,"world.js#44":90,"world.js#45":3307,"world.js#47":2279,"nav.js#2":41,"nav.js#4":228,"nav.js#6":450,"nets.js#1":1022,"env.js#2":400,"human.js#1":478,"game.js#0":4585}};
Q.f=()=>{if(ip>=PF.length)return 1;const[,w,c]=PF[ip],n=cn-c0,M=c.length;let x;if(M&&c[M-1]>30){let j=0;while(j<M&&c[j]<=n)j++;const a=j?c[j-1]:0;x=j<M?(j+(n-a)/Math.max(1,c[j]-a))/M:1}else x=1-Math.exp(-(performance.now()-s0)/(w+50));return Math.min(1,(CU[ip]+w*Math.min(.97,x))/CU.at(-1))};
// k: hissənin adı, t: ekrandakı yazı
Q.step=(k,t)=>{const i=PF.findIndex((p,j)=>j>=ip&&p[0]==k);if(i>=0)ip=i+1;c0=cn;s0=performance.now();Q.onstep&&Q.onstep(k,cn);window.PRG&&PRG(Q.f(),t)};Q.cn=()=>cn;Q.tk=()=>{cn++};
Q.say=t=>window.PRG&&PRG(-1,t);
const T={};let pr_=0;Q.pre=()=>{if(pr_)return;pr_=1;for(const[f,s]of L){if(s){T[f]=FR(N(f)).then(r=>{if(!r.ok)throw new Error(f+' '+r.status);return r.text()});T[f].catch(()=>0)}
else{const l=document.createElement('link');l.rel='preload';l.as='script';l.href=f=='three'?Q.T3:N(f);document.head.append(l)}}};
Q.late=()=>add('voice.js').catch(e=>console.warn('səslər',e));
Q.run=async()=>{Q.pre();
for(const[f,s,t]of L){
if(t)Q.say(t);
if(!s){const a=performance.now();await add(f=='three'?Q.T3:N(f));Q.log.push([f,performance.now()-a|0]);Q.step(f);await Y.p();continue}
const S=(await T[f]).split('\n//@@\n');let i=0;
for(const c of S){
const a=performance.now();let er=null;const oe=e=>{er=e.error||new Error(e.message)};
addEventListener('error',oe);await add(null,c+'\n//# sourceURL='+f.replace('.js','')+'_'+i+'.js');removeEventListener('error',oe);if(er)throw er;
while(Q.q.length)await Q.q.shift();
const k=f+'#'+i;Q.log.push([k,performance.now()-a|0]);Q.step(k);i++;if(Y())await Y.p()}}};
})();

// Şahdağı arxada quran ardıcıl yükləyici: hər fayl hissə-hissə icra olunur, aralarda səhifə nəfəs alır
(()=>{
let t0=performance.now();const mc=new MessageChannel(),wt=[];mc.port1.onmessage=()=>{t0=performance.now();const r=wt.shift();r&&hw(r)};const hw=r=>{if(performance.now()<Y.hold)setTimeout(hw,50,r);else{t0=performance.now();r()}};
const Y=window.YLD_=()=>performance.now()-t0>Y.b;Y.b=14;Y.hold=0;
Y.p=()=>new Promise(r=>{wt.push(r);mc.port2.postMessage(0)});
Y.s=ms=>new Promise(r=>setTimeout(hw,ms,r));
const Q=window.SEQ={q:[],log:[],w(p){p.catch(()=>0);Q.q.push(p)}};
const WG={"data.js":56,"three":60,"world.js#1":17,"world.js#2":28,"world.js#6":353,"world.js#14":74,"world.js#16":399,"world.js#23":77,"world.js#30":438,"world.js#33":21,"world.js#34":19,"world.js#35":53,"world.js#37":291,"world.js#38":33,"world.js#40":21,"world.js#44":3163,"world.js#46":1895,"world.js#47":20,"world.js#49":19,"fx.js#2":132,"nav.js#2":33,"nav.js#4":147,"nav.js#6":411,"nets.js#1":864,"env.js#1":10,"env.js#2":1876,"human.js#1":411,"game.js#0":3191,"posts":120,"signs":98,"frost":17,"hour":867,"cells":320,"trees":29,"frame":5668};
// [fayl, bölünür, yazı]
const L=[['data.js',0,'Dağın relyefi qurulur'],['three',0],['land.js',0],['furn_d.js',0],['world.js',1],['fx.js',1,'Traslar hamarlanır'],['nav.js',1],['nets.js',1],['tree_d.js',0,'Meşəyə qar yağır'],['env.js',1],['audio.js',0],['radio.js',0],['people.js',0,'Xizəkçilər yamaca çıxır'],['gear.js',0],['anim.js',0],['human.js',1],['moves.js',1],['game.js',1,'Kanatlar işə düşür']];
const FR=async u=>{for(let n=0;;n++)try{const r=await fetch(u);if(r.ok||n>4)return r;throw 0}catch(e){if(n>4)throw e;await Y.s(400*(n+1))}};const NV=['load.js', 'seq.js', 'gar.js', 'gar_w.js', 'world.js', 'fx.js', 'nav.js', 'nets.js', 'env.js', 'audio.js', 'radio.js', 'human.js', 'moves.js', 'game.js'],N=f=>NV.includes(f)?f.replace('.js','.65.js'):f;
Q.T3='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
const add=(a,b)=>new Promise((ok,no)=>{const s=document.createElement('script');
if(a){let n=3;const go=()=>{const s=document.createElement('script');s.async=false;s.src=a;s.onload=()=>ok();s.onerror=()=>n--?setTimeout(go,700*(3-n)):no(new Error('yüklənmədi: '+a));document.head.append(s)};go()}
else{s.textContent=b;document.head.append(s);s.remove();ok()}});
let tot=0,ex=0;for(const k in WG)tot+=WG[k];
// k: hissənin adı, t: ekrandakı yazı
Q.step=(k,t)=>{ex+=WG[k]||0;window.PRG&&PRG(Math.min(1,ex/(tot||1)),t)};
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

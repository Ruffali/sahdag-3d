// Telefon: öz musiqiniz, oyunun radiosu (musiqi yerindəcə yaradılır), canlı radio səhifələri və Şahdağın havası
(()=>{const $=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let A=null,C=null,MB=null,RV=null,NB=null,CP=null,vol=.6,cur=null,tm=0,el=null,srcN=null;const P={},LIST=[];
// ---- səs yolu ----
const ctx=()=>{if(C)return C.state=='suspended'&&C.resume(),C;SND.start();C=SND.ctx;if(!C)return null;MB=C.createGain();MB.gain.value=vol;CP=C.createDynamicsCompressor();CP.threshold.value=-16;CP.ratio.value=3;MB.connect(CP).connect(C.destination);P.an=C.createAnalyser();CP.connect(P.an);
NB=C.createBuffer(1,C.sampleRate,C.sampleRate);{const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const n=C.sampleRate*1.9|0,ir=C.createBuffer(2,n,C.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<n;i++){const t=i/n;l+=((Math.random()*2-1)-l)*(.75-.55*t);d[i]=l*Math.pow(1-t,2.8)}}RV=C.createConvolver();RV.buffer=ir;const g=C.createGain();g.gain.value=.5;RV.connect(g).connect(MB);return C};
// danışıq olanda musiqi özü alçalır
const duck=()=>{if(lv)lv.volume=vol*(C&&SND.sp>C.currentTime?.38:1);if(!C)return;const t=C.currentTime;MB.gain.setTargetAtTime(vol*(SND.sp>t?.38:1),t,.18)};
// ---- alətlər ----
const f=m=>440*2**((m-69)/12),env=(t,a,d,v,r=.02)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(.0001,t+a+r,d);return g},
osc=(T,q,t,l,o,dt=0)=>{const s=C.createOscillator();s.type=T;s.frequency.value=q;s.detune.value=dt;s.connect(o);s.start(t);s.stop(t+l);return s},flt=(T,q,Q=1)=>{const F=C.createBiquadFilter();F.type=T;F.frequency.value=q;F.Q.value=Q;return F},
nz=(t,l,F,v,a=.001,o=MB)=>{const s=C.createBufferSource();s.buffer=NB;s.loop=true;const g=env(t,a,l,v,0);s.connect(F).connect(g).connect(o);s.start(t,Math.random()*.5);s.stop(t+l*6+.05)},
kick=(t,v=.9,p=52)=>{const g=env(t,.002,.11,v,.03),s=osc('sine',p*3,t,.6,g);s.frequency.exponentialRampToValueAtTime(p,t+.07);g.connect(MB)},snare=(t,v=.4)=>{nz(t,.055,flt('bandpass',1900,.6),v);const g=env(t,.001,.05,v*.6);osc('triangle',190,t,.3,g);g.connect(MB)},clap=(t,v=.35)=>{for(const d of[0,.011,.023])nz(t+d,d>.02?.07:.008,flt('bandpass',1500,1.1),v);nz(t+.02,.1,flt('bandpass',1700,.8),v*.3,.001,RV)},hat=(t,v=.12,l=.018)=>nz(t,l,flt('highpass',7600),v),
ep=(m,t,l,v=.16)=>{const F=flt('lowpass',1500),g=env(t,.006,l*.6,v,.05),h=env(t,.002,.09,v*.35);osc('sine',f(m),t,l*3,g);osc('triangle',f(m),t,l*3,g,5);osc('sine',f(m)*4,t,.6,h);h.connect(F);g.connect(F);F.connect(MB);F.connect(RV)},
pad=(ms,t,l,v=.05,q=1100)=>{const F=flt('lowpass',q*.6,.8);F.frequency.linearRampToValueAtTime(q,t+l*.5);F.frequency.linearRampToValueAtTime(q*.6,t+l);const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+l*.25);g.gain.setValueAtTime(v,t+l*.8);g.gain.linearRampToValueAtTime(.0001,t+l*1.15);for(const m of ms)for(const d of[-9,7])osc('sawtooth',f(m),t,l*1.2,g,d);g.connect(F);F.connect(MB);F.connect(RV)},
bass=(m,t,l,v=.3,T='sine',q=500)=>{const F=flt('lowpass',q,1.5),g=env(t,.008,l*.35,v,l*.5);osc(T,f(m),t,l*2.4,g);if(T!='sine')osc('sine',f(m),t,l*2.4,g);g.connect(F).connect(MB)},
lead=(m,t,l,v=.07,q=2400)=>{const F=flt('lowpass',q,2),g=env(t,.004,l*.5,v,.02);osc('sawtooth',f(m),t,l*3,g,4);osc('square',f(m),t,l*3,g,-5);g.connect(F);F.connect(MB);F.connect(RV)};
// tar: dartılmış sim (Karplus-Strong)
const KS={},tar=(m,t,v=.5)=>{const k=Math.round(m*4)/4;let b=KS[k];if(!b){const sr=C.sampleRate,q=f(k),n=sr*1.5|0,N=sr/q,L=Math.floor(N-.5),fr=N-.5-L;b=KS[k]=C.createBuffer(1,n,sr);const d=b.getChannelData(0),r=new Float32Array(L+2);let lp=0;for(let i=0;i<L+2;i++){lp+=.62*((Math.random()*2-1)-lp);r[i]=lp}let p=0,o1=0;const M=L+1;for(let i=0;i<n;i++){const a=r[p%M],c=r[(p+1)%M],y=a*(1-fr)+c*fr,z=.4965*(y+o1);o1=y;r[p%M]=z;d[i]=y*(1-i/n);p++}let mx=0;for(let i=0;i<n;i++)mx=Math.max(mx,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]/=mx||1}
const s=C.createBufferSource(),g=C.createGain(),F=flt('peaking',2300,1);F.gain.value=5;s.buffer=b;g.gain.value=v;s.connect(F).connect(g);g.connect(MB);g.connect(RV);s.start(t)},
dum=(t,v=.7)=>{const g=env(t,.002,.12,v,.02),s=osc('sine',150,t,.6,g);s.frequency.exponentialRampToValueAtTime(84,t+.06);g.connect(MB);nz(t,.012,flt('bandpass',700,1),v*.4)},tek=(t,v=.35)=>{nz(t,.02,flt('bandpass',3100,2.2),v);const g=env(t,.001,.03,v*.5);osc('triangle',420,t,.15,g);g.connect(MB)};
// ---- stansiyalar: 16-lıq addımlar, hər mahnı 48 xanə, sonra yeni tonallıq və yeni melodiya ----
const rn=s=>()=>{s=s*16807%2147483647;return s/2147483647},pk=(r,a)=>a[r()*a.length|0],CH={m7:[0,3,7,10],M7:[0,4,7,11],s:[0,5,7,12],m:[0,3,7,12],M:[0,4,7,12]};
const PRG={lofi:[[[0,'m7'],[8,'M7'],[3,'M7'],[10,'M']],[[0,'m7'],[5,'m7'],[10,'M'],[3,'M7']],[[8,'M7'],[7,'m7'],[0,'m7'],[0,'m7']]],syn:[[[0,'m'],[8,'M'],[3,'M'],[10,'M']],[[0,'m'],[10,'M'],[8,'M'],[7,'m']],[[8,'M'],[10,'M'],[0,'m'],[0,'m']]],hou:[[[0,'m7'],[0,'m7'],[8,'M7'],[10,'M']],[[0,'m7'],[3,'M7'],[5,'m7'],[7,'m7']]]};
const ST=[{k:'lofi',n:'Zirvə Lo-fi',d:'Sakit, dağa baxmaq üçün',b:80},{k:'hou',n:'Şahdağ Dance',d:'Sürətli eniş üçün',b:122},{k:'syn',n:'Gecə Synth',d:'Gecə trası üçün',b:104},{k:'tar',n:'Tar və nağara',d:'Azərbaycan ritmi, 6/8',b:112}];
let S=null;const song=st=>{const r=rn(1+Math.random()*2e9|0);for(let i=0;i<5;i++)r();S={st,r,i:0,t:C.currentTime+.12,key:45+(r()*8|0),pr:st.k=='tar'?null:pk(r,PRG[st.k]),mel:Array.from({length:32},()=>r()),bp:st.b*(1+(r()-.5)*.06)}},
STEP={lofi(q,i,t,d){const b=i>>4,s=i&15,c=q.pr[b&3],ro=q.key+c[0],n=CH[c[1]].map(x=>ro+12+x),dr=b>1&&b%16<14,sw=s&1?d*.22:0;t+=sw;if(s==0){n.forEach((m,j)=>ep(m,t+j*.018,1.5,.13));bass(ro-(ro>50?12:0),t,.9,.34)}if(s==10&&q.mel[b&31]>.35)n.slice(1).forEach(m=>ep(m,t,.5,.08));if(s==7||s==11&&q.mel[(b+9)&31]>.5)bass(ro-(ro>50?12:0),t,.3,.24);if(dr){if(s==0||s==9||s==6&&b&1)kick(t,.75);if(s==4||s==12)snare(t,.26);if(!(s&1)||q.mel[s]>.8)hat(t,s&2?.075:.05)}if(b%8>3&&!(s&1)&&q.mel[(b*3+s)&31]>.62)ep(ro+24+[0,3,5,7,10,12][q.mel[(b+s)&31]*6|0],t,.6,.1);if(q.mel[(i*7)&31]>.86)nz(t+Math.random()*d,.002,flt('highpass',3000),.05)},
hou(q,i,t,d){const b=i>>4,s=i&15,c=q.pr[b&3],ro=q.key+c[0],n=CH[c[1]].map(x=>ro+12+x),br=b%24>=16&&b%24<20,on=b>1;if(!br&&s%4==0)kick(t,.95,50);if(on&&!br){if(s==4||s==12)clap(t,.3);if(s%4==2)hat(t,.17,.05);if(s&1)hat(t,.05)}if(s==0||s==3||s==6||s==10||s==13&&b&1)if(b>3||br)n.forEach(m=>lead(m,t,.16,.034,br?1000:1900));if(on&&!br&&[2,3,6,7,10,11,14].includes(s))bass(ro-(ro>48?12:0),t,.13,.3,'sawtooth',520);if(s==0&&(br||b%8>3))pad(n,t,d*16,.026,br?2400:1300);if(b%16>7&&!(s&1)&&q.mel[(b%4*8+s/2)&31]>.5)lead(ro+24+[0,3,7,10,12][q.mel[(s+b%2*5)&31]*5|0],t,.12,.055,3200);if(b%24==19&&s>7)snare(t,.08+s*.012)},
syn(q,i,t,d){const b=i>>4,s=i&15,c=q.pr[b&3],ro=q.key+c[0],n=CH[c[1]].map(x=>ro+12+x),br=b%24>19;if(s==0)pad(n,t,d*16,.05,1500);if(!(s&1)&&b>1)bass(ro-(ro>48?12:0),t,.16,.26,'sawtooth',620);if(b>3&&!br){if(s==0||s==8||s==11&&b&1)kick(t,.9);if(s==4||s==12){snare(t,.34);clap(t,.14)}if(!(s&1))hat(t,s%4?.09:.05)}lead(n[[0,1,2,3,2,1,3,2][s&7]]+12,t,.11,b>1?.036:.022,1500+900*Math.sin(b*.6));if(b%16>7&&s%4==0&&q.mel[(b%4*4+s/4)&31]>.3)lead(ro+24+[0,3,5,7,10,12][q.mel[(b%8*4+s/4)&31]*6|0],t,.42,.07,2600)},
// Şur ladına yaxın pillələr: ikinci pillə dörddəbir ton alçaqdır
tar(q,i,t,d){const b=i/12|0,s=i%12,SC=[0,1.5,3,5,7,8,10,12,13.5,15,17],k=q.key+7;if(b>1){if(s==0)dum(t,.75);if(s==6)dum(t,.5);if(s==3||s==4||s==9||s==10&&b&1)tek(t,s==9?.34:.2);if(b%4==3&&s>8)tek(t,.24)}if(s==0||s==6){tar(k-12,t,.34);tar(k-5,t+.012,.2)}const ph=b%8,a=q.mel[(ph*5+s)&31];q.pos??=4;const go=s%3==0||s%3==2&&a>.55||s%3==1&&a>.82;if(b>0&&go){const tg=ph<3?4:ph<6?7:ph==6?3:0;q.pos=Math.max(0,Math.min(10,q.pos+(a<.42?-1:a<.8?1:a<.9?2:-2)+Math.sign(tg-q.pos)*(a>.6?1:0)));if(ph==7&&s>5)q.pos=0;const m=k+12+SC[q.pos];if(ph==7&&s==6||a>.93)for(let j=0;j<6;j++)tar(m,t+j*d*.5,.42-.03*j);else tar(m,t,.5)}if(b%8==0&&s==0&&b>0)pad([k,k+7],t,d*48,.022,700)}};
const tick=()=>{duck();if(ps||!S||!cur||cur.t!='st')return;const d=S.st.k=='tar'?60/S.bp/3:60/S.bp/4,n=S.st.k=='tar'?12:16,ah=document.hidden?1.7:.5;if(S.t<C.currentTime-.2)S.t=C.currentTime+.05;while(S.t<C.currentTime+ah){STEP[S.st.k](S,S.i,S.t,d);S.t+=d;if(++S.i>=n*48){song(S.st);S.t+=.8}}};
// ---- öz musiqiniz: bu brauzerdə saxlanır, heç yerə göndərilmir ----
const DB=()=>new Promise(r=>{try{const q=indexedDB.open('sahdag3d',1);q.onupgradeneeded=()=>q.result.createObjectStore('mus',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}}),tx=async(m,fn)=>{const d=await DB();if(!d)return null;return new Promise(r=>{try{const t=d.transaction('mus',m),q=fn(t.objectStore('mus'));t.oncomplete=()=>r(q&&q.result);t.onerror=t.onabort=()=>r(null)}catch(e){r(null)}})};
const load=async()=>{const a=await tx('readonly',s=>s.getAll());if(a)for(const x of a.sort((p,q)=>p.id-q.id))if(!LIST.some(y=>y.id==x.id))LIST.push(x);draw()},
add=async fs=>{let n=0;for(const F of fs){if(!/^audio\//.test(F.type)&&!/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(F.name))continue;const o={id:Date.now()+n++,n:F.name.replace(/\.[^.]+$/,''),b:F};LIST.push(o);tx('readwrite',s=>s.put(o))}if(!n){note('Bu fayl musiqi deyil. MP3, M4A, OGG, WAV və ya FLAC seçin.');return}note('');draw();play({t:'my',i:LIST.length-n})},
rem=i=>{const o=LIST[i];LIST.splice(i,1);tx('readwrite',s=>s.delete(o.id));if(cur&&cur.t=='my'){if(cur.i==i)stop();else if(cur.i>i)cur.i--}draw()};
let gi=3;const NM0=()=>LOC?LV[ri][0]:ST[gi].n;let msg='',url=null,dec=null,ps=0,pt=0,db=null,d0=0,dO=0;const note=t=>{msg=t;draw()};
const stop=()=>{ps=0;db=null;cur=null;S=null;lvStop();if(el){el.pause()}if(dec){try{dec.stop()}catch(e){}dec=null}mute();draw()};
// çalınan notlar yumşaq kəsilir
const mute=()=>{if(MB){const o=MB;o.gain.setTargetAtTime(0,C.currentTime,.05);const nw=C.createGain();nw.gain.value=vol;setTimeout(()=>{try{o.disconnect()}catch(e){}},400);MB=nw;MB.connect(CP);const g=C.createGain();g.gain.value=.5;RV.disconnect();RV.connect(g).connect(MB);if(srcN){srcN.disconnect();srcN.connect(MB)}}};
const dgo=at=>{const d=dec=C.createBufferSource();d.buffer=db;d.connect(MB);d.onended=()=>{if(dec==d&&cur&&cur.t=='my')nx(1)};d.start(0,at);d0=C.currentTime;dO=at};
// pauza: canlı radio 20 saniyədən sonra əlaqəni bağlayır, davam edəndə canlı yayıma qayıdır; mahnı və oyunun musiqisi qaldığı yerdən davam edir
const pause=()=>{if(!cur||ps)return;ps=1;const n=++pt;if(cur.t=='lv'){lv&&lv.pause();setTimeout(()=>{if(ps&&pt==n)lvStop()},20000)}else if(cur.t=='my'){el&&el.pause();if(dec){dO+=C.currentTime-d0;const d=dec;dec=null;try{d.stop()}catch(e){}}}else if(S){const d=S.st.k=='tar'?60/S.bp/3:60/S.bp/4;S.i=Math.max(0,S.i-Math.max(0,Math.ceil((S.t-C.currentTime)/d)));mute()}if(A){A.store.rOn=0;A.save()}draw()},
resume=()=>{if(!cur||!ps)return;ps=0;pt++;ctx();if(cur.t=='lv'){if(lv&&lv.readyState>1){const a=lv;a.play().catch(()=>{if(lv==a){lvStop();lvPlay(cur.i)}})}else{lvStop();dr=0;lvPlay(cur.i)}}else if(cur.t=='my'){if(db)dgo(dO%db.duration);else if(el)el.play().catch(()=>{})}else if(S)S.t=C.currentTime+.06;tick();if(A){A.store.rOn=1;A.save()}draw()};
const off=()=>{if(A){A.store.rOn=0;A.save()}stop()},play=(c,D=0)=>{if(!ctx()){note('Səs açılmadı. Bir də basın.');return}dr=D;stop();msg='';cur=c;if(c.t=='lv'){ri=c.i;if(A)A.store.ri=ri;lvPlay(c.i)}else if(c.t=='st'){gi=c.i;if(A)A.store.gi=gi;song(ST[c.i])}else{const o=LIST[c.i];if(!o){cur=null;return}if(!el){el=new Audio();el.onended=()=>nx(1);srcN=C.createMediaElementSource(el);srcN.connect(MB)}if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(o.b);el.src=url;const id=o.id;el.play().catch(async()=>{if(ps||!cur||cur.t!='my'||!LIST[cur.i]||LIST[cur.i].id!=id)return;try{const b=await C.decodeAudioData(await o.b.arrayBuffer());if(!cur||!LIST[cur.i]||LIST[cur.i].id!=id)return;db=b;dO=0;if(!ps)dgo(0)}catch(e){note('«'+o.n+'» oxunmadı. Başqa formatda yoxlayın.')}})}clearInterval(tm);tm=setInterval(tick,110);tick();if(A){A.store.ph={t:c.t,i:c.i};A.store.rOn=1;A.save()}draw()},
nx=d=>{tr=0;const D=d<0?-1:1;if(!LOC&&(!cur||cur.t!='my')){gi=(gi+(d||0)+ST.length)%ST.length;A.store.gi=gi;play({t:'st',i:gi});return}if(!cur||cur.t=='st'){const n=LV.length;if(cur)stop();ri=(ri+(d||0)+n)%n;A.store.ri=ri;A.save();play({t:'lv',i:ri},D);return}const n=cur.t=='st'?ST.length:cur.t=='lv'?LV.length:LIST.length;play({t:cur.t,i:(cur.i+d+n)%n},D)};
// ---- Azərbaycan radiolarının canlı axınları. [ad, izah, axın, səhifə] ----
const LOC=/^(localhost|127\.0\.0\.1|\[::1\])$|\.github\.io$/.test(location.hostname)&&!/kenar/.test(location.search);
const LV=[['Araz FM','103.3','https://s14.myradiostream.com/30454/listen.mp3'],
['Avto FM','Sürücülər üçün','http://5.191.241.101:8000/avtofm'],
['106 FM','Musiqi','https://audiostr.atv.az/106fm'],
['106.3 FM','Musiqi','https://audiostr.atv.az/106.3fm'],
['Media FM','105.5','https://icecast.livetv.az/mediafm'],
['Xəzər FM','103.0','https://s40.myradiostream.com/22546/listen.mp3'],
['Yurd FM','90.7','https://icecast.livetv.az/yurdfm'],
['Enerji FM','101.1','https://icecast.livetv.az/antennfm'],
['ASAN Radio','Musiqi və xəbər','https://play.asanradio.az/'],
['Real FM','107.0','http://94.20.137.130:8995/realfm'],
['Dalğa FM','92.5','https://live.dinle.az/dalgafm'],
['Planet FM','88.7','https://live.dinle.az/planetfm'],
['İctimai Radio','90.0','https://stream.itv.az/rtmp:/radio/playlist.m3u8','https://90fm.az/'],
['Sağlam Radio','93.0','https://s24.myradiostream.com/:17446/listen.mp3'],
['Kəpəz FM','Gəncə','http://85.132.78.122:3344/now'],
['Baku Hit FM','Hitlər','https://stream.bakuradioalliance.az/hitfm'],
['Baku Retro FM','Retro','https://stream.bakuradioalliance.az/retrofm'],
['Baku Jazz Radio','Caz','https://a9.asurahosting.com/listen/bakujazzredio/radio.mp3'],
['Media FM Muğam','Muğam','https://icecast.livetv.az/mediamugam'],
['Media FM Caz','Caz','https://icecast.livetv.az/mediajazz'],
['Media FM Relax','Sakit','https://icecast.livetv.az/mediarelax'],
['Naz Radio','İnternet radiosu','https://s2.myradiostream.com/5286/listen.mp3'],
['Best FM','İnternet radiosu','https://radyo.radyoimza.com:8012/stream'],
['AutoLife Radio','İnternet radiosu','https://radio.autoliferadio.com:8005/radio'],
['Vintage Radio','Köhnə mahnılar','https://trucker.autoliferadio.com:1045/stream'],
['Day.Az Radio','İnternet radiosu','https://radio.day.az:9443/aac128'],
['Anti Radio','İnternet radiosu','https://stream.antiradio.net/listen/anti_radio/mp3'],
['Yalnız FM','İnternet radiosu','https://listen.radioking.com/radio/103396/stream/142219'],
['Radio YSF','İnternet radiosu','https://icecast.livetv.az/yusif'],
['Sən Günəşsən','İnternet radiosu','https://a5.asurahosting.com:6560/radio.mp3'],
['Qəbələ Radio','Qəbələ','https://a5.asurahosting.com:8040/radio.mp3'],
['Ağdam Radio','Ağdam','https://a2.asurahosting.com:6650/radio.mp3'],
['Uşaqlar Radio','Uşaqlar üçün','https://a2.asurahosting.com:7660/radio.mp3'],
['Araz Market Radio','Mağaza radiosu','http://5.191.241.101:8000/arazmarket'],
['Bravo Radio','Mağaza radiosu','http://5.191.241.101:8000/bravo'],
['Rahat Market Radio','Mağaza radiosu','http://5.191.241.101:8000/rahatmarket'],
['Space FM','104.0','https://stream.surfernetwork.com/rxzd8t0l1ivvv']].filter(s=>location.protocol!='https:'||!LOC||/^https/.test(s[2]));
// claude.ai səhifəsi kənar səsi bağlayır; öz kompüterdən açılan surətdə radio oyunun içində çalır
let lv=null,hl=null,dr=0,tr=0,ri=0;
const lvStop=()=>{if(hl){hl.destroy();hl=null}if(lv){lv.onerror=lv.onplaying=null;lv.pause();lv.removeAttribute('src');lv.load();lv=null}},
lvPlay=async i=>{const s=LV[i],a=lv=new Audio();a.volume=vol;let bad=0;const er=()=>{if(lv!=a||bad)return;if(ps){lvStop();return}bad=1;const D=dr;stop();if(D&&tr<6){tr++;play({t:'lv',i:(i+D+LV.length)%LV.length},D);return}note('«'+s[0]+'» indi cavab vermir. Başqa radio seçin.')};
a.onerror=er;a.onplaying=()=>{if(lv==a){tr=0;draw()}};
if(/m3u8/.test(s[2])&&!a.canPlayType('application/vnd.apple.mpegurl')){if(!window.Hls)await new Promise(r=>{const e=document.createElement('script');e.src='https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';e.onload=e.onerror=r;document.head.append(e)});if(lv!=a)return;if(!window.Hls)return er();hl=new Hls;hl.on(Hls.Events.ERROR,(e,d)=>d.fatal&&er());hl.loadSource(s[2]);hl.attachMedia(a)}else a.src=s[2];
a.play().catch(e=>{if(e.name=='NotAllowedError'){if(lv==a){stop();note('Səs açılmadı. Bir də basın.')}}else if(e.name!='AbortError')er()});
setTimeout(()=>{if(lv==a&&!ps&&a.readyState<2)er()},dr?8000:15000)};
// ---- görünüş ----
let box=null,tab='rad',body=null,now=null;const btn=(t,fn,c)=>{const b=$('button',c||'',t);b.onclick=e=>{b.blur();fn(e)};return b};
let chp=null;const run=()=>!!cur&&!ps,HOLD=()=>{if(cur)pause()};
// ekrandakı radio zolağı: stansiyanın adı və üç düymə
const chip=()=>{if(!chp){const h=document.getElementById('hud');if(!h)return;chp=$('div');chp.id='rdo';const t=$('div','rn');t.append($('i'),$('b'),$('small'));const r=$('div','rb');for(const[a,k,n,s]of[['p','J','Əvvəlki','‹'],['o','L','','■'],['n','K','Növbəti','›']]){const b=btn('',()=>a=='o'?P.tog():nx(a=='p'?-1:1));b.dataset.a=a;b.append($('kbd','',k),$('span','',n),$('em','',s));r.append(b)}t.onclick=()=>P.open(null,'rad');t.title='Bütün radiolar';chp.append(t,r);h.append(chp)}
const on=!!cur,o=chp.querySelector('[data-a=o]');chp.classList.toggle('on',on&&!ps&&(cur.t!='lv'||lv&&lv.readyState>2));chp.querySelector('b').textContent=on?P.nm():NM0();chp.querySelector('small').textContent=!on?'Söndürülüb':ps?'Saxlanılıb':cur.t=='lv'?lv&&lv.readyState>2?LV[cur.i][1]:'Qoşulur…':cur.t=='st'?'Oyunun musiqisi':'Musiqiniz';
o.querySelector('span').textContent=run()?'Saxla':'Dinlə';o.querySelector('em').textContent=run()?'❚❚':'▶';for(const[a,n]of[['p','Əvvəlki radio'],['o',run()?'Radionu saxla':(on?P.nm():NM0())+' dinlə'],['n','Növbəti radio']])chp.querySelector('[data-a='+a+']').setAttribute('aria-label',n)};
const draw=()=>{chip();P.hk&&P.hk(NM0(),run(),!!cur);if(!box||box.hidden)return;for(const b of box.querySelectorAll('[data-pt]'))b.setAttribute('aria-pressed',b.dataset.pt==tab);const sT=body.scrollTop;setTimeout(()=>body.scrollTop=sT);body.textContent='';
if(tab=='my'){const l=$('label','up','Musiqi faylı əlavə et'),i=document.createElement('input');i.type='file';i.multiple=true;i.accept='audio/*,.mp3,.m4a,.aac,.ogg,.opus,.wav,.flac';i.onchange=()=>{add([...i.files]);i.value=''};l.append(i);body.append(l);if(msg)body.append($('p','er',msg));if(!LIST.length)body.append($('p','em','Əlavə etdiyiniz mahnılar yalnız bu cihazda saxlanılır.'));LIST.forEach((o,j)=>{const r=$('div','tr'),a=cur&&cur.t=='my'&&cur.i==j,b=btn(o.n+(a&&ps?' (saxlanılıb)':''),()=>a?P.tog():play({t:'my',i:j}));b.setAttribute('aria-pressed',!!a);r.append(b,btn('Sil',()=>rem(j),'dl'));body.append(r)})}
else if(tab=='rad'){if(msg)body.append($('p','er',msg));if(LOC)body.append($('h4','','Azərbaycan radioları'));else{body.append($('p','em','Claude səhifəsi canlı radio yayımını bağlayır, ona görə burada oyunun öz musiqisi çalır. Canlı Azərbaycan radiolarını oyunun içində dinləmək üçün oyunu bu ünvanda açın:'));const a=$('a','gh','Oyunu canlı radio ilə aç');a.href='https://ruffali.github.io/sahdag-3d/';a.target='_blank';a.rel='noopener';a.onclick=()=>{if(run())pause()};body.append(a)}
const g=$('div','rl');if(LOC)LV.forEach((s,j)=>{const a=cur&&cur.t=='lv'&&cur.i==j,b=btn('',()=>a?P.tog():play({t:'lv',i:j}));b.append($('b','',s[0]),$('small','',a?ps?'Saxlanılıb':lv&&lv.readyState>2?'Çalır':'Qoşulur…':s[1]));b.setAttribute('aria-pressed',!!a);g.append(b)});if(LOC)body.append(g);
body.append($('h4','','Oyunun musiqisi'));ST.forEach((s,j)=>{const a=cur&&cur.t=='st'&&cur.i==j,b=btn('',()=>a?P.tog():play({t:'st',i:j}),'sta');b.append($('b','',s.n),$('small','',a?ps?'Saxlanılıb':'Çalır':s.d));b.setAttribute('aria-pressed',!!a);body.append(b)})}
else if(A&&A.wx)A.wx(body);
now.querySelector('b').textContent=cur?cur.t=='st'?ST[cur.i].n:cur.t=='lv'?LV[cur.i][0]:LIST[cur.i]?.n||'':NM0();{const p=now.querySelector('.pp'),o=now.querySelector('.of'),r=run();p.disabled=r;o.disabled=!r;p.classList.toggle('hot',!r);o.classList.toggle('hot',r)}};
P.init=a=>{A=a;const cl_=btn('Bağla',()=>P.open(0),'cl');cl_.append($('kbd','','B'));ri=(a.store.ri|0)%LV.length;gi=(a.store.gi??3)%ST.length;vol=a.store.mv??.6;box=$('div','p');box.id='phone';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Telefon');const h=$('header');h.append($('h2','','Radio və hava'),cl_);const s=$('div','seg');for(const[k,n]of[['rad','Radio'],['my','Musiqim'],['wx','Hava']]){const b=btn(n,()=>{tab=k;draw()});b.dataset.pt=k;s.append(b)}body=$('div','bd');now=$('div','nw');const v=document.createElement('input');v.type='range';v.min=0;v.max=1;v.step=.05;v.value=vol;v.setAttribute('aria-label','Musiqinin səsi');v.oninput=()=>{vol=+v.value;a.store.mv=vol;a.save();duck()};v.onchange=()=>v.blur();const c=$('div','ct');{const p=btn('Dinlə',()=>{if(!run())P.tog()},'pp'),o=btn('Saxla',HOLD,'of');p.prepend($('i','ip'));o.prepend($('i','is'));p.append($('kbd','','L'));o.append($('kbd','','L'));c.append(p,o,btn('Əvvəlki',()=>nx(-1)),btn('Növbəti',()=>nx(1)))}now.append($('b','','Musiqi yoxdur'),c,v);box.append(h,s,body,now);document.body.append(box);chip();load()};
P.open=(v,t)=>{if(!box)return;const w=v==null?box.hidden:!!v;if(t)tab=t;box.hidden=!w;draw();A&&A.vis&&A.vis(w)};P.vis=()=>!!box&&!box.hidden;P.nm=()=>!cur?'':cur.t=='lv'?LV[cur.i][0]:cur.t=='st'?ST[cur.i].n:LIST[cur.i]?.n||'';P.pause=pause;P.resume=resume;P.tog=()=>{if(cur)ps?resume():pause();else nx(0)};P.auto=()=>{if(cur||!A||A.store.rOn===0)return;const l=A.store.ph;if(l&&l.t=='my'&&LIST[l.i])play(l,1);else if(LOC)play({t:'lv',i:ri},1);else play({t:'st',i:gi});if(cur&&A.say)A.say('Radio: '+P.nm()+(matchMedia('(pointer:coarse)').matches?'. Dəyişmək və saxlamaq üçün «Radio» düyməsinə toxunun.':'. L radionu saxlayır, J və K kanalı dəyişir.'))};P.LV=LV;P.off=off;P.live=()=>lv;P.draw=draw;P.play=play;P.stop=stop;P.add=add;P.next=nx;P.LIST=LIST;P.ST=ST;Object.defineProperty(P,'cur',{get:()=>cur});Object.defineProperty(P,'ps',{get:()=>ps});try{const m=navigator.mediaSession;m.setActionHandler('pause',()=>pause());m.setActionHandler('play',()=>resume());m.setActionHandler('nexttrack',()=>nx(1));m.setActionHandler('previoustrack',()=>nx(-1))}catch(e){}window.PHONE=P;P.LOC=LOC;
P.early=()=>{if(cur||!LOC)return;let s={};try{s=JSON.parse(localStorage.getItem('sahdag3d3')||'{}')||{}}catch(e){}if(s.rOn===0||s.ph&&s.ph.t=='my'){P.el=1;return}if(!A){ri=(s.ri|0)%LV.length;vol=s.mv??.6}P.el=1;play({t:'lv',i:ri},1)};
if(LOC){if(navigator.userActivation&&navigator.userActivation.hasBeenActive)setTimeout(P.early,50);else{const f=e=>{if(e.key=='Escape')return;removeEventListener('pointerup',f,true);removeEventListener('keydown',f,true);setTimeout(P.early,30)};addEventListener('pointerup',f,true);addEventListener('keydown',f,true)}}
})();
// ---- v55: yarımdairə spidometr, cihaz kimi göstəricilər, tras nişanı ----
(()=>{const $=i=>document.getElementById(i),TAU=Math.PI*2,MX=120,A0=1.36,R=116,W=156,H=264,ang=v=>A0-Math.min(1,v/MX)*2*A0;
let cx=null,dpr=0,cur=0,top=0,last=-1,ph=0,pt=[],G1=null,wm=null;
const init=()=>{const c=$('spc');if(!c)return 0;const d=Math.min(2,Math.max(1,devicePixelRatio||1));if(cx&&d==dpr)return 1;dpr=d;c.width=W*d;c.height=H*d;cx=c.getContext('2d');
// rəng sürətlə dəyişir: buz mavisi, ağ, kəhrəba, qırmızı
const y0=H/2+R,y1=H/2-R;G1=cx.createLinearGradient(0,y0,0,y1);G1.addColorStop(0,'#7fd0ff');G1.addColorStop(.34,'#e9f7ff');G1.addColorStop(.6,'#ffd45e');G1.addColorStop(.82,'#ff7a2e');G1.addColorStop(1,'#ff2f3d');last=-1;return 1};
const arc=(a,b,w,s,al,r=R)=>{cx.globalAlpha=al;cx.lineWidth=w;cx.strokeStyle=s;cx.beginPath();cx.arc(0,H/2,r,a,b,true);cx.stroke()};
const spd=(dt,v)=>{if(!init())return;cur+=(v-cur)*Math.min(1,dt*9);if(v<.3&&cur<.3)cur=0;if(cur>top)top=cur;ph+=dt;const f=Math.min(1,cur/MX);
// oxun ucundan qar tozu qopur
if(cur>14&&pt.length<34&&Math.random()<dt*(8+60*f)){const a=ang(cur),t=a+Math.PI/2;pt.push([Math.cos(a)*(R+2),Math.sin(a)*(R+2),Math.cos(t)*(20+70*f)+Math.cos(a)*(8+Math.random()*26),Math.sin(t)*(20+70*f)+Math.sin(a)*(8+Math.random()*26),.5+Math.random()*.4,.7+Math.random()*1.3])}
if(!pt.length&&Math.abs(cur-last)<.05)return;last=cur;const g=cx;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.lineCap='butt';
arc(A0,-A0,3,'#fff',.26);const a=ang(cur);
for(let i=0;i<=MX;i+=5){const M=i%20==0,q=ang(i),on=i<=cur+.5,c=Math.cos(q),s=Math.sin(q),r0=R-8,r1=r0-(M?11:5);g.globalAlpha=on?1:.42;g.strokeStyle='#fff';g.lineWidth=M?2:1.2;g.beginPath();g.moveTo(c*r0,H/2+s*r0);g.lineTo(c*r1,H/2+s*r1);g.stroke();if(i%40==0){g.font='600 10.5px Montserrat,"Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.globalAlpha=on?.95:.6;g.fillText(i,c*(r1-11),H/2+s*(r1-11))}}
if(cur>.4){const p=1+(cur>75?.22*Math.sin(ph*9)*(f-.5)*2:0);g.lineCap='round';arc(A0,a,26*p,G1,.07+.08*f);arc(A0,a,14*p,G1,.16+.14*f);arc(A0,a,5,G1,1);
const c=Math.cos(a),s=Math.sin(a),x=c*R,y=H/2+s*R;
// ox: nazik, ucu parlaq
g.globalAlpha=.95;g.fillStyle='#fff';g.beginPath();g.moveTo(c*(R-2),H/2+s*(R-2));g.lineTo(c*66-s*2.6,H/2+s*66+c*2.6);g.lineTo(c*66+s*2.6,H/2+s*66-c*2.6);g.closePath();g.fill();
const q=g.createRadialGradient(x,y,0,x,y,15+9*f);q.addColorStop(0,'#fff');q.addColorStop(.3,'rgba(255,255,255,.65)');q.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=.9;g.fillStyle=q;g.beginPath();g.arc(x,y,15+9*f,0,TAU);g.fill()}
// bu enişin ən yüksək sürəti
if(top>12&&top-cur>2){const q=ang(top),c=Math.cos(q),s=Math.sin(q);g.globalAlpha=.95;g.fillStyle='#ffd45e';g.beginPath();g.moveTo(c*(R+3),H/2+s*(R+3));g.lineTo(c*(R+12)-s*4.5,H/2+s*(R+12)+c*4.5);g.lineTo(c*(R+12)+s*4.5,H/2+s*(R+12)-c*4.5);g.closePath();g.fill()}
g.fillStyle='#fff';for(const p of pt){p[4]-=dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;p[3]+=30*dt;if(p[4]>0){g.globalAlpha=Math.min(1,p[4]*2.2);g.beginPath();g.arc(p[0],H/2+p[1],p[5],0,TAU);g.fill()}}pt=pt.filter(p=>p[4]>0);g.globalAlpha=1};
// ---- hava nişanları ----
const S=x=>`<svg viewBox="0 0 24 24">${x}</svg>`,CL='<path class="f" d="M7 16.500h10a3.800 3.800 0 0 0 .4-7.600 5.600 5.600 0 0 0-10.700-.9A4.300 4.300 0 0 0 7 16.500z"/>',CU='<path class="f" d="M7 13.500h10a3.600 3.600 0 0 0 .4-7.200 5.400 5.400 0 0 0-10.300-.8A4 4 0 0 0 7 13.500z"/>',FL=(a,c)=>a.map(([x,y])=>`<path class="${c||'c'}" d="M${x-1.6} ${y}h3.200M${x} ${y-1.6}v3.200"/>`).join('');
const WXI={gun:S('<g class="y"><circle cx="12" cy="12" r="4.300"/><path d="M12 2.800v2.400M12 18.800v2.400M2.800 12h2.400M18.800 12h2.400M5.500 5.500l1.700 1.700M16.800 16.800l1.700 1.700M5.500 18.500l1.700-1.700M16.800 7.200l1.700-1.700"/></g>'),ay:S('<path class="f" d="M19.500 14.200A8 8 0 1 1 10 4.500a6.500 6.500 0 0 0 9.500 9.700z"/>'),bul:S(CL),qar:S(CU+FL([[7.500,18],[12.500,20.500],[17,17.500]])),cov:S(CU+FL([[6,18],[11,17.500],[15.500,20]])+'<path class="c" d="M3 21.500h7M17 17h4.500"/>'),dum:S('<path d="M4 8h13M7 12h13M4 16h11M9 20h9"/>'),kul:S('<path d="M3 9h11.500a2.700 2.700 0 1 0-2.500-3.700M3 13h15.500a2.700 2.700 0 1 1-2.500 3.700M3 17h8"/>'),sax:S('<g class="c"><path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.800 4.500 12 6.700l2.200-2.200M9.800 19.500l2.200-2.200 2.200 2.200"/></g>'),yag:S(CU+'<path class="c" d="M8 17l-1 3.500M12.500 17l-1 3.500M17 17l-1 3.500"/>'),yas:S(CU+FL([[12.500,19]])+'<path class="c" d="M7.500 17l-1 3.500M18 17l-1 3.500"/>'),dol:S(CU+'<g class="c"><circle cx="7.500" cy="18" r="1.200"/><circle cx="12.500" cy="20.500" r="1.200"/><circle cx="17" cy="17.500" r="1.200"/></g>'),tuf:S(CU+'<path class="y" d="M12.800 14.500 9.800 18.500h3.400L11.500 22"/>')};
const RD=[[3,30],[13,20],[19,23],[36,4]],LN=RD.slice(1).map((p,i)=>Math.hypot(p[0]-RD[i][0],p[1]-RD[i][1])),LT=LN.reduce((a,b)=>a+b);
let wk='',al=-1,ck='',sn='',sT=0,xT=0,xl='',wmO=0;const nw=()=>performance.now();
const DF={b:'Göy tras',r:'Qırmızı tras',k:'Qara tras',g:'Yaşıl tras'};
const HU=window.HU={spd,get top(){return top},rst(){top=0;cur=0;last=-1},
ins(o){if(o.wx!=wk){wk=o.wx;$('wxi').innerHTML=WXI[wk]||WXI.bul;$('wxi').parentNode.title='Hava: '+o.wn}
const q=Math.max(0,Math.min(1,(o.y-1350)/1200));if(Math.abs(q-al)>.004){al=q;let d=q*LT,i=0;while(i<LN.length-1&&d>LN[i])d-=LN[i++];const f=Math.min(1,d/LN[i]),x=RD[i][0]+(RD[i+1][0]-RD[i][0])*f,y=RD[i][1]+(RD[i+1][1]-RD[i][1])*f,e=$('ald');e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`)}
if(o.clk!=ck){ck=o.clk;const[h,m]=ck.split(':').map(Number);$('ch').setAttribute('transform',`rotate(${h%12*30+m/2} 12 12)`);$('cm').setAttribute('transform',`rotate(${m*6} 12 12)`)}
const w=o.warm<65||wmO&&o.warm<72;if(w!=wmO){wmO=w;$('wm').closest('.iwm').classList.toggle('on',w)}if(w)$('wm').parentNode.style.setProperty('--wc',$('wm').style.background)},
// ad dəyişəndə 4 saniyə açılır, sonra yalnız lövhə qalır
sgn(n,k,L,x){const e=$('sgn'),c=e.classList,t=nw(),i=e.querySelector('i');if(n!=sn){sn=n;sT=t+4200;const s=/^\d+[A-Z]?$/.test(n)?n:/^Yamani (\S+)$/.test(n)?'Y'+n.slice(7):k=='L'&&/ (\d+\w?)$/.test(n)?RegExp.$1:'';i.dataset.n=s||(k&&k!='L'?n[0]:'');c.toggle('off',!k&&k!=='L'&&!s);c.toggle('lng',!!k&&(!s||k=='L'));c.toggle('wk',k=='L'&&!s);c.remove('nw');void e.offsetWidth;c.add('nw');e.querySelector('b span').dataset.d=/^\d/.test(s)&&DF[k]||''}
else if(sT&&t>sT){sT=0;c.remove('nw')}const X=L+'|'+x;if(X!=xl){if(xl)xT=t+3800;xl=X;c.toggle('xn',!!xT)}else if(xT&&t>xT){xT=0;c.remove('xn')}}}})();


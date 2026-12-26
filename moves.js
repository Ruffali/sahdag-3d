// Fənd cədvəli
const {MV,MX,CAT,PZ,SNK}=(()=>{
// ==== FƏND KİTABI: hər hərəkət bir sətirdir, mühərrik cədvəldən oxuyur ====
const MV=[],MX={},mv_=(c,id,n,d,l,o={})=>{const m={c,id,n,d,l,...o};MV.push(m);MX[id]=m};
const CAT=[['turn','Dönüşlər','Dönəndə açıq texnikalardan birini özü seçir'],['stop','Əyləclər','Yerdə Shift: açıq üsullardan biri ilə dayanır'],['bal','Balans','Yerdə Q: açıq hərəkətlərdən birini edir. ↓ + Q: arxası üstə sürüş, yenə Q: düz dönüş'],['jump','Tullanışlar','Uçanda açıq fəndlərdən birini özü edir. F: başqa fənd və ya yerdən sıçrayış'],['spin','Fırlanmalar','Uçanda açıq fəndlərdən birini özü edir. F: başqa fənd və ya yerdən sıçrayış'],['flip','Saltolar','Uçanda açıq fəndlərdən birini özü edir. F: başqa fənd və ya yerdən sıçrayış'],['grab','Tutuşlar','Uçuşda tutuşu özü əlavə edir. Havada Shift: öz istədiyiniz vaxt tutur'],['rail','Boru və qutu','Parkda boruya düz sürün, açıq olanlardan birini edir'],['rec','Balansın bərpası','Özü işləyir: yıxılmağa yaxın olanda xilas edir'],['snow','Qar və relyef','Yerə aparır, orada özünüz sürürsünüz'],['disc','İdman növləri','Yarışa və ya sahəyə aparır']];
// g kənar tutuşu, t dönmə, sk sürüşdürmə, R radius, lm ən çox əyilmə, hop sıçrayış, rt ayaq yığma, xo açılma, lift qalxan xizək
const T_=(id,n,d,l,o)=>mv_('turn',id,n,d,l,{g:1,t:1,sk:0,v:12,per:1.1,...o});
T_('parallel','Parallel Turn','Xizəklər paralel qalır, orta sürətdə sakit dönüş.',3,{g:.9,lm:.85,v:11,per:1.2});
T_('carve','Carving','Kənarlar qarı kəsir, arxada iki nazik iz qalır, sürət az itir.',5,{g:1.08,v:16,per:1.35});
T_('xcarve','Extreme Carving','Bədən qara çox yaxınlaşır, iç əl qara toxunur.',8,{g:1.4,t:1.15,lm:1.36,v:18,per:1.5,x:1});
T_('short','Short Turn','Ardıcıl qısa dönüşlər, gövdə düz qalır.',5,{g:1.1,t:1.25,R:9,v:10,per:.62,rs:1.5});
T_('medium','Medium Turn','Orta radiuslu dönüşlər.',3,{R:17,v:13,per:1.15});
T_('long','Long Turn','Geniş radiuslu, uzun dönüşlər.',4,{R:34,v:18,per:2.3});
T_('skid','Skidded Turn','Xizəklər yana sürüşdürülür, sürət azalır.',2,{g:.85,sk:.55,lm:.6,v:9,per:1.2,yo:.3});
T_('drift','Drift Turn','Nəzarətli yan sürüşlə istiqamət dəyişir.',6,{g:.8,t:1.25,sk:.82,lm:.75,v:14,per:1.3,yo:.62});
T_('pivot','Pivot Turn','Xizəklər yerində öz oxu ətrafında cəld çevrilir.',5,{g:.8,t:1.9,sk:.8,lm:.42,v:6,per:.8,yo:.35,rs:1.7});
T_('jumpt','Jump Turn','Havaya qalxıb istiqaməti orada dəyişir, dik yamac üçündür. Özü başlamır, «Göstər» ilə baxın.',7,{hop:2.5,t:1.7,lm:.7,v:7,per:1.1});
T_('hopt','Hop Turn','Hər dönüşdə kiçik sıçrayış. Özü başlamır, «Göstər» ilə baxın.',6,{hop:1.35,t:1.35,lm:.65,v:7,per:.75,rs:1.3});
T_('step','Step Turn','Xizəkləri bir-bir addımlayaraq istiqamət dəyişir.',2,{st:1,t:.9,lm:.3,v:5,per:1.5});
T_('kick','Kick Turn','Dayandığı yerdə əks istiqamətə çevrilir. Dayanın, Shift saxlayıb ← və ya → basın.',4,{kick:1,v:0,per:2.4});
T_('one','One Ski Turn','Bir xizək üstündə dönür, o birini havada saxlayır.',7,{lift:1,g:.95,lm:.9,v:11,per:1.3});
T_('swt','Switch Turn','Arxaya sürərkən dönür.',7,{sw:1,v:10,per:1.2,lm:.8});
T_('reb','Rebound Turn','Xizəyin yay kimi itələməsi ilə növbəti dönüşə atılır.',8,{reb:1,g:1.2,v:15,per:.95,rs:1.4});
T_('under','Cross-Under','Ayaqlar bədənin altından o biri tərəfə keçir.',8,{rt:.55,un:1,g:1.15,v:14,per:.9,rs:1.6});
T_('over','Cross-Over','Bədən xizəklərin üstündən o biri tərəfə keçir.',6,{xo:1,g:1.1,v:15,per:1.4,rs:.85});
T_('retr','Retraction Turn','Dönüş arasında dizlər sinəyə çəkilir.',8,{rt:1,g:1.12,v:13,per:1,rs:1.3});
T_('stiv','Stivot','Əvvəl cəld yan sürüşdürmə, sonra dərhal carving.',9,{stv:1,g:1.3,t:1.2,v:17,per:1.25});
// d əyləc gücü, y xizəyin yana dönməsi
const S_=(id,n,d,l,o)=>mv_('stop',id,n,d,l,{b:1,y:1.2,v:13,...o});
S_('hockey','Hockey Stop','Xizəklər cəld yana çevrilir və kəskin dayanır.',5,{b:1.1});
S_('pstop','Parallel Stop','Paralel xizəklərlə yumşaq dayanır.',3,{b:.72,y:.95});
S_('ostop','One Ski Stop','Bir xizəklə dayanır, o biri havadadır.',7,{b:.8,y:1.1,lift:1});
S_('slip','Side Slip','Xizəklər yanadır, yamac boyu yavaş sürüşür.',3,{b:.8,y:1.42,hold:2.4,v:6});
S_('leaf','Falling Leaf','Yan sürüşərkən yarpaq kimi irəli və geri gedir.',4,{b:.8,y:1.42,hold:2.2,leaf:1,v:6});
S_('check','Speed Check','Qısa hərəkətlə sürəti azaldıb yoluna davam edir.',5,{b:1,y:1,pulse:.42,v:17});
S_('emerg','Emergency Stop','Gözlənilməz maneə üçün ən qısa məsafədə dayanır.',6,{b:1.55,y:1.38,low:1,v:17});
S_('sstop','Switch Stop','Arxaya sürərkən dayanır.',7,{b:.95,y:1.1,sw:1,v:9});
S_('jturn','J-Turn','Yamacın yuxarısına dönərək dayanır.',4,{b:0,y:0,J:1,v:9});
const B_=(id,n,d,l,o)=>mv_('bal',id,n,d,l,{v:9,...o});
B_('g180','Yerdə 180°','Qarın üstündə yarım dövrə: irəlidən arxaya və ya arxadan irəliyə.',5,{spin:1});
B_('g360','Yerdə 360°','Qarın üstündə tam dövrə.',7,{spin:2});
B_('f2b','İrəlidən arxaya keçid','Sürəti itirmədən arxası üstə sürüşə keçir.',5,{spin:1,only:0});
B_('b2f','Arxadan irəliyə keçid','Arxası üstə sürüşdən düz sürüşə qayıdır.',5,{spin:1,only:1});
B_('swfast','Sürətli arxaya sürüş','Arxası üstə sürətlə gedir və dönür.',8,{sw:1,v:14,wv:1});
B_('oneR','Sağ ayaq üstündə','Yalnız sağ xizək qardadır.',6,{lift:-1,hold:1});
B_('oneL','Sol ayaq üstündə','Yalnız sol xizək qardadır.',6,{lift:1,hold:1});
B_('oneT','Hər ayaqla ayrıca dönüş','Sola sol, sağa sağ ayaqla dönür.',8,{lift:2,hold:1,wv:1});
B_('hang','Xizək havada','Bir xizəyi yuxarı qaldırıb hərəkət edir.',7,{lift:-1,hi:1,hold:1});
B_('nopole','Çubuqsuz sürüş','Çubuqları işlətmədən, qollar açıq sürür.',4,{np:1,hold:1,wv:1});
B_('nose','Ön hissədə balans','Ağırlıq xizəyin burnunda, arxası qalxır.',7,{pr:-1,hold:1});
B_('tail','Arxa hissədə balans','Ağırlıq xizəyin arxasında, burnu qalxır.',7,{pr:1,hold:1});
B_('indep','Ayaqların müstəqil işi','Hər diz ayrıca bükülür, müxtəlif hündürlüyə uyğunlaşır.',6,{ind:1,hold:1});
B_('swap','Ayaq dəyişmə','Ağırlığı bir ayaqdan o birinə tez-tez ötürür.',6,{lift:3,hold:1});
// Havada duruşlar: fL, fR sol və sağ xizək [x,y,z, burun yuxarı, burun sola, yan]; pt gövdə önə; h hündürlük
const W0=[0,0,0,0,0,0],HO_={hl:{p:[-.62,.12,-.1]},hr:{p:[.62,.12,-.1]}};
const PZ={
eagle:{fL:[-.44,.06,0,0,.25,-.3],fR:[.44,.06,0,0,-.25,.3],...HO_},
daffy:{fL:[0,.12,-.5,.85,0,0],fR:[0,.16,.42,-.95,0,0],...HO_},
twist:{fL:[.06,.14,0,0,.85,0],fR:[.06,.14,0,0,.85,0],tw:.7,...HO_},
heli:{fL:W0,fR:W0,h:.06,...HO_},
coss:{fL:[-.4,.22,-.22,.35,.3,-.2],fR:[.4,.22,-.22,.35,-.3,.2],pt:.75,hl:{p:[-.1,-.42,-.3]},hr:{p:[.1,-.42,-.3]}},
zud:{fL:[0,.24,-.42,.75,0,0],fR:[0,.24,-.42,.75,0,0],pt:.8,hl:{p:[-.2,-.2,-.46]},hr:{p:[.2,-.2,-.46]}},
mule:{fL:[.32,.3,.16,-.35,.55,.4],fR:[.32,.3,.16,-.35,.55,.4],tw:-.35,hl:{p:[-.55,.2,-.1]},hr:{p:[.55,.25,-.1]}},
cross:{fL:[.07,.1,0,.1,-.5,0],fR:[-.07,.2,0,.1,.5,0],...HO_},
lay:{fL:[0,-.02,.1,-.1,0,0],fR:[0,-.02,.1,-.1,0,0],h:.1,pt:-.42,hl:{p:[-.55,.2,0]},hr:{p:[.55,.2,0]}},
pike:{fL:[0,.2,-.34,.4,0,0],fR:[0,.2,-.34,.4,0,0],pt:.85,h:.04,hl:{p:[-.2,-.34,-.34]},hr:{p:[.2,-.34,-.34]}},
tuck:{fL:[0,.22,.02,.1,0,0],fR:[0,.22,.02,.1,0,0],pt:.55,hl:{p:[-.2,-.36,-.22]},hr:{p:[.2,-.36,-.22]}},
ollie:{fL:[0,.1,-.1,.38,0,0],fR:[0,.1,-.1,.38,0,0],pt:-.1},nollie:{fL:[0,.1,.1,-.36,0,0],fR:[0,.1,.1,-.36,0,0],pt:.25}};
const J_=(id,n,d,l,o)=>mv_('jump',id,n,d,l,{F:0,S:0,...o});
J_('air','Straight Air','Fırlanmadan düz tullanış.',2,{});J_('pop','Pop','Ayaqlarla aktiv itələyib daha hündür qalxır.',3,{vy:1.3});
J_('ollie','Ollie','Xizəyin arxasını yay kimi işlədib sıçrayır.',5,{vy:1.1,pz:'ollie',e:.5});J_('nollie','Nollie','Xizəyin burnunu yay kimi işlədib sıçrayır.',6,{vy:.9,pz:'nollie',e:.5});
J_('bunny','Bunny Hop','Yerdə hər iki xizəklə kiçik sıçrayış.',2,{hop:2.4});J_('eagle','Spread Eagle','Havada ayaqlar geniş açılır.',4,{pz:'eagle'});
J_('daffy','Daffy','Bir ayaq irəli, o biri geri.',5,{pz:'daffy'});J_('twister','Twister','Havada xizəklər yana çevrilir.',5,{pz:'twist'});
J_('heli','Helicopter','Havada dik bədənlə tam dövrə.',6,{S:2,pz:'heli'});J_('coss','Cossack','Ayaqlar açıq, bədən önə əyilir.',6,{pz:'coss'});
J_('zud','Zudnik','Ayaqlar irəli uzanır, bədən önə əyilir.',6,{pz:'zud'});J_('mule','Mule Kick','Xizəklərin arxası yana qalxır.',6,{pz:'mule'});
J_('cross','Crossed Skis','Havada xizəklər çarpazlaşır.',6,{pz:'cross'});J_('swair','Switch Air','Arxaya sürərək tullanır.',7,{sw:1});
J_('drop','Cliff Drop','Qayadan aşağı tullanır.',7,{at:'cliff'});J_('gap','Gap Jump','Boşluğun üstündən tullanır.',5,{at:'gap'});
[180,360,540,720,900,1080,1260,1440,1620,1800,1980,2160].forEach((a,i)=>mv_('spin','s'+a,a+'°',['Yarım dövrə','Bir dövrə','Bir yarım dövrə','İki dövrə','İki yarım dövrə','Üç dövrə','Üç yarım dövrə','Dörd dövrə','Dörd yarım dövrə','Beş dövrə','Beş yarım dövrə','Altı dövrə'][i]+(i&1?', düz enir.':', arxası üstə enir.'),[5,5,7,8,8,8,9,9,9,9,9,9][i],{F:0,S:i+1}));
// F salto sayı (+ arxaya), S yarım dövrələr, ax salto oxunun əyilməsi (dərəcə), pz bədən
const F_=(id,n,d,l,F,S,o={})=>mv_('flip',id,n,d,l,{F,S,ax:0,pz:'tuck',...o});
F_('back','Backflip','Arxaya salto.',8,1,0);F_('front','Frontflip','İrəli salto.',8,-1,0);F_('side','Sideflip','Yana salto.',8,1,0,{ax:90});
F_('dback','Double Backflip','Arxaya ikiqat salto.',9,2,0);F_('dfront','Double Frontflip','İrəli ikiqat salto.',9,-2,0);F_('tback','Triple Backflip','Arxaya üçqat salto.',9,3,0);F_('tfront','Triple Frontflip','İrəli üçqat salto.',9,-3,0);
F_('layout','Layout','Bədəni düz saxlayaraq salto.',8,1,0,{pz:'lay'});F_('tuckf','Tuck','Dizləri bədənə çəkərək salto.',8,1,0);F_('pike','Pike','Ayaqlar düz, bədən qatlanıb.',8,1,0,{pz:'pike'});
F_('cork','Cork 720','Maili ox ətrafında fırlanma.',8,1,4,{ax:42});F_('cork2','Double Cork 1080','Oxdan kənara iki əyilmə.',9,2,6,{ax:42});F_('cork3','Triple Cork 1440','Oxdan kənara üç əyilmə.',9,3,8,{ax:42});F_('cork4','Quad Cork 1800','Oxdan kənara dörd əyilmə.',9,4,10,{ax:42});
F_('rodeo','Rodeo 540','Arxaya salto ilə bir yarım dövrə.',8,1,3);F_('bio','Bio 540','Önə meyilli ox üzrə fırlanma.',8,-1,3,{ax:-40});F_('misty','Misty 540','İrəli salto ilə bir yarım dövrə.',8,-1,3);
F_('flat','Flat Spin 360','Bədən yerə paralel fırlanır.',9,1,2,{ax:18,fl:1,pz:'lay'});F_('linc','Lincoln Loop','Yana salto, əks tərəfə.',9,-1,0,{ax:90,pz:'lay'});F_('undf','Underflip 540','Fırlanma ilə yana-arxaya salto.',9,1,3,{ax:68});
F_('swcork','Switch Cork 720','Arxası üstə girişlə Cork.',9,1,4,{ax:42,sw:1});F_('swrodeo','Switch Rodeo 540','Arxası üstə girişlə Rodeo.',9,1,3,{sw:1});
// Tutuşlar: hansı əl (hl, hr) hansı xizəyin (k) harasından (a: − burun, + arxa) tutur
const U=.2,KN=[0,U,0,.05,0,0],G_=(id,n,d,l,p)=>mv_('grab',id,n,d,l,{p:{pt:.72,h:-.02,fL:KN,fR:KN,...p}});
G_('safety','Safety Grab','Eyni tərəfdəki xizəyi bağlayıcının yanından tutur.',5,{fR:[-.02,.3,-.02,.1,-.1,.35],hr:{k:'R',a:.02,o:.05},hl:{p:[-.55,.25,0]}});
G_('mute','Mute Grab','Qarşı tərəfdəki xizəyi önündən tutur.',5,{fL:[.12,.32,-.06,.25,-.3,0],hr:{k:'L',a:-.3,o:.04},hl:{p:[-.55,.25,.05]}});
G_('tailg','Tail Grab','Xizəyin arxa ucunu tutur.',6,{pt:.15,fR:[.04,.42,.2,-1.05,0,0],hr:{k:'R',a:.68,o:.03},hl:{p:[-.5,.3,-.15]}});
G_('noseg','Nose Grab','Xizəyin ön ucunu tutur.',6,{pt:.8,fR:[0,.3,-.12,.9,0,0],hr:{k:'R',a:-.66,o:.02},hl:{p:[-.55,.2,.1]}});
G_('japan','Japan Grab','Əl ayağın arxasından keçib xizəyi tutur.',7,{pt:.5,fR:[.06,.4,.24,-.45,.25,.3],hr:{k:'R',a:.22,o:-.05},hl:{p:[-.55,.3,-.1]}});
G_('truck','Truck Driver','Hər iki xizəyi iki əllə burnundan tutur.',7,{pt:.85,fL:[-.03,.3,-.14,.95,0,0],fR:[.03,.3,-.14,.95,0,0],hl:{k:'L',a:-.62,o:0},hr:{k:'R',a:-.62,o:0}});
G_('dgrab','Double Grab','Bir tullanışda iki tutuş: Safety, sonra Mute.',7,{seq:['safety','mute']});
G_('octo','Octo Grab','Bir xizəyin burnunu, o birinin arxasını tutur.',8,{pt:.55,fL:[-.02,.3,-.14,.95,0,0],fR:[.05,.42,.2,-1.05,0,0],hl:{k:'L',a:-.6,o:0},hr:{k:'R',a:.66,o:.03}});
G_('bow','Bow and Arrow','Bir ayaq uzanır, o biri xizək tutulur.',8,{pt:.45,fL:[-.05,.02,-.38,.55,0,0],fR:[.02,.42,.12,-.55,.1,.2],hr:{k:'R',a:.3,o:.04},hl:{p:[-.6,.28,-.2]}});
G_('blunt','Blunt Grab','Xizəyin arxasına yaxın yerdən tutur.',7,{pt:.3,fR:[.04,.4,.14,-.7,.1,.25],hr:{k:'R',a:.46,o:.05},hl:{p:[-.55,.3,-.1]}});
G_('genie','Genie Grab','Ayaqlar çarpaz, xüsusi tutuş.',8,{pt:.7,fL:[.12,.26,-.04,.15,-.6,0],fR:[-.12,.36,-.02,.15,.6,0],hl:{k:'R',a:-.2,o:0},hr:{k:'L',a:-.2,o:0}});
G_('cuban','Cuban Grab','Əl ayaqların arasından qarşı xizəyi tutur.',8,{pt:.8,fL:[-.1,.36,.1,-.35,.15,-.2],fR:[.12,.2,-.06,.1,-.1,0],hr:{k:'L',a:.22,o:.05},hl:{p:[-.6,.25,0]}});
// Boru: on/off dörddəbir dövrələr
const R_=(id,n,d,l,o)=>mv_('rail',id,n,d,l,{on:0,off:0,o:0,...o});
R_('r50','50-50','Geniş platforma üstündə düz sürüş.',5,{});R_('rslide','Rail Slide','Metal boru üstündə yan sürüş.',6,{on:1,off:-1,o:1});R_('bslide','Box Slide','Qutu üstündə yan sürüş.',5,{on:1,off:-1,o:0});
R_('swon','Switch On','Boruya arxası üstə çıxır.',7,{sw:1,o:0});R_('on270','270 On','270° fırlanıb boruya çıxır.',8,{on:3,off:1,o:2});R_('on450','450 On','450° fırlanıb boruya çıxır.',9,{on:5,off:-1,o:2});
R_('off270','270 Out','Borudan 270° fırlanıb düşür.',8,{on:1,off:3,o:1});R_('off450','450 Out','Borudan 450° fırlanıb düşür.',9,{on:1,off:5,o:1});R_('pretz','Pretzel','Girişin əksinə fırlanıb çıxır.',9,{on:3,off:-3,o:2});R_('cont','Continuing Spin','Eyni tərəfə fırlanmağa davam edib çıxır.',8,{on:3,off:3,o:2});
R_('rswap','Swap','Borunun üstündə tərəf dəyişir.',8,{on:1,mid:2,off:1,o:2});R_('npress','Nose Press','Ağırlıq burunda, arxa hissə qalxır.',7,{pr:-1});R_('tpress','Tail Press','Ağırlıq arxada, burun qalxır.',7,{pr:1});
R_('nbut','Nose Butter','Yerdə xizəyin burnu üstündə fırlanır.',7,{gb:-1});R_('tbut','Tail Butter','Yerdə xizəyin arxası üstündə fırlanır.',7,{gb:1});R_('wall','Wall Ride','Maili divarın üstü ilə sürür.',7,{at:'wall'});R_('tap','Tap','Havada maneəyə xizəklə toxunur.',7,{at:'tap'});R_('trans','Transfer','Bir borudan o birinə tullanır.',8,{o:3,tr:1});
// Balansın bərpası: özü seçir
const C_=(id,n,d,t,p,o={})=>mv_('rec',id,n,d,1,{t,p,D:.95,...o});
C_('foot','Digər ayaqla dayaq','Bir ayaq sürüşəndə o biri ayaq dayaq olur.','Ayağınız sürüşdü, o biri ayaqla saxladınız.',{fL:[-.2,.16,-.12,.15,.2,0],fR:W0,hl:{p:[-.62,.25,-.1]},hr:{p:[.5,-.2,-.2]}});
C_('press','Təzyiqi dəyişmək','Xizək qara ilişəndə ağırlıq arxaya keçir.','Xizək ilişdi, ağırlığı arxaya verib çıxdınız.',{fL:[0,.05,-.16,.2,0,0],fR:[0,.05,-.16,.2,0,0],pt:-.35,hl:{p:[-.45,.1,-.4]},hr:{p:[.45,.1,-.4]}});
C_('seat','Ağırlıq mərkəzini qaytarmaq','Bədən geriyə düşəndə qollar irəli atılır.','Geriyə düşürdünüz, bədəni irəli qaytardınız.',{h:-.2,pt:.55,fL:[0,0,-.12,0,0,0],fR:[0,0,-.12,0,0,0],hl:{p:[-.2,-.05,-.52]},hr:{p:[.2,-.05,-.52]}});
C_('align','Enişə uyğunlaşmaq','Havada xizəklər enişin istiqamətinə gətirilir.','Xizəkləri enişə uyğunlaşdırdınız.',{fL:[-.1,.05,0,0,.2,0],fR:[.1,.05,0,0,-.2,0],...HO_,h:-.08});
C_('line','Başqa xətt seçmək','Dönüş pozulanda istiqamət dəyişir.','Dönüş alınmadı, başqa xətlə davam etdiniz.',{fL:[-.12,.03,0,0,.12,0],fR:[.12,.03,0,0,-.12,0],h:-.12,...HO_});
C_('legs','Ayaqları bədənə çəkmək','Qabarıq yerdə dizlər yığılır.','Qabarığı dizlərinizlə uddunuz.',{h:-.26,pt:.4,fL:W0,fR:W0});
C_('single','Bir xizəklə davam','Bir xizək qardan ayrılanda o biri işləyir.','Bir xizək qardan ayrıldı, o biri ilə getdiniz.',{fL:W0,fR:[.16,.34,.06,-.2,-.25,.3],hl:{p:[-.5,-.1,-.25]},hr:{p:[.66,.3,0]}});
C_('land','Pis enişdən sonra davam','Əl qara toxunur, sürüş davam edir.','Eniş çətin oldu, amma ayaq üstə qaldınız.',{h:-.3,pt:.5,fL:[-.1,0,-.05,0,.08,0],fR:[.1,0,-.05,0,-.08,0],hr:{p:[.5,-.62,.1]},hl:{p:[-.6,.25,-.1]}},{D:1.1});
C_('dodge','Maneədən yayınmaq','Qarşıya nəsə çıxanda yol dəyişir.','Maneədən yayındınız.',{fL:[-.05,0,0,0,0,0],fR:[.05,0,0,0,0,0],h:-.1});
// Qar növləri: g tutuş, d müqavimət, r risk
const SNK=[['groom','Hamar tras',1,0,0],['ice','Buz',.6,-.008,.55],['hard','Bərk qar',.9,-.004,.12],['slush','Sulu qar',.86,.05,.15],['crud','Dağınıq qar',.86,.025,.3],['crust','Qabıqlı qar',.8,.045,.45],['pow','Yumşaq dərin qar',.95,.012,.05],['deep','Çox dərin qar',.86,.035,.12]];
const N_=(id,n,d,l,o)=>mv_('snow',id,n,d,l,o);
N_('groom','Groomed Snow','Ratrakla hamarlanmış tras.',1,{sk:0});N_('pow','Powder','Trasdan kənar yumşaq qar.',5,{off:1});N_('deep','Deep Powder','Çox dərin qar.',6,{off:2});N_('ice','Ice','Buz: kənar az tutur, dayanma uzanır.',6,{sk:1});N_('hard','Hardpack','Bərkimiş qar.',4,{sk:2});N_('slush','Slush','Ərimiş ağır qar.',4,{sk:3});N_('crud','Crud','Dağılmış, qarışıq qar.',5,{sk:4});N_('crust','Crust','Üzəri qabıq bağlamış qar.',6,{sk:5});
N_('mogs','Moguls','Qar təpəciklərinin arası.',6,{z:'mog',v:7});N_('forest','Trees','Şam ağaclarının arası.',6,{z:'trees',v:7});N_('steep','Steeps','Çox dik yamac.',6,{z:'cliff',u:80,v:6});N_('coul','Couloir','Dar dağ keçidi.',7,{z:'coul',v:6});N_('cliffs','Cliffs','Qayadan tullanış.',7,{z:'cliff',v:9});N_('roll','Rollers','Dalğavari səth.',4,{z:'cross',v:9});N_('bank','Banks','Maili divarlı döngələr.',5,{z:'cross',u:84,v:12});N_('pipe','Halfpipe','U formalı tras, divarlardan uçuş.',7,{z:'pipe',v:9});
// ar hava müqaviməti, gt qapılar [ara, yan, say]
const D_=(id,n,d,l,o)=>mv_('disc',id,n,d,l,o);
D_('alpine','Alpine Skiing','Klassik dağ xizəyi, geniş tras.',1,{p:'1085777190',s:700,v:8});D_('dh','Downhill','Ən yüksək sürət, az dönüş.',8,{p:'pyaris',s:60,v:12,gt:[95,5,15],ar:.62});D_('sl','Slalom','Çox sürətli, qısa dönüşlər.',7,{p:'1085777190',s:640,v:10,gt:[13,2.6,34],tn:1.2});D_('gs','Giant Slalom','Geniş radiuslu sürətli dönüşlər.',7,{p:'1085777190',s:640,v:13,gt:[27,4.6,24],ar:.85});D_('sg','Super-G','Yüksək sürət və texniki dönüş.',8,{p:'pyaris',s:60,v:15,gt:[48,6,26],ar:.72});
D_('free','Freestyle','Parkda akrobatik hərəkətlər.',5,{z:'park',vv:0,v:10});D_('ride','Freeride','Hazırlanmamış yamac. Sonda beş meyar üzrə bal verilir.',7,{z:'cliff',v:8,jd:1});D_('bigair','Big Air','Böyük tramplin, 3 saniyədən çox uçuş.',8,{z:'air',v:14});D_('slope','Slopestyle','Borular, qutular və tramplinlər.',7,{z:'park',vv:-10,v:9,ss:1});D_('hp','Halfpipe','U formalı trasda akrobatika.',8,{z:'pipe',v:10});D_('mg','Moguls','Qar təpəcikləri üstündə sürüş.',6,{z:'mog',v:8});
D_('sx','Ski Cross','Üç rəqiblə maneəli yarış.',6,{z:'cross',v:9,rv:1});D_('bc','Backcountry','Kurortdan kənar ərazi. Həyatda uçqun hazırlığı və avadanlıq tələb edir.',7,{z:'trees',v:7});D_('skimo','Ski Mountaineering','Dağa xizəklə qalxır, sonra enir. ↑ saxlayın.',6,{up:1,v:0});D_('speed','Speed Skiing','Düz yamacda ən yüksək sürət.',9,{fast:1,v:18,ar:.3});D_('allm','All-Mountain','Hər cür qar və relyef, zirvədən aşağı.',5,{p:'p14',s:40,v:7});

return{MV,MX,CAT,PZ,SNK}})();

function dijk(src,goal){const D=new Float64Array(ND.length).fill(1e12),pv=new Int32Array(ND.length).fill(-1),h=[];const push=(d,i)=>{let c=h.length;h.push([d,i]);while(c){const p=c-1>>1;if(h[p][0]<=h[c][0])break;[h[p],h[c]]=[h[c],h[p]];c=p}},pop=()=>{const r=h[0],e=h.pop();if(h.length){h[0]=e;let c=0;for(;;){let m=2*c+1;if(m>=h.length)break;if(m+1<h.length&&h[m+1][0]<h[m][0])m++;if(h[m][0]>=h[c][0])break;[h[m],h[c]]=[h[c],h[m]];c=m}}return r};
for(const[i,c]of src){D[i]=c;push(c,i)}let bg=-1,bd=1e11;while(h.length){const[d,i]=pop();if(d>D[i])continue;if(d>=bd)break;const g=goal(i);if(g>=0&&d+g<bd){bd=d+g;bg=i}for(const[j,c]of ADJ[i])if(d+c<D[j]){D[j]=d+c;pv[j]=i;push(d+c,j)}}
if(bg<0)return null;const r=[];for(let i=bg;i>=0;i=pv[i])r.push(i);return r.reverse()}
function plan(x,z,vias,dest){const me={x,z,y:base(x,z)};let src=[];ND.forEach((n,i)=>{const d=Math.hypot(n.x-x,n.z-z);if(d<(n.b?330:n.k?70:0)&&!(n.k&&n.j>PL[n.k].p.length-4))src.push([i,wk(me,n)])});
if(!src.length){let b=1e9,bi=0;ND.forEach((n,i)=>{if(!n.k)return;const d=Math.hypot(n.x-x,n.z-z);if(d<b){b=d;bi=i}});src=[[bi,b]]}
let N=[];const go=g=>{const r=dijk(src,g);if(!r)return false;N.push(...(N.length?r.slice(1):r));src=[[N.at(-1),0]];return true};
for(const[k,m]of vias){const l=PL[k];if(m<0){if(!go(i=>{const n=ND[i];if(n.k!=k)return-1;const s=l.s[n.j];return s>l.L*.55?-1:s*1.2}))return null;continue}let j=l.s.findIndex(s=>s>=m);if(j<0)j=l.p.length-1;const t=OF[k]+j;if(!go(i=>i==t?0:-1))return null}
let fin=null;if(dest){const P=PLACE[dest].w;const dd=i=>{const n=ND[i];if(n.b)return[-1];let b=1e9,q;for(const p of P){const d=Math.hypot(n.x-p[0],n.z-p[1]);if(d<b){b=d;q=p}}return b<(PLACE[dest].x?330:170)?[wk(n,{x:q[0],z:q[1],y:base(...q)}),q]:[-1]};if(!go(i=>dd(i)[0]))return null;fin=dd(N.at(-1))[1]}
// parçalara böl
const out=[];let cur={pts:[[x,z,null]]};const add=(X,Z,k,w)=>{const e=cur.pts.at(-1),d=Math.hypot(X-e[0],Z-e[1]);if(!w&&d>18&&!clr([e[0],e[1]],[X,Z])){const r=way([e[0],e[1]],[X,Z]);for(const q of r)add(q[0],q[1],q==r.at(-1)?k:null,1);return}const n=Math.floor(d/7);for(let i=1;i<n;i++)cur.pts.push([lerp(e[0],X,i/n),lerp(e[1],Z,i/n),d>32?null:k]);if(d>.5)cur.pts.push([X,Z,k])};
for(let i=0;i<N.length;i++){const n=ND[N[i]];if(n.b&&ND[N[i+1]]&&ND[N[i+1]].l==n.l){add(n.x,n.z,null);cur.lift=n.l;out.push(cur);const e=ND[N[++i]];const q=at(n.l.l,n.l.l.L);cur={pts:[[e.x+q.dx*5,e.z+q.dz*5,null]]}}else add(n.x,n.z,n.k||null)}
if(fin){const e=cur.pts.at(-1);for(const q of PLACE[dest].x<4?way([e[0],e[1]],fin):[fin])add(q[0],q[1],null)}out.push(cur);
return out.filter(c=>c.lift||c.pts.length>1).map(c=>{let P=c.pts.length>1?c.pts:[c.pts[0],[c.pts[0][0]+1,c.pts[0][1],null]];for(let r=0;r<3;r++)P=P.map((p,i)=>!i||i==P.length-1?p:[(P[i-1][0]+2*p[0]+P[i+1][0])/4,(P[i-1][1]+2*p[1]+P[i+1][1])/4,p[2]]);const l=line(P);let lg=[];P.forEach((p,i)=>{if(!lg.length||lg.at(-1).k!=p[2])lg.push({k:p[2],s:l.s[i]})});
lg.forEach((g,i)=>g.L=(lg[i+1]?lg[i+1].s:l.L)-g.s);lg=lg.filter((g,i)=>!i||g.L>30||(PI[g.k]&&g.L>45));lg=lg.filter((g,i)=>!i||g.k!=lg[i-1].k);lg.forEach((g,i)=>g.i=i);l.legs=lg;return{l,lift:c.lift||null}})}
//@@
const PLACE={zirve:{n:'Zirve Hotel',o:'Zirve Hotel · Lift Base 1.435 m',p:[[472,222]]},plaza:{n:'Main Plaza',o:'Main Plaza 1.651 m',p:[[290,340],[266,281]]},baza:{n:'Base Point',o:'Base Point 1.420 m',p:[[601,247]]},rest:{n:'Shahdag 2351 restoranı',o:'2351 Restoran 2.351 m',p:[[440,699]]},top:{n:'Zirvə, 2.552 m',o:'2.552 m',p:[[481,983]]},sherq:{n:'26 nömrəli qondola, aşağı stansiya',p:[[859,524]]},
lake:{n:'Lakeside Hotel',o:'Lakeside Hotel 1.640 m',p:[[256,350]],x:1},
spa:{n:'Shahdag Hotel & Spa',p:[[294.4,235.3]],x:1},park:{n:'Park Chalet',p:[[268.9,225.9]],x:1},pik:{n:'Pik Palace',p:[[274.5,258.7]],x:1},
scal:{n:'Scalini',d:'Restoran, meydanın cənub sırası',p:[[267.7,254]],x:2},aspen:{n:'Aspen Grill',d:'Restoran, bar və lounge, Park Chalet daxilində',p:[[268.9,225.9]],x:2},gcaf:{n:'“Gondola” Cafe',d:'Qondola 1-in aşağı stansiyası',p:[[294.3,345.4]],x:2},
fry:{n:'Fryday',d:'Fast-fud, meydanın cənub sırası',p:[[281,257]],x:3},sess:{n:'Sess Restobar, Shahdag Pub',d:'Meydanın cənub sırası',p:[[274,254]],x:3},pikr:{n:'Alpina, Chocolat, Pik Lounge',d:'Pik Palace daxilində',p:[[274.5,258.7]],x:3},spab:{n:'Miras, Menzere, Xəzinə Bar',d:'Shahdag Hotel & Spa daxilində',p:[[294.4,235.3]],x:3},zcaf:{n:'Ferma Art, Galateya, Badam, Durna',d:'Zirve Hotel və yanı',p:[[472,222]],x:3},bcaf:{n:'Base Point kafesi',d:'Base Point 1.420 m',p:[[601,247]],x:3},lcaf:{n:'Ocaq Lounge, Qızıl Qaya, SkiZone',d:'Lakeside Hotel daxilində',p:[[256,350]],x:3}};
PLACE.rest.d='2.351 m, Qondola 5, yuxarı stansiya';
for(const[k,n_,d]of[['g1','1','Main Plaza → Qondola 5'],['g5','5','Qondola 1 → 2351'],['g24','24','Base Point → 12 və 10A trasları'],['g26','26','Şərq tərəfi → 10 və 7A trasları']]){const l=LF.find(l=>l.n==n_).l.p[0];PLACE[k]={n:'Qondola '+n_,d,w:[[l[0],l[1]]],x:4}};
for(const k in PLACE)if(PLACE[k].p)PLACE[k].w=PLACE[k].p.map(W);
const NHO=DECK?[...HO,...DKS.filter(d=>d!=DECK).map(d=>({p:d.poly,x:d.c[0],z:d.c[1],r:d.r+1})),{p:DECK.poly,x:DECK.poly.reduce((a,q)=>a+q[0],0)/DECK.poly.length,z:DECK.poly.reduce((a,q)=>a+q[1],0)/DECK.poly.length,r:70}]:HO,inB=(x,z,m)=>NHO.some(h=>Math.hypot(h.x-x,h.z-z)<h.r+m+1&&(inP(h.p,x,z)||h.p.some((p,j)=>{const t=h.p[(j+1)%h.p.length],vx=t[0]-p[0],vz=t[1]-p[1],f=clamp(((x-p[0])*vx+(z-p[1])*vz)/(vx*vx+vz*vz||1),0,1);return Math.hypot(x-p[0]-vx*f,z-p[1]-vz*f)<m}))),clr=(a,b,m=4)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/3);for(let i=1;i<n;i++)if(inB(lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n),m))return false;return true},
way=(a,b)=>{if(clr(a,b))return[b];const V=[a,b];for(const h of NHO)if(Math.hypot(h.x-b[0],h.z-b[1])<260)for(const p of h.p)for(const[i,j]of[[8,8],[8,-8],[-8,8],[-8,-8]]){const q=[p[0]+i,p[1]+j];if(!inB(...q,6)&&!V.some(v=>Math.hypot(v[0]-q[0],v[1]-q[1])<5))V.push(q)}const D=V.map(()=>1e9),P=[],S=new Set();D[0]=0;for(;;){let i=-1;V.forEach((v,j)=>{if(!S.has(j)&&D[j]<1e9&&(i<0||D[j]<D[i]))i=j});if(i<0)return[b];if(i==1)break;S.add(i);V.forEach((v,j)=>{if(S.has(j))return;const d=D[i]+Math.hypot(v[0]-V[i][0],v[1]-V[i][1]);if(d<D[j]&&clr(V[i],v)){D[j]=d;P[j]=i}})}const r=[];for(let i=1;i;i=P[i])r.unshift(V[i]);return r};

//@@
SEQ.w((async()=>{for(const k in PLACE){if(YLD_())await YLD_.p();const P=PLACE[k];P.c=P.w[0];if(!(P.x<4))continue;const[a,b]=P.w[0],[u,v]=W([276,290]);let s=1e9,q=P.w[0];for(let r=0;r<90;r+=4){if(YLD_())await YLD_.p();for(let i=0;i<24;i++){if(YLD_())await YLD_.p();const x=a+Math.cos(i*.2618)*r,z=b+Math.sin(i*.2618)*r;if(inB(x,z,6))continue;const c=r+(a>u-300&&a<u+400&&b<v?.35*Math.hypot(x-u,z-v):0);if(c<s){s=c;q=[x,z]}}}P.w=[q]}})());
//@@
const NM=k=>PI[k]?PI[k][0]:'birləşdirici yol',CO=k=>PI[k]?COL[PI[k][1]]:'#6b7690';
const ND=[],OF={},ADJ=[],LB={},LTp={};
for(const k in PL){OF[k]=ND.length;PL[k].p.forEach((p,j)=>ND.push({k,j,x:p[0],z:p[1],y:base(p[0],p[1])}))};
for(const l of LF){const a=l.l.p[0],b=l.l.p.at(-1);LB[l.id]=ND.length;ND.push({l,b:1,x:a[0],z:a[1],y:base(...a)});LTp[l.id]=ND.length;ND.push({l,b:0,x:b[0],z:b[1],y:base(...b)})};
for(let i=0;i<ND.length;i++)ADJ.push([]);
const wk=(a,b,f=2.2)=>{const d=Math.hypot(a.x-b.x,a.z-b.z),u=b.y-a.y;return d/f+(u>0?u*5:0)+5};

//@@
SEQ.w((async()=>{{const cs=30,hm=new Map(),ky=(x,z)=>Math.floor(x/cs)+','+Math.floor(z/cs);if(YLD_())await YLD_.p();ND.forEach((n,i)=>{if(!n.k)return;const q=ky(n.x,n.z);hm.has(q)?hm.get(q).push(i):hm.set(q,[i])});
if(YLD_())await YLD_.p();{const f_=ND;for(const[k_,v_]of f_.entries()){if(YLD_())await YLD_.p();((n,i)=>{if(!n.k)return;const l=PL[n.k];if(n.j<l.p.length-1)ADJ[i].push([i+1,(l.s[n.j+1]-l.s[n.j])/(PI[n.k]?10:7)]);const best={};if(n.j==l.p.length-1)ND.forEach((m,j)=>{if(!m.k||m.k==n.k||m.y>n.y+3)return;const d=Math.hypot(m.x-n.x,m.z-n.z);if(d<100&&(!best[m.k]||d<best[m.k][1]))best[m.k]=[j,d]});const cx=Math.floor(n.x/cs),cz=Math.floor(n.z/cs);
for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const j of hm.get((cx+a)+','+(cz+b))||[]){const m=ND[j];if(m.k==n.k)continue;const d=Math.hypot(m.x-n.x,m.z-n.z);if(d<28&&(!best[m.k]||d<best[m.k][1]))best[m.k]=[j,d]}for(const k in best)ADJ[i].push([best[k][0],wk(n,ND[best[k][0]],3)]);})(v_,k_,f_)}}
if(YLD_())await YLD_.p();for(const l of LF){if(YLD_())await YLD_.p();const b=LB[l.id],t=LTp[l.id];ADJ[b].push([t,l.l.L/9+45]);{const f_=ND;for(const[k_,v_]of f_.entries()){if(YLD_())await YLD_.p();((n,i)=>{if(i==b||i==t)return;const de=n.k&&n.j==PL[n.k].p.length-1;const db=Math.hypot(n.x-ND[b].x,n.z-ND[b].z),dt=Math.hypot(n.x-ND[t].x,n.z-ND[t].z);
if(!n.b&&db<(de?430:n.k?110:330)&&(!n.k||de||n.j%4==0))ADJ[i].push([b,wk(n,ND[b])]);if(n.k&&dt<150&&n.j<PL[n.k].p.length-12&&n.j%3==0)ADJ[t].push([i,wk(ND[t],n)])})(v_,k_,f_)}}}}})());
//@@
const JN={};

//@@
SEQ.w((async()=>{{const an=(A,s,x,z)=>{const q=at(A,s),dx=x-q.x,dz=z-q.z;return Math.atan2(q.dx*dz-q.dz*dx,q.dx*dx+q.dz*dz)};
if(YLD_())await YLD_.p();for(const a in PI){if(YLD_())await YLD_.p();const A=PL[a],R=[];for(const b in PI){if(YLD_())await YLD_.p();if(a==b)continue;const B=PL[b];let on=null;const fin=s=>{const n=near(B,at(A,s).x,at(A,s).z);if(B.L-n.s<90)return;const q=at(B,n.s+55);const a=an(A,Math.min(s,A.L-8),q.x,q.z);if(Math.abs(a)<2.6)R.push({s,k:b,a})};
const st=near(A,...B.p[0]);let done=-1e9;if(st.d<48&&st.s>25){fin(st.s);done=st.s}
for(let i=0;i<A.p.length;i+=2){if(YLD_())await YLD_.p();const n=near(B,...A.p[i]),c=n.d<24&&n.s>20;if(c)on=on??A.s[i];if((!c||i>=A.p.length-2)&&on!=null){const e=A.s[i];if(e>12&&Math.abs(e-done)>90&&near(B,...B.p[0]).d<1e9)fin(Math.max(on,e-25));on=null}}
const E=near(B,...A.p.at(-1));if(E.d<48&&!R.some(r=>r.k==b&&A.L-r.s<110))fin(A.L-4)}
R.sort((p,q)=>p.s-q.s);const G=[];for(const r of R){if(YLD_())await YLD_.p();const g=G.at(-1);if(g&&r.s-g.s<70){if(!g.o.some(o=>o.k==r.k))g.o.push(r)}else G.push({s:r.s,o:[r]})}
for(const g of G){if(YLD_())await YLD_.p();if(A.L-g.s>70){const q=at(A,g.s+50);g.o.push({s:g.s,k:a,a:an(A,g.s,q.x,q.z)})}g.o.sort((p,q)=>p.a-q.a)}JN[a]=G.filter(g=>g.o.some(o=>o.k!=a))}}})());
;
//@@
const NLM=coarse?6:14;
const LSH=(()=>{const mk=(sz,n,f)=>{const l=new T.SpotLight(0xffffff,1,f,1),s=l.shadow;l.castShadow=true;s.mapSize.setScalar(sz);s.camera.near=n;s.bias=0;s.radius=1;return l},Z=LM_?512:1024,S=[mk(Z,.55,46),mk(Z,.55,46),mk(Z,.38,70)],sl=[{l:null,k:0},{l:null,k:0}],F=new T.Vector3(),D_=new T.Vector3(),A={S,sl,on:1,n:0};let lt=0,act=0;
const same=(a,b)=>a===b||a&&b&&Math.abs(a.x-b.x)+Math.abs(a.y-b.y)+Math.abs(a.z-b.z)<1.6;
// oyunçudakı işıqlanma
const irr=l=>{const x=l.x-F.x,y=l.y-F.y,z=l.z-F.z,d2=x*x+y*y+z*z;let c=1;if(l.d){const d=Math.sqrt(d2)||1;c=ss(-.1,.75,(-x*l.d[0]-y*l.d[1]-z*l.d[2])/d)+.03}return l.I*.052*c/(l.d?d2*.5+110:d2+9)};
A.pick=(L,dt)=>{if(FXP.hero)F.copy(FXP.hero.position).y+=.8;const c=L.map(l=>[irr(l),l]).filter(q=>q[0]>.012).sort((a,b)=>b[0]-a[0]);const nw=c.slice(0,FXP.tr>5?1:2).map(q=>q[1]);
for(const s of sl){const v=s.l&&c.find(q=>same(q[1],s.l));if(v)s.l=v[1];const ok=v&&(nw.some(l=>same(l,s.l))||v[0]>.72*(c[1]||c[0])[0]);if(ok&&FXP.tr<=(s==sl[1]?5:9))s.k=Math.min(1,s.k+dt*3.5);else{s.k=v?Math.max(0,s.k-dt*5):0;if(s.k<=0)s.l=nw.find(l=>!sl.some(o=>o.l&&same(o.l,l)))||null}}};
A.pre=()=>{const n=LMP.on>.01&&A.on&&FXP.tr<9;act=n?1:0;A.moon=DT.el<=-3&&n?1:0;sun.shadow.bias=A.moon?2:-.0004;if(FARS.l)FARS.l.shadow.bias=A.moon?2:-.0009};
const pt=(l,p,t,a)=>{l.position.copy(p);l.target.position.copy(t);l.angle=a;l.updateMatrixWorld();l.target.updateMatrixWorld()};
const r1=ren.shadowMap.render;ren.shadowMap.render=function(L,sc,c){r1.call(this,L,sc,c);if(!act||sc!=scene||!FXP.hero)return;act=0;const h=LMP.head,G_=[];
sl.forEach((s,i)=>{if(!s.l||s.k<=0)return;F.copy(FXP.hero.position).y+=.6;const p=D_.set(s.l.x,s.l.y,s.l.z),d=p.distanceTo(F);pt(S[i],p,F,clamp(Math.atan(12/Math.max(d,1)),.3,1.12));G_.push(S[i])});
if(h.on){F.copy(h.p).add(h.d);pt(S[2],h.p,F,.86);G_.push(S[2])}
if(!G_.length)return;const sv=[];F.copy(FXP.hero.position);for(const q of STAT)if(q.I.visible&&Math.hypot(q.c.x-F.x,q.c.z-F.z)-q.r>62){sv.push(q.I);q.I.visible=false}
r1.call(this,G_,sc,c);for(const o of sv)o.visible=true;A.n++};
A.post=U=>{const t=performance.now()/1000;A.dt=Math.min(.1,t-lt);lt=t;const on=LMP.on>.01&&A.on&&FXP.tr<9,k=U.lsk.value;for(let i=0;i<3;i++){const m=S[i].shadow.map;U['lsm'+i].value=m?m.texture:null;if(!m)continue;U.lsx.value[i].copy(S[i].shadow.matrix);const c=S[i].shadow.camera;U.lsn.value[i].set(c.near,c.far,.5/Math.tan(c.fov*Math.PI/360),i==2?.035:.16)}
const ix=s=>{if(!s.l||!on)return-1;for(let i=0;i<NLM;i++){const p=U.lp.value[i];if(p.w<=0)break;if(Math.abs(p.x-s.l.x)+Math.abs(p.y-s.l.y)+Math.abs(p.z-s.l.z)<1.6)return i}return-1};
U.lsi.value.set(ix(sl[0]),ix(sl[1]));k.set(S[0].shadow.map?sl[0].k:0,S[1].shadow.map?sl[1].k:0,on&&LMP.head.on&&S[2].shadow.map?1:0);
const a=sun.shadow.map,b=FARS.l&&FARS.l.shadow.map;U.msm0.value=a?a.texture:null;U.msm1.value=b?b.texture:a?a.texture:null;U.msx.value[0].copy(sun.shadow.matrix);U.msx.value[1].copy((FARS.l||sun).shadow.matrix);U.msk.value=A.moon&&a?1:0;
U.msa.value.set(WS.hs.r,WS.hs.g,WS.hs.b).multiplyScalar(WS.hi);U.msd.value.set(WS.sun.r,WS.sun.g,WS.sun.b).multiplyScalar(WS.si)};
return A})();
const MRR=(()=>{const c2=new T.PerspectiveCamera(),M=new T.Matrix4(),L=[],P=new T.Vector3(),D_=new T.Vector3(),U_=new T.Vector3(),pl=new T.Plane(),n=new T.Vector3(0,1,0),pt=new T.Vector3(),c4=new T.Vector4(),q4=new T.Vector4(),bx=new T.Sphere(),fr=new T.Frustum(),pm=new T.Matrix4();
let rt=null,W=0,Hh=0;const lp_=new T.Vector3(),lq_=new T.Quaternion();c2.matrixAutoUpdate=true;
const pd=(P,x,z)=>{let c=false,d=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;const vx=b[0]-a[0],vz=b[1]-a[1],t=clamp(((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz||1),0,1);d=Math.min(d,Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t))}return c?0:d};
const A={L,cur:null,on:1,M,k:0,get t(){return rt&&rt.texture},ms:0};
// kd: 0 döşəmə, 1 buz, 2 göl. Zalda yalnız içəridən görünür
A.add=o=>L.push(o);
A.build=()=>{A.ok=1;for(const h of[...HALL,...RHS]){const c=h.at(h.L/2,h.D/2);A.add({kd:0,x:c[0],z:c[1],y:h.yD,ex:h.f.ex,ez:h.f.ez,hx:h.L/2,hz:h.D/2,far:1.5})}
if(window.RINK)A.add({kd:1,x:RINK.x,z:RINK.z,y:RINK.y+.05,ex:1,ez:0,hx:RINK.r,hz:0,far:46});
for(const p of PNDT.L){const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]),x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2;A.add({kd:2,x,z,p,y:PADS.find(q=>q.P===p)?.L??base(x,z),ex:1,ez:0,hx:(Math.max(...xs)-Math.min(...xs))/2,hz:(Math.max(...zs)-Math.min(...zs))/2,far:90})}};
A.pick=cam=>{const c=cam.position;let b=null,bd=1e9;fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));for(const s of L){if(c.y<s.y+.06||c.y>s.y+(s.kd?60:3.7))continue;const a=c.x-s.x,e=c.z-s.z,u=Math.abs(a*s.ex+e*s.ez),v=Math.abs(-a*s.ez+e*s.ex),d=s.p?pd(s.p,c.x,c.z):s.kd==1?Math.max(0,Math.hypot(a,e)-s.hx):Math.hypot(Math.max(0,u-s.hx),Math.max(0,v-s.hz));if(d>s.far||d>=bd)continue;bx.center.set(s.x,s.y,s.z);bx.radius=s.kd==1?s.hx:Math.hypot(s.hx,s.hz);if(!fr.intersectsSphere(bx))continue;b=s;bd=d}A.cur=b;A.k=b?b.kd?1-ss(b.far*.7,b.far,bd):1:0;return b};
A.render=(sc,cam,w,h)=>{if(!A.ok)A.build();if(!A.on||FXP.tr>6||!A.pick(cam)){A.k=0;A.ls=null;return}const s=A.cur;
// əks hər ikinci kadrda yenilənir: nöqtənin yeri həmin kadrın kamerası ilə tapılır, ona görə fərq görünmür
if(rt&&A.ls==s&&(A.fn=(A.fn||0)+1)&1&&lp_.distanceTo(cam.position)<1.2&&lq_.angleTo(cam.quaternion)<.08)return;A.ls=s;lp_.copy(cam.position);lq_.copy(cam.quaternion);w=Math.max(8,w>>1);h=Math.max(8,h>>1);if(w!=W||h!=Hh){W=w;Hh=h;rt&&rt.dispose();rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter})}
// kamera səthin altına çevrilir
pt.set(cam.position.x,s.y,cam.position.z);P.copy(cam.position);c2.position.set(P.x,2*s.y-P.y,P.z);D_.set(0,0,-1).transformDirection(cam.matrixWorld);U_.set(0,1,0).transformDirection(cam.matrixWorld);D_.y=-D_.y;U_.y=-U_.y;c2.up.copy(U_);c2.lookAt(P.set(c2.position.x+D_.x,c2.position.y+D_.y,c2.position.z+D_.z));c2.fov=cam.fov;c2.near=cam.near;c2.far=cam.far;c2.updateMatrixWorld();c2.projectionMatrix.copy(cam.projectionMatrix);
M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);M.multiply(c2.projectionMatrix).multiply(c2.matrixWorldInverse);
// səthin altındakılar kəsilir (maili yaxın müstəvi)
pl.setFromNormalAndCoplanarPoint(n,pt.setY(s.y-.02)).applyMatrix4(c2.matrixWorldInverse);c4.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const p=c2.projectionMatrix.elements;q4.set((Math.sign(c4.x)+p[8])/p[0],(Math.sign(c4.y)+p[9])/p[5],-1,(1+p[10])/p[14]);c4.multiplyScalar(2/c4.dot(q4));p[2]=c4.x;p[6]=c4.y;p[10]=c4.z+1;p[14]=c4.w;c2.projectionMatrixInverse.copy(c2.projectionMatrix).invert();
const au=ren.shadowMap.autoUpdate,hd=[];ren.shadowMap.autoUpdate=false;for(const o of LAB)if(o.visible){o.visible=false;hd.push(o)}{const F=s.kd==0?130:s.kd==1?260:900;for(const q of STAT)if(q.I.visible&&Math.hypot(q.c.x-s.x,q.c.z-s.z)-q.r>F){q.I.visible=false;hd.push(q.I)}}if(A.hide)for(const o of A.hide())if(o&&o.visible){o.visible=false;hd.push(o)}
ren.setRenderTarget(rt);ren.clear();ren.render(sc,c2);ren.setRenderTarget(null);for(const o of hd)o.visible=true;ren.shadowMap.autoUpdate=au};
return A})();

//@@
const FXP=(()=>{
const q=new T.Mesh(new T.PlaneGeometry(2,2)),sc=new T.Scene(),oc=new T.OrthographicCamera(-1,1,1,-1,0,1);sc.add(q);q.frustumCulled=false;
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mk=(fs,un,x)=>new T.ShaderMaterial({...x,vertexShader:VS,fragmentShader:fs,uniforms:un,depthTest:false,depthWrite:false,toneMapped:false});
const U={sn_:{value:0},mrT:{value:null},mrM:{value:new T.Matrix4()},mrP:{value:new T.Vector4(0,0,0,0)},mrE:{value:new T.Vector4(1,0,1,1)},mrK:{value:new T.Vector2(0,0)},vl:{value:null},vk:{value:new T.Vector3()},vh:{value:new T.Vector3()},gd:LAT,wT:WRU,gr:{value:new T.Vector4()},gk:{value:0},b3:{value:null},t:{value:null},b1:{value:null},b2:{value:null},ex:{value:1},sp:{value:0},px:{value:new T.Vector2()},tm:{value:0},red:{value:0},cold:{value:0},ko:{value:0},dir:{value:new T.Vector2(1,0)},sun:{value:new T.Vector3(.5,.5,0)},
dp:{value:null},ao:{value:null},ry:{value:null},cp:{value:new T.Vector4(.4,42000,1,1)},sv:{value:new T.Vector3(0,1,0)},sw:{value:new T.Vector3(0,1,0)},cr:{value:new T.Matrix3()},cy:{value:1500},fc:{value:new T.Color(1,1,1)},scl:{value:new T.Color(1,1,1)},fk:{value:new T.Vector3(0,1/700,1400)},qa:{value:0},qr:{value:0},rp:{value:new T.Vector2()},shp:{value:.45},nt:{value:NT},cw:{value:new T.Vector3()},cl_:skyU.cl,ct:skyU.t,cs:{value:0},s0:TRM.s0,s1:TRM.s1,smk:TRM.mk,tso:{value:0},ln:{value:0},lp:{value:Array.from({length:NLM},()=>new T.Vector4(0,-9e3,0,0))},ld:{value:Array.from({length:NLM},()=>new T.Vector4())},lc:{value:Array.from({length:NLM},()=>new T.Vector3())},hp:{value:new T.Vector4()},hd:{value:new T.Vector3(0,0,-1)},am:{value:new T.Vector3(1,1,1)},hz:{value:0},lsm0:{value:null},lsm1:{value:null},lsm2:{value:null},msm0:{value:null},msm1:{value:null},lsx:{value:[0,1,2].map(()=>new T.Matrix4())},lsn:{value:[0,1,2].map(()=>new T.Vector4(.5,60,1,0))},lsi:{value:new T.Vector2(-1,-1)},lsk:{value:new T.Vector3()},msx:{value:[0,1].map(()=>new T.Matrix4())},msk:{value:0},msa:{value:new T.Vector3(1,1,1)},msd:{value:new T.Vector3()},gn:{value:0}};
// dərinlikdən məsafə və kamera fəzasında nöqtə
const DG=`uniform highp sampler2D dp;uniform vec4 cp;float lin(float d){return 2.*cp.x*cp.y/(cp.y+cp.x-(d*2.-1.)*(cp.y-cp.x));}vec3 vp(vec2 p,float l){return vec3((p*2.-1.)*cp.zw*l,-l);}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
const mDown=mk(`uniform vec4 gr;uniform sampler2D t;uniform vec2 px;varying vec2 u;void main(){vec3 c=(texture2D(t,u+px*vec2(-1.,-1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,1.)).rgb)*.25;c=min(c,vec3(24.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*(.02+smoothstep(1.7-.95*gr.y,3.4-1.5*gr.y,l)),1.);}`,{t:U.t,px:U.px,gr:U.gr});
const mBlur=mk(`uniform sampler2D t;uniform vec2 px,dir;varying vec2 u;void main(){vec2 d=px*dir;vec3 c=texture2D(t,u).rgb*.2270270+(texture2D(t,u+d*1.3846154).rgb+texture2D(t,u-d*1.3846154).rgb)*.3162162+(texture2D(t,u+d*3.2307692).rgb+texture2D(t,u-d*3.2307692).rgb)*.0702703;gl_FragColor=vec4(c,1.);}`,{t:U.t,px:U.px,dir:U.dir});
// AO: nöqtənin ətrafındakı səthlər onu nə qədər örtür. G kanalı: günəşə doğru qısa şüa (yaxın kölgə)
const mAO=mk(DG+`uniform vec2 px;uniform vec3 sv;varying vec2 u;
void main(){float d=texture2D(dp,u).r;if(d>=.99999||d<.02){gl_FragColor=vec4(1.,0.,0.,1.);return;}float l=lin(d);if(l>260.){gl_FragColor=vec4(1.,0.,0.,1.);return;}
vec3 p=vp(u,l);vec2 ex=vec2(px.x*2.,0.),ey=vec2(0.,px.y*2.);
float lr=lin(texture2D(dp,u+ex).r),ll=lin(texture2D(dp,u-ex).r),lu=lin(texture2D(dp,u+ey).r),ld=lin(texture2D(dp,u-ey).r);
vec3 dx=abs(lr-l)<abs(ll-l)?vp(u+ex,lr)-p:p-vp(u-ex,ll),dy=abs(lu-l)<abs(ld-l)?vp(u+ey,lu)-p:p-vp(u-ey,ld);vec3 n=normalize(cross(dx,dy));
float R=1.15,rp=min(R/l*.5/cp.w,.1),a0=ign(gl_FragCoord.xy)*6.2832,j0=ign(gl_FragCoord.yx+31.),occ=0.;vec2 asp=vec2(cp.w/cp.z,1.);
for(int i=0;i<6;i++){float a=a0+float(i)*1.0472;vec2 dr=vec2(cos(a),sin(a))*asp*rp;for(int j=0;j<2;j++){vec2 su=u+dr*(float(j)+.35+j0*.65)*.5;float sd=texture2D(dp,su).r;vec3 v=vp(su,lin(sd))-p;float dd=dot(v,v);
occ+=max(0.,dot(n,v)*inversesqrt(dd+1e-4)-.09)/(1.+dd/(R*R*.5))*step(.02,sd);}}
float ao=1.-clamp(occ/12.*4.4,0.,.92);ao=mix(ao,1.,smoothstep(110.,260.,l));
float cs=0.,nl=dot(n,sv);if(nl>.02&&l<90.){float len=min(1.3,.22+l*.05);vec3 ro=p+n*(.025+l*.004);for(int i=0;i<10;i++){float t=(float(i)+j0)/10.*len;vec3 r=ro+sv*t;if(r.z>-cp.x)break;vec2 ru=r.xy/(-r.z)/cp.zw*.5+.5;if(ru.x<0.||ru.x>1.||ru.y<0.||ru.y>1.)break;float sd=texture2D(dp,ru).r;if(sd<.02)continue;float df=-r.z-lin(sd);if(df>.03+l*.004&&df<.3+l*.02){cs=1.-t/len*.55;break;}}
cs*=smoothstep(.02,.2,nl)*(1.-smoothstep(45.,90.,l));}
gl_FragColor=vec4(ao,cs,0.,1.);}`,{dp:U.dp,cp:U.cp,px:U.px,sv:U.sv});
// AO-nu hamarlayır, amma dərinlik fərqi olan kənarları saxlayır
const mAB=mk(DG+`uniform sampler2D t;uniform vec2 px,dir;varying vec2 u;void main(){float l0=lin(texture2D(dp,u).r);vec2 s=texture2D(t,u).rg;float w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 o=u+dir*px*float(i)*1.45;float li=lin(texture2D(dp,o).r),wi=exp(-abs(float(i))*.32)/(1.+abs(li-l0)/(l0*.03+.02)*4.);s+=texture2D(t,o).rg*wi;w+=wi;}gl_FragColor=vec4(s/w,0.,1.);}`,{dp:U.dp,cp:U.cp,t:U.t,px:U.px,dir:U.dir});
// Günəş şüaları: nöqtədən günəşə gedən xətt üzrə səmanın nə qədəri açıqdır
const mRay=mk(DG+`uniform vec3 sun;varying vec2 u;void main(){if(sun.z<=0.){gl_FragColor=vec4(0.);return;}vec2 dl=sun.xy-u;float j=ign(gl_FragCoord.xy),acc=0.;for(int i=0;i<28;i++){vec2 s=u+dl*(float(i)+j)/28.;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.){acc+=.55;continue;}acc+=step(.99999,texture2D(dp,s).r);}
acc/=28.;vec2 e=dl;e.x*=cp.z/cp.w;gl_FragColor=vec4(vec3(acc*acc*exp(-dot(e,e)*2.4)*sun.z),1.);}`,{dp:U.dp,cp:U.cp,sun:U.sun});
// ---- v41: güzgü və buz əksi ayrıca keçiddə (son emaldan əvvəl); alfa kanalı buzun payıdır
const mRef=mk(DG+`uniform sampler2D t,nt,mrT,gd,wT;uniform mat4 mrM;uniform vec4 mrP,mrE,gr;uniform vec2 mrK,rp;uniform float qa,tm,gk,sn_;uniform mat3 cr;uniform vec3 cw;varying vec2 u;
void main(){vec3 c=texture2D(t,u).rgb;float dz=texture2D(dp,u).r,glz=0.;if(dz<.99999&&dz>.02){vec3 vr=vec3((u*2.-1.)*cp.zw,-1.);float ds=lin(dz)*length(vr);vec3 rd=normalize(cr*vr);
if(mrK.x>0.&&dz>.02&&ds<140.){vec3 P=cw+rd*ds;vec2 o=P.xz-mrP.xy,l=vec2(dot(o,mrE.xy),dot(o,vec2(-mrE.y,mrE.x)));float kd=mrP.w,b=kd>.5&&kd<1.5?mrE.z-length(o):min(mrE.z-abs(l.x),mrE.w-abs(l.y)),tl=(kd<.5?.009:kd<1.5?.02:.12)+ds*.0016,m=smoothstep(0.,kd<.5?.05:kd<1.5?.12:9.,b)*(1.-smoothstep(tl,tl*2.,abs(P.y-mrP.z)));
if(m>.002){float n1=textureLod(nt,P.xz*.061,0.).r,n2=textureLod(nt,P.xz*.37+.3,0.).r,cs_=clamp(-rd.y,0.,1.),fr=pow(1.-cs_,5.),f,lo;vec2 of;vec3 tn=vec3(1.);
if(kd<.5){f=.05+.62*fr;lo=2.1;of=vec2(n2-.5,n1-.5)*.012;f*=.75+.5*n1;}
else if(kd<1.5){float sc_=1.-smoothstep(.0,.05,abs(textureLod(nt,vec2(P.x*.9+P.z*.35,P.z*.05-P.x*.12),0.).r-.5));f=(.16+.72*fr)*(1.-.35*sc_);lo=1.1+n1;of=vec2(n1-.5,n2-.5)*.02;c*=vec3(.74,.86,.95);c+=c*sc_*.22;}
else{float w=smoothstep(.40,.62,textureLod(nt,P.xz*.0125+.17,0.).r*.7+n1*.3);float ck=1.-smoothstep(.0,.02,abs(textureLod(nt,P.xz*.022+.4,0.).r-.5));c=mix(c,c*vec3(.22,.36,.46)*(1.+ck*1.4),w*.86);f=(.08+.62*fr)*w*(1.-.8*sn_);lo=1.3+n2*1.4;of=vec2(n1-.5,n2-.5)*.026;glz=0.;}
vec4 q=mrM*vec4(P,1.);vec2 uv=q.xy/q.w+of,e=vec2(1.7)*rp*exp2(lo);float a=ign(gl_FragCoord.xy)*6.2832;vec2 r1_=vec2(cos(a),sin(a))*e,r2_=vec2(-r1_.y,r1_.x);vec3 R=(textureLod(mrT,uv+r1_,lo).rgb+textureLod(mrT,uv-r1_,lo).rgb+textureLod(mrT,uv+r2_,lo).rgb+textureLod(mrT,uv-r2_,lo).rgb)*.25;
c=mix(c,min(R,vec3(9.)),clamp(f*m*mrK.x,0.,.92));}}
// tapdalanıb buz bağlamış yer: kanat və bina ətrafı, trasdakı buz ləkələri. Ekrandakı əşyalar və işıqlar uzanaraq əks olunur
if(qa>.5&&gr.z<.5&&dz>.02&&ds<70.){vec3 P=cw+rd*ds;vec2 g_=(P.xz+vec2(${OX.toFixed(3)},${OZ.toFixed(3)}));float w=texture2D(wT,g_/vec2(${(2*OX).toFixed(3)},${(2*OZ).toFixed(3)})).r;vec2 gu=clamp(g_/${(M*D.st).toFixed(6)},vec2(0.),vec2(${D.nx-1}.,${D.ny-1}.));float dd=texture2D(gd,(gu+.5)/vec2(1560.,744.)).a*127.5,gro=1.-smoothstep(14.,18.,dd);
if(w>.24||gro>.01){float n1=textureLod(nt,P.xz*.034+.2,0.).r,n2=textureLod(nt,P.xz*.21,0.).r;glz=max(smoothstep(.25,.7,w)*smoothstep(.50,.64,n1*.75+n2*.25),smoothstep(.66,.71,textureLod(nt,P.xz/760.,1.5).r)*gro*(.45+.4*n2))*gk;
if(glz>.02){vec3 nx=dFdx(P),ny=dFdy(P),N=cross(nx,ny);float nl_=length(N);N=nl_>1e-9?N/nl_:vec3(0.,1.,0.);if(dot(N,rd)>0.)N=-N;glz*=smoothstep(.86,.95,N.y)*(1.-smoothstep(45.,70.,ds));
if(glz>.02){N=normalize(mix(N,vec3(0.,1.,0.),.35)+vec3(n2-.5,0.,n1-.5)*.09);vec3 rr=reflect(rd,N);float f=.05+.75*pow(1.-clamp(-dot(rd,N),0.,1.),5.),j=ign(gl_FragCoord.xy+floor(fract(tm*7.13)*61.)*5.588),t_=.25+j*.35,pd=0.;vec3 hc_=vec3(-1.);mat3 vm_=transpose(cr);
for(int i=0;i<22;i++){vec3 q=vm_*(P+rr*t_-cw);if(q.z>-cp.x)break;vec2 s=q.xy/(-q.z)/cp.zw*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;float sd=texture2D(dp,s).r;float df=-q.z-lin(sd);if(sd<.99999&&df>.03&&df<.35+t_*.45){hc_=texture2D(t,s).rgb*smoothstep(0.,.08,min(min(s.x,1.-s.x),min(s.y,1.-s.y)));break;}t_*=1.24;t_+=.12;}
if(hc_.x>=0.)c=mix(c,min(hc_,vec3(8.)),clamp(f*glz*.85,0.,.34));c*=mix(vec3(1.),vec3(.80,.90,1.),glz*.5);}}}}}
gl_FragColor=vec4(c,glz);}`,U);
const mAdd=mk(`uniform sampler2D t,b3;uniform vec4 gr;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb+texture2D(b3,u).rgb*(.4+gr.y),1.);}`,U);
// ---- v41: işıq şüaları (həcmli işıq). Baxış xətti boyunca addım-addım: projektorun konusu, alın fənəri, pəncərədən düşən günəş; kölgə xəritəsi şüanı kəsir
const mVol=mk(DG+`uniform sampler2D nt,lsm0,lsm1,msm0;uniform mat4 lsx[3],msx[2];uniform vec4 lsn[3];uniform vec2 lsi;uniform vec3 lsk,vk,scl,sw,cw,hd,vh;uniform mat3 cr;uniform float tm,ln;uniform vec4 lp[${NLM}],ld[${NLM}],hp;uniform vec3 lc[${NLM}];varying vec2 u;
float upk(vec4 v){return dot(v,vec4(5.93718141e-8,1.51991844e-5,.00389099121,.99609375));}
float s1(sampler2D m,mat4 M,vec4 q,vec3 P){vec4 h=M*vec4(P,1.);if(h.w<=0.)return 1.;vec3 p=h.xyz/h.w;if(max(abs(p.x-.5),abs(p.y-.5))>.495||p.z>1.)return 1.;return step(h.w-.12,q.x*q.y/(q.y-upk(texture2D(m,p.xy))*(q.y-q.x)));}
float du(vec3 p){return .35+1.3*textureLod(nt,p.xz*.052+vec2(p.y*.037+tm*.004,p.y*.043),0.).r;}
void main(){vec3 vr=vec3((u*2.-1.)*cp.zw,-1.);float dz=texture2D(dp,u).r,ds=dz>.99999?300.:lin(dz)*length(vr);vec3 rd=normalize(cr*vr),S=vec3(0.);float j=ign(gl_FragCoord.xy+floor(fract(tm*7.13)*61.)*5.588);
if(vk.x>0.&&ln>.01){int nd_=0;for(int i=0;i<${NLM};i++){vec4 L=lp[i];if(L.w<=0.||nd_>5)break;if(ld[i].w<.5)continue;vec3 o=L.xyz-cw;float b=dot(o,rd),r2=21.*21.-dot(o,o)+b*b;if(r2<=0.)continue;float hf=sqrt(r2),a=max(b-hf,0.),e=min(b+hf,ds);if(e<=a)continue;nd_++;float st=(e-a)/9.,A=0.;
for(int k=0;k<9;k++){vec3 p=cw+rd*(a+(float(k)+j)*st),v=p-L.xyz;float d2=dot(v,v),d=sqrt(d2),c=dot(v,ld[i].xyz)/max(d,.01);float q=smoothstep(.70,.90,c)*(1.-smoothstep(12.,21.,d))/(d2*.22+4.);if(q<=0.)continue;
if(float(i)==lsi.x)q*=mix(1.,s1(lsm0,lsx[0],lsn[0],p),lsk.x);else if(float(i)==lsi.y)q*=mix(1.,s1(lsm1,lsx[1],lsn[1],p),lsk.y);A+=q*du(p);}
S+=lc[i]*L.w*A*st*vk.x*ln;}
if(hp.w>0.){float e=min(ds,34.),st=e/9.,A=0.;for(int k=0;k<9;k++){float t=(float(k)+j)*st;vec3 p=cw+rd*t,v=p-hp.xyz;float d=length(v),c=dot(v,hd)/max(d,.01);A+=smoothstep(.93,.992,c)*smoothstep(1.2,3.2,d)*exp(-d*.07)/(d*d*.02+1.6)*du(p);}S+=vec3(.93,.97,1.)*A*st*vk.x*hp.w*14.;}}
if(vk.y>0.){float e=min(ds,vk.z),st=e/22.,A=0.;for(int k=0;k<22;k++){vec3 p=cw+rd*((float(k)+j)*st);vec3 q=(msx[0]*vec4(p,1.)).xyz;float l=max(abs(q.x-.5),abs(q.y-.5))>.495?vh.y:step(q.z-.0009,upk(texture2D(msm0,q.xy)));if(vh.x>.5&&p.y>vh.z)l=0.;A+=l*du(p);}
float g=.62,m=dot(rd,sw);S+=scl*A*st*vk.y*(.35+(1.-g*g)/pow(1.+g*g-2.*g*m,1.5)*.4);}
gl_FragColor=vec4(min(S,vec3(6.)),1.);}`,U);
const SO_=DG+CLD+FILM+`uniform sampler2D t,b1,b2,ao,ry,nt,s0,s1,vl;uniform vec4 gr;uniform float gk;uniform float smk,tso;uniform float ex,sp,tm,red,cold,ko,cy,qa,qr,shp,cl_,ct,cs;uniform vec3 sun,fc,scl,sw,fk,cw;uniform mat3 cr;uniform vec2 rp;uniform vec3 vk;uniform float ln,hz;uniform vec4 lp[${NLM}],ld[${NLM}],hp;uniform vec3 lc[${NLM}],hd,am;uniform sampler2D lsm0,lsm1,lsm2,msm0,msm1;uniform mat4 lsx[3],msx[2];uniform vec4 lsn[3];uniform vec2 lsi;uniform float msk;uniform vec3 lsk,msa,msd;varying vec2 u;
float upk(vec4 v){return dot(v,vec4(5.93718141e-8,1.51991844e-5,.00389099121,.99609375));}
vec2 vog(int i,float n,float a){float r=sqrt((float(i)+.5)/n),t=float(i)*2.39996+a;return vec2(cos(t),sin(t))*r;}
// lampanın kölgəsi: əvvəl maneə axtarılır, sonra kənar maneədən uzaqlaşdıqca yumşalır (q: yaxın, uzaq, miqyas, lampanın ölçüsü)
float lsh(sampler2D m,mat4 M,vec4 q,vec3 P,vec3 N,float a){vec4 h=M*vec4(P+N*.035,1.);if(h.w<=0.)return 1.;vec3 p=h.xyz/h.w;float e=max(abs(p.x-.5),abs(p.y-.5));if(e>.495||p.z>1.)return 1.;
float d=h.w,k=q.x*q.y,g=q.y-q.x,bs=.03+d*.006,rb=clamp(q.w*q.z*.6/d,.0015,.03),b=0.,n=0.;for(int i=0;i<7;i++){float z=k/(q.y-upk(texture2D(m,p.xy+vog(i,7.,a)*rb))*g);if(z<d-bs){b+=z;n+=1.;}}if(n<.5)return 1.;b/=n;
float r=clamp(q.w*(d-b)/b*q.z/d,.0009,.024),s=0.;for(int i=0;i<10;i++){float z=k/(q.y-upk(texture2D(m,p.xy+vog(i,10.,a+1.7)*r))*g);s+=step(d-bs,z);}return mix(s/10.,1.,smoothstep(.40,.49,e));}
float msh(sampler2D m,mat4 M,vec3 P,float a,float r,float bs,out float e){vec3 p=(M*vec4(P,1.)).xyz;e=max(abs(p.x-.5),abs(p.y-.5));if(e>.495||p.z>1.)return 1.;float s=0.;for(int i=0;i<8;i++)s+=step(p.z-bs,upk(texture2D(m,p.xy+vog(i,8.,a)*r)));return s/8.;}
vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
vec3 aces(vec3 c){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(B*fit(A*(c/.6)),0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float fa(float x){return x*inversesqrt(1.+.4053*x*x);}
void main(){vec2 d=u-.5;float r=dot(d,d);vec4 c4_=texture2D(t,u);vec3 c=c4_.rgb;float glz=c4_.a*gk;if(qa>.5){vec2 ca=d*r*.0042;c.r=texture2D(t,u+ca).r;c.b=texture2D(t,u-ca).b;}
// itiləmə: qonşu nöqtələrlə fərqi gücləndirir, amma onların hüdudundan çıxmır
if(false){vec3 n1=texture2D(t,u+vec2(rp.x,0.)).rgb,n2=texture2D(t,u-vec2(rp.x,0.)).rgb,n3=texture2D(t,u+vec2(0.,rp.y)).rgb,n4=texture2D(t,u-vec2(0.,rp.y)).rgb;vec3 mn=min(c,min(min(n1,n2),min(n3,n4))),mx=max(c,max(max(n1,n2),max(n3,n4)));c=clamp(c+(c-(n1+n2+n3+n4)*.25)*shp,mn,mx);}
float dz=texture2D(dp,u).r;
if(qa>.5){vec2 a=texture2D(ao,u).rg;c*=mix(1.,a.r,.9)*(1.-a.g*.3*(1.-min(1.,ln*3.)));}
// hava dumanı: hündürlüklə seyrəlir, günəş tərəfdə isti rəng alır
if(dz<.99999){vec3 vr=vec3((u*2.-1.)*cp.zw,-1.);float ds=dz>.02?lin(dz)*length(vr):0.;vec3 rd=normalize(cr*vr);

#ifndef DAY_
if(ln>.01){vec3 P=cw+rd*ds,al_=min(c/am,vec3(1.15)),E=vec3(0.),hz_=vec3(0.);vec3 nx=dFdx(P),ny=dFdy(P),N=cross(nx,ny);float nl_=length(N);N=nl_>1e-9?N/nl_:vec3(0.,1.,0.);if(dot(N,rd)>0.)N=-N;N=normalize(mix(N,vec3(0.,1.,0.),smoothstep(60.,220.,ds)));float ja=ign(gl_FragCoord.xy+floor(fract(tm*7.13)*61.))*6.2832;
for(int i=0;i<${NLM};i++){vec4 L=lp[i];if(L.w<=0.)break;vec3 v=L.xyz-P;float d2=dot(v,v),id=inversesqrt(d2+.02);vec3 lv=v*id;float cn=ld[i].w>.5?smoothstep(-.1,.75,dot(-lv,ld[i].xyz))*1.+.05:1.;
float sh_=1.;if(dz>.02&&ds<130.){if(float(i)==lsi.x)sh_=mix(1.,lsh(lsm0,lsx[0],lsn[0],P,N,ja),lsk.x);else if(float(i)==lsi.y)sh_=mix(1.,lsh(lsm1,lsx[1],lsn[1],P,N,ja),lsk.y);}
if(dz>.02){float fo_=1./(ld[i].w>.5?d2*.5+110.:d2+9.);E+=lc[i]*L.w*cn*sh_*(max(dot(N,lv),0.)*.85+.15)*fo_;float sp_=pow(max(dot(N,normalize(lv-rd)),0.),mix(26.,150.,glz))*(.05+2.2*glz)*step(.8,N.y);c+=lc[i]*L.w*cn*sh_*sp_*fo_*ln*.5;}
vec3 o=L.xyz-cw;float b=dot(o,rd),h=sqrt(max(dot(o,o)-b*b,.0))+.35;hz_+=lc[i]*min(L.w,7.)*(fa((ds-b)/h)+fa(b/h))/h*(ld[i].w>.5?.3:1.);}
if(hp.w>0.){vec3 v=P-hp.xyz;float d=length(v);vec3 lv=v/max(d,.01);float a=dot(lv,hd),sp_=smoothstep(.70,.985,a)*.85+smoothstep(.93,.998,a)*1.1+smoothstep(.2,.9,a)*.2;if(dz<=.02)E+=vec3(.5,.52,.55)*hp.w;else E+=vec3(.93,.97,1.)*hp.w*sp_*(lsk.z>0.&&d<68.&&sp_>.001?mix(1.,lsh(lsm2,lsx[2],lsn[2],P,N,ja),lsk.z):1.)*(max(dot(N,-lv),0.)*.7+.3)*560./(d*d+300.)*smoothstep(.9,1.9,d)*exp(-d*.0065);}
// ayın kölgəsi yalnız ay işığını azaldır, lampanın işığına toxunmur
if(msk>.01&&dz>.02){float e0,e1,s=msh(msm0,msx[0],P+N*.05,ja,.0011,.0004,e0),w=smoothstep(.42,.49,e0);if(w>0.)s=mix(s,msh(msm1,msx[1],P+N*.5,ja,.0007,.0009,e1),w);c*=mix(vec3(1.),msa/(msa+msd*max(dot(N,sw),0.)),(1.-s)*msk);}
c+=al_*E*ln+hz_*hz*ln;}
#endif

// buludun kölgəsi: nöqtədən günəşə gedən xətt bulud təbəqəsini harada kəsir
if(tso>.01&&dz>.02){vec3 P=cw+rd*ds;vec2 a=(P.xz+vec2(${OX.toFixed(3)},${OZ.toFixed(3)}))/vec2(${(2*OX).toFixed(3)},${(2*OZ).toFixed(3)}),b=min(a,1.-a);float e=clamp(min(b.x,b.y)*20.,0.,1.);if(e>0.){float s=1.-mix(texture2D(s0,a).r,texture2D(s1,a).r,smk);c*=mix(vec3(1.),vec3(.45,.49,.57),s*e*tso*smoothstep(.1,.85,dot(c,vec3(.3,.5,.2))));}}
if(cs>.01){vec3 P=cw+rd*ds;vec2 Q=P.xz+sw.xz*((4175.-P.y)/max(sw.y,.22));float sh_=cden(nt,Q,.22,cl_,ct,cmod(nt,Q,ct),3.4);c*=mix(vec3(1.),vec3(.38,.43,.54),sh_*cs*(1.-smoothstep(9000.,26000.,ds))*smoothstep(.12,1.1,dot(c,vec3(.3,.5,.2))));}
if(fk.x>0.&&dz>.02){float ry_=abs(rd.y)<1e-4?1e-4:rd.y;float am=fk.x*exp(-(cy-fk.z)*fk.y)*(1.-exp(-ds*ry_*fk.y))/(ry_*fk.y);float f=1.-exp(-max(am,0.)),sd_=max(dot(rd,sw),0.);c=mix(c,mix(fc,scl*1.12,pow(sd_,6.)*.5+sd_*sd_*.16),clamp(f,0.,mix(.88,.996,smoothstep(.0012,.006,fk.x))));}}
else if(fk.x>1.3e-4){vec3 rd=normalize(cr*vec3((u*2.-1.)*cp.zw,-1.));float f=1.-exp(-fk.x*exp(-(cy-fk.z)*fk.y)/(fk.y*max(rd.y,.012)));c=mix(c,fc,clamp(f,0.,.97)*smoothstep(1.3e-4,3.2e-4,fk.x));}
if(sp>.01){vec2 s=d*sp*r*.26*(dz>.99999?.18:1.);c*=1.3;for(int i=1;i<=6;i++)c+=texture2D(t,u-s*float(i)).rgb*(1.-float(i)*.09);c/=5.41;}
if(ko>.01){vec2 k=vec2(cos(tm*2.6),sin(tm*3.4))*.016*ko;c=(c*.7+texture2D(t,u+k).rgb+texture2D(t,u-k*1.3).rgb+texture2D(b1,u).rgb*0.)/2.7;}
if(vk.x+vk.y>0.)c+=texture2D(vl,u).rgb;vec3 g1=texture2D(b1,u).rgb,g2=texture2D(b2,u).rgb;c+=g1*.5+g2*.75+g2*vec3(.26,.05,.01)*gr.y;if(sun.z>0.){vec2 lu=u*vec2(cp.z/cp.w,1.),le=u-sun.xy;le.x*=cp.z/cp.w;float dt_=smoothstep(.5,.72,textureLod(nt,lu*.7+.13,2.5).r);c+=scl*dt_*sun.z*exp(-dot(le,le)*2.2)*.16;}
if(qr>.5)c+=scl*texture2D(ry,u).r*.34;
if(sun.z>0.){vec2 e=u-sun.xy;e.x*=1.6;float f=sun.z*exp(-dot(e,e)*5.);c+=scl*f*.22;vec2 gq=.5-(sun.xy-.5)*.55;c+=texture2D(b2,gq+(u-gq)*.7).rgb*vec3(.5,.8,1.)*sun.z*.08;}
c=aces(c*ex*1.04);float l=dot(c,vec3(.2126,.7152,.0722));c=film(c,gr.xy,cold);c=mix(c,c*vec3(.88,.96,1.1),cold*.5);
c=mix(c,vec3(dot(c,vec3(.33))),ko*.55);c*=1.-ko*smoothstep(.02,.42,r+ko*.12);c*=1.-r*.5;c=mix(c,vec3(.75,.05,.03)*l*2.,red*.6*smoothstep(.1,.55,r));
c=pow(c,vec3(1./2.2));c+=(h(floor(u/rp)*.731+tm)-.5)*mix(.020,.006,smoothstep(.0,.7,l));gl_FragColor=vec4(c,1.);}`,mOut=mk(SO_,U),mOutD=mk('#define DAY_\n'+SO_,U);mOutD.ok_=0;
// zamanla yığma: cari kadrın 9 nöqtəsi + əvvəlki nəticənin hərəkətə görə tapılmış yeri. Alfa .5 oyunçudur (öz hərəkəti ilə qaytarılır), .75 başqa hərəkət edənlərdir
const TU={t:{value:null},hs:{value:null},sc:{value:null},dp:U.dp,cp:U.cp,cr:U.cr,cw:U.cw,sz:{value:new T.Vector2()},os:{value:new T.Vector2()},jt:{value:new T.Vector2()},pv:{value:new T.Matrix4()},hm:{value:new T.Matrix4()},hp3:{value:new T.Vector4()},rst:{value:1},vt:{value:null},lt:{value:null},ht:{value:null}};
// 1-ci addım, kiçik ölçüdə: hər nöqtənin hərəkəti və ətrafındakı rənglərin həddi (üç təsvir birdən)
const mMV=mk(DG+`layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;uniform sampler2D t,sc;uniform vec2 sz,os,jt;uniform mat4 pv,hm;uniform mat3 cr;uniform vec3 cw;uniform vec4 hp3;
vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}
void main(){ivec2 c=ivec2(gl_FragCoord.xy),hi=ivec2(sz)-1;vec3 m1=vec3(0.),m2=vec3(0.),mn=vec3(9.),mx=vec3(-9.);float db=1.;ivec2 bo=ivec2(0);
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 o=ivec2(i,j),p=clamp(c+o,ivec2(0),hi);vec3 s=Y(texelFetch(t,p,0).rgb);m1+=s;m2+=s*s;if(i*j==0){mn=min(mn,s);mx=max(mx,s);float z=texelFetch(dp,p,0).r;if(z<db){db=z;bo=o;}}}
m1/=9.;m2=sqrt(max(m2/9.-m1*m1,0.));float a_=texelFetch(sc,clamp(c+bo,ivec2(0),hi),0).a;vec2 ud=(vec2(c+bo)+.5-jt)/sz;float l=lin(db);vec3 P=cw+cr*vec3((ud*2.-1.)*cp.zw*l,-l);
bool he=a_>.4&&a_<.6;if(he||hp3.w>0.&&distance(P,hp3.xyz)<hp3.w)P=(hm*vec4(P,1.)).xyz;
vec4 h=pv*vec4(P,1.);vec2 mv=h.xy/h.w*.5+.5-ud;float sp=length(mv*os),gm=mix(1.7,1.05,clamp(sp*.06,0.,1.));
o0=vec4(mv,max(min(.16,sp*.006),a_>.6&&a_<.9?.34:he?(abs(texelFetch(sc,c,0).a-a_)>.1||mx.x-mn.x>.18?.38:.12):0.),h.w>0.?1.:0.);o1=vec4(max(m1-m2*gm,mn),1.);o2=vec4(min(m1+m2*gm,mx),1.);}`,TU,{glslVersion:T.GLSL3});
// 2-ci addım, tam ekran ölçüsündə: yeni nöqtələr yığılmış şəklə qatılır
const mTA=mk(`uniform sampler2D t,hs,vt,lt,ht;uniform vec2 sz,os,jt;uniform float rst;varying vec2 u;
vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 IY(vec3 c){float a=c.x-c.z;return vec3(a+c.y,c.x+c.z,a-c.y);}
void main(){vec2 q=u*sz+jt,cf=floor(q),f=q-cf-.5,s_=vec2(f.x<0.?-1.:1.,f.y<0.?-1.:1.),af=abs(f),b=1.-af;ivec2 hi=ivec2(sz)-1,c=clamp(ivec2(cf),ivec2(0),hi),n=clamp(c+ivec2(s_),ivec2(0),hi);
vec4 w=exp(-1.9*vec4(dot(af,af),b.x*b.x+af.y*af.y,af.x*af.x+b.y*b.y,dot(b,b)));
vec3 col=Y((texelFetch(t,c,0).rgb*w.x+texelFetch(t,ivec2(n.x,c.y),0).rgb*w.y+texelFetch(t,ivec2(c.x,n.y),0).rgb*w.z+texelFetch(t,n,0).rgb*w.w)/(w.x+w.y+w.z+w.w)),o=col;
vec4 v=texelFetch(vt,c,0);vec2 fd=f*os/sz,uh=u+v.xy;float a=max(mix(.045,.17,exp(-dot(fd,fd)*2.2)),v.z);
if(rst<.5&&v.w>.5&&uh.x>0.&&uh.x<1.&&uh.y>0.&&uh.y<1.){vec2 tp=1./os,p=uh*os,g=floor(p-.5)+.5,r=p-g,w0=r*(-.5+r*(1.-.5*r)),w1=1.+r*r*(-2.5+1.5*r),w2=r*(.5+r*(2.-1.5*r)),w3=r*r*(-.5+.5*r),wm=w1+w2,t0=(g-1.)*tp,t3=(g+2.)*tp,tm_=(g+w2/wm)*tp;
float ka=wm.x*w0.y,kb=w0.x*wm.y,km=wm.x*wm.y,kd=w3.x*wm.y,ke=wm.x*w3.y;vec3 H=Y((texture2D(hs,tm_).rgb*km+texture2D(hs,vec2(tm_.x,t0.y)).rgb*ka+texture2D(hs,vec2(t0.x,tm_.y)).rgb*kb+texture2D(hs,vec2(t3.x,tm_.y)).rgb*kd+texture2D(hs,vec2(tm_.x,t3.y)).rgb*ke)/(km+ka+kb+kd+ke));
bool nn_=sz.x>=os.x*.99;vec3 lo=min(nn_?texelFetch(lt,c,0).rgb:texture2D(lt,q/sz).rgb,col),up=max(nn_?texelFetch(ht,c,0).rgb:texture2D(ht,q/sz).rgb,col),e=.5*(up-lo)+1e-4,ce=.5*(up+lo),d=H-ce,q3=abs(d/e);float mq=max(q3.x,max(q3.y,q3.z));if(mq>1.)H=ce+d/mq;a=max(a,.42*smoothstep(.12,.7,(col.x-H.x)/(col.x+.15)));o=mix(H,col,a);}
gl_FragColor=vec4(max(IY(o),0.),a);}`,TU);
// 3-cü addım: ekrana kəskin çıxış (1:1)
const mSh=mk(`uniform sampler2D t;uniform float shp,tm;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){ivec2 c=ivec2(gl_FragCoord.xy),hi=textureSize(t,0)-1;vec4 m4=texelFetch(t,c,0);float ka=smoothstep(.15,.34,m4.a)*step(.58,shp);vec3 m=m4.rgb,a=texelFetch(t,ivec2(c.x,max(c.y-1,0)),0).rgb,b=texelFetch(t,ivec2(max(c.x-1,0),c.y),0).rgb,d=texelFetch(t,ivec2(min(c.x+1,hi.x),c.y),0).rgb,e=texelFetch(t,ivec2(c.x,min(c.y+1,hi.y)),0).rgb,o=m+(m*4.-a-b-d-e)*.25*mix(shp,-.62,ka);o=clamp(o,min(m,min(min(a,b),min(d,e))),max(m,max(max(a,b),max(d,e))));gl_FragColor=vec4(o+(h(u*917.+tm)-.5)/170.,1.);}`,{t:U.t,shp:U.shp,tm:U.tm});
// daxili ölçüdən ekrana: kənarları qoruyan kəskinləşdirmə
const mUp=mk(`uniform sampler2D t;uniform vec2 px;uniform float shp,tm;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 p=u/px,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),wm=w1+w2,t0=(c-1.)*px,t3=(c+2.)*px,tm_=(c+w2/wm)*px;
vec3 m=texture2D(t,tm_).rgb,a=texture2D(t,vec2(tm_.x,t0.y)).rgb,b=texture2D(t,vec2(t0.x,tm_.y)).rgb,d=texture2D(t,vec2(t3.x,tm_.y)).rgb,e=texture2D(t,vec2(tm_.x,t3.y)).rgb;float ka=wm.x*w0.y,kb=w0.x*wm.y,km=wm.x*wm.y,kd=w3.x*wm.y,ke=wm.x*w3.y;
vec3 o=(m*km+a*ka+b*kb+d*kd+e*ke)/(km+ka+kb+kd+ke);o+=(m*4.-a-b-d-e)*.25*shp;o=clamp(o,min(m,min(min(a,b),min(d,e))),max(m,max(max(a,b),max(d,e))));gl_FragColor=vec4(o+(h(u*917.+tm)-.5)/170.,1.);}`,{t:U.t,px:U.px,shp:U.shp,tm:U.tm});
let MV,hA,hB,jn=0,hr=1,J2=[0,0];const HAL=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r},pvM=new T.Matrix4(),hM=new T.Matrix4(),hI=new T.Matrix4(),lp3=new T.Vector3(),lq3=new T.Quaternion();let lf3=0;
let rf,a3,b3,vA,vB,fin,rt,a1,b1,a2,b2,o1,o2,r1,r2,W=0,Hh=0,sw=0,sh=0,scale=1,slow=0,fast=0;const v2=new T.Vector2(),v3=new T.Vector3();
// q: 2 = hamısı, 1 = AO-suz, 0 = yalnız duman və itiləmə
// yaxında buzlu yer varmı (əks keçidi yalnız onda işləyir)
const gzP=new T.Vector3(1e9);let gzV=0;const glzN=p=>{if(Math.hypot(p.x-gzP.x,p.z-gzP.z)<5)return gzV;gzP.copy(p);gzV=0;const I=WRU.value.image,D_=I.data,w=I.width,h=I.height,c=D_.length/(w*h);for(let j=-6;j<=6&&!gzV;j++)for(let i=-6;i<=6;i++){const x=p.x+i*11,z=p.z+j*11;if(w>1){const u=(x+OX)/(2*OX)*w|0,v=(z+OZ)/(2*OZ)*h|0;if(u>=0&&v>=0&&u<w&&v<h&&D_[(v*w+u)*c]>62){gzV=1;break}}if(iceN(x,z)>.04&&dist(x,z)<19){gzV=1;break}}return gzV};
const api={gz:1,vg:.0005,vs:1,occ:0,eye:0,snap:0,on:true,ms:4,q:coarse?1:2,ok:ren.capabilities.isWebGL2&&(ren.extensions.has('EXT_color_buffer_float')||ren.extensions.has('EXT_color_buffer_half_float')),U,get scale(){return scale},set scale(v){scale=v;W=0}};
const R=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer:false,magFilter:T.LinearFilter,minFilter:T.LinearFilter,...o});
function resize(w,h){W=w;Hh=h;for(const x of[rf,a3,b3,vA,vB,fin,rt,a1,b1,a2,b2,o1,o2,r1,r2,hA,hB])x&&x.dispose();hA=R(w,h);hB=R(w,h);hr=1;jn=0;sw=Math.max(8,Math.round(w*scale));sh=Math.max(8,Math.round(h*scale));
const dT=new T.DepthTexture(sw,sh);dT.type=T.UnsignedIntType;dT.format=T.DepthFormat;dT.minFilter=dT.magFilter=T.NearestFilter;rt=R(sw,sh,{depthBuffer:true,samples:api.ms,depthTexture:dT});
const x=sw>>2,y=sh>>2;a1=R(x,y);b1=R(x,y);a2=R(x>>1,y>>1);b2=R(x>>1,y>>1);rf=R(sw,sh);a3=R(Math.max(4,x>>3),Math.max(4,y>>3));b3=R(Math.max(4,x>>3),Math.max(4,y>>3));vA=R(sw>>2,sh>>2);vB=R(sw>>2,sh>>2);const B={type:T.UnsignedByteType};o1=R(sw>>1,sh>>1,B);o2=R(sw>>1,sh>>1,B);r1=R(x,y,B);r2=R(x,y,B);fin=R(sw,sh,B);MV&&MV.dispose();MV=new T.WebGLMultipleRenderTargets(sw,sh,3,{type:T.HalfFloatType,depthBuffer:false,magFilter:T.NearestFilter,minFilter:T.NearestFilter});for(const i of[1,2])MV.texture[i].magFilter=MV.texture[i].minFilter=T.LinearFilter;U.shp.value=scale<.99?.6:.55}
const pass=(m,src,dst,pw,ph,dx,dy)=>{q.material=m;U.t.value=src.texture;U.px.value.set(1/pw,1/ph);U.dir.value.set(dx||0,dy||0);ren.setRenderTarget(dst);ren.render(sc,oc)};
api.render=(scene,cam,o={})=>{const o_=o;ren.info.reset();if(!api.on||!api.ok){ren.setRenderTarget(null);ren.render(scene,cam);drawP(cam,null);return}
ren.getDrawingBufferSize(v2);if(v2.x!=W||v2.y!=Hh)resize(v2.x,v2.y);
// kadr yarım nöqtə daxilində sürüşdürülür (16 yer)
cam.updateMatrixWorld();const E_=cam.projectionMatrix.elements,e8=E_[8],e9=E_[9],PU=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);{const n=1+jn++%16;J2=api.lite?[0,0]:[HAL(n,2)-.5,HAL(n,3)-.5];E_[8]=e8-2*J2[0]/sw;E_[9]=e9-2*J2[1]/sh;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
ren.setRenderTarget(rt);LSH.pre();ren.render(scene,cam);LSH.post(U);E_[8]=e8;E_[9]=e9;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();MRR.render(scene,cam,sw,sh);{const s=MRR.cur;U.mrK.value.set(MRR.k,0);if(MRR.k>0){U.mrT.value=MRR.t;U.mrM.value.copy(MRR.M);U.mrP.value.set(s.x,s.z,s.y,s.kd);U.mrE.value.set(s.ex,s.ez,s.hx,s.hz)}}
const ty=Math.tan(cam.fov*Math.PI/360);U.dp.value=rt.depthTexture;U.cp.value.set(cam.near,cam.far,ty*cam.aspect,ty);U.sv.value.copy(sunDir).transformDirection(cam.matrixWorldInverse);U.sw.value.copy(sunDir);U.cr.value.setFromMatrix4(cam.matrixWorld);U.cy.value=cam.position.y;U.cw.value.copy(cam.position);TRM.tick(Math.min(.1,Math.max(0,(o.t||0)-(api.lt||0))));U.tso.value=TRM.ok&&sunDir.y>.015?clamp((WS.si-.25)/2,0,1):0;U.cs.value=clamp(1-WS.sn*2.2,0,1)*clamp((WS.si-.6)/2.6,0,1)*.85;
U.fc.value.copy(WS.hor).lerp(WS.top,.3*clamp(1-WS.sn*2,0,1));U.scl.value.copy(WS.sun).multiplyScalar(Math.min(1,WS.si/3));U.fk.value.x=clamp(WS.fog*(WS.sn>.3?1.15:.8),6.5e-5,WS.fog>.0015?.055:WS.sn>.05?.0022:4.5e-4);U.rp.value.set(1/sw,1/sh);LMP.tick(cam,U);
v3.copy(cam.position).addScaledVector(sunDir,1000).project(cam);const vis=v3.z<1&&Math.abs(v3.x)<1.4&&Math.abs(v3.y)<1.4?clamp(1.4-Math.max(Math.abs(v3.x),Math.abs(v3.y)),0,1)*WS.vis*(1-.88*api.occ):0;{const o=WS.vis>.02?cloudSh(cam.position,sunDir,WS.cl,skyU.t.value):0,d=Math.min(.1,Math.max(0,(o_.t||0)-(api.lt||0))),b=v3.z<1?Math.max(0,1-Math.hypot(v3.x,v3.y)*.75):0;api.lt=o_.t||0;const e=d?1-Math.exp(-d*1.6):api.snap?1:0;api.occ+=(o-api.occ)*e;api.eye+=(b*WS.vis*(1-.7*api.occ)-api.eye)*(d?1-Math.exp(-d*2.2):api.snap?1:0)}U.sun.value.set(v3.x*.5+.5,v3.y*.5+.5,vis);
const qa=api.q>1,qr=api.q>0&&vis>0;
if(qa){pass(mAO,rt,o1,sw,sh);pass(mAB,o1,o2,o1.width,o1.height,1,0);pass(mAB,o2,o1,o1.width,o1.height,0,1)}
if(qr){pass(mRay,rt,r1,sw,sh);pass(mBlur,r1,r2,r1.width,r1.height,1,0);pass(mBlur,r2,r1,r1.width,r1.height,0,1)}
U.qa.value=qa?1:0;U.tm.value=(o.t||0)%10;U.rp.value.set(1/sw,1/sh);const sg_=WS.sn||0,gst=.62*(1-.92*Math.min(1,sg_*2.2))*(1-.85*Math.min(1,(SNF.fs?SNF.fs.value:0)*1.6)),rfo=qa&&api.gz&&gst>.06&&glzN(cam.position)||MRR.k>0;U.gk.value=rfo?gst:0;U.sn_.value=Math.min(1,sg_*2);if(rfo)pass(mRef,rt,rf,sw,sh);pass(mDown,rfo?rf:rt,a1,sw,sh);pass(mBlur,a1,b1,a1.width,a1.height,1,0);pass(mBlur,b1,a1,a1.width,a1.height,0,1);
pass(mBlur,a1,b2,a1.width,a1.height,2,0);pass(mBlur,b2,a2,a2.width,a2.height,0,1);if(!api.lite){pass(mBlur,a2,b2,a2.width,a2.height,1.5,0);pass(mBlur,b2,a2,a2.width,a2.height,0,1.5);
pass(mBlur,a2,b3,a2.width,a2.height,2,0);pass(mBlur,b3,a3,a3.width,a3.height,0,1);pass(mBlur,a3,b3,a3.width,a3.height,1.6,0);pass(mBlur,b3,a3,a3.width,a3.height,0,1.6)}U.b3.value=a3.texture;
{const nt_=clamp((3-DT.el)/7,0,1),lo_=clamp(1-Math.abs(DT.el-5)/9,0,1),hl=api.q>0&&api.hall?api.hall(cam.position):null,sn=WS.sn||0;U.gr.value.set(Math.max(lo_,.35),nt_,hl?1:0,.55+.25*lo_+.2*nt_);
const q_=api.q>0,sd=q_&&U.msm0.value&&DT.el>1&&WS.vis>.02?1:0;U.vk.value.set(q_&&U.ln.value>.01?api.vg*(1+1.5*sn+Math.min(1,WS.fog*2000)):0,sd?(hl?.014:lo_*.0011+sn*.0016)*WS.vis*api.vs:0,hl?16:28);U.vh.value.set(hl?1:0,hl?0:1,hl?hl.yD+3.5:0);
if(U.vk.value.x+U.vk.value.y>0){pass(mVol,rt,vB,vA.width,vA.height);pass(mBlur,vB,vA,vA.width,vA.height,1,0);pass(mBlur,vA,vB,vA.width,vA.height,0,1);U.vl.value=vB.texture}}
if(!api.lite)pass(mAdd,a2,b2,a2.width,a2.height);U.t.value=(rfo?rf:rt).texture;U.b1.value=a1.texture;U.b2.value=(api.lite?a2:b2).texture;U.ao.value=o1.texture;U.ry.value=r1.texture;U.qa.value=qa?1:0;U.qr.value=qr?1:0;U.ex.value=ren.toneMappingExposure*(1-.2*api.eye);U.sp.value=o.sp||0;U.tm.value=(o.t||0)%10;U.red.value=o.red||0;U.cold.value=o.cold||0;U.ko.value=o.ko||0;if(!mOutD.ok_&&GAME.run&&BR.gz&&!mOutD.cp_){mOutD.cp_=1;const o_=q.material;q.material=mOutD;ren.setRenderTarget(fin);ren.compileAsync(sc,oc).then(()=>{mOutD.ok_=1}).catch(()=>0);q.material=o_}q.material=mOutD.ok_&&U.ln.value<=.01?mOutD:mOut;ren.setRenderTarget(fin);ren.render(sc,oc);
if(api.lite){hr=1;pass(mUp,fin,null,sw,sh);drawP(cam,U);return}
{const j=lp3.distanceTo(cam.position)>4||Math.abs(lq3.dot(cam.quaternion))<.95||Math.abs(lf3-cam.fov)>6;lp3.copy(cam.position);lq3.copy(cam.quaternion);lf3=cam.fov;TU.t.value=fin.texture;TU.hs.value=hA.texture;TU.sc.value=rt.texture;TU.sz.value.set(sw,sh);TU.os.value.set(W,Hh);TU.jt.value.set(J2[0],J2[1]);TU.pv.value.copy(hr?PU:pvM);if(api.hero){hI.copy(api.hero.matrixWorld).invert();TU.hm.value.multiplyMatrices(hM,hI);hM.copy(api.hero.matrixWorld);TU.hp3.value.set(api.hero.position.x,api.hero.position.y+1,api.hero.position.z,api.hrad||0)}TU.rst.value=hr||j?1:0;hr=0;pvM.copy(PU);q.material=mMV;ren.setRenderTarget(MV);ren.render(sc,oc);TU.vt.value=MV.texture[0];TU.lt.value=MV.texture[1];TU.ht.value=MV.texture[2];q.material=mTA;ren.setRenderTarget(hB);ren.render(sc,oc);const x=hA;hA=hB;hB=x}
pass(mSh,hA,null,W,Hh);drawP(cam,U)};api.cut=()=>{hr=1};
api._=()=>({o1,r1,rt,fin,hA});
// səviyyələr: [təsvir ölçüsü, 0, son emal, lampa sayı, ekranın tam nöqtə sıxlığı, çıxış ölçüsü, qar dənəsinin payı]
const TR_=[[9,0,2,14,1,1,1],[1.1,0,2,14,1,1,1],[.95,0,2,12,1,1,1],[.87,0,2,10,1,1,.9],[.82,0,1,8,0,1,.8],[.77,0,1,6,0,1,.7],[.72,0,1,5,0,1,.6],[.68,0,0,4,0,1,.5],[.64,0,0,3,0,1,.4],[.61,0,0,2,0,1,.3],[.58,0,0,2,0,1,.25],[.55,0,0,1,0,1,.2],[.42,0,0,1,0,.85,.15]],TM_=TR_.length-1;
// auto: kadr LM ms-dən uzun çəkəndə enir, ehtiyat olanda qalxır. Oyunçunun əl ilə seçdiyi səviyyə dəyişmir
const GFX={auto:[window.PHL?window.PHS?6:8:0,TM_],high:[0,0],mid:[3,3],low:[7,7]},LM=36;let gfx='auto';const QK='sahdag3dq64',gl=ren.getContext(),X=api.ok&&gl.getExtension('EXT_disjoint_timer_query_webgl2');
const PR0=ren.getPixelRatio();let tr=0,cl=0,gt=0,av=1/60,jv=6,hot=0,cool=0,bad=-1,badc=9,bk=45,hold=0,young=30,qy=[],qn=0;
const sav=()=>{if(gfx=='auto')try{localStorage.setItem(QK,JSON.stringify({t:tr,c:cl,r:PWR.r.slice(0,60)}))}catch(e){}};
const setC=n=>{cl=clamp(n,0,2);api.crw=[1,.6,.35][cl];api.tny=[1,1.8,3][cl]*(tr>8?1.6:1);api.shn=cl+1;hold=1.2;hot=cool=0;sav()};
const setT=(n,sv=1)=>{tr=clamp(n,GFX[gfx][0],Math.max(GFX[gfx][1],api.any||0));const t=TR_[tr];api.ms=t[1];api.q=coarse?Math.min(1,t[2]):t[2];api.nl=Math.min(NLM,t[3]);api.gr=t[6];api.lite=tr>11;{const sm=coarse?1:clamp(Math.sqrt(9e5/(innerWidth*innerHeight)),1,1.5),r=(t[4]||coarse?PR0:Math.min(PR0,1))*Math.min(1,t[5]*sm);if(ren.getPixelRatio()!=r)ren.setPixelRatio(r);api.scale=Math.min(1,t[0]*(coarse?PR0*.8:sm)/r)}api.lod=tr<4?1:tr<5?1.25:tr<6?1.6:tr<7?2:tr<9?2.4:3.4;{const z=coarse?1024:tr<1?3072:tr<4?2048:tr<5?1536:tr<9?1024:768,s=sun.shadow,c=s.camera,e=tr<5?30:tr<9?26:20;if(c.right!=e){c.left=c.bottom=-e;c.right=c.top=e;c.updateProjectionMatrix()}if(s.mapSize.x!=z){s.mapSize.setScalar(z);if(s.map){s.map.dispose();s.map=null}s.needsUpdate=true}}api.tny=[1,1.8,3][cl]*(tr>8?1.6:1);hold=1;hot=cool=0;gt=0;if(sv)sav()};
setT(PWR.t,0);setC(PWR.c);
const rn_=api.render;api.render=(a,b,c)=>{let q=null;if(X&&!api.nq&&qy.length<4&&(qn++&3)==0){q=gl.createQuery();gl.beginQuery(X.TIME_ELAPSED_EXT,q)}rn_(a,b,c);if(q){gl.endQuery(X.TIME_ELAPSED_EXT);qy.push(q)}};
api.setT=setT;api.setC=setC;api.setG=k=>{gfx=GFX[k]?k:'auto';bad=-1;if(gfx=='auto'){setT(PWR.t,0);setC(PWR.c)}else{setT(GFX[gfx][0],0);setC(gfx=='low'?Math.max(1,PWR.c):0)}};Object.defineProperties(api,{tr:{get:()=>tr},cl:{get:()=>cl},gt:{get:()=>gt},av:{get:()=>av},jv:{get:()=>jv},gfx:{get:()=>gfx}});
// oyun görünməzdən əvvəl ölçmə: eyni səhnə bir neçə dəfə çəkilir, videokartın bitirməsi gözlənilir, səviyyə ona görə seçilir
api.calib=async(fn,st)=>{BR.gz=1;if(gfx!='auto'||api.cd||!api.ok)return;api.cd=1;const b=new Uint8Array(4),T0=performance.now(),L=api.clog=[];let up=PWR.sv?0:1,lo=99;const T0_=PWR.sv?Math.max(6,PWR.t-1):PWR.t;const gone=()=>performance.now()-T0>3200||st&&st();const one=()=>{const t=performance.now();fn();const j=performance.now()-t;ren.setRenderTarget(null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);return[performance.now()-t,j]};
// videokart boş duranda tezliyini salır və ilk kadrlar yavaş çıxır: vaxt azalmaqda davam edirsə, gözlənilir
const see=async w=>{let g=1e9,js=1e9,n=0,sl=0;const t=performance.now();for(;;){const a=one(),q=a[0]-a[1],o=g;js=Math.min(js,a[1]);g=Math.min(g,q);n++;L.push([tr,performance.now()-T0|0,q|0,a[1]|0]);if(q>o*.9)sl++;else sl=0;if(gone()||g<12&&n>1||sl>=2&&(performance.now()-t>w||g<20))break;await YLD_.s(4)}return[g,js]};
for(let i=0;i<9;i++){const[g,js]=await see(i?120:900);
// prosessor və videokart paralel işləyir: kadrın vaxtı ikisindən uzun olanıdır
jv=js;if(js>30&&cl<2){up=0;setC(cl+1);if(g<25){if(gone())break;continue}}if(g>32){up=0;lo=tr;{const mx=g>85&&tr>10?TM_:Math.min(11,T0_+(g>62?4:2));if(tr>=mx)break;setT(Math.min(mx,tr+(g>180?5:g>100?4:g>62?3:g>38?2:1)))}}else if(up&&g<11&&tr>0&&tr-1<lo)setT(tr-(g<6?2:1));else break;if(gone())break}PWR.t=tr;PWR.c=cl;av=1/45;hold=2;bad=-1;young=30;sav()};
api.adapt=(dt,js)=>{while(qy.length&&gl.getQueryParameter(qy[0],gl.QUERY_RESULT_AVAILABLE)){const q=qy.shift(),v=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6;gl.deleteQuery(q);if(!gl.getParameter(X.GPU_DISJOINT_EXT)&&v>0&&hold<.7)gt=gt?gt+(Math.min(v,300)-gt)*.2:v}
if(document.hidden||dt>.9){hold=Math.max(hold,.8);return}if((hold-=dt)>0)return;av+=(Math.min(dt,av*2.2+.004)-av)*.08;jv+=(Math.min(js||0,jv*2.2+4)-jv)*.08;if(gfx!='auto')return;const A=av*1000;
if(A>LM){cool=0;hot+=dt;if(hot>(A>60?.35:1)){const cpu=jv>.55*A&&(!gt||gt<.7*A);if(cpu&&cl<2){badc=cl;setC(cl+1)}else if(tr<(A>90?TM_:11)&&(!cpu||A>45)){bad=tr;bk=Math.min(600,bk*1.6);setT(tr+(A>140?4:A>75?3:A>45?2:1))}hot=0}}
else{hot=Math.max(0,hot-dt);if(A>(gt&&tr>4?31:20.5)){cool=0;return}cool+=dt;young=Math.max(0,young-dt);if(tr>0){
// ehtiyat varsa birbaşa sığan pilləyə qalxır; oyunun ilk yarım dəqiqəsində tez, sonra ehtiyatla
let n=tr;if(gt){for(let m=tr-1;m>=0&&m>=tr-(young>0?6:2);m--){const r=Math.min(TR_[m][0],PR0)/Math.min(TR_[tr][0],PR0);if(m<=bad&&cool<bk)break;if(gt*(r*r*.7+.3)*(m<4&&tr>=4?1.2:1)*1.1>(m>3?28:16))break;n=m}}else if(cool>12)n=tr-1;if(n<tr&&cool>(young>0?1.6:6)){setT(n);return}}if(cl>0&&jv<13&&cool>(cl-1==badc?300:15)){setC(cl-1)}}};
ren.info.autoReset=false;return api})();

// Relyef, səma, traslar, kanat yolları, binalar. Koordinatlar metrlə: x şərqə, z cənuba, y hündürlük.
const D=window.DATA,M=D.M,OX=500*M,OZ=551*M,T=THREE,coarse=matchMedia('(pointer:coarse)').matches;
const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return A==Uint8Array?u:new A(u.buffer)};
const GF=dec(D.F,Uint16Array),GC=dec(D.C,Uint16Array),GD=dec(D.D,Uint8Array);
const W=p=>[p[0]*M-OX,p[1]*M-OZ],clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const cr=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
function cubic(G,nx,ny,u,v){u=clamp(u,1,nx-2.001);v=clamp(v,1,ny-2.001);const i=u|0,j=v|0,f=u-i,g=v-j;let o=(j-1)*nx+i-1;
const r=k=>cr(G[k],G[k+1],G[k+2],G[k+3],f);return cr(r(o),r(o+nx),r(o+2*nx),r(o+3*nx),g)}
const hash=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z);let f=x-i,g=z-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lerp(lerp(hash(i,j),hash(i+1,j),f),lerp(hash(i,j+1),hash(i+1,j+1),f),g)};
function dist(x,z){const u=(x+OX)/M/D.st,v=(z+OZ)/M/D.st;if(u<0||v<0||u>=D.nx-1||v>=D.ny-1)return 127;const i=u|0,j=v|0,f=u-i,g=v-j,o=j*D.nx+i;return((GD[o]*(1-f)+GD[o+1]*f)*(1-g)+(GD[o+D.nx]*(1-f)+GD[o+D.nx+1]*f)*g)/2}
function base(x,z){const px=(x+OX)/M,pz=(z+OZ)/M,u=px/D.st,v=pz/D.st,e=Math.min(u-1,v-1,D.nx-2-u,D.ny-2-v),w=clamp(e/24,0,1);let h=0;
if(w>0)h+=w*cubic(GF,D.nx,D.ny,u,v)/10;if(w<1)h+=(1-w)*cubic(GC,D.cx,D.cy,(px-D.c0[0])/D.CS,(pz-D.c0[1])/D.CS);if(PAD&&x>PAD.bb[0]&&x<PAD.bb[1]&&z>PAD.bb[2]&&z<PAD.bb[3])h=padH(x,z,h);if(KB&&x>KB[0]&&x<KB[1]&&z>KB[2]&&z<KB[3])h+=kck(x,z);h+=zH(x,z);return h}
// tramplinlər və dalğalar: game.js doldurur
T.ShaderChunk.opaque_fragment=T.ShaderChunk.opaque_fragment.replace('diffuseColor.a = 1.0;','diffuseColor.a = opacity;');
// xizəyin həndəsəsi: bel hissəsi dar, burnu yuxarı əyilmiş; y boyu, dibi (sürüşkən üzü) arxaya baxır
const SKP=(L,wd,z0,tip,cut)=>{const n=16,P=[],q=[],W_=v=>{const e=v<.05?Math.sqrt(Math.max(0,1-(1-v/.05)**2))*.55+.45:v>.93?Math.sqrt(Math.max(0,1-((v-.93)/.07)**2)):1;return wd/2*e*(1-cut*Math.sin(Math.PI*clamp((v-.06)/.86,0,1)))},Z=v=>v>.86?((v-.86)/.14)**2*tip:v<.05?((.05-v)/.05)**2*tip*.12:0,h=.011;for(let i=0;i<=n;i++){const v=i<n-4?i/(n-4)*.86:.86+(i-n+4)/4*.14,w=Math.max(.004,W_(v)),z=Z(v);q.push([v*L,w,z])}const t=(a,b,c)=>P.push(...a,...b,...c);for(let i=0;i<n;i++){const[a,b]=[q[i],q[i+1]],k=z0,F=(s,p)=>[s*p[1],p[0],p[2]+h+k],B=(s,p)=>[s*p[1],p[0],p[2]-(k?0:0)];t(F(-1,a),F(1,a),F(1,b));t(F(-1,a),F(1,b),F(-1,b));if(!k){t(B(1,a),B(-1,a),B(-1,b));t(B(1,a),B(-1,b),B(1,b));t(F(1,a),B(1,a),B(1,b));t(F(1,a),B(1,b),F(1,b));t(B(-1,a),F(-1,a),F(-1,b));t(B(-1,a),F(-1,b),B(-1,b))}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();const u=new Float32Array(P.length/3*2);g.setAttribute('uv',new T.BufferAttribute(u,2));return g},SKG=(L,w,z=0)=>SKP(L,w,z?.0015:0,.085,.26),boardG=(L,w)=>SKP(L,w,0,.09,.14);
const IWP=(()=>{const t=new T.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return{value:t,f:null}})(),BNT={t:{value:0},w:{value:.4}},PFIR=[],HALL=[],IWQ=[],HLT={value:.6},GRB_={value:1};let GLO=0,HTICK=null;const KCK=[],CAFE=[],TERF=[],DECKP=[];let KB=null,PAD=null;
// ---- Məşq sahələri: relyefin üstünə qurulan tramplinlər, yarımboru, qar təpəcikləri, qaya, kuluar. u: yamac boyu, v: eninə (sağa müsbət) ----
let TLOW=0;const ZON=[
{id:'park',n:'Boru və qutu parkı',x:-1290,z:1600,dx:-.879,dz:-.478,L:230,W:17,k:[[36,-10,.8,4,1.6],[80,-10,.8,4,1.6],[126,-10,1.1,4.6,1.6],[172,-10,.8,4,1.6],[45,0,1.6,7,2.6],[108,0,2.1,9,2.6],[172,0,1.4,6.5,2.4],[108,10,.8,4,1.6]]},
{id:'cross',n:'Ski cross',x:149,z:2400,dx:.998,dz:-.056,L:230,W:13,k:[[196,0,1.7,8,4.5]]},
{id:'air',n:'Big air',x:709,z:2400,dx:.503,dz:-.864,L:270,W:13,k:[[118,0,8.4,18,3.4]]},
{id:'pipe',n:'Halfpipe',x:669,z:2280,dx:.695,dz:-.719,L:200,W:17,k:[]},
{id:'mog',n:'Moguls',x:229,z:-119,dx:.582,dz:-.813,L:170,W:11,k:[]},
{id:'cliff',n:'Qaya',x:-250,z:0,dx:.414,dz:-.91,L:170,W:13,k:[],w:1},
{id:'coul',n:'Kuluar',x:69,z:600,dx:.557,dz:-.83,L:170,W:13,k:[],w:1},
{id:'trees',n:'Ağaclıq',x:-1490,z:2160,dx:-.708,dz:-.706,L:230,W:15,k:[],w:1,nm:1}];
const PIPE={f:4.4,R:5.3,Y:7,m:.955};PIPE.V=PIPE.f+PIPE.R*PIPE.m;PIPE.H=PIPE.Y*(1-Math.sqrt(1-PIPE.m**2));
const lipZ=(u,v,k)=>{const d=u-k[0],a=Math.abs(v-k[1]);if(d<-k[3]||d>1.4||a>k[4]+1.2)return 0;const t=clamp((d+k[3])/k[3],0,1);return k[2]*(d>0?1-ss(0,1.4,d):t*t*(1.6-.6*t))*(1-ss(k[4],k[4]+1.2,a))};
const ZF={
park(u,v){let h=0;h-=1.5*ss(110.5,113,u)*(1-ss(117,121,u))*(1-ss(4,6.5,Math.abs(v)));/* boşluq */
const w=ss(40,46,u)*(1-ss(62,68,u));if(w>0&&v>10)h+=w*4.2*ss(10.4,14.6,v)*(1-ss(15.4,17,v));return h},
cross(u,v){let h=0;if(u>24&&u<84)h+=.55*(1-Math.cos((u-24)/10*6.2832))*(1-ss(9,12.5,Math.abs(v)));
const b=(a,c,s)=>{const w=ss(a,a+9,u)*(1-ss(c-9,c,u)),q=v*s;return w>0?w*3.2*ss(2.5,10,q)*(1-ss(10.6,13,q)):0};return h+b(92,136,1)+b(142,186,-1)},
air:()=>0,
pipe(u,v){const e=ss(4,20,u)*(1-ss(180,196,u));if(!e)return 0;const a=Math.abs(v),P=PIPE;if(a<P.f)return 0;const x=Math.min((a-P.f)/P.R,P.m);let y=P.Y*(1-Math.sqrt(1-x*x));if(a>P.V+2.4)y*=1-ss(P.V+2.4,17,a);return y*e},
mog(u,v){const e=ss(12,22,u)*(1-ss(150,162,u))*(1-ss(8.5,10.8,Math.abs(v)));if(!e)return 0;const a=u/4.6,r=Math.floor(a),c=(v/3.7+(r&1)*.5),fu=a-r,fv=c-Math.round(c);return e*(.78*Math.exp(-((fu-.62)**2*9+fv*fv*13))-.2*Math.exp(-((fu-.12)**2*22+fv*fv*9)))},
cliff(u,v){const a=Math.abs(v+1.6*Math.sin(u*.21));return 5.2*ss(24,70,u)*(1-ss(70.6,72.4,u+.5*Math.sin(v*1.3)))*(1-ss(7,12.5,a))},
coul(u,v){const a=Math.abs(v+1.7*Math.sin(u*.045)),e=ss(8,30,u)*(1-ss(140,165,u));return e*(7.5*ss(2.9,6.6,a)+.8*vn(u*.35,v*.35)*ss(3.4,5,a))*(1-ss(9.4,13,Math.abs(v)))},
trees:()=>0};
for(const q of ZON){const l=Math.hypot(q.dx,q.dz);q.dx/=l;q.dz/=l;const X=[],Z=[];for(const u of[-14,q.L+14])for(const v of[-q.W-14,q.W+14]){X.push(q.x+q.dx*u-q.dz*v);Z.push(q.z+q.dz*u+q.dx*v)}q.b=[Math.min(...X),Math.max(...X),Math.min(...Z),Math.max(...Z)];q.f=ZF[q.id];q.yaw=Math.atan2(q.dx,-q.dz)}
let ZU=0,ZV=0;
function zAt(x,z,m=0){for(const q of ZON){const b=q.b;if(x<b[0]||x>b[1]||z<b[2]||z>b[3])continue;const ax=x-q.x,az=z-q.z;ZU=ax*q.dx+az*q.dz;ZV=-ax*q.dz+az*q.dx;if(ZU>-m&&ZU<q.L+m&&Math.abs(ZV)<q.W+m)return q}return null}
const zP=(q,u,v=0)=>[q.x+q.dx*u-q.dz*v,q.z+q.dz*u+q.dx*v],ZI=i=>ZON.find(q=>q.id==i);
function zH(x,z){const q=zAt(x,z);if(!q)return 0;const u=ZU,v=ZV;let h=q.f(u,v);for(const k of q.k)h+=lipZ(u,v,k);if(TLOW&&!q.nm&&u>.6&&u<q.L-.6&&Math.abs(v)<q.W-.6)return Math.min(0,h)-.6-TLOW*.3;return h}
// sahənin içində təsadüfi dalğalar olmur (ayrıca sıx torla çəkilir)
const zNz=(x,z)=>{const q=zAt(x,z,11);if(!q||q.nm)return 1;const d=Math.max(-ZU,ZU-q.L,Math.abs(ZV)-q.W);return ss(3.2,11,d)};
// ratrakla hamarlanmış kimi görünsün və sürülsün
for(const q of ZON){if(q.w)continue;const i0=Math.floor((q.b[0]-30+OX)/M/D.st),i1=Math.ceil((q.b[1]+30+OX)/M/D.st),j0=Math.floor((q.b[2]-30+OZ)/M/D.st),j1=Math.ceil((q.b[3]+30+OZ)/M/D.st);
for(let j=Math.max(0,j0);j<=Math.min(D.ny-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(D.nx-1,i1);i++){const ax=i*D.st*M-OX-q.x,az=j*D.st*M-OZ-q.z,u=ax*q.dx+az*q.dz,v=-ax*q.dz+az*q.dx,d=Math.max(-u,u-q.L,Math.abs(v)-q.W),o=j*D.nx+i;GD[o]=Math.min(GD[o],2*clamp(12+d,3,63))}}

// Zirvə oteli: real ərazi düzləndirilib, bina ilə taxta teras bir səviyyədədir. Teras fasadın içəri (cənub) tərəfi boyu gedir:
// ortada 14 m, cənub-şərq qanadında 9–10 m enində (peyk şəklindən ölçülüb).
function padH(x,z,h){const P=PAD.P;let ins=false,d2=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])ins=!ins;const vx=b[0]-a[0],vz=b[1]-a[1],t=clamp(((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz||1),0,1),ex=x-a[0]-vx*t,ez=z-a[1]-vz*t,q=ex*ex+ez*ez;if(q<d2)d2=q}PAD.d=ins?0:Math.sqrt(d2);return PAD.d>=PAD.BL?h:lerp(PAD.L,h,ss(0,PAD.BL,PAD.d))}
const DECK=(()=>{const b=D.B[3];if(!b||b.p.length!=19)return null;const P=b.p.map(W),CH=[11,12,13,14,15,16,17,18,0],DP=[9.5,10,12,13.5,14,14,14,12.5,11],IN=CH.map(i=>P[i]),m=IN.length,
N=IN.map((p,k)=>{let nx=0,nz=0;for(const[a,c]of[[k-1,k],[k,k+1]]){if(a<0||c>=m)continue;const ex=IN[c][0]-IN[a][0],ez=IN[c][1]-IN[a][1],l=Math.hypot(ex,ez);nx+=ez/l;nz-=ex/l}const l=Math.hypot(nx,nz);return[nx/l,nz/l]}),
OUT=IN.map((p,k)=>{let d=DP[k];while(d>6&&dist(p[0]+N[k][0]*(d+1),p[1]+N[k][1]*(d+1))<14.5)d-=.5;return[p[0]+N[k][0]*d,p[1]+N[k][1]*d]});
let L=0;IN.forEach((p,k)=>L+=base(p[0]+N[k][0]*7,p[1]+N[k][1]*7));L=L/m+.2;
const Z=[];for(let i=1;i<=11;i++)Z.push(P[i]);for(const q of OUT)Z.push(q);Z.push(P[0]);const xs=Z.map(q=>q[0]),zs=Z.map(q=>q[1]),BL=16;
PAD={P:Z,L,BL,bb:[Math.min(...xs)-BL,Math.max(...xs)+BL,Math.min(...zs)-BL,Math.max(...zs)+BL]};
return{IN,OUT,N,L,poly:[...IN,...OUT.slice().reverse()],gates:[],ob:[],F:[],yD:L+.23}})();function kck(x,z){let h=0;for(const k of KCK){const ax=x-k.x,az=z-k.z,u=ax*k.dx+az*k.dz;if(u<-k.L-1||u>3)continue;const v=Math.abs(-ax*k.dz+az*k.dx);if(v>k.w+1.6)continue;const lat=1-ss(k.w,k.w+1.6,v);if(k.r)h+=k.h*.5*(1+Math.cos(Math.PI*clamp(u/(k.L/2),-1,1)))*lat;else{const t=clamp((u+k.L)/k.L,0,1);h+=k.h*(u>0?1-ss(0,1.5,u):t*t*(1.6-.6*t))*lat}}return h}
const FX={x:0,z:0};
// buz ləkələri: şeyderdəki naxışın eyni hesabı
function iceN(x,z){const d=NT.image.data,u=((x/760%1)+1)%1*256-.5,v=((z/760%1)+1)%1*256-.5;let s=0,w=0;for(let j=-1;j<=2;j++)for(let i=-1;i<=2;i++){const a=(Math.floor(u)+i+256)&255,b=(Math.floor(v)+j+256)&255;s+=d[b*256+a];w++}return ss(.66,.71,s/w/255)}
// H-ın oyunçudan asılı olmayan hissəsi: h = base + f(məsafə)·HD
function HD(x,z){if(PAD)PAD.d=99;const b=base(x,z);if(PAD&&PAD.d<=0){HD.d=0;return b}const pk=PAD?ss(0,9,PAD.d):1,r=dist(x,z),g=1-ss(9,19,r),a=ss(17,40,r);let d=0;if(g>0)d+=g*(vn(x/15+7,z/15)-.5)*.42;if(a>0)d+=a*(vn(x/9,z/9)*.9+vn(x/2.7,z/2.7)*.22-.5);HD.d=d*pk*zNz(x,z);return b}
function H(x,z){if(PAD)PAD.d=99;let h=base(x,z);const q=Math.max(Math.abs(x-FX.x),Math.abs(z-FX.z));if(q<62&&!(PAD&&PAD.d<=0)){const h0=h,pk=PAD?ss(0,9,PAD.d):1;try{const g=1-ss(9,19,dist(x,z));if(g>0)h+=g*(1-ss(35,62,q))*(vn(x/15+7,z/15)-.5)*.42;const a=ss(17,40,dist(x,z))*(1-ss(35,62,q));if(a>0)h+=a*(vn(x/9,z/9)*.9+vn(x/2.7,z/2.7)*.22-.5)}finally{h=h0+(h-h0)*pk*zNz(x,z)}}return h}

{const k='shadowmap_pars_fragment',c=T.ShaderChunk[k],a=c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),b=c.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',a);if(a>0&&b>a)T.ShaderChunk[k]=c.slice(0,a)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
vec2 ts_=vec2(1.)/shadowMapSize,st_=shadowCoord.xy*shadowMapSize,ce_=floor(st_)+.5,f_=st_-ce_+.5,b_=ce_*ts_;vec3 wx_=vec3(.5*(1.-f_.x)*(1.-f_.x),.75-(f_.x-.5)*(f_.x-.5),.5*f_.x*f_.x),wy_=vec3(.5*(1.-f_.y)*(1.-f_.y),.75-(f_.y-.5)*(f_.y-.5),.5*f_.y*f_.y);float z_=shadowCoord.z;
shadow=wy_.x*dot(wx_,vec3(texture2DCompare(shadowMap,b_-ts_,z_),texture2DCompare(shadowMap,b_+vec2(0.,-ts_.y),z_),texture2DCompare(shadowMap,b_+vec2(ts_.x,-ts_.y),z_)))+wy_.y*dot(wx_,vec3(texture2DCompare(shadowMap,b_-vec2(ts_.x,0.),z_),texture2DCompare(shadowMap,b_,z_),texture2DCompare(shadowMap,b_+vec2(ts_.x,0.),z_)))+wy_.z*dot(wx_,vec3(texture2DCompare(shadowMap,b_+vec2(-ts_.x,ts_.y),z_),texture2DCompare(shadowMap,b_+vec2(0.,ts_.y),z_),texture2DCompare(shadowMap,b_+ts_,z_)));
`+c.slice(b)}
{const k='lights_fragment_begin',c=T.ShaderChunk[k],a=c.indexOf('#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )'),e='RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );',b=c.indexOf(e,a);if(a>0&&b>a)T.ShaderChunk[k]=c.slice(0,a)+`#if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 1 ) && ( UNROLLED_LOOP_INDEX == 0 )
{float s_=1.;if(receiveShadow){vec3 q_=abs(vDirectionalShadowCoord[ 0 ].xyz/vDirectionalShadowCoord[ 0 ].w-.5);float w_=smoothstep(.42,.49,max(q_.x,q_.y));if(w_<1.)s_=getShadow(directionalShadowMap[ 0 ],directionalLightShadows[ 0 ].shadowMapSize,directionalLightShadows[ 0 ].shadowBias,1.,vDirectionalShadowCoord[ 0 ]);if(w_>0.)s_=mix(s_,getShadow(directionalShadowMap[ 1 ],directionalLightShadows[ 1 ].shadowMapSize,directionalLightShadows[ 1 ].shadowBias,1.,vDirectionalShadowCoord[ 1 ]),w_);}directLight.color*=s_;}
#elif defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS == 1 ) && ( UNROLLED_LOOP_INDEX == 0 )
directionalLightShadow=directionalLightShadows[ i ];directLight.color*=receiveShadow?getShadow(directionalShadowMap[ i ],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]):1.;
#endif
#if ( UNROLLED_LOOP_INDEX == 0 ) || ( NUM_DIR_LIGHT_SHADOWS < 2 )
`+e+'\n#endif'+c.slice(b+e.length)}
const canvas=document.getElementById('c'),ren=new T.WebGLRenderer({canvas,antialias:!document.createElement('canvas').getContext('webgl2'),powerPreference:'high-performance'});
ren.setPixelRatio(Math.min(devicePixelRatio,coarse?1.5:2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.4,42000);
const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.setScalar(coarse?1024:2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:700});sun.shadow.bias=-.0004;sun.shadow.normalBias=.045;scene.add(sun,sun.target);
// 30 m-dən uzaq: 520 m-lik sahənin kölgəsi (ağaclar, binalar, dirəklər). Yalnız yer dəyişəndə və ya günəş tərpənəndə yenilənir
const FARS=(()=>{const R={x:1e9,z:0,d:new T.Vector3(),n:0,on:0};if(coarse)return R;const l=new T.DirectionalLight(0xffffff,0),s=l.shadow,E=260;l.castShadow=true;s.mapSize.setScalar(2048);Object.assign(s.camera,{left:-E,right:E,top:E,bottom:-E,near:1,far:2400});s.bias=-.0009;s.normalBias=.5;s.autoUpdate=false;s.needsUpdate=true;scene.add(l,l.target);R.l=l;R.on=1;
const r0=ren.shadowMap.render;let go=0;ren.shadowMap.render=function(L,sc,c){r0.call(this,L,sc,c);if(!go||sc!=scene)return;go=0;R.n++;const sv=[],keep=new Set();const set=(o,v,k)=>{sv.push([o,o.visible,o.castShadow]);o.visible=v;o.castShadow=k};for(const q of STAT){const d=Math.hypot(q.c.x-R.x,q.c.z-R.z)-q.r;keep.add(q.I);set(q.I,d<E*1.5,q.sh||!!q.I.userData.card)}
for(const o of scene.children)if(!keep.has(o)&&(o.userData.dyn||o.isSkinnedMesh||typeof TREE!='undefined'&&TREE.NM&&TREE.NM.includes(o)))set(o,false,false);s.needsUpdate=true;const mi=typeof TREE!='undefined'&&TREE.mID;if(mi){mi.uniforms.fr.value=1;mi.uniformsNeedUpdate=true}r0.call(this,[l],sc,c);s.needsUpdate=false;if(mi){mi.uniforms.fr.value=0;mi.uniformsNeedUpdate=true}for(const[o,v,k]of sv){o.visible=v;o.castShadow=k}};
R.tick=(x,z)=>{if(Math.hypot(x-R.x,z-R.z)<45&&R.d.dot(sunDir)>.99996&&(R.k||0)==STAT.length)return;R.k=STAT.length;R.x=x;R.z=z;R.d.copy(sunDir);l.target.position.set(x,base(x,z),z);l.position.copy(l.target.position).addScaledVector(sunDir,1200);l.updateMatrixWorld();l.target.updateMatrixWorld();go=1};return R})();
const hemi=new T.HemisphereLight(0xbcd6ff,0xe8eef8,1);scene.add(hemi);scene.fog=new T.FogExp2(0xffffff,.00005);

// Təkrarlanan küy teksturası: şeyderdə hesablamaqdan xeyli sürətlidir
const NT=(()=>{const n=256,a=new Uint8Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0,am=.5;for(let o=0,c=16;o<5;o++,c*=2){if(c>n)break;const u=x/n*c,w=y/n*c,i=Math.floor(u),k=Math.floor(w);let f=u-i,g=w-k;f=f*f*(3-2*f);g=g*g*(3-2*g);const h=(p,q)=>hash(p%c+o*999,q%c+o*77);v+=am*lerp(lerp(h(i,k),h(i+1,k),f),lerp(h(i,k+1),h(i+1,k+1),f),g);am*=.5}a[y*n+x]=v*255}
const t=new T.DataTexture(a,n,n,T.RedFormat,T.UnsignedByteType);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
// Normal xəritəsi: RG - mailin istiqaməti, B - hündürlük, A - ikinci küy. Bir oxunuşla dörd qiymət verir.
const NN=(()=>{const n=256,s=NT.image.data,a=new Uint8Array(n*n*4),g=(x,y)=>s[((y+n)%n)*n+(x+n)%n];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const o=(y*n+x)*4;a[o]=clamp(128+(g(x+1,y)-g(x-1,y))*2.2,0,255);a[o+1]=clamp(128+(g(x,y+1)-g(x,y-1))*2.2,0,255);a[o+2]=g(x,y);a[o+3]=g(n-1-y+97,x+41)}
const t=new T.DataTexture(a,n,n,T.RGBAFormat,T.UnsignedByteType);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
const NOISE=`uniform sampler2D nt;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p,float l){return textureLod(nt,p/16.,l).r;}`;
const CLD=`float cmod(sampler2D n,vec2 xz,float tt){return textureLod(n,xz/41000.+vec2(tt*.033,.31),0.).r;}
float cden(sampler2D n,vec2 xz,float hf,float cov,float tt,float m,float ld){vec2 q=xz/14000.+vec2(tt,tt*.35)*.1;
float b=textureLod(n,q,ld).r*.8+textureLod(n,q*3.3+vec2(.37,.11)-tt*.05,ld+1.7).r*.2;
float th=.725+.075*(1.-cov)-.45*cov-(m-.5)*.34;return smoothstep(.02,.13,b-th);}
`;
const CDS=(()=>{const lv=[NT.image.data];for(let n=128,s=NT.image.data;n>=4;n>>=1){const a=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const m=n*2;a[y*n+x]=(s[2*y*m+2*x]+s[2*y*m+2*x+1]+s[(2*y+1)*m+2*x]+s[(2*y+1)*m+2*x+1])/4}lv.push(a);s=a}
return(l,u,v)=>{const a=lv[l],n=256>>l;u=(u-Math.floor(u))*n-.5;v=(v-Math.floor(v))*n-.5;const x=Math.floor(u),y=Math.floor(v),f=u-x,g=v-y,q=(i,j)=>a[((j+n)%n)*n+(i+n)%n];return((q(x,y)*(1-f)+q(x+1,y)*f)*(1-g)+(q(x,y+1)*(1-f)+q(x+1,y+1)*f)*g)/255}})();
function cloudSh(P,sd,cl,t){const k=(4175-P.y)/Math.max(sd.y,.22),x=P.x+sd.x*k,z=P.z+sd.z*k,m=CDS(0,x/41000+t*.033,z/41000+.31),q=x/14000+t*.1,r=z/14000+t*.035,b=CDS(3,q,r)*.8+CDS(5,q*3.3+.37-t*.05,r*3.3+.11-t*.05)*.2;return clamp((b-(.725+.075*(1-cl)-.45*cl-(m-.5)*.34+.02))/.11,0,1)}
const skyU={top:{value:new T.Color()},hor:{value:new T.Color()},sd:{value:new T.Vector3()},sc:{value:new T.Color()},cl:{value:0},t:{value:0},nt:{value:NT},ma:{value:null},mb:{value:null},ha:{value:null},hb:{value:null},mk:{value:1},wa:{value:new T.Vector2()},wb:{value:new T.Vector2()},ng:{value:0}};
const sky=new T.Mesh(new T.SphereGeometry(1,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:skyU,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}',
fragmentShader:`uniform vec3 top,hor,sd,sc;uniform float cl,t,mk,ng;uniform vec2 wa,wb;uniform sampler2D ma,mb,ha,hb;varying vec3 d;float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
vec2 oct(vec2 p){vec3 q=normalize(vec3(p.x,1.,p.y));return q.xz/(1.+q.y)/2.04+.5;}
vec4 cmp(sampler2D m,sampler2D hm,vec3 v,vec2 w){vec2 b=v.xz/max(v.y,.012);float Y=2150.;for(int i=0;i<2;i++){vec2 h=textureLod(hm,oct(b+w/Y),0.).rg;Y=mix(2150.,h.r/max(h.g,.001)*4000.,smoothstep(.0,.06,h.g));}vec2 a=oct(b+w/Y),e=vec2(${(.8/(coarse?768:2048)).toFixed(6)},0.);return (textureLod(m,a,0.)*2.+textureLod(m,a+e.xy,0.)+textureLod(m,a-e.xy,0.)+textureLod(m,a+e.yx,0.)+textureLod(m,a-e.yx,0.))/6.;}
${NOISE}${CLD}
void main(){vec3 v=normalize(d);float h=max(v.y,0.);float s=max(dot(v,sd),0.);vec3 c=mix(hor,top,pow(h,.46));c*=1.-.22*smoothstep(.45,1.,h);c=mix(c,hor*1.06,exp(-h*9.)*.35);
float sv=clamp(sc.g,0.,1.);c+=sc*(pow(s,4.)*.05+pow(s,14.)*.09+pow(s,60.)*.16+pow(s,420.)*.6+pow(s,3000.)*2.6+smoothstep(.99985,.99994,s)*60.);
// havadakı buz kristallarının günəş ətrafında verdiyi zəif halqa (22 dərəcə)
{float an=acos(clamp(dot(v,sd),-1.,1.))-.392;c+=sc*vec3(1.,.94,.86)*(exp(-an*an*2600.)*.045+smoothstep(.0,.03,an)*exp(-an*9.)*.02)*sv*(1.-smoothstep(.35,.7,cl))*smoothstep(.02,.2,v.y);}
if(ng>.01&&v.y>-.02){float fd_=smoothstep(-.02,.22,v.y)*ng;for(int i=0;i<2;i++){float K=i==0?62.:118.;vec3 q=v*K,ce=floor(q),f=q-ce-.5;float h=h31(ce+float(i)*17.);if(h>.955){vec3 o=vec3(h31(ce+3.1),h31(ce+7.7),h31(ce+11.3))-.5;float r=length(f-o*.6),m=pow(h31(ce+23.),7.);c+=mix(vec3(.75,.86,1.),vec3(1.,.86,.7),h31(ce+31.))*smoothstep(i==0?.085:.15,0.,r)*(.16+2.1*m)*(.8+.2*sin(t*70.+h*900.))*fd_;}}
float mb_=dot(v,normalize(vec3(.62,.35,-.7)));c+=vec3(.0105,.0115,.016)*exp(-mb_*mb_*22.)*(.35+textureLod(nt,v.xz*.7+v.y*.3,2.).r*1.3)*fd_;}
// yüksək lələk buludlar
if(v.y>.03){vec2 cq=v.xz/(v.y+.12);cq=vec2(dot(cq,vec2(.86,.5)),dot(cq,vec2(-.5,.86)));float f1=textureLod(nt,vec2(cq.x*.035+t*.06,cq.y*.19)+.17,1.).r,f2=textureLod(nt,vec2(cq.x*.16+t*.09,cq.y*.9)+f1*.35,1.).r,f3=textureLod(nt,cq*.045+vec2(.6,.2),2.).r;
float ci=smoothstep(.46,.78,f1*.62+f2*.38)*smoothstep(.36,.62,f3)*smoothstep(.03,.22,v.y);c=mix(c,hor*.35+sc*(.62+pow(s,12.)*.7)+vec3(.12),ci*.2*smoothstep(.12,.5,v.y)*(1.-.94*ng)*(1.-smoothstep(.6,.95,cl)));}
if(v.y>.008){vec4 C=mix(cmp(ma,ha,v,wa),cmp(mb,hb,v,wb),mk);c=c*(1.-C.a)+C.rgb;}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));sky.frustumCulled=false;sky.renderOrder=20;scene.add(sky);
// ---- Bulud xəritəsi ----
// Üçölçülü küy: R iri topalar, G xırda qıvrımlar
const N3=(()=>{const n=coarse?32:64,d=new Uint8Array(n*n*n*2),W=c=>{const P=new Float32Array(c*c*c*3);for(let i=0;i<P.length;i++)P[i]=hash(i*1.37+c*91,c*7.7+(i%251));const o=new Float32Array(n*n*n),k=c/n;for(let z=0,q=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,q++){const X=x*k,Y=y*k,Z=z*k,a=X|0,b=Y|0,e=Z|0;let m=9;for(let h=-1;h<2;h++)for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const s=((e+h+c)%c*c*c+(b+j+c)%c*c+(a+i+c)%c)*3,u=a+i+P[s]-X,v=b+j+P[s+1]-Y,w=e+h+P[s+2]-Z,r=u*u+v*v+w*w;if(r<m)m=r}o[q]=1-Math.min(1,Math.sqrt(m))}return o};
const A=W(4),B=W(8),C=W(16);for(let i=0;i<A.length;i++){d[i*2]=255*clamp(A[i]*.6+B[i]*.27+C[i]*.13,0,1);d[i*2+1]=255*clamp(B[i]*.55+C[i]*.45,0,1)}
const t=new T.Data3DTexture(d,n,n,n);t.format=T.RGFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t})();
const CLM=(()=>{const Z=coarse?768:2048,K=16,mk=()=>new T.WebGLMultipleRenderTargets(Z,Z,2,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});let A=mk(),B=mk(),C=mk(),i=0,first=1;
const U={top:skyU.top,hor:skyU.hor,sd:skyU.sd,sc:skyU.sc,cl:{value:0},t:{value:0},nt:{value:NT},n3:{value:N3},cp:{value:new T.Vector3()}},S_=new T.Scene(),O=new T.OrthographicCamera(-1,1,1,-1,0,1);
const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,toneMapped:false,uniforms:U,vertexShader:'out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`precision highp sampler3D;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 u;uniform vec3 top,hor,sd,sc,cp;uniform float cl,t;uniform sampler2D nt;uniform sampler3D n3;
#define NS ${coarse?30:72}
${CLD}
const float Y0=3700.,HT=1150.;
float mg(vec2 xz,float l,float m){vec2 q=xz/14000.+vec2(t,t*.35)*.1;float b=textureLod(nt,q,l).r*.8+textureLod(nt,q*3.3+vec2(.37,.11)-t*.05,l+1.7).r*.2;return b-(.725+.075*(1.-cl)-.45*cl-(m-.5)*.34);}
float cd(vec3 p,float l,float m,float dt_){float hf=(p.y-Y0)/HT;if(hf<=0.||hf>=1.)return 0.;float g=mg(p.xz,l,m);if(g<-.06)return 0.;vec3 w=vec3(t*1350.,0.,t*470.);
// altı düz, yuxarısı topa-topa: hündürlük artdıqca bulud daralır
float d=g-hf*hf*.29-max(0.,.07-hf)*2.2-(.56-textureLod(n3,(p+w)/vec3(3100.,2000.,3100.),0.).r)*.34;d=min(d,(g+.012)*3.2);if(d<=-.02)return 0.;d-=(.58-textureLod(n3,(p+w*1.3)/760.,0.).g)*.15*(1.-smoothstep(.02,.16,d))*dt_;return smoothstep(0.,.13,d);}
void main(){vec2 q=(u*2.-1.)*1.02;float r2=dot(q,q);vec3 v=vec3(2.*q.x,1.-r2,2.*q.y)/(1.+r2);o0=o1=vec4(0.);float hs=0.;if(v.y<.008)return;
float t0=(Y0-cp.y)/v.y,t1=t0+HT/v.y,st=(t1-t0)/float(NS),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T_=1.,s=max(dot(v,sd),0.);if(t0>90000.)return;
float l=clamp(log2(t0*.0016/35.),0.,3.5),m=cmod(nt,(cp+v*(t0+t1)*.5).xz,t),dt_=1.-smoothstep(9000.,26000.,t0);vec3 C=vec3(0.);
float ph=.72+.5*pow(s,3.)+1.9*pow(s,18.)+4.*pow(s,90.);vec3 aT=mix(top*.75+hor*.25,hor,.45),aB=mix(top,hor,.6)*.62;float ov=smoothstep(.7,.95,cl);aB=mix(aB,hor*.66,ov);aT=mix(aT,hor*1.02,ov);
for(int i=0;i<NS;i++){float x=t0+st*(float(i)+j);vec3 p=cp+v*x;float d=cd(p,l,m,dt_);if(d>.004){float hf=(p.y-Y0)/HT,tau=0.;for(int k=0;k<4;k++){float a=45.+float(k*k)*62.;tau+=cd(p+sd*a,l+.5,m,0.)*(k==0?60.:float(2*k)*62.);}
tau*=.0135;float li=exp(-tau)*.8+exp(-tau*.22)*.3;vec3 cc=sc*li*ph*1.32*(1.-.35*exp(-d*3.))+mix(aB,aT,hf)*(.62+.38*hf);float a=1.-exp(-d*st*.0125);C+=T_*a*cc;hs+=T_*a*(p.y-cp.y);T_*=1.-a;if(T_<.015){T_=0.;break;}}}
float A=1.-T_;if(A<.002)return;C/=A;hs/=A;float hz=exp(-t0/30000.);C=mix(hor*.94+sc*pow(s,5.)*.14,C,hz);A*=exp(-t0/52000.)*smoothstep(.008,.05,v.y);o0=vec4(C*A,A);o1=vec4(hs/4000.*A,A,0.,1.);}`}));q.frustumCulled=false;S_.add(q);
let kA={t:0,x:0,z:0},kB=kA,kC=kA;const sh_=(u,k)=>{const d=skyU.t.value-k.t;u.value.set(cam.position.x-k.x+1400*d,cam.position.z-k.z+490*d)},beg=()=>{U.cl.value=WS.cl;U.t.value=skyU.t.value;U.cp.value.copy(cam.position);kC={t:skyU.t.value,x:cam.position.x,z:cam.position.z}},tile=n=>{const s=Z/K,x=(n%K)*s,y=(n/K|0)*s,cx=Math.max(Math.abs(n%K-K/2+.5),0)-.5,cy=Math.max(Math.abs((n/K|0)-K/2+.5),0)-.5;if(Math.hypot(cx,cy)>K/2+.05)return 0;const o=ren.getRenderTarget(),sh=ren.shadowMap.autoUpdate,ac=ren.autoClear;C.scissorTest=true;C.scissor.set(x,y,s,s);ren.autoClear=false;ren.shadowMap.autoUpdate=false;ren.setRenderTarget(C);ren.render(S_,O);ren.setRenderTarget(o);ren.shadowMap.autoUpdate=sh;ren.autoClear=ac;return 1},
flip=()=>{const x=A;A=B;B=C;C=x;kA=kB;kB=kC;skyU.ma.value=A.texture[0];skyU.mb.value=B.texture[0];skyU.ha.value=A.texture[1];skyU.hb.value=B.texture[1]};
return{all(){beg();for(let n=0;n<K*K;n++)tile(n);flip();skyU.ma.value=skyU.mb.value;skyU.ha.value=skyU.hb.value;skyU.mk.value=1;i=0;first=1;kA=kB;sh_(skyU.wa,kA);sh_(skyU.wb,kB);return this},
tick(dt=.016){if(Math.hypot(cam.position.x-kB.x,cam.position.z-kB.z)>600||Math.hypot(cam.position.x-kA.x,cam.position.z-kA.z)>900||Math.abs(skyU.t.value-kA.t)>.5){this.all();return}sh_(skyU.wa,kA);sh_(skyU.wb,kB);if(i==0)beg();let n=Math.min(4,Math.max(1,Math.round(dt*62)));while(n-->0&&i<K*K){while(i<K*K&&!tile(i))i++;i++}skyU.mk.value=first?1:Math.min(1,i/(K*K));if(i>=K*K){i=0;flip();first=0;skyU.mk.value=0;sh_(skyU.wa,kA);sh_(skyU.wb,kB)}}}})();
const WX={
 gun:{n:'Günəşli',top:0x0f4fb4,hor:0xa9cdf0,sun:0xfff4e4,si:5,dir:[.76,.52,.32],hs:0x9dc0ff,hi:.8,fog:.00005,cl:.42,ex:.86,sn:0,wind:12,tmp:-4},
 qar:{n:'Qar yağır',top:0x8194ad,hor:0xc3cfdc,sun:0xeef3fb,si:.34,dir:[.66,.62,.32],hs:0xc3d4ec,hi:1.88,fog:.0007,cl:.98,ex:.94,sn:.62,wind:20,tmp:-8},
 cov:{n:'Çovğun',top:0xa3b1c2,hor:0xc3ceda,sun:0xeaf1fb,si:.5,dir:[.5,.8,.3],hs:0xc6d8f0,hi:1.8,fog:.0034,cl:1,ex:.93,sn:1,wind:52,tmp:-14},
 qurub:{n:'Qürub',top:0x3c5fa8,hor:0xf3c9a6,sun:0xffbe8c,si:4,dir:[-.86,.3,.3],hs:0x7f93d8,hi:1.05,fog:.00006,cl:.5,ex:.86,sn:0,wind:10,tmp:-10}};
// Dəyişkən hava: qonşu vəziyyətlər bir ox üzərində düzülüb, hava bu ox boyu yavaş-yavaş irəli-geri gedir.
// Buna görə günəşdən qara keçəndə həmişə əvvəl buludlar sıxlaşır, günəş itir, sonra qar başlayır.
const WA=[
 {k:'gun',n:'açıq səma',top:0x0a44a8,hor:0x9cc6f0,sun:0xfff3e2,si:5.2,hs:0x94bbff,hi:.76,fog:.00004,cl:.23,ex:.85,sn:0,wind:7,tmp:-3},
 {k:'gun',n:'günəşli',top:0x0f4fb4,hor:0xa9cdf0,sun:0xfff4e4,si:5,hs:0x9dc0ff,hi:.8,fog:.00005,cl:.39,ex:.86,sn:0,wind:11,tmp:-4},
 {k:'gun',n:'topa buludlar',top:0x1753b0,hor:0xb4d0ec,sun:0xfff4e6,si:4.9,hs:0xa6c4fa,hi:.88,fog:.00006,cl:.5,ex:.87,sn:0,wind:15,tmp:-4},
 {k:'gun',n:'günəş və kölgə',top:0x3d6cab,hor:0xbccfe3,sun:0xfff0de,si:3.9,hs:0xaec6ee,hi:1.08,fog:.0001,cl:.63,ex:.88,sn:0,wind:18,tmp:-5},
 {k:'gun',n:'buludlu',top:0x7d92ae,hor:0xbfccda,sun:0xf4f5fa,si:.62,hs:0xbfd0ea,hi:1.78,fog:.00022,cl:.9,ex:.92,sn:0,wind:16,tmp:-6},
 {k:'qar',n:'narın qar',top:0x8295ae,hor:0xc3cfdc,sun:0xeef3fb,si:.36,hs:0xc3d4ec,hi:1.86,fog:.0004,cl:.97,ex:.93,sn:.34,wind:12,tmp:-7},
 {k:'qar',n:'qar',top:0x8194ad,hor:0xc3cfdc,sun:0xeef3fb,si:.32,hs:0xc3d4ec,hi:1.76,fog:.0008,cl:1,ex:.95,sn:.68,wind:22,tmp:-8},
 {k:'cov',n:'çovğun',top:0xa3b1c2,hor:0xc3ceda,sun:0xeaf1fb,si:.5,hs:0xc6d8f0,hi:1.8,fog:.0034,cl:1,ex:.93,sn:1,wind:50,tmp:-13}];
let wx='gun';const pm=new T.PMREMGenerator(ren),sunDir=new T.Vector3(.6,.75,.3),WS={init:0};let envT=0;
const WNF=['si','hi','fog','cl','ex','sn','wind','tmp'],WCF=['top','hor','sun','hs'],WV={on:0,p:1,to:1,hold:40,v:0,day:0,sig:0,et:0,last:-1};
// ---- Günün saatı: günəş və ay 41,3° şimal enliyində həqiqi yolu ilə gedir; oyunda 1 saniyə = 30 saniyə ----
const DT={h:9.5,rate:1/120,el:40,nt:0,b:1,oc:0,ot:0},SUNV=new T.Vector3(),MOONV=new T.Vector3(),DAM={value:new T.Color(1,1,1)},DAR={value:new T.Color(1,1,1)};
function solar(h,dec,o){const a=(h-12.95)*Math.PI/12,f=41.3*Math.PI/180;return o.set(-Math.cos(dec)*Math.sin(a),Math.sin(f)*Math.sin(dec)+Math.cos(f)*Math.cos(dec)*Math.cos(a),Math.sin(f)*Math.cos(dec)*Math.cos(a)-Math.cos(f)*Math.sin(dec))}
// günəşin hündürlüyünə görə səma: [dərəcə, üst, üfüq, parlaqlıq]
const DK=[[-11,0x03060f,0x0d1626,.05],[-7,0x070f26,0x222c46,.11],[-4,0x10204a,0x575267,.2],[-1,0x1f3d7c,0xbd8672,.36],[3,0x2b58a8,0xe8bf9e,.62],[8,0x2358b4,0xdecdba,.84],[15,0,0,1]],dk1=new T.Color(),dk2=new T.Color();
function todSky(){solar(DT.h,-.175,SUNV);solar(DT.h-11,.22,MOONV);const e=DT.el=Math.asin(clamp(SUNV.y,-1,1))*57.3,wv=clamp((WS.si-.9)/2.4,0,1),clr=clamp((WS.si-.5)/3,0,1);WS.wv=wv*wv*(3-2*wv);
const i=e<DK[0][0]?0:DK.findIndex((k,j)=>j==DK.length-1||e<DK[j+1][0]),a=DK[i],b=DK[Math.min(DK.length-1,i+1)],k=a==b?0:clamp((e-a[0])/(b[0]-a[0]),0,1),B=DT.b=lerp(a[3],b[3],k);DT.nt=1-ss(-8,-2,e);
for(const[f,j]of[['top',1],['hor',2]]){const w0=WS[f],A=dk1.set(a[j]||0),Z=dk2.set(b[j]||0);if(b==DK[6])Z.copy(w0);if(a==DK[6])A.copy(w0);A.lerp(Z,k);
// buludlu havada rəng yox, yalnız işıq azalır
Z.copy(w0).multiplyScalar(B*(j==1?.8:.85));if(e<15)w0.copy(Z).lerp(A,clr)}
WS.hi*=lerp(B,1,.02)*(DT.nt>0?1+.35*DT.nt:1);WS.hs.lerp(dk1.set(0x8fa6da),.8*DT.nt).lerp(dk1.set(0xb4c4e8),.45*(1-ss(4,16,e))*(1-DT.nt)).lerp(dk1.set(0xa8a6dc),.16*clr*(1-ss(6,15,e))*(1-DT.nt));
if(e>-3){WS.dir.copy(SUNV);WS.si*=ss(-1.6,11,e);WS.sun.lerp(dk1.set(0xffc184),(1-ss(8,24,e))*.75).lerp(dk1.set(0xff7a3a),(1-ss(0,8,e))*.7)}else{WS.dir.copy(MOONV);WS.si=.34*clr*ss(4,9,-e);WS.sun.set(0xb4caff)}
WS.moon=clr*ss(4,9,-e);WS.ex*=1+.42*DT.nt;WS.tmp+=2.2*Math.cos((DT.h-14)*Math.PI/12)-2;WS.fog*=1-.35*DT.nt}
// günəş dağın arxasına keçəndə yamac kölgədə qalır
function ridge(dt){if((DT.ot-=dt)>0)return;DT.ot=.25;const d=WS.dir,c=cam.position,l=Math.hypot(d.x,d.z)||1;let o=0;if(d.y<.62&&d.y>0)for(let s=30;s<3400;s*=1.17){const x=c.x+d.x/l*s,z=c.z+d.z/l*s;if(Math.abs(x)>OX*1.4||Math.abs(z)>OZ*1.4)break;const h=base(x,z)-(c.y+2+d.y/l*s);if(h>0){o=Math.max(o,clamp(h/(6+s*.02),0,1));if(o>=1)break}}DT.o1=o}
const HRS={dey:null,ind:null,seh:8.7,gun:12.8,qur:17.1,gec:20.6},HRN={dey:'Dəyişkən',ind:'İndiki saat',seh:'Səhər',gun:'Günorta',qur:'Qürub',gec:'Gecə'};
function setHour(k){DT.dey=k=='dey'?1:0;DT.h=DT.dey?(DT.on?DT.h:10):HRS[k]??(()=>{const p=new Date(Date.now()+4*36e5);return p.getUTCHours()+p.getUTCMinutes()/60})();DT.on=1;DT.ot=0;DT.oc=DT.o1=0;if(WS.init){mixWx(WV.p);applyWx();CLM.all();env()}}
const hhmm=()=>{const m=Math.floor(DT.h*60+.001);return String(m/60|0).padStart(2,'0')+':'+String(Math.floor(m%60/5)*5).padStart(2,'0')};
const wc1=new T.Color();function mixWx(p){const i=Math.min(WA.length-2,Math.max(0,p|0)),a=WA[i],b=WA[i+1],k=clamp(p-i,0,1);for(const f of WNF)WS[f]=lerp(a[f],b[f],k);for(const f of WCF)WS[f].set(a[f]).lerp(wc1.set(b[f]),k);
// günəş görünəndə qar yağmır: qar yalnız günəşin işığı tam itəndən sonra başlayır
WS.sn*=clamp((.6-WS.si)/.12,0,1);WS.cl+=.035*Math.sin(DT.h*1.9)*clamp(3-p,0,1);todSky();if(WV.rw){WS.tmp=WV.rw.t;WS.wind=WV.rw.w}wx=p<4.6?'gun':p<6.6?'qar':'cov'}
function initWx(w){for(const f of WNF)WS[f]=w[f];for(const f of WCF)WS[f]=new T.Color(w[f]);WS.dir=new T.Vector3(...(w.dir||[.7,.55,.3]));WS.init=1}
function setWx(k,now,rw){if(!WS.init)initWx(WA[1]);WV.on=1;WV.rw=rw||null;WV.lock=k=='dey'?0:1;WV.p=WV.to=k=='dey'?.3+Math.random()*2.1:k=='qar'?6:k=='cov'?7:1.05;if(rw){WV.lock=1;WV.p=WV.to=rw.p}WV.hold=35+Math.random()*30;WV.v=0;WV.last=-1;mixWx(WV.p);applyWx();CLM.all();env()}
// növbəti hava: təsadüfi, amma yaxşı hava daha çox olur; qardan sonra həmişə açılır
function nextWx(){const p=WV.p;let t;if(p>4.2)t=Math.random()<.25&&p<6.2?p+.5+Math.random():Math.random()*2.6;else{const r=Math.random();t=r<.13?Math.random()*.5:r<.33?.6+Math.random():r<.52?1.7+Math.random()*.9:r<.64?2.7+Math.random()*.6:r<.74?3.9+Math.random()*.4:r<.965?5+Math.random()*1.2:6.6;if(Math.abs(t-p)<.45)t=p<1.4?p+.9:p-.9}WV.to=clamp(t,0,6.8);WV.last=p;WV.hold=WV.to>6.4?20:WV.to>4.6?28+Math.random()*27:WV.to>3.5?12+Math.random()*14:28+Math.random()*42}
function dayWx(dt,mv){if(!WV.on)return;if(mv)DT.h=(DT.h+dt*(DT.dey?lerp(1/20,lerp(1/60,1/40,ss(8,13,DT.el)),ss(-13,-8,DT.el)):DT.rate))%24;ridge(dt);DT.oc+=((DT.o1||0)-DT.oc)*(1-Math.exp(-dt*1.6));const d=WV.to-WV.p,ad=Math.abs(d);
if(WV.lock){}else if(ad>.004){const vt=Math.sign(d)*Math.min(WV.p>2.7&&WV.p<5.2?.031:.046,.01+ad*.08);WV.v+=(vt-WV.v)*Math.min(1,dt*.35);const s=WV.v*dt;WV.p=Math.abs(s)>ad?WV.to:clamp(WV.p+s,0,7)}else{WV.v=0;if((WV.hold-=dt)<0)nextWx()}
mixWx(WV.p);applyWx();envSoon(dt)}
// əks olunan işıq yalnız hava hiss olunacaq qədər dəyişəndə yenidən hesablanır
function envSoon(dt){WV.et+=dt;const s=WS.si*.35+WS.cl*1.4+WS.sn+(WS.top.r*2+WS.top.b)/(.15+DT.b)+WS.dir.y+Math.log(DT.b)*.5;if(Math.abs(s-WV.sig)>.07&&WV.et>2.5){WV.sig=s;WV.et=0;if(!ES)env(1)}envStep()}
const AMB={value:0};function applyWx(){sunDir.copy(WS.dir).normalize();skyU.top.value.copy(WS.top);skyU.hor.value.copy(WS.hor);skyU.sd.value.copy(sunDir);WS.vis=clamp((WS.si-.9)/2.4,0,1);WS.vis*=WS.vis*(3-2*WS.vis);skyU.sc.value.copy(WS.sun).multiplyScalar(DT.el>-3?Math.max(WS.vis,WS.wv*ss(-2.4,2,DT.el)*.55):.05*WS.moon);skyU.ng.value=DT.nt;WS.vis*=1-DT.oc;AMB.value=clamp(WS.vis,0,1)*(1-DT.nt);DAM.value.copy(WS.hs).multiplyScalar(WS.hi*.5).add(wc1.copy(WS.sun).multiplyScalar(WS.si*.16));DAR.value.setRGB(Math.min(1,DAM.value.r*1.15),Math.min(1,DAM.value.g*1.15),Math.min(1,DAM.value.b*1.15));{const m=Math.max(DAM.value.r,DAM.value.g,DAM.value.b,.02),k=DT.b>=1?1/m:Math.min(1/m,lerp(.055,1,ss(.05,.8,DT.b))/m);DAM.value.multiplyScalar(k).lerp(wc1.setScalar(Math.min(1,k*m)),.55)}skyU.cl.value=WS.cl;if(window.BLM){const f=Math.max(1-ss(-3,9,DT.el),(1-WS.wv)*.45);for(const m of BLM)m.emissiveIntensity=f*lerp(2.2,1.25,DT.nt)}sun.color.copy(WS.sun);sun.intensity=WS.si*(1-(TRM.ok?.0:.86)*DT.oc);hemi.color.copy(WS.hs);hemi.intensity=WS.hi*lerp(1,1.04,ss(.8,3.6,WS.si));hemi.color.lerp(wc1.setScalar((hemi.color.r+hemi.color.g+hemi.color.b)/3),.22);scene.fog.color.copy(WS.hor);scene.fog.density=WS.fog;ren.toneMappingExposure=WS.ex*lerp(1,.84,ss(.8,3.6,WS.si)*(1-DT.nt))*(1+(.42+.3*clamp(WS.sn,0,1))*DT.nt)}
let ES=null,ERT=null;const EAX=[[1,1,1],[-1,1,1],[1,1,-1],[-1,1,-1],[0,1.618034,.618034],[0,1.618034,-.618034],[.618034,0,1.618034],[-.618034,0,1.618034],[1.618034,.618034,0],[-1.618034,.618034,0]].map(a=>new T.Vector3(...a));
const BSY={v:0};let ESC=null,ESP=null;
function env(soft){if(!ESC){const s=ESC=new T.Scene();s.add(new T.Mesh(sky.geometry,sky.material));const cg=new T.CylinderGeometry(60,60,1,72,1,true),p=cg.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i));p.setY(i,p.getY(i)>0?3+7*(vn(a*3+5,1.3)+.6*vn(a*9+2,7.7)):-3)}
const rg=new T.Mesh(cg,new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false})),gr=new T.Mesh(new T.CircleGeometry(60,40),new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false}));gr.rotation.x=-Math.PI/2;gr.position.y=-2.5;rg.renderOrder=gr.renderOrder=2;s.add(rg,gr);s.rg=rg.material;s.gr=gr.material}
const s=ESC,k=clamp(WS.si/3,.3,1);s.gr.color.copy(WS.hor).lerp(wc1.setRGB(DT.b,DT.b,DT.b),.5).multiplyScalar(.95*Math.max(k,DT.nt));s.rg.color.copy(s.gr.color).multiply(wc1.setRGB(.8,.87,.97));if(soft&&pm._sceneToCubeUV&&pm._blur&&pm._allocateTargets){ES={s,i:0};return}ES=null;const o=ERT;ERT=pm.fromScene(s,0,.1,200);scene.environment=ERT.texture;if(o)o.dispose()}
function envStep(){if(!ES||BSY.v)return;BSY.v=ES.i?1:2;const o=ren.getRenderTarget(),E=ES;if(E.i==0){pm._setSize(256);E.r=ESP||pm._allocateTargets();ESP=null;E.r.scissorTest=true;E.r.depthBuffer=true;pm._sceneToCubeUV(E.s,.1,200,E.r)}else{const e=E.i,ac=ren.autoClear,S=pm._sigmas;ren.autoClear=false;pm._blur(E.r,e-1,e,Math.sqrt(S[e]*S[e]-S[e-1]*S[e-1]),EAX[(e-1)%10]);ren.autoClear=ac}
if(++E.i>=pm._lodPlanes.length){const r=E.r;r.scissorTest=false;r.viewport.set(0,0,r.width,r.height);r.scissor.set(0,0,r.width,r.height);const old=ERT;ERT=r;scene.environment=r.texture;if(old&&old.width==r.width)ESP=old;else if(old)old.dispose();ES=null}ren.setRenderTarget(o)}
const wcol=new T.Color();function weather(dt){if(WV.on||envT<=0)return;const w=WX[wx],k=1-Math.exp(-dt*.22);for(const f of['si','hi','fog','cl','ex','sn','wind','tmp'])WS[f]+=(w[f]-WS[f])*k;for(const f of['top','hor','sun','hs'])WS[f].lerp(wcol.set(w[f]),k);WS.dir.lerp(new T.Vector3(...w.dir),k);applyWx();const b=envT/5|0;envT-=dt;if((envT/5|0)!=b)env()}

// Relyef: oyunçunun ətrafında sıx, uzaqda seyrək şəbəkə
const dt=new T.DataTexture(GD,D.nx,D.ny,T.RedFormat,T.UnsignedByteType);dt.unpackAlignment=1;dt.magFilter=dt.minFilter=T.LinearFilter;dt.needsUpdate=true;
const mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.82,envMapIntensity:.25});
// Poly Haven (CC0) fakturaları: yüklənənə qədər neytral əvəzedici işləyir
const TXU={},TXL=new T.TextureLoader();{const ph=(r,g,b)=>{const t=new T.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t};
for(const[k,f,c,srgb]of[['sdT','snow_h.webp',[128,128,60],0],['snT','snow_g.webp',[128,128,128],0],['rdT','rock_d',[130,100,78],1],['rnT','rock_n',[128,128,255],0]]){TXU[k]={value:ph(...c)};if(srgb)TXU[k].value.colorSpace=T.SRGBColorSpace;TXL.load('tex/'+(f.includes('.')?f:f+'.jpg'),t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=f.includes('.')&&!coarse?6:2;if(srgb)t.colorSpace=T.SRGBColorSpace;TXU[k].value=t})}}
// ---- Relyefin incə xəritəsi: yarğanlar, qaya zolaqları, çökəklərin kölgəsi və dağların uzun günəş kölgəsi ----
const TRM=(()=>{const R={ok:0,F:{value:null},C:{value:null},k:{value:0},s0:{value:null},s1:{value:null},mk:{value:1},CW:24000};const bl=new T.DataTexture(new Uint8Array([128,128,255,0]),1,1);bl.needsUpdate=true;R.F.value=R.C.value=bl;const wh=new T.DataTexture(new Uint8Array([255]),1,1,T.RedFormat);wh.needsUpdate=true;R.s0.value=R.s1.value=wh;R.tick=()=>{};
if(!ren.capabilities.isWebGL2||!ren.extensions.has('EXT_color_buffer_float')||!ren.extensions.has('OES_texture_float_linear'))return R;
const tx=(A,w,h)=>{const f=new Float32Array(A.length);for(let i=0;i<f.length;i++)f[i]=A[i]/10;const t=new T.DataTexture(f,w,h,T.RedFormat,T.FloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t},tF=tx(GF,D.nx,D.ny),tC=tx(GC,D.cx,D.cy);
const gdt=new T.DataTexture(GD,D.nx,D.ny,T.RedFormat,T.UnsignedByteType);gdt.unpackAlignment=1;gdt.minFilter=gdt.magFilter=T.LinearFilter;gdt.needsUpdate=true;
const Q=new T.Mesh(new T.PlaneGeometry(2,2)),S=new T.Scene(),O=new T.OrthographicCamera(-1,1,1,-1,0,1);Q.frustumCulled=false;S.add(Q);
const f1=v=>Number(v).toFixed(4),HF=`uniform sampler2D tF,tC,gd,nt;uniform float co;uniform vec2 ctr,hs;varying vec2 u;
float hF(vec2 p){return texture2D(tF,((p+vec2(${f1(OX)},${f1(OZ)}))/${f1(M*D.st)}+.5)/vec2(${D.nx}.,${D.ny}.)).r;}
float hC(vec2 p){return texture2D(tC,(((p+vec2(${f1(OX)},${f1(OZ)}))/${f1(M)}-vec2(${f1(D.c0[0])},${f1(D.c0[1])}))/${f1(D.CS)}+.5)/vec2(${D.cx}.,${D.cy}.)).r;}
float h0(vec2 p){return co>.5?hC(p):hF(p);}
// kub hamarlama: dörd oxunuşla
float hB(vec2 p){float c=co>.5?${f1(M*D.CS)}:${f1(M*D.st)};vec2 o=co>.5?vec2(${f1(-OX+D.c0[0]*M)},${f1(-OZ+D.c0[1]*M)}):vec2(${f1(-OX)},${f1(-OZ)});vec2 q=(p-o)/c,i=floor(q),f=q-i,f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,x0=i-1.+w1/a,x1=i+1.+w3/b;
return (h0(o+vec2(x0.x,x0.y)*c)*a.x+h0(o+vec2(x1.x,x0.y)*c)*b.x)*a.y+(h0(o+vec2(x0.x,x1.y)*c)*a.x+h0(o+vec2(x1.x,x1.y)*c)*b.x)*b.y;}
float ds(vec2 p){return co>.5?99.:texture2D(gd,((p+vec2(${f1(OX)},${f1(OZ)}))/${f1(M*D.st)}+.5)/vec2(${D.nx}.,${D.ny}.)).r*127.5;}
vec2 h2(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.xx+p.yx)*p.xy);}
`;
const mk=(fs,un)=>new T.ShaderMaterial({vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;'+fs,uniforms:un,depthTest:false,depthWrite:false,toneMapped:false});
const U={tF:{value:tF},tC:{value:tC},gd:{value:gdt},nt:{value:NT},co:{value:0},ctr:{value:new T.Vector2()},hs:{value:new T.Vector2()},dt:{value:null},px:{value:new T.Vector2()},sd:{value:new T.Vector3(0,1,0)}};
// su və buzun yuyub açdığı yarğanlar: zolaqlar mailliyə paralel gedir, kiçikləri böyüklərə birləşir
const mD=mk(HF+`vec3 er(vec2 p,vec2 d){vec2 ip=floor(p),fp=p-ip;vec3 s=vec3(0.);float W=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j)),r=fp-o-h2(ip+o)*.8;float w=exp(-dot(r,r)*2.2),m=dot(r,d)*6.2832;s+=vec3(cos(m),-sin(m)*d)*w;W+=w;}return s/W;}
void main(){vec2 p=ctr+(u*2.-1.)*hs;float e=co>.5?110.:14.;vec2 g=vec2(hB(p+vec2(e,0.))-hB(p-vec2(e,0.)),hB(p+vec2(0.,e))-hB(p-vec2(0.,e)))/(2.*e);float sl=length(g),far=smoothstep(14.,70.,ds(p)),sw=smoothstep(.06,.5,sl);
float L=co>.5?820.:150.,A=co>.5?70.:10.5,h=0.;vec2 dv=vec2(0.);p+=(textureLod(nt,p/(L*9.),0.).r-.5)*L*.8;
for(int i=0;i<6;i++){vec2 q=g*1.2+dv;float l=length(q);vec2 d=vec2(-q.y,q.x)/max(l,.02)*mix(.75,1.15,h2(vec2(float(i),3.)).x);vec3 r=er(p/L,d);float c=r.x;h+=A*sw*(c-.35*c*c);dv+=r.yz*A*6.2832/L*sw*(1.-.7*c);A*=.5;L*=.52;}
float n=textureLod(nt,p/(co>.5?5200.:830.),0.).r-.5;h+=n*(co>.5?60.:9.)*(.35+sw);gl_FragColor=vec4(h*far,0.,0.,1.);}`,U);
const mN=mk(HF+`uniform sampler2D dt;uniform vec2 px;float ht(vec2 p){return hB(p)+texture2D(dt,(p-ctr)/hs*.5+.5).r;}float hq(vec2 p){return h0(p)+texture2D(dt,(p-ctr)/hs*.5+.5).r;}
void main(){vec2 p=ctr+(u*2.-1.)*hs,e=hs*2.*px;float c=ht(p);vec2 g=vec2(ht(p+vec2(e.x,0.))-ht(p-vec2(e.x,0.)),ht(p+vec2(0.,e.y))-ht(p-vec2(0.,e.y)))/(2.*e);vec3 n=normalize(vec3(-g.x,1.,-g.y));
float c0=hq(p),k=co>.5?6.:1.,occ=0.,cv=0.;for(int i=0;i<8;i++){float a=float(i)*.7854+.3;vec2 d=vec2(cos(a),sin(a));float m=0.;for(int j=0;j<4;j++){float r=(j==0?7.:j==1?20.:j==2?55.:140.)*k;float s=(hq(p+d*r)-c0)/r;m=max(m,s);if(j<2)cv+=s;}occ+=m/sqrt(1.+m*m);}
occ/=8.;cv/=16.;float ns=textureLod(nt,p/(210.*k),0.).r*.6+textureLod(nt,p/(47.*k),0.).r*.4;
float rk=(co>.5?smoothstep(.09,.24,1.-n.y-cv*.6+(ns-.5)*.3):smoothstep(.17,.33,1.-n.y-cv*.75+(ns-.5)*.3))*smoothstep(16.,34.,ds(p));float dz=(h2(gl_FragCoord.xy).x-.5)/255.;
gl_FragColor=vec4(n.xz*.5+.5+dz,clamp(1.-occ*1.25,0.,1.),rk);}`,U);
const run=(m,rt)=>{const o=ren.getRenderTarget(),ac=ren.autoClear;ren.autoClear=false;Q.material=m;ren.setRenderTarget(rt);ren.render(S,O);ren.setRenderTarget(o);ren.autoClear=ac};
const Z=coarse?1024:2048,bake=co=>{U.co.value=co;U.ctr.value.set(0,0);U.hs.value.set(co?R.CW/2:OX,co?R.CW/2:OZ);U.px.value.set(1/Z,1/Z);const d=new T.WebGLRenderTarget(Z,Z,{type:T.HalfFloatType,format:T.RedFormat,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),n=new T.WebGLRenderTarget(Z,Z,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,anisotropy:8});run(mD,d);U.dt.value=d.texture;run(mN,n);return[d,n]};
const c=bake(1),f=bake(0);c[0].dispose();R.F.value=f[1].texture;R.C.value=c[1].texture;R.k.value=1;R.ok=1;R.d=f[0];
// günəş kölgəsi: hər nöqtədən günəşə şüa; hissə-hissə hesablanır, köhnə ilə yeni yumşaq qarışır
const SZ=coarse?512:1024,K=4,sr=()=>new T.WebGLRenderTarget(SZ,SZ,{format:T.RedFormat,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});let A=sr(),B=sr(),C=sr(),i=-1,w=0,ang=new T.Vector3(),has=0;
const mS=mk(HF+`uniform sampler2D dt;uniform vec3 sd;float hh(vec2 p){vec2 a=(p-ctr)/hs*.5+.5;return h0(p)+(a.x>0.&&a.x<1.&&a.y>0.&&a.y<1.?texture2D(dt,a).r:0.);}
void main(){vec2 p=ctr+(u*2.-1.)*hs;float l=max(length(sd.xz),.02);vec2 d=sd.xz/l;float t_=sd.y/l,y=hh(p)+1.2,s=1.,t=14.,j=0.;for(int k=0;k<44;k++){vec2 q=p+d*t;if(abs(q.x)>${f1(OX-20)}||abs(q.y)>${f1(OZ-20)})break;float c=y+t_*t-hh(q);s=min(s,.5+c/(5.+t*.05));if(s<0.)break;t*=1.115;t+=3.;}
gl_FragColor=vec4(smoothstep(0.,1.,s));}`,U);
const tile=k=>{const z=SZ/K,x=k%K*z,y=(k/K|0)*z;C.scissor.set(x,y,z,z);C.scissorTest=true;U.co.value=0;U.ctr.value.set(0,0);U.hs.value.set(OX,OZ);U.dt.value=f[0].texture;U.sd.value.copy(ang);run(mS,C)};
const flip=()=>{const o=A;A=B;B=C;C=o;R.s0.value=A.texture;R.s1.value=B.texture;R.mk.value=0};
R.all=()=>{ang.copy(sunDir);for(let k=0;k<K*K;k++)tile(k);flip();ang.copy(sunDir);for(let k=0;k<K*K;k++)tile(k);flip();R.mk.value=1;i=-1;has=1};
R.tick=dt=>{if(sunDir.y<.015)return;if(!has||ang.angleTo(sunDir)>.12){R.all();return}if(R.mk.value<1){R.mk.value=Math.min(1,R.mk.value+dt/1.6);return}if(i<0){if(ang.angleTo(sunDir)<.004)return;ang.copy(sunDir);i=0}tile(i);if(++i>=K*K){i=-1;flip()}};
return R})();
const WRU={value:(()=>{const t=new T.DataTexture(new Uint8Array([0]),1,1,T.RedFormat,T.UnsignedByteType);t.needsUpdate=true;return t})()};
// ---- v28: qarın izləri. Oyunçunun ətrafında hündürlük xəritəsi: xizək qarı kəsir, kənara yığır, ayaqqabı və çubuq iz qoyur ----
const SNF=(()=>{const R={ok:0,A:{value:null},B:{value:null},c:{value:new T.Vector4(1e9,1e9,1e9,1e9)},dw:{value:null},old:[],SA:coarse?16:20,SB:96,N:coarse?1024:2048};const bl=new T.DataTexture(new Uint8Array(4),1,1);bl.needsUpdate=true;R.A.value=R.B.value=R.dw.value=bl;for(const k of['rib','dot','brk','tick'])R[k]=()=>{};
if(!ren.capabilities.isWebGL2||!(ren.extensions.has('EXT_color_buffer_float')||ren.extensions.has('EXT_color_buffer_half_float')))return R;R.ok=1;
const mk=()=>new T.WebGLRenderTarget(R.N,R.N,{type:T.HalfFloatType,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false}),L=[{S:R.SA,rt:mk(),x:1e9,z:1e9,st:1},{S:R.SB,rt:mk(),x:1e9,z:1e9,st:4}];R.A.value=L[0].rt.texture;R.B.value=L[1].rt.texture;
const U={S:{value:1},of:{value:new T.Vector2()},px:{value:.01}};
const VS_=`attribute vec2 p;attribute vec4 q,w;uniform float S;uniform vec2 of;varying vec4 Q,W;varying vec2 P;void main(){Q=q;W=w;P=p;gl_Position=vec4((p/S-of)*2.-1.,0.,1.);}`;
// q: u, boyu, tam yarımen, izin yarımeni; w: dərinlik, sürüşmə, çöl tərəf, növ (0 xizək, 1 ayaqqabı, 2 çubuq, 3 çala)
const M=new T.ShaderMaterial({uniforms:U,vertexShader:VS_,fragmentShader:`varying vec4 Q,W;varying vec2 P;uniform float px;
float h1(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float vz(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}
void main(){float m=Q.x*Q.z,a=abs(m),hw=Q.w,dp=W.x,sk=W.y,sd=sign(m)*W.z;float n=vz(P*31.),n2=vz(P*83.),n3=vz(P*9.);
if(W.w>.5){vec2 e;if(W.w<1.5){float y=Q.y;float wd=hw*(y>.12?1.:y<-.3?.78:.72);float d=max(a-wd,abs(y)*.5>.46?1.:0.)-.004*n;float c=1.-smoothstep(-.012,.014,d);float tr=.75+.25*step(.45,fract(y*7.+.2*n));gl_FragColor=vec4(dp*c*tr,dp*.5*exp(-abs(d-.03)*42.)*(1.-c)*(.4+n*1.2),max(c,exp(-max(d,0.)*16.)),c*.5);return;}
float r=length(vec2(m,Q.y*Q.z))+(n-.5)*hw*(W.w>2.5?.7:.25);float c=1.-smoothstep(hw*.45,hw,r);gl_FragColor=vec4(dp*c*(.7+.5*n3),dp*.55*exp(-abs(r-hw*1.12)/(hw*.22+.006))*(.35+n*1.1),1.-smoothstep(hw,Q.z,r),0.);return;}
// kəsik: çöl kənarı dik, içi maili; sürüşəndə en və dişlər
float e=hw*(1.+(n-.5)*(.16+.45*sk)+(n3-.5)*.25*sk)+(n2-.5)*.006;float wl=.010+.35*dp;float c=1.-smoothstep(e-.35*wl,e+.65*wl+px,a);
float bed=(1.+.42*clamp(m/hw,-1.,1.)*W.z)*(1.+sk*.35*sin(Q.y*41.+n3*5.)*(.5+.5*n))*(.93+.14*n2);float carve=dp*c*bed;
// kənara atılan qar: döngənin çölündə çox, topa-topa
float o=a-e-wl*.6,sw=.45+.55*sd+.18*(1.-abs(W.z)),bw=.028+.34*dp+.10*sk;float b=smoothstep(-.02,.012,o)*exp(-max(o-.01,0.)/bw)*max(sw,.10);float cl=.45+.85*n*smoothstep(.2,.75,n3)+.45*n2;float berm=dp*.62*b*cl;
float cr=smoothstep(.80-.16*max(sw,0.)*(.4+sk),.93,vz(P*57.+7.))*smoothstep(0.,.03,o)*exp(-max(o,0.)/(.10+.22*sk+.6*dp));berm=max(berm,cr*(.005+.12*dp));
gl_FragColor=vec4(carve,berm,clamp(max(c,b*1.4+cr),0.,1.),c*(1.-.55*sk));}`,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,side:T.DoubleSide,toneMapped:false});
const S=new T.Scene(),SO=new T.Scene(),O=new T.OrthographicCamera(-1,1,1,-1,0,1),MX=coarse?1500:4600,a=new Float32Array(MX*8),q=new Float32Array(MX*16),w=new Float32Array(MX*16),g=new T.BufferGeometry(),ix=new Uint16Array(MX*6);for(let i=0;i<MX;i++)ix.set([i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2],i*6);
for(const[k,A,n]of[['p',a,2],['q',q,4],['w',w,4]]){const b=new T.BufferAttribute(A,n);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}g.setIndex(new T.BufferAttribute(ix,1));const me=new T.Mesh(g,M);me.frustumCulled=false;S.add(me);let n=0;const bb=[0,0,0,0];
let hd=0,tot=0,d0=0;const quad=(P,Qq,W)=>{if(n>=800)return;const i0=hd;hd=(hd+1)%MX;tot=Math.min(MX,tot+1);for(let i=0;i<4;i++){a.set(P[i],(i0*4+i)*2);q.set(Qq[i],(i0*4+i)*4);w.set(W[i],(i0*4+i)*4);const[x,z]=P[i];if(!n&&!i)bb[0]=bb[1]=x,bb[2]=bb[3]=z;else{bb[0]=Math.min(bb[0],x);bb[1]=Math.max(bb[1],x);bb[2]=Math.min(bb[2],z);bb[3]=Math.max(bb[3],z)}}n++};
const LS=new Map();R.brk=id=>LS.delete(id);
// fasiləsiz lent: id üzrə son en kəsiyi yadda qalır
R.rib=(id,x,z,dx,dz,hw,dp,sk=0,as=0)=>{const o=LS.get(id),Wd=hw+.05+dp*1.5+.30*sk+.06,c={x,z,s:0,L:[x+dz*Wd,z-dx*Wd],R:[x-dz*Wd,z+dx*Wd],q:[Wd,hw],w:[dp,sk,as,0]};if(o){const d=Math.hypot(x-o.x,z-o.z);if(d<.05)return;c.s=(o.s+d)%500;if(d<3.5&&c.s>o.s){quad([o.L,o.R,c.L,c.R],[[-1,o.s,...o.q],[1,o.s,...o.q],[-1,c.s,...c.q],[1,c.s,...c.q]],[o.w,o.w,c.w,c.w])}}LS.set(id,c)};
R.dot=(x,z,dx,dz,l,hw,dp,k)=>{const Wd=k==1?hw+.05:hw*1.9,ll=k==1?l/2+.05:Wd,P=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([u,v])=>[x-dz*u*Wd+dx*v*ll,z+dx*u*Wd+dz*v*ll]);quad(P,[[-1,-1],[1,-1],[-1,1],[1,1]].map(([u,v])=>[u,v,Wd,hw]),[0,1,2,3].map(()=>[dp,0,0,k]))};
const run=(sc,rt)=>{ren.setRenderTarget(rt);ren.render(sc,O)};
const strip=(l,x0,x1,z0,z1,clr)=>{const S_=l.S,N=R.N;for(let i=Math.floor(x0/S_);i<x1/S_;i++)for(let j=Math.floor(z0/S_);j<z1/S_;j++){const a0=Math.max(x0,i*S_)-i*S_,a1=Math.min(x1,(i+1)*S_)-i*S_,b0=Math.max(z0,j*S_)-j*S_,b1=Math.min(z1,(j+1)*S_)-j*S_;if(a1-a0<1e-3||b1-b0<1e-3)continue;const px=Math.round(a0/S_*N),pz=Math.round(b0/S_*N);l.rt.scissorTest=true;l.rt.scissor.set(px,pz,Math.round(a1/S_*N)-px,Math.round(b1/S_*N)-pz);ren.setRenderTarget(l.rt);ren.clearColor();U.S.value=S_;U.px.value=S_/N;U.of.value.set(i,j);for(const m of SO.children){const b=m.geometry.boundingSphere.center,r=m.geometry.boundingSphere.radius;m.visible=Math.hypot(b.x-(x0+x1)/2,b.y-(z0+z1)/2)<r+S_}if(SO.children.length)run(SO,l.rt);if(tot){g.setDrawRange(0,tot*6);run(S,l.rt)}}l.rt.scissorTest=false};
// trasın kənarına dəqiq məsafə: ratrak zolaqları üçün 1 m tor
const DN=128,df=new Uint16Array(DN*DN),dt_=new T.DataTexture(df,DN,DN,T.RedFormat,T.HalfFloatType);dt_.wrapS=dt_.wrapT=T.RepeatWrapping;dt_.minFilter=dt_.magFilter=T.LinearFilter;R.dw.value=dt_;let dx_=1e9,dz_=1e9,SG_=null;
const dist1=(x,z,Q)=>{const r=dist(x,z);if(r>34)return r;let b=1e9,bd=1e9;for(const s of Q){const u=((x-s[0])*s[2]+(z-s[1])*s[3])/s[4],t=clamp(u,0,1),ex=x-s[0]-s[2]*t,ez=z-s[1]-s[3]*t,o=u<0&&s[5]||u>1&&s[6],d=Math.hypot(ex,ez),w=o?d+7:d;if(w<bd){bd=w;b=o?Math.abs(ex*s[3]-ez*s[2])/Math.sqrt(s[4]):d}}return Math.abs(b-r)<7?b:r};
const dwin=(cx,cz)=>{if(!SG_){SG_=[];for(const k in PL){const p=PL[k].p;for(let i=1;i<p.length;i++){const[a,b]=[p[i-1],p[i]],vx=b[0]-a[0],vz=b[1]-a[1];SG_.push([a[0],a[1],vx,vz,vx*vx+vz*vz||1,i==1,i==p.length-1])}}}const x=Math.round(cx/8)*8,z=Math.round(cz/8)*8;if(x==dx_&&z==dz_)return;const all=Math.abs(x-dx_)>60||Math.abs(z-dz_)>60,Q=SG_.filter(s=>Math.min(s[0],s[0]+s[2])<x+100&&Math.max(s[0],s[0]+s[2])>x-100&&Math.min(s[1],s[1]+s[3])<z+100&&Math.max(s[1],s[1]+s[3])>z-100);
for(let j=-DN/2;j<DN/2;j++)for(let i=-DN/2;i<DN/2;i++){const X=x+i,Z=z+j;if(!all&&X>=dx_-DN/2&&X<dx_+DN/2&&Z>=dz_-DN/2&&Z<dz_+DN/2)continue;df[(((Z%DN)+DN)%DN)*DN+((X%DN)+DN)%DN]=T.DataUtils.toHalfFloat(dist1(X+.5,Z+.5,Q))}dx_=x;dz_=z;dt_.needsUpdate=true};
R.reset=()=>{for(const l of L)l.x=1e9;LS.clear()};
R.tick=(px,pz,fx=0,fz=0)=>{const o=ren.getRenderTarget(),ac=ren.autoClear,cc=ren.getClearColor(new T.Color()),ca=ren.getClearAlpha();ren.autoClear=false;ren.setClearColor(0,0);dwin(px,pz);if(n)for(const[k,m]of[['p',2],['q',4],['w',4]]){const b=g.attributes[k];if(d0+n<=MX&&b.addUpdateRange){b.clearUpdateRanges();b.addUpdateRange(d0*4*m,n*4*m)}else if(b.clearUpdateRanges)b.clearUpdateRanges();b.needsUpdate=true}
for(const l of L){const k=l.S==R.SA?l.S*.26:0,cx=Math.round((px+fx*k)/l.st)*l.st,cz=Math.round((pz+fz*k)/l.st)*l.st,h=l.S/2;if(cx!=l.x||cz!=l.z){if(Math.abs(cx-l.x)>=l.S||Math.abs(cz-l.z)>=l.S)strip(l,cx-h,cx+h,cz-h,cz+h);else{if(cx>l.x)strip(l,l.x+h,cx+h,l.z-h,l.z+h);else if(cx<l.x)strip(l,cx-h,l.x-h,l.z-h,l.z+h);if(cz>l.z)strip(l,cx-h,cx+h,l.z+h,cz+h);else if(cz<l.z)strip(l,cx-h,cx+h,cz-h,l.z-h)}l.x=cx;l.z=cz}}
R.c.value.set(L[0].x,L[0].z,L[1].x,L[1].z);
if(n){for(const[f,c]of d0+n>MX?[[d0,MX-d0],[0,d0+n-MX]]:[[d0,n]]){g.setDrawRange(f*6,c*6);for(const l of L){const h=l.S/2;if(bb[0]>l.x+h||bb[1]<l.x-h||bb[2]>l.z+h||bb[3]<l.z-h)continue;U.S.value=l.S;U.px.value=l.S/R.N;for(let i=Math.floor(bb[0]/l.S);i<=Math.floor(bb[1]/l.S);i++)for(let j=Math.floor(bb[2]/l.S);j<=Math.floor(bb[3]/l.S);j++){U.of.value.set(i,j);run(S,l.rt)}}}n=0}d0=hd;
ren.setRenderTarget(o);ren.autoClear=ac;ren.setClearColor(cc,ca)};
// köhnə izlər: həndəsəni game.js verir (p,q,w atributları)
R.addOld=g=>{const m=new T.Mesh(g,M);m.frustumCulled=false;SO.add(m);L.forEach(l=>l.x=1e9)};return R})();
const TU_={t:{value:0},cw:{value:.4},wd:{value:0},sk:{value:0},gs:{value:1}};mat.onBeforeCompile=s=>{s.uniforms.wT=WRU;Object.assign(s.uniforms,{tm:TU_.t,cw:TU_.cw,wd:TU_.wd,sk:TU_.sk,sd:skyU.sd,gs:TU_.gs,ngt:skyU.ng});s.uniforms.gd={value:dt};s.uniforms.nmF=TRM.F;s.uniforms.nmC=TRM.C;s.uniforms.kF=TRM.k;s.uniforms.nt={value:NT};s.uniforms.nn={value:NN};Object.assign(s.uniforms,TXU);Object.assign(s.uniforms,{tfA:SNF.A,tfB:SNF.B,tfc:SNF.c,dwT:SNF.dw,amb:AMB});
s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vN=normal;');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D gd,nn,sdT,snT,rdT,rnT,wT,nmF,nmC;uniform float kF;vec4 bk;float bw;uniform float tm,cw,wd,sk,gs,ngt;uniform vec3 sd;varying vec3 vW,vN;${NOISE}
float DS(vec2 p){vec2 u=(p+vec2(${OX.toFixed(3)},${OZ.toFixed(3)}))/${(M*D.st).toFixed(6)};return texture2D(gd,(u+.5)/vec2(${D.nx}.,${D.ny}.)).r*127.5;}
float gro,rk,fd,dd,wr,ice,wx_,chu=0.;vec4 RS(sampler2D t,vec2 s){return mix(texture2D(t,vec2(vW.x,vW.y)*s),texture2D(t,vec2(vW.z+37.,vW.y)*s),wx_);}vec3 spk_=vec3(0.);vec4 na,nb4,nr;
uniform sampler2D tfA,tfB,dwT;uniform float amb;vec2 gN=vec2(0.);uniform vec4 tfc;vec2 pp;vec4 tf=vec4(0.);vec2 tg_=vec2(0.);float tw=0.,tsh=1.,tcv=0.;
vec4 TF(vec2 p,bool f){return f?textureLod(tfA,p/${SNF.SA.toFixed(1)},0.):textureLod(tfB,p/${SNF.SB.toFixed(1)},0.);}float TH_(vec2 p,bool f){vec4 a=TF(p,f);return a.g-a.r;}float DW(vec2 p){return texture2D(dwT,p/128.).r;}`)
.replace('#include <color_fragment>',`fd=length(vW-cameraPosition);pp=vW.xz;
// iz xəritəsi: dərinliyə görə sürüşmə (parallaks), meyl, çuxurun içinə düşən kölgə
{vec2 a=abs(vW.xz-tfc.zw),b=abs(vW.xz-tfc.xy);tw=1.-smoothstep(37.,45.,max(max(a.x,a.y),fd*.9));if(tw>0.){bool f=max(b.x,b.y)<${(SNF.SA/2-.35).toFixed(2)}&&fd+fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*3.<12.5;tf=TF(pp,f);vec3 V=(cameraPosition-vW)/fd;if(fd<16.){vec2 o=V.xz/max(V.y,.22);pp+=o*(tf.g-tf.r)*.9;tf=TF(pp,f);pp=mix(pp,vW.xz+o*(tf.g-tf.r)*.9,.5);tf=TF(pp,f);}
if(tf.b>.004){float e=f?${(SNF.SA/SNF.N*1.1).toFixed(5)}:${(SNF.SB/SNF.N).toFixed(5)},h=tf.g-tf.r,x0=TH_(pp-vec2(e,0.),f),x1=TH_(pp+vec2(e,0.),f),z0=TH_(pp-vec2(0.,e),f),z1=TH_(pp+vec2(0.,e),f);tg_=vec2(x1-x0,z1-z0)/(2.*e);tg_*=tw*min(1.,2.4/max(length(tg_),.01));tcv=clamp((x0+x1+z0+z1)*.25-h,0.,.02)*50.;
if(fd<26.&&sd.y>.03){vec2 d=sd.xz/max(length(sd.xz),.01);float t_=sd.y/max(length(sd.xz),.05)+dot(vN.xz,d)/max(vN.y,.2),o=0.;for(int i=1;i<6;i++){float s=(float(i)-.35)*(f?.017:.055);o=max(o,(TH_(pp+d*s,f)-h-s*max(t_,.05))/(.004+s*.12));}tsh=1.-clamp(o,0.,1.)*tw;}}}}
dd=DS(vW.xz);na=texture2D(nn,vW.xz*.0031);nb4=texture2D(nn,vW.xz*.021+na.ba*.07);float nb=na.b*.6+nb4.a*.4;
gro=1.-smoothstep(16.,20.,dd+(nb-.5)*7.);
{vec2 uf=(vW.xz+vec2(${OX.toFixed(3)},${OZ.toFixed(3)}))/vec2(${(2*OX).toFixed(3)},${(2*OZ).toFixed(3)}),uc=vW.xz/${TRM.CW.toFixed(1)}+.5,e=min(uf,1.-uf)*vec2(${D.nx}.,${D.ny}.),ec=min(uc,1.-uc);float wf=clamp(min(e.x,e.y)/24.,0.,1.);bk=wf>.999?texture2D(nmF,uf):mix(textureGrad(nmC,uc,dFdx(uc),dFdy(uc)),texture2D(nmF,uf),wf);bw=kF*max(wf,smoothstep(0.,.04,min(ec.x,ec.y)));}
rk=mix(smoothstep(.17,.3,1.-vN.y+(nb4.b-.5)*.14),smoothstep(.3,.62,bk.a+(nb4.b-.5)*.5),bw)*(1.-gro);
vec3 sn=mix(vec3(.965,.978,1.),vec3(.87,.915,.98),nb*.42);sn=mix(sn,vec3(.95,.968,1.),gro*.85);if(fd<110.){float q=1.-smoothstep(20.,110.,fd),lu=.9+.35*(texture2D(sdT,pp*.1667).g-.42);sn*=mix(vec3(1.),mix(vec3(.95,.975,1.02),vec3(1.),smoothstep(.75,1.05,lu))*clamp(lu,.8,1.12),q*.75*(1.-gro*.45)*(1.-.75*ngt));}
sn*=mix(vec3(1.),mix(vec3(.66,.74,.88),vec3(1.),smoothstep(.35,1.,bk.b)),bw*(1.-gro*.7));{float sm=(fract(dd/4.6)-.5)*4.6,sf_=gro*(1.-smoothstep(140.,320.,fd));sn*=1.-sf_*(.10*exp(-sm*sm*70.)+.028*step(.5,fract(dd/9.2)));}
vec3 ro=vec3(.35);nr=vec4(.5);if(rk>.004){{vec2 a=abs(bw>.5?bk.xy*2.-1.:vN.xz);wx_=smoothstep(.38,.62,a.x/(a.x+a.y+1e-4));}nr=mix(RS(nn,vec2(.012,.017)),RS(nn,vec2(.0043,.0029)),smoothstep(60.,400.,fd)*.85);float hz_=mix(vW.x,vW.z,step(.5,wx_)),ly_=vW.y+hz_*.21+na.b*46.;float band=smoothstep(.3,.7,texture2D(nn,vec2(hz_*.0011+na.a*.2,ly_*.0113)).b*.62+texture2D(nn,vec2(hz_*.0023,ly_*.041)).a*.38);chu=smoothstep(.52,.68,texture2D(nn,vec2(hz_*.0072+nr.a*.05,vW.y*.0011)).b*.7+texture2D(nn,vec2(hz_*.021,vW.y*.0036)).a*.3)*(1.-smoothstep(.5,.8,1.-vN.y));
ro=mix(vec3(.24,.22,.2),vec3(.46,.4,.32),nr.a*.4+band*.6)*(.85+.3*nb4.b);vec2 ruv=vec2(mix(vW.x,vW.z,step(.5,wx_)),vW.y*1.4)*.045;{float fr_=smoothstep(35.,260.,fd);vec3 rc=mix(texture2D(rdT,ruv).rgb,texture2D(rdT,mat2(.8,.6,-.6,.8)*ruv*.23+nr.ba*.12).rgb,fr_);rc=mix(rc,vec3(.42,.36,.3)*(.7+.6*nr.a),fr_*.45);rc=mix(vec3(dot(rc,vec3(.2126,.7152,.0722))),rc,.4)*2.1;ro=mix(ro,rc*(.75+.5*band),.8);}}
ice=smoothstep(.66,.71,textureLod(nt,vW.xz/760.,1.5).r)*gro;if(sk>.5)ice=sk<1.5?gro*(.55+.45*smoothstep(.3,.6,nb)):0.;
float hp=abs(sk-2.)<.5?gro:0.,sl=abs(sk-3.)<.5?1.:0.,cd=abs(sk-4.)<.5?1.:0.,cs_=abs(sk-5.)<.5?1.-gro*.6:0.;
sn=mix(sn,vec3(.52,.7,.85)*(.86+.26*nb4.a),ice*.9);sn=mix(sn,vec3(.86,.9,.95),hp*.7);sn=mix(sn,vec3(.68,.72,.78)*(.82+.3*nb4.b),sl*.85);sn*=1.-cd*.2*smoothstep(.42,.6,nb4.b);sn=mix(sn,vec3(.93,.95,.985),cs_*.5);
rk*=1.-chu*.9;rk*=1.-bw*.85*smoothstep(.5,.6,nr.b*.45+nb4.a*.3+na.a*.25+(bk.b-.75)*.35);diffuseColor.rgb=mix(sn,ro,rk*.93);
// insanların çox gəzdiyi yerlərdə qar tapdalanıb, bozumtuldur
wr=0.;if(fd<450.){wr=texture2D(wT,(vW.xz+vec2(${OX.toFixed(3)},${OZ.toFixed(3)}))/vec2(${(2*OX).toFixed(3)},${(2*OZ).toFixed(3)})).r;wr*=smoothstep(.12,.55,wr+(nb4.a-.5)*.55)*(1.-rk);diffuseColor.rgb*=mix(vec3(1.),vec3(.85,.83,.79)*(.9+.2*nb4.b),wr*.6);}
diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.89,1.),clamp(tf.r*9.,0.,1.)*tw*(1.-rk))*(1.-.16*tcv*tw);float csh=smoothstep(.5,.66,texture2D(nn,vW.xz*.0008+vec2(tm*.007,tm*.003)).b*.75+na.a*.25);diffuseColor.rgb*=mix(vec3(1.),vec3(.70,.77,.90),csh*cw);
if(fd<120.&&wd>.02){vec2 wq=vec2(dot(vW.xz,vec2(.914,.406)),dot(vW.xz,vec2(-.406,.914)));float sp=nz(vec2(wq.x*.16-tm*(2.+wd*4.),wq.y*1.5+na.b*3.),0.)*nz(vec2(wq.x*.05-tm*(1.+wd*2.),wq.y*.22),0.);sp=smoothstep(.26,.5,sp)*wd*(1.-smoothstep(50.,120.,fd));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.04),sp*.75);}`)
.replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.74,.95,rk)-.1*gro+.12*wr-ice*.36-.16*tf.a*tw-(abs(sk-3.)<.5?.22:0.)-(abs(sk-5.)<.5?.2:0.);')
.replace('#include <normal_fragment_maps>',`{vec3 wn=vec3(bk.x*2.-1.,0.,bk.y*2.-1.);wn.xz*=1.+.75*smoothstep(120.,900.,fd)*(1.-ngt*.6);wn.y=sqrt(max(.06,1.-min(.94,dot(wn.xz,wn.xz))));normal=normalize(mix(normal,(viewMatrix*vec4(wn,0.)).xyz,bw*mix(.3,1.,smoothstep(15.,110.,fd))));vec2 p=pp,g=vec2(0.);float ds_=max(abs(p.x-tfc.z),abs(p.y-tfc.w)),dq=ds_<58.?DW(p):dd,ph=dq*128.,ls=1.-tf.b*tw;float nq=1.-.72*ngt;
vec2 ed_=vec2(0.);if(gro>0.&&ds_<58.)ed_=vec2(DW(p+vec2(.5,0.))-DW(p-vec2(.5,0.)),DW(p+vec2(0.,.5))-DW(p-vec2(0.,.5)));
// ratrakın daraqladığı zolaqlar: xizəklər sürtdükcə silinir
float cm=smoothstep(.34,.56,nb4.a*.55+na.b*.45)*(1.-wr)*ls,nf=nq*(1.-smoothstep(7.,30.,fd))*(1.-smoothstep(.9,2.6,fwidth(ph)));if(nf>0.&&gro>0.)g+=ed_*(cos(ph)-.32*cos(ph*2.+.6))*.44*gro*nf*cm;
float gn_=1.-smoothstep(5.,20.,fd);vec2 r1=vec2(p.x*.8-p.y*.6,p.x*.6+p.y*.8);if(gn_>0.){vec2 a=texture2D(snT,p*1.02).rg-.5,b=texture2D(snT,r1*.43).rg-.5;b=vec2(b.x*.8+b.y*.6,-b.x*.6+b.y*.8);g+=(a*1.25+b*.75)*gn_*nq*(1.+.8*(1.-ls))*(1.-tf.a*tw*.55);}
if(gro>0.&&fd<160.){float sm=(fract(dq/4.6)-.5)*4.6;g+=ed_*sm*exp(-sm*sm*45.)*3.2*gro*ls*(1.-smoothstep(60.,160.,fd));}
// küləyin yığdığı yumşaq qatlar: skandan alınmış iki ölçü, tərəfi küləyə görə
{float k=(1.-rk)*mix(1.,.30,gro)*(1.-.55*ngt)*mix(.55,1.,ls)*mix(1.,.42,smoothstep(.08,.3,1.-vN.y));vec2 wq=vec2(dot(p,vec2(.914,.406)),dot(p,vec2(-.406,.914)));vec2 q1=wq*.1667,q2=vec2(wq.x*.8-wq.y*.6,wq.x*.6+wq.y*.8)*.043;float f1=1.-smoothstep(30.,110.,fd),f2=1.-smoothstep(500.,2600.,fd);vec2 a=vec2(0.);if(f1>0.)a+=(vec2(texture2D(snT,q1).b,texture2D(sdT,q1).r)-.5)*1.15*f1*(.35+.9*smoothstep(.3,.66,nb4.a));if(f2>0.){vec2 b=vec2(texture2D(snT,q2).b,texture2D(sdT,q2).r)-.5;a+=vec2(b.x*.8+b.y*.6,-b.x*.6+b.y*.8)*(.72+.75*smoothstep(80.,400.,fd))*f2;}g+=(vec2(.914,.406)*a.x+vec2(-.406,.914)*a.y)*k;}
g+=tg_;gN=g;
g+=(nb4.rg-.5)*.45*(1.-gro)*(1.-rk)*(1.-smoothstep(300.,1200.,fd))*(1.-.75*bw);
{float fr=smoothstep(180.,900.,fd)*(1.-rk)*(1.-gro*.8);if(fr>.01){vec2 a=texture2D(nn,p*.00062).rg-.5,b=texture2D(nn,p.yx*.0019+.3).rg-.5;g+=(a*1.1+b*.8)*fr*(1.-.85*bw);}}
if(wr>.02&&fd<50.)g+=(texture2D(nn,p*1.9).rg-.5)*1.5*wr*(1.-smoothstep(12.,50.,fd));
if(abs(sk-4.)<.5&&fd<60.)g+=(texture2D(nn,p*.9).rg-.5)*2.2*(1.-smoothstep(15.,60.,fd));g*=1.-ice*.55;g*=mix(1.,mix(.3,1.,smoothstep(.04,.42,abs(dot(vN,sd)))),smoothstep(18.,70.,fd));
if(rk>.004)g+=((RS(rnT,vec2(.045,.063)).xy-.5)*3.2*(1.-.9*smoothstep(35.,220.,fd))+(nr.rg-.5)*1.6)*rk;
normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}`)
.replace('#include <aomap_fragment>','{float ao_=mix(1.,.25+.75*bk.b,bw*(1.-gro*.6));reflectedLight.indirectDiffuse*=ao_*mix(vec3(.82,.92,1.08),vec3(1.),ao_);reflectedLight.directDiffuse*=mix(.86,1.,ao_)*tsh;{float fr_=smoothstep(90.,700.,fd)*(1.-ngt),nl_=max(dot(normal,(viewMatrix*vec4(sd,0.)).xyz),0.),fl_=max(sd.y,.12);vec3 rl_=mix(vec3(.60,.70,.90),vec3(1.05,1.03,1.),smoothstep(.45,1.25,nl_/fl_));reflectedLight.directDiffuse*=mix(vec3(1.),rl_,fr_*(1.-rk*.6));reflectedLight.indirectDiffuse*=mix(1.,mix(.72,1.,smoothstep(.55,1.,bk.b)),fr_*bw);}reflectedLight.indirectDiffuse*=(1.-clamp(tf.r*3.2+tcv*.22,0.,.5)*tw)*mix(vec3(1.),vec3(2.95,2.4,1.6),amb)*clamp(1.+dot(gN,vec2(.55,-.4))*.5*(1.-amb),.7,1.3);}')
.replace('#include <emissivemap_fragment>',`{vec3 vv=normalize(cameraPosition-vW);float fw=pow(max(dot(-vv,sd),0.),2.);if(fd<95.&&rk<.9&&gs>.02){for(int i=0;i<2;i++){float k=i==0?(fd<15.?52.:19.):(fd<34.?8.5:4.),far=i==0?46.:95.;vec2 q=vW.xz*k,c=floor(q),f=q-c-.5;float r=h21(c+float(i)*37.);if(r>(i==0?.974:.982)&&fd<far){float tw=fract(r*907.+dot(vv,vec3(r*131.,r*97.,r*171.)));float gl=smoothstep(.8,1.,tw)*(1.-smoothstep(far*.5,far,fd))*(1.-smoothstep(.08,i==0?.5:.3,length(f)));
vec3 pr=.75+.5*cos(6.2832*(fract(r*313.+tw)+vec3(0.,.33,.67)));spk_+=gl*(1.-rk)*mix(vec3(1.),pr,.45)*(1.+fw*3.);}}}
// qarın içindən keçən mavi işıq
float rm=1.-clamp(dot(vv,vN),0.,1.);totalEmissiveRadiance+=(1.-rk)*vec3(.012,.022,.04)*rm*rm*rm*min(1.,.06+gs+length(ambientLightColor));}`)
.replace('#include <opaque_fragment>',`{vec3 vv=normalize(cameraPosition-vW);float gz=1.-clamp(dot(vv,vN),0.,1.),fs=pow(max(dot(-vv,sd),0.),4.);
// alçaq bucaqdan günəşə baxanda qar işığı irəli səpir; kölgədə işləmir, çünki düşən işığa vurulur
outgoingLight+=reflectedLight.directDiffuse*(1.-rk)*(fs*gz*gz*.22)*vec3(1.,.95,.86)*gs;outgoingLight+=reflectedLight.directDiffuse*spk_*11.*gs;}
#include <opaque_fragment>`);};
const N=coarse?72:96,LV=[];
for(let k=0;k<(coarse?10:9);k++){const s=1.5*2**k,g=new T.BufferGeometry(),n=N+1,p=new Float32Array(n*n*3),m=new T.Mesh(g,mat);
g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*n*3),3));g.setIndex(new T.BufferAttribute(new Uint16Array(N*N*12),1));
for(let j=0;j<n;j++)for(let i=0;i<n;i++){p[(j*n+i)*3]=(i-N/2)*s;p[(j*n+i)*3+2]=(j-N/2)*s}
m.frustumCulled=false;m.receiveShadow=k<4;m.renderOrder=k+1;scene.add(m);LV.push({s,g,m,x:1e9,z:1e9})}
const ZM=[];for(const q of ZON){if(q.nm)continue;const E=2.9,c=coarse?1.7:1,su=(q.id=='pipe'?.7:.5)*c,sv=(q.id=='pipe'?.36:.5)*c,nu=Math.ceil((q.L+2*E)/su),nv=Math.ceil((q.W*2+2*E)/sv),A=nu+1,B=nv+1,p=new Float32Array(A*B*3),nr=new Float32Array(A*B*3),ix=new Uint32Array(nu*nv*6),y0=base(q.x,q.z);let c_=0;
for(let i=0;i<A;i++)for(let j=0;j<B;j++){const u=-E+i*su,v=-q.W-E+j*sv,[x,z]=zP(q,u,v),o=(i*B+j)*3;p[o]=x-q.x;p[o+1]=base(x,z)-y0+.015-(i&&j&&i<nu&&j<nv?0:.9);p[o+2]=z-q.z}
for(let i=0;i<A;i++)for(let j=0;j<B;j++){const g=(a,b)=>((clamp(a,1,nu-1)*B+clamp(b,1,nv-1))*3+1),hu=(p[g(i+1,j)]-p[g(i-1,j)])/(2*su),hv=(p[g(i,j+1)]-p[g(i,j-1)])/(2*sv),nk=q.id=='mog'?2:1.2,gx=(q.dx*hu-q.dz*hv)*nk,gz=(q.dz*hu+q.dx*hv)*nk,l=1/Math.hypot(gx,1,gz),o=(i*B+j)*3;nr[o]=-gx*l;nr[o+1]=l;nr[o+2]=-gz*l}
for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*B+j;ix[c_++]=a;ix[c_++]=a+B;ix[c_++]=a+1;ix[c_++]=a+1;ix[c_++]=a+B;ix[c_++]=a+B+1}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nr,3));g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.position.set(q.x,y0,q.z);m.receiveShadow=true;m.renderOrder=1;scene.add(m);ZM.push(m);q.m=m}
const SEC=16,ORD=(()=>{const a=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i+.5-N/2,z=j+.5-N/2;a.push([Math.floor((Math.atan2(z,x)/6.2831853+1)%1*SEC),x*x+z*z,i,j])}a.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);return a})(),TCv=new T.Vector3();
function tcull(){let y0=9,y1=-9,full=false,r=0;cam.getWorldDirection(TCv);const yc=Math.atan2(TCv.z,TCv.x);if(Math.abs(TCv.y)>.93)full=true;for(const a of[-1,1])for(const b of[-1,0,1]){TCv.set(a,b,.5).unproject(cam).sub(cam.position).normalize();if(Math.abs(TCv.y)>.96)full=true;let d=Math.atan2(TCv.z,TCv.x)-yc;d-=6.2831853*Math.round(d/6.2831853);y0=Math.min(y0,d);y1=Math.max(y1,d)}
if(y1-y0>2.8)full=true;for(let k=0;k<LV.length;k++){const L=LV[k],n=L.n;if(!n)continue;const o=Math.hypot(cam.position.x-L.x,cam.position.z-L.z)/((N/4-2)*L.s);if(!k||full||o>.6){L.g.setDrawRange(0,n);continue}const m=.07+Math.asin(o),w=6.2831853/SEC;let a=Math.floor((yc+y0-m)/w),b=Math.floor((yc+y1+m)/w);if(b-a>=SEC-1){L.g.setDrawRange(0,n);continue}const q=Math.floor(a/SEC)*SEC;a-=q;b-=q;const e=b+1,A=L.st[a],B=e<=SEC?(e==SEC?n:L.st[e]):n+L.st[e-SEC];L.g.setDrawRange(A,B-A)}}
const tmpH=new Float32Array((N+3)**2);
function terrain(x,z){BSY.t=BSY.v>1?1:0;FX.x=x;FX.z=z;for(const m of ZM)m.visible=Math.hypot(m.position.x-cam.position.x,m.position.z-cam.position.z)<1500;let ch=false;for(let k=0;k<LV.length;k++){const L=LV[k],s=L.s,q=2*s,ox=Math.round(x/q)*q,oz=Math.round(z/q)*q,far_=Math.abs(ox-L.x)+Math.abs(oz-L.z)>4*q,mv=(ox!=L.x||oz!=L.z)&&(far_||!BSY.t);
if(mv){if(!far_)BSY.t=1;BSY.v=1;L.x=ox;L.z=oz;L.m.position.set(ox,0,oz);const w=N+3,n=N+1,p=L.g.attributes.position.array,nr=L.g.attributes.normal.array;
{const C=L.C??={x:NaN,z:0,b:new Float32Array(w*w),d:new Float32Array(w*w),b2:new Float32Array(w*w),d2:new Float32Array(w*w)},di=Math.round((ox-C.x)/s),dj=Math.round((oz-C.z)/s),ok=C.x==C.x,nz=s<4;TLOW=s;
for(let j=0;j<w;j++)for(let i=0;i<w;i++){const o=j*w+i,a=i+di,b=j+dj;if(ok&&a>=0&&b>=0&&a<w&&b<w){const p=b*w+a;C.b2[o]=C.b[p];C.d2[o]=C.d[p]}else{const X=ox+(i-1-N/2)*s,Z=oz+(j-1-N/2)*s;if(nz){C.b2[o]=HD(X,Z);C.d2[o]=HD.d}else C.b2[o]=base(X,Z)}
let h=C.b2[o];if(nz&&C.d2[o]){const q=Math.max(Math.abs(ox+(i-1-N/2)*s-FX.x),Math.abs(oz+(j-1-N/2)*s-FX.z));if(q<62)h+=C.d2[o]*(1-ss(35,62,q))}tmpH[o]=h}TLOW=0;let t=C.b;C.b=C.b2;C.b2=t;t=C.d;C.d=C.d2;C.d2=t;C.x=ox;C.z=oz}
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=(j+1)*w+i+1,a=(j*n+i)*3,gx=(tmpH[o-1]-tmpH[o+1])/(2*s),gz=(tmpH[o-w]-tmpH[o+w])/(2*s),l=1/Math.hypot(gx,1,gz);let y=tmpH[o];
if((j==0||j==N)&&i&1)y=(tmpH[o-1]+tmpH[o+1])/2;if((i==0||i==N)&&j&1)y=(tmpH[o-w]+tmpH[o+w])/2;p[a+1]=y;nr[a]=gx*l;nr[a+1]=l;nr[a+2]=gz*l}
L.g.attributes.position.needsUpdate=L.g.attributes.normal.needsUpdate=true}
if(mv||ch){const f=LV[k-1],ix=L.g.index.array;let c=0;const n=N+1;const ax=f?(f.x-N/2*f.s-ox)/s+N/2:9e9,az=f?(f.z-N/2*f.s-oz)/s+N/2:9e9;
L.st??=new Int32Array(SEC+1);let ls=-1;for(const[sc,,i,j]of ORD){if(sc!=ls){ls=sc;L.st[sc]=c}if(i>=ax&&i<ax+N/2&&j>=az&&j<az+N/2)continue;const a=j*n+i;ix[c++]=a;ix[c++]=a+n;ix[c++]=a+1;ix[c++]=a+1;ix[c++]=a+n;ix[c++]=a+n+1}
ix.copyWithin(c,0,c);L.n=c;L.g.index.needsUpdate=true;L.g.setDrawRange(0,c)}ch=mv}}

function cells(o,Q=160){const g=o.geometry,P=o.isMesh&&g.attributes.position;if(!P||!P.array||o.isInstancedMesh||o.isSkinnedMesh||!o.frustumCulled||Array.isArray(o.material)||g.morphAttributes.position||o.children.length||g.drawRange.count!=Infinity||P.usage!=T.StaticDrawUsage)return 0;const ix=g.index?g.index.array:null,n=ix?ix.length:P.count;if(n<18000)return 0;const C=new Map();for(let i=0;i<n;i+=3){const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2,k=Math.floor((P.getX(a)+P.getX(b)+P.getX(c))/3/Q)+'_'+Math.floor((P.getZ(a)+P.getZ(b)+P.getZ(c))/3/Q);let r=C.get(k);if(!r)C.set(k,r=[]);r.push(a,b,c)}if(C.size<2||C.size>60)return 0;let f=1;
for(const r of C.values()){const e=new T.BufferGeometry();for(const k in g.attributes)e.setAttribute(k,g.attributes[k]);e.setIndex(new T.BufferAttribute(P.count>65535?new Uint32Array(r):new Uint16Array(r),1));const bx=new T.Box3(),v=new T.Vector3();for(const i of r)bx.expandByPoint(v.fromBufferAttribute(P,i));e.boundingBox=bx;e.boundingSphere=bx.getBoundingSphere(new T.Sphere());
if(f){f=0;o.geometry=e;continue}const m=new T.Mesh(e,o.material);for(const k of['castShadow','receiveShadow','renderOrder','customDepthMaterial','onBeforeRender','onAfterRender'])if(o[k]!==undefined)m[k]=o[k];o.add(m)}return C.size}
// Köməkçilər
const mx=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
function merge(L){const P=[],Nn=[],C=[],c=new T.Color();for(const[g0,col,m]of L){const g=g0.index?g0.toNonIndexed():g0.clone();if(m)g.applyMatrix4(m);c.set(col);const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);Nn.push(n[i])}for(let i=0;i<p.length/3;i++)C.push(c.r,c.g,c.b)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g}
const box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h,n=10)=>new T.CylinderGeometry(a,b,h,n);
const vm=(o={})=>new T.MeshStandardMaterial({vertexColors:true,roughness:.6,envMapIntensity:.6,...o});
function inst(g,m,list,shadow=true){const I=new T.InstancedMesh(g,m,Math.max(1,list.length));list.forEach((x,i)=>I.setMatrixAt(i,x));I.count=list.length;I.frustumCulled=false;I.castShadow=shadow;scene.add(I);return I}
function instS(g,m,list,shadow=true,cols,far=1e9,cell=600){const C=new Map();list.forEach((x,i)=>{const e=x.elements,k=Math.floor(e[12]/cell)+'_'+Math.floor(e[14]/cell);(C.get(k)||C.set(k,[]).get(k)).push(i)});
for(const ids of C.values()){const I=new T.InstancedMesh(g,m,ids.length);ids.forEach((i,j)=>{(list.ref??=[])[i]=[I,j];I.setMatrixAt(j,list[i]);if(cols)I.setColorAt(j,cols[i])});I.castShadow=shadow;I.receiveShadow=false;I.computeBoundingSphere();scene.add(I);STAT.push({I,c:I.boundingSphere.center,r:I.boundingSphere.radius,far,sh:shadow})}}
// uzaq bölgələr gizlədilir, kölgəni yalnız yaxındakılar salır
const STAT=[];function cullS(p){for(const s of STAT){const d=Math.hypot(s.c.x-p.x,s.c.z-p.z)-s.r;s.I.visible=d<s.far;s.I.castShadow=s.sh&&d<70}}
const seg=(a,b,r,c,n=5,r2=r)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),l=d.length();return[new T.CylinderGeometry(r2,r,l,n,1,true),c,new T.Matrix4().compose(A.add(B).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1))]};
// yumru künclü qutu (kabin gövdəsi üçün); normallar düsturla hesablanır ki, tikiş görünməsin
const rbox=(w,h,d,p=4,n=6)=>{const g=new T.BoxGeometry(2,2,2,n,n,n),a=g.attributes.position,N=g.attributes.normal;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=(Math.abs(x)**p+Math.abs(y)**p+Math.abs(z)**p)**(-1/p),X=x*k,Y=y*k,Z=z*k,f=v=>Math.sign(v)*Math.abs(v)**(p-1);a.setXYZ(i,X*w/2,Y*h/2,Z*d/2);const nx=f(X)/w,ny=f(Y)/h,nz=f(Z)/d,l=Math.hypot(nx,ny,nz);N.setXYZ(i,nx/l,ny/l,nz/l)}return g};
// üçbucaqları mərkəzinə görə rəngləyir
const paint=(g,f,n=3)=>{const p=g.attributes.position,c=g.attributes.color,q=new T.Color();for(let i=0;i+n<=p.count;i+=n){let x=0,y=0,z=0;for(let k=0;k<n;k++){x+=p.getX(i+k)/n;y+=p.getY(i+k)/n;z+=p.getZ(i+k)/n}const v=f(x,y,z);if(v==null)continue;q.set(v);for(let k=0;k<n;k++)c.setXYZ(i+k,q.r,q.g,q.b)}return g};
function line(p){const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,s,L:s.at(-1)}}
function at(l,d){d=clamp(d,0,l.L);let a=0,b=l.s.length-1;while(b-a>1){const m=a+b>>1;l.s[m]<=d?a=m:b=m}const f=(d-l.s[a])/Math.max(l.s[b]-l.s[a],1e-6),A=l.p[a],B=l.p[b],q=Math.hypot(B[0]-A[0],B[1]-A[1])||1;return{x:lerp(A[0],B[0],f),z:lerp(A[1],B[1],f),dx:(B[0]-A[0])/q,dz:(B[1]-A[1])/q}}
function near(l,x,z,s0=-1e9,s1=1e9){let b=1e9,bs=0,side=0;for(let i=0;i<l.p.length-1;i++){if(l.s[i+1]<s0||l.s[i]>s1)continue;const A=l.p[i],B=l.p[i+1],vx=B[0]-A[0],vz=B[1]-A[1],q=vx*vx+vz*vz||1,t=clamp(((x-A[0])*vx+(z-A[1])*vz)/q,0,1),ex=x-A[0]-vx*t,ez=z-A[1]-vz*t,d=ex*ex+ez*ez;if(d<b){b=d;bs=l.s[i]+Math.sqrt(q)*t;side=vx*ez-vz*ex>0?1:-1}}return{d:Math.sqrt(b),s:bs,side}}

const COL={g:'#1f9d1f',b:'#0b8fc4',r:'#e2001a',k:'#14161c',p:'#7a22b8'},CN_={g:'yaşıl, asan',b:'mavi, çətin',r:'qırmızı, çox çətin',k:'qara, peşəkarlar üçün',p:'bənövşəyi, FİS stadionu'};
// Adlar və rənglər rəsmi qış sxemindəndir. x:1 olan trasın yeri sxemdən relyefə köçürülüb.
const PI={p10:['10','b','2351-in yanından başlayan ən uzun eniş. Zirve-yə qədər gətirir.'],'p7A':['7A','b','7-dən ayrılıb 10-a birləşir.'],p10A:['10A','b',''],p10B:['10B','k','10A-dan 13-ə keçən qara tras.'],p10C:['10C','r','10-dan ayrılıb 26-nın aşağı stansiyasına enir.'],p13:['13','r','10-dan ayrılır, 26-nın aşağı stansiyasına enir.'],p14:['14','b','27-nin yuxarısından uzun dövrə ilə 26-nın aşağısına enir.'],p14A:['14A','b','27-nin yuxarısından 10-a qayıdır.'],p14B:['14B','k','14-dən ayrılan qara tras.'],
1085777184:['9','b','2.552 m-dən 22 və 23-ün aşağı stansiyasına enir.'],1085777188:['7','b','2.552 m-dən 2351 tərəfə enir.'],1085777185:['8','b','2351-dən 22 və 23-ün aşağısına enir.'],1085777182:['Yamani 5','b','2351-dən geniş döngə ilə Ayısan və Yamani 1A ayrıcına enir.'],1085777190:['Yamani 1A','b','Main Plaza-ya qayıdan uzun mavi yol.'],
pmerker1:['Merker 1','k','Yamani 5-dən Yamani 1A-ya düşür.'],pmerker2:['Merker 2','k','Yamani 1A-dan Ayısana düşür.'],824873008:['Ayısan','r','1 nömrəli qondolun altı ilə Main Plaza-ya enir.'],1085777173:['Burma','b','Ayısandan 3-ün yuxarısına aparır.'],1085777172:['Vərni','b','3-ün yuxarısından Main Plaza tərəfə enir.'],
631855474:['Kilim','r','3-ün yuxarısından başlayır, Həsirə keçir.'],631855475:['Həsir','r','Kilimin davamı, Zirve-yə düşür.'],pyaris:['Yarış','p','Stadion trası, 17-nin altı ilə Zirve-yə enir.'],p12A:['12A','b','12-nin yuxarısından Main Plaza tərəfə enir.'],1085777177:['Nabur','b','2-nin yuxarısı ilə 1-in aşağısını birləşdirir.'],1480567556:['Çətən','g','Main Plaza-da yeni başlayanlar üçün.'],
1085777178:['Sumax','r','Main Plaza-dan Zirve-yə enir.'],1085777179:['Zili','b','Sumaxdan ayrılıb Zirve-yə enir.'],psedde:['Şəddə','g','4-ün yuxarısından Zirve-yə düz enir.'],1085777175:['Palaz','g','4-ün yuxarısından döngə ilə Zirve-yə enir.'],1480567554:['11A','g','Palazdan Base Point-ə aparır.'],1480568076:['11B','g','11A-dan Zirve-yə qayıdır.'],
1480567553:['11C','b','10-dan ayrılıb Base Point-ə enir.'],1480568075:['11','b','11C-dən ayrılıb Base Point-ə enir.'],1585569823:['12','b','10-dan ayrılıb 26-nın aşağısına enir.']};
D.P.p10A=D.P[1585569821];delete D.P[1585569821];
const LI={1085777183:['22','c'],1085777186:['23','c'],1085777181:['5','g'],448259468:['1','g'],448257943:['2','c'],448257712:['3','c'],448257436:['4','c'],448259950:['9','t'],448258392:['6','c'],1480567549:['7','t'],1300113450:['20','c'],1480567552:['24','g'],l25:['25','c'],1585569822:['26','g'],l27:['27','c'],l12:['12','c'],l17:['17','c'],l13:['13','t'],l8:['8','m'],l10:['10','m'],l11:['11','m'],l14:['14','m']},LT={g:'Qondola',c:'Kürsü tipli',t:'Buqel',m:'Sehirli xalça'};
const PL={};for(const k in D.P)PL[k]=line(D.P[k].map(W));

// Nişan dirəkləri, qar topları, lövhələr
const GUN=[],poles=[],pcol=[],caps=[],guns=[],SIGN=[];
for(const k in PI){const l=PL[k];for(let s=20,i=0;s<l.L;s+=36,i++)for(const e of[-1,1]){const q=at(l,s),x=q.x-q.dz*17*e,z=q.z+q.dx*17*e;if(dist(x,z)<13)continue;const y=base(x,z);poles.push(mx(x,y+.9,z));pcol.push(PI[k][1]);if(e>0){caps.push(mx(x,y+1.75,z));(poles.cap??={})[poles.length-1]=caps.length-1}const gk_=PI[k][1],gn_={p:1,g:2,b:2,r:3,k:6}[gk_];if(i%gn_==0&&(i/gn_&1?1:-1)==e){const u=q.x-q.dz*21*e,w=q.z+q.dx*21*e;if(dist(u,w)>15)GUN.push([u,base(u,w)+3.9,w,-q.dz*e,q.dx*e,gk_,q.x,q.z,q.dx,q.dz]),guns.push(mx(u,base(u,w),w,0,Math.atan2(q.dz*e,-q.dx*e)+Math.PI/2))}}
for(let s=l.L>500?260:150;s<l.L-120;s+=420)SIGN.push([k,s])}
instS(cyl(.04,.04,1.9,5),new T.MeshStandardMaterial({roughness:.5}),poles,true,pcol.map(c=>new T.Color(COL[c])),700);instS(cyl(.045,.045,.35,5),new T.MeshStandardMaterial({color:0xff6a00}),caps,false,null,350);
instS(merge([[cyl(.12,.16,3.2),0xf2c200,mx(0,1.6,0)],[cyl(.75,.6,1.5,16),0xf4f6f8,mx(0,3.7,0,1.35,0,0)],[cyl(.6,.6,.1,16),0x22262e,mx(0,3.9,.72,1.35,0,0)],[box(1.4,.2,1.4),0x333944,mx(0,.1,0)]]),vm(),guns,true,null,1600);
function txt(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const FT='800 ',FF='px Montserrat,"Segoe UI",sans-serif';
function signs(){const tx={};for(const[k,s]of SIGN){const[n,c]=PI[k],l=PL[k],q=at(l,s),x=q.x-q.dz*14.5,z=q.z+q.dx*14.5,y=base(x,z);
tx[k]??=txt(512,192,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=COL[c];g.fillRect(8,8,w-16,h-16);g.fillStyle='#fff';let f=100;do g.font=FT+(f-=4)+FF;while(g.measureText(n).width>350);g.textBaseline='middle';g.fillText(n,34,h/2+4);g.beginPath();g.moveTo(410,60);g.lineTo(480,60);g.lineTo(445,136);g.fill()});
const G=new T.Group(),b=new T.Mesh(new T.PlaneGeometry(3.4,1.27),new T.MeshStandardMaterial({map:tx[k],roughness:.5,side:T.DoubleSide,envMapIntensity:.4}));b.position.y=2.7;const p=new T.Mesh(merge([[cyl(.06,.06,3.4,8),0x8b929c,mx(-1.4,1.65,-.08)],[cyl(.06,.06,3.4,8),0x8b929c,mx(1.4,1.65,-.08)]]),vm());b.castShadow=p.castShadow=true;G.add(b,p);G.position.set(x,y,z);G.rotation.y=Math.atan2(-q.dx,-q.dz);scene.add(G)}}
const LAB=[],SWQ=new T.Quaternion(),SWE=new T.Euler(),SW1=new T.Vector3(1,1,1);
function label(x,y,z,t,c,far=650,sz=.028){const w=60+t.length*27,m=new T.SpriteMaterial({map:txt(w,72,(g,W0,h)=>{g.fillStyle=c;g.beginPath();g.roundRect(2,2,W0-4,h-4,14);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.font=FT+38+FF;g.textAlign='center';g.textBaseline='middle';g.fillText(t,W0/2,h/2+3)}),sizeAttenuation:false,fog:false,toneMapped:false});const s=new T.Sprite(m);s.scale.set(w/72*sz,sz,1);s.userData.far=far;s.position.set(x,y,z);scene.add(s);LAB.push(s)}

// Kanat yolları
const XL=[],LF=[],pylB=[],pyl=[],pylT=[],PY=[],cable=[],st=[],st2=[],ATT=[],twP=[],twB=[],twT=[],twS=[];
for(const k in LI){const[n,t]=LI[k],l=line(D.L[k].map(W)),Hh=t=='g'?14:t=='c'?11:t=='t'?4.7:.1,flat=t=='t'||t=='m',dr=t=='t';
if(n!='25'&&base(...l.p[0])>base(...l.p.at(-1))&&n!='20')l.p.reverse();const L=line(l.p),ps=[0],h=[];if(dr){const n=Math.max(1,Math.round((L.L-24)/36)),fr=s=>{const q=at(L,s);return dist(q.x,q.z)>16.5};for(let i=0;i<=n;i++){const s=12+(L.L-24)*i/n;let b=null;for(let d=0;d<=16&&b==null;d+=2)for(const e of[1,-1])if(b==null&&s+d*e>10&&s+d*e<L.L-10&&fr(s+d*e))b=s+d*e;if(b!=null&&b-ps.at(-1)>9)ps.push(b)}}else if(!flat){const n=Math.max(1,Math.round((L.L-52)/(t=='g'?115:85)));for(let i=0;i<=n;i++)ps.push(26+(L.L-52)*i/n)}ps.push(L.L);const c=ps.length-1;
for(let i=0;i<=c;i++){const q=at(L,ps[i]);h.push(base(q.x,q.z)+(i==0||i==c?dr?3.15:Math.min(Hh,5):!flat&&(i==1||i==c-1)?6.5:Hh))}
if(!flat)for(let r=0;r<90;r++)for(let i=0;i<c;i++)for(const f of[.12,.25,.4,.55,.7,.85,1]){const e=i==0||i==c-1,q=at(L,lerp(ps[i],ps[i+1],f)),gy=Math.max(...[-1,1].map(e=>base(q.x-q.dz*2.5*e,q.z+q.dx*2.5*e))),nd=gy+(e?5.1:(ps[i]<90||ps[i+1]>L.L-90?6.8:t=='g'?8.2:8.6)+4*f*(1-f)*1.5)-lerp(h[i],h[i+1],f);if(nd>0){if(i>0)h[i]+=nd*.3;if(i<c-1)h[i+1]+=nd*.3}}
if(dr)for(let r=0;r<140;r++)for(let i=0;i<c;i++)for(const f of[.15,.3,.45,.6,.75,.9]){const e=i==0||i==c-1,q=at(L,lerp(ps[i],ps[i+1],f)),nd=base(q.x,q.z)+(e?2.95:3.75)+4*f*(1-f)*Math.min(.5,(ps[i+1]-ps[i])*.01)-lerp(h[i],h[i+1],f);if(nd>0){if(i>0)h[i]+=nd*.3;if(i<c-1)h[i+1]+=nd*.3}}
const O={id:k,n,t,l:L,c,h,ps,v:t=='g'?6:t=='c'?4.5:t=='m'?1.2:2.4,y(s){let i=1;while(i<c&&ps[i]<=s)i++;i--;const f=clamp((s-ps[i])/(ps[i+1]-ps[i]),0,1);return lerp(h[i],h[i+1],f)-4*f*(1-f)*(dr?Math.min(.5,(ps[i+1]-ps[i])*.01):flat?0:Math.min(1.5,(ps[i+1]-ps[i])*.013))}};LF.push(O);const off=t=='g'?2.6:t=='c'?2.3:t=='m'?0:1.15;O.off=off;if(dr)for(let i=1;i<c;i++){const q=at(L,ps[i]),g=base(q.x,q.z)-.6,y=h[i]+.3-g,a=Math.atan2(-q.dx,-q.dz);twP.push(mx(q.x,g+y/2,q.z,0,a,0,1,y,1));twB.push(mx(q.x,g+.6,q.z,0,a,0));twT.push(mx(q.x,h[i],q.z,0,a,0));PY.push([q.x,q.z,h[i],a,off,O.v,.2])}

for(let i=1;i<c&&!flat;i++){const q=at(L,ps[i]),g=base(q.x,q.z)-1,y=h[i]-g,a=Math.atan2(-q.dx,-q.dz);pyl.push(mx(q.x,g+y/2,q.z,0,a,0,1,y,1));pylB.push(mx(q.x,g+1,q.z,0,a,0));(pylT[t]||(pylT[t]=[])).push(mx(q.x,h[i],q.z,0,a,0));PY.push([q.x,q.z,h[i],a,off,O.v])}
if(t=='m'){const V=[];let a;for(let s=0;s<=L.L+3;s+=3){const q=at(L,s),b=[-1,1].map(e=>{const x=q.x-q.dz*.55*e,z=q.z+q.dx*.55*e;return[x,base(x,z)+.16,z]});if(a)V.push(...a[0],...b[0],...a[1],...a[1],...b[0],...b[1]);a=b}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x2a3346,roughness:.8,side:T.DoubleSide}));m.receiveShadow=true;scene.add(m)}else for(const e of[-1,1]){let pr;for(let s=0;s<=L.L+.1;s+=L.L/(c*8)){const q=at(L,s),v=[q.x-q.dz*off*e,O.y(s),q.z+q.dx*off*e];if(pr)cable.push(...pr,...v);pr=v}}
for(const s of[0,L.L]){const q=at(L,s),y=base(q.x,q.z);if(!flat){const e=s?1:-1;st.push(mx(q.x+q.dx*3*e,y,q.z+q.dz*3*e,0,Math.atan2(-q.dx*e,-q.dz*e),0));XL.push([q.x,O.y(s)+.05,q.z,off,O.v,n]);ATT.push([q.x-q.dz*5.4+q.dx*4*e,q.z+q.dx*5.4+q.dz*4*e,Math.atan2(q.dz,-q.dx)+Math.PI])}else if(dr){const e=s?1:-1;twS.push(mx(q.x,y,q.z,0,Math.atan2(-q.dx*e,-q.dz*e),0));XL.push([q.x,O.y(s)+.05,q.z,off,O.v,n])}else st2.push(mx(q.x,y,q.z,0,Math.atan2(-q.dx,-q.dz),0));label(q.x,y+(flat?4:11),q.z,LT[t]+' '+n,'#001a8c');LAB.at(-1).userData.lift=O}
// kabinlər
const gap=t=='g'?95:t=='c'?42:14;O.nc=Math.max(1,Math.floor(L.L/gap));}
{const S=0xa9b1ba,D2=0x8a929c,MT=vm({metalness:.6,roughness:.4,envMapIntensity:.9});
instS(merge([[cyl(.27,.42,1,18),S],[box(.03,1,.03),D2,mx(.5,0,.17)],[box(.03,1,.03),D2,mx(.5,0,-.17)],[box(.2,1,.02),0x99a1ab,mx(.5,0,0)]]),MT,pyl);
// dirəyin ayağı: beton bünövrə, flanes, boltlar, iki dairəvi nişan, nömrə lövhəsi, göy qoruyucu döşək
{const L=[[box(1.9,.5,1.9),0xb9b4ac,mx(0,-.2,0)],[cyl(.62,.62,.05,18),D2,mx(0,.08,0)],[cyl(.56,.58,1.9,18),0xd8431f,mx(0,1.1,0)],[cyl(.566,.586,.05,18),0xa83212,mx(0,1.62,0)],[cyl(.572,.592,.05,18),0xa83212,mx(0,.62,0)],[box(.02,1.8,.12),0xa83212,mx(0,1.1,.578)],
[box(.3,.3,.03),0x1565c0,mx(0,3.0,.44)],[box(.16,.16,.035),0xf4f6f8,mx(0,3.0,.442)],[box(.3,.3,.03),0x1565c0,mx(0,2.62,.45)],[box(.16,.16,.035),0xf4f6f8,mx(0,2.62,.452)],[box(.4,.3,.03),0xf4f6f8,mx(0,3.5,.43)],[box(.2,.16,.035),0x16191e,mx(0,3.5,.432)]];
for(let k=0;k<8;k++){const a=k*Math.PI/4;L.push([cyl(.035,.035,.09,6),0x5b626c,mx(Math.cos(a)*.54,.13,Math.sin(a)*.54)])}instS(merge(L),vm({roughness:.7}),pylB,true,null,900)}
const headG=off=>{const L=[[box(2*off+1.3,.36,.46),S,mx(0,.72,0)],[cyl(.3,.33,.62,14),S,mx(0,.3,0)],[box(.62,.08,.62),D2,mx(0,.02,0)],[box(.5,.3,.9),D2,mx(0,.98,0)]];
for(const e of[-1,1]){const x=e*off;L.push([box(.13,.2,4.7),D2,mx(x,-.42,0)],[box(.12,1.15,.14),S,mx(x,.14,0)],[box(.1,.5,.1),S,mx(x,-.2,-1.45)],[box(.1,.5,.1),S,mx(x,-.2,1.45)],[box(.72,.05,5),0x767e88,mx(x+e*.84,-.6,0)]);
for(let k=0;k<8;k++){const z=-2.03+k*.58;L.push([cyl(.21,.21,.1,12),0x23272e,mx(x,-.22,z,0,0,Math.PI/2)],[cyl(.1,.1,.125,8),0xc9ced6,mx(x,-.22,z,0,0,Math.PI/2)])}
for(const z of[-2.45,-1.22,0,1.22,2.45])L.push(seg([x+e*1.18,-.6,z],[x+e*1.18,.48,z],.022,S,4));
L.push(seg([x+e*1.18,.48,-2.45],[x+e*1.18,.48,2.45],.024,S,5),seg([x+e*1.18,-.06,-2.45],[x+e*1.18,-.06,2.45],.018,S,5),seg([x,.9,0],[x,2.25,0],.055,S,5),seg([x,2.25,0],[x-e*.5,.9,0],.03,S,4))}
L.push(seg([-off-.35,2.25,0],[off+.35,2.25,0],.055,S,5));return merge(L)};
for(const t in pylT)instS(headG(t=='g'?2.6:t=='c'?2.3:.8),MT,pylT[t])}
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(cable,3));const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0x15181d}));m.frustumCulled=false;scene.add(m)}
{const cap=(w,h,l,c,y,z)=>[new T.CapsuleGeometry(1,2.2,6,20),c,mx(0,y,z,Math.PI/2,0,0,w/2,l/4.2,h)],G=0x8d97a3,WH=0xeef1f4,L=[cap(7.5,1.78,11.6,0x1d3a57,6.3,-1.5),cap(7.86,.62,11.95,WH,5.7,-1.5),cap(7.7,.26,11.8,0x2a3038,5.16,-1.5),
[cyl(.42,.52,5.4,14),G,mx(0,2.7,4.6)],[box(.7,.9,8),0x59626e,mx(0,5.0,1)],[box(2,.5,2),0xb9b4ac,mx(0,.05,4.6)],[box(.09,.09,8.4),WH,mx(0,8.1,-1.5)],[box(.09,.09,8.4),WH,mx(2.68,7.56,-1.5)],[box(.09,.09,8.4),WH,mx(-2.68,7.56,-1.5)],
[box(2.4,2.5,2.4),0xdfe4ea,mx(6.6,1.2,-2)],[box(2.45,.95,2.05),0x1d3348,mx(6.6,1.65,-2)],[box(2.05,.95,2.45),0x1d3348,mx(6.6,1.65,-2)],[box(3,.12,3),0x4a515c,mx(6.6,2.5,-2)],[box(2.9,.22,2.9),0xfbfdff,mx(6.6,2.66,-2)],
...[-4.4,4.4].flatMap(x=>[seg([x,0,.6],[x,1.1,.6],.04,0xe2001a,5),seg([x,0,5.4],[x,1.1,5.4],.04,0xe2001a,5),seg([x,1.05,.6],[x,1.05,5.4],.03,0xe2001a,5),seg([x,.55,.6],[x,.55,5.4],.03,0xe2001a,5)])];
for(let z=-5.64;z<=2.7;z+=1.38)L.push([new T.TorusGeometry(1,.02,4,16,Math.PI),WH,mx(0,6.3,z,0,0,0,3.79,1.82,3.79)]);
instS(merge(L),vm({roughness:.28,metalness:.2,envMapIntensity:1.1}),st)}
instS(merge([[box(.3,2.9,.3),0x59626e,mx(0,1.4,0)],[box(1.7,.35,.5),0x0b2a9c,mx(0,2.8,0)],[box(1.2,1,.8),0xe2001a,mx(1.7,.5,0)]]),vm(),st2);
// İpli kanat (buqel): nazik dirəklər, stansiya, ipdən asılan çubuq və oturacaq tablası
{const S=0xa9b1ba,D2=0x8a929c,MT=vm({metalness:.55,roughness:.42,envMapIntensity:.9});
instS(cyl(.1,.15,1,12),new T.MeshStandardMaterial({color:S,metalness:.55,roughness:.42}),twP);
instS(merge([[cyl(.27,.29,1.5,14),0xd8431f,mx(0,.85,0)],[cyl(.276,.296,.05,14),0xa83212,mx(0,.55,0)],[cyl(.276,.296,.05,14),0xa83212,mx(0,1.2,0)],[box(.8,.3,.8),0xb9b4ac,mx(0,-.05,0)]]),vm({roughness:.7}),twB);
instS(merge([[box(2.6,.13,.15),S,mx(0,.24,0)],...[-1.15,1.15].flatMap(x=>[[box(.07,.42,.09),D2,mx(x,.02,0)],[box(.08,.1,2.1),D2,mx(x,-.12,0)]]),seg([-.75,.24,0],[0,-.35,0],.03,D2,5),seg([.75,.24,0],[0,-.35,0],.03,D2,5)]),MT,twT);
instS(merge([[cyl(.17,.22,3.5,14),S,mx(0,1.75,-1.55)],[box(1.3,.4,1.3),0xb9b4ac,mx(0,.02,-1.55)],[box(.34,.26,2.3),0x59626e,mx(0,3.52,-.7)],[box(.95,.6,.95),0x0b2a9c,mx(0,3.86,-1.1)],[cyl(.12,.12,.5,10),D2,mx(0,3.35,0)],[box(1.7,2.2,1.7),0xeef1f4,mx(3.7,1.1,-1.7)],[box(1.74,.8,1.3),0x1d3348,mx(3.7,1.5,-1.7)],[box(1.3,.8,1.74),0x1d3348,mx(3.7,1.5,-1.7)],[box(2.1,.14,2.1),0x4a515c,mx(3.7,2.27,-1.7)]]),vm({roughness:.45,metalness:.2}),twS)}
const towG=merge([[box(.09,.2,.3),0x2b3038,mx(0,-.02,0)],[cyl(.085,.085,.5,12),0xc4161c,mx(0,-.42,0)],[cyl(.09,.09,.05,12),0x2b3038,mx(0,-.18,0)],[cyl(.09,.09,.05,12),0x2b3038,mx(0,-.66,0)],seg([0,-.66,0],[0,-1.15,0],.009,0x1a1d22,5),seg([0,-1.12,0],[0,-2.45,0],.017,0xb9c0c8,8),seg([0,-2.45,0],[0,-2.62,.14],.017,0xb9c0c8,8),[cyl(.135,.135,.035,16),0x15181d,mx(0,-2.65,.18,.9)]]);
const towI=inst(towG,vm({metalness:.4,roughness:.45}),Array(Math.max(1,LF.filter(l=>l.t=='t').reduce((a,l)=>a+l.nc*2,0))).fill(mx()));
// Fırlanan böyük çarxlar
const WHG=merge([[new T.TorusGeometry(1,.07,6,28),0xf2c200,mx(0,0,0,Math.PI/2)],[box(2,.08,.12),0xe8ecf2],[box(.12,.08,2),0xe8ecf2],[box(2,.07,.1),0xe8ecf2,mx(0,0,0,0,.785,0)],[box(2,.07,.1),0xe8ecf2,mx(0,0,0,0,-.785,0)],[cyl(.2,.2,.3),0xe2001a]]),WHI=inst(WHG,vm(),XL.map(()=>mx())),SHI=inst(merge([[cyl(.24,.24,.12,8),0x1a1f29,mx(0,0,0,0,0,Math.PI/2)],[box(.14,.34,.07),0xf2c200]]),vm(),PY.flatMap(()=>[mx(),mx(),mx(),mx()]),false);
const BUBL=new Set(['2','3','4','22','23']);const cabG=(()=>{const D0=0xc2c8d0,SV=0x2a2f37,GL=0x141c26,g=merge([[rbox(1.9,2.1,2.1,5,8),D0,mx(0,-2.55,0)],seg([0,-1.5,0],[0,-.22,0],.075,0x9aa3ad,8),[box(.5,.26,.95),0x30363f,mx(0,-.2,0)],[box(.3,.3,.8),0x22262c],[box(.2,.12,1.3),0x9aa3ad,mx(0,-1.47,0)],
[box(.07,.95,.5),SV,mx(.98,-3,.62)],[box(.07,.95,.5),SV,mx(-.98,-3,.62)],[box(1.7,.07,.3),0x6f7781,mx(0,-3.63,0)],[box(.035,1.5,.04),SV,mx(.955,-2.6,0)],[box(.035,1.5,.04),SV,mx(-.955,-2.6,0)]]);
return paint(g,(x,y,z)=>{const h=y+2.55;if(Math.abs(x)>1||y>-1.49||y<-3.61)return null;if(h>-.5&&h<-.34)return SV;if(h>=-.34&&h<.62&&!(Math.abs(x)>.68&&Math.abs(z)>.76)&&Math.abs(Math.abs(x)-.5)>.035*(Math.abs(z)>.9?1:0))return GL;return null},6)})();
const chG=(()=>{const S=0x9aa3ad,K=0x2b3038,L=[[box(.22,.22,.6),K,mx(0,0,.15)],seg([0,-.1,.3],[0,-1.75,.42],.05,S,5),seg([-1.12,-1.75,.42],[1.12,-1.75,.42],.042,S,5),[box(2.2,.09,.52),0x1b2433,mx(0,-2.92,0)],[box(2.2,.56,.07),0x1b2433,mx(0,-2.56,.33,.13)],seg([-1.12,-2.45,-.5],[1.12,-2.45,-.5],.026,K,4)];
for(const e of[-1,1]){const x=e*1.12;L.push(seg([x,-1.75,.42],[x,-2.95,.32],.036,S,5),seg([x,-2.97,.32],[x,-2.97,-.28],.03,S,5),seg([x,-1.95,.36],[x,-2.45,-.5],.026,K,4),seg([e*.55,-2.45,-.5],[e*.55,-3.42,-.6],.022,K,4),seg([e*.55-.36,-3.42,-.6],[e*.55+.36,-3.42,-.6],.022,K,4))}
for(const x of[-.55,0,.55])L.push([box(.02,.5,.075),0x10161f,mx(x,-2.56,.325,.13)]);return merge(L)})();
// şəffaf qapaq (3 və 17 nömrəli ayrılan kürsülərdə), açıq vəziyyətdə
const bubG=new T.SphereGeometry(1,16,8,0,Math.PI,.1,1.25);bubG.applyMatrix4(mx(0,-2.28,.2,-1.05,0,0,1.17,.78,.8));
const nG=LF.filter(l=>l.t=='g').reduce((a,l)=>a+l.nc*2,0),nC=LF.filter(l=>l.t=='c').reduce((a,l)=>a+l.nc*2,0);
const cabI=inst(cabG,vm({roughness:.25,metalness:.1,envMapIntensity:1}),Array(nG).fill(mx())),chI=inst(chG,vm({metalness:.45,roughness:.4,envMapIntensity:.9}),Array(nC).fill(mx()),false),bubI=inst(bubG,new T.MeshStandardMaterial({color:0x7d858d,transparent:true,opacity:.3,roughness:.08,metalness:.3,side:T.DoubleSide,depthWrite:false,envMapIntensity:1.6}),Array(Math.max(1,LF.filter(l=>BUBL.has(l.n)).reduce((a,l)=>a+l.nc*2,0))).fill(mx()),false);bubI.renderOrder=30;
const cabF=inst(merge([[rbox(1.9,2.1,2.1,5,2),0xc2c8d0,mx(0,-2.55,0)],[box(1.93,.94,1.5),0x141c26,mx(0,-2.42,0)],[box(1.34,.94,2.13),0x141c26,mx(0,-2.42,0)],[box(.12,1.5,.12),0x9aa3ad,mx(0,-.8,0)]]),vm({roughness:.3,metalness:.1}),Array(nG).fill(mx()),false),chF=inst(merge([[box(2.2,.5,.12),0x1b2433,mx(0,-2.6,.3)],[box(2.2,.09,.5),0x1b2433,mx(0,-2.9,0)],[box(.1,1.8,.1),0x9aa3ad,mx(0,-.9,.35)]]),vm(),Array(nC).fill(mx()),false);
let liftT=0,PAS=null,RIDE=null,LG=0;const swing=(t,i,w)=>[Math.sin(t*1.15+i*2.4)*(.018+w*.07),Math.sin(t*.83+i*1.7)*(.012+w*.05)];function lifts(dt,tt=0,gust=.3,cx=0,cz=0){liftT+=dt;XL.forEach((w,i)=>WHI.setMatrixAt(i,mx(w[0],w[1],w[2],0,-liftT*w[4]/w[3],0,w[3])));WHI.instanceMatrix.needsUpdate=true;
let sh=0;for(const p of PY){if(p[2]==null||Math.abs(p[0]-cx)+Math.abs(p[1]-cz)>260)continue;for(const e of[-1,1])for(const f of[-.87,.87]){const c=Math.cos(p[3]),s=Math.sin(p[3]);SHI.setMatrixAt(sh++,mx(p[0]+c*p[4]*e+s*f,p[2]-.22,p[1]-s*p[4]*e+c*f,0,p[3],0).multiply(mx(0,0,0,-liftT*p[5]*4*e)))}}SHI.count=sh;SHI.instanceMatrix.needsUpdate=true;let g=0,c=0,pa=0,bb=0,gf=0,cf=0,tw=0;cullS(cam.position);const cpx=cam.position.x,cpz=cam.position.z;for(const l of LF){if(l.t=='m')continue;const two=l.l.L*2,n=l.nc*2;for(let i=0;i<n;i++){let s=(liftT*l.v+i*two/n)%two,e=1;if(s>l.l.L){s=two-s;e=-1}const q=at(l.l,s),sw=swing(tt,i+ +l.n*7,gust),slope=l.t=='g'?0:0,m=new T.Matrix4().compose(new T.Vector3(q.x-q.dz*l.off*e,l.y(s),q.z+q.dx*l.off*e),SWQ.setFromEuler(SWE.set(sw[1],Math.atan2(-q.dx*e,-q.dz*e),sw[0],'YXZ')),SW1);if(RIDE&&RIDE.l==l&&RIDE.i==i)RIDE.m=m;if(l.t=='t'){if(!(RIDE&&RIDE.l==l&&RIDE.i==i)&&Math.abs(q.x-cpx)+Math.abs(q.z-cpz)<620){const d=Math.min(s,l.l.L-s);if(d<12)m.scale(new T.Vector3(1,lerp(.72,1,d/12),1));towI.setMatrixAt(tw++,m)}continue}const fr_=Math.abs(q.x-cpx)+Math.abs(q.z-cpz)>330;if(l.t=='g')fr_?cabF.setMatrixAt(gf++,m):cabI.setMatrixAt(g++,m);else{if(fr_)chF.setMatrixAt(cf++,m);else{chI.setMatrixAt(c++,m);if(BUBL.has(l.n))bubI.setMatrixAt(bb++,m)}if(PAS&&e>0&&hash(i,+l.n)>1-.68*CRD.k&&!(RIDE&&RIDE.l==l&&RIDE.i==i))for(const o of hash(i,+l.n+50)>.5?[-.5,.5]:[0])if(pa<PAS.instanceMatrix.count&&Math.abs(q.x-cx)+Math.abs(q.z-cz)<900){PAS.geometry.attributes.aw.array[pa]=.5+.5*Math.sin(tt*(1.4+hash(i,3))+i);PAS.setMatrixAt(pa++,m.clone().multiply(mx(o,-3.36,l.t=='g'?0:-.34)))}}}}if(PAS){PAS.count=pa;PAS.geometry.attributes.aw.needsUpdate=true;PAS.instanceMatrix.needsUpdate=true}towI.count=tw;towI.instanceMatrix.needsUpdate=true;bubI.count=bb;cabI.count=g;chI.count=c;cabF.count=gf;chF.count=cf;cabF.instanceMatrix.needsUpdate=chF.instanceMatrix.needsUpdate=true;cabI.instanceMatrix.needsUpdate=chI.instanceMatrix.needsUpdate=bubI.instanceMatrix.needsUpdate=true}

// Binalar və yollar
const HO=[];{
// OSM-də otel adları yoxdur: adlar rəsmi sxemdəki yerlərinə görə verilib
const NAMES={3:'Zirve Hotel',5:'Shahdag Hotel & Spa',7:'Park Chalet',9:'Pik Palace',10:'Gondola Cafe'},BSTY={3:'zirve',4:'pod',5:'spa',6:'pod',7:'chalet',8:'arc',9:'pik',10:'gcafe'};
let B=D.B.map((b,i)=>({p:b.p.map(W),l:+b.l||0,n:NAMES[i]||b.n}));
{const g5=LF.find(l=>l.n=='5').l.p.at(-1),a=g5[0]+36,b=g5[1];B.push({p:[[a-5.5,b-11],[a+5.5,b-11],[a+5.5,b+11],[a-5.5,b+11]],l:1,n:'2351'})}
// ---- v16: binalar həqiqi həcmlə qurulur: divara oturmuş pəncərələr, çərçivə, altlıq, eyvan, məhəccər, karniz, daş hörgüsü, dam pəncərələri ----
// Şəkillərə və peyk görüntüsünə əsasən: Pik Palace - U formalı, krem suvaq, bej daş, boz mansard dam, ortada hündür pavilyon; Park Chalet - ağ suvaq, tünd taxta, 4 dik dam;
// Shahdag Hotel & Spa - qəhvəyi taxta üzlük, şaquli qanadlar, şüşə məhəccər; Zirve - əyri, iki mərtəbə, taxta zolaqlar, lent pəncərə; meydanın cənubunda daş tağlı sıra
let sd=3;const rn=()=>(sd=Math.imul(sd,1103515245)+12345&2147483647)/2147483647;
const hs2=(a,b)=>{let h=Math.imul((a|0)*374761393+(b|0)*668265263|0,1274126177);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return(h>>>0)/4294967296};
const offP=(p,d)=>p.map((q,i)=>{const n=p.length,a=p[(i+n-1)%n],b=p[(i+1)%n];let ax=q[0]-a[0],az=q[1]-a[1],bx=b[0]-q[0],bz=b[1]-q[1];const la=Math.hypot(ax,az)||1,lb=Math.hypot(bx,bz)||1;ax/=la;az/=la;bx/=lb;bz/=lb;let nx=az+bz,nz=-ax-bx;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;const c=Math.max(.4,nx*az-nz*ax);return[q[0]+nx*d/c,q[1]+nz*d/c]});
const rgb=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},dk=(c,f)=>[c[0]*f,c[1]*f,c[2]*f],WH=[1,1,1],SNW=rgb(0xf4f7fb);
const ccw=p=>{let A=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];A+=q[0]*r[1]-r[0]*q[1]});if(A<0)p.reverse();return p};
// --- səth toxumaları: hamısı açıq-neytral, rəngi təpə rəngi verir ---
const BLM=window.BLM=[];
const mkT=(sz,draw)=>{const t=txt(sz,sz,draw);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
// köhnəlmə: divarlarda ləkələr və axıntı izləri, şüşədə toz və barmaq izi kimi tutqun yerlər
const WTH=(m,gl,rf=0)=>{m.onBeforeCompile=s=>{s.uniforms.nn={value:NN};s.uniforms.snT={value:SNX.t};s.uniforms.amb=AMB;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP,wN;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;wN=normalize(mat3(modelMatrix)*normal);');
s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D nn;varying vec3 wP,wN;float wDr=0.,wSn='+(rf==2?'1.':'0.')+';uniform sampler2D snT;uniform float amb;').replace('#include <color_fragment>','#include <color_fragment>\n{vec2 fu=vec2(wP.x+wP.z,wP.y);vec4 a=texture2D(nn,fu*.033),b=texture2D(nn,fu*vec2(1.1,.07)+.3);float vt=1.-abs(wN.y),bl=smoothstep(.42,.78,a.b),st=smoothstep(.52,.86,b.a)*vt;wDr=clamp(bl*.5+st*.65,0.,1.);'+(gl?'diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.8+vec3(.06,.06,.055),wDr*.55);}':`diffuseColor.rgb*=1.-st*.17-bl*.07;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.94,.91,.85),bl*.4);}
// dam və üfüqi səthlərdə qar: dik yerdə tikə-tikə qalır, kənarı qalındır
${rf>1?'':'{float up=smoothstep(.05,1.,wN.y);if(up>0.){'}${rf>1?'':`float tn=wP.x+wP.z;vec2 q=vec2(tn*.9,wP.y*.55+(wP.x-wP.z)*.12);float a0=texture2D(nn,q*.045).b*.6+texture2D(nn,q*.19+.4).b*.4,a1=texture2D(nn,(q+vec2(0.,.16))*.045).b*.6+texture2D(nn,(q+vec2(0.,.16))*.19+.4).b*.4,th=1.02-${rf?'1.12':'1.5'}*wN.y;wSn=smoothstep(-.012,.03,a0-th);float lip=clamp(smoothstep(-.02,.05,a1-th)-wSn,0.,1.);vec2 gq_=texture2D(snT,wP.xz*.9).rg-.5;diffuseColor.rgb*=1.-.45*lip;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.89,.92)*(1.+gq_.x*.25),wSn);}}`}`))
.replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\niblIrradiance=mix(vec3(dot(iblIrradiance,vec3(.3,.55,.15))),iblIrradiance,.5);')
.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.9,1.68,1.3),amb*wSn);')
.replace('#include <normal_fragment_maps>','vec3 n0_=normal;\n#include <normal_fragment_maps>\nif(wSn>0.){vec2 g_=texture2D(snT,wP.xz*.9).rg-.5+(texture2D(nn,(wP.xz+wP.y)*.21).rg-.5)*1.5;normal=normalize(mix(normal,normalize(n0_-(viewMatrix*vec4(g_.x,0.,g_.y,0.)).xyz*.5),wSn));}')
.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+wDr*'+(gl?'.34':'.07')+',0.,1.);roughnessFactor=mix(roughnessFactor,.95,wSn);')};m.customProgramCacheKey=()=>'wth'+gl+rf};
const SNX={t:TXL.load('tex/snow_g.webp',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4})};SNX.t.wrapS=SNX.t.wrapT=T.RepeatWrapping;
const mkM=(t,ts,o={})=>{const m=new T.MeshStandardMaterial({map:t,bumpMap:o.nb?null:t,bumpScale:o.bs??1.2,vertexColors:true,roughness:o.r??.9,metalness:o.m??0,envMapIntensity:o.e??.95});m.userData.ts=ts;WTH(m,0,o.rf);return m};
// foto skan: rəng və relyef şəkli; rəngi yenə təpə rəngi verir
const mkS=(n,ts,o={})=>{const L=k=>{const t=TXL.load('tex/b_'+n+'_'+k+'.webp');t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=coarse?2:8;if(k=='d')t.colorSpace=T.SRGBColorSpace;if(o.v)t.rotation=Math.PI/2;return t},m=new T.MeshStandardMaterial({map:L('d'),normalMap:L('n'),vertexColors:true,roughness:o.r??.9,envMapIntensity:o.e??.95});m.normalScale.setScalar(o.ns??1);m.userData.ts=ts;WTH(m,0,o.rf);return m};
const tPL=mkT(512,g=>{g.fillStyle='#f1f0ed';g.fillRect(0,0,512,512);for(let k=0;k<900;k++){const v=rn();g.fillStyle=`rgba(${v<.5?'120,112,100':'255,255,255'},${.02+.04*rn()})`;g.beginPath();g.arc(rn()*512,rn()*512,2+rn()*14,0,7);g.fill()}for(let k=0;k<40;k++){g.fillStyle=`rgba(110,100,88,${.02+.03*rn()})`;g.fillRect(rn()*512,rn()*512,1+rn()*3,40+rn()*160)}});
const tAS=mkT(512,g=>{g.fillStyle='#e4e0d8';g.fillRect(0,0,512,512);const ch=64;for(let j=0;j<8;j++){const y=j*ch,o=(j%2)*64;for(let i=-1;i<4;i++){const x=i*128+o,v=215+rn()*34|0;g.fillStyle=`rgb(${v},${v-3},${v-9})`;g.fillRect(x+2,y+2,125,ch-3);for(let k=0;k<26;k++){g.fillStyle=`rgba(${rn()<.5?'95,85,70':'255,252,244'},${.04+.07*rn()})`;g.fillRect(x+4+rn()*118,y+4+rn()*(ch-8),2+rn()*16,1+rn()*2)}}
g.fillStyle='rgba(84,76,64,.85)';g.fillRect(0,y,512,3);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,y+3,512,1);g.fillStyle='rgba(84,76,64,.8)';for(let i=-1;i<4;i++)g.fillRect(i*128+o,y,3,ch)}});
const tWD=mkT(512,g=>{for(let j=0;j<16;j++){const y=j*32,v=176+rn()*60|0;g.fillStyle=`rgb(${v},${v-8},${v-20})`;g.fillRect(0,y,512,32);for(let k=0;k<34;k++){g.fillStyle=`rgba(${rn()<.6?'70,52,36':'255,244,226'},${.05+.1*rn()})`;g.fillRect(rn()*512-60,y+2+rn()*27,60+rn()*220,1+rn()*1.6)}
if(rn()<.5){const x=rn()*500,yy=y+8+rn()*14;g.fillStyle='rgba(60,42,28,.4)';g.beginPath();g.ellipse(x,yy,7,3.5,0,0,7);g.fill()}g.fillStyle='rgba(22,14,8,.9)';g.fillRect(0,y+29,512,3);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(0,y,512,1.5)}});
const tWV=tWD.clone();tWV.rotation=Math.PI/2;tWV.needsUpdate=true;
const tBR=mkT(512,g=>{g.fillStyle='#b9b2a6';g.fillRect(0,0,512,512);const ch=512/24;for(let j=0;j<24;j++)for(let i=-1;i<8;i++){const x=i*64+(j%2)*32,v=150+rn()*80|0;g.fillStyle=`rgb(${v},${v*.86|0},${v*.78|0})`;g.fillRect(x+1.5,j*ch+1.5,61,ch-3)}});
const tSL=mkT(512,g=>{g.fillStyle='#8f9296';g.fillRect(0,0,512,512);const ch=512/12;for(let j=0;j<12;j++)for(let i=-1;i<11;i++){const x=i*51.2+(j%2)*25.6,v=120+rn()*70|0;g.fillStyle=`rgb(${v},${v+2},${v+6})`;g.fillRect(x+1,j*ch,49.2,ch-1);g.fillStyle='rgba(20,22,28,.55)';g.fillRect(x+1,j*ch+ch-4,49.2,4);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x+1,j*ch,49.2,2)}});
const tSM=mkT(256,g=>{g.fillStyle='#d6d9dc';g.fillRect(0,0,256,256);for(let i=0;i<4;i++){const x=i*64;g.fillStyle='rgba(40,46,54,.55)';g.fillRect(x+60,0,3,256);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x+56,0,4,256)}for(let k=0;k<60;k++){g.fillStyle=`rgba(60,66,74,${.03+.05*rn()})`;g.fillRect(rn()*256,rn()*256,2+rn()*3,30+rn()*90)}});
const tRB=txt(256,256,(g,w,h)=>{g.fillStyle='#8d877f';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=26){let x=-(y/26%2)*22;while(x<w){const bw=30+rn()*34,c=128+rn()*62|0;g.fillStyle=`rgb(${c+8},${c+2},${c-8})`;g.fillRect(x+2,y+2,bw-3,23);x+=bw}}});tRB.wrapS=tRB.wrapT=T.RepeatWrapping;tRB.anisotropy=8;
{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.filter='brightness(1.35)';g.drawImage(im,0,0,512,512);tRB.dispose();tRB.image=c;tRB.needsUpdate=true};im.src='tex/stone_d.jpg'}
const PL=mkS('pla',3.2,{ns:1.2}),AS=mkS('ash',3,{r:.88}),WD=mkS('wod',1.57,{r:.8}),WV=mkS('wod',1.57,{r:.8,v:1}),BR=mkM(tBR,2,{bs:2}),SL=mkS('sla',3,{r:.62,e:.6,rf:1}),SM=mkM(tSM,2,{bs:1.5,r:.5,m:.3,e:.6,rf:1}),RB=mkS('rub',1.5,{r:.9}),FL=(()=>{const m=vm({roughness:.82,envMapIntensity:.95});WTH(m,0);return m})(),SNM=(()=>{const m=vm({roughness:.95,envMapIntensity:.8});WTH(m,0,2);return m})(),ICM=new T.MeshStandardMaterial({color:0xd4e6f2,roughness:.06,metalness:.1,transparent:true,opacity:.72,envMapIntensity:1.5,vertexColors:true});
// --- pəncərə atlası: 4 növ × 4 variant (pərdə açıq/bağlı, gecə işıqlı/işıqsız) ---
// pəncərə: həqiqi çərçivə, arxada dərinliyi olan otaq, pərdə, hər şüşənin öz əyriliyi (rəng kanalı: təsadüf, en/10, hündürlük/10; mənfi hündürlük - tağ)
const GL=new T.MeshPhysicalMaterial({ior:1.95,emissive:0xffc98a,emissiveIntensity:0,roughness:.05,metalness:0,envMapIntensity:1.15,vertexColors:true});BLM.push(GL);GL.defines={...GL.defines,USE_UV:''};
let GLC=null;
GL.onBeforeCompile=s=>{s.uniforms.nn={value:NN};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP,wN;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;wN=normalize(mat3(modelMatrix)*normal);');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D nn;varying vec3 wP,wN;float gFr=0.,gCv=0.,gLit=0.;vec3 gLm=vec3(0.),gIn=vec3(0.),gT=vec3(0.);vec2 gTl=vec2(0.);
float gh(float a,float b){return fract(sin(a*127.1+b*311.7)*43758.5453);}
float gLn(float x,float c,float w,float f){return 1.-smoothstep(w-f,w+f,abs(x-c));}`)
.replace('#include <map_fragment>','').replace('#include <color_fragment>',`{vec2 c4=vUv*4.;float row=3.-floor(c4.y),id=vColor.r;vec2 sz=vec2(vColor.g,abs(vColor.b))*10.,p=clamp((fract(c4)-.0117)/.9766,0.,1.)*sz;
gT=normalize(cross(wN,vec3(0.,1.,0.)));vec3 V=normalize(wP-cameraPosition),d=vec3(dot(V,gT),V.y,max(-dot(V,wN),.02));vec2 fw=fwidth(p)*.75+.002;float f=max(fw.x,fw.y);
// çərçivə
float e=min(min(p.x,sz.x-p.x),min(p.y,sz.y-p.y));if(vColor.b<0.){float r=sz.x*.5,cy=sz.y-r;e=p.y>cy?min(p.y,r-length(p-vec2(r,cy))):min(min(p.x,sz.x-p.x),p.y);}
float fr=1.-smoothstep(.055-f,.055+f,e),pn=0.;vec3 fc=row<.5?vec3(.16,.105,.07):row<1.5?vec3(.115,.07,.043):vec3(.085,.088,.095);
if(row<.5){float tr=sz.y*.76;fr=max(fr,gLn(p.x,sz.x*.5,.035,f));if(sz.y>1.6)fr=max(fr,gLn(p.y,tr,.032,f));pn=step(sz.x*.5,p.x)+2.*step(tr,p.y);}
else if(row<1.5){fr=max(fr,gLn(p.x,sz.x*.5,.04,f));fr=max(fr,.9*max(gLn(p.y,sz.y*.34,.014,f),gLn(p.y,sz.y*.68,.014,f)));pn=step(sz.x*.5,p.x)+2.*floor(p.y/sz.y*2.95);}
else if(row<2.5){float m=sz.x*(id>.5?.36:.64);fr=max(fr,gLn(p.x,m,.035,f));pn=step(m,p.x);if(sz.x>3.8){fr=max(fr,gLn(p.x,sz.x*.5+(m<sz.x*.5?.9:-.9),.035,f));pn+=2.*step(sz.x*.5,p.x);}}
else{float n=max(1.,floor(sz.x/1.25+.5)),st=sz.x/n,k=floor(p.x/st+.5),tr=sz.y>2.7?2.25:9.;fr=max(fr,gLn(p.x,k*st,.03,f)*step(.5,k)*step(k,n-.5));fr=max(fr,gLn(p.y,tr,.035,f));pn=floor(p.x/st)+7.*step(tr,p.y);
if(fract(id*7.3)<.3&&sz.y>2.2){float a=abs(p.x-sz.x*.5);fr=max(fr,gLn(a,.95,.045,f)*step(p.y,2.25));fr=max(fr,gLn(p.y,.07,.07,f)*step(a,.95));fr=max(fr,gLn(a,.13,.014,f)*step(abs(p.y-1.1),.3));}}
gFr=fr;gTl=(vec2(gh(id*91.,pn+1.),gh(id*57.,pn+4.))-.5)*.034+(texture2D(nn,vec2(p.x+id*9.,p.y)*.11).rg-.5)*.03;
// otaq: şüanın divarlarla kəsişməsi
float ex=row>2.5?3.:.9,D=row>2.5?7.:4.3;vec3 o=vec3(p,0.),mx=vec3(sz.x+ex,sz.y+.35,D),mn=vec3(-ex*(.4+id),row<1.5?-.25:-.05,0.);
vec3 dd=vec3(abs(d.x)<1e-4?1e-4:d.x,abs(d.y)<1e-4?1e-4:d.y,d.z),t3=vec3(((dd.x>0.?mx.x:mn.x)-o.x)/dd.x,((dd.y>0.?mx.y:mn.y)-o.y)/dd.y,D/dd.z);float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+dd*t;
float i2=gh(id*33.,3.),i3=gh(id*71.,5.),i4=gh(id*13.,8.);vec3 wl=mix(mix(vec3(.74,.66,.54),vec3(.68,.68,.66),step(.5,i2)),vec3(.52,.36,.24),step(.8,i3)),al;
if(t==t3.y)al=dd.y>0.?vec3(.82):mix(vec3(.30,.19,.12),vec3(.34,.30,.29),step(.6,i4));
else{al=wl;vec2 q=t==t3.z?h.xy-vec2(mix(mn.x,mx.x,.5),0.):h.zy;float a1=(i2-.5)*2.2;
float bed=step(abs(q.x-a1),.95)*step(q.y,1.15),pic=step(abs(q.x-a1),.42)*step(abs(q.y-1.75),.28),dr=step(abs(q.x-a1-1.9),.45)*step(q.y,2.1);
al=mix(al,vec3(.17,.10,.065),max(dr,bed*step(.55,q.y)));al=mix(al,vec3(.86,.85,.82),bed*step(q.y,.55));al=mix(al,vec3(.2,.28,.33)*(1.+i4),pic);
if(row>2.5&&t==t3.z){float sh=step(1.,q.y)*step(q.y,2.3)*step(fract(q.y*2.5),.75);al=mix(al,vec3(.35,.22,.13)+.35*vec3(gh(floor(q.x*7.),floor(q.y*2.5)),gh(floor(q.x*7.),9.),.2),sh*.8);}}
float fall=exp(-h.z*(row>2.5?.26:.42));gIn=al;vec3 col=al*(.05+.30*fall);
// asma lampalar və masalar (vitrin)
if(row>2.5){for(int k=0;k<2;k++){float z=1.3+float(k)*2.2;vec3 q=o+dd*(z/dd.z);if(z/dd.z<t){float cx=(floor(q.x/1.7)+.5)*1.7;vec2 g=q.xy-vec2(cx,min(sz.y-.75,2.35));float r=length(g*vec2(1.,1.25)),aa=.02+f*1.5;gLm+=vec3(1.,.72,.42)*(1.-smoothstep(.13-aa,.13+aa,r))*2.6+vec3(1.,.62,.3)*.10*exp(-r*3.2);col=mix(col,vec3(.03),gLn(g.x,0.,.008,f)*step(0.,g.y)*.8);
float tb=step(abs(q.x-cx),.55)*(step(abs(q.y-.76),.03)+step(q.y,.76)*step(abs(q.x-cx),.05)),ch=step(abs(abs(q.x-cx)-.72),.05)*step(q.y,.95)+step(abs(abs(q.x-cx)-.55),.2)*step(abs(q.y-.46),.03);col=mix(col,vec3(.10,.062,.038)*(k==0?1.3:.8),clamp(tb+ch,0.,1.));}}}
// pərdə
{vec2 q=(o+dd*(.14/dd.z)).xy;float op=row>2.5?0.:row>1.5?step(.45,i3)*(.10+.22*i4):(.13+.24*i4),fo=row>2.5?0.:step(.68,i2),x=min(q.x,sz.x-q.x),wv=.018*sin(q.y*2.+id*40.);
float cv=max(1.-smoothstep(op*sz.x-.02,op*sz.x+.02,x+wv),0.),k=clamp(1.-f*9.,0.,1.),fd=.5+.5*sin(q.x*36.+2.*sin(q.x*7.+id*20.)+wv*30.)*k;vec3 cc=mix(mix(vec3(.80,.74,.63),vec3(.55,.48,.42),step(.5,i4)),vec3(.36,.16,.12),step(.88,i3));if(row>1.5)cc=vec3(.62,.62,.60);
if(op<=0.)cv=0.;float sheer=fo*(1.-cv);col=mix(col,vec3(.86,.86,.84)*(.42+.18*fd),sheer*.62);col=mix(col,cc*(.40+.42*fd),cv);gCv=max(cv,sheer*.6);
if(row>1.5&&row<2.5&&i2<.4){float yb=sz.y*(.35+.6*i4),b=smoothstep(yb-f,yb+f,q.y);col=mix(col,vec3(.70,.69,.66)*(.62+.06*step(.5,fract(q.y*9.))*k),b);gCv=max(gCv,b);}}
gLit=(row>2.5?1.:step(.52,gh(id*17.,2.)))*(1.-.0*id);
// kənarda oturacaq kölgəsi, şüşənin alt kənarında şaxta və toz
col*=.55+.45*smoothstep(0.,.22,e);vec4 nz=texture2D(nn,(p+id*7.)*.23);float fz=smoothstep(.62,.9,nz.b*.55+.55*(1.-smoothstep(0.,.55,min(p.x,sz.x-p.x)+p.y*.9)));col=mix(col,vec3(.66,.72,.78),fz*.5);gCv=max(gCv,fz*.6);
float bv=smoothstep(0.,.05,e)*.5+.5;diffuseColor.rgb=mix(col,fc*bv*1.6,fr);}`)
.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.55,gFr);')
.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(1.-gFr)*(viewMatrix*vec4(gT*gTl.x+vec3(0.,gTl.y,0.),0.)).xyz);')
.replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=.42*(1.-gFr)*gLit*mix(gIn*1.15+.06,vec3(.62,.50,.36),gCv*.75);totalEmissiveRadiance+=gLm*(1.-gFr)*(1.-gCv);')
.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=mix(1.,.3,gFr);')
.replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\nradiance=mix(vec3(dot(radiance,vec3(.3,.55,.15))),radiance,.55);iblIrradiance=mix(vec3(dot(iblIrradiance,vec3(.3,.55,.15))),iblIrradiance,.6);')};
GL.customProgramCacheKey=()=>'glw28';
const WUV=(r,c)=>[(c*256+3)/1024,1-((r+1)*256-3)/1024,((c+1)*256-3)/1024,1-(r*256+3)/1024];
// --- məhəccərlər: dəmir (Pik Palace), taxta (şale), şüşə (Spa, Zirve) ---
const mkR=draw=>{const t=txt(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);draw(g)});t.wrapS=T.RepeatWrapping;t.anisotropy=8;const m=new T.MeshStandardMaterial({map:t,alphaTest:.4,side:T.DoubleSide,roughness:.6,metalness:.35,vertexColors:true,envMapIntensity:.4});m.userData.ts=1;return m};
const RI=mkR(g=>{g.fillStyle='#15171a';g.fillRect(0,4,256,12);g.fillRect(0,40,256,6);g.fillRect(0,232,256,10);for(let x=12;x<256;x+=32){g.fillRect(x,4,5,236);g.strokeStyle='#15171a';g.lineWidth=3;g.beginPath();g.arc(x+19.5,28,9,0,7);g.stroke();g.beginPath();g.moveTo(x+19.5,46);g.quadraticCurveTo(x+34,130,x+19.5,232);g.moveTo(x+19.5,46);g.quadraticCurveTo(x+5,130,x+19.5,232);g.stroke()}}),
RW=mkR(g=>{g.fillStyle='#4a301d';g.fillRect(0,0,256,26);g.fillRect(0,226,256,18);for(let x=6;x<256;x+=32){g.fillStyle=rn()<.5?'#553823':'#472d1b';g.fillRect(x,20,22,210);g.clearRect(x+7,96,8,34);g.beginPath();g.arc(x+11,96,4,0,7);g.arc(x+11,130,4,0,7);g.save();g.globalCompositeOperation='destination-out';g.fill();g.restore()}});RW.metalness=0;RW.roughness=.85;
const GB=new T.MeshStandardMaterial({color:0xa9c7d6,transparent:true,opacity:.3,roughness:.05,metalness:.4,side:T.DoubleSide,depthWrite:false,vertexColors:true,envMapIntensity:1.2});
// --- həndəsə yığımı ---
const BK=new Map(),bk=m=>BK.get(m)||BK.set(m,{P:[],N:[],U:[],C:[]}).get(m);
const g3=(m,A,B,C,h,col,uv)=>{const k=bk(m),ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const ts=m.userData.ts||1;
if(!uv){if(Math.abs(ny)>.7)uv=[A[0]/ts,A[2]/ts,B[0]/ts,B[2]/ts,C[0]/ts,C[2]/ts];else{const hl=Math.hypot(nx,nz)||1,tx=-nz/hl,tz=nx/hl,U=p=>(p[0]*tx+p[2]*tz)/ts;uv=[U(A),A[1]/ts,U(B),B[1]/ts,U(C),C[1]/ts]}}
const fl=nx*h[0]+ny*h[1]+nz*h[2]<0;if(fl){nx=-nx;ny=-ny;nz=-nz}for(const i of fl?[0,2,1]:[0,1,2]){const p=i?i==1?B:C:A;k.P.push(p[0],p[1],p[2]);k.N.push(nx,ny,nz);k.U.push(uv[i*2],uv[i*2+1]);k.C.push(col[0],col[1],col[2])}};
// dördbucaq: A,B aşağı (col), C,D yuxarı (col2); istiqaməti h göstərir
const gq=(m,A,B,C,D,h,col,uv,col2)=>{const k=bk(m),ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const ts=m.userData.ts||1;
if(!uv){if(Math.abs(ny)>.7)uv=[A[0]/ts,A[2]/ts,B[0]/ts,B[2]/ts,C[0]/ts,C[2]/ts,D[0]/ts,D[2]/ts];else{const hl=Math.hypot(nx,nz)||1,tx=-nz/hl,tz=nx/hl,U=p=>(p[0]*tx+p[2]*tz)/ts;uv=[U(A),A[1]/ts,U(B),B[1]/ts,U(C),C[1]/ts,U(D),D[1]/ts]}}
const fl=nx*h[0]+ny*h[1]+nz*h[2]<0;if(fl){nx=-nx;ny=-ny;nz=-nz}const c2=col2||col,PT=[A,B,C,D];for(const i of fl?[0,2,1,0,3,2]:[0,1,2,0,2,3]){const p=PT[i],c=i>1?c2:col;k.P.push(p[0],p[1],p[2]);k.N.push(nx,ny,nz);k.U.push(uv[i*2],uv[i*2+1]);k.C.push(c[0],c[1],c[2])}};
// divar çərçivəsi: s - divar boyu, y - hündürlük, d - çölə doğru
const Fr=(q,r)=>{const L=Math.hypot(r[0]-q[0],r[1]-q[1])||1,ex=(r[0]-q[0])/L,ez=(r[1]-q[1])/L;return{q,L,ex,ez,nx:ez,nz:-ex}},fp=(f,s,y,d)=>[f.q[0]+f.ex*s+f.nx*d,y,f.q[1]+f.ez*s+f.nz*d];
const W_=(m,f,s0,s1,y0,y1,d,col,col2,uv)=>{if(s1-s0<.004||y1-y0<.004)return;if(m===GL)col=GLC||[hs2((f.q[0]*13+s0*29)|0,(f.q[1]*17+y0*31)|0),(s1-s0)/10,(y1-y0)/10];gq(m,fp(f,s0,y0,d),fp(f,s1,y0,d),fp(f,s1,y1,d),fp(f,s0,y1,d),[f.nx,0,f.nz],col,uv&&[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]],col2)};
const nv_=(x,k)=>{const i=Math.floor(x),t=x-i,u=t*t*(3-2*t);return hs2(i+k*57,k)*(1-u)+hs2(i+1+k*57,k)*u};
// yumşaq kənarlı qar yastığı: s boyu dalğalanır, uclarda nazilir
const cap=(f,s0,s1,y,d0,d1,hm)=>{const L=s1-s0,D_=d1-d0;if(L<.35||D_<.07)return;const h0=Math.min(hm??.2,D_*.62,L*.3),n=Math.max(2,Math.min(60,Math.ceil(L/.85))),k=bk(SNM),sd=((f.q[0]*3+f.q[1]*5+y*7)|0),R=[];
for(let i=0;i<=n;i++){const s=s0+L*i/n,e=i==0||i==n?.32:1,h=h0*(.55+.75*nv_(s*.9+3,sd))*e,o=(.015+.05*nv_(s*1.7,sd+1))*Math.min(1,D_*3)*e,q=[[d1+o*.4,y-.004,.95,.1],[d1+o,y+h*.42,.85,.45],[d1-h*.45,y+h*.93,.35,.93],[d0,y+h*1.06,0,1]];R.push(q.map(([d,yy,a,b])=>[fp(f,s,yy,d),[f.nx*a,b,f.nz*a]]))}
const v=(p,q)=>{k.P.push(...p[0]);k.N.push(...p[1]);k.U.push(0,0);k.C.push(q,q*1.008,q*1.02)};for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=R[i][j],b=R[i+1][j],c=R[i+1][j+1],d=R[i][j+1],t=[[a,b,c],[a,c,d]];for(const[x,y_,z]of t){const ux=y_[0][0]-x[0][0],uy=y_[0][1]-x[0][1],uz=y_[0][2]-x[0][2],vx=z[0][0]-x[0][0],vy=z[0][1]-x[0][1],vz=z[0][2]-x[0][2],w=(uy*vz-uz*vy)*x[1][0]+(uz*vx-ux*vz)*x[1][1]+(ux*vy-uy*vx)*x[1][2];for(const p of w>0?[x,y_,z]:[x,z,y_])v(p,.93)}}};
// buz sırsıraları: karnizin altında dəstə-dəstə
const ice=(f,s0,s1,y,d,dn=1)=>{const k=bk(ICM),sd=((f.q[0]*5+f.q[1]*3+y*11)|0);for(let s=s0+.1,i=0;s<s1-.1;i++){const c=nv_(s*.33,sd);s+=.09+.22*hs2(i,sd);if(c<.60-.1*dn)continue;const l=(.10+.75*hs2(i,sd+9)**2.2)*(.5+1.5*(c-.45)),r=.012+l*.028,A=fp(f,s,y,d),n=5,B=[A[0],A[1]-l,A[2]];for(let j=0;j<n;j++){const a=j/n*6.2832,b=(j+1)/n*6.2832,P=t=>[A[0]+Math.cos(t)*r,A[1],A[2]+Math.sin(t)*r],p=P(a),q=P(b);k.P.push(...p,...q,...B);k.N.push(Math.cos(a),.1,Math.sin(a),Math.cos(b),.1,Math.sin(b),Math.cos((a+b)/2),-.3,Math.sin((a+b)/2));k.U.push(0,0,0,0,0,0);k.C.push(1,1,1,1,1,1,.8,.92,1)}}};
const bx=(m,f,s0,s1,y0,y1,d0,d1,col,tc,fc='flrtb')=>{if(tc===SNW&&fc.includes('t'))cap(f,s0,s1,y1,d0,d1);if(fc.includes('f'))W_(m,f,s0,s1,y0,y1,d1,col);
if(fc.includes('l'))gq(m,fp(f,s0,y0,d0),fp(f,s0,y0,d1),fp(f,s0,y1,d1),fp(f,s0,y1,d0),[-f.ex,0,-f.ez],col);if(fc.includes('r'))gq(m,fp(f,s1,y0,d0),fp(f,s1,y0,d1),fp(f,s1,y1,d1),fp(f,s1,y1,d0),[f.ex,0,f.ez],col);
if(fc.includes('t'))gq(m,fp(f,s0,y1,d0),fp(f,s1,y1,d0),fp(f,s1,y1,d1),fp(f,s0,y1,d1),[0,1,0],tc||col);if(fc.includes('b'))gq(m,fp(f,s0,y0,d0),fp(f,s1,y0,d0),fp(f,s1,y0,d1),fp(f,s0,y0,d1),[0,-1,0],dk(col,.7));
if(fc.includes('k'))gq(m,fp(f,s0,y0,d0),fp(f,s1,y0,d0),fp(f,s1,y1,d0),fp(f,s0,y1,d0),[-f.nx,0,-f.nz],col)};
const rail=(m,f,s0,s1,y,h,d,ends=1,col=WH)=>{const u=(s1-s0);W_(m,f,s0,s1,y,y+h,d,col,null,[0,0,Math.max(1,Math.round(u)),1]);if(ends)for(const s of[s0,s1])gq(m,fp(f,s,y,0),fp(f,s,y,d),fp(f,s,y+h,d),fp(f,s,y+h,0),[f.ex,0,f.ez],col,[0,0,Math.max(.5,Math.round(d*2)/2),0,Math.max(.5,Math.round(d*2)/2),1,0,1])};
const polyF=(m,p,y,col,up=1)=>{for(const t of T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(q[0],q[1])),[]))g3(m,[p[t[0]][0],y,p[t[0]][1]],[p[t[1]][0],y,p[t[1]][1]],[p[t[2]][0],y,p[t[2]][1]],[0,up,0],col)};
// maili halqa (dam yamacı): a aşağı kontur, c yuxarı kontur
const ringF=(m,a,ya,c,yb,col,col2)=>{const n=a.length;for(let i=0;i<n;i++){const j=(i+1)%n,L=Math.hypot(a[j][0]-a[i][0],a[j][1]-a[i][1]),sl=Math.hypot(yb-ya,Math.hypot(c[i][0]-a[i][0],c[i][1]-a[i][1])),ts=m.userData.ts||1,f=Fr(a[i],a[j]);
gq(m,[a[i][0],ya,a[i][1]],[a[j][0],ya,a[j][1]],[c[j][0],yb,c[j][1]],[c[i][0],yb,c[i][1]],[f.nx,.6,f.nz],col,[0,0,L/ts,0,L/ts,sl/ts,0,sl/ts],col2)}};
// --- pəncərə: divarda dəlik, içəri oturmuş şüşə, yan üzlər, altlıq, çərçivə, eyvan ---
const BX=[],SG=[];
function win(f,s0,s1,ya,yb,o,wm,wc,hh,bal){const w=o.full?s1-s0:Math.min(o.w,s1-s0-.3),a=(s0+s1)/2-w/2,b=a+w,c=ya+(o.y||0),d=Math.min(c+o.h,yb-(o.full?0:.12)),rd=o.rd??.28,jc=o.jc||dk(wc,.78),uv=WUV(o.row,(hh*4)|0),gc_=GLC=[hh,w/10,(d-c)/10*(o.arch?-1:1)],E=[f.ex,0,f.ez],E_=[-f.ex,0,-f.ez];
if(a>s0+.004){W_(wm,f,s0,a,ya,yb,0,wc);W_(wm,f,b,s1,ya,yb,0,wc)}W_(wm,f,a,b,ya,c,0,wc);
if(o.arch){const r=w/2,cy=d-r,cx=(a+b)/2,n=8,dU=uv[2]-uv[0],dV=uv[3]-uv[1],UV=(x,y)=>[uv[0]+dU*(x-a)/w,uv[1]+dV*(y-c)/(d-c)];
gq(wm,fp(f,a,c,0),fp(f,a,c,-rd),fp(f,a,cy,-rd),fp(f,a,cy,0),E,jc);gq(wm,fp(f,b,c,0),fp(f,b,c,-rd),fp(f,b,cy,-rd),fp(f,b,cy,0),E_,jc);W_(GL,f,a,b,c,cy,-rd,WH,null,[uv[0],uv[1],uv[2],uv[1]+dV*(cy-c)/(d-c)]);
for(let k=0;k<n;k++){const t0=Math.PI*k/n,t1=Math.PI*(k+1)/n,x0=cx-r*Math.cos(t0),y0=cy+r*Math.sin(t0),x1=cx-r*Math.cos(t1),y1=cy+r*Math.sin(t1),xm=(x0+x1)/2,ym=(y0+y1)/2;
gq(wm,fp(f,x0,y0,0),fp(f,x1,y1,0),fp(f,x1,yb,0),fp(f,x0,yb,0),[f.nx,0,f.nz],wc);
gq(wm,fp(f,x0,y0,0),fp(f,x1,y1,0),fp(f,x1,y1,-rd),fp(f,x0,y0,-rd),[f.ex*(cx-xm),cy-ym,f.ez*(cx-xm)],dk(jc,.85));
g3(GL,fp(f,cx,cy,-rd),fp(f,x0,y0,-rd),fp(f,x1,y1,-rd),[f.nx,0,f.nz],gc_,[...UV(cx,cy),...UV(x0,y0),...UV(x1,y1)]);
if(o.sur&&k%1==0)gq(FL,fp(f,cx-(r+.22)*Math.cos(t0),cy+(r+.22)*Math.sin(t0),.05),fp(f,cx-(r+.22)*Math.cos(t1),cy+(r+.22)*Math.sin(t1),.05),fp(f,x1,y1,.05),fp(f,x0,y0,.05),[f.nx,0,f.nz],o.sur)}
if(o.sur){W_(FL,f,a-.22,a,c,cy,.05,o.sur);W_(FL,f,b,b+.22,c,cy,.05,o.sur);bx(FL,f,cx-.22,cx+.22,d-.05,d+.5,0,.12,o.sur)}}
else{W_(wm,f,a,b,d,yb,0,wc);if(rd>.01){gq(wm,fp(f,a,c,0),fp(f,a,c,-rd),fp(f,a,d,-rd),fp(f,a,d,0),E,jc);gq(wm,fp(f,b,c,0),fp(f,b,c,-rd),fp(f,b,d,-rd),fp(f,b,d,0),E_,jc);gq(wm,fp(f,a,d,0),fp(f,b,d,0),fp(f,b,d,-rd),fp(f,a,d,-rd),[0,-1,0],dk(jc,.7))}
GLO?(GLO>1&&IWQ.push([f,a,b,c,d,rd])):W_(GL,f,a,b,c,d,-rd,WH,null,uv);GLC=null;if(o.fas){const n=7,y0=d+.25,y1=Math.min(yb-.3,d+1.25);bx(FL,f,a-.1,b+.1,y0,y1,0,.06,dk(o.fas,.6),null,'flr');for(let k=0;k<n;k++)bx(WD,f,a-.06,b+.06,y0+(y1-y0)*(k+.15)/n,y0+(y1-y0)*(k+.85)/n,0,.11,o.fas,null,'ftb')}
if(o.sur){const t=o.st||.17,e=.05;bx(FL,f,a-t,a,c,d,0,e,o.sur,null,'flr');bx(FL,f,b,b+t,c,d,0,e,o.sur,null,'flr');bx(FL,f,a-t-.05,b+t+.05,d,d+t*1.3,0,e+.06,o.sur,SNW);if(o.key)bx(FL,f,(a+b)/2-.16,(a+b)/2+.16,d-.02,d+t*1.3+.1,0,e+.1,dk(o.sur,.93))}
if(o.shut){const sw=w*(o.sw||.48),sc=o.shut;for(const[x0,x1]of[[a-sw-.03,a-.03],[b+.03,b+sw+.03]]){bx(FL,f,x0,x1,c,d,0,.05,sc,null,'flr');for(let k=1;k<4;k++)W_(FL,f,x0+.06,x1-.06,c+(d-c)*k/4-.03,c+(d-c)*k/4+.03,.055,dk(sc,.7))}}}
GLC=null;if(rd>.01&&c>ya+.01&&!o.arch)gq(FL,fp(f,a,c,0),fp(f,b,c,0),fp(f,b,c,-rd),fp(f,a,c,-rd),[0,1,0],SNW);
if(o.sill&&c>ya+.05)bx(FL,f,a-.14,b+.14,c-.11,c,0,.15,o.sill,SNW);
if(!bal)return;const bd=o.bd||.6,x0=a-(o.bx??.3),x1=b+(o.bx??.3),bc=o.bc||dk(wc,.9);
if(bal=='iron'){bx(FL,f,x0,x1,c-.17,c,0,bd,bc,SNW);for(const x of[x0+.12,x1-.36])bx(FL,f,x,x+.24,c-.55,c-.17,0,bd*.72,dk(bc,.92),null,'flrb');rail(RI,f,x0+.03,x1-.03,c,1.02,bd-.05)}
else if(bal=='wood'){bx(WD,f,x0,x1,c-.15,c,0,bd,o.bc,SNW);for(const x of[x0+.1,x1-.24])bx(FL,f,x,x+.14,c-.75,c-.15,0,bd*.8,dk(o.bc,.8),null,'flrb');rail(RW,f,x0+.03,x1-.03,c,1,bd-.05)}
else if(bal=='glass'){bx(FL,f,x0,x1,c-.2,c,0,bd,bc,SNW);rail(GB,f,x0+.03,x1-.03,c,1.05,bd-.05);bx(FL,f,x0,x1,c+1.05,c+1.1,bd-.09,bd-.01,rgb(0xb9bfc6))}}
// --- bir divar: zirzəmi (yamacda açıq qalan alt mərtəbələr), birinci mərtəbə, mərtəbələr ---
const WDN=mkS('wod',1.57,{r:.75,rf:3});const FUR=[[],[]];
// çətir örtüyü: 8 qabırğa, aralarında sallanan parça, kənarda haşiyə (sn - üstündəki qar)
const prs=(R,sn=0)=>{const P=[],I=[],A=48,B=9;for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const a=i/A*6.2832,t=Math.min(1,j/(B-1)),s=Math.abs(Math.sin(a*4)),r=R*(t*(1-.07*s*t))*(j==B?.995:1),h=.62*(1-t**1.25)-.10*s*Math.sin(t*Math.PI)*(1-sn)-(j==B?(sn?.09:.17):0)+(sn?.05*Math.sin(Math.min(1,t*1.02)*Math.PI*.5+1.57)+.02*Math.sin(a*3+R):0);P.push(Math.cos(a)*r,h,Math.sin(a)*r);if(j<B&&i<A){const q=j*(A+1)+i;I.push(q,q+1,q+A+1,q+1,q+A+2,q+A+1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(P.length/3*2|0?new Float32Array(P.length/3*2):[],2));g.setIndex(I);g.computeVertexNormals();return g};
const wbox=(m,M4,sx,sy,sz,col,ax=0)=>{const k=bk(m),v=new T.Vector3(),n=new T.Vector3(),N3=new T.Matrix3().setFromMatrix4(M4),o=hs2((M4.elements[12]*97+M4.elements[14]*31+sx*53)|0,(M4.elements[13]*71+M4.elements[14]*113+sz*37)|0),ts=m.userData.ts||1,S=[sx/2,sy/2,sz/2],L=ax==0?0:ax==1?1:2;
for(let a=0;a<3;a++)for(const g of[-1,1]){const b=(a+1)%3,c=(a+2)%3,q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>{const p=[0,0,0];p[a]=g*S[a];p[b]=s*S[b];p[c]=t*S[c];const w=b==L?c:c==L?b:c,l=a==L?b:L;v.set(...p).applyMatrix4(M4);return[[v.x,v.y,v.z],[p[l]/ts+o*3,((p[w]/S[w]*.5+.5)*Math.min(.115,S[w]*2/ts)+Math.floor(o*8)/8+.008)]]});n.set(0,0,0).setComponent(a,g).applyMatrix3(N3).normalize();for(const i of g>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]){k.P.push(...q[i][0]);k.N.push(n.x,n.y,n.z);k.U.push(...q[i][1]);k.C.push(...col)}}};
const picnic=(x,y,z,ro,c0=[.50,.33,.21])=>{const B=mx(x,y,z,0,-ro,0),A=(u,h,v,sx,sy,sz,ax,rx=0)=>{const j=.86+.24*hs2((u*50+v*90)|0,(x*7+z*13+h*30)|0);wbox(WDN,B.clone().multiply(mx(u,h,v,rx,0,0)),sx,sy,sz,c0.map(q=>q*j),ax)};
for(let i=0;i<5;i++)A(0,.745,(i-2)*.148,1.82+.02*((i*7)%3),.042,.138,0);for(const e of[-1,1]){for(const i of[-.5,.5])A(0,.452,e*.62+i*.148,1.82,.042,.138,0);A(e*.62,.70,0,.09,.05,.70,2);A(e*.62,.405,0,.09,.05,1.50,2);for(const s of[-1,1])A(e*.665,.36,s*.42,.045,.80,.095,1,s*-.42)}};
const drift=(f,sd)=>{const L=f.L,n=Math.max(2,Math.ceil(L/.8)),k=bk(SNM),R=[];for(let i=0;i<=n;i++){const s=-.25+(L+.5)*i/n,a=nv_(s*.35,sd),b=nv_(s*1.3,sd+5),h=.10+.42*a*a+.1*b,w=.55+1.1*a+.3*b,q=[];for(const[t,u]of[[0,1],[.18,.80],[.42,.42],[.7,.13],[1.05,-.12]]){const p=fp(f,s,0,t*w-.02);q.push([p[0],base(p[0],p[2])+(u>0?h*u:-.08),p[2]])}R.push(q)}
const N_=(i,j)=>{const a=R[Math.max(0,i-1)][j],b=R[Math.min(n,i+1)][j],c=R[i][Math.max(0,j-1)],d=R[i][Math.min(4,j+1)],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=(Math.hypot(x,y,z)||1)*(y<0?-1:1);return[x/l,y/l,z/l]};
for(let i=0;i<n;i++)for(let j=0;j<4;j++){const V=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]];for(const t of[[0,2,1],[0,3,2]]){const P=t.map(q=>R[V[q][0]][V[q][1]]),A=P[0],B=P[1],C=P[2],up=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]);for(const q of up>0?t:[t[0],t[2],t[1]]){const v=V[q];k.P.push(...R[v[0]][v[1]]);k.N.push(...N_(v[0],v[1]));k.U.push(0,0);k.C.push(.93,.937,.95)}}}};
function facade(f,S,yb0,yE,o={}){if(!o.up&&S!==S_zirve&&S!==S_rest&&S!==S_kiosk&&S!==S_durna&&S!==S_tur&&f.L>2.6)drift(f,((f.q[0]*7+f.q[1]*11)|0)&1023);const L=f.L,g=S.g,cm=Math.min(S.cm??.6,L*.2),u=Math.max(1,Math.round((L-2*cm)/S.bay)),bw=(L-2*cm)/u,plain=L<2.6||o.blank,hk=(o.i|0)*31+((f.q[0]*7+f.q[1]*3)|0);let y=yE;
if(!o.up){const B=S.base,bh=B.h||3.4;for(let i=0;i<u;i++){const s0=cm+i*bw,s1=s0+bw,pc=fp(f,(s0+s1)/2,0,.8),gy=base(pc[0],pc[2]);let yt=yE;
if(!plain&&B.win)for(let j=0;j<4;j++){const ya=yt-bh;if(ya<gy-.35||ya<yb0)break;win(f,s0,s1,ya,yt,B.win,B.m,B.c,hs2(hk+91+j,i));yt=ya}W_(B.m,f,s0,s1,yb0,yt,0,B.c)}
W_(B.m,f,0,cm,yb0,yE,0,B.c);W_(B.m,f,L-cm,L,yb0,yE,0,B.c);if(S.wt)bx(FL,f,-.12,L+.12,yE-.24,yE,0,.14,S.wt,SNW)}
if(g&&g.h){const f2=g.rec?{...f,q:[f.q[0]-f.nx*g.rec,f.q[1]-f.nz*g.rec]}:f;for(let i=0;i<u;i++){const s0=cm+i*bw,s1=s0+bw;if(plain||!g.win)W_(g.m,f2,s0,s1,y,y+g.h,0,g.c);else{GLO=S==S_zirve&&!o.up?(o.i==14||o.i==15?1:o.i>9&&o.i<19?2:0):0;win(f2,s0,s1,y,y+g.h,g.win,g.m,g.c,hs2(hk+5,i));GLO=0}
if(g.rec)bx(FL,f,s0-.16,s0+.16,y,y+g.h,-.42,-.1,g.col||SNW,null,'flrk')}
W_(g.m,f2,0,cm,y,y+g.h,0,g.c);W_(g.m,f2,L-cm,L,y,y+g.h,0,g.c);if(g.rec)gq(FL,fp(f,0,y+g.h,0),fp(f,L,y+g.h,0),fp(f,L,y+g.h,-g.rec),fp(f,0,y+g.h,-g.rec),[0,-1,0],g.sof||rgb(0x3b3f45));
y+=g.h;if(S.sc){bx(FL,f,-.1,L+.1,y-.32,y,0,.2,S.sc,SNW);ice(f,0,L,y-.32,.16,.4)}}
let fi=0;const y1=y;for(const G of S.fl){for(let k=0;k<G.n;k++,fi++){for(let i=0;i<u;i++){const s0=cm+i*bw,s1=s0+bw;if(plain||!G.win)W_(G.m,f,s0,s1,y,y+G.h,0,G.c);else win(f,s0,s1,y,y+G.h,G.win,G.m,G.c,hs2(hk+fi*13,i),G.win.bal&&(!G.be||(i+(G.bs?fi:0))%G.be==(G.bo|0))?G.win.bal:null)}
W_(G.m,f,0,cm,y,y+G.h,0,G.c);W_(G.m,f,L-cm,L,y,y+G.h,0,G.c);
if(G.cont&&!plain){const c=G.cont;bx(WD,f,.15,L-.15,y-.16,y,0,c.d,c.c,SNW);rail(c.glass?GB:RW,f,.2,L-.2,y,1,c.d-.06);if(c.glass)bx(FL,f,.2,L-.2,y+1,y+1.05,c.d-.1,c.d-.02,rgb(0xb9bfc6));
if(!c.glass)for(let i=0;i<=u;i++){const s=clamp(cm+i*bw,.3,L-.3);bx(FL,f,s-.08,s+.08,y,y+G.h-.16,c.d-.2,c.d-.04,dk(c.c,.85),null,'flrk');bx(FL,f,s-.07,s+.07,y-.7,y-.16,0,c.d*.8,dk(c.c,.8),null,'flrb')}}
y+=G.h}if(G.sc)bx(FL,f,-.08,L+.08,y-.22,y,0,.16,G.sc,SNW)}
if(S.fin&&!plain)for(let i=0;i<=u;i++){const s=cm+i*bw,F=S.fin;bx(F.m||WD,f,s-F.w/2,s+F.w/2,y1-(F.dn||0),y+(F.up||.3),0,F.d,F.c,SNW)}
if(S.pil&&L>5){const P=S.pil;for(const s of[0,L-P.w])bx(P.m,f,s,s+P.w,yE,y,0,P.d,P.c,null,'flr')}
return y}
const topY=(S,yE)=>yE+(S.g?S.g.h:0)+S.fl.reduce((a,G)=>a+G.n*G.h,0);
// --- damlar ---
const SLATE=rgb(0x66717c),CREAM=rgb(0xf2e6cd),BEIGE=rgb(0xd3b98f),BEIGE2=rgb(0xbfa57c),DWOOD=rgb(0x4a3020),MWOOD=rgb(0x7a5034);
function dormer(f,s,y,o={}){const w=o.w||1.5,h=o.h||2.1,d0=-(o.back||1.9),d1=o.d1??-.15,c=o.c||CREAM;bx(FL,f,s-w/2,s+w/2,y,y+h,d0,d1,c,null,'flr');W_(GL,f,s-w/2+.2,s+w/2-.2,y+.3,y+h-.25,d1+.02,WH,null,WUV(0,(hs2(s*9,y)*4)|0));
bx(FL,f,s-w/2-.06,s+w/2+.06,y+.18,y+.3,d1,d1+.1,c,SNW);const A=fp(f,s-w/2-.2,y+h,d1+.2),B=fp(f,s+w/2+.2,y+h,d1+.2),C=fp(f,s,y+h+w*.42,d1+.2),A2=fp(f,s-w/2-.2,y+h,d0),B2=fp(f,s+w/2+.2,y+h,d0),C2=fp(f,s,y+h+w*.42,d0);
g3(FL,A,B,C,[f.nx,0,f.nz],c);gq(SL,A,A2,C2,C,[-f.ex,1,-f.ez],SLATE,[0,0,.6,0,.6,.4,0,.4]);gq(SL,B,B2,C2,C,[f.ex,1,f.ez],SLATE,[0,0,.6,0,.6,.4,0,.4])}
function mansard(P,y,o={}){const h=o.h||4.4,ins=o.ins||2.3,a=offP(P,o.ov??.55),c=offP(P,-ins),n=P.length;bxRing(P,y-.5,y,.55,CREAM);if(o.dent!==0)dent(P,y-.72,.5);
ringF(SL,a,y,c,y+h,SLATE);const c2=offP(P,-ins-.5);ringF(FL,c,y+h,c2,y+h+.3,rgb(0x8b97a5),SNW);polyF(FL,c2,y+h+.3,SNW);
P.forEach((q,i)=>{const f=Fr(q,P[(i+1)%n]),k=Math.max(0,Math.round((f.L-4)/(o.dsp||6.8)));for(let j=0;j<k;j++)dormer(f,f.L*(j+.5)/k,y+.35)});return y+h+.3}
function pavilion(R,y,o={}){const h=o.h||7,n=R.length,w=Math.min(Math.hypot(R[1][0]-R[0][0],R[1][1]-R[0][1]),Math.hypot(R[2][0]-R[1][0],R[2][1]-R[1][1])),ins=o.ins||w*.3,a=offP(R,.7),b=offP(R,-.35),c=offP(R,-ins);bxRing(R,y-.5,y,.6,CREAM);dent(R,y-.72,.55);
ringF(SL,a,y,b,y+1,SLATE);ringF(SL,b,y+1,c,y+h,SLATE);const c2=offP(R,-ins-.25);ringF(FL,c,y+h,c2,y+h+.25,rgb(0x8b97a5),SNW);polyF(FL,c2,y+h+.25,SNW);
R.forEach((q,i)=>{const f=Fr(c[i],c[(i+1)%n]);rail(RI,f,0,f.L,y+h+.2,.7,0,0);const g=Fr(q,R[(i+1)%n]),k=Math.max(1,Math.round(g.L/9));for(let j=0;j<k;j++)dormer(g,g.L*(j+.5)/k,y+1.1,{w:1.4,h:1.8,back:1.6,d1:-.75})});return y+h+.25}
function bxRing(P,y0,y1,d,col){const n=P.length;P.forEach((q,i)=>{const f=Fr(q,P[(i+1)%n]);ice(f,0,f.L,y0,d-.04);bx(FL,f,-d,f.L+d,y0,y1,0,d,col,SNW,'ftb')})}
function dent(P,y,d){const n=P.length,c=dk(CREAM,.96);P.forEach((q,i)=>{const f=Fr(q,P[(i+1)%n]),k=Math.floor(f.L/.62);for(let j=0;j<k;j++){const s=(f.L-k*.62)/2+j*.62+.14;bx(FL,f,s,s+.34,y,y+.24,0,d*.55,c,null,'flrb')}})}
function flatRoof(P,y,o={}){const ov=o.over??0,a=ov?offP(P,ov):P,n=P.length,fc=o.fc||rgb(0x3b4048),fh=o.fh??.6;
if(ov){polyF(FL,a,y-.14,dk(fc,.75),-1);a.forEach((q,i)=>{const f=Fr(q,a[(i+1)%n]);W_(o.fm||FL,f,0,f.L,y-.14,y+fh,0,fc)});polyF(FL,a,y+fh,SNW);a.forEach((q,i)=>{const f=Fr(q,a[(i+1)%n]);cap(f,0,f.L,y+fh+(o.cap?.1:0),-.7,o.cap?.08:0,.24);ice(f,0,f.L,y-.14,-.05,1.3)});if(o.cap)a.forEach((q,i)=>{const f=Fr(q,a[(i+1)%n]);bx(FL,f,-.06,f.L+.06,y+fh,y+fh+.1,-.3,.08,o.cap,SNW,'ftb')});return y+fh}
const ph=o.par??.9,pm=o.pm||FL;P.forEach((q,i)=>{const f=Fr(q,P[(i+1)%n]);W_(pm,f,0,f.L,y,y+ph,0,o.pc||fc);if(o.glass){rail(GB,f,.1,f.L-.1,y+ph+.12,1,-.15,0);bx(FL,f,.1,f.L-.1,y+ph+1.12,y+ph+1.17,-.19,-.11,rgb(0xb9bfc6));const k=Math.max(1,Math.round(f.L/2.5));for(let j=0;j<=k;j++){const s=clamp(f.L*j/k,.12,f.L-.12);bx(FL,f,s-.025,s+.025,y+ph+.12,y+ph+1.12,-.18,-.12,rgb(0x8d949c),null,'flrk')}}bx(FL,f,-.08,f.L+.08,y+ph,y+ph+.12,-.4,.1,o.cap||fc,SNW,'ftbk');
if(o.piers){const k=Math.max(1,Math.round(f.L/o.piers));for(let j=0;j<=k;j++){const s=clamp(f.L*j/k,.4,f.L-.4);bx(pm,f,s-.4,s+.4,y,y+ph+.45,-.5,.12,o.pc||fc,null,'flrk');bx(FL,f,s-.48,s+.48,y+ph+.45,y+ph+.6,-.58,.2,o.cap||fc,SNW)}}});polyF(FL,P,y+.25,SNW);return y+ph+.12}
// 4 künclü bina üçün yəhərvari dam; cross>0 olduqda uzun fasadlara baxan böyük dik damlar (Park Chalet)
function gableRoof(P,y,S,o={}){const l0=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]),l1=Math.hypot(P[2][0]-P[1][0],P[2][1]-P[1][1]),k0=l0>=l1?0:1,p=[0,1,2,3].map(i=>P[(i+k0)%4]),f=Fr(p[0],p[1]),ln=f.L,wd=Math.min(l0,l1),ov=o.ov??1.4,rm=o.rm||SM,rc=o.rc||rgb(0x8795a3),wc=o.wc||DWOOD,K=o.cross|0;
if(!K){const rh=o.rise||clamp(wd*.36,2.6,7.5),dy=rh*ov/(wd/2),sl=Math.hypot(wd/2+ov,rh+dy),ts=rm.userData.ts;
for(const[d0,sg]of[[ov,1],[-wd-ov,-1]])gq(rm,fp(f,-ov,y-dy,d0),fp(f,ln+ov,y-dy,d0),fp(f,ln+ov,y+rh,-wd/2),fp(f,-ov,y+rh,-wd/2),[f.nx*sg,1,f.nz*sg],rc,[0,0,(ln+2*ov)/ts,0,(ln+2*ov)/ts,sl/ts,0,sl/ts],o.snow?SNW:rc);
for(const s of[0,ln]){const sg=s?1:-1;g3(o.gm||WV,fp(f,s,y,0),fp(f,s,y,-wd),fp(f,s,y+rh,-wd/2),[f.ex*sg,0,f.ez*sg],wc);const so=s+sg*ov;
for(const[d0,d1]of[[ov,-wd/2],[-wd-ov,-wd/2]])gq(FL,fp(f,so,y-dy-.3,d0),fp(f,so,y+rh-.3,d1),fp(f,so,y+rh+.02,d1),fp(f,so,y-dy+.02,d0),[f.ex*sg,0,f.ez*sg],dk(wc,.8));
W_(GL,{...Fr(fp(f,s+sg*.03,0,sg>0?-wd/2+1:-wd/2-1).filter((_,i)=>i!=1),fp(f,s+sg*.03,0,sg>0?-wd/2-1:-wd/2+1).filter((_,i)=>i!=1))},0,2,y+.3,y+Math.min(2.2,rh*.55),0,WH,null,WUV(1,1))}
for(const d0 of[0,-wd]){const sg=d0?-1:1;gq(FL,fp(f,-ov,y-dy,d0+sg*ov),fp(f,ln+ov,y-dy,d0+sg*ov),fp(f,ln+ov,y,d0),fp(f,-ov,y,d0),[0,-1,0],dk(wc,.7))}
for(const d0 of[0,-wd]){const sg=d0?-1:1,g=sg>0?f:Fr(fp(f,ln,0,-wd).filter((_,i)=>i!=1),fp(f,0,0,-wd).filter((_,i)=>i!=1));cap(g,-ov,ln+ov,y-dy,ov-.55,ov+.05,.26);ice(g,-ov,ln+ov,y-dy-.1,ov-.03,1.6)}cap(f,-ov,ln+ov,y+rh,-wd/2-.5,-wd/2+.5,.3);return y+rh}
const uw=ln/K,rh=o.rise||uw*.42,ts=rm.userData.ts,dy=rh*ov/(uw/2);
for(let j=0;j<K;j++){const sa=j*uw,sm=sa+uw/2,sb=sa+uw,sl=Math.hypot(uw/2,rh);
for(const[s0,sg]of[[sa,-1],[sb,1]]){const se=(j==0&&sg<0)||(j==K-1&&sg>0)?s0+sg*ov:s0,ye=se==s0?y:y-dy;
gq(rm,fp(f,se,ye,ov),fp(f,se,ye,-wd-ov),fp(f,sm,y+rh,-wd-ov),fp(f,sm,y+rh,ov),[f.ex*sg,1,f.ez*sg],rc,[0,0,(wd+2*ov)/ts,0,(wd+2*ov)/ts,sl/ts,0,sl/ts]);
for(const[d0,d1,sn]of[[0,ov,1],[-wd,-wd-ov,-1]]){gq(FL,fp(f,se,ye-.04,d0),fp(f,se,ye-.04,d1),fp(f,sm,y+rh-.04,d1),fp(f,sm,y+rh-.04,d0),[0,-1,0],dk(wc,.75));
gq(FL,fp(f,se,ye-.42,d1),fp(f,sm,y+rh-.42,d1),fp(f,sm,y+rh+.03,d1),fp(f,se,ye+.03,d1),[f.nx*sn,0,f.nz*sn],dk(wc,.85))}}
// fasad üçbucağı: taxta üzlük, pəncərə, eyvan
for(const[d0,sn]of[[0,1],[-wd,-1]]){const fg=sn>0?f:Fr(fp(f,ln,0,-wd).filter((_,i)=>i!=1),fp(f,0,0,-wd).filter((_,i)=>i!=1)),a=sn>0?sa:ln-sb,m=a+uw/2,b=a+uw;
g3(WV,fp(fg,a,y,0),fp(fg,b,y,0),fp(fg,m,y+rh,0),[fg.nx,0,fg.nz],wc);
bx(FL,fg,m-2.3,m+2.3,y+.25,y+3.05,0,.1,dk(wc,.7),null,'flrt');W_(GL,fg,m-2.1,m-.05,y+.4,y+2.9,.12,WH,null,WUV(1,(hs2(j,7)*4)|0));W_(GL,fg,m+.05,m+2.1,y+.4,y+2.9,.12,WH,null,WUV(1,(hs2(j,9)*4)|0));
if(rh>6){bx(FL,fg,m-.75,m+.75,y+4.6,y+6.2,0,.1,dk(wc,.7),null,'flrt');W_(GL,fg,m-.62,m+.62,y+4.7,y+6.1,.12,WH,null,WUV(1,0))}if(o.sign&&j==(sn>0?1:K-2)){const q=fp(fg,m,0,0);SG.push({L:uw*.8,x:q[0],z:q[2],nx:fg.nx,nz:fg.nz,y:y+3.75,n:o.sign,c:'#fff',k:.8,off:.14})}
bx(WD,fg,a+1.2,b-1.2,y-.16,y,0,1.5,wc,SNW);rail(RW,fg,a+1.25,b-1.25,y,1,1.44);for(const s of[a+1.3,m-2.6,m+2.6,b-1.3])bx(FL,fg,s-.09,s+.09,y,y+Math.max(.9,rh*(1-Math.abs(s-m)/(uw/2))-.35),1.28,1.46,dk(wc,.85),null,'flrk');
// dam altı dayaq tirləri
for(const sg of[-1,1])gq(FL,fp(fg,m+sg*(uw/2-.6),y+.9,.05),fp(fg,m+sg*(uw/2-.6),y+.9,ov-.1),fp(fg,m+sg*.4,y+rh-.75,ov-.1),fp(fg,m+sg*.4,y+rh-.75,.05),[0,-1,0],dk(wc,.8))}
// baca: daş hörgü, üstündə qapaq
if(o.chim!==0)for(const dd of[-wd*.28,-wd*.72]){const cf=f,s=sm+(j%2?-1:1)*uw*.2,yb_=y+rh*(1-Math.abs(s-sm)/(uw/2))-.6;bx(RB,cf,s-.6,s+.6,yb_,y+rh+1.5,dd-.6,dd+.6,rgb(0xcfc8bc),null,'flrk');bx(FL,cf,s-.75,s+.75,y+rh+1.5,y+rh+1.68,dd-.75,dd+.75,rgb(0x5b5650),SNW,'flrtbk')}
// dam arasındakı dərədə qar
if(j)bx(FL,f,sa-.9,sa+.9,y-.02,y+.5,-wd-ov+.3,ov-.3,SNW,SNW,'flrtk')}
bx(FL,f,0,ln,y+rh-.06,y+rh+.12,0,0,SNW);return y+rh}
// --- blok: çoxbucaqlının bütün divarları + dam ---
function block(P,S,o={}){const n=P.length,hs=P.map(q=>base(q[0],q[1])),yE=o.yE??Math.max(...hs)+(S.pl??.15),yb0=o.up?yE:Math.min(...hs)-1.5,y1=topY(S,yE);let best=null;
P.forEach((q,i)=>{const f=Fr(q,P[(i+1)%n]);if(!(o.skip&&o.skip.includes(i)))facade(f,S,yb0,yE,{i:i+(o.seed|0),up:o.up,blank:o.blank&&o.blank.includes(i)});if(!best||f.L>best.L)best={L:f.L,x:q[0]+f.ex*f.L/2,z:q[1]+f.ez*f.L/2,nx:f.nx,nz:f.nz,ry:Math.atan2(-f.ez,f.ex),f}});
const R=S.roof||{},t=R.t||'flat';let top=y1;
if(t=='mansard')top=mansard(P,y1,R);else if(t=='pavilion')top=pavilion(P,y1,R);else if(t=='gable'&&n==4)top=gableRoof(P,y1,S,R);
else if(t=='hip'){const a=offP(P,1),c=offP(P,-Math.min(5,Math.sqrt(o.A||400)*.2));ringF(R.rm||SM,a,y1,c,y1+3.4,R.rc||rgb(0x8795a3),SNW);polyF(FL,c,y1+3.4,SNW);top=y1+3.4}
else if(t!='none')top=flatRoof(P,y1,R);
return{yE,y1,top,best,yb0}}
// --- üslublar ---
const stoneG=rgb(0xb7b0a4),st2=rgb(0x9c958a),
S_pik={bay:3.4,cm:1,pl:.3,base:{m:AS,c:BEIGE2,h:3.6,win:{arch:1,w:2.2,h:2.9,y:.2,row:3,rd:.55,sur:dk(BEIGE,1.05)}},wt:BEIGE,sc:BEIGE,
g:{h:5.2,m:AS,c:BEIGE,win:{w:2.3,h:4.2,y:.25,row:3,rd:.4,sur:rgb(0xe0cba4),key:1}},
fl:[{n:1,h:3.5,m:AS,c:BEIGE,win:{w:1.5,h:2.45,y:.3,row:0,rd:.3,sur:rgb(0xe0cba4),sill:rgb(0xe0cba4),key:1},sc:rgb(0xe6dcc6)},
{n:5,h:3.3,m:PL,c:CREAM,win:{w:1.5,h:2.5,y:.1,row:0,rd:.3,sur:rgb(0xd9c39a),shut:rgb(0xa39480),sw:.3,bal:'iron',bd:.6,bc:rgb(0xe0cba4)},be:2,bs:0}],
pil:{w:1,d:.12,m:AS,c:rgb(0xd8c095)},roof:{t:'mansard'}},
S_pikUp={...S_pik,g:null,fl:[{n:2,h:3.3,m:PL,c:CREAM,win:{w:1.5,h:2.5,y:.1,row:0,rd:.3,sur:rgb(0xd9c39a),bal:'iron',bd:.6,bc:rgb(0xe0cba4)},be:2}],roof:{t:'pavilion',h:8}},
S_pikWing={...S_pikUp,fl:[{n:1,h:3.3,m:PL,c:CREAM,win:{w:1.5,h:2.5,y:.1,row:0,rd:.3,sur:rgb(0xd9c39a)}}],roof:{t:'pavilion',h:6.5}},
S_tur={bay:3,cm:.3,pl:.3,base:{m:AS,c:BEIGE2,h:3.6},wt:BEIGE,sc:BEIGE,g:{h:5.2,m:AS,c:BEIGE},fl:[{n:1,h:3.5,m:AS,c:BEIGE,sc:rgb(0xe6dcc6)},{n:5,h:3.3,m:PL,c:CREAM,win:{w:.8,h:1.7,y:.85,row:0,rd:.22,sur:rgb(0xd9c39a),st:.12,sill:rgb(0xe0cba4)}},{n:1,h:2.7,m:PL,c:CREAM,win:{w:.8,h:1.3,y:.6,row:0,rd:.22,sur:rgb(0xd9c39a),st:.12}}],roof:{t:'none'}},
S_arc={bay:5,cm:.6,pl:.2,base:{m:AS,c:rgb(0xb3a892),h:4,win:{w:3.2,h:2.8,y:.4,row:3,rd:.7}},wt:rgb(0xcfc4ae),
g:{h:5.6,m:AS,c:rgb(0xd3c8b1),win:{w:3.7,h:3.7,y:.05,row:3,rd:1.2,fas:rgb(0x3a2a1e)}},fl:[],roof:{t:'flat',glass:1,par:.35,pm:AS,pc:rgb(0xd3c8b1),cap:rgb(0xdcd2bd)}},
S_chalet={bay:3.8,cm:.8,pl:.2,base:{m:RB,c:rgb(0xd8d2c6),h:3.4,win:{arch:1,w:2.5,h:2.6,y:.2,row:3,rd:.5}},wt:rgb(0xa39b8e),sc:DWOOD,
g:{h:4.2,m:RB,c:rgb(0xe6e0d4),win:{w:2.6,h:3,y:.35,row:3,rd:.4,sur:DWOOD}},
fl:[{n:1,h:3.4,m:RB,c:rgb(0xe6e0d4),win:{w:1.5,h:2.2,y:.4,row:1,rd:.38,sur:DWOOD,st:.12,sill:rgb(0xa39b8e)},sc:rgb(0xa39b8e)},{n:3,h:3.2,m:PL,c:rgb(0xf3f1ec),win:{w:1.45,h:2.2,y:.12,row:1,rd:.24,sur:DWOOD,st:.12,shut:rgb(0x5a3b26),bal:'wood',bd:1.15,bx:.9,bc:DWOOD},be:3,bs:1,sc:DWOOD},
{n:2,h:3.2,m:WV,c:rgb(0x5d3e29),win:{w:1.7,h:2.3,y:.08,row:1,rd:.2,sur:rgb(0x35241a),st:.1},cont:{d:1.4,c:DWOOD}}],
roof:{t:'gable',cross:4,rc:rgb(0x7f8c99),sign:'Park Chalet'}},
S_pod={bay:5.2,cm:.8,pl:.2,base:{m:AS,c:st2,h:3.6,win:{w:3.4,h:2.4,y:.5,row:2,rd:.3}},wt:rgb(0x8d8980),sc:rgb(0x6b6a66),
g:{h:4.8,m:AS,c:rgb(0xbdb9b0),win:{w:4.2,h:3.9,y:.1,row:3,rd:.45,sur:rgb(0x34373c),st:.1}},
fl:[{n:1,h:3.6,m:PL,c:rgb(0xd9d7d2),win:{w:3.6,h:1.8,y:.95,row:2,rd:.25,sill:rgb(0x6b6a66)}}],roof:{t:'flat',par:.8,pc:rgb(0xd0cec9),cap:rgb(0x6b6a66)}},
S_spa={bay:4.6,cm:.5,pl:.2,base:{m:RB,c:rgb(0xa89a8c),h:3.4,win:{w:3,h:2.2,y:.6,row:2,rd:.3}},wt:rgb(0x5b5046),sc:rgb(0x4a4038),
g:{h:4.6,m:RB,c:rgb(0xb5a596),win:{w:3.9,h:3.9,y:.1,row:3,rd:.45,sur:rgb(0x2a2d33),st:.1}},
fl:[{n:5,h:3.4,m:RB,c:rgb(0xc4b09c),win:{w:3.3,h:2.7,y:.05,row:2,rd:.4,sur:rgb(0x2a2d33),st:.08,bal:'iron',bd:1.05,bx:.42,bc:rgb(0x4a4038)}}],
fin:{m:AS,w:.5,d:1.2,c:rgb(0xc4ab8a),up:.9,dn:0},roof:{t:'flat',over:.5,fc:rgb(0xb5a596),fm:RB,fh:1.1,cap:rgb(0x4a4038)}},
S_zirve={bay:4.4,cm:.2,pl:.25,base:{m:AS,c:rgb(0x9a968e),h:3.4},wt:rgb(0x6b6a66),
g:{h:3.9,rec:1.1,m:PL,c:rgb(0xd8cdbb),col:rgb(0xf2efe8),sof:rgb(0xe6d3b4),win:{w:4,h:3.4,y:.05,row:3,rd:.1,full:0}},
fl:[{n:1,h:4.6,m:WD,c:rgb(0xa06a42),win:{full:1,w:4.4,h:1.95,y:1.15,row:2,rd:.22,jc:rgb(0x3a3d42)}}],roof:{t:'flat',over:.35,fc:rgb(0x9a6640),fm:WD,fh:.35,cap:rgb(0xe9ecef)}},
S_lodge={bay:3.6,cm:.6,base:{m:RB,c:rgb(0xd8d2c6),h:3.2,win:{w:1.6,h:1.6,y:.9,row:1,rd:.3}},wt:rgb(0xa39b8e),sc:DWOOD,
g:{h:3.3,m:RB,c:rgb(0xe6e0d4),win:{w:1.7,h:2.2,y:.5,row:1,rd:.35,sur:DWOOD,st:.12}},
fl:[{n:1,h:3.1,m:WD,c:rgb(0x6b4630),win:{w:1.6,h:2.2,y:.08,row:1,rd:.2,sur:rgb(0x35241a),st:.1},cont:{d:1.3,c:DWOOD}}],roof:{t:'gable',rc:rgb(0x77828d)}},
S_mod={bay:4.2,cm:.6,base:{m:AS,c:st2,h:3.4},wt:rgb(0x8d8980),sc:rgb(0x55585e),
g:{h:3.9,m:AS,c:rgb(0xbdb9b0),win:{w:3.3,h:3.1,y:.1,row:3,rd:.35,sur:rgb(0x34373c),st:.08}},
fl:[{n:1,h:3.4,m:PL,c:rgb(0xe9e7e2),win:{w:2.6,h:1.9,y:.9,row:2,rd:.25,sill:rgb(0x6b6a66)}}],roof:{t:'flat',par:.7,pc:rgb(0xe0ded9),cap:rgb(0x55585e)}},
S_hut={bay:4,cm:.6,base:{m:RB,c:rgb(0xcfc8bc),h:3.2},wt:rgb(0x8d8980),
g:{h:3.5,m:RB,c:rgb(0xdcd6ca),win:{w:2,h:1.7,y:1,row:2,rd:.3,sur:rgb(0x34373c),st:.08}},fl:[],roof:{t:'flat',over:.6,fc:rgb(0x3b4048),fh:.45}},
S_rest={bay:3.75,cm:.35,base:{m:RB,c:rgb(0xcfc8bc),h:3.2},wt:rgb(0x8d8980),
g:{h:4,m:WD,c:rgb(0xb07a45),win:{w:3.2,h:3.2,y:.12,row:3,rd:.22,sur:rgb(0xd9dcdf),st:.07}},fl:[],roof:{t:'gable',rise:2.3,ov:1.9,rm:SM,rc:rgb(0x4d535a),gm:WD,wc:rgb(0x9a6a3c),snow:1}},
S_gcafe={bay:4.4,cm:.6,base:{m:AS,c:st2,h:3.4},wt:rgb(0x55585e),sc:rgb(0x2f3237),
g:{h:4.4,m:PL,c:rgb(0x4d5157),win:{w:3.7,h:3.7,y:.1,row:3,rd:.3,sur:rgb(0x24272b),st:.08}},
fl:[{n:1,h:3.8,m:PL,c:rgb(0xcdb48d),win:{w:3.2,h:2.7,y:.1,row:2,rd:.3,sur:rgb(0x24272b),st:.08,bal:'iron',bd:1.3,bx:.6,bc:rgb(0x3a3d42)}}],roof:{t:'flat',over:1.8,fc:rgb(0x3a3d42),fh:.4,cap:rgb(0x2a2d33)}},
S_kiosk={bay:3,cm:.25,pl:.12,base:{m:WD,c:rgb(0x8a5d38),h:3},g:{h:2.55,m:WD,c:rgb(0xc08a52),win:{w:2,h:1.15,y:.95,row:3,rd:.12,sur:rgb(0x3a2a1e),st:.07,sill:rgb(0x8a5d38)}},fl:[],roof:{t:'gable',rise:1.15,ov:.5,rm:SM,rc:rgb(0x3f3a36),gm:WD,wc:rgb(0xa8743f),chim:0}},
S_durna={bay:3,cm:.3,pl:.35,base:{m:WD,c:rgb(0x6b4a30),h:3},g:{h:3.1,m:WV,c:rgb(0x7a5034),win:{w:2.3,h:2.2,y:.3,row:3,rd:.15,sur:rgb(0x1d1f22),st:.07}},fl:[],roof:{t:'gable',rise:1.9,ov:1,rm:SM,rc:rgb(0x34383e),gm:WD,wc:rgb(0x7a5034),chim:0}},
STY={pik:S_pik,arc:S_arc,chalet:S_chalet,pod:S_pod,spa:S_spa,zirve:S_zirve,lodge:S_lodge,mod:S_mod,hut:S_hut,rest:S_rest,gcafe:S_gcafe};
const sign=(bt,n,y,c,o={})=>SG.push({L:o.L||bt.L,x:bt.x+(o.dx||0),z:bt.z+(o.dz||0),nx:bt.nx,nz:bt.nz,y,n,c,k:o.k,off:o.off,em:o.em});
const fBest=f=>({L:f.L,x:f.q[0]+f.ex*f.L/2,z:f.q[1]+f.ez*f.L/2,nx:f.nx,nz:f.nz,ry:Math.atan2(-f.ez,f.ex),f});
const FLGP=window.FLGP=[];
B.forEach((b,bi)=>{let A=0;b.p.forEach((q,i)=>{const r=b.p[(i+1)%b.p.length];A+=q[0]*r[1]-r[0]*q[1]});if(A<0)b.p.reverse();A=Math.abs(A/2);if(b.p.length<3||A<12)return;
const n=b.p.length,cx=b.p.reduce((a,q)=>a+q[0],0)/n,cz=b.p.reduce((a,q)=>a+q[1],0)/n;if(dist(cx,cz)<9)return;
const sk=BSTY[bi]||(/VIP/.test(b.n||'')?'lodge':b.n=='2351'?'rest':A>1500?'mod':'hut'),S=STY[sk],V=(dx,dz)=>b.p.reduce((a,q)=>Math.hypot(q[0]-cx-dx,q[1]-cz-dz)<Math.hypot(a[0]-cx-dx,a[1]-cz-dz)?q:a),
rectIn=(a,c,D,ex=0)=>{let f=Fr(a,c);if(f.nx*((a[0]+c[0])/2-cx)+f.nz*((a[1]+c[1])/2-cz)<0)f=Fr(c,a);const q=fp(f,-ex,0,0),r=fp(f,f.L+ex,0,0);return ccw([[q[0],q[2]],[r[0],r[2]],[r[0]-f.nx*D,r[2]-f.nz*D],[q[0]-f.nx*D,q[2]-f.nz*D]])};
let R,top,best;
if(sk=='spa'){// iki pilləli gövdə: şimal qanadı bir mərtəbə hündür
const i1=b.p.indexOf(V(1,-23)),i5=b.p.indexOf(V(-5,16)),P1=[],P2=[];for(let i=i1;;i=(i+1)%n){P2.push(b.p[i]);if(i==i5)break}for(let i=i5;;i=(i+1)%n){P1.push(b.p[i]);if(i==i1)break}
const yE=Math.max(...b.p.map(q=>base(q[0],q[1])))+.2,R1=block(P1,S,{yE,seed:3}),R2=block(P2,{...S,fl:[{...S.fl[0],n:4}]},{yE,seed:11,skip:[P2.length-1]});R=R1;top=R1.top;best=R1.best.L>R2.best.L?R1.best:R2.best;
const SC=rgb(0xb09c88);
for(const[q,tall]of[[V(-7,-68),1],[V(-36,-63),0],[V(39,70),0],[V(6,76),1]]){const i=b.p.indexOf(q),a=b.p[(i+n-1)%n],r=b.p[(i+1)%n],la=Math.hypot(a[0]-q[0],a[1]-q[1]),lr=Math.hypot(r[0]-q[0],r[1]-q[1]),d1=[(a[0]-q[0])/la,(a[1]-q[1])/la],d2=[(r[0]-q[0])/lr,(r[1]-q[1])/lr],w=tall?12:10,o=w/2-1.3,x=q[0]+(d1[0]+d2[0])*o,z=q[1]+(d1[1]+d2[1])*o,yt=R1.y1+(tall?6.5:2.4),h2=w/2,
T0=ccw([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+d1[0]*u*h2+d2[0]*v*h2,z+d1[1]*u*h2+d2[1]*v*h2])),T1=offP(T0,-(yt-R1.yb0)*.04);
ringF(RB,T0,R1.yb0,T1,yt,SC);polyF(FL,T1,yt,SNW);T1.forEach((p,k)=>{const f=Fr(p,T1[(k+1)%4]),out=f.nx*(x-cx)+f.nz*(z-cz)>0;bx(FL,f,-.1,f.L+.1,yt,yt+.35,-.5,.12,rgb(0x4a4038),SNW,'ftbk');for(let j=-3;j<=3;j++)bx(FL,f,f.L/2+j*1.1-.2,f.L/2+j*1.1+.2,yt-2,yt-.9,0,.05,rgb(0x1a1c20),null,'f');
if(out){bx(FL,f,f.L/2-.5,f.L/2+.5,R1.yE+5,yt-5.2,0,.06,rgb(0xf2f3f4),null,'f');W_(GL,f,f.L/2-.36,f.L/2+.36,R1.yE+5.2,yt-5.4,.08,WH,null,WUV(2,0));if(tall)sign(fBest(f),'Shahdag Hotel & Spa',yt-3.6,'#fff',{L:f.L*1.2,k:.62,off:.1})}});if(tall)top=Math.max(top,yt+.4)}}
else{R=block(b.p,S,{A});top=R.top;best=R.best}
const{yE,y1}=R;
if(sk=='pik'){// ortada hündür pavilyon, qanadların ucunda pavilyonlar, künclərdə şiş qüllələr, cənub həyətində giriş
const c1=rectIn(V(-16,-23),V(7,-28),33),Rc=block(c1,S_pikUp,{up:1,yE:y1,seed:40});top=Math.max(top,Rc.top+4);
for(const[a,c]of[[V(49,18),V(23,22)],[V(-14,29),V(-39,33)]]){const Rw=block(rectIn(a,c,25),S_pikWing,{up:1,yE:y1,seed:50});top=Math.max(top,Rw.top)}
const pm=[(c1[0][0]+c1[2][0])/2,(c1[0][1]+c1[2][1])/2];BX.push([cyl(.05,.07,6,6),0x2a2d33,mx(pm[0],Rc.top+3,pm[1])],[new T.SphereGeometry(.16,8,6),0xc9a25e,mx(pm[0],Rc.top+6,pm[1])]);
for(const q of[V(41,-25),V(-47,-9),V(49,18),V(23,22),V(-14,29),V(-39,33)]){const i=b.p.indexOf(q),r=b.p[(i+1)%n],a0=Math.atan2(r[1]-q[1],r[0]-q[0]),dx=q[0]-cx,dz=q[1]-cz,dl=Math.hypot(dx,dz),x=q[0]-dx/dl*.5,z=q[1]-dz/dl*.5,rr=2.45,
Pq=ccw([0,1,2,3].map(k=>[x+Math.cos(a0+k*Math.PI/2)*rr,z+Math.sin(a0+k*Math.PI/2)*rr])),Rt=block(Pq,S_tur,{yE,seed:70+i});bxRing(Pq,Rt.y1-.4,Rt.y1,.3,CREAM);
BX.push([new T.CylinderGeometry(.06,rr*1.12,5.4,4,1),0x66717c,mx(x,Rt.y1+2.7,z,0,Math.PI/2-a0,0)],[cyl(.03,.03,1.6,5),0x2a2d33,mx(x,Rt.y1+6,z)]);top=Math.max(top,Rt.y1+6)}
// yazı pavilyonun plaza və həyət tərəfində
const fN=Fr(c1[0],c1[1]),fS=Fr(c1[2],c1[3]);for(const f of[fN,fS]){const bt=fBest(f);sign(bt,'PIK PALACE',y1+6.6-1.25,'#3a2f24',{L:f.L,k:1.5,off:.14})}
// giriş: daş sütunlu sayvan (həyət tərəfi)
const fe=Fr(V(20,6),V(-17,13)),e2=fe.nx*(cx-V(20,6)[0])+fe.nz*(cz-V(20,6)[1])>0?Fr(V(-17,13),V(20,6)):fe,sc=e2.L/2;bx(AS,e2,sc-7,sc+7,yE+4.3,yE+5,0,7.5,BEIGE,SNW);bx(FL,e2,sc-7.15,sc+7.15,yE+5,yE+5.2,0,7.65,rgb(0xe6dcc6),SNW);
for(const s of[sc-6.2,sc-2.2,sc+2.2,sc+6.2])bx(AS,e2,s-.45,s+.45,yE-1.5,yE+4.3,6.3,7.2,BEIGE,null,'flrk');sign({...fBest(e2),x:fBest(e2).x+e2.nx*7.55,z:fBest(e2).z+e2.nz*7.55},'PIK PALACE',yE+4.65,'#3a2f24',{L:11,k:.55,off:.02});best=fBest(e2)}
if(sk=='zirve'){// damda ağ texniki qutu və maili şüşə; fasadda lövhələr
const f=best.f;bx(SM,f,f.L*.3,f.L*.3+14,y1+.35,y1+3,-9,-3,rgb(0xe3e5e7),SNW,'flrtk')}
if(sk=='rest'){// baxış tərəfində taxta göyərtə: dirəklər, məhəccər, masa və skamyalar; damın altında ad
let fd=null,lo=1e9;b.p.forEach((q,i)=>{const f=Fr(q,b.p[(i+1)%n]);if(f.L<20)return;const c=fp(f,f.L/2,0,9),g=base(c[0],c[2]);if(g<lo){lo=g;fd=f}});const HN=rgb(0xb07a45),L=fd.L;
bx(WD,fd,-1.5,L+1.5,yE-.28,yE-.04,0,8,HN,SNW);for(let s=-1;s<=L+1;s+=4.2)for(const d of[2.6,7.6]){const c=fp(fd,s,0,d),g=base(c[0],c[2])-.4;if(yE-.28-g>.1)bx(FL,fd,s-.1,s+.1,g,yE-.28,d-.1,d+.1,rgb(0x6f7479),null,'flrk')}
rail(RW,fd,-1.4,L+1.4,yE-.04,1.02,7.94,1);for(let k=0;k<5;k++){const s=2.5+k*(L-5)/4;bx(WD,fd,s-1,s+1,yE+.68,yE+.74,3.4,4.3,rgb(0xd9b98a));for(const d of[2.7,5])bx(WD,fd,s-1,s+1,yE+.38,yE+.44,d-.2,d+.2,rgb(0xd9b98a));for(const u of[-.8,.8])for(const d of[2.7,3.85,5])bx(FL,fd,s+u-.03,s+u+.03,yE-.04,yE+(d==3.85?.68:.38),d-.03,d+.03,rgb(0xbfc5cb),null,'flrk')}
best=fBest(fd);sign(best,'SHAHDAG',yE+3.78,'#fff',{L:9,k:.62,off:1.93,dx:-fd.ex*4,dz:-fd.ez*4});sign(best,'restaurant · 2351',yE+3.62,'#fff',{L:9,k:.4,off:1.93,dx:fd.ex*4.5,dz:fd.ez*4.5});
// yanında təpəcikdə nəhəng bayraq dirəyi
let bq=null;for(let a=0;a<6.28;a+=.4){const x=cx+Math.cos(a)*34,z=cz+Math.sin(a)*34,g=base(x,z);if(dist(x,z)>13&&!LF.some(l=>near(l.l,x,z).d<16)&&(!bq||g>bq[2]))bq=[x,z,g]}if(bq)FLGP.push({x:bq[0],z:bq[1],y:bq[2],H:30,w:10,t:'az'})}
if(sk=='arc')bxRing(b.p,y1-.3,y1,.25,rgb(0xdcd2bd));
HO.push({n:b.n,p:b.p,x:cx,z:cz,top:top+1,r:Math.max(...b.p.map(q=>Math.hypot(q[0]-cx,q[1]-cz))),ent:best,sk,yE,y1});
if(b.n&&sk!='pik'&&sk!='chalet'&&sk!='spa'&&sk!='rest'){const g=S.g,ys=sk=='spa'?y1-1.6:sk=='chalet'?yE+g.h+.9:sk=='zirve'?y1-.95:yE+(g?g.h:3)-.55;sign(best,b.n,ys,sk=='zirve'||sk=='spa'?'#fff':sk=='chalet'?'#fff':'#fff',{k:sk=='spa'||sk=='chalet'?1.25:1,off:sk=='zirve'?.02:sk=='rest'?.03:.04})}
// giriş sayvanı
if(b.n&&best&&(sk=='spa'||sk=='chalet'||sk=='lodge')){const f=best.f,sc=f.L/2,cc=sk=='spa'?rgb(0x3b2a1e):DWOOD;bx(sk=='spa'?FL:WD,f,sc-5,sc+5,yE+3.5,yE+3.85,0,5,cc,SNW);for(const s of[sc-4.6,sc+4.6])bx(sk=='spa'?FL:RB,f,s-.25,s+.25,yE-1.5,yE+3.5,4.3,4.8,sk=='spa'?rgb(0x4a515c):rgb(0xd8d2c6),null,'flrk')}});
const WDW=WD;
// ---- meydan (1.651 m), restoran yazıları, köşklər ----
{const inPl=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!=p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c},PI2=Math.PI*2,
addHO=(P,R,sk='kiosk')=>{const m=P.length,x=P.reduce((a,q)=>a+q[0],0)/m,z=P.reduce((a,q)=>a+q[1],0)/m;HO.push({n:null,p:P,x,z,top:R.top+1,r:Math.max(...P.map(q=>Math.hypot(q[0]-x,q[1]-z))),ent:R.best,sk,yE:R.yE,y1:R.y1})},
rect=(x,z,w,d,a)=>{const c=Math.cos(a),s=Math.sin(a);return ccw([[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c-v*s,z+u*s+v*c]))},
kiosk=(x,z,a,nm,S=S_kiosk,w=3.6,d=2.8)=>{if(HO.some(h=>inPl(h.p,x,z)))return null;const P=rect(x,z,w,d,a),R=block(P,S);addHO(P,R);if(nm){let f=null;P.forEach((q,i)=>{const g=Fr(q,P[(i+1)%4]);if(g.L>=w-.1&&(!f||g.nx*Math.sin(a)-g.nz*Math.cos(a)<f.nx*Math.sin(a)-f.nz*Math.cos(a)))f=g});for(const g of[f,Fr(fp(f,f.L,0,-d).filter((_,i)=>i!=1),fp(f,0,0,-d).filter((_,i)=>i!=1))]){bx(FL,g,g.L/2-1.45,g.L/2+1.45,R.yE+2.16,R.yE+2.72,.46,.56,rgb(0x15171a),null,'flrtbk');sign(fBest(g),nm,R.yE+2.44,'#fff',{L:w*1.2,k:.3,off:.59,em:.4})}}return R},
fir=(x,z,h,yb)=>{const y=yb??base(x,z);BX.push([cyl(.03*h,.04*h,h*.25,6),0x4a3626,mx(x,y+h*.12,z)]);for(let k=0;k<7;k++){const t=k/7,r=h*(.3-.24*t)*(k%2?.93:1),hh=h*.26,yy=y+h*(.16+.106*k);BX.push([new T.CylinderGeometry(r*.12,r,hh,11),k%2?0x1a3a26:0x214530,mx(x,yy+hh/2,z,(hs2(k,x)-.5)*.08,k*.9,(hs2(k,z)-.5)*.08)],[new T.CylinderGeometry(r*.1,r*.62,hh*.3,11),0xeef2f6,mx(x,yy+hh*.72,z,0,k*.9,0)])}},
parasol=(x,z,c=0xe9e6df)=>{const y=base(x,z);BX.push([cyl(.03,.03,2.5,6),0x8d949c,mx(x,y+1.25,z)],[prs(1.75),c,mx(x,y+2.32,z)],[prs(1.4,1),0xf4f7fb,mx(x,y+2.40,z)]);picnic(x,y,z,0)},
BNM={},banner=(x,z,c)=>{const y=base(x,z);BX.push([cyl(.016,.026,3.9,8),0x2a2d33,mx(x,y+1.95,z)],[cyl(.16,.2,.1,14),0x2a2d33,mx(x,y+.05,z)]);const m=BNM[c]??=(()=>{const dark=c==0xf2c230,t=txt(192,768,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,0),k='#'+c.toString(16).padStart(6,'0');g.fillStyle=k;g.fillRect(0,0,w,h);q.addColorStop(0,'rgba(0,0,0,.28)');q.addColorStop(.12,'rgba(255,255,255,.06)');q.addColorStop(.55,'rgba(0,0,0,.1)');q.addColorStop(1,'rgba(255,255,255,.08)');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle=dark?'#14223f':'#fff';g.beginPath();g.moveTo(34,150);g.lineTo(78,76);g.lineTo(96,104);g.lineTo(118,62);g.lineTo(162,150);g.closePath();g.fill();g.save();g.translate(w/2+4,h*.6);g.rotate(-Math.PI/2);g.font=FT+'92'+FF;g.textAlign='center';g.textBaseline='middle';g.fillText('ŞAHDAĞ',0,0);g.restore()});t.anisotropy=8;const m=new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.75,envMapIntensity:.35});m.onBeforeCompile=s=>{s.uniforms.tm=BNT.t;s.uniforms.wd=BNT.w;s.vertexShader='uniform float tm,wd;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{float a=uv.x,ph=(modelMatrix[3].x+modelMatrix[3].z)*.7;transformed.z+=a*a*(.13+.1*wd)+a*(.03+.05*wd)*sin(tm*(3.+wd*4.)-a*4.+uv.y*3.+ph);transformed.x-=a*a*.05*(1.+wd);}')};return m})();const g=new T.PlaneGeometry(.72,2.75,10,14);g.translate(.37,0,0);const q=new T.Mesh(g,m);q.position.set(x,y+2.42,z);q.rotation.y=-.35+hash(x,z)*.7;q.castShadow=true;scene.add(q)},
mast=(x,z)=>{const y=base(x,z)-.2;for(let k=0;k<3;k++){const g=cyl(.05,.07,13.1,6);g.rotateZ(-.095);g.translate(-.62,6.5,0);BX.push([g,0xb9bfc6,mx(x,y,z,0,k*PI2/3,0)]);BX.push([box(.5,.3,.34),0x2a2d33,mx(x+Math.cos(k*PI2/3)*.35,y+12.6,z-Math.sin(k*PI2/3)*.35,.5,k*PI2/3+Math.PI/2,0)])}BX.push([cyl(.14,.14,.3,8),0x8d949c,mx(x,y+12.95,z)])};
const ARC=HO.find(h=>h.sk=='arc'),POD=ARC&&HO.find(h=>h.sk=='pod'&&Math.abs(h.ent.f.ex*ARC.ent.f.ex+h.ent.f.ez*ARC.ent.f.ez)>.9),ZV=HO.find(h=>h.sk=='zirve');
if(ARC&&POD){// meydan: şimalda podium, cənubda dayaqlı sıra
const fa=ARC.ent.f,fn=POD.ent.f,PA=fp(fa,0,0,0),PB=fp(fa,fa.L,0,0),ax=(PB[0]-PA[0])/fa.L,az=(PB[2]-PA[2])/fa.L,NW=fn.nx*fa.nx+fn.nz*fa.nz<0?fn:null,
Pt=(u,v)=>{const s=fa.L*(PA[0]>PB[0]?1-u:u);return[PA[0]+ax*s+fa.nx*v,PA[2]+az*s+fa.nz*v]},dep=Math.abs((POD.x-PA[0])*fa.nx+(POD.z-PA[2])*fa.nz)-18;
// yazılar: tünd lövhə üzərində işıqlı hərflər
{const cm=Math.min(.6,fa.L*.2),u=Math.max(1,Math.round((fa.L-2*cm)/S_arc.bay)),bw=(fa.L-2*cm)/u;[['Scalini','#ff5c86',.12],['Sess Restobar','#ff8a2a',.3],['Lviv Chocolate','#f3dfb8',.5],['Shahdag Pub','#ff4a3d',.7],['Fryday','#ffffff',.88]].forEach(([nm,c,t])=>{const i=Math.min(u-1,Math.floor(t*u)),s=cm+(i+.5)*bw,q=fp(fa,s,0,0);bx(FL,fa,s-1.9,s+1.9,ARC.yE+4.02,ARC.yE+5.08,0,.16,rgb(0x111214),null,'flrtb');SG.push({L:4.2,x:q[0],z:q[2],nx:fa.nx,nz:fa.nz,y:ARC.yE+4.56,n:nm,c,k:.5,off:.19,em:.9})})}
// buz meydançası: alçaq ağ lövhələr, hamar buz, daş bünövrə
{const[X,Z]=Pt(.72,dep*.6),r=9,y=Math.max(base(X,Z),base(X+r,Z),base(X-r,Z),base(X,Z+r),base(X,Z-r))+.3;BX.push([cyl(r+1.7,r+2,3.2,40),0xb9b3a8,mx(X,y-1.62,Z)],[cyl(r,r,.06,40),0xd3e6f0,mx(X,y+.02,Z)]);
for(let k=1;k<36;k++){const a=k/36*PI2,wl=PI2*r/36+.04;BX.push([box(wl,1,.07),0xf6f7f8,mx(X+Math.cos(a)*r,y+.5,Z+Math.sin(a)*r,0,Math.PI/2-a,0)],[box(wl,.09,.11),0x2a4fa0,mx(X+Math.cos(a)*r,y+1.04,Z+Math.sin(a)*r,0,Math.PI/2-a,0)],[box(wl,.2,.08),0xd9a830,mx(X+Math.cos(a)*r,y+.12,Z+Math.sin(a)*r,0,Math.PI/2-a,0)])}
const P=[];for(let k=0;k<12;k++)P.push([X+Math.cos(k/12*PI2)*(r+1.9),Z+Math.sin(k/12*PI2)*(r+1.9)]);ccw(P);HO.push({n:null,p:P,x:X,z:Z,top:y+1.3,r:r+2,ent:null,sk:'rink',yE:y,y1:y+1.1});window.RINK={x:X,z:Z,y,r}}
// üç dirəkli işıq dayaqları, taxta dibçəklərdə küknarlar, yarmarka köşkləri
for(const[u,v]of[[.2,dep*.25],[.2,dep*.8],[.52,dep*.52],[.9,dep*.2],[.92,dep*.85]])mast(...Pt(u,v));
for(let k=0;k<9;k++)for(const v of[4.5,dep-3]){const[x,z]=Pt(.06+k*.11,v),y=base(x,z);BX.push([box(2.4,.75,2.4),0x8a6240,mx(x,y+.3,z,0,Math.atan2(-az,ax),0)],[box(2.5,.08,2.5),0xf4f7fb,mx(x,y+.7,z,0,Math.atan2(-az,ax),0)]);PFIR.push(mx(x,y+.5,z,0,k*2+v,0,.68+hs2(k,v)*.24))}
['Sky Breeze','Chimney Love','UFO Burgers','Mytcha','Şabalıd','Isti şokolad'].forEach((nm,k)=>{const[x,z]=Pt(.24+k*.05,dep*.42);kiosk(x,z,Math.atan2(az,ax),nm)});
// Pik Palace qarşısında, sıranın damında dörd bayraq dirəyi
for(let k=0;k<4;k++){const[x,z]=Pt(.44+k*.04,-4);FLGP.push({x,z,y:ARC.y1+.3,H:9,w:2.6,t:k==1?'az':k==3?'sb':'sw'})}}
if(ZV){// Zirve: lövhələr içəri (yamac) tərəfdə; taxta döşəmə, skamyalar, çətirlər, köşklər, Durna pavilyonu
// restoran meydançası: stol, dörd stul, fincan və boşqablar, oturanlar; ətrafı qırmızı setka, girişlər açıq
const WD=0xb08a5c,MT=0x2b2e33,tset=(x,z,ro,yy,sd,occ)=>{const y=yy??base(x,z);BX.push([box(.8,.04,.8),WD,mx(x,y+.74,z,0,-ro,0)],[cyl(.035,.035,.7,6),MT,mx(x,y+.37,z)],[cyl(.24,.27,.03,10),MT,mx(x,y+.02,z)]);
for(let k=0;k<4;k++){const q=ro+k*Math.PI/2,dx=Math.sin(q),dz=Math.cos(q),px=x+dx*.66,pz=z+dz*.66,cy=yy??base(px,pz),cc=hash(sd,k+5)<.5?0x3a3d42:0x5a4632;
BX.push([box(.42,.04,.42),cc,mx(px,cy+.45,pz,0,-q,0)],[box(.42,.44,.03),cc,mx(px+dx*.2,cy+.7,pz+dz*.2,0,Math.PI/2-q+Math.PI/2,0)]);for(const[lu,lv]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])BX.push([box(.03,.45,.03),MT,mx(px+lu*dz+lv*dx,cy+.225,pz-lu*dx+lv*dz)]);
if(hash(sd,k)<occ){const t=hash(sd,k+20),ty=t<.42?0:t<.8?1:2,tx=x+dx*.24,tz=z+dz*.24;CAFE.push([px-dx*.3,cy,pz-dz*.3,Math.atan2(dx,dz),ty]);
BX.push([cyl(.04,.032,.085,8),0xf4f1ea,mx(tx+dz*.14,y+.803,tz-dx*.14)]);if(ty==1)BX.push([cyl(.115,.08,.02,12),0xf7f5f0,mx(tx,y+.77,tz)],[cyl(.06,.07,.025,8),hash(sd,k+30)<.5?0xc98a3a:0x9a4a2a,mx(tx,y+.79,tz)]);else if(t>.9)BX.push([cyl(.03,.03,.16,8),0x7a3b18,mx(tx-dz*.12,y+.84,tz+dx*.12)])}}},
umb=(x,z,c,yy)=>{const y=yy??base(x,z);BX.push([cyl(.025,.025,2.45,6),0x8d949c,mx(x,y+1.22,z)],[new T.CylinderGeometry(.05,1.55,.5,8,1),c,mx(x,y+2.5,z,0,.39,0)])},
heat=(x,z,yy)=>{const y=yy??base(x,z);BX.push([cyl(.2,.24,.55,10),0x9aa0a6,mx(x,y+.28,z)],[cyl(.03,.03,1.5,6),0x9aa0a6,mx(x,y+1.3,z)],[cyl(.09,.09,.22,8),0x55585c,mx(x,y+2.05,z)],[new T.CylinderGeometry(.1,.44,.1,12),0xc2c6ca,mx(x,y+2.22,z)])},
terr=(cx,cz,a,wd,dp,o={})=>{const ca=Math.cos(a),sa=Math.sin(a),P=(u,v)=>[cx+u*ca-v*sa,cz+u*sa+v*ca],occ=coarse?.34:.6,C=[[-wd/2,-dp/2],[wd/2,-dp/2],[wd/2,dp/2],[-wd/2,dp/2]];
for(const[u,v,sd]of o.t){const[x,z]=P(u,v);tset(x,z,a+(hash(sd,3)-.5)*.3,o.y,sd,occ);if(o.um&&sd%3==0)umb(x,z,o.um,o.y)}
for(const[u,v]of o.h||[])heat(...P(u,v),o.y);
C.forEach((p,i)=>{const q=C[(i+1)%4],L=Math.hypot(q[0]-p[0],q[1]-p[1]),G=(o.g||[]).filter(g=>g[0]==i).sort((m,n)=>m[1]-n[1]);let s=0;const seg=(s0,s1)=>{if(s1-s0>.4)TERF.push([...P(lerp(p[0],q[0],s0/L),lerp(p[1],q[1],s0/L)),...P(lerp(p[0],q[0],s1/L),lerp(p[1],q[1],s1/L))])};for(const[,c,gw]of G){seg(s,c-gw/2);s=c+gw/2}seg(s,L)});
// girişdə menyu lövhəsi
for(const[i,c,gw]of o.g||[]){if(i!=o.mg)continue;const p=C[i],q=C[(i+1)%4],L=Math.hypot(q[0]-p[0],q[1]-p[1]),t=(c+gw/2+.6)/L,nx=(q[1]-p[1])/L,nv=-(q[0]-p[0])/L,[x,z]=P(lerp(p[0],q[0],t)+nx*.7,lerp(p[1],q[1],t)+nv*.7),y=base(x,z);for(const e of[-1,1])BX.push([box(.6,.95,.03),0x23262b,mx(x,y+.46,z+e*.14,e*.28,0,0)],[box(.44,.5,.012),0xe8e2d2,mx(x,y+.56,z+e*.165,e*.28,0,0)])}};
const NM=['Xizək icarəsi','Kassa','Ski Center','Tez Bazar','Badam Café','Galateya','Dağ və Xizək Məktəbi','Tibb Klinikası'];let ni=0;const n=ZV.p.length;
ZV.p.forEach((q,i)=>{const f=Fr(q,ZV.p[(i+1)%n]);if(f.L<9||f.nx*-.7+f.nz*.7<.35||ni>=NM.length)return;const c=fp(f,f.L/2,0,0);bx(FL,f,f.L/2-Math.min(f.L*.42,4.6),f.L/2+Math.min(f.L*.42,4.6),ZV.yE+3.98,ZV.yE+4.82,0,.1,rgb(0x15171a),null,'flrtb');SG.push({L:Math.min(f.L,11),x:c[0],z:c[2],nx:f.nx,nz:f.nz,y:ZV.yE+4.4,n:NM[ni++],c:'#fff',k:.42,off:.13,em:.5})});
const Z=(dx,dz)=>[ZV.x+dx,ZV.z+dz];kiosk(...Z(-6,24),.25,'Photo');kiosk(...Z(0,34),.55,'Coffee');kiosk(...Z(-19,22),-.05,'Glintveyn');
for(const[dx,dz]of[[-14,36]])parasol(...Z(dx,dz),0x9aa0a8);for(const[dx,dz,c]of[[-24,30,0xf2c230],[-8,40,0xf2c230],[10,46,0xf2c230],[26,58,0x1f3f8a]])banner(...Z(dx,dz),c);
{const[x,z]=Z(34.7,69.6);kiosk(x,z,1.07,'Durna',S_durna,8.5,5.5)}
for(const[dx,dz]of[[-30,40],[-20,46],[4,52],[18,62]])banner(...Z(dx,dz),0xc8141f);
// ---- Yarış trasının sonunda: Shahdag Ski Stadium və Ski Club (canlı kameralardakı görünüşə görə) ----
{const face=(P,tx,tz)=>{let f=null,b=-1e9;P.forEach((q,i)=>{const g=Fr(q,P[(i+1)%4]),v=g.nx*tx+g.nz*tz;if(v>b){b=v;f=g}});return f},OW=rgb(0xb5672c),CG=rgb(0x8f959b),DG=rgb(0x3d434a);
{const P=rect(-205.5,-1874,36,11,2.02),S={bay:4,cm:.5,pl:.2,base:{m:AS,c:CG,h:3},wt:CG,sc:DG,g:{h:3.7,m:AS,c:CG,win:{w:3.4,h:3,y:.15,row:3,rd:.25,sur:DG,st:.08}},fl:[{n:1,h:3.6,m:PL,c:rgb(0xa9aeb3),win:{w:3.6,h:2.7,y:.35,row:2,rd:.2,sur:DG,st:.06}}],roof:{t:'flat',over:.8,fc:DG,fh:.5,cap:rgb(0x2a2d33)}},R=block(P,S,{seed:91});addHO(P,R,'stad');for(const s of[1,-1]){const f=face(P,.9*s,.43*s);bx(WDW,f,f.L/2-6,f.L/2+6,R.yE+3.6,R.y1+1.5,0,.55,OW,SNW,'flrtb');sign(fBest(f),'Shahdag',R.y1+.05,'#fff',{L:12,k:1.35,off:.58,em:.6});for(const u of[-5.6,5.6])bx(WDW,f,f.L/2+u-.25,f.L/2+u+.25,R.yE-.6,R.yE+3.7,.05,.5,OW,null,'flr')}
// maili sağ uc
const f=face(P,.46,-.96),h=R.y1-R.yE+1.2,g=new T.Shape();g.moveTo(0,0);g.lineTo(5.5,0);g.lineTo(0,h);g.closePath();const e=new T.ExtrudeGeometry(g,{depth:f.L-.6,bevelEnabled:false});const c=fp(f,.3,0,0);const m=new T.Matrix4().makeBasis(new T.Vector3(f.nx,0,f.nz),new T.Vector3(0,1,0),new T.Vector3(f.nx,0,f.nz).cross(new T.Vector3(0,1,0)));const o=fp(f,m.elements[8]*f.ex+m.elements[10]*f.ez>0?.3:f.L-.3,0,0);m.setPosition(o[0],R.yE-1,o[2]);BX.push([e,0x5a6068,m])}
{const P=rect(-177,-1856,10,9.5,2.02),S={bay:9.5,cm:.4,pl:.15,base:{m:AS,c:DG,h:3},wt:OW,g:{h:3.4,m:WDW,c:OW,win:{w:5.6,h:2.5,y:.2,row:3,rd:.15,sur:DG,st:.08}},fl:[{n:1,h:3.3,m:WDW,c:OW,win:{w:8.2,h:1.15,y:1.25,row:1,rd:.15,sur:DG,st:.07}}],roof:{t:'flat',over:.25,fc:OW,fm:WDW,fh:.5,cap:rgb(0x2a2d33)}},R=block(P,S,{seed:92}),Q=rect(-177,-1856,4.6,4.6,2.02),Rt=block(Q,{bay:4.6,cm:.2,base:{m:PL,c:DG,h:1},wt:DG,g:{h:3.3,m:PL,c:DG,win:{w:4,h:2.8,y:.2,row:2,rd:.08,sur:DG,st:.05}},fl:[],roof:{t:'flat',over:.1,fc:DG,fh:.2}},{up:1,yE:R.y1,seed:93});addHO(P,{...R,top:Rt.top+1},'stad');BX.push([box(7.4,.22,6.4),0x2f343b,mx(-177,Rt.y1+.75,-1856,.2,-2.02,.08)]);for(const s of[1,-1]){const f=face(P,.9*s,.43*s);sign(fBest(f),'Ski Club',R.y1-.42,'#fff',{L:9,k:.95,off:.04,em:.6})}}
// Welcome Plaza: dairəvi kafe pavilyonu
{const P=ccw([...Array(12).keys()].map(i=>[-121+6.4*Math.cos(i*Math.PI/6),-2150+6.4*Math.sin(i*Math.PI/6)])),R=block(P,{bay:3.3,cm:.12,pl:.15,base:{m:WDW,c:rgb(0x6b4a30),h:3},wt:DG,g:{h:3.2,m:WDW,c:rgb(0x8a5a34),win:{w:2.7,h:2.5,y:.3,row:2,rd:.12,sur:DG,st:.06}},fl:[],roof:{t:'flat',over:.9,fc:DG,fh:.4,cap:rgb(0x2a2d33)}},{seed:94});addHO(P,R,'stad');BX.push([new T.CylinderGeometry(.5,7,2,24),0x4a5058,mx(-121,R.y1+1.15,-2150)],[new T.CylinderGeometry(.45,6.4,1.7,24),0xeef2f6,mx(-121,R.y1+1.5,-2150)]);sign(R.best,'Cafe',R.y1-.35,'#fff',{L:3.3,k:.5,off:.95,em:.6});for(let i=0;i<3;i++)parasol(-121+10.5*Math.cos(i*.7+2.2),-2150+10.5*Math.sin(i*.7+2.2),0xc8141f)}
// yaşıl trasda uşaqlar üçün yastı ağac fiqurları
for(const l of LF)if(l.t=='m'&&l.l.L>150)for(let s=16;s<l.l.L-16;s+=23){const q=at(l.l,s),e=(s/23|0)&1?1:-1,x=q.x-q.dz*4.4*e,z=q.z+q.dx*4.4*e;if(dist(x,z)<8)continue;const g=new T.Shape();g.moveTo(-.12,0);for(const[a,b]of[[-.12,.35],[-.75,.35],[-.35,.95],[-.6,.95],[-.24,1.5],[-.42,1.5],[0,2.15],[.42,1.5],[.24,1.5],[.6,.95],[.35,.95],[.75,.35],[.12,.35],[.12,0]])g.lineTo(a,b);g.closePath();BX.push([new T.ExtrudeGeometry(g,{depth:.04,bevelEnabled:false}),(s/23|0)%3?0x2f8a3c:0x57b045,mx(x,base(x,z)-.05,z,0,-Math.atan2(q.dz,q.dx)+Math.PI/2,0)])}}
// ---- Zirvə terası ----
if(DECK){const{IN,OUT,N}=DECK,m=IN.length,yD=DECK.yD=ZV.yE+.012,DW=0x3b2a1e,WK=0x2b2d31,CR=0xe9e4d6,occ=coarse?.2:.38,ZD=HO.filter(h=>h.sk=='kiosk'||h.sk=='durna');
// real dayaq: iki üfüqi dəmir borulu, arası rezin dişli çərçivə; xizəklər ucu yuxarı, cüt-cüt durur, çubuqlar yanından asılır
const SKC=[[0xc4161c,0xf1f3f5],[0x1565d8,0xf2c230],[0x15171a,0xe2561b],[0x0d7f7a,0xf1f3f5],[0xd8437f,0x2fb4c9],[0xe8eaed,0xc4161c],[0x2f9e55,0x14171c]],
rkM=(p,nx,nz,l,sp=0)=>{const Y=new T.Vector3(-nx*l,1,-nz*l).normalize(),N=new T.Vector3(nx,0,nz),Z=N.addScaledVector(Y,-N.dot(Y)).normalize(),X=new T.Vector3().crossVectors(Y,Z);if(sp){Y.addScaledVector(X,sp).normalize();X.crossVectors(Y,Z)}return new T.Matrix4().makeBasis(X,Y,Z).setPosition(...p)},
rackB=(rx,ry,rz,ex,ez,nx,nz,ang,sd,h0)=>{const at=(u,v,y)=>[rx+ex*u+nx*v,ry+y,rz+ez*u+nz*v],ST=0x8f979f;
for(const e of[-1,1]){const a=at(e*1.34,0,.62),b=at(e*1.34,.3,.62),c=at(e*1.34,0,.03);BX.push([cyl(.028,.028,1.26,8),ST,rkM(a,nx,nz,-.13)],[cyl(.028,.028,1.26,8),ST,rkM(at(e*1.34,-.3,.62),nx,nz,-.36)],[box(.07,.05,.95),ST,mx(...c,0,-ang,0)])}
for(const[v,y]of[[.09,1.2],[.0,.42]]){const c=at(0,v,y),g=cyl(.026,.026,2.72,8);g.rotateZ(Math.PI/2);BX.push([g,ST,mx(...c,0,-ang,0)])}
for(let j=0;j<=8;j++)BX.push([box(.022,.05,.16),0x1c1f24,mx(...at(-1.32+j*.33,.2,1.2),0,-ang,0)]);
BX.push([box(1.7,.24,.03),0x0b3ce0,mx(...at(0,-.08,1.5),0,-ang,0)],[box(.04,.36,.03),ST,mx(...at(-.6,-.1,1.34),0,-ang,0)],[box(.04,.36,.03),ST,mx(...at(.6,-.1,1.34),0,-ang,0)]);{const q=at(0,-.08,1.5);for(const k of[1,-1])SG.push({L:3,x:q[0],z:q[2],nx:nx*k,nz:nz*k,y:q[1],n:'Xizək yeri',c:'#fff',k:.15,off:.02,em:.6})}
for(let j=0;j<8;j++){const u=-1.155+j*.33;if(sd>0&&j==0||hash(h0+3,j+40)<.22)continue;const[c1,c2]=SKC[hash(h0,j)*7|0],L=1.5+hash(j,h0)*.22,q=at(u,.235,.02);if(hash(h0+9,j)<.2){BX.push([boardG(L*.95,.27),c1,rkM(q,nx,nz,.095)]);continue}
for(const e of[-1,1]){const p=at(u+e*.046,.235+e*.006,.02);BX.push([SKG(L,.105),c1,rkM(p,nx,nz,.095)],[SKG(L,.05,.0085),c2,rkM(p,nx,nz,.095)]);for(const[y,h]of[[.72,.045],[.5,.06]]){const b=at(u+e*.046,.235+.035-(y)*.095,y);BX.push([box(.066,.13,h),0x22252a,rkM(b,nx,nz,.095)])}}
if(hash(j+4,h0)<.75)for(const e of[-1,1]){const p=at(u+.13,.23+e*.03,.58);BX.push([cyl(.007,.006,1.14,5),c2,rkM(p,nx,nz,.07)],[cyl(.016,.014,.12,6),0x15171a,rkM(at(u+.13,.19+e*.03,1.18),nx,nz,.07)],[cyl(.04,.04,.008,8),0x15171a,mx(...at(u+.13,.25+e*.03,.1),0,-ang,0)])}}},
// döşəmə: taxtalar fasad boyu
_0=0;
{const P=[],U=[],Nn=[],ca=Math.cos(.516),sa=Math.sin(.516),IN2=IN.map((p,k)=>[p[0]-N[k][0]*1.4,p[1]-N[k][1]*1.4]);for(let k=0;k<m-1;k++){const q=[IN2[k],IN2[k+1],OUT[k+1],OUT[k]];for(const i of[0,1,2,0,2,3]){P.push(q[i][0],yD,q[i][1]);Nn.push(0,1,0);U.push((q[i][0]*ca+q[i][1]*sa)/3.2,(-q[i][0]*sa+q[i][1]*ca)/1.28)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));
const pt=txt(512,512,(g,w,h)=>{for(let i=0;i<8;i++){const t=hash(i,7);g.fillStyle=`rgb(${178+t*34|0},${126+t*28|0},${88+t*24|0})`;g.fillRect(0,i*64,w,64);for(let j=0;j<46;j++){const l=hash(i,j)<.5;g.fillStyle=l?'rgba(255,228,196,.07)':'rgba(34,16,6,.09)';g.fillRect(hash(j,i+3)*w,i*64+3+hash(j,i+5)*58,50+hash(j,i)*150,1.4)}g.fillStyle='rgba(30,14,6,.7)';g.fillRect(0,i*64,w,2.6);g.fillRect(hash(i,9)*w,i*64,2.6,64)}});pt.wrapS=pt.wrapT=T.RepeatWrapping;
const dm=new T.Mesh(g,new T.MeshStandardMaterial({map:pt,roughness:.7,side:T.DoubleSide,envMapIntensity:.95}));dm.receiveShadow=true;scene.add(dm)}
// kənar xətt: şərq ucu, çöl qövs, qərb ucu
const FP=[IN[0],...OUT,IN[m-1]].map(q=>q.slice()),nF=FP.length-1,seg=i=>{const a=FP[i],b=FP[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ex=(b[0]-a[0])/L,ez=(b[1]-a[1])/L;return{a,b,L,ex,ez,nx:-ez,nz:ex}},cx0=IN.reduce((s,q)=>s+q[0],0)/m,cz0=IN.reduce((s,q)=>s+q[1],0)/m;
DECK.F=FP;const GT=[[1,.5,2.8],[2,.55,2.6],[6,.5,2.8],[9,.5,2.6]];
for(let i=0;i<nF;i++){const s=seg(i),ang=Math.atan2(s.ez,s.ex);let nx=s.nx,nz=s.nz;{const r=i==0?[IN[0][0]-IN[1][0],IN[0][1]-IN[1][1]]:i==nF-1?[IN[m-1][0]-IN[m-2][0],IN[m-1][1]-IN[m-2][1]]:[N[i-1][0]+N[i][0],N[i-1][1]+N[i][1]];if(nx*r[0]+nz*r[1]<0){nx=-nx;nz=-nz}}
// ətək
BX.push([box(s.L,.62,.06),DW,mx((s.a[0]+s.b[0])/2,yD-.31,(s.a[1]+s.b[1])/2,0,-ang,0)]);
const G_=GT.filter(g=>g[0]==i).map(g=>[g[1]*s.L,g[2]]).sort((p,q)=>p[0]-q[0]),sp=[];let t0=0;for(const[c,gw]of G_){sp.push([t0,c-gw/2]);t0=c+gw/2;const gx=s.a[0]+s.ex*c,gz=s.a[1]+s.ez*c;DECK.gates.push({x:gx,z:gz,nx,nz,tx:s.ex,tz:s.ez,w:gw});
TERF.push([gx-s.ex*gw/2,gz-s.ez*gw/2,gx+s.ex*gw/2,gz+s.ez*gw/2,1.3,1]);
// giriş: hündür dirəklər, pilləkən, xizək dayağı
for(const e of[-1,1]){BX.push([box(.12,1.75,.12),DW,mx(gx+s.ex*e*gw/2,yD+.87,gz+s.ez*e*gw/2,0,-ang,0)])}BX.push([box(gw,.12,1.1),0x7a5a3e,mx(gx+nx*.55,yD-.14,gz+nz*.55,0,-ang,0)]);
for(const sd of[1,-1]){const rx=gx+s.ex*sd*(gw/2+2.1)+nx*1.1,rz=gz+s.ez*sd*(gw/2+2.1)+nz*1.1,ry=base(rx,rz);if(sd>0)DECK.gates.at(-1).rack=[rx,ry,rz,ang];rackB(rx,ry,rz,s.ex,s.ez,nx,nz,ang,sd,i*2+sd)}}
sp.push([t0,s.L]);
for(const[u0,u1]of sp){if(u1-u0<.5)continue;const n=Math.max(1,Math.round((u1-u0)/2.5)),P_=u=>[s.a[0]+s.ex*u-nx*.13,s.a[1]+s.ez*u-nz*.13];TERF.push([...P_(u0),...P_(u1),1.36]);
for(let j=0;j<=n;j++){const[px,pz]=P_(lerp(u0,u1,j/n));BX.push([box(.09,1.16,.09),DW,mx(px,yD+.58,pz,0,-ang,0)])}const[mx0,mz0]=P_((u0+u1)/2);for(const hy of[1.1,.62])BX.push([box(u1-u0,.07,.045),DW,mx(mx0,yD+hy,mz0,0,-ang,0)])}
// kənar boyu: sarı-yaşıl çubuqlar, narıncı çəlləklər, boz dirəkciklər (rəsmi şəkillərdəki kimi)
if(i>0&&i<nF-1)for(let u=3;u<s.L-2;u+=6.5){const px=s.a[0]+s.ex*u+nx*.75,pz=s.a[1]+s.ez*u+nz*.75,py=base(px,pz);if(G_.some(g=>Math.abs(g[0]-u)<g[1]/2+1.2))continue;BX.push([cyl(.022,.022,2,6),0xc9e21c,mx(px,py+1,pz,0,0,(hash(i,u|0)-.5)*.12)]);if(hash(i,(u|0)+9)<.45)BX.push([cyl(.27,.27,.78,12),0xe0761c,mx(px+s.ex*1.4,py+.39,pz+s.ez*1.4)]);else BX.push([cyl(.075,.075,1.05,8),0x9aa0a6,mx(px+s.ex*1.6-nx*.9,yD+.52,pz+s.ez*1.6-nz*.9)])}}
// iki zal: yeri və ölçüsü
for(const[i,n,D]of[[14,'Badam Café',9.6],[15,'Galateya',11.2]]){const f=Fr(ZV.p[i],ZV.p[(i+1)%ZV.p.length]),u=Math.max(1,Math.round((f.L-.4)/4.4)),bw=(f.L-.4)/u,k=u>>1;HALL.push({n,f,D,L:f.L,u,bw,w:Math.min(4,bw-.3),door:.2+(k+.5)*bw,dk:k,ob:[],yD,ang:Math.atan2(f.ez,f.ex),loc(x,z){const a=x-f.q[0],b=z-f.q[1];return[a*f.ex+b*f.ez,-(a*f.nx+b*f.nz)]},at(s,d){return[f.q[0]+f.ex*s-f.nx*d,f.q[1]+f.ez*s-f.nz*d]}})}
// mebel
DECK.zd=ZD.filter(h=>inPl(DECK.poly,h.x,h.z));const dk=(s,d)=>{const k=clamp(Math.floor(s),0,m-2),f=s-k,ix=lerp(IN[k][0],IN[k+1][0],f),iz=lerp(IN[k][1],IN[k+1][1],f),ox=lerp(OUT[k][0],OUT[k+1][0],f),oz=lerp(OUT[k][1],OUT[k+1][1],f),Dp=Math.hypot(ox-ix,oz-iz);return{x:ix+(ox-ix)*d/Dp,z:iz+(oz-iz)*d/Dp,D:Dp,a:Math.atan2(IN[k+1][1]-IN[k][1],IN[k+1][0]-IN[k][0])}},
free=(x,z,r)=>!DECK.gates.some(g=>{const u=(x-g.x)*-g.nx+(z-g.z)*-g.nz,v=Math.abs((x-g.x)*g.tx+(z-g.z)*g.tz);return u>-1&&u<16&&v<g.w/2+r})&&!HALL.some(h=>{const q=h.loc(x,z);return q[1]<.4&&q[1]>-4.6&&Math.abs(q[0]-h.door)<1.5+r})&&!ZD.some(h=>inPl(h.p,x,z)||h.p.some((p,j)=>{const t=h.p[(j+1)%h.p.length],vx=t[0]-p[0],vz=t[1]-p[1],f=clamp(((x-p[0])*vx+(z-p[1])*vz)/(vx*vx+vz*vz||1),0,1);return Math.hypot(x-p[0]-vx*f,z-p[1]-vz*f)<r+.9}))&&!DECK.ob.some(o=>Math.hypot(o[0]-x,o[1]-z)<o[2]+r+.25),
sit=(px,pz,dx,dz,sd,k,tx,tz,ty0)=>{if(hash(sd,k)>=occ)return;const t=hash(sd,k+20),ty=t<.42?0:t<.8?1:2;CAFE.push([px-dx*.3,yD,pz-dz*.3,Math.atan2(dx,dz),ty]);BX.push([cyl(.04,.032,.085,8),0xf4f1ea,mx(tx+dz*.14,ty0+.063,tz-dx*.14)]);if(ty==1)BX.push([cyl(.115,.08,.02,12),0xf7f5f0,mx(tx,ty0+.03,tz)],[cyl(.06,.07,.025,8),hash(sd,k+30)<.5?0xc98a3a:0x9a4a2a,mx(tx,ty0+.05,tz)]);else if(t>.9)BX.push([cyl(.03,.03,.16,8),0x7a3b18,mx(tx-dz*.12,ty0+.1,tz+dx*.12)])},
// kafe stolu: dörd stul
cset=(x,z,ro,sd)=>{FUR[1].push(mx(x,yD,z,0,ro,0,1.16,1.045,1.16));for(let k=0;k<4;k++){const q=ro+k*Math.PI/2,dx=Math.sin(q),dz=Math.cos(q),px=x+dx*.66,pz=z+dz*.66;FUR[0].push(mx(px+dx*.02,yD+.006,pz+dz*.02,0,q+(hash(sd,k+5)-.5)*.16,0));sit(px,pz,dx,dz,sd,k,x+dx*.24,z+dz*.24,yD+.76)}DECK.ob.push([x,z,1.02])},
// hörmə kreslolar: tünd boz, açıq döşəkçə
wset=(x,z,ro,sd)=>{FUR[1].push(mx(x,yD,z,0,ro,0,1.22,1.045,1.22));for(let k=0;k<4;k++){if(k==2&&hash(sd,60)<.5)continue;const q=ro+k*Math.PI/2,dx=Math.sin(q),dz=Math.cos(q),px=x+dx*.7,pz=z+dz*.7,a=q+(hash(sd,k+5)-.5)*.2;FUR[0].push(mx(px+dx*.02,yD+.006,pz+dz*.02,0,a,0));{const g=new T.SphereGeometry(.5,14,8);{const p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),h=Math.hypot(X,Z)||1,s=Math.min(1.32,.5/Math.max(Math.abs(X/h),Math.abs(Z/h))*2);p.setX(i,X*s*.78);p.setZ(i,Z*s*.78)}g.computeVertexNormals()}BX.push([g,[0xe8e0d0,0x9a2f2c,0x3f4a55][hash(sd,61)*3|0],mx(px,yD+.468,pz,0,a,0,.42,.07,.42)])}sit(px-dx*.06,pz-dz*.06,dx,dz,sd,k,x+dx*.26,z+dz*.26,yD+.765)}DECK.ob.push([x,z,1.15])},
// skamyalı taxta stol
pset=(x,z,ro,sd)=>{const ca=Math.cos(ro),sa=Math.sin(ro),M_=(u,v,y,g,c,rx=0)=>BX.push([g,c,mx(x+u*ca-v*sa,yD+y,z+u*sa+v*ca,rx,-ro,0)]);picnic(x,yD,z,ro);for(const e of[-1,1])for(const u of[-.45,.45]){const dx=-sa*e,dz=ca*e,px=x+u*ca+dx*.62,pz=z+u*sa+dz*.62;sit(px,pz,dx,dz,sd,(e+1)+(u>0?1:0),x+u*ca+dx*.2,z+u*sa+dz*.2,yD+.765)}DECK.ob.push([x,z,1.15])},
// yan dirəkli çətir: ağ dirək, krem örtük
cumb=(x,z,ro,op)=>{const ca=Math.cos(ro),sa=Math.sin(ro),px=x+ca*1.75,pz=z+sa*1.75;BX.push([box(.11,3,.11),0xf2f2ee,mx(px,yD+1.5,pz,0,-ro,0)],[box(.9,.1,.9),0x6b4a30,mx(px,yD+.05,pz,0,-ro,0)]);if(op)BX.push([box(1.85,.09,.09),0xf2f2ee,mx(x+ca*.85,yD+2.98,z+sa*.85,0,-ro,0)],[box(.09,.5,.09),0xf2f2ee,mx(x,yD+2.75,z)],[new T.CylinderGeometry(.1,2.35,.5,4,1),CR,mx(x,yD+2.72,z,0,Math.PI/4-ro,0)]);else BX.push([new T.CylinderGeometry(.05,.2,1.9,8),CR,mx(px-ca*.25,yD+2.05,pz-sa*.25)]);DECK.ob.push([px,pz,.45])},
sofa=(x,z,ro,sd)=>{const ca=Math.cos(ro),sa=Math.sin(ro),M_=(u,v,y,g,c)=>BX.push([g,c,mx(x+u*ca-v*sa,yD+y,z+u*sa+v*ca,0,-ro,0)]);M_(0,0,.22,box(1.7,.44,.62),0xb3202a);M_(0,-.36,.56,box(1.7,.5,.14),0xa01c26);for(const e of[-1,1])M_(e*.92,-.05,.36,box(.14,.6,.72),0xa01c26);M_(0,.75,.4,box(.9,.05,.5),WK);M_(0,.75,.2,box(.5,.4,.3),0x34363b);for(const u of[-.42,.42]){const dx=sa,dz=-ca;sit(x+u*ca+dx*.25,z+u*sa+dz*.25,dx,dz,sd,u>0?1:0,x-sa*.75+u*ca*.5,z+ca*.75+u*sa*.5,yD+.425)}DECK.ob.push([x,z,1.2])},
plant=(x,z,ro)=>{const ca=Math.cos(ro),sa=Math.sin(ro),M_=(u,v,y,g,c,t=0)=>BX.push([g,c,mx(x+u*ca-v*sa,yD+y,z+u*sa+v*ca,0,-ro,t)]);for(let j=0;j<4;j++){const c=[0x6a4c34,0x5d422d,0x72533a,0x634730][(j+(x*3|0)&3)];for(const e of[-1,1]){M_(0,e*.25,.09+j*.125,box(1.5,.115,.03),c);M_(e*.75,0,.09+j*.125,box(.03,.115,.5),c)}}for(const e of[-1,1])for(const q of[-1,1])M_(e*.74,q*.24,.27,box(.06,.56,.06),0x3b2a1e);M_(0,0,.47,box(1.46,.04,.48),0xeaf0f7);for(const[u,s]of[[-.48,.19],[.02,.25],[.5,.17]])PFIR.push(mx(x+u*ca,yD+.42,z+u*sa,0,x*7+u*9,0,s*(.9+hash(u*9+z,3)*.25)));DECK.ob.push([x,z,.8])};
// xəritə lövhəsi: böyük taxta çərçivə, traslar real sxemdən
{const p=dk(6.55,0),q=dk(6.55,p.D-1.15),a=p.a,ca=Math.cos(a),sa=Math.sin(a),y=yD;for(const e of[-1,1])BX.push([box(.2,3.3,.2),0x8a5d38,mx(q.x+ca*e*2,y+1.65,q.z+sa*e*2,0,-a,0)]);BX.push([box(4.4,.22,.3),0x8a5d38,mx(q.x,y+3.3,q.z,0,-a,0)],[box(4.5,.07,.5),0xf2f5f9,mx(q.x,y+3.45,q.z,0,-a,0)],[box(3.8,2.3,.08),0x8a5d38,mx(q.x,y+1.95,q.z,0,-a,0)]);
const mt=txt(1024,620,(g,w,h)=>{g.fillStyle='#dfeaf6';g.fillRect(0,0,w,h);g.fillStyle='#0b2a6f';g.fillRect(0,0,w,64);g.fillStyle='#fff';g.font=FT+'40'+FF;g.textBaseline='middle';g.fillText('ŞAHDAĞ  ·  TRASLAR VƏ KANATLAR',24,34);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const k in PI)if(PL[k])for(const p of PL[k].p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}const sc=Math.min((w-60)/(x1-x0),(h-110)/(z1-z0)),X=x=>30+(x-x0)*sc,Y=z=>84+(z-z0)*sc,C={g:'#1f9d4a',b:'#1565d8',r:'#d81e2c',k:'#15171a'};g.lineJoin=g.lineCap='round';for(const l of LF){g.strokeStyle='#30343a';g.lineWidth=2;g.setLineDash([7,5]);g.beginPath();l.l.p.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.stroke()}g.setLineDash([]);for(const k in PI){if(!PL[k])continue;g.strokeStyle=C[PI[k][1]]||'#7a3fb0';g.lineWidth=5;g.beginPath();PL[k].p.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.stroke()}g.fillStyle='#e2001a';g.beginPath();g.arc(X(q.x),Y(q.z),11,0,7);g.fill();g.fillStyle='#0b2a6f';g.font=FT+'26'+FF;g.fillText('Siz buradasınız',X(q.x)+18,Y(q.z))});
for(const e of[-1,1]){const pm=new T.Mesh(new T.PlaneGeometry(3.6,2.1),new T.MeshStandardMaterial({map:mt,roughness:.6}));pm.position.set(q.x-sa*e*.05,y+1.95,q.z+ca*e*.05);pm.rotation.y=-a+(e>0?0:Math.PI);scene.add(pm)}DECK.ob.push([q.x,q.z,2.1])}
// düzülüş: fasad yanında keçid, ortada stollar, çöl kənarda çətirli kreslolar
for(let k=0;k<m-1;k++){const A=dk(k,0),B=dk(k+.999,0),n=Math.max(1,Math.round(Math.hypot(lerp(IN[k+1][0],OUT[k+1][0],.5)-lerp(IN[k][0],OUT[k][0],.5),lerp(IN[k+1][1],OUT[k+1][1],.5)-lerp(IN[k][1],OUT[k][1],.5))/3.5));
for(let j=0;j<n;j++){const s=k+(j+.5)/n,p0=dk(s,0),D_=p0.D,sd=k*16+j+3,cafe=k>=3&&k<=5,ro=p0.a+(hash(sd,3)-.5)*.2;
{const p=dk(s,D_-2.9);if(free(p.x,p.z,1.2)&&!DECK.ob.some(o=>o[2]>2&&Math.hypot(o[0]-p.x,o[1]-p.z)<3.6)){wset(p.x,p.z,ro,sd+100);cumb(p.x,p.z,p0.a+(sd%2?0:Math.PI),hash(sd,8)<.86)}}
if(D_>=12.4){const p=dk(s,D_-6.7);if(free(p.x,p.z,1.1))cset(p.x,p.z,ro,sd+200)}
if(D_>=9.3){const p=dk(s,cafe?4.1:3.5);if(free(p.x,p.z,1.1)){if(cafe)cset(p.x,p.z,ro,sd+300);else if(j%2==0)pset(p.x,p.z,p0.a,sd+300);else if(hash(sd,4)<.5)plant(p.x,p.z,p0.a);else sofa(p.x,p.z,p0.a+Math.PI,sd+400)}}}}
for(const[u,v]of[[2.2,6.5],[6.2,10.4]]){const p=dk(u,v);if(free(p.x,p.z,.5))heat(p.x,p.z,yD)}
// ayaq üstə dayananlar: fasad boyu keçiddə və girişlərin yanında
{const np=coarse?7:16;for(let i=0;i<np;i++){const s=.3+hash(i,81)*(m-1.6),p=dk(s,1.2+hash(i,82)*1.3);if(!free(p.x,p.z,.5))continue;const a=hash(i,83)*6.28;DECKP.push([p.x,yD,p.z,a]);DECK.ob.push([p.x,p.z,.3]);if(hash(i,84)<.6){const x=p.x+Math.sin(a)*-.9,z=p.z+Math.cos(a)*-.9;if(free(x,z,.4)){DECKP.push([x,yD,z,a+Math.PI]);DECK.ob.push([x,z,.3])}}}}
// uşaq parkı: terasın qərb hissəsinin qarşısında, qar üstündə; hasarı qırmızı setka
{const p=dk(7.6,0),a=p.a,ca=Math.cos(a),sa=Math.sin(a),Wd=11,Dp=7,cr=(x,z)=>[[-Wd/2,-Dp/2],[Wd/2,-Dp/2],[Wd/2,Dp/2],[-Wd/2,Dp/2]].map(([u,v])=>[x+u*ca-v*sa,z+u*sa+v*ca]),lfd=(x,z)=>{let d=1e9;for(const l of LF){const P=l.l.p;for(let i=0;i<P.length-1&&i<6;i++){const vx=P[i+1][0]-P[i][0],vz=P[i+1][1]-P[i][1],t=clamp(((x-P[i][0])*vx+(z-P[i][1])*vz)/(vx*vx+vz*vz||1),0,1);d=Math.min(d,Math.hypot(x-P[i][0]-vx*t,z-P[i][1]-vz*t))}}return d},
okK=(x,z)=>[...cr(x,z),[x,z]].every(c=>dist(...c)>13.6&&lfd(...c)>8&&!inPl(PAD.P,...c)&&!HO.some(h=>h.sk!='zirve'&&Math.hypot(h.x-c[0],h.z-c[1])<h.r+3)&&!DECK.gates.some(g=>{const u=(c[0]-g.x)*g.nx+(c[1]-g.z)*g.nz,v=Math.abs((c[0]-g.x)*g.tx+(c[1]-g.z)*g.tz);return u>-1&&u<7&&v<3.2}));
const tg=Z(-40,18);let q=null,bd=1e9;for(let i=-30;i<=30;i++)for(let j=-30;j<=30;j++){const x=tg[0]+i,z=tg[1]+j,d=Math.hypot(i,j);if(d<bd&&okK(x,z)){bd=d;q={x,z}}}
if(q){const Q=(u,v)=>[q.x+u*ca-v*sa,q.z+u*sa+v*ca],C=cr(q.x,q.z);{DECK.kids=C;C.forEach((c,i)=>{const d=C[(i+1)%4];if(i==0){const g0=[lerp(c[0],d[0],.42),lerp(c[1],d[1],.42)],g1=[lerp(c[0],d[0],.56),lerp(c[1],d[1],.56)];TERF.push([...c,...g0,1.05],[...g1,...d,1.05])}else TERF.push([...c,...d,1.05]);const n=Math.round(Math.hypot(d[0]-c[0],d[1]-c[1])/2.4);for(let j=0;j<n;j++){const x=lerp(c[0],d[0],j/n),z=lerp(c[1],d[1],j/n);BX.push([cyl(.03,.03,1.3,6),0xd81e2c,mx(x,base(x,z)+.6,z)])}});
const col=[0xf2c230,0x1565d8,0xd81e2c,0x2f9e55,0xff7a1a];{const[x,z]=Q(1.5,.5),y=base(x,z);BX.push([cyl(.5,.6,.5,12),0x1565d8,mx(x,y+.25,z)],[cyl(.1,.1,1.5,8),0x1565d8,mx(x,y+1.1,z)],[cyl(.16,.16,.16,10),0xf2c230,mx(x,y+1.9,z)]);for(let k=0;k<4;k++){const b=k*Math.PI/2+.4,tx=x+Math.cos(b)*2.4,tz=z+Math.sin(b)*2.4;BX.push([box(2.4,.06,.06),0xf2c230,mx(x+Math.cos(b)*1.2,y+1.55,z+Math.sin(b)*1.2,0,-b,-.28)],[new T.TorusGeometry(.42,.17,8,16),col[k],mx(tx,base(tx,tz)+.18,tz,Math.PI/2,0,0)])}}
for(let i=0;i<16;i++){const[x,z]=Q((hash(i,61)-.5)*(Wd-1.6),(hash(i,62)-.5)*(Dp-1.6)),y=base(x,z),c=col[i%5];if(Math.hypot(x-Q(1.5,.5)[0],z-Q(1.5,.5)[1])<3.2)continue;if(i%3==0)BX.push([box(.55,.55,.55),c,mx(x,y+.27,z,0,hash(i,63)*3,0)]);else if(i%3==1)BX.push([cyl(.28,.28,.62,12),c,mx(x,y+.31,z)]);else BX.push([new T.TorusGeometry(.42,.17,8,16),c,mx(x,y+.18,z,Math.PI/2,0,0)])}
{const[x,z]=Q(-Wd/2+1,-Dp/2-.7),y=base(x,z);for(const e of[-1,1])BX.push([cyl(.04,.04,2.3,6),0x8a9098,mx(x+ca*e*1.3,y+1.15,z+sa*e*1.3)]);BX.push([box(2.8,.6,.05),0xf2c230,mx(x,y+2,z,0,-a,0)]);SG.push({L:3.4,x,z,nx:sa,nz:-ca,y:y+2,n:'Uşaq parkı',c:'#0b2a6f',k:.3,off:.04,em:0})}}}}
}
{const n=1024,a=new Uint8Array(n*n),st=(x,z,r,k)=>{const cx=(x+OX)/(2*OX)*n,cz=(z+OZ)/(2*OZ)*n,rx=Math.max(1.2,r/(2*OX)*n),rz=Math.max(1.2,r/(2*OZ)*n);for(let j=Math.max(0,Math.floor(cz-rz));j<=Math.min(n-1,Math.ceil(cz+rz));j++)for(let i=Math.max(0,Math.floor(cx-rx));i<=Math.min(n-1,Math.ceil(cx+rx));i++){const d=Math.hypot((i+.5-cx)/rx,(j+.5-cz)/rz);if(d<1){const v=255*k*(1-d*d);if(v>a[j*n+i])a[j*n+i]=v}}};
for(const l of LF){st(...l.l.p[0],28,.95);st(...l.l.p.at(-1),24,.85)}
for(const h of HO)for(let i=0;i<h.p.length;i++){const p=h.p[i],q=h.p[(i+1)%h.p.length],m=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/6));for(let k=0;k<m;k++)st(lerp(p[0],q[0],k/m),lerp(p[1],q[1],k/m),h.sk=='kiosk'?10:14,.8)}
if(DECK){for(const g of DECK.gates)st(g.x+g.nx*5,g.z+g.nz*5,13,1);for(const q of DECK.OUT)st(q[0],q[1],11,.8)}
const t=new T.DataTexture(a,n,n,T.RedFormat,T.UnsignedByteType);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;WRU.value=t}
// xəritə lövhəsi
if(0){const[x,z]=Z(-40,16),y=base(x,z);BX.push([box(.14,2.6,.14),0x6b4a30,mx(x-1.6,y+1.3,z)],[box(.14,2.6,.14),0x6b4a30,mx(x+1.6,y+1.3,z)],[box(3.2,1.9,.08),0xe9eef4,mx(x,y+1.6,z)],[box(3.5,.14,.5),0x6b4a30,mx(x,y+2.65,z)],[box(3.6,.08,.6),0xf4f7fb,mx(x,y+2.76,z)])}}}
const geo=(P,N,U,C)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));if(U)g.setAttribute('uv',new T.Float32BufferAttribute(U,2));if(C)g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g};
const furn=()=>{if(!window.FURN)return;const U=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};FURN.forEach((d,i)=>{const L=FUR[i];if(!L.length)return;const g=new T.BufferGeometry(),p=U(d.p,Int16Array),u=U(d.u,Int16Array);g.setAttribute('position',new T.BufferAttribute(Float32Array.from(p,v=>v/1e4),3));g.setAttribute('normal',new T.BufferAttribute(U(d.n,Int8Array),3,true));g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(u,v=>v/8192),2));g.setIndex(new T.BufferAttribute(U(d.i,Uint16Array),1));
const t=TXL.load('tex/f_'+(i?'table':'chair')+'_d.webp');t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;const m=new T.MeshStandardMaterial({map:t,roughness:.62,envMapIntensity:.8}),q=new T.InstancedMesh(g,m,L.length);L.forEach((M,j)=>{q.setMatrixAt(j,M);const s=.86+.28*hs2(j,i+3);q.setColorAt(j,new T.Color(s,s*.99,s*.97))});q.castShadow=q.receiveShadow=true;q.computeBoundingSphere();scene.add(q);FUR[i]=q})};furn();
window.BLDN=0;for(const[m,b]of BK){if(!b.P.length)continue;const q=new T.Mesh(geo(b.P,b.N,b.U,b.C),m);q.castShadow=m!=GB&&m!=ICM;if(m==ICM)q.renderOrder=4;q.receiveShadow=m!=GB;if(m==GB)q.renderOrder=3;scene.add(q);BLDN+=b.P.length/9}
if(BX.length){const q=new T.Mesh(merge(BX),vm({roughness:.75}));q.castShadow=q.receiveShadow=true;scene.add(q)}
const BX0=BX.length,GRL=[],GRQ=[],GRT=t=>{const m=new T.MeshBasicMaterial(t?{map:t}:{color:0x22ff66});GRL.push(m);return m},GRH=t=>{const m=new T.MeshBasicMaterial({map:t,color:0x18e060,transparent:true,depthWrite:false,blending:T.AdditiveBlending});GRQ.push(m);return m};let LBM=null;
// ---- Kafe zalları: Galateya (ağ örtüklü dəyirmi masalar, qara stullar, krem silindr lampalar, taxta panel) və Badam Café (tünd piştaxta, samovar, kruasan) ----
if(HALL.length){const ZV=HO.find(h=>h.sk=='zirve'),TAU=Math.PI*2,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),IB=[],LB=[],GB_=[],GS=[],lm=(c,o)=>{const m=c.isTexture?new T.MeshStandardMaterial({map:c,roughness:.6,envMapIntensity:.5,...o}):vm({roughness:.62,envMapIntensity:.5});m.onBeforeCompile=s=>{s.uniforms.iL=HLT;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float iL;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.93,.82)*iL;')};m.customProgramCacheKey=()=>'hall'+(c.isTexture?1:0);return m},
pic=(g,x,y,w,h,s)=>{g.fillStyle='#2a1d14';g.fillRect(x-5,y-5,w+10,h+10);g.fillStyle='#f3eee2';g.fillRect(x,y,w,h);const c=g.createLinearGradient(x,y,x,y+h);c.addColorStop(0,['#7fb0dc','#e9b872','#86a9c7'][s%3]);c.addColorStop(1,'#eef3f8');g.fillStyle=c;g.fillRect(x+7,y+7,w-14,h-14);g.fillStyle=['#5d7388','#8a5638','#3f5f57'][s%3];g.beginPath();g.moveTo(x+7,y+h-7);for(let k=0;k<=6;k++)g.lineTo(x+7+(w-14)*k/6,y+h-10-hash(s,k)*(h-24)*(k%2?.85:.35));g.lineTo(x+w-7,y+h-7);g.fill()};
HALL.forEach((H,hi)=>{const{f,L,D,yD,ang,door}=H,d0=1.24,P=(s,y,d)=>{const q=H.at(s,d);return[q[0],yD+y,q[1]]},put=(g,c,s,y,d,ry=0,rx=0,rz=0)=>IB.push([g,c,mx(...P(s,y,d),rx,-ang+ry,rz)]),lit=(g,c,s,y,d,ry=0)=>LB.push([g,c,mx(...P(s,y,d),0,-ang+ry,0)]),cH=3.62,gal=hi==1,sh=[];
// bir müstəvi: tekstur və ölçü
const pl=(tx,w,h,s,y,d,ry,rx=0,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),lm(tx,o));m.position.set(...P(s,y,d));m.rotation.order='YXZ';m.rotation.set(rx,-ang+ry,0);m.receiveShadow=true;scene.add(m);return m};
// masa, stul, adam
const chair=(s,d,a)=>{const c=Math.cos(a),n=Math.sin(a),M=(g,cl,u,y,v,rx=0)=>put(g,cl,s+u*c+v*n,y,d-u*n*-1*-1+v*c,-a*-1,rx);const wood=gal?0x1d1a19:0x6b4428,seat=gal?0xf2e9d6:0xc9a877;
const g=(gm,cl,u,y,v)=>{const S=s+u*c-v*n,Dd=d+u*n+v*c;put(gm,cl,S,y,Dd,a)};g(box(.42,.035,.42),wood,0,.44,0);g(rbox(.4,.05,.4,7,5),seat,0,.475,0);for(const x of[-.18,.18]){g(box(.034,.44,.034),wood,x,.22,-.18);g(box(.034,.95,.034),wood,x,.475,.19)}for(const y of[.62,.74,.86])g(box(.34,.045,.02),wood,0,y,.19);g(box(.4,.07,.03),wood,0,.94,.19)};
const table=(s,d,sd,n=4,ro=.785)=>{if(gal){put(cyl(.5,.5,.03,28),0xfbfaf6,s,.75,d);put(new T.CylinderGeometry(.505,.56,.46,28,1,true),0xf4f2ec,s,.53,d);put(cyl(.05,.05,.4,8),0x1d1a19,s,.2,d);put(cyl(.26,.28,.03,16),0x1d1a19,s,.02,d);put(cyl(.05,.065,.02,12),0xf6f2e8,s,.775,d);put(cyl(.012,.012,.2,6),0xf6f2e8,s,.87,d);lit(new T.CylinderGeometry(.06,.1,.13,16),0xfff0d2,s,1.0,d)}else{put(cyl(.4,.4,.035,24),0x7a4a2b,s,.74,d);put(cyl(.03,.03,.72,8),0x22252a,s,.37,d);put(cyl(.24,.26,.025,16),0x22252a,s,.015,d);put(cyl(.03,.03,.09,8),0x2c5a34,s,.8,d);put(new T.SphereGeometry(.06,8,6),0x3f8a4a,s,.88,d)}
for(let k=0;k<n;k++){const a=ro+k*Math.PI*2/n,x=Math.sin(a),z=Math.cos(a),R=gal?.82:.74,cs=s+x*R,cd=d+z*R;chair(cs,cd,-a);const ts=s+x*.3,td=d+z*.3;if(gal){put(cyl(.12,.09,.014,18),0xffffff,ts,.775,td);put(new T.ConeGeometry(.05,.13,4),0x2456b8,ts,.845,td);put(cyl(.025,.018,.1,10),0xe9f1f6,ts+z*.15,.82,td-x*.15)}
if(hash(sd,k+3)<(coarse?.3:.5)){const w=P(cs,0,cd),dx=(f.ex*x-f.nx*z),dz=(f.ez*x-f.nz*z);CAFE.push([w[0]-dx*.3,yD,w[2]-dz*.3,Math.atan2(dx,dz),hash(sd,k)<.5?0:1]);put(cyl(.04,.03,.08,12),0xf8f5ee,ts-z*.13,.81,td+x*.13);put(cyl(.034,.034,.004,12),0x3a1d0c,ts-z*.13,.846,td+x*.13)}}
sh.push([s,d,gal?1.25:1.05]);H.ob.push([s,d,gal?.98:.88])};
// döşəmə, tavan, divarlar
const W=L-.24,Dp=D-d0+.12;if(gal)for(const[s,d]of[[2.4,4.2],[9.9,4.2],[2.4,7.1],[6.1,7.1],[9.7,7.1]])table(s,d,s*7+d*3|0);else for(const[s,d]of[[2.2,3.9],[12.8,3.9],[2.3,6.5],[4.9,5.3]])table(s,d,s*7+d*5|0,3,.5);
const ctr=gal?{s:8.4,d:9.35,w:4.6}:{s:9.6,d:6.7,w:6.6};H.ctr=[ctr.s-(gal?.9:1.5),ctr.d-.85];
const fl=txt(1024,Math.round(1024*Dp/W),(g,w0,h)=>{const k=w0/W;for(let y=0,j=0;y<Dp;y+=.14,j++){const t=hash(j,hi+7);g.fillStyle=gal?`rgb(${182+t*30|0},${118+t*24|0},${78+t*20|0})`:`rgb(${150+t*28|0},${108+t*22|0},${76+t*18|0})`;g.fillRect(0,y*k,w0,.14*k+1);for(let i=0;i<20;i++){g.fillStyle=hash(j,i)<.5?'rgba(255,226,190,.08)':'rgba(40,18,6,.09)';g.fillRect(hash(i,j+3)*w0,(y+hash(i,j+5)*.12)*k,40+hash(i,j)*160,1.2)}g.fillStyle='rgba(36,16,6,.55)';g.fillRect(0,y*k,w0,1.4);g.fillRect(hash(j,9)*w0,y*k,1.4,.14*k)}
const bl=(s,d,r,a)=>{const x=(s-.12)*k,y=(d-d0+.0)*k,c=g.createRadialGradient(x,y,0,x,y,r*k);c.addColorStop(0,`rgba(18,8,3,${a})`);c.addColorStop(.55,`rgba(18,8,3,${a*.55})`);c.addColorStop(1,'rgba(18,8,3,0)');g.fillStyle=c;g.fillRect(x-r*k,y-r*k,2*r*k,2*r*k)};for(const q of sh)bl(q[0],q[1],q[2]*1.15,.62);
const e=(x,y,w,h,x1,y1)=>{const c=g.createLinearGradient(x,y,x1,y1);c.addColorStop(0,'rgba(18,8,3,.45)');c.addColorStop(1,'rgba(18,8,3,0)');g.fillStyle=c;g.fillRect(Math.min(x,x1)-(w>h?0:0),Math.min(y,y1),w,h)};e(0,0,.5*k,h,.5*k,0);e(w0,0,.5*k,h,w0-.5*k,0);e(0,h,w0,.5*k,0,h-.5*k);g.fillStyle='rgba(18,8,3,.5)';g.fillRect((ctr.s-ctr.w/2-.12)*k,(ctr.d-.42-d0)*k,ctr.w*k,.2*k)});
fl.anisotropy=8;{const m=pl(fl,W,Dp,L/2,.004,d0-.12+Dp/2,0,-Math.PI/2,{roughness:.42,envMapIntensity:.7});m.rotation.set(-Math.PI/2,-ang+Math.PI,0,'YXZ');fl.wrapS=T.RepeatWrapping;fl.repeat.x=-1;fl.offset.x=1;fl.flipY=true}
const cl=txt(512,512,(g,w,h)=>{g.fillStyle='#f4ecdc';g.fillRect(0,0,w,h);g.strokeStyle='rgba(150,120,80,.28)';g.lineWidth=2;for(let k=0;k<=8;k++){g.strokeRect(k*w/8,0,.1,h);g.strokeRect(0,k*h/8,w,.1)}const c=g.createRadialGradient(w/2,h/2,40,w/2,h/2,w*.75);c.addColorStop(0,'rgba(255,240,210,.7)');c.addColorStop(1,'rgba(120,90,60,.25)');g.fillStyle=c;g.fillRect(0,0,w,h)});pl(cl,W,Dp,L/2,cH,d0-.12+Dp/2,0,Math.PI/2);
const wt=(w,sd,bar)=>txt(1024,Math.round(1024*cH/w),(g,w0,h)=>{const k=w0/w;if(gal){const c=g.createLinearGradient(0,0,0,h);c.addColorStop(0,'#fbf1dc');c.addColorStop(1,'#e6d3b2');g.fillStyle=c;g.fillRect(0,0,w0,h);for(let x=0,j=0;x<w;x+=.42,j++){const t=hash(j,sd);g.fillStyle=`rgb(${138+t*26|0},${92+t*18|0},${58+t*14|0})`;g.fillRect(x*k,(cH-2.05)*k,.42*k,2.05*k);g.fillStyle='rgba(40,20,8,.5)';g.fillRect(x*k,(cH-2.05)*k,2,2.05*k);g.fillStyle='rgba(255,225,180,.10)';g.fillRect((x+.05)*k,(cH-1.95)*k,.3*k,1.8*k)}g.fillStyle='#5a3820';g.fillRect(0,(cH-2.12)*k,w0,.08*k);if(!bar)for(let x=.7,j=0;x<w-.7;x+=1.15,j++)pic(g,x*k,(cH-1.88)*k+hash(j,sd)*.1*k,(.42+hash(j,3)*.2)*k,(.5+hash(j,5)*.16)*k,j+sd)}
else{g.fillStyle='#e9dcc6';g.fillRect(0,0,w0,h);for(let y=0;y<cH;y+=.12)for(let x=0,o=(y/.12|0)%2*.13;x<w+.3;x+=.26){const t=hash(x*9|0,y*30|0);g.fillStyle=`rgb(${206+t*26|0},${186+t*24|0},${160+t*22|0})`;g.fillRect((x-o)*k+1,y*k+1,.26*k-2,.12*k-2)}if(!bar)for(let x=1,j=0;x<w-1;x+=1.7,j++)pic(g,x*k,(cH-2.2)*k,.75*k,.6*k,j+sd)}
if(bar){// arxa rəflər: butulkalar, fincanlar, menyu lövhələri
g.fillStyle=gal?'#2a1c13':'#2b1d14';g.fillRect((w/2-ctr.w/2)*k,(cH-2.9)*k,ctr.w*k,2.9*k);for(let r=0;r<3;r++){const y=(cH-1.35-r*.42)*k;const c=g.createLinearGradient(0,y-.4*k,0,y);c.addColorStop(0,'rgba(255,205,130,.15)');c.addColorStop(1,'rgba(255,214,150,.75)');g.fillStyle=c;g.fillRect((w/2-ctr.w/2+.1)*k,y-.4*k,(ctr.w*(gal?1:.42)-.2)*k,.4*k);g.fillStyle='#c79a62';g.fillRect((w/2-ctr.w/2+.1)*k,y,(ctr.w*(gal?1:.42)-.2)*k,.035*k);for(let x=.18,j=0;x<ctr.w*(gal?1:.42)-.3;x+=.115,j++){const q=hash(j,r+sd),X=(w/2-ctr.w/2+.1+x)*k;if(gal||r==2){g.fillStyle=['#2f6b3a','#7a2413','#c98a2c','#dfe7ea','#1d2a44'][q*5|0];g.fillRect(X,y-(.2+q*.08)*k,.06*k,(.2+q*.08)*k);g.fillRect(X+.018*k,y-(.31+q*.05)*k,.024*k,.14*k);g.fillStyle='#f3ead4';g.fillRect(X,y-.13*k,.06*k,.06*k)}else{g.fillStyle=q<.6?'#fbf8f1':'#c9a06a';g.fillRect(X,y-.09*k,.08*k,.09*k)}}}
if(!gal){const M=[['KOFE','Espresso','Amerikano','Kapuçino','Latte'],['İSTİ','Çay','İsti şokolad','Qlintveyn','Mokko'],['ŞİRNİ','Kruasan','Çizkeyk','Badambura','Keks']];M.forEach((m,j)=>{const x=(w/2-ctr.w/2+ctr.w*.45+j*1.18)*k;g.fillStyle='#15120f';g.fillRect(x,(cH-2.8)*k,1.1*k,1.25*k);g.fillStyle='#f2c667';g.font=FT+(.17*k|0)+FF;g.textBaseline='top';g.fillText(m[0],x+.1*k,(cH-2.72)*k);g.fillStyle='#fff';g.font=FT+(.13*k|0)+FF;m.slice(1).forEach((t,i)=>g.fillText(t,x+.1*k,(cH-2.46+i*.21)*k))})}}
const c=g.createLinearGradient(0,0,0,h);c.addColorStop(0,'rgba(255,226,170,.22)');c.addColorStop(.5,'rgba(0,0,0,0)');c.addColorStop(1,'rgba(30,14,4,.3)');g.fillStyle=c;g.fillRect(0,0,w0,h)});
// arxa divar piştaxtanın mərkəzinə görə çəkilir
{const w=W,off=ctr.s-L/2;const t=wt(w,3+hi,1);t.wrapS=T.RepeatWrapping;const m=pl(t,w,cH,L/2,cH/2,D,Math.PI*0);m.rotation.y=-ang+Math.PI*(0);t.offset.x=off/w;m.rotation.y=-ang+Math.PI;{const g=m.geometry.attributes.uv;t.needsUpdate=true}m.material.side=T.DoubleSide}
for(const[s,ry]of[[.12,Math.PI/2],[L-.12,-Math.PI/2]]){const m=pl(wt(Dp,11+hi+(s>1?5:0),0),Dp,cH,s,cH/2,d0-.12+Dp/2,0);m.rotation.y=-ang+(s>1?1:-1)*Math.PI/2;m.material.side=T.DoubleSide}
// fasadın iç üzü: sütunlar, üst tir, vitrin çərçivələri, açıq qapı
for(let k=0;k<=H.u;k++){const s=.2+k*H.bw,g=(H.bw-H.w)/2,a=k==0?.0:s-g,b=k==H.u?L:s+g;put(box(b-a,cH,.16),gal?0xf0e4cc:0xe2d2b8,(a+b)/2,cH/2,d0+.02)}put(box(L,.3,.16),gal?0xf0e4cc:0xe2d2b8,L/2,cH-.1,d0+.02);
for(let k=0;k<H.u;k++){const a=.2+k*H.bw+(H.bw-H.w)/2,b=a+H.w,FRM=0x1b1d21,dr=k==H.dk;put(box(H.w,.07,.09),FRM,(a+b)/2,3.42,1.18);put(box(H.w,.06,.08),FRM,(a+b)/2,2.5,1.18);for(let j=0;j<=4;j++){const s=lerp(a,b,j/4);if(dr&&j==2)continue;put(box(.055,3.4,.08),FRM,s,1.72,1.18)}if(!dr)put(box(H.w,.1,.09),FRM,(a+b)/2,.06,1.18);
for(let j=0;j<4;j++){const s=lerp(a,b,(j+.5)/4);if(!dr||j==0||j==3)GS.push([new T.PlaneGeometry(H.w/4-.05,2.42),0xffffff,mx(...P(s,1.28,1.18),0,-ang,0)]);GS.push([new T.PlaneGeometry(H.w/4-.05,.86),0xffffff,mx(...P(s,2.96,1.18),0,-ang,0)])}
if(dr){for(const e of[-1,1]){const s=(a+b)/2+e*(H.w/4+.0);// yaşıl işıqlı çərçivə
GB_.push([box(.05,2.5,.05),0xffffff,mx(...P(s-e*.045,1.25,1.1),0,-ang,0)])}GB_.push([box(H.w/2,.05,.05),0xffffff,mx(...P((a+b)/2,2.45,1.1),0,-ang,0)])}}
{const s=door,t=txt(512,128,(g,w,h)=>{g.fillStyle='#04240f';g.fillRect(0,0,w,h);g.strokeStyle='#5dff9a';g.lineWidth=8;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#8dffb8';g.font=FT+76+FF;g.textBaseline='middle';g.textAlign='center';g.fillText('GİRİŞ',w*.42,h/2+5);g.beginPath();g.moveTo(w*.76,h*.3);g.lineTo(w*.9,h*.3);g.lineTo(w*.83,h*.78);g.fill()});const m=new T.Mesh(new T.PlaneGeometry(1.5,.375),GRT(t));m.position.set(...P(s,2.78,1.05));m.rotation.y=-ang+Math.PI*0;const n=Math.atan2(f.nx,f.nz);m.rotation.y=n;scene.add(m);DECK.ob.length;
const hl=txt(128,128,(g,w)=>{const c=g.createRadialGradient(64,64,2,64,64,63);c.addColorStop(0,'rgba(255,255,255,1)');c.addColorStop(.4,'rgba(255,255,255,.35)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,w,w)});const q=new T.Mesh(new T.PlaneGeometry(3.6,2.6),GRH(hl));q.rotation.set(-Math.PI/2,n,0,'YXZ');q.position.set(...P(s,.02,-.1));q.renderOrder=12;scene.add(q)}
// lampalar
if(gal){for(const d of[4.2,7.1,9.9])for(const s of[2.4,6.15,9.9]){put(cyl(.006,.006,.62,5),0x1d1a19,s,cH-.31,d);lit(new T.CylinderGeometry(.42,.42,.3,30,1,true),0xffedcb,s,2.86,d);lit(cyl(.41,.41,.01,30),0xfffaf0,s,2.73,d);put(new T.TorusGeometry(.42,.012,5,30),0xb99a62,s,2.71,d,0,Math.PI/2)}
// divan guşəsi, taxta dilimli sütun, güldanlar
for(const d of[9.3,10.3]){}for(const[s,d,ry]of[[1.35,9.9,Math.PI/2]]){put(rbox(2.4,.42,.85,7,8),0xf3ead9,s-.55,.24,d,ry);put(rbox(2.4,.6,.22,7,8),0xf3ead9,s-.9,.62,d,ry);for(const e of[-1,1])put(rbox(.22,.62,.85,7,8),0xf3ead9,s-.55,.33,d+e*1.12,ry);for(const e of[-.6,.1,.65])put(rbox(.4,.36,.14,7,7),e<0?0x2456b8:0xd9b98a,s-.72,.58,d+e,ry,-.2);put(rbox(.6,.06,1,7,4),0x1d1a19,s+.75,.38,d);put(box(.45,.35,.8),0x2a1d14,s+.75,.18,d);H.ob.push([s-.3,d-.6,.75],[s-.3,d+.6,.75],[s+.75,d,.6])}
for(let k=0;k<14;k++){const a=k/14*TAU;put(box(.06,cH,.05),0x9a6a42,4.6+Math.cos(a)*.3,cH/2,9.6+Math.sin(a)*.3,-a+Math.PI/2)}H.ob.push([4.6,9.6,.42])}
else{for(const s of[7,8.7,10.4,12.1]){put(cyl(.006,.006,1.1,5),0x22252a,s,cH-.55,6.55);put(new T.CylinderGeometry(.05,.17,.18,18,1,true),0x22252a,s,2.52,6.55);lit(new T.SphereGeometry(.075,12,8),0xffe2ae,s,2.43,6.55)}for(const[s,d]of[[2.2,3.9],[12.8,3.9],[2.3,6.5],[4.9,5.3]]){put(cyl(.006,.006,1,5),0x22252a,s,cH-.5,d);lit(new T.SphereGeometry(.16,16,12),0xffe9c2,s,2.55,d)}
for(const d of[3.2,5.2,7.4])lit(box(W-1.2,.03,.06),0xfff3dd,L/2,cH-.03,d)}
// güldanlar
for(const[s,d,h]of gal?[[.75,2.1,1.5],[L-.75,2.1,1.7],[L-.75,5.7,1.3]]:[[.75,2.1,1.6],[L-.75,2.1,1.4],[.75,8.9,1.7]]){put(new T.CylinderGeometry(.24,.17,.44,16),0xf4f1ea,s,.22,d);put(cyl(.21,.21,.02,14),0x3a2718,s,.43,d);for(let k=0;k<16;k++){const a=k*2.4,t=.25+hash(k,s*9|0)*.75,g=new T.PlaneGeometry(.11,h*.62,1,5),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)/(h*.62)+.5;p.setX(i,p.getX(i)*Math.sin(Math.PI*Math.min(1,v*.92+.06))*1.25);p.setZ(i,v*v*h*.42*t);p.setY(i,v*h*.62*(1-.25*t*v))}g.computeVertexNormals();const g2=g.clone();const ix=g2.index.array;for(let i=0;i<ix.length;i+=3){const q=ix[i];ix[i]=ix[i+1];ix[i+1]=q}g2.computeVertexNormals();for(const e of[g,g2])IB.push([e,k%3?0x3c7d3f:0x2b6233,mx(...P(s,.42,d),0,a,0)])}H.ob.push([s,d,.34])}
// piştaxta
{const{s,d,w}=ctr,tp=gal?0x241a14:0x2c1d14;put(box(w,1.02,.62),gal?0x6d4529:0x4a2f1d,s,.51,d);for(let x=-w/2+.1;x<w/2;x+=.2)put(box(.16,.92,.02),gal?0x855636:0x5d3c26,s+x,.5,d-.32);put(rbox(w+.12,.06,.76,14,6),tp,s,1.05,d-.02);lit(box(w-.1,.02,.02),0xffd79a,s,1.0,d-.345);put(box(w,.1,.02),0x14110f,s,.06,d-.33);
for(let x=-w/2+.35;x<w/2;x+=.7)H.ob.push([s+x,d,.52]);
// kofe aparatı, dəyirman, stəkanlar
const cs=s-w/2+.75;put(rbox(.82,.4,.46,10,8),0xc3c8ce,cs,1.29,d+.08);put(box(.74,.07,.36),0x2a2d32,cs,1.12,d-.02);put(box(.8,.03,.44),0x8d949c,cs,1.505,d+.08);for(const e of[-.2,.2]){put(cyl(.035,.03,.07,12),0x3b3f45,cs+e,1.27,d-.18);put(box(.03,.025,.16),0x1c1e22,cs+e,1.25,d-.28);put(cyl(.032,.026,.05,12),0xfbf8f1,cs+e,1.17,d-.16)}for(let k=0;k<5;k++)put(cyl(.034,.028,.055,10),0xfbf8f1,cs-.28+k*.14,1.545,d+.05);
put(cyl(.07,.09,.3,14),0x22252a,cs+.62,1.23,d+.05);put(new T.CylinderGeometry(.1,.055,.18,14),0x6b4a30,cs+.62,1.47,d+.05);
for(let k=0;k<3;k++)for(let j=0;j<4-k;j++)put(new T.CylinderGeometry(.041,.032,.11,12),k%2?0xe8dcc6:0x1d1713,cs+.95+k*.1,1.13+j*.045,d+.12);
if(!gal){// samovar, vitrin, kruasanlar
const ss_=s+w/2-.5,G=0xc9983c;put(cyl(.1,.12,.05,16),G,ss_,1.1,d);put(cyl(.05,.06,.07,12),G,ss_,1.16,d);{const g=new T.LatheGeometry([[.05,0],[.13,.05],[.17,.15],[.165,.27],[.12,.36],[.08,.39]].map(q=>new T.Vector2(...q)),20);put(g,G,ss_,1.19,d)}put(cyl(.05,.075,.05,14),G,ss_,1.6,d);put(new T.SphereGeometry(.07,14,10),0xf6f2e8,ss_,1.68,d);put(cyl(.012,.012,.12,6),G,ss_,1.29,d-.2,0,Math.PI/2);for(const e of[-1,1])put(new T.TorusGeometry(.045,.01,5,12),G,ss_+e*.19,1.42,d);
const vs=s+.75;put(box(1.7,.03,.5),0xe9e2d4,vs,1.1,d);put(box(1.7,.02,.44),0xf4efe4,vs,1.3,d+.02);for(let r=0;r<2;r++)for(let k=0;k<8;k++){const x=vs-.72+k*.205,y=r?1.33:1.14,z=d-.08+(k%2)*.13;if(k%4==3)put(cyl(.05,.05,.05,14),0x5a2f1a,x,y,z);else{const g=new T.TorusGeometry(.05,.026,6,12,3.6);g.rotateX(Math.PI/2);put(g,k%3?0xd08a3a:0xbd7430,x,y+.01,z,k)}}lit(box(1.6,.015,.03),0xfff0cc,vs,1.49,d-.18);for(const e of[-1,1])put(box(.02,.42,.5),0x22252a,vs+e*.86,1.3,d);put(box(1.74,.02,.5),0x22252a,vs,1.51,d);GS.push([new T.PlaneGeometry(1.7,.4),0xffffff,mx(...P(vs,1.3,d-.25),0,-ang+Math.PI,0)])}
// barista
{const q=P(ctr.s-(gal?.3:-.35)-.7,0,d+.72);H.bar=[q[0],yD,q[2],Math.atan2(-f.nx,-f.nz)]}}
// gecə işığı üçün lampalar
H.lamps=[[L*.28,4.6],[L*.72,4.6],[L*.5,8]].map(q=>P(q[0],2.7,q[1]))});
// asma lampalar: fasaddan çöl dirəklərə qövs xətlər
{const N_=DECK.IN.length,bul=[],pt=[];for(let k=0;k<N_-1;k++){const L=Math.hypot(DECK.OUT[k+1][0]-DECK.OUT[k][0],DECK.OUT[k+1][1]-DECK.OUT[k][1]),n=Math.max(1,Math.round(L/8.5));for(let j=0;j<n;j++){const t=(j+.5)/n,a=[lerp(DECK.IN[k][0],DECK.IN[k+1][0],t),lerp(DECK.IN[k][1],DECK.IN[k+1][1],t)],b=[lerp(DECK.OUT[k][0],DECK.OUT[k+1][0],t),lerp(DECK.OUT[k][1],DECK.OUT[k+1][1],t)];if(DECK.gates.some(g=>Math.hypot(g.x-b[0],g.z-b[1])<g.w/2+.5)||DECK.zd.some(h=>Math.hypot(h.x-a[0],h.z-a[1])<h.r+3||Math.hypot(h.x-b[0],h.z-b[1])<h.r+2))continue;const e=.985;pt.push([a,b.map((v,i)=>lerp(a[i],v,e))])}}
for(const[a,b]of pt){const D=Math.hypot(b[0]-a[0],b[1]-a[1]),y0=DECK.yD+3.78,y1=DECK.yD+3.5,yy=t=>lerp(y0,y1,t)-.62*4*t*(1-t),n=Math.round(D/.62);BX.push([cyl(.05,.06,3.6,8),0x3a2718,mx(b[0],DECK.yD+1.8,b[1])]);let p=null;for(let i=0;i<=n;i++){const t=i/n,q=[lerp(a[0],b[0],t),yy(t),lerp(a[1],b[1],t)];if(p){const l=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]),g=cyl(.008,.008,l,4);g.rotateX(Math.PI/2);const m=new T.Matrix4().lookAt(V3(...q),V3(...p),V3(0,1,0)).setPosition((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2);BX.push([g,0x17181b,m])}p=q;if(i>0&&i<n){LB.push([new T.SphereGeometry(.045,8,6),0xffd58c,mx(q[0],q[1]-.07,q[2])]);BX.push([cyl(.016,.02,.05,6),0x17181b,mx(q[0],q[1]-.02,q[2])])}}bul.push([(a[0]+b[0])/2,yy(.5)-.1,(a[1]+b[1])/2])}DECK.bul=bul}
// fasad boyu sayvanın altında işıq zolağı
{const n=ZV.p.length;ZV.p.forEach((q,i)=>{if(i<10||i>17)return;const f=Fr(q,ZV.p[(i+1)%n]),a=Math.atan2(f.ez,f.ex);const c=fp(f,f.L/2,DECK.yD+3.86,-.72);LB.push([box(f.L-.6,.03,.09),0xffe8c0,mx(...c,0,-a,0)])})}
// giriş qapılarında (setkanın arasında) yaşıl zolaqlar
for(const g of DECK.gates)for(const e of[-1,1]){const x=g.x+g.tx*e*g.w/2,z=g.z+g.tz*e*g.w/2;GB_.push([box(.05,1.5,.05),0xffffff,mx(x+g.nx*.09,DECK.yD+.95,z+g.nz*.09,0,-Math.atan2(g.tz,g.tx),0)],[new T.SphereGeometry(.09,12,8),0xffffff,mx(x,DECK.yD+1.84,z)])}
for(const[l,m,s]of[[IB,lm(0),1],[LB,new T.MeshBasicMaterial({vertexColors:true}),0],[GB_,GRT(null),0]]){const q=new T.Mesh(merge(l),m);if(s)q.castShadow=q.receiveShadow=true;else if(l==LB)LBM=m;scene.add(q)}
{const q=new T.Mesh(merge(GS),new T.MeshStandardMaterial({color:0xcfe0ea,roughness:.06,metalness:.2,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.4}));q.renderOrder=9;scene.add(q)}
// qalan vitrinlər: şüşənin arxasında dərin, işıqlı otaq görünür (hər piksel üçün hesablanır)
if(IWQ.length){const p=[],n=[],u=[],e=[],ix=[];IWQ.forEach(([f,a,b,c,d,rd],i)=>{const k=i*4;for(const[s,y]of[[a,c],[b,c],[b,d],[a,d]]){p.push(...fp(f,s,y,-rd));n.push(f.nx,0,f.nz);u.push(s+i*0,y-ZV.yE);e.push(f.ex,f.ez,i)}const A=V3(...fp(f,a,c,-rd)),B=V3(...fp(f,b,c,-rd)),C=V3(...fp(f,b,d,-rd)),q=B.sub(A).cross(C.sub(A)),o=q.x*f.nx+q.z*f.nz>0;ix.push(...(o?[k,k+1,k+2,k,k+2,k+3]:[k,k+2,k+1,k,k+3,k+2]))});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('ew',new T.Float32BufferAttribute(e,3));g.setIndex(ix);
const at=txt(2048,512,(g,w,h)=>{// solda arxa divar, sağda orta plan (mebel və adamlar, şəffaf)
g.clearRect(0,0,w,h);const k=1024/8.4;{const c=g.createLinearGradient(0,0,0,h);c.addColorStop(0,'#f6e6c8');c.addColorStop(1,'#caa87c');g.fillStyle=c;g.fillRect(0,0,1024,h);for(let x=0;x<1024;x+=51){g.fillStyle=`rgba(110,68,36,${.5+hash(x,2)*.25})`;g.fillRect(x,h*.42,50,h*.58)}for(let r=0;r<3;r++){g.fillStyle='rgba(255,214,150,.8)';g.fillRect(90,120+r*88,360,60);g.fillStyle='#6b4326';g.fillRect(90,180+r*88,360,8);for(let j=0;j<24;j++){if(hash(j,r+40)<.12)continue;const X=95+j*14.6,H=24+hash(j,r)*24,Y=180+r*88,c=['#5b1f1a','#2d4a2a','#8a5a1e','#d8cdb4','#3b2a1a','#274055','#a8762c'][hash(j,r+2)*7|0];g.fillStyle=c;g.beginPath();g.roundRect(X,Y-H*.68,10,H*.68,2);g.fill();g.fillRect(X+3.4,Y-H,3.2,H*.4);g.fillStyle='rgba(255,240,210,.5)';g.fillRect(X+1.6,Y-H*.6,1.5,H*.5);if(hash(j,r+9)<.6){g.fillStyle='rgba(240,230,205,.8)';g.fillRect(X+.6,Y-H*.42,8.8,H*.2)}}}for(let j=0;j<4;j++)pic(g,520+j*122,70+hash(j,3)*30,86,100,j+2);g.fillStyle='#4a2f1d';g.fillRect(500,330,480,182);g.fillStyle='#1d1713';g.fillRect(490,318,500,16)}
g.save();g.translate(1024,0);for(let j=0;j<4;j++){const x=130+j*250+hash(j,8)*40;g.fillStyle='#2a2320';g.fillRect(x-4,360,8,140);g.fillStyle='#f4efe6';g.beginPath();g.ellipse(x,352,72,9,0,0,7);g.fill();for(const e2 of[-1,1]){if(hash(j,e2+5)<.72){const cx=x+e2*84,cl=['#b3261e','#27415f','#3c5b45','#8a6a3e','#44304f','#c9a13a'][hash(j*3+e2,4)*6|0];g.fillStyle='#1b1b1f';g.fillRect(cx-26,392,52,110);g.fillStyle=cl;g.beginPath();g.roundRect(cx-31,268,62,140,22);g.fill();g.beginPath();g.moveTo(cx-e2*10,292);g.lineTo(cx-e2*62,344);g.lineTo(cx-e2*58,356);g.lineTo(cx-e2*2,332);g.fill();g.fillStyle='#d9a988';g.beginPath();g.ellipse(cx,240,18,23,0,0,7);g.fill();g.fillStyle=['#2a1a12','#4a3020','#14100d'][hash(j+e2+3,6)*3|0];g.beginPath();g.ellipse(cx,229,20,17,0,3.1,6.3);g.fill()}else{g.fillStyle='#1d1a19';g.fillRect(x+e2*84-22,330,44,8);g.fillRect(x+e2*84-22,300,5,200);g.fillRect(x+e2*84+17,300,5,200);g.fillRect(x+e2*84-22,406,44,8)}}}g.restore()});at.anisotropy=8;
const m=new T.MeshStandardMaterial({color:0x0a0c10,roughness:.08,metalness:.1,envMapIntensity:.7});m.onBeforeCompile=s=>{s.uniforms.iL=HLT;s.uniforms.at={value:at};s.uniforms.pp=IWP;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 ew;varying vec3 vE,vW;varying vec2 vS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvE=ew;vW=position;vS=uv;');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float iL;uniform sampler2D at,pp;varying vec3 vE,vW;varying vec2 vS;
vec3 room(){vec3 V=normalize(vW-cameraPosition),e=vec3(vE.x,0.,vE.y),n=vec3(-e.z,0.,e.x);if(dot(n,V)<0.)n=-n;vec3 d=vec3(dot(V,e),V.y,max(dot(V,n),.02));const vec3 R=vec3(8.4,3.62,6.4);float ox=mod(vS.x,R.x);vec3 p=vec3(ox,vS.y,0.);
float id=floor(vS.x/R.x)+floor(vE.z/2.)*3.;float tx=((d.x>0.?R.x:0.)-p.x)/(abs(d.x)<1e-4?1e-4:d.x),ty=((d.y>0.?R.y:0.)-p.y)/(abs(d.y)<1e-4?1e-4:d.y),tz=R.z/d.z,t=min(tx,min(ty,tz));vec3 q=p+d*t,c;float sh=fract(id*.37);
if(t==tz){c=texture2D(at,vec2(fract(q.x/R.x+sh)*.498+.001,q.y/R.y)).rgb;}
else if(t==ty){if(d.y>0.){c=vec3(.93,.87,.75);vec2 g=fract(vec2(q.x/2.1,q.z/2.13))-.5;c+=vec3(1.7,1.45,1.)*smoothstep(.2,.16,length(g));c*=.85+.3*exp(-dot(g,g)*8.);}else{float b=fract(q.z*6.);c=vec3(.62,.41,.27)*(.88+.18*fract(sin(floor(q.z*6.)*12.9)*43.7))*smoothstep(0.,.06,b);}}
else{c=vec3(.72,.56,.4)*(.9+.1*step(.5,fract(q.z*2.4)));}
float ao=smoothstep(0.,.9,min(min(q.y,R.y-q.y+.35),min(q.x,R.x-q.x)+.2));c*=.55+.45*ao;
for(int i=0;i<2;i++){float t2=(i==0?4.6:2.1)/d.z;if(t2<t){vec3 h=p+d*t2;vec4 f=texture2D(pp,vec2(h.x/R.x+sh*(i==0?1.7:.7)+(i==0?.37:0.),h.y/R.y));f.rgb/=max(f.a,.02);c=mix(c,f.rgb*(i==0?.7:1.),smoothstep(.25,.75,f.a));}}
return c;}`).replace('#include <emissivemap_fragment>','{vec3 Vv=normalize(vW-cameraPosition);vec3 Nn=normalize(vec3(-vE.y,0.,vE.x));float fr=pow(1.-abs(dot(Vv,Nn)),4.);vec3 rc=room();rc*=rc*.35+.65;float mu=1.-smoothstep(.0,.035,abs(fract(vS.x/1.02)-.5)-.465)*.0;totalEmissiveRadiance+=rc*vec3(1.,.93,.82)*iL*1.25*(1.-.75*fr)*mu;}')};
IWP.f=()=>{if(typeof HUM=='undefined'||!HUM.ready()||!HUM.ok_())return;IWP.f=null;const W=coarse?1024:2048,H=Math.round(W*3.62/8.4),S=new T.Scene(),O=new T.OrthographicCamera(-4.2,4.2,3.62,0,.1,12),rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,anisotropy:8,samples:4});rt.texture.wrapS=T.RepeatWrapping;O.position.set(0,0,6);O.lookAt(0,0,0);S.add(new T.HemisphereLight(0xffe9cc,0x8a5c3c,3.2));for(const[x,y,z,k]of[[2,5,4,2.6],[-3,4,2,1.3]]){const l=new T.DirectionalLight(0xffdcb0,k);l.position.set(x,y,z);S.add(l)}
const L=[],DK=[],JK=[0x27415f,0x8a2a24,0x3c5b45,0x2b2e33,0x7a5a34,0x44405a,0xb9b2a4,0x1f5a6a,0x5a3040],pt=[0x20242b,0x2c3440,0x3a332c],C=c=>{const q=new T.Color(c);return[q.r,q.g,q.b]},ppl=(k,x,z,yaw,row,i)=>{const ai=[0,3,1,4,2,5,6][k%7]%HUM.AV.filter(a=>!a.kid).length,d=HUM.doll(ai);d.hb.set(HUM.rowOf(ai,row,i));d.up();const c=C(JK[k*5%9]);d.look(c,C(pt[k%3]),c,k%4==1?1:3);d.M.position.set(x,0,z);d.M.rotation.y=yaw;d.M.castShadow=d.M.receiveShadow=false;S.add(d.M);DK.push(d)};let k=0;
for(const[tx,tz,ro]of[[-3.1,.2,.5],[-.35,-.5,-.35],[2.35,.35,.25]]){L.push([cyl(.42,.42,.035,28),0x6b4527,mx(tx,.745,tz)],[cyl(.035,.035,.72,10),0x1d1a19,mx(tx,.37,tz)],[cyl(.25,.27,.03,18),0x1d1a19,mx(tx,.02,tz)]);for(const e of[-1,1]){const dx=e*Math.cos(ro),dz=e*Math.sin(ro),px=tx+dx*.68,pz=tz+dz*.68,yw=Math.atan2(dx,dz);L.push([box(.42,.05,.42),0x4a3222,mx(px,.45,pz,0,yw,0)],[box(.42,.46,.035),0x4a3222,mx(px+dx*.2,.72,pz+dz*.2,0,yw,0)]);for(const[u,v]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])L.push([box(.03,.45,.03),0x1d1a19,mx(px+u*dz+v*dx,.225,pz-u*dx+v*dz)]);L.push([cyl(.04,.032,.08,12),0xf4f1ea,mx(tx+dx*.2+dz*.12,.8,tz+dz*.2-dx*.12)]);if(!(k==3))ppl(k,px-dx*.3,pz-dz*.3,yw,'cafe',k%3);k++}L.push([cyl(.11,.09,.018,18),0xf7f5f0,mx(tx,.775,tz)])}
ppl(7,-1.75,-1.1,.6,'idle',3);ppl(8,3.75,-1,-.7,'idle',9);ppl(9,1.05,-1.3,2.6,'walk',4);
for(const x of[-3.1,-.35,2.35])L.push([cyl(.006,.006,.9,5),0x22252a,mx(x,3.2,0)],[new T.CylinderGeometry(.05,.19,.2,20,1,true),0x22252a,mx(x,2.68,0)]);
const fm=vm({roughness:.6,side:T.DoubleSide});S.add(new T.Mesh(merge(L),fm));for(const x of[-3.1,-.35,2.35]){const b=new T.Mesh(new T.SphereGeometry(.09,16,10),new T.MeshBasicMaterial({color:new T.Color(2.4,1.9,1.2)}));b.position.set(x,2.6,0);S.add(b)}
const o=ren.getRenderTarget(),cc=ren.getClearColor(new T.Color()),ca=ren.getClearAlpha(),sh=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;ren.setClearColor(0,0);ren.setRenderTarget(rt);ren.clear();ren.render(S,O);ren.setRenderTarget(o);ren.setClearColor(cc,ca);ren.shadowMap.autoUpdate=sh;IWP.value=rt.texture;for(const d of DK){S.remove(d.M);d.M.dispose()}fm.dispose()};
m.customProgramCacheKey=()=>'iwin';const q=new T.Mesh(g,m);scene.add(q);for(const[f,a,b,c,d,rd]of IWQ){const an=Math.atan2(f.ez,f.ex);for(let j=0;j<=3;j++)BX.push([box(.055,d-c,.07),0x1b1d21,mx(...fp(f,lerp(a,b,j/3),(c+d)/2,-rd+.03),0,-an,0)]);for(const y of[c+.05,c+2.5,d-.04])BX.push([box(b-a,.07,.07),0x1b1d21,mx(...fp(f,(a+b)/2,y,-rd+.03),0,-an,0)])}}
// masaların və adamların altında yumşaq kölgə: əşya döşəmədə "havada" qalmır
{const t=txt(128,128,(g,w)=>{const c=g.createRadialGradient(64,64,4,64,64,63);c.addColorStop(0,'rgba(20,9,4,.62)');c.addColorStop(.55,'rgba(20,9,4,.34)');c.addColorStop(1,'rgba(20,9,4,0)');g.fillStyle=c;g.fillRect(0,0,w,w)});const P_=[],U_=[];for(const o of DECK.ob){const r=o[2]*(o[2]<.5?1.5:1.15),y=DECK.yD+.008;for(const[a,b]of[[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]]){P_.push(o[0]+a*r,y,o[1]+b*r);U_.push(a*.5+.5,b*.5+.5)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));const m=new T.Mesh(g,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));m.renderOrder=3;scene.add(m);window.SHT=t}
HTICK=(t,k)=>{BNT.t.value=t%1000;BNT.w.value=TU_.wd.value;if(IWP.f)IWP.f();HLT.value=lerp(.62,.46,k);if(LBM)LBM.color.setScalar(lerp(1.25,1.9,k));const b=.5-.5*Math.cos(t*TAU*.9),v=.12+.88*ss(.25,.75,b);GRB_.value=v;for(const m of GRL)m.color.setRGB(.06*v+.01,1.25*v+.05,.34*v+.02);for(const m of GRQ)m.opacity=.05+.55*v}}
if(BX.length>BX0){const q=new T.Mesh(merge(BX.slice(BX0)),vm({roughness:.75}));q.castShadow=q.receiveShadow=true;scene.add(q)}
// adlar: fasadda ayrı hərflər (lövhəsiz)
for(const s of SG){const k=s.k||1,w=Math.min(s.L*.8,(s.n.length*.95+1)*k),cw=Math.round(w/k*64),t=txt(cw,96,(g,W0,h)=>{g.clearRect(0,0,W0,h);g.fillStyle=s.c;g.font=FT+64+FF;g.textAlign='center';g.textBaseline='middle';g.fillText(/[əğışçöüƏĞİŞÇÖÜ]/.test(s.n)?s.n.toLocaleUpperCase('az'):s.n.toUpperCase(),W0/2,h/2+4,W0-16)}),m=new T.Mesh(new T.PlaneGeometry(w,1.5*k),new T.MeshStandardMaterial({map:t,transparent:true,alphaTest:.35,emissiveMap:t,emissive:0xffffff,userData:{sg:1},emissiveIntensity:s.em??(s.c=='#fff'?.35:0),roughness:.6}));m.position.set(s.x+s.nx*(s.off??.06),s.y,s.z+s.nz*(s.off??.06));m.rotation.y=Math.atan2(s.nx,s.nz);scene.add(m)}
const V=[],VU=[];for(const o of D.R){if(/foot|path|track|steps|cycle|pedes/.test(o.k))continue;const l=line(o.p.map(W)),w=/service/.test(o.k)?2.4:3.6;let a;for(let s=0;s<l.L+7;s+=7){const q=at(l,s),b=[-1,1].map(e=>{const x=q.x-q.dz*w*e,z=q.z+q.dx*w*e;return[x,base(x,z)+.22,z]});if(dist(q.x,q.z)<17){a=null;continue}if(a){V.push(...a[0],...b[0],...a[1],...a[1],...b[0],...b[1]);const u0=s-7,u1=s;VU.push(-w,u0,-w,u1,w,u0,w,u0,-w,u1,w,u1)}a=b}}
if(V.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('uv',new T.Float32BufferAttribute(VU,2));g.computeVertexNormals();
const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.92,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,envMapIntensity:.5});m.defines={...m.defines,USE_UV:''};WTH(m,0,2);const o_=m.onBeforeCompile;m.onBeforeCompile=s=>{o_(s);
s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec4 rA=texture2D(nn,vUv*vec2(.11,.021)),rB=texture2D(nn,vUv*.37+.2),rC=texture2D(nn,vUv*vec2(.9,.13));float rW=abs(vUv.x)+(rB.b-.5)*.9+(rA.b-.5)*1.4,rE=${'2.9'};if(rW>rE)discard;
float rx=vUv.x+(rA.r-.5)*1.1,rt=0.;for(int i=0;i<2;i++){float c=i==0?-1.05:1.05;rt=max(rt,exp(-pow(abs(abs(rx-c)-.78)/.17,2.)));}
float trd=.5+.5*sin(vUv.y*52.+sign(rx)*3.*abs(fract(rx*7.)-.5));float pk=smoothstep(rE,rE-1.1,rW);
diffuseColor.rgb=mix(vec3(.90,.915,.94),vec3(.66,.645,.62),pk*smoothstep(.35,.8,rC.b)*.55);diffuseColor.rgb*=1.-rt*pk*(.24+.10*trd);diffuseColor.rgb*=.93+.14*rB.a;`)};
m.customProgramCacheKey=()=>'road28';const q=new T.Mesh(g,m);q.receiveShadow=true;scene.add(q)}}

// Yarpaqsız ağaclar və qayalar
const TR=[];{let sd=7;const rn=()=>(sd=Math.imul(sd,1103515245)+12345&2147483647)/2147483647;
const inP=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if(P[i][1]>z!=P[j][1]>z&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};window.inP=inP;
const F=D.T.map(q=>q.map(W)).filter(q=>q.length>3),L=[],R=[],max=coarse?1500:3500;
const ok=(x,z)=>dist(x,z)>24&&!HO.some(h=>Math.hypot(h.x-x,h.z-z)<h.r+3)&&!PY.some(q=>Math.hypot(q[0]-x,q[1]-z)<7);
for(let i=0;i<60000&&L.length<max;i++){const x=(rn()-.5)*OX*2,z=(rn()-.5)*OZ*2,h=base(x,z);const w=F.length&&F.some(f=>inP(f,x,z));if(!(w||(h<1720&&vn(x/160,z/160)>.68)))continue;if(!ok(x,z))continue;const s=5+rn()*6;L.push(mx(x,h-.3,z,0,rn()*6,0,s));TR.push([x,z,s])}
TR.L=L;
// binaların ətrafında qarlı şam ağacları
{const Pn=[];for(let i=0;i<5000&&Pn.length<(coarse?120:240)&&HO.length;i++){const b=HO[(rn()*HO.length)|0],a=rn()*6.283,d=b.r+8+rn()*110,x=b.x+Math.cos(a)*d,z=b.z+Math.sin(a)*d,h=base(x,z);if(!ok(x,z)||Math.hypot(base(x+4,z)-h,base(x,z+4)-h)/4>.4||TR.some(t=>Math.hypot(t[0]-x,t[1]-z)<3.5))continue;const s=.8+rn()*.9;Pn.push(mx(x,h-.25,z,0,rn()*6,0,s));TR.push([x,z,s,1,Pn.length-1])}
{const q=ZI('trees');for(let i=0,n=0;i<900&&n<(coarse?60:110);i++){const u=14+rn()*(q.L-24),v=(rn()*2-1)*q.W,c=4.6*Math.sin(u*.075);if(Math.abs(v-c)<2.5)continue;const[x,z]=zP(q,u,v);if(TR.some(t=>Math.hypot(t[0]-x,t[1]-z)<3.6))continue;const s=.8+rn()*1;Pn.push(mx(x,base(x,z)-.25,z,0,rn()*6,0,s));TR.push([x,z,s,1,Pn.length-1]);n++}}
window.FIRS=Pn}
window.PFIR_=PFIR;
}

// ---- v28: qar zərrəcikləri. Hərəkət tam GPU-da: iri dənələr düşüb qara batır, narın toz havada açılır, qalxır, işığı içindən keçirir ----
const ATX={fl:{value:null},pu:{value:null}};for(const[k,f]of[['fl','flake.webp'],['pu','puff.webp']]){const t=TXL.load('tex/'+f);t.flipY=false;t.anisotropy=1;ATX[k].value=t}
const QG=()=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));g.setIndex([0,1,2,1,3,2]);return g};
// Zərrəciklər son şəklin üstünə, tam ölçüdə çəkilir (kadrları yığan mərhələ onları silirdi); arxada qalanı dərinlik kəsir, yerə yumşaq batır
const PSC=new T.Scene(),PQ={dp:{value:null},cp:{value:new T.Vector4()},vz:{value:new T.Vector2(1,1)},ex:{value:1},fxo:{value:0},fcl:{value:new T.Color()},fkd:{value:0}};
const PFR=`uniform highp sampler2D dp;uniform vec4 cp;uniform vec2 vz;uniform float ex,fxo,fkd;uniform vec3 fcl;varying float vd;
float sof(float w){if(fxo<.5)return 1.;float d=textureLod(dp,gl_FragCoord.xy/vz,0.).r;if(d<.02)return 0.;float l=2.*cp.x*cp.y/(cp.y+cp.x-(d*2.-1.)*(cp.y-cp.x));return clamp((l-vd)/w,0.,1.);}
vec3 fit(vec3 v){return (v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);}
vec3 grd(vec3 c){c=mix(c,fcl,1.-exp(-vd*fkd));const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=clamp(B*fit(A*(c*ex/.6)),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12);c=mix(c,c*c*(3.-2.*c),.38);c*=mix(vec3(.9,.975,1.09),vec3(1.02,1.004,.978),smoothstep(0.,.8,l));return pow(max(c,0.),vec3(1./2.2));}
`;
function drawP(cam,F){PQ.fxo.value=F?1:0;ren.getDrawingBufferSize(PQ.vz.value);PQ.ex.value=ren.toneMappingExposure;if(F){PQ.dp.value=F.dp.value;PQ.cp.value.copy(F.cp.value);PQ.ex.value=F.ex.value;PQ.fcl.value.copy(F.fc.value);PQ.fkd.value=F.fk.value.x}for(const m of PSC.children)m.material.depthTest=!F;const a=ren.autoClear;ren.autoClear=false;ren.setRenderTarget(null);ren.render(PSC,cam);ren.autoClear=a}
// Yağan qar: hər lopa ayrıca, fırlanır, sürətdən uzanır; gözə yaxın olan fokusdan çıxır
const snU={o:{value:new T.Vector3()},c:{value:new T.Vector3()},v:{value:new T.Vector3()},den:{value:0},h:{value:800},col:DAM,sd:skyU.sd,sc:skyU.sc,nt:{value:NT},fl:ATX.fl,tm:{value:0},...PQ};
{const n=coarse?6000:20000,g=QG(),a=new Float32Array(n*4);for(let i=0;i<n;i++)a.set([Math.random(),Math.random(),Math.random(),Math.random()],i*4);g.setAttribute('a',new T.InstancedBufferAttribute(a,4));g.instanceCount=n;
const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:snU,toneMapped:false,vertexShader:`attribute vec4 a;varying float vd;uniform vec3 o,c,v;uniform float den,h,tm;varying float al,lt,pz;varying vec2 U,q_;
void main(){float r=a.w,B=r<.5?11.:r<.85?22.:44.,r1=fract(r*13.7),r2=fract(r*71.3),r3=fract(r*157.9);vec3 q=a.xyz*B+o*vec3(1.,.72+.56*r2,1.);float s1=tm*(1.1+r1*1.6)+r3*40.;q.x+=sin(s1)*.16+sin(o.y*.35+r*40.)*.5;q.z+=cos(s1*.83+r1*9.)*.16+cos(o.y*.3+r*70.)*.5;vec3 P=c+mod(q-c+B*.5,B)-B*.5;
vec4 m=viewMatrix*vec4(P,1.);float d=-m.z,R=B*.5;vd=d;al=0.;if(d<.25||r1>den){gl_Position=vec4(2.,2.,2.,1.);return;}
float s=mix(.0055,.0135,r3*r3)*(r<.5?.8:r<.85?1.15:1.7),px=2.*d/(h*projectionMatrix[1][1]),coc=abs(1./d-1./7.)*.0065,S=max(s+coc,px*.85);
al=min(1.,pow(s/S,1.1)*1.6)*(1.-smoothstep(R*.72,R*.98,length(P-c)))*smoothstep(.25,.7,d);
vec2 vv=(viewMatrix*vec4(v,0.)).xy-m.xy/m.z*(viewMatrix*vec4(v,0.)).z;float sp=length(vv),L=sp*.0085;vec2 ax=sp>.4?vv/sp:vec2(0.,1.);float an=sp>3.?0.:s1*.7;vec2 k=position.xy;q_=k;pz=S/px;U=(k*.5+.5)*.96+.02;
float tu=mix(.55+.45*abs(cos(s1*1.3)),1.,step(.02,coc/s-.8));vec2 e=vec2(k.x*cos(an)-k.y*sin(an),k.x*sin(an)+k.y*cos(an));m.xy+=vec2(ax.y,-ax.x)*e.x*S*tu+ax*e.y*(S+L*.5);al*=S/(S+L*.5)*1.15;
float cell=floor(r2*7.99);U=(vec2(mod(cell,4.),floor(cell/4.))+U)/4.;lt=coc/s;gl_Position=projectionMatrix*m;}`,
fragmentShader:PFR+`varying float al,lt,pz;varying vec2 U,q_;uniform sampler2D fl;uniform vec3 col,sc;void main(){float r=length(q_),w=smoothstep(4.,11.,pz),dt=(1.-smoothstep(.35,1.,r))*.95,a=dt;if(w>0.)a=mix(dt,min(1.,texture2D(fl,U).a*1.5),w);if(lt>1.2)a=mix(a,(1.-smoothstep(.72,1.,r))*.62,smoothstep(1.2,2.6,lt));a*=al;a*=sof(.05);if(a<.008)discard;gl_FragColor=vec4(grd(col*1.22+sc*.14)*a,a);}`});
const p=new T.Mesh(g,m);p.frustumCulled=false;p.renderOrder=30;PSC.add(p);snU.M=p}
const lastC=new T.Vector3();function snowfall(dt,gust){const w=WS.wind/3.6*(.45+gust*.8);const vx=w*.8,vy=-1.15-WS.sn*.5,vz=w*.35;snU.tm.value=(snU.tm.value+dt)%3600;snU.o.value.x+=vx*dt;snU.o.value.y+=vy*dt;snU.o.value.z+=vz*dt;const c=cam.position;if(dt>0){const k=1/dt;const ex=(c.x-lastC.x)*k,ey=(c.y-lastC.y)*k,ez=(c.z-lastC.z)*k;if(Math.hypot(ex,ey,ez)<70)snU.v.value.lerp(new T.Vector3(vx-ex,vy-ey,vz-ez),.2)}lastC.copy(c);snU.c.value.copy(c);snU.den.value=WS.sn*(1-.3*DT.nt);snU.M.visible=WS.sn>.01;snU.h.value=ren.domElement.height}

const PN=coarse?2500:9000,pGeo=QG(),pA=[0,1,2,3].map(k=>{const a=new T.InstancedBufferAttribute(new Float32Array(PN*4),4);a.setUsage(T.DynamicDrawUsage);pGeo.setAttribute('a'+k,a);return a});pGeo.instanceCount=PN;let pi=0,pT=1,pD=0,pW=0;const PU={pt:{value:1},cv:{value:new T.Vector3()},h:snU.h,col:DAM,sd:skyU.sd,sc:skyU.sc,fl:ATX.fl,pu:ATX.pu,...PQ};
const parts=new T.Mesh(pGeo,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:PU,toneMapped:false,vertexShader:`varying float vd,vs_;attribute vec4 a0,a1,a2,a3;uniform float pt,h;uniform vec3 cv,sd,sc,col;varying vec2 U,s2;varying vec4 V;varying vec3 lc,dc;
void main(){float t=pt-a0.w,life=a1.w;V=vec4(0.);if(t<0.||t>=life){gl_Position=vec4(2.,2.,2.,1.);return;}float sd_=fract(float(gl_InstanceID)*.61803),k=max(a3.x,.03),e=(1.-exp(-k*t))/k;bool ch=a2.x<.1&&a2.z>1.;vec3 P=a0.xyz+a1.xyz*e;P.y-=a2.z*(t-e)/k;vec3 vl=a1.xyz*exp(-k*t);vl.y-=a2.z*e;
float g=a3.y+a3.z*(P.x-a0.x)+a3.w*(P.z-a0.z),s=max(.002,a2.x+a2.w*t)*.62,f=1.-t/life,al=a2.y*(ch?smoothstep(0.,.2,f):f*smoothstep(0.,.10,t)*(1.4-.4*f));if(ch&&P.y<g+s*.4){P.y=g+s*.25;vl=vec3(0.);al*=.85;}
vec4 m=viewMatrix*vec4(P,1.);float d=-m.z;vd=d;vs_=ch?.03:max(.12,s*.9);al*=ch?smoothstep(.25,.7,d):smoothstep(.5,3.2,d);if(d<.2||al<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
vec2 q=position.xy;float px=2.*d/(h*projectionMatrix[1][1]);if(ch){float S=max(s,px*.6);al*=min(1.,s*s/(S*S)*1.3);vec3 rv=(viewMatrix*vec4(vl-cv,0.)).xyz;vec2 vv=rv.xy-m.xy/m.z*rv.z;float sp=length(vv),L=min(sp*.011,.22),an=sd_*6.28+t*(sd_-.5)*18.;vec2 ax=vv/max(sp,.001);if(L<S)ax=vec2(sin(an),cos(an));m.xy+=vec2(ax.y,-ax.x)*q.x*S+ax*q.y*(S+L*.5);al*=S/(S+L*.35);float c=floor(fract(sd_*17.)*7.99);U=(vec2(mod(c,4.),2.+floor(c/4.))+q*.46+.5)/4.;}
else{float an=(sd_-.5)*2.4+t*(sd_-.5)*.9,c=cos(an),n=sin(an);m.xy+=mat2(c,n,-n,c)*q*s*1.22;float ce=floor(fract(sd_*17.)*7.99);U=(vec2(mod(ce,4.),floor(ce/4.))+q*vec2(.49,-.49)+.5)/vec2(4.,2.);vec2 w=(viewMatrix*vec4(sd,0.)).xy;s2=mat2(c,-n,n,c)*w;}
float ph=pow(max(dot(normalize(P-cameraPosition),sd),0.),3.),su=clamp(sc.g,0.,1.);lc=col*mix(.92,.62,su)+sc*(.88+ph*1.5);dc=col*mix(vec3(.82),vec3(.55,.66,.90),su)+sc*(.05+ph*.62);
V=vec4(al,ch?1.:0.,sd_,t);gl_Position=projectionMatrix*m;}`,
fragmentShader:PFR+`varying float vs_;varying vec2 U,s2;varying vec4 V;varying vec3 lc,dc;uniform sampler2D fl,pu;void main(){vec4 t;float L;vec2 dx=dFdx(U),dy=dFdy(U);if(V.y>.5){t=textureGrad(fl,U,dx,dy);L=clamp(t.r*1.25-.12+(V.z-.5)*.3,0.,1.);t.a=smoothstep(.12,.6,t.a);}else{t=textureGrad(pu,U,dx,dy);vec2 w=s2;float z=sqrt(max(0.,1.-dot(w,w)));L=(w.x>0.?t.r*w.x:-t.g*w.x)+(w.y>0.?t.b*w.y:-(1.-t.b)*.55*w.y)+z*.62;L=.38+.62*clamp(L*.95,0.,1.);t.a*=.35+.65*t.a;}
float a=clamp(t.a*V.x,0.,1.)*sof(vs_);if(a<.004)discard;gl_FragColor=vec4(grd(mix(dc,lc,L))*a,a);}`}));parts.frustumCulled=false;parts.renderOrder=29;PSC.add(parts);
let pgx=1e9,pgz=1e9,pgy=0,pga=0,pgb=0;
// yerin hündürlüyü və meyli: eyni yerdən çıxan zərrəciklər üçün bir dəfə hesablanır
function emit(x,y,z,vx,vy,vz,life,size,al,grav=0,grow=0,drag=0){if(grav>1&&size>.045&&size<.1)size*=.25+Math.random()*.4;const i=pi;pi=(pi+1)%PN;pW++;if(Math.abs(x-pgx)+Math.abs(z-pgz)>1.6){pgx=x;pgz=z;pgy=H(x,z);pga=(H(x+.8,z)-H(x-.8,z))/1.6;pgb=(H(x,z+.8)-H(x,z-.8))/1.6}const o=i*4,gy=pgy+pga*(x-pgx)+pgb*(z-pgz);pA[0].array.set([x,y,z,pT],o);pA[1].array.set([vx,vy,vz,life],o);pA[2].array.set([size,al,grav,grow],o);pA[3].array.set([drag,y<gy-1.5?-1e4:gy,pga,pgb],o)}
const pC=new T.Vector3();function parti(dt){pT+=dt;PU.pt.value=pT;const c=cam.position;if(dt>0){const k=1/dt,ex=(c.x-pC.x)*k,ey=(c.y-pC.y)*k,ez=(c.z-pC.z)*k;if(Math.hypot(ex,ey,ez)<70)PU.cv.value.lerp(new T.Vector3(ex,ey,ez),.4);pC.copy(c)}if(pW){for(const a of pA){if(pW<PN&&pD+pW<=PN&&a.addUpdateRange){a.clearUpdateRanges();a.addUpdateRange(pD*4,pW*4)}else if(a.clearUpdateRanges)a.clearUpdateRanges();a.needsUpdate=true}pD=pi;pW=0}}

// ---- Lampalar: divar fənərləri, kanat stansiyaları, qar toplarının LED işıqları, traktorun faraları ----
const LMP=(()=>{const L=[],add=(x,y,z,I,c,d)=>L.push({x,y,z,I,c,d}),WRM=[1,.62,.3],CLD_=[.8,.91,1.],NEU=[1,.86,.68];let pts=null,ds=[],tm=0,sel=[];const dyn=[];
function build(){for(const h of HO){const P=h.p,n=P.length;let g=0;const E=P.map((a,i)=>{const b=P[(i+1)%n];return[Math.hypot(b[0]-a[0],b[1]-a[1]),a,b]}).filter(e=>e[0]>7).sort((a,b)=>b[0]-a[0]).slice(0,6);for(const[l,a,b]of E){const nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l,k=Math.max(1,Math.min(4,Math.round(l/17)));for(let j=0;j<k;j++){const t=(j+.5)/k,mx_=lerp(a[0],b[0],t),mz=lerp(a[1],b[1],t);for(const s of[1,-1]){const x=mx_+nx*s*1.1,z=mz+nz*s*1.1;if(inP(P,x,z)||HO.some(q=>q!=h&&inP(q.p,x,z)))continue;add(x,Math.max(base(x,z),base(mx_,mz))+3.3,z,44,WRM);break}}}}
for(const l of LF)for(const p of[l.l.p[0],l.l.p.at(-1)])add(p[0],base(p[0],p[1])+(l.t=='t'||l.t=='m'?3.6:6.4),p[1],l.t=='t'||l.t=='m'?70:160,NEU);
if(typeof DECK!='undefined'&&DECK){const P=DECK.poly;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!DECK.bul)for(let s=5;s<l;s+=10)add(lerp(a[0],b[0],s/l),DECK.yD+2.7,lerp(a[1],b[1],s/l),24,WRM)}for(const b of DECK.bul||[])add(...b,150,NEU);for(const h of HALL)for(const q of h.lamps)add(...q,70,NEU)}
for(const q of GUN){if(q[5]=='k')continue;const s=q[5]=='p'?1.15:1;add(q[0]-q[3]*.6,q[1]+1.1,q[2]-q[4]*.6,3400*s,CLD_,[-q[3]*.93,-.3,-q[4]*.93])}
const n=L.length+90,p=new Float32Array(n*3),c=new Float32Array(n*4);L.forEach((l,i)=>{p.set([l.x,l.y,l.z],i*3);c.set([...l.c,l.I>900?1.5:l.I>60?1.1:.8],i*4)});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('c',new T.BufferAttribute(c,4));
pts=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{h:snU.h,k:{value:0}},vertexShader:'attribute vec4 c;uniform float h,k;varying vec3 vc;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float s=.62*c.a*h/max(-m.z,.1);gl_PointSize=clamp(s,2.6,h*.09);a=k*min(1.,.25+s/2.6)*smoothstep(.4,2.,-m.z);vc=c.rgb*c.a;}',fragmentShader:'varying vec3 vc;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float g=exp(-d*d*7.)*4.5+pow(1.-d,3.)*.5;gl_FragColor=vec4(vc*g*a,1.);}'}));pts.frustumCulled=false;pts.renderOrder=28;scene.add(pts)}
const ps=(i,x,y,z,c,k)=>{const n=L.length+i,g=pts.geometry.attributes;if(n>=g.position.count)return;g.position.array.set([x,y,z],n*3);g.c.array.set([c[0],c[1],c[2],k],n*4)};
return{L,dyn,add,head:{p:new T.Vector3(),d:new T.Vector3(0,0,-1),on:0},on:0,
tick(cam,U){const k=Math.max(ss(4,-3,DT.el),(1-WS.wv)*0);this.on=k;if(HTICK)HTICK(performance.now()/1000,k);U.ln.value=k;if(!pts){if(k<=0)return;build()}pts.visible=k>.01;pts.material.uniforms.k.value=k;if(k<=.01)return;const c=cam.position;
// hərəkət edən işıqlar hər kadrda, sabitlər ara-sıra seçilir
for(let i=0;i<90;i++){const d=dyn[i];if(d&&d.on!==0)ps(i,d.x,d.y,d.z,d.c,d.k||.5);else ps(i,0,-9999,0,WRM,0)}pts.geometry.attributes.position.needsUpdate=pts.geometry.attributes.c.needsUpdate=true;
if(tm--<=0){tm=6;sel=[];for(const l of L){const d=Math.hypot(l.x-c.x,l.y-c.y,l.z-c.z)/Math.sqrt(l.I/60);if(d<330)sel.push([d,l])}}
const A=sel.map(s=>[Math.hypot(s[1].x-c.x,s[1].y-c.y,s[1].z-c.z)/Math.sqrt(s[1].I/60),s[1]]);for(const l of dyn)if(l&&l.I){const d=Math.hypot(l.x-c.x,l.y-c.y,l.z-c.z)/Math.sqrt(l.I/60);if(d<250)A.push([d,l])}A.sort((a,b)=>a[0]-b[0]);
const mx_=Math.min(330,A[FXP.nl]?A[FXP.nl][0]:330);for(let i=0;i<NLM;i++){const q=A[i],P=U.lp.value[i];if(!q||q[0]>=mx_){P.w=0;continue}const l=q[1],f=1-ss(.6,1,q[0]/mx_);P.set(l.x,l.y,l.z,l.I*f*.052);U.lc.value[i].set(...l.c);if(l.d)U.ld.value[i].set(l.d[0],l.d[1],l.d[2],1);else U.ld.value[i].w=0}
const B=WS.hs;U.am.value.set(B.r,B.g,B.b).multiplyScalar(WS.hi).addScalar(WS.si*.12).multiplyScalar(.95);U.am.value.set(Math.max(U.am.value.x,.012),Math.max(U.am.value.y,.012),Math.max(U.am.value.z,.012));
U.hz.value=.0011+WS.sn*.006+Math.min(.006,WS.fog*8);const h=this.head;U.hp.value.set(h.p.x,h.p.y,h.p.z,h.on?.34:0);U.hd.value.copy(h.d)}}})();

// ---- İnsan sıxlığı: günün saatı × günün təsadüfi əmsalı × hava ----
const CRD={k:.6,q:null,f:.9,ft:0,jump:1,cap:{g:30,b:14,p:7,r:5.5,k:1.6},w:{g:1,b:.5,p:.22,r:.2,k:.07},
hr(h){const P=[[0,.02],[6.5,.02],[7.5,.07],[8.5,.3],[9.5,.62],[11,1],[12.6,.96],[13.4,.74],[14.6,1],[16,.82],[17,.5],[18,.24],[19.5,.2],[21,.13],[22.5,.06],[24,.02]];for(let i=1;i<P.length;i++)if(h<=P[i][0])return lerp(P[i-1][1],P[i][1],(h-P[i-1][0])/(P[i][0]-P[i-1][0]));return .02},
tick(dt){if((this.ft-=dt)<0){this.ft=90+Math.random()*150;this.q=.5+Math.random()*.75;if(this.jump==1)this.f=this.q}this.f+=(this.q-this.f)*Math.min(1,dt*.02);const b=this.hr(DT.h)*(1-.55*clamp(WS.sn,0,1));this.k=this.md=='az'?clamp(b*.24,.02,.24):this.md=='cox'?clamp(.45+b*1.1,.5,1.5):clamp(b*this.f,.02,1.15);return this.k},md:'dey'};

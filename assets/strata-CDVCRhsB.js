import{$r as e,Dr as t,Dt as n,E as r,Fi as i,Gt as a,Hn as o,Ht as s,Ja as c,Lt as l,Ni as u,Qi as d,Rn as f,Rt as p,U as m,Un as h,Wi as g,_r as _,an as v,ar as y,ea as b,ft as x,in as S,io as C,ir as w,j as T,ja as E,jr as D,lo as O,lr as k,no as A,qt as j,ro as M,uo as N,zi as P}from"./three.core-DbXhRA8X.js";import{o as F,r as I,t as L}from"./units-D5R03jxl.js";import{a as ee}from"./timeline-8ii1wYF4.js";import{t as R}from"./cut-D0szRmAb.js";var z=[{thick:[13,46],hard:.74,macro:`massive_macro`},{thick:[5,21],hard:.2,macro:`slope_macro`},{thick:[7,26],hard:.84,macro:`carbonate_macro`},{thick:[8,32],hard:.92,macro:`carbonate_macro`},{thick:[7,28],hard:.5,macro:`evaporite_macro`},{thick:[7,24],hard:.36,macro:`slope_macro`},{thick:[8,26],hard:.15,macro:`slope_macro`}],B=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},V=e=>[...e].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),0x811c9dc5)>>>0,te=[[/sand(stone)?s?\b|granite|wash|conglomerate|gravels?|alluvium|dunes?/,0],[/shales?\b|clay|siltstone|\bsilt\b|mud(stone)?|red beds?/,1],[/limestones?\b|\blime\b|chalk|marl/,2],[/dolomites?\b/,3],[/salt|anhydrite|gypsum|evaporites?/,4]],ne={"red-brown":[.31,.105,.062],red:[.33,.1,.06],orange:[.46,.19,.085],white:[.76,.715,.645],tan:[.42,.32,.21],brown:[.2,.125,.08],green:[.2,.23,.17]};function re(e){let t=(e.rock||e.name||`shale`).toLowerCase(),n=[],r=null,i=e=>{let t=te.find(([t])=>t.test(e));return t?t[1]:-1};t=t.replace(/(?:with )?(?:the )?([a-z -]+?) near ([\d,]+) ?ft/g,(e,t,r)=>(n.push({type:Math.max(0,i(t)),at:Number(r.replace(/,/g,``))}),``)),t=t.replace(/,? ?with ([a-z -]+?) near the base/g,(e,t)=>(r=t,``));let a=t=>{let n=[0,0,0,0,0,0,0],r=[],a=[],o=/loose|unconsolidated|uncemented|gravel|alluvium|dune/.test(t),s=1,c=1,l=t.split(/[\s,]+/);l.forEach((t,u)=>{(t===`with`||t===`mixed`)&&(c=.62);let d=i(t);if(d<0||t===`red`&&d===1)return;e.target&&d===1&&(d=5),o&&(d===0||d===1)&&!/stone|shale/.test(t)&&(d=6);let f=l.slice(Math.max(0,u-3),u).join(` `),p=/some|thin|thinner|few|minor/.test(f);n[d]+=s*c*(p?.3:/mostly|mainly/.test(f)?2.5:1),p&&(a[d]=!0);let m=Object.keys(ne).find(e=>f.split(` `).includes(e));m&&(r[d]=ne[m]),s*=.8});let u=n.reduce((e,t)=>e+t,0);return{mix:u?n.map(e=>e/u):[0,1,0,0,0,0,0],paint:r,thin:a}},o=t.split(` over `).map(a),s=o.length,c=o.map((e,t)=>({...e,from:t/s,to:(t+1)/s}));if(r){let e=a(r),t=c[s-1];t.to=.84,c.push({...e,mix:e.mix.map((e,n)=>e*.6+t.mix[n]*.4),paint:t.paint,from:.84,to:1})}return{zones:c,marks:n}}var H=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),ie=e=>{let t=new m(e);return[t.r,t.g,t.b]},ae=e=>e[0]*.3+e[1]*.59+e[2]*.11,U=e=>1-F(.25,.6,(Math.max(...e)-Math.min(...e))/Math.max(...e));function oe(e){let t=e.map(e=>ie(e.color));return t.map((e,n)=>{let r=[t[n-1],t[n+1]].filter(Boolean),i=r.reduce((e,t)=>e+ae(t)/r.length,0),a=ae(e),o=U(e),s=Math.exp(I(Math.log(a/i),-.5,.5)*.5*o),c=I((e[0]-e[2])/e[0],-.1,.4),l=[1+c*.42,1-c*.06,.955-c*.62].map(e=>e*a);return e.map((e,t)=>I(((e+(a-e)*.24)*(1-o)+l[t]*o)*s,.006,.8))})}function se(e,t,n,r,i,a){let o=ae(e),s=e[0]>e[2]*2.2,c=U(e)>.5,l=t=>e.map(e=>e*t);return t===1&&s&&a>.93?[.26,.255,.2]:i?H(i,e,.2):t===2&&c?H(l(1.35),[.43,.395,.33],.55):t===n?e:t===1?n===4?H(l(.4),[.17,.105,.08],.5):l(.6):t===5?l(.6):t===4?s?[.55,.42,.34]:H(e,[.66,.6,.53],.7):t===0?H(l(1.45),[.375,.305,.225].map(e=>e*(.45+o*1.6)),.6):H(l(1.4),[.42,.375,.3],.5)}function ce(e,t,n){let r=[],i=oe(e);return e.forEach((a,o)=>{let s=B(V(a.name)+o*977),{zones:c,marks:l}=re(a),u=o?a.top:-t,d=o===e.length-1?n:a.base,f=e=>{let t=s(),n=0;for(;n<6&&(t-=e[n])>0;)n++;return e[n]?n:e.indexOf(Math.max(...e))},p=[0,1,2,3,4,5,6].map(e=>c.reduce((t,n)=>t+n.mix[e]*(n.to-n.from),0)),m=p.indexOf(Math.max(...p)),h=.7+.75*s(),g=u,_=0,v=0,y=m,b=0,x=0,S=1,C=0;for(;g<d-.01;){let e=(g+.01-a.top)/(a.base-a.top),t=c.find(t=>e<t.to)||c[c.length-1],n=t.to<1?Math.min(d,a.top+t.to*(a.base-a.top)):d,u=l.find(e=>Math.abs(g+.01-e.at)<45),p=l.find(e=>g+.01<e.at-45);_<=0&&(_=60+300*s()**1.5,y=f(t.mix),b=(s()-.5)*.62,C=(s()-.5)*.3,x=(s()-.5)*.42,S=(.6+s()*1.1)*h,v++);let w=s()<.72&&t.mix[y]?y:f(t.mix);u&&(w=u.type);let T=z[w],E=(T.thick[0]+(T.thick[1]-T.thick[0])*s()**1.7)*S*(t.thin[w]?.6:1);u&&(E=16+20*s()),g>=a.base&&(E*=2.5),E=Math.max(5,E);let D=Math.min(n,p?p.at-45:1/0,u?u.at+45:1/0);if(D-g-E<5&&(E=D-g),!(E>0))throw Error(`bad bed in ${a.name}`);let O=I(T.hard+x*.6+(s()-.5)*.3+(u?.15:0)),k=Math.exp(((u?.2:b*.8)+(s()-.5)*.36)*(t.paint[w]===ne.white?.35:1)),A=(C+(s()-.5)*.14)*(1-.72*U(i[o]))+.03*U(i[o]),j=se(i[o],w,m,a,t.paint[w],s()).map((e,t)=>I(e*k*(1+A*(1-t)),.004,.82));r.push({top:g,base:g+E,type:w,hard:O,relief:-(.6+8.4*(1-O)),color:j,form:o,seed:s(),member:o*64+v}),g+=E,_-=E}r[r.length-1].base=d}),r}var le=15360,W=(e,t)=>{let n=new Float32Array(64);for(let[r,i]of[[t,.6],[t*2+1,.4],[t*5,.22]]){let t=Array.from({length:r},()=>e()*2-1);for(let e=0;e<64;e++){let a=e/64*r,o=Math.floor(a),s=F(0,1,a-o);n[e]+=i*(t[o%r]*(1-s)+t[(o+1)%r]*s)}}return n};function ue(e,t,n,r,i,a){let o=r-n,s=n-i,c=Math.min(3,(e+t)*.3),l=e=>Math.max(0,a.out+e*a.up)/Math.hypot(1,e)/a.out,u=0;o<0&&e<c?u=(1-e/c)*Math.min(1.3,-o*.5):s>0&&t<c&&(u=-(1-t/c)*Math.min(1.1,s*.4));let d=Math.max(0,o)*a.up/a.out*1.25;return l(u)*(.2+.8*F(d-.5,d+1.2+d*.3,e))*(1-.5*Math.exp(-e/(1+Math.max(0,o)))*I(o*.3))}function de(t,{up:n,down:r,sun:i,rows:a,macroLayer:s}){let l=Math.ceil((n+r)/4),m=t.length,h=2+Math.ceil(l/m),_=new Float32Array(m*2),v=new Uint8Array(m*h*4),y=new Uint8Array(64*m*4),b=B(90210),S=t.map(()=>null),C=t.map(()=>null),w=new Map;t.forEach((e,t)=>{w.has(e.member)||w.set(e.member,[W(b,4),W(b,3)]);let[n,r]=w.get(e.member),i=W(b,7),a=W(b,6),o=W(b,5);S[t]=i.map((e,t)=>Math.exp(e*.17+n[t]*.2)),C[t]=a.map((t,n)=>e.relief*I(1+t*.55+r[n]*.35,.12,1.25)),_.set([e.top,e.base],t*2),v.set([e.type,s(z[e.type].macro),e.seed*255,e.member*.61803%1*255],t*4),v.set(e.color.map(e=>Math.round(Math.sqrt(e)*255)),(m+t)*4);for(let e=0;e<64;e++)y.set([S[t][e]*100,-C[t][e]*20,128+o[e]*90,255],(t*64+e)*4)});let T={};t.forEach(e=>{(T[e.form]??=[e.top,e.base])[1]=e.base});for(let e=0,r=0;e<l;e++){let i=e*4-n;for(;r<m-1&&i>=t[r].base;)r++;v[(m*2+e)*4]=r&255,v[(m*2+e)*4+1]=r>>8}let E=new Uint8Array(64*a*4),D=(n+r)/a,O=e=>Math.round(255*(e<=.0031308?e*12.92:1.055*Math.min(1,e)**(1/2.4)-.055));for(let e=0,r=0;e<a;e++){let a=e*D-n;for(;r<m-1&&a>=t[r].base;)r++;for(let n=0;n<64;n++){let o=0,s=0,c=0,l=0;for(let e=0,u=r;e<3;e++){let r=a+(e+.5)/3*D;for(;u<m-1&&r>=t[u].base;)u++;let d=t[u],f=S[u][n],p=d.color;o+=p[0]*f,s+=p[1]*f,c+=p[2]*f,l+=ue(r-d.top,d.base-r,C[u][n],C[Math.max(0,u-1)][n],C[Math.min(m-1,u+1)][n],i)}E.set([O(o/3),O(s/3),O(c/3),I(l/3/1.5)*255],(e*64+n)*4)}}let k=a/2,A=new Uint8Array(64*k*4),j=[];for(let e of t){let t=j[j.length-1],n=e.base-e.top;t&&t.id===e.member?(t.base=e.base,t.sum+=e.hard*n):j.push({id:e.member,top:e.top,base:e.base,sum:e.hard*n})}let M=j.map(()=>[W(b,3),W(b,6)]),N=j.map((e,t)=>M[t][0].map(t=>46*I(1-e.sum/(e.base-e.top)+t*.22)));for(let e=0,a=0;e<k;e++){let o=(e+.5)*(n+r)/k-n;for(;a<j.length-1&&o>=j[a].base;)a++;let[s,c]=T[(t.find(e=>o<e.base)||t[m-1]).form],l=I(Math.min(o-s,c-o)*.1/26),u=j[a],d=N[Math.max(0,a-1)],f=N[a],p=N[Math.min(j.length-1,a+1)],h=o-u.top,g=u.base-o,_=u.base-u.top;for(let t=0;t<64;t++){let n=f[t]-d[t],r=p[t]-f[t],o=Math.max(0,n)*i.up/i.out*(1+M[a][1][t]*.5),s=.42+.58*F(o*.55,o*1.25+4,h),c=1-.35*Math.exp(-h/(4+Math.max(0,n)))*I(n/14),u=I((f[t]-14)/30)*F(0,_*.5,h),m=n<0?Math.exp(-h/7)*I(-n/18):0,v=r>0?Math.exp(-g/6)*I(r/18):0,y=u*.42+m*.8-v*.7;A.set([255*I(+s),255*c,I(y/3+.5)*255,l*255],(e*64+t)*4)}}let P=(t,n,r,i,a={})=>Object.assign(new x(t,n,r,e,i),{needsUpdate:!0,...a}),L=f;return{beds:t,relief:C,cells:l,cell:4,uBeds:P(_,m,1,p,{format:u}),uInk:P(v,m,h,c),uLat:P(y,64,m,c,{wrapS:g,minFilter:L,magFilter:L}),uStep:P(A,64,k,c,{wrapS:g,minFilter:o,magFilter:L,generateMipmaps:!0}),uCol:P(E,64,a,c,{wrapS:g,minFilter:o,magFilter:L,generateMipmaps:!0,colorSpace:d,anisotropy:4})}}var et=`in vec3 position; void main() { gl_Position = vec4(position.xy, 0., 1.); }`,G=`
precision highp float; precision highp int; uniform sampler2D src; uniform int N; uniform float px, relief; uniform vec3 sun; out vec4 o;
float H(ivec2 p) { return texelFetch(src, p & (N - 1), 0).r * relief; }
float T(ivec2 p) { return texelFetch(src, (p & (N - 1)) + ivec2(N, 0), 0).r; }
float B(vec2 p) { vec2 f = fract(p - .5); ivec2 i = ivec2(floor(p - .5)); return mix(mix(H(i), H(i + ivec2(1, 0)), f.x), mix(H(i + ivec2(0, 1)), H(i + 1), f.x), f.y); }`,tt=`${G}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy); float h = H(p), t = T(p);
  vec2 s = vec2(0.); for (int j = -1; j <= 1; j++) { float w = j == 0 ? 2. : 1.; s.x += w * (H(p + ivec2(1, j)) - H(p + ivec2(-1, j))); s.y += w * (H(p + ivec2(j, 1)) - H(p + ivec2(j, -1))); }
  s /= 8. * px;
  vec2 c = vec2(p) + .5, dir = vec2(-sun.z, -sun.y); float lit = 1.; // towards the sun: south is left, up is up
  for (int i = 1; i <= 40; i++) { float k = float(i) * .75 * (1. + float(i) * .05); lit = min(lit, 1. - (B(c + dir * k) - h - sun.x * k * px) / (px * (.5 + k * .22))); }
  float open = 0.; for (int i = 0; i < 24; i++) { float a = float(i) * 2.39996, r = 1.5 + float(i) * 1.1; open += clamp((B(c + r * vec2(cos(a), sin(a))) - h) / (r * px), 0., 1.5); }
  float ao = clamp(1. - open / 24. * 1.15, .25, 1.);
  o = vec4(clamp(s / 4. + .5, 0., 1.), clamp(t * mix(1., ao, .55), 0., 1.), clamp(lit, 0., 1.));
}`,K=`${G} void main() { ivec2 p = ivec2(gl_FragCoord.xy); float s = 0.; for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) s += texelFetch(src, (p * 4 + ivec2(i, j)) , 0).r; o = vec4(s / 16.); }`;async function nt(n,r,s){let l=`./strata/`,u=await(await fetch(l+`rock.json`)).json(),d=Object.keys(u),p=s?512:1024,m=s?`_s.avif`:`.avif`,h=await Promise.all(d.map(async e=>{let t=await fetch(l+e+m);if(!t.ok)throw Error(`rock tile ${e}: ${t.status}`);return createImageBitmap(await t.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`})})),v=(e,t)=>new O(e,e,d.length,{depthBuffer:!1,format:t,type:c,generateMipmaps:!0,minFilter:o,magFilter:f,wrapS:g,wrapT:g}),x=v(p,e),S=v(p/4,P),C=new b,w=new t,T=new y(new D(2,2));T.frustumCulled=!1,C.add(T);let k={src:{value:null},N:{value:p},px:{value:1},relief:{value:1},sun:{value:r}},A=e=>new i({glslVersion:a,vertexShader:et,fragmentShader:e,uniforms:k,depthTest:!1,depthWrite:!1}),j=A(tt),M=A(K),N=n.getRenderTarget(),F=n.shadowMap.autoUpdate;return n.shadowMap.autoUpdate=!1,d.forEach((e,t)=>{let r=new E(h[t]);Object.assign(r,{flipY:!1,generateMipmaps:!1,minFilter:_,magFilter:_,needsUpdate:!0}),k.src.value=r,k.px.value=u[e].tile/p,k.relief.value=u[e].relief;for(let[e,r]of[[j,x],[M,S]])T.material=e,n.setRenderTarget(r,t),n.render(C,w);r.dispose(),h[t].close()}),n.setRenderTarget(N),n.shadowMap.autoUpdate=F,j.dispose(),M.dispose(),T.geometry.dispose(),{meta:u,names:d,shade:x.texture,height:S.texture,layer:e=>u[e].layer}}var rt=`
float slotLight(float gapFt, float deepFt) {
  float d = max(deepFt, 0.), w = 4. * gapFt, see = 1. - d / sqrt(d * d + w * w + 1.);
  return mix(mix(.05, 1., see), 1., smoothstep(150., 900., gapFt));
}
`,it=`
float wtHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
/** drops of water in a grid of cells, sliding slowly down: x = cover, y = highlight */
vec2 wtBeads(vec2 p, float t, float speed) {
  float col = floor(p.x), h = wtHash(vec2(col, 7.1)); vec2 q = vec2(p.x, p.y - t * speed * (.55 + .9 * h) + h * 31.); vec2 c = floor(q), f = fract(q) - .5;
  float k = wtHash(c); if (k > .42) return vec2(0.);
  vec2 d = (f - (vec2(wtHash(c + 3.7), wtHash(c + 9.1)) - .5) * .5) / vec2(.20, .27) / (.6 + .5 * k); float r = dot(d, d);
  return vec2(smoothstep(1., .55, r), smoothstep(.45, 0., length(d - vec2(-.32, -.38))));
}
`,q=`
uniform sampler2D uNoise, uBeds, uInk, uLat, uStep; uniform vec2 uColMap; // uColMap: ft spanned by the tall pictures, ft above datum at their top
uniform vec4 uStack; // feet above datum, cells in the lookup, feet per cell, beds
const float LAT_FT = 15360.;
int bedInt(float i) { return int(clamp(i, 0., uStack.w - 1.)); }
vec2 bedEnds(float i) { return texelFetch(uBeds, ivec2(bedInt(i), 0), 0).rg; } // top and base, ft
const float LOOSE = 5.5; // rock numbers above this are loose ground and use the soil tile, 30 ft across
vec4 bedKind(float i) { return texelFetch(uInk, ivec2(bedInt(i), 0), 0) * vec4(255., 255., 1., 1.); } // rock, its cliff-sized tile, and two random numbers
vec3 bedInk(float i) { vec3 c = texelFetch(uInk, ivec2(bedInt(i), 1), 0).rgb; return c * c; }
vec4 bedLat(float i, float n) { return textureLod(uLat, vec2(n / LAT_FT + .5 / 64., (clamp(i, 0., uStack.w - 1.) + .5) / uStack.w), 0.); }
// Wrapping noise, four channels, each about -1..1. "soft" lets the hardware pick a blurrier copy when far away; the vertex stage asks for a level.
#define NOISE(p) (texture(uNoise, p) * 2. - 1.)
#define NOISE0(p) (textureLod(uNoise, p, 0.) * 2. - 1.)
#define MID_UV(P) (P / vec2(760., 1100.) + .53)
#define SMALL_UV(P) (P / 170. + .29)
/** How far the bedding wanders from level, ft: at most 4.8 ft at a formation boundary, a little more deep inside one. mid is the 760 ft noise here. */
float wander(vec2 P, vec4 mid) {
  vec2 w = NOISE0(P / vec2(4700., 6100.)).ra; float inner = textureLod(uStep, vec2(.5 / 64., (P.y + uColMap.y) / uColMap.x), 0.).a;
  return clamp(w.x * 3.2 + mid.g * 2.2, -4.8, 4.8) + inner * 26. * w.y;
}
/** Broken edges: moves where one bed stops and the next starts by up to 2.4 ft, without bending the layers themselves. */
float ragged(vec2 P, vec4 small_) { return clamp(small_.b * 2.4 + NOISE0(P / vec2(17., 24.) + .13).r * .9, -2.4, 2.4); }
float bedAt(float d, out vec2 b) {
  int c = int(clamp((d + uStack.x) / uStack.z, 0., uStack.y - 1.)), n = int(uStack.w); vec2 q = texelFetch(uInk, ivec2(c % n, 2 + c / n), 0).rg * 255.;
  float i = floor(q.x + q.y * 256. + .5); b = bedEnds(i);
  if (d >= b.y && i < uStack.w - 1.) { i += 1.; b = bedEnds(i); }
  return i;
}
float reliefOf(float i, float n) { return bedLat(i, n).g * -12.75; }
`,at=`
${q}
attribute vec4 aNode; // north, depth, size in ft; size of its range
uniform sampler2D uGround; uniform vec4 uGroundMap; // north start, ft per sample, samples, columns
uniform highp sampler2DArray uHeight; uniform vec2 uTileMid; uniform float uFaceX, uColumn, uGrid; uniform vec3 uEye; uniform vec2 uZone; // uZone: depths this draw covers
varying vec2 vP; varying float vTop;
float groundAt(float n) {
  float x = clamp((n - uGroundMap.x) / uGroundMap.y, 0., uGroundMap.z - 1.001), i = floor(x), c = floor(uColumn), f = x - i, g = uColumn - c;
  int a = int(i), b = int(c), b1 = min(b + 1, int(uGroundMap.w) - 1);
  return mix(mix(texelFetch(uGround, ivec2(a, b), 0).r, texelFetch(uGround, ivec2(a + 1, b), 0).r, f), mix(texelFetch(uGround, ivec2(a, b1), 0).r, texelFetch(uGround, ivec2(a + 1, b1), 0).r, f), g);
}
`,ot=`
  vec2 q = aNode.xy + position.xy * aNode.z;
  float away = distance(uEye, vec3(uFaceX, -q.y, -q.x)), k = smoothstep(.86, 1., away / aNode.w);
  vec2 g = position.xy * uGrid; q -= fract(g * .5) * 2. * k * aNode.z / uGrid; // slide odd vertices onto the coarser grid before the switch
  float top = groundAt(q.x) - .5 - away * .0009; // a hair above the land, so no gap ever opens between the two
  q.y = clamp(max(q.y, top), uZone.x, uZone.y);
  float w = wander(q, NOISE0(MID_UV(q))), d = q.y + w, rag = ragged(q, NOISE0(SMALL_UV(q))); vec2 bed; float i = bedAt(d + rag, bed);
  float edge = smoothstep(0., 1.5, min(d + rag - bed.x, bed.y - d - rag)), soil = smoothstep(4., 34., q.y - top);
  vec4 kind = bedKind(i);
  bool loose = kind.x > LOOSE; float span = loose ? 30. : uTileMid.x;
  float bump = textureLod(uHeight, vec3(vec2(q.x, d) / span + kind.z * vec2(7.3, 3.1), loose ? uTileMid.y : kind.x), max(0., log2(aNode.z / uGrid / span * 256.))).r;
  float stand = (reliefOf(i, q.x) * (.75 + .25 * edge) + (bump - 1.) * 2.6) * soil - .5;
  vec3 transformed = vec3(uFaceX + stand, -q.y, -q.x) * .1;
  vP = q; vTop = top;
`,st=`
${q}
uniform sampler2D uCol; uniform highp sampler2DArray uRock;
uniform vec3 uTile; uniform vec3 uSunFace, uSunDir; // tile sizes mid, fine, macro; sun along (out, up, south)
uniform vec4 uWater, uTarget, uDeep; uniform float uT, uEmph, uSoil; // uWater: base of fresh water ft, emphasis 0..1
varying vec2 vP; varying float vTop;
${R}${rt}${it}
float rockLevel = 0., rockSun = 1., rockSky = 1., rockWet = 0., rockFade = 0., rockGloss = 0.; vec3 rockNormal = vec3(1., 0., 0.), rockGlow = vec3(0.);
vec4 tileAt(float layer, vec2 uv, float feet) { return textureLod(uRock, vec3(uv, layer), rockLevel - log2(feet)); } // feet: how many the tile spans
float ledge(float u, float v, float r, float above, float below, float rough, out float slope, out float hollow) {
  float over = above - r, under = r - below, round_ = min(3., (u + v) * .3); slope = 0.;
  if (over < 0. && u < round_) slope = (1. - u / round_) * min(1.3, -over * .5); else if (under > 0. && v < round_) slope = -(1. - v / round_) * min(1.1, under * .4);
  float len = max(0., over) * uSunFace.y / uSunFace.x * 1.25 * rough;
  hollow = 1. - .5 * exp(-u / (1. + max(0., over))) * clamp(over * .3, 0., 1.);
  return .2 + .8 * smoothstep(len - .5, len + 1.2 + len * .3, u);
}
`,ct=`
{
  float gapS = eastEdge(-vP.x * .1) - uCutX; if (gapS <= 0.) discard; // the face is only there where the earth has opened
  vec2 P = vP, dx = dFdx(vP), dy = dFdy(vP); float foot = max(length(dx), length(dy)), footY = max(abs(dx.y), abs(dy.y)); rockLevel = log2(mix(min(length(dx), length(dy)), foot, .62) * float(textureSize(uRock, 0).x));
  vec4 big = NOISE(P / vec2(2700., 3400.) + .11), half_ = NOISE(MID_UV(P)), small_ = NOISE(SMALL_UV(P));
  float w = wander(P, half_), D = P.y + w, under = P.y - vTop; vec2 Q = vec2(P.x, D);
  // which bed, and how its ledges catch the sun: from the stack itself up close, from the mipmapped picture of it far away
  float E = D + (foot < .7 ? ragged(P, small_) : clamp(small_.b * 2.4, -2.4, 2.4)); vec2 bed; float i = bedAt(E, bed); vec4 kind = bedKind(i);
  float close_ = 1. - smoothstep(.9, 2.0, footY), sun_ = 1., slope = 0., hollow = 1.; vec3 base = vec3(0.);
  if (close_ < 1.) { vec4 far = textureGrad(uCol, vec2(P.x / LAT_FT + .5 / 64., (E + uColMap.y) / uColMap.x), vec2(dx.x / LAT_FT, dx.y / uColMap.x), vec2(dy.x / LAT_FT, dy.y / uColMap.x));
    sun_ = far.a * 1.5; base = far.rgb; }
  if (close_ > 0.) {
    vec3 paint = bedInk(i); vec4 lat = bedLat(i, P.x); float u = E - bed.x, v = bed.y - E, s1, h1, r = lat.g * -12.75;
    float l1 = ledge(u, v, r, reliefOf(i - 1., P.x), reliefOf(i + 1., P.x), 1. + .55 * small_.r + .5 * half_.g, s1, h1);
    float gap = .16 + .12 * small_.b, rim = min(u, v), seam = clamp(1. - (rim - gap * .5) / max(gap, footY), 0., 1.) * min(1., gap * 2. / footY) * (.6 + .4 * half_.r);
    sun_ = mix(sun_, l1 * (1. - .75 * seam), close_); slope = s1 * close_; hollow = mix(1., h1 * (1. - .4 * seam), close_);
    vec3 own = paint * lat.r * 2.55 * (1. + (lat.b - .5) * vec3(.12, 0., -.14)); float spill = clamp(.5 - rim / max(footY, .05), 0., .5); // edge shared between two beds inside one pixel
    if (spill > 0.) { float j = u < v ? i - 1. : i + 1.; own = mix(own, bedInk(j) * bedLat(j, P.x).r * 2.55, spill); }
    base = mix(base, own, close_);
  }
  vec4 cliff = textureGrad(uStep, vec2(P.x / LAT_FT + .5 / 64., (D + uColMap.y + half_.g * 7. + small_.r * 4.) / uColMap.x), vec2(dx.x / LAT_FT, dx.y / uColMap.x), vec2(dy.x / LAT_FT, dy.y / uColMap.x));
  sun_ *= cliff.r; hollow *= cliff.g; slope += (cliff.b - .502) * 3.;
  // rock at three scales, each bed and member taking its own piece of the tile so nothing lines up or repeats
  bool loose = kind.x > LOOSE; float span = loose ? 30. : uTile.x, rock_ = loose ? uSoil : kind.x;
  vec2 uvM = Q / span + kind.z * vec2(7.3, 3.1), uvG = vec2(P.x, P.y + .4 * w) / uTile.z + kind.w * vec2(5.7, 9.1);
  float near_ = 1. - smoothstep(.10, .30, foot), wide = smoothstep(.30, 1.1, foot), vast = smoothstep(1.2, 3.6, foot); // a tile only casts shade once it is drawn near its true size, so its cracks stay crisp
  vec4 A, G;
  #ifdef ROCK_BLEND // the same rock again at another size, taking over in patches: kills the 120 ft beat. Both are read only where they meet.
    float swap_ = smoothstep(.06, .2, foot) * step(-.2, small_.g), both = swap_ * step(small_.g, .2);
    if (swap_ < .5 || both > .0) A = tileAt(rock_, uvM, span);
    if (swap_ >= .5 || both > .0) { vec4 A2 = tileAt(rock_, Q * .6180 / span + kind.z * vec2(3.7, 8.3) + .5, span * 1.618); A = both > 0. ? mix(A, A2, swap_ * smoothstep(-.12, .12, small_.g + (A2.b - A.b) * .16)) : A2; }
  #else
    A = tileAt(rock_, uvM, span);
  #endif
  // the cliff-sized tile wanders to a new random piece of itself every thousand feet or so: no period to notice
  float roam = (big.r + big.b * .6 + half_.a * .12) * 5. + kind.w * 7., leg = floor(roam), turn_ = roam - leg;
  if (turn_ < .66) G = tileAt(kind.y, uvG + sin(vec2(3., 7.) * leg) * vec2(5.3, 8.1), uTile.z);
  if (turn_ > .34) { vec4 Gb = tileAt(kind.y, uvG + sin(vec2(3., 7.) * (leg + 1.)) * vec2(5.3, 8.1), uTile.z); G = turn_ < .66 ? mix(G, Gb, smoothstep(.40, .60, turn_ + (Gb.b - G.b) * .12)) : Gb; }
  vec2 sl = (A.rg - .5) * 4.5; float tone = (A.b - .5) * 1.05, sun2 = mix(1., A.a, .95);
  sl += (G.rg - .5) * (1.6 + 3.6 * wide); tone += (G.b - .5) * mix(.40, 1., wide); sun2 *= mix(1., G.a, mix(.95, .7, vast) * wide);
  #ifdef ROCK_FINE
  if (near_ > 0.) { float layer = loose ? 6. : kind.x < 2.5 ? 6. + kind.x : 5. + kind.x; vec4 F = tileAt(layer, Q / uTile.y + kind.z * vec2(5.1, 1.7), uTile.y); sl = sl * mix(1., .8, near_) + (F.rg - .5) * 4. * near_; tone += (F.b - .5) * near_; sun2 *= mix(1., F.a, near_); }
  #endif
  tone += big.g * .11 + half_.r * .09 + small_.a * .04;
  // the cliff itself bulges and folds back over hundreds of feet
  sl += vec2(big.a * .55 + half_.b * .36 + small_.r * .14, big.b * .12 + half_.a * .14 + slope);
  // colour: darker and redder in the lows, pale and dry in the highs
  float T = .5 + tone; bool red = base.r > base.b * 2.2;
  vec3 pale = kind.x < .5 || loose ? vec3(.60, .47, .33) : kind.x < 1.5 ? vec3(.50, .40, .31) : kind.x > 4.5 ? vec3(.36, .325, .27) : vec3(.70, .655, .57);
  vec3 c = base * mix(vec3(.30, .26, .25), vec3(1.72, 1.74, 1.76), clamp(T, 0., 1.1));
  c = mix(c, mix(pale, base * 2.2, red ? .25 : .45), smoothstep(.70, 1.02, T) * .62);
  c *= 1. + (half_.g * vec3(.07, .0, -.08) + big.r * vec3(.05, 0., -.05)) * (red ? 1. : .35);
  float rough = .93;
  #ifdef ROCK_TOP
  // soil, then subsoil, then rock that is rotting in place
  float dirt = under + small_.r * 5. + half_.g * 6.;
  if (dirt < 46.) {
    vec4 S = tileAt(uSoil, vec2(P.x, under) / 30., 30.);
    float humus = 1. - smoothstep(1.6, 5.5, under + small_.b * 1.5), turn = 1. - smoothstep(9., 40., dirt);
    vec3 earth = mix(mix(vec3(.265, .115, .060), base * .8, .45) * (1. + small_.g * .2), vec3(.085, .050, .031), humus) * (.35 + 1.3 * S.b);
    c = mix(c, earth, turn); sl = mix(sl, (S.rg - .5) * 4. + sl * .25, turn); sun2 = mix(sun2, S.a, turn); sun_ = mix(sun_, 1., turn); hollow = mix(hollow, 1., turn);
  }
  // fresh water: the sandstone above the base of the aquifer is full of it
  float lift = uWater.x - P.y - small_.b * 1.4, full = smoothstep(24., 70., under + small_.g * 12. + half_.r * 10.) * smoothstep(-.7, .7, lift), crisp = 1. - smoothstep(.12, 1.1, foot);
  if (full > 0.) {
    float deep = smoothstep(uWater.x * .9, 0., lift), fill = .16 + .36 * deep * sqrt(deep) + .10 * half_.g + .05 * small_.b; // share of the pores and cracks that shows water
    float hold = smoothstep(fill + .26, fill - .22, clamp(.5 + (A.b - .5) * 1.15 + (A.a - .75) * .22 + (T - .5) * .25, 0., 1.)); // it sits in the low, open, dark places
    // slow seepage, sliding down and a little north: two sheets of ripples that cross
    float a = NOISE0(vec2(P.x * .0105 + half_.r * .22, P.y * .0035 - uT * .0125)).g, b2 = NOISE0(vec2(P.x * .027 - small_.r * .12, P.y * .0085 - uT * .021)).b;
    float thread = exp(-abs(a + b2 * .7) * 9.);
    c = mix(c, c * mix(vec3(.60, .50, .45), vec3(.385, .345, .335), deep) * mix(1.06, .80, hold) + vec3(.0, .0022, .0048) * hold, full); // soaked rock is darker and richer; only a breath of blue
    c += vec3(.030, .036, .040) * thread * full * (.15 + .85 * hold) * (.3 + .7 * deep);
    rockWet = full * mix(.55, 1.15, hold) * (.7 + .5 * deep); rough = mix(rough, mix(.70, mix(.54, .36, hold), crisp), full);
    sl = mix(sl, sl * mix(.72, .50, hold) + vec2(a, b2) * .14 * hold, full); sun2 = mix(sun2, 1., .30 * full * hold);
    if (uWater.y > 0.) { // the owner's water, made plain: an even, soft blue held in the pores, deepest at the base, light drifting slowly through it
      float on = uWater.y * full, ramp = pow(clamp(P.y / uWater.x, 0., 1.), 1.3);
      float drift = NOISE0(vec2(P.x / 1500. + uT * .004, P.y / 300. - uT * .016)).g * .6 + NOISE0(vec2(P.x / 560. - uT * .007, P.y / 120. - uT * .028)).b * .4;
      vec3 grey = vec3(dot(c, vec3(.30, .52, .18))); // the bedding shows through as light and dark under the blue
      c = mix(c, mix(c, grey, .72) * vec3(.54, .80, 1.20), on * (.45 + .35 * ramp));
      rockGlow += on * vec3(.016, .048, .105) * (.5 + 1.0 * ramp) * (1. + .45 * drift);
      vec2 fine = wtBeads(P * vec2(1.6, 1.1), uT, .9); float seeFine = 1. - smoothstep(.10, .35, foot); // up close, drops working down between grains
      rockGlow += on * vec3(.22, .36, .48) * fine.y * fine.x * seeFine;
      rockWet = mix(rockWet, 1.2, on); rough = mix(rough, .30, on); sl = mix(sl, sl * .8, on);
    }
  }
  if (abs(lift) < 60. + footY * 8.) { // where the water stops: it gathers into a thin bright seep along the top of the tight rock below, never thinner than a pixel
  float at = abs(lift - .4), tall = max(.8, footY * .9), seep = exp(-at * at / (tall * tall)) * smoothstep(40., 80., under) * (.72 + .28 * NOISE0(vec2(P.x * .006 + uT * .010, .4)).g);
  c += vec3(.085, .120, .132) * seep; rough = mix(rough, .36, seep); rockWet = max(rockWet, seep * 1.6); sun_ = mix(sun_, 1., seep * .5); }
  if (uWater.y > 0.) { // a clean line of light along the base of the fresh water, straight and true to the data
    float off = P.y - uWater.x, px = max(footY, .05), core = 1. - smoothstep(max(.35, px * .9), max(.35, px * .9) + px * 1.2, abs(off));
    float halo = exp(-max(0., -off) / 3.5) * step(off, 0.) * .12 + exp(-abs(off) / max(.9, px * 2.5)) * .22, line = uWater.y * smoothstep(20., 60., under);
    rockGlow += vec3(.55, .82, 1.0) * (core * 2.6 + halo) * line; c *= 1. - .25 * line * smoothstep(0., 40., off) * (1. - smoothstep(60., 140., off)); // dry rock just below reads darker
  }
  #endif
  // the target: the same dark rock, a little better lit, with the faint sheen of oil
  c *= 1. - .13 * uEmph;
  #ifdef ROCK_TARGET
  if (uEmph > 0.) {
    float pay = smoothstep(-1.5, 1.5, E - uTarget.x) * (1. - smoothstep(-1.5, 1.5, E - uTarget.y)), sheen = smoothstep(-.25, .55, half_.g + small_.r * .5) * (.45 + .55 * clamp(.5 + tone * 1.4, 0., 1.));
    c = mix(c, c * mix(vec3(1.), vec3(2.0, 1.85, 1.67), uEmph) + vec3(.024, .0180, .0112) * sheen * uEmph, pay);
  }
  #endif
  #ifdef ROCK_FADE
  rockFade = smoothstep(uDeep.x, uDeep.y, P.y + big.r * 260. + half_.g * 90.); c *= 1. - rockFade;
  #endif
  float slot = slotLight(gapS * 10., under);
  rockNormal = normalize(vec3(1., sl.y, sl.x)); rockSun = sun_ * sun2 * slot; rockSky = hollow * mix(1., .55 + .45 * sun2, .5) * slot; rockGlow *= mix(1., slot, .5);
  diffuseColor.rgb = max(c, vec3(.002));
  rockGloss = 1. - rough;
}
`,lt=`
{
  #ifdef ROCK_TOP
  vec3 sky = reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(.002)), sunny = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(.002)); // light falling here, over pi
  #endif
  reflectedLight.directDiffuse *= rockSun; reflectedLight.indirectDiffuse *= rockSky; totalEmissiveRadiance += rockGlow;
  #ifdef ROCK_TOP
  if (rockGloss > .12) {
    vec3 eye = normalize(vViewPosition), toSun = normalize((viewMatrix * vec4(uSunDir, 0.)).xyz), h = normalize(eye + toSun);
    float nh = max(dot(normal, h), 0.), nv = max(dot(normal, eye), 0.), m = mix(5., 120., rockGloss * rockGloss), rim = .04 + .30 * pow(1. - nv, 5.);
    reflectedLight.directDiffuse += sunny * rockSun * rim * (m + 8.) * .42 * pow(nh, m) * rockWet;
    vec3 back = reflect(-eye, normal); float up = (viewMatrix * vec4(0., 1., 0., 0.)).y * back.y + (viewMatrix * vec4(0., 1., 0., 0.)).z * back.z;
    reflectedLight.indirectDiffuse += sky * rockSky * rim * rockWet * (1.6 + 2.6 * smoothstep(-.1, .7, up));
  }
  #endif
}
`,J=320,ut=56,dt=(e,t)=>{let n=e*2-1;return t*Math.sign(n)*Math.abs(n)**1.5};function en(e,t,{deepest:n,fade:r,tier:i}){let a=new Float32Array(J),o=new x(a,J,1,P,p);o.needsUpdate=!0;let s={uTop:{value:o},uDeepFt:{value:Math.min(n,r[1]+400)}},c=[],u=[];for(let e=0;e<ut;e++)for(let t=0;t<J;t++)c.push(t/319,e/55,0);for(let e=0;e<55;e++)for(let t=0;t<319;t++){let n=e*J+t,r=n+1,i=n+J,a=i+1;u.push(n,i,r,r,i,a)}let d=new T;d.setAttribute(`position`,new l(c,3)),d.setIndex(u);let f=new k;f.name=`strata east wall`,f.defines=i.name===`low`?{}:{WALL_FINE:``},f.onBeforeCompile=e=>{Object.assign(e.uniforms,t,s),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        ${R}
        uniform sampler2D uTop, uNoise; uniform float uDeepFt; varying vec3 vWall;
        float wallX(float z) { float g = eastEdge(z) - uCutX; return uCutX + g - 1.6 * (1. - smoothstep(0., .6, g)); } // tucked behind the face's relief where it closes
        float wallTop(float u) { float x = u * ${319 .toFixed(1)}, i = min(floor(x), ${318 .toFixed(1)}); return mix(texelFetch(uTop, ivec2(int(i), 0), 0).r, texelFetch(uTop, ivec2(int(i) + 1, 0), 0).r, x - i); }`).replace(`#include <beginnormal_vertex>`,`
        float sz = position.x * 2. - 1., zS = uGap.y * sign(sz) * pow(abs(sz), 1.5), lean = (wallX(zS + .5) - wallX(zS - .5));
        vec3 objectNormal = normalize(vec3(-1., 0., lean));`).replace(`#include <begin_vertex>`,`
        float under = position.y * position.y * uDeepFt, top = wallTop(position.x), n = -zS * 10.;
        vec4 nz = textureLod(uNoise, vec2(n / 140., (under - top * 10.) / 90.), 0.) * 2. - 1.;
        vec3 transformed = vec3(wallX(zS) + (nz.r * .9 + nz.g * .45) * .1 * smoothstep(0., 8., under), top - under * .1, zS);
        vWall = vec3(n, -transformed.y * 10., under);`);let n=e.fragmentShader.replace(`#include <common>`,`#include <common>
        ${q}${R}${rt}${it}
        uniform sampler2D uCol; uniform highp sampler2DArray uRock; uniform vec3 uTile; uniform vec4 uWater, uDeep; uniform float uT, uSoil;
        varying vec3 vWall; vec3 wallN = vec3(-1., 0., 0.), wallGlow = vec3(0.); float wallSlot = 1., wallFade = 0., wallFacing = 1.;`).replace(`#include <map_fragment>`,`{
        vec2 P = vWall.xy; float under = vWall.z, gapS = eastEdge(-P.x * .1) - uCutX; if (gapS <= 0.) discard;
        float foot = max(length(dFdx(P)), length(dFdy(P)));
        vec4 half_ = NOISE(MID_UV(P)), small_ = NOISE(SMALL_UV(P));
        float D = P.y + wander(P, half_); vec2 bed; float i = bedAt(D + clamp(small_.b * 2.4, -2.4, 2.4), bed); vec4 kind = bedKind(i);
        bool loose = kind.x > LOOSE; float span = loose ? 30. : uTile.x;
        vec3 base = texture(uCol, vec2(P.x / LAT_FT + .5 / 64., (D + uColMap.y) / uColMap.x)).rgb;
        vec4 A = texture(uRock, vec3(vec2(P.x, D) / span + kind.z * vec2(7.3, 3.1), loose ? uSoil : kind.x));
        #ifdef WALL_FINE
        vec4 A2 = texture(uRock, vec3(vec2(P.x, D) / (span * .21) + kind.z * vec2(3.1, 5.3), loose ? uSoil : kind.x)); A = mix(A, A2, .4 * (1. - smoothstep(.08, .3, foot)));
        #endif
        float T = .5 + (A.b - .5) * 1.05 + half_.r * .09 + small_.a * .04;
        vec3 c = base * mix(vec3(.30, .26, .25), vec3(1.72, 1.74, 1.76), clamp(T, 0., 1.1)) * .80 * (.45 + .7 * A.a); // the tiles' own shade picks out cracks and ledges
        vec2 sl = (A.rg - .5) * 4.5 + vec2(half_.b * .36, half_.a * .14);
        // a lip of grass roots and dark topsoil, then red subsoil rotting into rock
        float dirt = under + small_.r * 5. + half_.g * 6.;
        if (dirt < 46.) {
          float humus = 1. - smoothstep(1.6, 5.5, under + small_.b * 1.5), turn = 1. - smoothstep(9., 40., dirt);
          vec3 earth = mix(mix(vec3(.265, .115, .060), base * .8, .45) * (1. + small_.g * .2), vec3(.085, .050, .031), humus) * (.35 + 1.3 * A.b);
          c = mix(c, earth, turn); sl = mix(sl, (A.rg - .5) * 3., turn);
          float roots = (1. - smoothstep(.25, 1.1, under + small_.r * .5)) * (.6 + .4 * half_.g); c = mix(c, vec3(.055, .060, .030), roots);
        }
        // the owner's water reaches across the opening too
        float lift = uWater.x - P.y - small_.b * 1.4, full = smoothstep(24., 70., under + small_.g * 12.) * smoothstep(-.7, .7, lift);
        if (full > 0.) { c *= mix(vec3(1.), vec3(.62, .55, .50), full * (1. - uWater.y)); // soaked rock is darker; while the film is about the water, the same blue as the face
          float on = uWater.y * full, ramp = pow(clamp(P.y / uWater.x, 0., 1.), 1.3); vec3 grey = vec3(dot(c, vec3(.30, .52, .18)));
          c = mix(c, mix(c, grey, .72) * vec3(.54, .80, 1.20), on * (.45 + .35 * ramp)); wallGlow += on * vec3(.016, .048, .105) * (.5 + ramp); }
        if (uWater.y > 0.) { float off = abs(P.y - uWater.x), px = max(foot, .05);
          wallGlow += vec3(.55, .82, 1.0) * (1. - smoothstep(max(.35, px * .9), max(.35, px * .9) + px * 1.2, off)) * 1.6 * uWater.y * smoothstep(20., 60., under); }
        wallFade = smoothstep(uDeep.x, uDeep.y, P.y + half_.g * 90.); c *= 1. - wallFade;
        wallSlot = slotLight(gapS * 10., under) * .85; wallFacing = clamp(1.6 - gapS * 10. / 2500., .25, 1.); // how much of the sunlit face it sees
        wallN = normalize(vec3(-1., sl.y, -sl.x));
        diffuseColor.rgb = max(c, vec3(.002));
      }`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(wallN, 0.)).xyz);`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.95, .60, .42) * .55 * wallFacing * (1. - wallFade); // warm light thrown back by the sunlit face opposite
reflectedLight.directDiffuse *= wallSlot; reflectedLight.indirectDiffuse *= wallSlot; totalEmissiveRadiance += wallGlow * mix(1., wallSlot, .5);`).replace(`#include <envmap_fragment>`,``).replace(`#include <opaque_fragment>`,`#ifdef WALK_AIR
        outgoingLight = mix(outgoingLight, wkVoidColor(normalize(wkRay())), wallFade);
        #endif
        #include <opaque_fragment>`);for(let t of[`beginnormal_vertex`,`begin_vertex`])if(e.vertexShader.includes(`#include <${t}>`))throw Error(`three.js changed: strata wall cannot find ${t}`);for(let e of[`map_fragment`,`normal_fragment_maps`,`aomap_fragment`])if(n.includes(`#include <${e}>`))throw Error(`three.js changed: strata wall cannot find ${e}`);e.fragmentShader=n};let m=new y(d,f);m.name=`strata east wall`,m.frustumCulled=!1,m.receiveShadow=!0,m.castShadow=!1;let h=new j;h.add(m),h.name=`strata east wall`;let g=new M(NaN,NaN,NaN),_=null;return{object:h,warm(){m.visible=!0},update(t){let n=e.shared.uGap.value,r=e.shared.uCutX.value;if(m.visible=t.cut>0&&n.x>0,!(!m.visible||g.equals(n)&&_===e.heightAt)){g.copy(n),_=e.heightAt;for(let t=0;t<J;t++){let i=dt(t/319,n.y),o=r+n.x*Math.max(0,Math.min(1,(n.y-Math.abs(i))/n.z));a[t]=e.heightAt(o,i)||0}o.needsUpdate=!0}}}}var tn=900,nn=3400,rn=40960,Y=24,an=2.1,on=20,sn=900;function cn(e){let t=new Float32Array(e*e*4),n=B(4711);for(let r=0;r<4;r++){let i=0;for(let i=0,a=4,o=1;i<5;i++,a*=2,o*=.52){let i=Array.from({length:a*a},()=>{let e=n()*Math.PI*2;return[Math.cos(e),Math.sin(e)]}),s=(e,t,n,r)=>{let o=i[t*a+e];return o[0]*n+o[1]*r};for(let n=0;n<e;n++)for(let i=0;i<e;i++){let c=i/e*a,l=n/e*a,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d,m=f*f*f*(f*(f*6-15)+10),h=p*p*p*(p*(p*6-15)+10),g=(u+1)%a,_=(d+1)%a;t[(n*e+i)*4+r]+=o*((s(u,d,f,p)*(1-m)+s(g,d,f-1,p)*m)*(1-h)+(s(u,_,f,p-1)*(1-m)+s(g,_,f-1,p-1)*m)*h)}}for(let e=r;e<t.length;e+=4)i=Math.max(i,Math.abs(t[e]));for(let e=r;e<t.length;e+=4)t[e]/=i}return t}async function ln(t){let{well:i,renderer:a,camera:o,tier:u,sunDirection:d,shared:m}=t,_=i.data,b=_.formations,T=b[b.length-1],E=u.name===`low`,D=u.name===`medium`,O=T.base+nn,R=await nt(a,d,u.textures<1),z={out:d.x,up:d.y,south:d.z},B=ce(b,tn,O),V=de(B,{up:tn,down:O,sun:z,rows:Math.min(E?4096:8192,a.capabilities.maxTextureSize),macroLayer:R.layer}),te=cn(256),ne=new Uint8Array(te.length);te.forEach((e,t)=>{ne[t]=Math.round((e*.5+.5)*255)});let re=new x(ne,256,256,e,c);Object.assign(re,{wrapS:g,wrapT:g,minFilter:h,magFilter:f,generateMipmaps:!0,needsUpdate:!0});let H=4097,ie=new Float32Array(H),ae=new x(ie,H,1,P,p),U=null,oe=null,se=0,W=0;function ue(){U=t.sectionX,oe=t.heightAt,se=W=0;let e=m.pBox?.value,n=_.pad,r=e?e.y:-(n.north||0)*L,i=e?e.w:n.lengthNS/2*L,a=e?e.z:n.widthEW/2*L,o=e?e.x:(n.east||0)*L,s=Math.abs(t.sectionX-o)<a+3;for(let e=0;e<H;e++){let n=-(e*20-rn)*L,a=s?F(i+4,i+1,Math.abs(n-r)):0,o=-(t.heightAt(t.sectionX,n)||0)/L+a;ie[e]=o,se=Math.min(se,o),W=Math.max(W,o)}ae.needsUpdate=!0}ue();let et=_.groundwater,G=b.find(e=>e.target)||T,tt=R.meta.sandstone_mid.tile,K={uNoise:re,uBeds:V.uBeds,uInk:V.uInk,uLat:V.uLat,uCol:V.uCol,uStep:V.uStep,uRock:R.shade,uHeight:R.height,uGround:ae,uStack:new C(tn,V.cells,V.cell,B.length),uGroundMap:new C(-40960,20,H,1),uTileMid:new A(tt,R.layer(`soil_mid`)),uFaceX:0,uColumn:0,uGrid:Y,uEye:new M,uColMap:new A(tn+O,tn),uTile:new M(tt,R.meta.sandstone_fine.tile,R.meta.massive_macro.tile),uSunFace:new M(z.out,z.up,z.south),uSunDir:d.clone().normalize(),uWater:new C(et.base,0,0,0),uTarget:new C(G.top,G.base,0,0),uDeep:new C(T.base-250,T.base+2600,0,0),uT:0,uEmph:0,uSoil:R.layer(`soil_mid`)};for(let e in K)K[e]={value:K[e]};Object.assign(K,{uCutX:m.uCutX,uGap:m.uGap});let rt=T.base-250-360,it=Math.min(rt,Math.max(et.base+170,W+80)),q=[[`ROCK_TOP`,-1e5,it],[`ROCK_DEEP`,it,rt],[`ROCK_FADE`,rt,1e6]].map(([e,t,n])=>({name:e,from:t,to:n})),J=(e,t,n)=>{if(!e.includes(t))throw Error(`three.js changed: strata cannot find ${t}`);return e.replace(t,n)},ut=e=>{let t=new k;t.name=`strata ${e.name}`,t.defines={...t.defines,[e.name]:``,...G.top-10<e.to&&G.base+10>e.from?{ROCK_TARGET:``}:{},...E?{}:{ROCK_FINE:``},...E||D?{}:{ROCK_BLEND:``}};let n={value:new A(e.from,e.to)};return t.onBeforeCompile=t=>{Object.assign(t.uniforms,K,{uZone:n}),t.vertexShader=J(J(J(t.vertexShader,`#include <common>`,`#include <common>
${at}`),`#include <beginnormal_vertex>`,`vec3 objectNormal = vec3(1., 0., 0.);`),`#include <begin_vertex>`,ot);let r=J(t.fragmentShader,`#include <common>`,`#include <common>
${st}`);r=J(r,`#include <map_fragment>`,ct),r=J(r,`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(rockNormal, 0.)).xyz);`),r=J(r,`#include <aomap_fragment>`,lt),r=J(r,`#include <envmap_fragment>`,``),e.name===`ROCK_FADE`&&(r=J(r,`#include <opaque_fragment>`,`#ifdef WALK_AIR
      outgoingLight = mix(outgoingLight, wkVoidColor(normalize(wkRay())), rockFade); // past the last layer the rock sinks into the dark around it
      #endif
      #include <opaque_fragment>`)),t.fragmentShader=r},t},dt=[],ln=[];for(let e=0;e<=Y;e++)for(let t=0;t<=Y;t++)dt.push(t/Y,e/Y,0);for(let e=0;e<Y;e++)for(let t=0;t<Y;t++){let n=e*25+t,r=n+1,i=n+Y+1,a=i+1;t+e&1?ln.push(n,i,r,r,i,a):ln.push(n,i,a,n,a,r)}let un=new l(dt,3),X=new j;X.name=`strata`,X.visible=!1;for(let e of q){e.nodes=new Float32Array(sn*4),e.count=0;let t=e.grid=new v;t.setAttribute(`position`,un),t.setIndex(ln),t.instanceCount=0,t.setAttribute(`aNode`,e.attribute=new S(e.nodes,4).setUsage(n));let r=e.mesh=new y(t,ut(e));r.name=r.material.name,r.frustumCulled=!1,r.receiveShadow=!0,r.castShadow=!1,X.add(r)}let dn=10240,er=E?an*.6:an,tr=0,nr=new s,rr=new w,Z=new Float64Array(34),ir=new r;function Q(e,t,n,r,i,a){if(e>tr||e+n<-tr)return;let o=K.uFaceX.value*L;if(ir.min.set(o-2,-(t+n)*L,-(e+n)*L),ir.max.set(o+.5,-t*L,-e*L),!nr.intersectsBox(ir))return;let s=Math.max(e-i,0,i-e-n),c=Math.max(t-a,0,a-t-n),l=Math.hypot(r,s,c);if(n/2>=on&&l<n*er){let o=n/2;Q(e,t,o,r,i,a),Q(e+o,t,o,r,i,a),Q(e,t+o,o,r,i,a),Q(e+o,t+o,o,r,i,a)}else for(let r of q)if(t<r.to&&t+n>r.from&&r.count<sn){let i=r.count++*4,a=r.nodes;a[i]=e,a[i+1]=t,a[i+2]=n,a[i+3]=n*er*2}}function ar(){let e=!0,t=o.matrixWorld.elements,n=o.projectionMatrix.elements;for(let r=0;r<16;r++)(Z[r]!==t[r]||Z[16+r]!==n[r])&&(e=!1),Z[r]=t[r],Z[16+r]=n[r];if(Z[32]!==K.uFaceX.value&&(e=!1),Z[32]=K.uFaceX.value,tr=m.uGap.value.y/L,Z[33]!==tr&&(e=!1),Z[33]=tr,e)return;nr.setFromProjectionMatrix(rr.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),N,o.reversedDepth);let r=K.uEye.value.set(t[12]/L,t[13]/L,t[14]/L),i=r.x-K.uFaceX.value;for(let e of q)e.count=0;let a=Math.floor(se/1280)*1280;if(i>0)for(let e=a;e<O+6e4;e+=dn)for(let t=-40960;t<rn;t+=dn)Q(t,e,dn,i,-r.z,-r.y);for(let e of q)e.grid.instanceCount=e.count,e.mesh.visible=e.count>0,e.attribute.clearUpdateRanges(),e.attribute.addUpdateRange(0,e.count*4),e.attribute.needsUpdate=!0}let or=!1,sr=X.updateMatrixWorld.bind(X);X.updateMatrixWorld=e=>{sr(e),X.visible&&or&&(o.updateMatrixWorld(),ar())};let cr=(e,t)=>(e%t+t)%t,$=(e,t,n)=>{let r=cr(e,1)*256-.5,i=cr(t,1)*256-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=(e,t)=>te[(cr(t,256)*256+cr(e,256))*4+n];return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c},lr=e=>{let t=0,n=B.length-1;for(;t<n;){let r=t+n>>1;e>=B[r].base?t=r+1:n=r}return t},ur=b.map((e,t)=>[t?e.top:-900,t===b.length-1?O:e.base]),dr=(e,t)=>I($(e/170+.29,t/170+.29,2)*2.4+$(e/17+.13,t/24+.13,0)*.9,-2.4,2.4);function ei(e,t){let[n,r]=ur.find(e=>t<e[1])||ur[ur.length-1];return I($(e/4700,t/6100,0)*3.2+$(e/760+.53,t/1100+.53,1)*2.2,-4.8,4.8)+I(Math.min(t-n,r-t)*.1,0,26)*$(e/4700,t/6100,3)}X.userData.faceOffset=(e,t,n)=>{let r=-t/L,i=lr(n+ei(r,n)+dr(r,n)),a=cr(r/le,1)*64,o=Math.floor(a),s=a-o,c=V.relief[i];return-(1.6-(c[o%64]*(1-s)+c[(o+1)%64]*s))*L},X.userData.beds=B;let ti=2;function ni(){ti--;for(let e of q)e.nodes.fill(0,0,4),e.grid.instanceCount=1,e.attribute.needsUpdate=!0,e.mesh.visible=!0;X.visible=!0,Z[32]=NaN}let ri=en(t,K,{deepest:O,fade:[T.base-250,T.base+2600],tier:u});X.add(ri.object);let ii=null,ai=ee(`curve`).t0;return{object:X,zones:q,nodes:()=>q.reduce((e,t)=>e+t.count,0),setEmphasis(e){ii=e},update(e){X.visible=or=e.cut>0,or?((t.sectionX!==U||t.heightAt!==oe)&&ue(),K.uFaceX.value=t.sectionX/L,K.uColumn.value=0,K.uT.value=e.t,K.uEmph.value=ii??F(ai,ai+3,e.t),K.uWater.value.y=e.water,ri.update(e)):ti>0&&(ni(),ri.warm())}}}export{ln as createStrata};
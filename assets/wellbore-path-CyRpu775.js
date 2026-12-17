import{$r as e,A as t,Rt as n,U as r,ar as i,ea as a,ft as o,j as s,mr as c,pa as l,ro as u,ta as d}from"./three.core-DbXhRA8X.js";import{t as f}from"./three.module-zSRynHhD.js";import{a as p,o as m,r as h,s as g,t as _}from"./units-D5R03jxl.js";import{t as v}from"./cut-D0szRmAb.js";var y=_/12,b=2048,x=new u(1,0,0),S=1.2,C=.74,w=e=>(1+(Math.max(0,e-S)/S)**(4*C))**.25;function T(e,t,n={p:new u,T:new u,B1:new u,B2:new u}){let r=e.at(t);return n.p.set(...g(r.n,r.e,r.v)),n.T.set(r.t[1],-r.t[2],-r.t[0]).normalize(),n.B1.copy(x).addScaledVector(n.T,-n.T.x).normalize(),n.B2.crossVectors(n.T,n.B1),n}function E(t){let{well:r,camera:i}=t,a=r.td.md,s=new Float32Array(b*2*4),c=e=>(r.casing.find(t=>e<=t.depth)||r.casing.at(-1)).hole/2;for(let e=0;e<b;e++){let t=a*e/2047,n=r.at(t),i=0;for(let e=-8;e<=8;e++)i+=c(Math.max(0,Math.min(a,t+e*20)))/17;s.set([...g(n.n,n.e,n.v),n.v],e*4),s.set([n.t[1],-n.t[2],-n.t[0],i],(b+e)*4)}let l=new o(s,b,2,e,n);l.needsUpdate=!0;let d={uCutX:t.shared.uCutX,uGap:t.shared.uGap,uPath:{value:l},uTd:{value:a},uEye:{value:new u},uLens:{value:1},uAxisDistance:{value:0},uSun:{value:t.sunDirection},uAnchor:{value:0},uAnchorNear:{value:0},uT:{value:0},uGrain:{value:null},uRock:{value:D(r)},uRockDepth:{value:r.data.formations.at(-1).base}},f=()=>Math.tan(i.fov*Math.PI/360)/i.zoom/Math.tan(Math.PI/10),v=T(r,0),y=new u,x={eyeMd:0,scaleAt(e){let t=e.distanceTo(i.position);return w(p(d.uAxisDistance.value,t,m(7,18,t))*d.uLens.value)}};return{uniforms:d,view:x,refresh:function(){let e=i.position;d.uEye.value.copy(e),d.uLens.value=f();let t=1/0,n=0;for(let r=0;r<b;r+=4){let i=(s[r*4]-e.x)**2+(s[r*4+1]-e.y)**2+(s[r*4+2]-e.z)**2;i<t&&(t=i,n=r)}x.eyeMd=a*n/2047;for(let t=0;t<3;t++)T(r,x.eyeMd,v),y.subVectors(e,v.p),t<2&&(x.eyeMd=h(x.eyeMd+y.dot(v.T)/_,0,a));d.uAxisDistance.value=y.length(),d.uAnchor.value=Math.round(x.eyeMd/8192)*8192,d.uAnchorNear.value=Math.round(x.eyeMd/256)*256},lens:f}}function D(t){let i=t.data.formations,a=i.at(-1).base,s=1024,c=new Float32Array(s*4),l=new r;for(let e=0;e<s;e++){let t=(e+.5)/s*a,n=i.find(e=>t<e.base)||i.at(-1);l.set(n.color);let r=1+.1*Math.sin(t*.043+2*Math.sin(t*.011))+.07*Math.sin(t*.19+3*Math.sin(t*.031));c.set([l.r*r,l.g*r,l.b*r,1],e*4)}let u=new o(c,s,1,e,n);return u.needsUpdate=!0,u}var O=`
#define INCH ${y.toFixed(8)}
#define FOOT ${_.toFixed(6)}
uniform highp sampler2D uPath; uniform float uTd, uLens, uT, uAnchor, uAnchorNear, uAxisDistance; uniform vec3 uEye, uSun;
${v}
vec3 wP, wT, wB1, wB2; float wTvd, wHole;
void wbPath(float md) {
  float x = clamp(md / uTd, 0., 1.) * ${2047 .toFixed(1)}, i = min(floor(x), ${2046 .toFixed(1)}), f = x - i, h = uTd / ${2047 .toFixed(1)} * FOOT;
  ivec2 a = ivec2(int(i), 0), b = a + ivec2(1, 0), r = ivec2(0, 1);
  vec4 pa = texelFetch(uPath, a, 0), pb = texelFetch(uPath, b, 0), ta = texelFetch(uPath, a + r, 0), tb = texelFetch(uPath, b + r, 0);
  float f2 = f * f, f3 = f2 * f;
  // measured from the nearer end so large coordinates do not lose precision
  wP = pa.xyz + (pb.xyz - pa.xyz) * (3. * f2 - 2. * f3) + h * ((f3 - 2. * f2 + f) * ta.xyz + (f3 - f2) * tb.xyz);
  wT = normalize(mix(ta.xyz, tb.xyz, f)); wP += wT * (md - clamp(md, 0., uTd)) * FOOT;
  wTvd = mix(pa.w, pb.w, f); wHole = mix(ta.w, tb.w, f);
  wB1 = normalize(vec3(1., 0., 0.) - wT * wT.x); wB2 = cross(wT, wB1);
}
float wbWiden(vec3 p) {
  float d = distance(p, uEye), q = mix(uAxisDistance, d, smoothstep(7., 18., d)) * uLens;
  return pow(1. + pow(max(q / ${S.toFixed(2)} - 1., 0.), ${(4*C).toFixed(3)}), .25);
}
float wbScaleAt(float md) { wbPath(md); return wbWiden(wP); }
/** Has the earth opened where the hole's axis runs, at the point last placed by wbPath? Where it has not, nothing is drawn. */
bool wbOpen() { return opened(wP); }
// Pull only the depth towards the eye: a widened hole is wider than its distance to the rock face behind it.
// No pull where the earth is still closed, and never so much that the pulled point would rise above the ground:
// from above, the pad covers the top of the well.
vec4 wbProject(vec4 mv, float pull) {
  // At true scale use the actual mesh depths. Offsetting just one corner behind the eye can
  // put an entire long triangle of the fluid surface in front of the tool.
  if (uAxisDistance <= 2.) return projectionMatrix * mv;
  pull *= smoothstep(2., 9., uAxisDistance);
  float rise = (uEye.y - wP.y) / distance(uEye, wP); if (rise > 0.) pull = min(pull, max(0., -wP.y - .4) / rise);
  if (!wbOpen()) pull = 0.;
  vec4 c = projectionMatrix * mv; float z = mv.z + min(pull, -.6 * mv.z);
  c.z = (projectionMatrix[2][2] * z + projectionMatrix[3][2]) / -z * c.w; return c;
}
`,k=`
varying float vMd, vS, vTvd, vMdLocal, vMdFar, vUp, vShut; varying vec2 vOw; varying vec3 vToEye, vToSun; varying vec4 vX;
`,A=`
#define INCH ${y.toFixed(8)}
uniform sampler2D uGrain, uRock; uniform float uAnchor, uRockDepth, uT;
/**
 * Tiling noise whose grain grows along the hole together with the widened diameter, without popping.
 * across: feet as drawn. The other axis is dir * measured depth + from. slide: drift in tiles.
 * Depth is split into a small local part and the rest, because 21,000 ft in one float leaves no room for detail.
 */
vec3 wbGrain(float across, float dir, float from, float tile, float slide) {
  float L = log2(max(vS, 1.)), i = floor(L), y = (i < 4.5 ? dir * vMdLocal + mod(from, 256.) : dir * vMdFar + from) / (tile * exp2(i));
  vec2 k = vec2(across / tile, y - slide), gx = vec2(dFdx(across), dFdx(vMdLocal) / vS) / tile, gy = vec2(dFdy(across), dFdy(vMdLocal) / vS) / tile;
  return mix(textureGrad(uGrain, k, gx, gy).rgb, textureGrad(uGrain, vec2(k.x, y * .5 - slide), gx, gy).rgb, L - i);
}
vec3 wbRock(float tvd) { return texture2D(uRock, vec2(tvd / uRockDepth, .5)).rgb; }
/** Where the line from this point towards dir crosses the cut plane, in inches across the hole. */
float wbExit(vec3 dir) { return vOw.y - vOw.x / max(dir.x, 1e-3) * dir.y; }
/** Sunlight reaching a point inside an opening of half-width R with a pipe of radius p on the axis. */
float wbSun(float R, float p) {
  if (vToSun.x <= 0.) return 0.;
  float lit = 1. - smoothstep(R * .86, R * 1.1, abs(wbExit(vToSun)));
  vec2 d = normalize(vToSun.xy); float side = abs(vOw.x * d.y - vOw.y * d.x), ahead = -dot(vOw, d);
  return lit * mix(1., smoothstep(p * .8, p * 1.25, side), step(0., ahead) * step(.01, p));
}
vec3 wbBump(vec3 N, float h) { // h in scene units
  vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
  return normalize(abs(det) * N - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2));
}
`;function j(e,{params:t={},uniforms:n={},vertexHead:r=``,vertex:i,fragmentHead:a=``,color:o,pull:s=2.2}){let l=new c({roughness:.6,metalness:0,...t});return l.onBeforeCompile=t=>{Object.assign(t.uniforms,e.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${O}${k}${r}`).replace(`#include <beginnormal_vertex>`,`
        float md = 0., scale = -1.; vec2 ow = vec2(0.); vec3 nl = vec3(1., 0., 0.); bool hide = false; vX = vec4(0.);
        ${i}
        wbPath(md); float sc = scale < 0. ? wbWiden(wP) : scale; mat3 fr = mat3(wB1, wB2, wT);
        vec3 wPos = wP + (wB1 * ow.x + wB2 * ow.y) * sc * INCH;
        vMd = md; vUp = wPos.y; vShut = wbOpen() ? 0. : 1.; vMdLocal = md - uAnchorNear; vMdFar = md - uAnchor; vS = sc; vTvd = wTvd; vOw = ow; vToEye = (uEye - wPos) * fr; vToSun = uSun * fr;
        vec3 objectNormal = fr * nl;`).replace(`#include <begin_vertex>`,`vec3 transformed = wPos;`).replace(`#include <project_vertex>`,`
        vec4 mvPosition = vec4(mat3(viewMatrix) * (wPos - cameraPosition), 1.);
        gl_Position = hide ? vec4(2., 2., 2., 1.) : wbProject(mvPosition, ${s.toFixed(2)} * wHole * INCH * sc);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${k}${A}${a}`).replace(`#include <map_fragment>`,`
        if (vUp > 0. || vShut > .5) discard; // nothing above ground, however long widening makes a part, and nothing in closed earth
        float rough = roughness, metal = metalness, sun = 1., occ = 1., bump = 0.; vec3 glow = vec3(0.);
        ${o}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = rough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metal;`).replace(`#include <normal_fragment_maps>`,`if (bump != 0.) normal = wbBump(normal, bump * vS * INCH);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += glow;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
        #ifdef USE_ENVMAP
          radiance = getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
        #endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= sun; reflectedLight.directSpecular *= sun;
        reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ;`)},l.customProgramCacheKey=()=>`wb${l.id}`,l}function M(e,n,r,i,a,o){let c=new s,l=Object.fromEntries(Object.entries(r).map(([t,r])=>[t,new Float32Array(e*n*r)])),u=[];for(let t=0;t<e;t++)for(let s=0;s<n;s++){let c=i(t,s),d=t*n+s;for(let e in c)l[e].set(c[e],d*r[e]);t<e-1&&s<n-1&&!a?.(t,s)&&(o?u.push(d,d+n+1,d+1,d,d+n,d+n+1):u.push(d,d+1,d+n+1,d,d+n+1,d+n))}for(let e in l)c.setAttribute(e,new t(l[e],r[e]));return c.setIndex(u),c}function N(e,t,n,r,i=[]){let a=[t],o=t;for(;o<n;){let t=e.at(o).t,s=e.at(Math.min(n,o+50)).t,c=Math.acos(Math.min(1,t[0]*s[0]+t[1]*s[1]+t[2]*s[2])),l=Math.min(n,o+Math.max(8*r,Math.min(60,.022*r/Math.max(c/50,1e-5))));for(let e of i)e>o&&e<l&&(l=e);n-l<2&&(l=n),a.push(o=l)}return a}function P(e,t,n=0){t.isMeshStandardMaterial&&!e.attributes.normal&&e.setAttribute(`normal`,e.attributes.position);let r=new i(e,t);return r.frustumCulled=!1,r.renderOrder=n,r.matrixAutoUpdate=!1,r}function F(e,t){let n=new a,r=new d({side:1,depthWrite:!1,uniforms:{uSun:{value:t}},vertexShader:`varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 d; uniform vec3 uSun;
      float box(vec3 n, vec3 c, vec3 u, vec2 s) { vec3 r = normalize(cross(c, u)), v = cross(r, c); vec2 q = abs(vec2(dot(n, r), dot(n, v))) - s; return dot(n, c) > 0. ? smoothstep(.12, 0., max(q.x, q.y)) : 0.; }
      void main() { vec3 n = normalize(d);
        vec3 c = mix(vec3(.16, .13, .11), vec3(.42, .47, .54), smoothstep(-.5, .8, n.y)) * mix(.35, 1., smoothstep(-.6, .5, n.x));
        c += vec3(5.2, 4.6, 3.9) * box(n, normalize(vec3(.75, .45, .5)), vec3(0., 1., 0.), vec2(.14, .5));
        c += vec3(1.5, 1.8, 2.3) * box(n, normalize(vec3(.62, -.05, -.78)), vec3(0., 1., 0.), vec2(.10, .62));
        c += vec3(1.6, 1.5, 1.4) * box(n, normalize(vec3(.8, .75, -.1)), vec3(0., 0., 1.), vec2(.10, .7));
        gl_FragColor = vec4(c, 1.); }`});n.add(new i(new l(10,48,24),r));let o=new f(e),s=o.fromScene(n,0,.1,100);return o.dispose(),r.dispose(),s.texture}export{M as a,F as c,T as i,j as l,O as n,P as o,E as r,N as s,y as t,w as u};
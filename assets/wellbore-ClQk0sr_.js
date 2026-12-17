import{Lt as e,Qt as t,Wi as n,an as r,in as i,j as a,no as o,qt as s,ro as c,rr as l,ta as u}from"./three.core-DbXhRA8X.js";import{o as d,r as f}from"./units-D5R03jxl.js";import{c as p,d as m,l as h,o as g,r as _,u as v}from"./timeline-8ii1wYF4.js";import{a as y,c as b,i as x,l as S,n as C,o as w,r as T,s as E,t as D,u as O}from"./wellbore-path-CyRpu775.js";import{r as k,t as A}from"./fetch-C457I6zu.js";import{t as j}from"./cut-D0szRmAb.js";var M=20,N=(e,t)=>Array.from({length:e},(e,n)=>t(n)),P=`
  float lqHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float lqNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(lqHash(i), lqHash(i + vec2(1., 0.)), f.x), mix(lqHash(i + vec2(0., 1.)), lqHash(i + 1.), f.x), f.y); }
  float lqFbm(vec2 p) { return lqNoise(p) * .55 + lqNoise(p * 2.1 + 7.3) * .29 + lqNoise(p * 4.3 + 1.9) * .16; }
  /** 0..1 tone of a thick liquid: broad folds with finer ones riding on them */
  float folds(vec2 p) { vec2 w = vec2(lqFbm(p * 1.7 + 3.1), lqFbm(p * 1.7 + 11.7)); return smoothstep(.22, .78, lqFbm(p * 2.2 + w * 2.4)); }
  /** rock chips carried in the mud: x cover, y shade */
  vec2 chips(vec2 p, float fill) {
    vec2 c = floor(p), best = vec2(0.);
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) {
      vec2 k = c + vec2(i, j); float h = lqHash(k), h2 = fract(h * 57.3), a = h * 6.28; if (h2 > fill) continue;
      vec2 d = p - k - .5 - .6 * (vec2(fract(h * 131.7), fract(h * 23.1)) - .5); d = vec2(d.x * cos(a) - d.y * sin(a), d.x * sin(a) + d.y * cos(a));
      float r = .16 + .20 * fract(h * 9.7), q = max(abs(d.x) * .85 + abs(d.y) * .35, abs(d.y) * 1.25) / r;
      if (q < 1.) best = vec2(smoothstep(1., .86, q), .7 + .5 * fract(h * 71.) + .35 * smoothstep(0., -.2, d.x + d.y));
    }
    return best;
  }
  vec3 slurryLook(vec2 p) { return mix(vec3(.43, .425, .405), vec3(.62, .605, .565), folds(p * vec2(2.2, 1.5))) * (.93 + .14 * lqNoise(p * 108.)); }
  vec3 mudLook(vec2 p) { return mix(vec3(.095, .078, .060), vec3(.235, .198, .155), folds(p * vec2(2.2, 1.5))); }`,F=[[0,.45],[.05,.71],[.14,.71],[.16,.96],[.27,.96],[.29,.71],[.4,.71],[.42,.87],[.68,.87],[.7,.71],[.86,.71],[1,0]],I=7;function L(e,t,n){let{well:r,tier:i}=t,a=r.casing,o=a.length,s=r.td.md,c=i.name===`high`?1:i.name===`medium`?1.6:2.4,l=e=>e?a[e-1].depth:0,u=a.map(e=>e.wall),d=a.map((e,t)=>e.od/2-u[t]),f=a.map((e,t)=>{let n=a.slice(0,t+1).filter(t=>t.depth>e.cementTop);return n.map((r,i)=>{let o=i?n[i-1].depth:e.cementTop,s=r===e?r.hole/2:d[a.indexOf(r)];return{from:o,to:r.depth,ratio:(s**2-(e.od/2)**2)/d[t]**2}})}),g=a.map((e,t)=>{let n=-1;for(let r=0;r<t;r++)a[r].top<=e.top&&a[r].depth>e.top&&(n=r);return e.top>0?n:-1});g.forEach((e,t)=>{if(a[t].top>0&&e<0)throw Error(`${a[t].name} hangs from ${a[t].top} ft but no string is set there`)});let _=a.map((e,t)=>t).filter(e=>a[e].top>0),b=[...new Set(a.flatMap(e=>[e.cementTop,e.depth-.02,e.depth,...[9,6,4,2,1,.05,0,-1.2].map(t=>e.depth-3-t)]))].filter(e=>e>0&&e<s&&!_.some(t=>Math.abs(e-a[t].top)<.01)),x=[-1,...new Set([...F.map(e=>e[0]),...N(26,e=>e/25)])].sort((e,t)=>e-t),C=E(r,0,s,c,b).map(e=>({md:e,code:e,i:0}));for(let e of _)x.forEach((t,n)=>C.push({md:a[e].top,code:-(10*(e+1)+2+t),i:n+1}));C.sort((e,t)=>e.md-t.md||e.i-t.i);let T=(e,t)=>C.filter(n=>n.md>=e&&n.md<=t).map(e=>e.code),D={uBit:{value:0},uString:{value:1},uPipe:{value:2.5},uFlow:{value:0},uFlowAt:{value:s},uFrac:{value:0},uStageAt:{value:s},uShoe:{value:N(o,()=>0)},uTop:{value:N(o,()=>0)},uCement:{value:N(o,()=>1e9)},uJob:{value:[0,0,-1,0]},uMudTime:{value:0},uRun:{value:0},uTool:{value:0},uWater:{value:0},uNew:{value:N(o,()=>0)}},O=`
    const int NS = ${o};
    uniform float uShoe[NS], uTop[NS], uCement[NS], uTool, uBit, uWater, uNew[NS];
    const float HOLE[NS] = float[NS](${a.map(e=>(e.hole/2).toFixed(4)).join(`,`)});
    const float HANG[NS] = float[NS](${g.map(e=>(e<0?0:d[e]).toFixed(4)).join(`,`)}); // inside of the casing a liner hangs in, 0 for none
    const float BASE[NS] = float[NS](${a.map(e=>e.depth.toFixed(3)).join(`,`)}), TOP[NS] = float[NS](${a.map(e=>e.top.toFixed(3)).join(`,`)});
    const float INSIDE[NS] = float[NS](${d.map(e=>e.toFixed(4)).join(`,`)});
    const float OUTER[NS] = float[NS](${a.map(e=>(e.od/2).toFixed(4)).join(`,`)});
    float holeAt(float m) { for (int i = 0; i < NS; i++) if (m <= BASE[i]) return HOLE[i]; return HOLE[NS - 1]; }
    /** the last string ends in a closed, rounded shoe: 1 along the pipe, 0 at its very tip. y runs 0..1 over the shoe */
    float nose(float y, float tight) { float q = max(0., y - .45) / .55 * tight; return sqrt(max(0., 1. - q * q)); }
    const float SHOE_LENGTH = 2.6; // in pipe radii
    /** free radius of the bore: the innermost casing already in place at this depth, or open rock */
    float boreAt(float m) { float r = holeAt(m); for (int i = 0; i < NS; i++) if (m < uShoe[i] && m >= uTop[i]) r = min(r, INSIDE[i]); return r; }
    const int NH = ${F.length};
    const float HANGER_AT[NH] = float[NH](${F.map(e=>e[0].toFixed(2)).join(`,`)}), HANGER_FIT[NH] = float[NH](${F.map(e=>e[1].toFixed(2)).join(`,`)});
    float hanger(float s) { for (int i = 1; i < NH; i++) if (s <= HANGER_AT[i]) return mix(HANGER_FIT[i - 1], HANGER_FIT[i], (s - HANGER_AT[i - 1]) / (HANGER_AT[i] - HANGER_AT[i - 1])); return 0.; }
  `,k=O+`
    /** length of a hanger collar once its string is set, widened like the rest; 0 before */
    float hangOf(int k) { return HANG[k] > 0. && uTop[k] > TOP[k] - .01 ? ${I.toFixed(1)} * HANG[k] / 12. * wbScaleAt(TOP[k]) : 0.; }
    /** measured depth of a row. hk, hs: the string whose collar this row belongs to and where along it, or -1 */
    float rowMd(float x, out int hk, out float hs) {
      hk = -1; hs = -9.;
      if (x < 0.) { float v = -x, kk = floor(v / 10.); hk = int(kk) - 1; hs = v - 10. * kk - 2.; float h = hangOf(hk); return h > 0. && hs < -.5 ? TOP[hk] - .02 : TOP[hk] + h * max(hs, 0.); }
      for (int k = 0; k < NS; k++) if (HANG[k] > 0.) { float h = hangOf(k); if (h > 0. && x > TOP[k] && x < TOP[k] + h) x = TOP[k] + h; }
      return x;
    }
  `,A=[];a.forEach((e,t)=>{for(let n of E(r,l(t),e.depth,c))A.push([n,-1,t]);for(let n=0;n<=14;n++)A.push([e.depth,n/14,t])});let j=N(25,e=>e<2?[e?1:1.34,0,1]:e>22?[e===24?1.34:1,Math.PI,1]:[1,(e-2)/M*Math.PI,0]),L=w(y(A.length,25,{position:3,aRim:3},(e,t)=>({position:A[e],aRim:j[t]}),(e,t)=>A[e][2]!==A[e+1][2]||j[t][2]!==j[t+1][2],!0),S(e,{params:{roughness:.95,envMap:n,envMapIntensity:.35},uniforms:D,vertexHead:`attribute vec3 aRim; varying float vLip;`+O,vertex:`
    int k = int(position.z + .5); float a = k > 0 ? BASE[k - 1] : 0., b = min(BASE[k], uBit), R = HOLE[k];
    bool last = uBit <= BASE[k]; float tip = min(R / 12. * wbScaleAt(b), max(b - a, 0.) * .5), grow = 1.;
    md = position.y < 0. ? min(position.x, b - tip) : b - tip * (1. - position.y); md = max(md, a); hide = b <= a;
    if (position.y > 0.) { float q = max(0., position.y - (last ? .35 : .8)) / (last ? .65 : .2), small = last ? 0. : HOLE[min(k + 1, NS - 1)] / R; grow = mix(small, 1., sqrt(max(0., 1. - q * q))); }
  
      float c = cos(aRim.y), q0 = sin(aRim.y); vLip = aRim.z > .5 ? aRim.x : 0.; float r = R * grow;
      if (aRim.z > .5) { ow = vec2(aRim.x > 1.1 ? .02 * r : -.10 * r, c * (r + (aRim.x - 1.) * R)); nl = normalize(vec3(1., -c * .55, 0.)); }
      else { ow = vec2(-q0, c) * r; nl = vec3(q0, -c, 0.); }
      vX = vec4(r, 0., 0., 0.);`,fragmentHead:O+`uniform float uString, uPipe; varying float vLip;`,color:`
      float R = vX.x, arc = vLip > 0. ? vOw.y / 12. : atan(vOw.x, vOw.y) * R / 12.;
      vec3 g = wbGrain(arc, 1., 0., 2., 0.), w = wbGrain(arc * .31 + 3.1, 1., 0., 4., 0.);
      vec3 rk = wbRock(vTvd); float far = smoothstep(90., 420., vS);
      if (vLip > 0.) {
        // broken edge: how far the rock has chipped back varies along the hole
        float edge = (vLip - 1.) / .34, chip = .16 + .9 * (w.r * .7 + g.r * .3 - .28); if (edge > chip) discard;
        bump = (g.r * .9 + w.r * 1.2) * 1.2; float out_ = edge / chip; occ = mix(.4, .95, out_); sun = mix(.55, 1., out_);
        diffuseColor.rgb = mix(rk * .62, vec3(.085, .064, .045), mix(.75, .25, out_)) * (.6 + .8 * g.r);
      } else {
        if (vToEye.x <= 0. || abs(wbExit(vToEye)) > R * 1.02) discard; // hidden behind the near side of the hole
        float deep = -vOw.x / R; float score = texture2D(uGrain, vec2(wbGrain(arc * .2, 1., 0., 1., 0.).r * .15 + vMdLocal / (vS * .5), arc * .4)).b;
        bump = (g.r * 1.1 + w.r * 1.1) * .9 + score * .10 * smoothstep(8., 2., vS); diffuseColor.rgb = rk * (.34 + .62 * g.r) * mix(1., .72, g.g < .5 ? 1. - g.g : 0.);
        sun = wbSun(R, uString > .5 ? uPipe : 0.); occ = mix(.85, .22, deep);
        diffuseColor.rgb *= mix(1., .55, deep * deep); rough = .82;
      }`}),1),R=[-3.4,-2.2,-1.5,-1,1,1.5,2.2,3.4],z=[...E(r,0,s,c*1.5).map(e=>[e,0]),[s,.34],[s,.67],[s,1]],B=w(y(z.length,R.length,{position:3},(e,t)=>({position:[z[e][0],z[e][1],R[t]/10]}),(e,t)=>t===3&&z[e+1][1]===0),S(e,{params:{transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:0},uniforms:D,vertexHead:O,pull:1.9,vertex:`float s0 = wbScaleAt(uBit), R0 = holeAt(uBit) / 12. * s0; md = min(position.x, uBit - R0) + position.y * 4.4 * R0; hide = uBit < 1.;
        ow = vec2(0., position.z * 10. * holeAt(min(md, uBit))); vX = vec4(R0, 0., 0., 0.);`,fragmentHead:O,color:`float R = holeAt(min(vMd, uBit)), over = max(0., vMd - (uBit - vX.x)) / vX.x, d = length(vec2(vOw.y / R, over));
        if (d < .97) discard;
        float n = wbGrain(vOw.y / 12., 1., 0., 8., 0.).r, x = clamp((d - 1.) / 2.4, 0., 1.);
        diffuseColor = vec4(.012, .009, .007, .78 * pow(1. - x, 2.6) * (.75 + .5 * n)); if (diffuseColor.a < .004) discard; sun = 0.; occ = 0.;`}),3),V=[];a.forEach((e,t)=>{for(let n of T(e.cementTop,e.depth))V.push([n,t])});let H=w(y(V.length,4,{position:3},(e,t)=>({position:[V[e][0],V[e][1],t]}),(e,t)=>t===1||V[e][1]!==V[e+1][1],!0),S(e,{params:{roughness:.92,envMap:n,envMapIntensity:.5},uniforms:D,vertexHead:k,vertex:`int k = int(position.y + .5), hk; float hs; bool full = k < NS - 1 && uCement[k] < uShoe[k] && uShoe[k] > BASE[k] - 4.; md = clamp(rowMd(position.x, hk, hs), uTop[k], max(uTop[k], full ? BASE[k] : uShoe[k])); hide = uShoe[k] < 1.;
        float out_ = holeAt(md) * .99; for (int i = 0; i < k; i++) if (md < BASE[i] - .5) out_ = min(out_, INSIDE[i]); // inside the casing before it
        float inner = hk == k && hs >= 0. ? mix(OUTER[k], HANG[k], hanger(hs)) : OUTER[k]; // round the hanger collar, not over it
        if (full && md > uShoe[k] + .02) inner = HOLE[min(k + 1, NS - 1)]; // the next bit leaves a ring of cement below the shoe
        float r = position.z < .5 || position.z > 2.5 ? out_ : inner; ow = vec2(-.004 * r, position.z < 1.5 ? r : -r); vX = vec4(out_, inner, float(k), 0.);`,fragmentHead:O+P+`uniform float uRun;`,color:`float hr = holeAt(vMd), left = (uBit - vMd) / (hr / 12. * vS), hq = max(0., .65 - left) / .65; if (abs(vOw.y) > hr * sqrt(max(0., 1. - hq * hq)) * .99) discard;
        vec3 g = wbGrain(vOw.y / 12., 1., 0., 1., 0.), w = wbGrain(vOw.y / 12. + .3, 1., 0., 4., 0.);
        float pores = smoothstep(.34, .20, g.r) * .22, grit = smoothstep(.66, .74, g.r);
        diffuseColor.rgb = mix(vec3(.47, .455, .42), vec3(.33, .32, .30), w.r) * (.84 + .34 * g.r) * (1. - pores) + grit * .07; bump = g.r * .5; occ = .85;
        int ck = int(vX.z + .5); float close = 1. - smoothstep(3., 9., vS); vec2 at = vec2(vOw.y / 12., vMdLocal + uRun);
        diffuseColor.rgb = mix(diffuseColor.rgb, slurryLook(at), close); rough = mix(rough, .55, close); bump = mix(bump, 0., close);
        // until the cement arrives the gap is full of drilling fluid, pushed up ahead of it
        float front = uCement[ck] + (lqFbm(vec2(vOw.y * .9, uT * .7)) - .5) * .5 * vS;
        if (vMd < front) { diffuseColor.rgb = mix(mix(vec3(.10, .082, .064), vec3(.20, .17, .135), g.b), mudLook(at), close); rough = .4; bump = 0.; }
        // bow springs hold the pipe in the middle so cement can get all the way round
        if (vS < 7.) {
          float c = mod(uShoe[ck] - vMd - 10., 80.); c = min(c, 80. - c) * sign(40. - c); float y = c / 1.15, q = abs(vOw.y), bow = vX.y + .18 + (vX.x - vX.y - .42) * pow(max(0., 1. - y * y), .75);
          bool strap = abs(y) < 1. && abs(q - bow) < .13, ring = abs(abs(y) - 1.06) < .12 && q < vX.y + .42;
          if (strap || ring) { diffuseColor.rgb = vec3(.42, .43, .45) * (.8 + .4 * g.b); metal = .8; rough = .35; bump = 0.; }
        }
        if (uWater > 0.) { // each sheath of cement reads as its own pale layer, with a dark seam where it meets steel or rock
          float rad = abs(vOw.y), px = fwidth(vOw.y) * 1.3, seam = 1. - smoothstep(px * .4, px * 1.4, min(rad - vX.y, vX.x - rad)), lift = uWater * (.45 + .55 * uNew[int(vX.z + .5)]);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .77, .70) * (.9 + .15 * g.r), lift * .8) * (1. - .85 * seam * uWater);
          glow = vec3(.80, .76, .66) * .10 * lift * (1. - seam);
        }`}),1),U=[];a.forEach((e,t)=>{for(let n of T(0,e.depth))U.push([n,-1,t]);for(let n=0;n<=8;n++)U.push([e.depth,Math.sin(n/8*Math.PI/2),t])});let W=N(25,e=>e<2?[0,1,+!e]:e>22?[Math.PI,1,+(e===24)]:[(e-2)/M*Math.PI,0,0]),G=w(y(U.length,25,{position:3,aRim:3},(e,t)=>({position:U[e],aRim:W[t]}),(e,t)=>U[e][2]!==U[e+1][2]||W[t][1]!==W[t+1][1],!0),S(e,{params:{roughness:.34,metalness:.85,envMap:n,envMapIntensity:1},uniforms:D,vertexHead:`attribute vec3 aRim;`+k,vertex:`int k = int(position.z + .5), hk = -1; float end = uShoe[k], top = uTop[k], tip = min(OUTER[k] * SHOE_LENGTH / 12. * wbScaleAt(end), (end - top) * .5), s = -9.; bool last = k == NS - 1; hide = end < 1.;
      float m = position.y < 0. ? rowMd(position.x, hk, s) : 0.; bool collar = position.y < 0. && hk == k && s >= 0. && hangOf(k) > 0.;
      md = position.y < 0. ? min(max(m, top), end - tip) : end - tip * (1. - position.y);
      float wedge = position.y > 0. && !last && !collar ? .45 * smoothstep(.02, .10, position.y) - .55 * smoothstep(.86, 1., position.y) : 0.;
      float c = cos(aRim.x), q0 = sin(aRim.x), r = aRim.z > .5 ? OUTER[k] + wedge : INSIDE[k]; if (last && position.y > 0. && !collar) r *= nose(position.y, aRim.z > .5 ? 1. : 1.2);
      if (collar && aRim.z > .5) r = mix(OUTER[k], HANG[k], hanger(s));
      float code = collar ? 2. + s : position.y;
      if (aRim.y > .5) { ow = vec2(0., c * r); nl = vec3(1., 0., 0.); } else { ow = vec2(-q0, c) * r; nl = vec3(q0, -c, 0.); }
      vX = vec4(INSIDE[k], aRim.y, code, float(k));`,fragmentHead:O+`uniform float uString, uPipe, uFrac, uFlow;`,color:`
      bool cut = vX.y > .5; float R = vX.x; // marks on the steel travel with the pipe as it is run in
      if (!cut && (vToEye.x <= 0. || abs(wbExit(vToEye)) > R * 1.01)) discard;
      vec3 g = wbGrain((cut ? vOw.y : atan(vOw.x, vOw.y) * R) / 12., 1., -uShoe[int(vX.w + .5)], 2., 0.);
      float hs = vX.z - 2., shoe = hs > -.5 ? 0. : smoothstep(0., .12, vX.z);
      float fresh = uWater * uNew[int(vX.w + .5)]; // the string being set shines brightest while the film is about the water
      if (cut) { diffuseColor.rgb = mix(vec3(.33, .37, .43), vec3(.25, .28, .33), shoe) * (.9 + .2 * g.b); rough = .30 + .12 * g.b; metal = .8; glow = vec3(0.);
        if (uWater > 0.) { float edge = 1. - smoothstep(.25, .9, abs(abs(vOw.y) - (R + OUTER[int(vX.w + .5)]) * .5) / max(fwidth(vOw.y), 1e-4)); // the middle of the steel wall, not its seams
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .90, .96), uWater * .7); glow = mix(glow, vec3(.62, .72, .86) * (.10 + .75 * fresh) * (.55 + .45 * edge), uWater); } }
      else {
        diffuseColor.rgb = vec3(.30, .315, .335) * (.72 + .5 * g.b) * mix(1., .75, g.r) * (1. + .9 * fresh); rough = .30 + .3 * g.r;
        float deep = -vOw.x / R; sun = wbSun(R, uString > .5 ? uPipe : 0.); occ = mix(1., .30, deep); bump = g.b * .10; glow = vec3(.30, .36, .44) * .05 * fresh * (1. - deep * .6);
      }
      if (cut && hs > -.5) { // the hanger, seen where it is cut: black packer rubber, toothed slips biting the casing
        float packer = step(.15, hs) * step(hs, .28), slips = step(.41, hs) * step(hs, .69), teeth = step(.45, fract(hs * 46.));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .33, .17) * (.65 + .35 * teeth) * (.85 + .3 * g.b), slips); metal = mix(metal, .75, slips);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.022, .021, .02) * (.8 + .4 * g.r), packer); rough = mix(rough, .78, packer); metal *= 1. - packer; glow *= 1. - packer;
      }`}),1),K=r.data.conductor,q=K?[a[0].hole/2,K.od/2-K.wall,K.od/2,K.hole/2]:[],J=K&&w(y(14,12,{position:3},(e,t)=>{let n=t<6?1:-1,r=t%6>>1;return{position:[K.depth*e/13,n*q[r+t%2],r]}},(e,t)=>t%2==1,!1),S(e,{params:{roughness:.8,envMap:n,envMapIntensity:.6,side:2},uniforms:D,vertexHead:O,pull:2.5,vertex:`md = position.x; ow = vec2(.02, position.y); vX = vec4(position.z, 0., 0., 0.); hide = uBit < 1.;`,fragmentHead:O,color:`vec3 g = wbGrain(vOw.y / 12., 1., 0., 1., 0.); bool steel = vX.x > .5 && vX.x < 1.5, wet = vX.x < .5 && vMd < uCement[0];
        diffuseColor.rgb = steel ? vec3(.50, .52, .55) * (.85 + .3 * g.b) : wet ? vec3(.15, .125, .10) : mix(vec3(.47, .455, .42), vec3(.33, .32, .30), g.r); metal = steel ? .8 : 0.; rough = steel ? .32 : .9;`}),2),Y=T(0,s),X=[L,H,G,w(y(Y.length,7,{position:3},(e,t)=>({position:[Y[e],t/6*2-1,0]})),S(e,{params:{roughness:.25,envMap:n,envMapIntensity:.55},uniforms:D,vertexHead:k+`uniform float uString;`,vertex:`int hk; float hs; md = min(rowMd(position.x, hk, hs), uBit); hide = uBit < 1.; float r = boreAt(md), dip = mix(.10, .55, uString * step(md, uTool + .5)); ow = vec2(-dip * r, position.y * r * 1.02); vX = vec4(r, dip, 0., 0.);`,fragmentHead:O+P+`
        uniform float uString, uPipe, uFrac, uFlow, uFlowAt, uStageAt, uMudTime;
        uniform vec4 uJob; // cement inside: its top and its front; the shoe; how far it has spread below the shoe
        float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        /** gas: round bubbles in a slowly jostling column. x = cover, y = shading */
        vec2 bubbles(vec2 p, float size) {
          vec2 c = floor(p - .5), best = vec2(0.); // the four nearest cells are enough: no bubble reaches further than half a cell
          for (int i = 0; i <= 1; i++) for (int j = 0; j <= 1; j++) {
            vec2 k = c + vec2(i, j); float h = hash(k), h2 = fract(h * 57.3), r = size * (.35 + .65 * h); if (h2 > .66) continue;
            vec2 d = (p - k - .5 - vec2(.22 * (fract(h * 131.7) - .5) + .05 * sin(uT * 3. + h * 6.28), .22 * (fract(h * 23.1) - .5))) / r; float q = dot(d, d);
            if (q < 1.) best = vec2(smoothstep(1., .8, q), .25 + .75 * smoothstep(.35, 1., q) + 1.6 * smoothstep(.30, .0, length(d - vec2(.35, -.38))));
          }
          return best;
        }`,color:`
        float R = boreAt(vMd), rho = length(vOw); if (rho > R * .995 || vToEye.x <= 0. || vMd > uBit) discard;
        // Keep mud inside the rounded face of the bore. A square end shows through the bit's junk slots.
        float hr = holeAt(uBit), tip = (uBit - vMd) / (hr / 12. * vS);
        if (tip < .65 && rho > hr * sqrt(max(0., 1. - pow(1. - tip / .65, 2.)))) discard;
        float end = uShoe[NS - 1], run = OUTER[NS - 1] * SHOE_LENGTH / 12. * vS; if (vMd < end && vMd >= uTop[NS - 1] && rho > INSIDE[NS - 1] * nose(1. - (end - vMd) / run, 1.2)) discard;
        float x = vOw.y / R, pipe = uString > .5 ? smoothstep(uPipe * .95, uPipe * 1.45, abs(vOw.y)) : 1.;
        bool made = vMd < uShoe[NS - 1]; // inside the finished well
        metal = 0.;
        bool job = uJob.z > 0.; float below = (vMd - uJob.z) / vS, across = vOw.y / 12.; // feet past the shoe, feet from the middle
        float wave = (lqFbm(vec2(vOw.y * .8, uT * .8)) - .5) * .5;
        bool cem = job && (below < 0. ? vMd > uJob.x && vMd < uJob.y + (wave - .9 * x * x * .35) * vS : length(vec2(across * 1.6, below)) + wave * .4 < uJob.w);
        // float shoe: a drillable body inside the last joint with a one-way valve in the middle
        float half_ = uJob.z > 0. ? boreAt(uJob.z - .05) / 12. : 1., body = 0., port = .12 + .26 * smoothstep(-.95, -1.35, below);
        if (job && vS < 12. && vMd > uJob.x && below > -1.3 && below < .32) {
          float nose_ = below > 0. ? sqrt(max(0., 1. - pow(below / .32, 2.))) : 1.;
          if (abs(across) < half_ * nose_ && abs(across) > port) body = 1.;
          vec2 b = vec2(across, below + .42); if (length(b) < .155) body = 2.; // the valve ball, off its seat while cement is pumped
          if (abs(across) > .16 && abs(across) < .24 && below > -.72 && below < -.20) body = 3.;
          if (below > -.80 && below < -.72 && abs(across) > .10 && abs(across) < .30) body = 3.;
        }
        if (body > .5) {
          vec3 g = wbGrain(across, 1., -uJob.z, .6, 0.);
          diffuseColor.rgb = body < 1.5 ? vec3(.21, .235, .225) * (.8 + .4 * g.b) : body < 2.5 ? vec3(.62, .23, .07) * (.75 + .45 * smoothstep(.15, 0., length(vec2(across + .04, below + .46)))) : vec3(.50, .51, .53) * (.8 + .4 * g.b);
          rough = body < 1.5 ? .7 : .35; metal = body < 2.5 ? 0. : .8;
        } else if (cem) {
          float move = below < 0. ? -uT * 1.5 : -uT * .5;
          diffuseColor.rgb = mix(vec3(.50, .485, .45) * (.8 + .4 * wbGrain(across, 1., -uJob.x, 1., uT * .9).b), slurryLook(vec2(across, vMdLocal + move)), 1. - smoothstep(3., 9., vS)); rough = .46;
        } else if (!made) {
          // mud climbs: the pattern moves with the bit close to it, and with the rock elsewhere
          bool near = uString > .5 && uBit - vMd < vS * R * 6.; float fadeIn = near ? smoothstep(6., 5., (uBit - vMd) / (vS * R)) : 1.;
          vec3 g = near ? wbGrain(vOw.y / 12. + .4, -1., uBit, 2., uMudTime * 1.6) : wbGrain(vOw.y / 12., 1., 0., 2., -uMudTime * 1.1);
          float fine = near ? wbGrain(vOw.y / 12. * 2.3, -1., uBit, 1., uMudTime * 3.2).b : wbGrain(vOw.y / 12. * 2.3, 1., 0., 1., -uMudTime * 2.2).b;
          g = mix(vec3(.5), g, fadeIn);
          vec3 mud = mix(vec3(.075, .062, .049), vec3(.215, .185, .148), g.b * .75 + g.r * .25);
          mud = mix(mud, wbRock(vTvd) * (.55 + .5 * g.b), .55 * uString * exp(-(uBit - vMd) / (vS * R * .9))); // thick with fresh cuttings just above the bit
          diffuseColor.rgb = mix(mud, wbRock(vTvd) * 1.1, smoothstep(.68, .80, fine * .75 + g.r * .25) * .7 * fadeIn); rough = .24 + .4 * g.r; bump = (g.b * .55 + g.r * .4) * .8;
          float close = 1. - smoothstep(3., 9., vS); if (close > 0.) {
            float lift = uMudTime * (uString > .5 ? 1.1 : .0), f = folds(vec2(vOw.y / 12. * 2.2, (vMdLocal + lift) * 1.5));
            vec2 c = chips(vec2(vOw.y / 12. * 15., (vMdLocal + lift * 1.15) * 15.), uString > .5 ? .62 : .12), c2 = chips(vec2(vOw.y / 12. * 31. + 5., (vMdLocal + lift) * 31.), uString > .5 ? .5 : .15);
            vec3 wet = mix(vec3(.095, .078, .060), vec3(.235, .198, .155), f); vec3 stone = wbRock(vTvd);
            wet = mix(wet, stone * c2.y * .75, c2.x * .8); wet = mix(wet, stone * c.y, c.x);
            diffuseColor.rgb = mix(diffuseColor.rgb, wet, close); rough = mix(rough, .30 + .45 * max(c.x, c2.x), close); bump = mix(bump, f * .25 + c.x * .35, close);
          }
        } else {
          float depth = sqrt(max(0., 1. - x * x)), far = smoothstep(60., 260., vS); // how much liquid lies behind this point
          // oil fills from the bottom up
          float oil = uFlow * smoothstep(-1., 1., (vMd - uFlowAt) / (40. + vS * 3.));
          if (oil < .999) { // water and sand on its way to the open stage; still water behind the plugs
            float going = uFrac * smoothstep(uStageAt + 120., uStageAt - 120., vMd); vec3 down = wbGrain(vOw.y / 12., 1., 0., 2., uT * 2.4);
            float grit = going > 0. ? smoothstep(.58, .80, wbGrain(vOw.y / 12. * 2.7 + .2, 1., 0., 1., uT * 4.8).b) : 0.;
            vec3 water = mix(vec3(.030, .085, .100), vec3(.15, .31, .34), smoothstep(.3, .75, down.b)) * mix(1.25, .75, depth) + grit * vec3(.21, .18, .12);
            diffuseColor.rgb = mix(vec3(.045, .058, .062), water, going); glow = water * going * mix(.10, .55, far); rough = .16 + .3 * grit; bump = (down.b * .5 + down.r * .3) * .6 * going;
          }
          if (oil > .001) { // light passes a thin film and is swallowed by a deep one, so edges glow and the middle is dark honey
            vec3 up = wbGrain(vOw.y / 12., 1., 0., 2., -uT * 1.7);
            float thick = depth * (.72 + .55 * up.b); vec3 amber = vec3(1.0, .64, .21) * exp(-vec3(1.0, 1.42, 2.9) * thick); vec2 gas = vec2(0.);
            if (far < .999) {
              float L = log2(max(vS, 1.)), lod = floor(L), f = L - lod, per = R / 12. * exp2(lod), y = lod < 4.5 ? vMdLocal / per : vMdFar / per;
              gas = mix(bubbles(vec2(x * 1.7 + 7., y * 1.05 + uT * 2.3), .34), bubbles(vec2(x * 1.7 + 7., y * .525 + uT * 2.3), .34), f);
              vec2 fizz = mix(bubbles(vec2(x * 4.1, y * 2.6 + uT * 4.4), .34), bubbles(vec2(x * 4.1, y * 1.3 + uT * 4.4), .34), f);
              amber = mix(amber, amber * .9 + vec3(.55, .38, .17) * gas.y * .62, gas.x * .8); amber += vec3(.50, .34, .14) * fizz.x * fizz.y * .34;
            }
            amber *= mix(1., .50 + 1.15 * smoothstep(.38, .72, up.r), far); // from far away the flow shows as slugs of lighter, gassier oil climbing the pipe
            diffuseColor.rgb = mix(diffuseColor.rgb, amber * .55, oil); glow = mix(glow, amber * mix(.20, .80, far), oil); rough = mix(rough, .36, oil); bump = mix(bump, (up.b * .16 + gas.x * .22) * (1. - far), oil);
          }
        }
        sun = mix(.35, 1., pipe); occ = mix(.4, 1., pipe) * mix(1., .8, uString);`}),1),B,J].filter(Boolean),Z=e=>e*e*(3-2*e),Q=(e,t,n)=>Z(Math.max(0,Math.min(1,(n-e)/(t-e))));return{objects:X,uniforms:D,inside:d,rings:[...new Set(C.map(e=>e.md))],update(e,t,n=0){D.uBit.value=t,D.uTool.value=n,D.uWater.value=e.water??0;let r=-1;e.casing.forEach((e,t)=>{e>0&&(r=t)}),e.casing.forEach((e,t)=>{D.uNew.value[t]=e<=0?0:t===r?.55+.45*Math.min(1,e*1.6):.3});let i=D.uJob.value;i[0]=i[1]=i[3]=0,i[2]=-1,D.uRun.value=e.casing.reduce((e,t)=>e+t,0)*26,a.forEach((r,a)=>{let s=e.casing[a],c=a<o-1?r.depth-3:r.depth,l=Math.min(c*Q(h,p,s),t);D.uShoe.value[a]=l,D.uTop.value[a]=Math.max(0,l-(c-r.top));let u=a===0?e.cement:null,d=u?u.top:c+(r.cementTop-c)*Q(v,m,s);if(D.uCement.value[a]=s>.52?d:c+1,s<=.18||t>r.depth+.01)return;i[2]=l;let g=s>=1?n:0;if(u){i[0]=Math.max(u.tail,g),i[1]=u.inside,i[3]=u.out;return}if(s<=.52)return;let _=45;for(let{from:e,to:t,ratio:n}of f[a])_+=Math.max(0,Math.min(t,d)-e)*n;i[1]=r.top+(c-r.top)*Q(p,v,s),i[3]=s>.62?9:0,i[0]=Math.max(r.top,i[1]-_,g)})}}}var R=2.5,z=3.3125,B=31.5,V=9.86,H=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)};async function U(n,s,u,d){let{well:f,tier:p}=s,m=p.name===`low`?14:28,h={uEnd:{value:0},uTurn:{value:0},uSpin:{value:0},uBitR:{value:4},uDig:{value:0},uJoint:{value:new o(0,1)}},g=`uniform float uEnd, uTurn, uSpin, uBitR;
 float tail() { return uEnd - `+V.toFixed(2)+` * uBitR / 12. * wbScaleAt(uEnd); }
`;d.uniforms.uPipe.value=R;let _=d.rings,v=`
    float turned = atan(vOw.y, vOw.x) - uTurn; // marks on the steel turn with it
    vec3 g = wbGrain(turned / 6.2832 * 2., -1., uEnd, 2., 0.), w = wbGrain(turned / 6.2832 * 4., -1., uEnd, 4., 0.);
    float worn = smoothstep(.42, .68, w.r * .6 + g.b * .4), side = normalize(vOw).x;
    occ = mix(.30, 1., smoothstep(-.75, .55, side)); sun = smoothstep(-.4, .1, vOw.x * vToSun.x + vOw.y * vToSun.y); bump = g.b * .05 + g.r * .03;`,b=w(y(_.length,m+1,{position:3},(e,t)=>({position:[_[e],t/m*Math.PI*2,0]})),S(n,{params:{metalness:.85,roughness:.35,envMap:u,envMapIntensity:1.05},uniforms:h,vertexHead:g,vertex:`float e = tail(); md = min(position.x, e); hide = e < 1.; nl = vec3(cos(position.y), sin(position.y), 0.); ow = nl.xy * ${R.toFixed(3)};`,fragmentHead:`uniform float uEnd, uTurn;`,color:v+`
      diffuseColor.rgb = mix(vec3(.20, .175, .15), vec3(.50, .51, .52), worn); rough = mix(.62, .27, worn); metal = mix(.45, .95, worn);
      float stripe = smoothstep(.10, .0, abs(fract(turned / 6.2832) - .5)) * .35; diffuseColor.rgb *= 1. - stripe * .55;`}),2),x=[[-1,R],[-.8,2.62],[-.62,z],[-.4,z],[-.39,3.4025],[-.22,3.4025],[-.21,z],[-.03,z],[-.012,3.1525],[.012,3.1525],[.03,z],[.66,z],[.86,2.62],[1,R]],C=y(x.length,m+1,{position:3},(e,t)=>({position:[x[e][0],t/m*Math.PI*2,x[e][1]]})),T=new r;T.index=C.index,T.attributes=C.attributes;let E=p.name===`low`?40:96;T.instanceCount=E,T.setAttribute(`aSlot`,new i(Float32Array.from({length:E},(e,t)=>t-E/2),1));let D=w(T,S(n,{params:{metalness:.9,roughness:.3,envMap:u,envMapIntensity:1.1},uniforms:h,vertexHead:`attribute float aSlot; uniform vec2 uJoint;
`+g,vertex:`
      float e = tail(), every = uJoint.y, nth = uJoint.x + aSlot, at = e - 2. - nth * every * ${B.toFixed(1)}; hide = nth < 0. || at < 3.;
      float s0 = wbScaleAt(at), level = log2(max(s0 / 5., 1.)); // how many halvings of the spacing this joint has to survive
      float n = nth * every, rank = 0.; for (int i = 0; i < 12; i++) { if (mod(n, 2.) > .5) break; n *= .5; rank += 1.; } if (nth < .5) rank = 12.;
      float show = smoothstep(0., 1., rank + 1. - level); hide = hide || show < .02;
      md = at + position.x * min(.95 * s0, 7. * pow(2., level)); float r = mix(${R.toFixed(2)} * .98, position.z, show);
      nl = vec3(cos(position.y), sin(position.y), 0.); ow = nl.xy * r;
      vX = vec4(position.x, show, 0., 0.);`,fragmentHead:`uniform float uEnd, uTurn;`,color:v+`
      float q = vX.x, band = step(-.40, q) * step(q, -.21), seam = smoothstep(.035, .012, abs(q));
      diffuseColor.rgb = mix(vec3(.27, .255, .24), vec3(.56, .57, .58), worn); rough = mix(.5, .22, worn); metal = .92;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .27, .19) * (.7 + .6 * g.r), band); rough = mix(rough, .55, band);
      diffuseColor.rgb *= 1. - .85 * seam; bump += band * g.r * .2;`}),2),O=await A(`wellbore/bit.glb`);O.scene.updateMatrixWorld(!0);let k={pos:[],nor:[],col:[],mat:[],idx:[]};O.scene.traverse(e=>{if(!e.isMesh)return;let t=0;for(let n=e;n;n=n.parent)/^bit/.test(n.name)&&(t=1);let n=e.geometry,{position:r,normal:i,color:a,uv:o}=n.attributes,s=k.pos.length/3,u=new c,d=new l().getNormalMatrix(e.matrixWorld);for(let n=0;n<r.count;n++)u.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),k.pos.push(u.x,u.y,u.z),u.fromBufferAttribute(i,n).applyMatrix3(d).normalize(),k.nor.push(u.x,u.y,u.z),k.col.push(a.getX(n),a.getY(n),a.getZ(n),a.itemSize>3?a.getW(n):1),k.mat.push(o.getX(n),o.getY(n),t);for(let e=0;e<n.index.count;e++)k.idx.push(s+n.index.getX(e))});let j=new a;j.setAttribute(`position`,new e(k.pos,3)),j.setAttribute(`normal`,new e(k.nor,3)),j.setAttribute(`aCol`,new e(k.col,4)),j.setAttribute(`aMat`,new e(k.mat,3)),j.setIndex(k.idx);let M=w(j,S(n,{params:{metalness:.5,roughness:.5,envMap:u,envMapIntensity:1.15},uniforms:h,vertexHead:`attribute vec4 aCol; attribute vec3 aMat; varying vec4 vCol; varying vec3 vMat, vAt;
`+g,vertex:`
      float sb = wbScaleAt(uEnd), R = uBitR, up = position.y, an = mix(uTurn, uSpin, aMat.z), c = cos(an), s = sin(an);
      vec2 q = mat2(c, s, -s, c) * position.xz, n2 = mat2(c, s, -s, c) * normal.xz;
      q *= mix(1., ${R.toFixed(2)} / (.588 * R), smoothstep(9.25, 9.5, up)); // the top always meets the drill pipe
      q += vec2(cos(uTurn), sin(uTurn)) * .035 * smoothstep(.8, 5., up) * smoothstep(9.4, 5., up); // the bend in the motor housing
      md = uEnd - up * R / 12. * sb; ow = q * R; nl = vec3(n2, -normal.y); hide = uEnd < 1.;
      vCol = aCol; vMat = aMat; vAt = position;`,fragmentHead:`varying vec4 vCol; varying vec3 vMat, vAt;`,color:`
      vec2 at = vec2(atan(vAt.x, vAt.z) * .32, vAt.y * .5); vec3 g = texture2D(uGrain, at).rgb, f = texture2D(uGrain, at * 3.1 + .37).rgb;
      rough = vMat.x; metal = vMat.y; diffuseColor.rgb = vCol.rgb; float ao = vCol.a, steel = smoothstep(.6, .8, metal);
      // paint scuffed to metal on the proud parts, mud packed into the corners
      float paint = smoothstep(.3, .12, metal) * step(.03, vCol.b), fine = texture2D(uGrain, at * vec2(7.3, 2.6) + .11).b, scuff = paint * (smoothstep(.64, .76, fine * .6 + f.r * .4) * .35 + smoothstep(.76, .84, f.r * .7 + fine * .3) * .5) * smoothstep(.55, .95, ao);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.34, .34, .33), scuff); metal = mix(metal, .85, scuff); rough = mix(rough, .38, scuff);
      diffuseColor.rgb *= mix(1., .72 + .5 * f.b, steel); rough *= mix(1., .8 + .5 * f.r, steel);
      float mud = smoothstep(.62, .12, ao + (f.r - .5) * .5) * .85; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.115, .085, .055), mud); rough = mix(rough, .7, mud); metal *= 1. - mud;
      occ = ao * mix(.45, 1., smoothstep(-.9, .3, normalize(vOw + 1e-4).x)); sun = mix(.35, 1., ao) * smoothstep(-.5, .2, vOw.x * vToSun.x + vOw.y * vToSun.y);
      bump = (f.r * .014 + f.b * .012) * steel;
      glow = vec3(1., .62, .30) * diffuseColor.rgb * .22 * exp(-vAt.y * .8) * ao;`}),2),N=new t(1,0),P=N.attributes.position;for(let e=0;e<P.count;e++){let t=.62+.6*H(Math.round(P.getX(e)*31+P.getY(e)*57+P.getZ(e)*91));P.setXYZ(e,P.getX(e)*t,P.getY(e)*t*.55,P.getZ(e)*t)}N.computeVertexNormals();let F={high:260,medium:160,low:70}[p.name],I=new r;return I.attributes={position:P,normal:N.attributes.normal},I.instanceCount=F,I.setAttribute(`aSeed`,new i(Float32Array.from({length:F*4},(e,t)=>H(t+5)),4)),{objects:[b,D,M,w(I,S(n,{params:{roughness:.8,envMap:u,envMapIntensity:.5},uniforms:h,vertexHead:`attribute vec4 aSeed; uniform float uDig;
`+g,vertex:`
      float R = uBitR, sb = wbScaleAt(uEnd), life = fract(aSeed.x + uT * (.10 + .05 * aSeed.y)), up = life * life * 34. + life * 4. - .25; // hole radii behind the bit
      float size = (.020 + .048 * aSeed.z * aSeed.z) * R * uDig * smoothstep(0., .04, life) * smoothstep(1., .7, life);
      float inner = up < 9.5 ? mix(.86, .84, smoothstep(0., 2., up)) : ${R.toFixed(2)} / R + .06, lane = mix(inner, .93, aSeed.w) * (aSeed.y > .5 ? 1. : -1.);
      float a = uT * (2. + 5. * aSeed.y) + aSeed.x * 40., ca = cos(a), sa = sin(a); vec3 p = position, n = normal;
      p.xy = mat2(ca, sa, -sa, ca) * p.xy; n.xy = mat2(ca, sa, -sa, ca) * n.xy; p.yz = mat2(sa, ca, -ca, sa) * p.yz; n.yz = mat2(sa, ca, -ca, sa) * n.yz;
      float sway = .02 * sin(uT * 4. + aSeed.z * 20.); ow = vec2(-sqrt(max(0., .95 - lane * lane)) * .55 + .04, lane + sway) * R + p.xy * size; nl = n;
      md = uEnd - (up * R - p.z * size) / 12. * sb; hide = size < .001 || md < 2. || uEnd < 20.;`,color:`float k = fract(vOw.y * 7.3 + vMd * .01); diffuseColor.rgb = wbRock(vTvd) * (.9 + .5 * k) + .03; occ = .8; sun = .85;`}),2)],uniforms:h,length:V,place(e,t){let n=h.uEnd.value-V*h.uBitR.value/12*t-2,r=Math.min(e.eyeMd,n),i=f.at(Math.max(0,r)),a=e.scaleAt(e.tmp.set(i.e*.1,-i.v*.1,-i.n*.1)),o=2**Math.floor(Math.max(0,Math.log2(a/5)));h.uJoint.value.set(Math.round((n-r)/B/o),o)}}}var W=50,G=1.15,K=e=>{let t=Math.sin(e*269.5+183.3)*43758.5453;return t-Math.floor(t)};function q(e,t,n,a,o,s,c){let{well:l,tier:d}=t,f=l.data.completion,p=[],m=e=>e%4==0?0:e%2==0?.1:.2;for(let e of l.stages){let t=Math.max(1,Math.round((e.md1-e.md0)/W)),n=(e.md1-e.md0)/t,r=o.interval[e.i];for(let i=t-1;i>=0;i--){let a=p.length,o=e=>K(a*7+e);p.push({md:i===t>>1?e.mid:e.md0+(i+.5+(o(0)-.5)*.3)*n,start:r.open+(t-1-i)/t*r.d*.045,speed:G/(r.d*.28),entry:r.start+r.d*(.065+(t-1-i)/t*.08),pump:r.pump,stop:r.isolate,seed:o(1)*6.2832,kind:Math.floor(o(2)*4)+(o(3)>.5?4:0),length:f.fracHalfLength*(.74+.26*o(4)),up:f.fracHeight/2*(.76+.24*o(5)),down:f.fracHeight/2*(.76+.24*o(6)),yaw:(o(7)-.5)*.24,rank:i===t>>1?m(e.i):.36+.5*o(8)})}}let h=p.length,g=(e,t={})=>{let n=new r;n.index=e.index;for(let t in e.attributes)n.setAttribute(t,e.attributes[t]);return n.instanceCount=h,n.setAttribute(`aAt`,new i(Float32Array.from(p.flatMap(e=>[e.md,e.start,e.seed,e.kind])),4)),n.setAttribute(`aTime`,new i(Float32Array.from(p.flatMap(e=>[e.entry,e.pump,e.stop,e.speed])),4)),n.setAttribute(`aSize`,new i(Float32Array.from(p.flatMap(e=>[e.length,e.up,e.down,e.yaw])),4)),n.setAttribute(`aRank`,new i(Float32Array.from(p.map(e=>e.rank)),1)),Object.assign(n,t)},_={uFlow:a.uniforms.uFlow,uSheet:{value:s},uTrace:{value:c},uFlowAt:a.uniforms.uFlowAt},v=(t,n)=>new u({uniforms:{...e.uniforms,..._},vertexShader:t,fragmentShader:`#include <common>
${n}`,side:2,transparent:!0,depthWrite:!1,defines:{WALK_ADDITIVE:``},blending:5,blendEquation:100,blendSrc:201,blendDst:205}),b=e=>d.post===`none`?`gl_FragColor.rgb *= ${e};
`:``,x=`#include <tonemapping_fragment>
#include <colorspace_fragment>
`,T=`
    varying float vAge, vSeed, vMd; varying vec2 vCell; uniform float uT, uFlow, uFlowAt;
    float grown() { float x = clamp(vAge / ${G.toFixed(2)}, 0., 1.); return 1. - (1. - x) * (1. - x); } // fast, then slower as it widens its front
    float since(float a) { return vAge - ${G.toFixed(2)} * (1. - sqrt(max(0., 1. - a))); }                 // seconds since the front passed here
    vec3 oil(float a) { float p = fract(a * 2.4 + uT * .42 + vSeed); return vec3(.86, .45, .105) * (.30 + 1.15 * smoothstep(0., .22, p) * smoothstep(.85, .35, p)) * uFlow * step(uFlowAt, vMd + 1.); }
  `,E=d.name===`low`?6:14,D=d.name===`low`?6:14,O=w(g(y(D,E,{position:3},(e,t)=>({position:[t/(E-1),e/(D-1),0]}))),v(C+`attribute vec4 aAt, aSize, aTime; varying float vAge, vSeed, vMd; varying vec2 vCell;
attribute float aRank; varying vec2 vUv2; varying vec3 vWorld; varying float vNear, vKeep;
      void main() {
        vAge = (uT - aAt.y) * aTime.w; vSeed = aAt.z; vMd = aAt.x; float u = position.x, v = position.y * 2. - 1.;
        if (vAge <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        wbPath(aAt.x); if (!wbOpen()) { gl_Position = vec4(2., 2., 2., 1.); return; }
        // every face while a stage is being pumped, one per stage afterwards, fewer still up close or looking along the stack
        vec3 look = uEye - wP; float along = abs(dot(normalize(look), wT)), reach = length(look) * uLens, pumping = smoothstep(2.6, 1.5, vAge);
        float keep = mix(.34 * smoothstep(150., 450., reach), 1., pumping) * mix(1., .30, smoothstep(.45, .85, along));
        vKeep = smoothstep(aRank, aRank + .07, keep); if (vKeep <= .01 || keep <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float cy = cos(aSize.w), sy = sin(aSize.w); vec3 E = wB1 * cy + wT * sy, N = wT * cy - wB1 * sy;
        float bow = (sin(u * 3.1 + aAt.z) * .55 + sin(v * 3.7 + aAt.z * 2.) * .5 + sin(u * 7. - v * 5. + aAt.z * 3.) * .2) * .035 * aSize.x * sqrt(u);
        vec3 p = wP + (E * u * aSize.x + wB2 * v * (v > 0. ? aSize.y : aSize.z) + N * bow) * FOOT;
        float kind = mod(aAt.w, 4.); vCell = vec2(mod(kind, 2.), floor(kind / 2.)); vUv2 = vec2(u, aAt.w > 3.5 ? 1. - position.y : position.y);
        vWorld = p; vNear = distance(p, uEye);
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * (p - cameraPosition), 1.);
      }`,T+j+`uniform sampler2D uSheet; uniform vec3 uSun; varying vec2 vUv2; varying vec3 vWorld; varying float vNear, vKeep;
      void main() {
        if (vWorld.x > eastEdge(vWorld.z)) discard; // the crack stops where the earth is still closed
        vec3 x = texture2D(uSheet, (vCell + clamp(vUv2, .003, .997)) * .5).rgb; float g = grown() * 1.03, front = g - x.r;
        if (front <= 0. || x.r > .985) discard;
        vec3 N = normalize(cross(dFdx(vWorld), dFdy(vWorld))), V = normalize(cameraPosition - vWorld); if (dot(N, V) < 0.) N = -N;
        float nv = max(dot(N, V), .10), hot = exp(-max(since(x.r), 0.) * 2.3), tip = exp(-front * 30.) * (1. - smoothstep(.8, 1.4, vAge));
        float rim = smoothstep(0., .02, front), edge = smoothstep(.86, .975, x.r), vein = x.g * x.g * x.g * x.g; // only the main channels, not every thread
        // smoked glass: nearly clear face on, denser at a glancing angle, darker once the pressure is off
        float film = 1. - exp(-(.012 + .030 * x.b * x.b + .030 * edge) * mix(.55, 1.5, hot) / nv);
        vec3 Nb = normalize(N + (x.b - .5) * .7 * normalize(cross(N, vec3(0., 1., .2)))); float gl = pow(max(dot(Nb, normalize(V + uSun)), 0.), 40.) + pow(max(dot(Nb, normalize(V + vec3(.6, .1, -.8))), 0.), 30.) * .35;
        vec3 c = mix(vec3(.055, .060, .062), vec3(.13, .25, .28), hot) * film;
        // pumped: cloudy water and sand pressed into the opening crack, streaked the way the front travelled
        c += vec3(.15, .27, .29) * (.10 + .55 * x.b * x.b + .35 * vein) * hot * .55 + vec3(.55, .80, .84) * tip * .30;
        float prop = vein * (1. - hot); c += vec3(.46, .35, .18) * prop * .16; // afterwards: a thread of sand holds it open
        c += gl * vec3(.8, .9, 1.) * (.035 + .10 * hot) * (.3 + x.b);
        float a = film * .9 + prop * .10 + hot * .05;
        vec3 o = oil(x.r); c += o * (vein * .30 + .006 + .014 * x.b * x.b) * mix(1., 9., smoothstep(300., 2000., vNear));
        float fade = rim * vKeep * smoothstep(12., 90., vNear); gl_FragColor = vec4(c, a) * fade;
        ${b(`.42`)}${x}
      }`),6),k=w(g(y(9,2,{position:3},(e,t)=>({position:[t*2-1,e/4-1,0]}))),v(C+`attribute vec4 aAt, aSize, aTime; varying float vAge, vSeed, vMd; varying vec2 vCell;
varying vec2 vUv2, vFt; varying float vOff, vS;
      void main() {
        vAge = (uT - aAt.y) * aTime.w; vSeed = aAt.z; vMd = aAt.x; float v = position.y; if (vAge <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        wbPath(aAt.x); if (!wbOpen()) { gl_Position = vec4(2., 2., 2., 1.); return; } float s = wbWiden(wP); vS = s; float h = v * (v > 0. ? aSize.y : aSize.z);
        vec3 p = wP + (wT * position.x * ${62 .toFixed(1)} + wB2 * h) * FOOT; vOff = h * 12. / (wHole * s);
        vCell = vec2(mod(aAt.w, 4.), 0.); vUv2 = vec2(position.x, aAt.w > 3.5 ? -v : v) * .5 + .5; vFt = vec2(position.x * ${62 .toFixed(1)} + aAt.z * 9., h);
        gl_Position = wbProject(vec4(mat3(viewMatrix) * (p - cameraPosition), 1.), 1.8 * wHole * INCH * s);
      }`,T+`uniform sampler2D uTrace, uGrain; varying vec2 vUv2, vFt; varying float vOff, vS;
      void main() {
        if (abs(vOff) < .92) discard;
        vec2 uv = vec2((vCell.x + clamp(vUv2.x, .012, .988)) * .25, vUv2.y); vec3 x = texture2D(uTrace, uv).rgb;
        float off = (1. - x.g) * ${13.5625.toFixed(3)}, w = (.10 + .048 * vS + .020 * max(0., vS - 90.)) * (.22 + .78 * x.b), aa = fwidth(off) * .75 + .004, front = grown() * 1.06 - x.r; // feet to the middle of the crack
        if (front <= 0. || x.g < .02 || off > w * 5. + .4) discard;
        vec3 q = texture2D(uGrain, vFt / 9.).rgb, q2 = texture2D(uGrain, vFt / 1.7).rgb; float near = smoothstep(40., 6., vS);
        off += ((q.r - .5) * .55 + (q2.r - .5) * .18) * near; // broken edges up close
        float crack = smoothstep(w + aa, w - aa, off), core = smoothstep(w * .62 + aa, w * .3 - aa * .5, off), halo = exp(-off / (w * 2.2)), on = smoothstep(0., .04, front);
        float hot = exp(-max(since(min(x.r, .99)), 0.) * 1.9), side = dFdy(off) / max(fwidth(off), 1e-5);
        float a = min(1., crack * .94 + halo * .26);
        vec3 c = vec3(.010, .008, .007) * a + crack * (1. - core) * max(0., -side) * vec3(.20, .17, .13) * near;        // the lower lip catches light
        vec3 sand = mix(vec3(.30, .23, .13), vec3(.46, .37, .24), q2.r) * (.5 + .7 * q2.g); c += sand * core * (1. - hot) * .55; // left in the crack to hold it open
        vec3 slurry = mix(vec3(.17, .30, .32), vec3(.40, .42, .36), q2.r) * (.55 + .6 * q2.g); // wet sand and water, cloudy rather than glowing
        c += (slurry * core * 1.05 + vec3(.030, .060, .065) * halo) * hot * mix(1., 1.7, smoothstep(50., 160., vS));
        c += vec3(.50, .70, .72) * exp(-front * 22.) * crack * (1. - smoothstep(.8, 1.4, vAge)) * .4;
        vec3 o = oil(x.r); c += o * (core * .40 + crack * .06 + halo * .018) * mix(1., 5., smoothstep(60., 220., vS));
        gl_FragColor = vec4(c, a) * on;
        ${b(`.8`)}${x}
      }`),5),A=w(g(y(2,2,{position:3},(e,t)=>({position:[t*2-1,e*2-1,0]}))),v(C+`attribute vec4 aAt, aSize, aTime; varying float vAge, vSeed, vMd; varying vec2 vCell;
varying vec2 vQ; varying float vS, vPumping;
      void main() {
        vAge = uT - aTime.x; vSeed = aAt.z; vMd = aAt.x;
        if (vAge <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        wbPath(aAt.x); if (!wbOpen()) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vPumping = smoothstep(0., .65, uT - aTime.y) * smoothstep(0., .7, aTime.z - uT);
        vS = wbWiden(wP); float r = wHole * INCH * vS; vQ = position.xy * vec2(2.5, 5.); vCell = vec2(0.);
        vec3 p = wP + (wT * vQ.x + wB2 * vQ.y + .085 * wB1) * r;
        gl_Position = wbProject(vec4(mat3(viewMatrix) * (p - cameraPosition), 1.), 2.6 * r);
      }`,T+`varying vec2 vQ; varying float vS, vPumping; uniform sampler2D uGrain;
      void main() {
        if (vS > 46.) discard;
        float far = smoothstep(2., 26., vS), width = mix(1.48, .65, far);
        float h = abs(vQ.y) - ${(a.inside.at(-1)/(l.casing.at(-1).hole/2)*.98).toFixed(3)};
        if (h < -.025) discard;
        float out_ = max(0., h - .4), arch = width;
        float k = clamp(floor(vQ.x / arch + .5), -1., 1.), phase = k + vSeed + sign(vQ.y) * 1.3;
        float depth = mix(3.1, .92, far) * (.90 + .10 * sin(phase));
        float u = h / depth, dx = abs(vQ.x - k * arch);
        float radius = (.081 + .03 * far) * (1. - .80 * u), edge = max(.008, fwidth(dx) * .6);
        if (u > min(1., vAge * 5.) || dx > radius + edge + .045) discard;
        float cover = smoothstep(radius + edge, radius - edge, dx);
        float rim = smoothstep(radius + .045 + edge, radius - edge, dx);
        vec2 uv = vec2(vQ.x * 1.1 + phase, h * .65 - uT * 1.7);
        vec3 grain = texture2D(uGrain, uv).rgb;
        float grit = smoothstep(.55, .82, grain.r) * smoothstep(.54, .86, grain.b);
        float wet = vPumping * smoothstep(.22, .02, u - vPumping);
        vec3 fluid = mix(vec3(.075, .16, .18), vec3(.30, .42, .42), grain.b) + vec3(.34,.25,.12) * grit;
        vec3 bore = mix(vec3(.015,.010,.007), fluid, wet) + oil(0.) * .52;
        vec3 lip = mix(vec3(.14,.095,.055), vec3(.31,.32,.33), step(h, .13));
        vec3 c = mix(lip, bore * (1. - .55 * smoothstep(.45 * radius, radius, dx)), cover);
        float a = rim * (1. - smoothstep(15., 46., vS));
        gl_FragColor = vec4(c * a, a);
        ${x}
      }`),7),M=a.inside.at(-1),N=[[-1,0],[-1,.46],[-.98,.51],[-.86,.51],[-.84,.66],[-.8,.7],[-.75,.7],[-.74,.65],[-.68,.65],[-.66,.77],[-.6,.8],[-.58,.96],[-.54,.97],[-.26,.97],[-.23,.9],[-.21,.9],[-.19,.97],[-.17,.97],[-.16,.86],[-.145,1],[.145,1],[.16,.86],[.17,.97],[.19,.97],[.21,.9],[.23,.9],[.26,.97],[.54,.97],[.58,.96],[.6,.8],[.68,.78],[.7,.65],[.74,.65],[.75,.7],[.79,.7],[.81,.6],[.94,.6],[1,.49],[1,0]],P=d.name===`low`?18:36,F=y(N.length,P+1,{position:3},(e,t)=>({position:[N[e][0],t/P*Math.PI*2,N[e][1]]})),I=new r;I.index=F.index,I.setAttribute(`position`,F.attributes.position);let L=l.stages.slice(0,-1);I.instanceCount=L.length;let R=e=>o.fraced+.35+(o.flow-o.fraced-.35)*(e-l.perf0)/(l.perf1-l.perf0);I.setAttribute(`aPlug`,new i(Float32Array.from(L.flatMap(e=>{let{isolate:t,end:n}=o.interval[e.i];return[e.md0,t,n,R(e.md0)]})),4));let z=w(I,S(e,{params:{roughness:.5,metalness:.2,envMap:n,envMapIntensity:.9},vertexHead:`attribute vec4 aPlug;`,vertex:`float phase = (uT - aPlug.y) / max(.001, aPlug.z - aPlug.y);
      float s = wbScaleAt(aPlug.x), engage = smoothstep(.47, .92, phase), set = 1. - smoothstep(.0, .55, phase);
      md = aPlug.x + (position.x * .72 * (1. - engage * .1) - 3.8 * set) * s;
      nl = vec3(cos(position.y), sin(position.y), 0.);
      float rad = position.z * mix(.77, 1., engage); ow = nl.xy * rad * ${M.toFixed(3)};
      hide = uT < aPlug.y || uT > aPlug.w; vX = vec4(position.x, position.y, rad, engage);`,color:`float q = abs(vX.x), r = vX.z, theta = vX.y;
      vec3 wear = texture2D(uGrain, vec2(theta / 6.283185, q * 2.)).rgb;
      diffuseColor.rgb = mix(vec3(.17,.18,.19),vec3(.35,.37,.39),wear.r);
      metal = .83; rough = .25 + .22 * wear.b;
      if (q < .165) {
        float rib = .5 + .5 * cos(103. * q);
        diffuseColor.rgb = vec3(.012,.014,.016) * (1. + rib * .8);
        rough = .62; metal = .02; bump = .014 * rib;
      } else if (q > .23 && q < .59) {
        float joint = smoothstep(.03,.065,abs(fract(theta * 1.909859) - .5));
        float tooth = fract(q * 26.); float ridge = smoothstep(.12, .2, tooth) * smoothstep(.99,.78,tooth);
        diffuseColor.rgb = vec3(.45,.29,.125) * (.54 + .46 * ridge) * (.16 + .84 * joint) * (.67 + .62 * wear.b);
        metal = .81; rough = mix(.43, .26, ridge); bump = .038 * joint * ridge;
      } else if (q > .72 && q < .82) {
        diffuseColor.rgb = vec3(.058,.052,.048) * (.7 + .65 * wear.r); metal = .35;
      }
      occ = .55 + .45 * smoothstep(.05, .6, cos(theta)); sun = occ;`}),2);return{objects:[k,O,A,z],clusters:p,update(e){let t=e.t>o.stage[0]-.3;for(let e of[k,O,A,z])e.visible=t}}}function J(e,t){let n=0,r=_;if(e(0)>=t)return 0;if(e(r)<t)return r;for(let i=0;i<40;i++){let i=(n+r)/2;e(i)>=t?r=i:n=i}return r}async function Y(e){let{well:t,renderer:r,tier:i}=e;t.td.md;let a=t.casing,o=new s;o.name=`wellbore`;let l=T(e);l.view.tmp=new c;let u=async(e,t={})=>{let n=await k(`wellbore/${e}`);return Object.assign(n,t),n.needsUpdate=!0,n},p=i.name===`low`?2:8;l.uniforms.uGrain.value=await u(`grain.webp`,{wrapS:n,wrapT:n,anisotropy:p});let _=b(r,e.sunDirection),v=e=>g(e,t),y=e=>v(e).md,S={kop:J(y,t.kop.md),land:J(y,t.land.md),flow:J(e=>v(e).flow,.001)},C=a.map((e,t)=>{let n=t?a[t-1].depth:0,r=J(y,n+1e-5);return{start:r,stop:J(y,e.depth-1e-5),enter:t?Math.max(J(e=>v(e).casing[t-1],m),r-3.6):r,first:n,radius:e.hole*.5}});S.stage=t.stages.map((e,t)=>J(e=>v(e).stage,t+1e-4)),S.fraced=J(e=>v(e).stage,t.stages.length-1e-4),S.interval=S.stage.map((e,t)=>{let n=S.stage[t+1]??S.fraced,r=n-e;return{start:e,end:n,d:r,pump:e+r*.28,open:e+r*.47,isolate:n-Math.min(1.55,r*.13)}});let w=L(l,e,_),E=await U(l,e,_,w),A=q(l,e,_,w,S,await u(`sheet.webp`,{anisotropy:2}),await u(`trace.webp`,{anisotropy:4}));o.add(...w.objects,...E.objects,...A.objects);let j=new c,M=new c(0,-1,0),N=x(t,0),P=o.updateMatrixWorld;return o.updateMatrixWorld=function(e){l.refresh(),E.place(l.view,l.view.scaleAt(j)),P.call(this,e)},Object.assign(o.userData,{bitPosition:j,bitDirection:M,radiusAt:(e,t=a.at(-1).hole,n=36)=>O(e*Math.tan(n*Math.PI/360)/Math.tan(Math.PI/10))*t/2*D}),{object:o,update:function(e){let n=e.t,r=e.md;o.visible=r>0&&e.cut>0,l.uniforms.uT.value=n;let i=0,a=0,s=0,c=0,u=0;for(let t=0;t<C.length;t++){let{start:o,stop:l,enter:p,first:m,radius:g}=C[t],_=f(n,p,l)-p;a+=_,s+=_-Math.max(0,Math.min(n,l,S.land)-Math.max(p,S.kop)),n<p||e.casing[t]>=.18||(i=n<o?m*(1-(1-f((n-p)/(o-p)))**4):r*(1-d(0,h,e.casing[t])),u=g,c=d(t?o-1.6:o,t?o-1.2:o+.18,n)*(1-d(l-.14,l,n)))}if(x(t,i,N),j.copy(N.p),M.copy(N.T),!o.visible)return;let p=i>.01;w.update(e,r,i);let m=E.uniforms;m.uEnd.value=i,m.uBitR.value=u*.975,m.uTurn.value=.56*s%1*Math.PI*2,m.uSpin.value=1.15*a%1*Math.PI*2,m.uDig.value=c;for(let e of E.objects)e.visible=p;w.uniforms.uString.value=+!!p,w.uniforms.uMudTime.value=a,w.uniforms.uFlow.value=d(0,.06,e.flow),w.uniforms.uFlowAt.value=t.perf1*(1-f(e.flow*1.06));let g=t.stages,_=Math.min(g.length-1,Math.floor(e.stage)),v=S.interval[_];w.uniforms.uStageAt.value=g[_].md1;let y=d(.5,2,v.d),b=d(v.pump,v.pump+v.d*.08,n)*(1-d(v.isolate-v.d*.09,v.isolate,n));w.uniforms.uFrac.value=(1-y+y*b)*d(S.interval[0].pump,S.interval[0].pump+.2,n)*(1-d(S.fraced,S.fraced+.1,n)),A.update(e)},path:l}}export{Y as createWellbore};
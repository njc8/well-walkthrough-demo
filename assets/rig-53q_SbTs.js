import{A as e,Dt as t,E as n,U as r,V as i,Wi as a,an as o,ar as s,fa as c,in as l,ir as u,j as d,jr as f,mr as p,or as m,qt as h,ro as g,sr as ee,ta as te,wn as ne}from"./three.core-DbXhRA8X.js";import{i as re,t as ie}from"./fetch-CMp2X3aI.js";import{a as _,n as v,o as y,r as ae}from"./units-D5R03jxl.js";import{a as oe}from"./timeline-8ii1wYF4.js";import{t as se}from"./rig-motion-CkpsKo_U.js";var b=76,ce=`
attribute vec4 aSurf, aTag;
uniform vec4 uPart[ 228 ]; uniform vec4 uMin[ ${b/4} ], uTop[ ${b/4} ]; uniform float uPx;
vec3 rigPoint( vec3 p ) {
	int i = int( aTag.x + 0.5 ); p.y = min( p.y, uTop[ i >> 2 ][ i & 3 ] ); vec4 h = vec4( p, 1.0 );
	vec3 q = vec3( dot( uPart[ i * 3 ], h ), dot( uPart[ i * 3 + 1 ], h ), dot( uPart[ i * 3 + 2 ], h ) );
	q.y = max( q.y, uMin[ i >> 2 ][ i & 3 ] ); return q;
}
vec3 rigTurn( vec3 n ) { int i = int( aTag.x + 0.5 ) * 3; return vec3( dot( uPart[ i ].xyz, n ), dot( uPart[ i + 1 ].xyz, n ), dot( uPart[ i + 2 ].xyz, n ) ); }
`,le=`
varying vec4 vRest; flat varying uvec2 vKit;
#ifdef RIG_THIN
	varying float vCover;
#endif
`,ue=`
varying vec3 vRest; varying vec4 vPaint; flat varying int vLamp;
`,x=`
varying vec4 vRest; flat varying uvec2 vKit;
#ifdef RIG_THIN
	varying float vCover;
#endif
uniform sampler2D uWear, uRelief; uniform vec3 uDust, uSunSide, uBounce; uniform float uBump;
#ifdef RIG_SIGNS
	uniform sampler2D uSigns; varying vec2 vSign;
#endif
float gRough, gMetal, gSolid; vec3 gBend;
float bars( float x, float w ) { // filtered train of bars, pitch 1, width w
	float f = max( fwidth( x ), 1e-4 ), a = x - 0.5 * f, b = x + 0.5 * f;
	return clamp( ( ( floor( b ) - floor( a ) ) * w + min( fract( b ), w ) - min( fract( a ), w ) ) / f, 0.0, 1.0 );
}
vec3 rigPaint() { return pow( vec3( vKit.x & 255u, vKit.x >> 8u & 255u, vKit.x >> 16u & 255u ) / 255.0, vec3( 2.2 ) ); }
vec3 rigSurface( vec3 paint ) {
	int vPat = int( vKit.x >> 24u & 15u ), vAxis = int( vKit.x >> 28u ); vec4 vSurf = vec4( vKit.y & 255u, vKit.y >> 8u & 255u, vKit.y >> 16u & 255u, vKit.y >> 24u ) / 255.0;
	vec3 p = vRest.xyz, n = normalize( ( vec4( vNormal, 0.0 ) * viewMatrix ).xyz ), an = abs( n );
	float foot = length( fwidth( p ) ) + 1e-6;
	// each triangle is mapped along one axis, so the texture unit can find its own gradients
	vec2 uv; vec3 T, B; bool flat_ = vAxis == 1;
	if ( flat_ ) { uv = p.xz; T = vec3( 1, 0, 0 ); B = vec3( 0, 0, 1 ); }
	else if ( vAxis == 0 ) { uv = p.zy + vec2( 1.31, 4.7 ); T = vec3( 0, 0, 1 ); B = vec3( 0, 1, 0 ); }
	else { uv = p.xy + vec2( 2.93, 8.3 ); T = vec3( 1, 0, 0 ); B = vec3( 0, 1, 0 ); }
	vec3 a = texture2D( uWear, uv * 0.37 ).rgb;
	#ifdef RIG_FAR
		vec3 b = a.grb, r = vec3( 0.5 ); float run = flat_ ? 0.5 : texture2D( uWear, uv * vec2( 0.8, 0.13 ) ).b;
	#else
		vec3 b = texture2D( uWear, uv * 1.7 + 0.37 ).rgb, r = texture2D( uRelief, uv * 0.45 ).rgb;
		float run = flat_ ? 0.5 : texture2D( uWear, uv * vec2( 0.8, 0.13 ) ).b;
	#endif
	float wear = vSurf.z, grime = vSurf.w, ao = vRest.w, rough = vSurf.y, metal = vSurf.x;
	vec3 c = paint; gSolid = 1.0; gBend = vec3( 0.0 );
	float bump = 0.085 * uBump, dusty = wear < 0.01 ? 0.4 : 1.0; // rope, cloth and rubber shed it

	// patterns
	if ( vPat == 1 ) { // bar grating: deep bars hide the gaps when seen low
		float hole = 1.0 - max( bars( uv.x / 0.034, 0.17 ), bars( uv.y / 0.1, 0.075 ) );
		float low = 1.0 - abs( dot( normalize( vViewPosition ), normalize( vNormal ) ) );
		hole *= 1.0 - 0.8 * smoothstep( 0.35, 0.95, low );
		c = mix( c, c * 0.06 + vec3( 0.004 ), hole ); metal *= 1.0 - 0.9 * hole; rough = mix( rough, 0.9, hole ); gSolid = 1.0 - 0.75 * hole; bump = 0.0;
	} else if ( vPat == 2 ) { // raised tread plate, shined where boots go
		vec2 q = uv * 22.0; float k = mod( floor( q.x ) + floor( q.y ), 2.0 ); vec2 f = fract( q ) - 0.5; f = k > 0.5 ? f : f.yx;
		float e = clamp( 1.0 - foot * 26.0, 0.0, 1.0 ), m = smoothstep( 0.46, 0.34, abs( f.x ) ) * smoothstep( 0.2, 0.08, abs( f.y ) );
		gBend += ( T * ( k > 0.5 ? 0.0 : f.x ) + B * ( k > 0.5 ? f.y : 0.0 ) ) * m * e * 1.6; c *= 1.0 + 0.45 * m * e; rough -= 0.12 * m * e;
	} else if ( vPat == 3 ) { // ribbed siding
		float x = ( flat_ ? uv.y : uv.x ) / 0.23, e = clamp( 1.0 - foot * 6.0, 0.0, 1.0 ), f = fract( x );
		float up = smoothstep( 0.04, 0.10, f ) - smoothstep( 0.22, 0.28, f ); float s = smoothstep( 0.04, 0.07, f ) * smoothstep( 0.10, 0.07, f ) - smoothstep( 0.22, 0.25, f ) * smoothstep( 0.28, 0.25, f );
		gBend += ( flat_ ? B : T ) * -s * 0.9 * e; c *= 1.0 - 0.10 * ( 1.0 - up ) * 1.0; bump *= 0.6;
	} else if ( vPat == 4 ) { // rough sawn timber, mudded
		float pl = uv.x / 0.21, id = floor( pl ), e = clamp( 1.0 - foot * 7.0, 0.0, 1.0 );
		float g = texture2D( uWear, uv * vec2( 2.2, 0.16 ) ).b;
		c *= ( 0.62 + 0.5 * g ) * ( 0.8 + 0.4 * fract( sin( id * 12.9898 ) * 43758.5453 ) ); c *= 1.0 - 0.75 * e * ( 1.0 - smoothstep( 0.0, 0.05, fract( pl ) ) ); rough = 0.92; bump *= 1.6;
	} else if ( vPat == 5 ) { // plastic liner, wrinkled, with silt in the low spots
		gBend += ( T * ( r.x - 0.5 ) + B * ( r.y - 0.5 ) ) * 0.9; float silt = smoothstep( 0.05, 1.0, a.g * 0.5 + b.g * 0.35 + 0.12 ); c = mix( c, uDust * mix( 0.5, 0.8, b.g ), 0.25 + silt * 0.55 ); rough = mix( 0.3, 0.85, silt ); dusty = 0.2;
	} else if ( vPat == 6 ) { float tr = bars( ( an.x > 0.6 ? length( p.zy ) : p.x ) / 0.05, 0.2 ); c *= 1.0 - 0.4 * tr * step( an.x, 0.6 ); rough = 0.9; dusty = 1.2; bump = 0.0; }
	else if ( vPat == 7 ) { c *= 0.55 + 0.9 * ( a.g * 0.5 + b.r * 0.5 ); rough = mix( 0.35, 0.9, smoothstep( 0.3, 0.6, b.g ) ); bump = 0.5; dusty = 0.0; }
	else if ( vPat == 8 ) { // louvres
		float x = uv.y / 0.075, e = clamp( 1.0 - foot * 12.0, 0.0, 1.0 ), f = fract( x ); c *= mix( 0.55, mix( 0.10, 1.0, smoothstep( 0.0, 0.5, f ) ), e ); gBend += B * ( -0.55 ) * smoothstep( 0.1, 0.4, f ) * e; bump *= 0.4;
	}

	// paint chips where it is knocked: bevels, low steel, worn parts. Primer and rust show through and run down.
	float bend = clamp( length( fwidth( n ) ) / foot * 0.011, 0.0, 1.0 ) * smoothstep( 0.02, 0.004, foot );
	float k = a.r * 0.56 + b.r * 0.44, th = mix( 1.02, 0.70, wear ) - bend * 0.28 * ( 0.4 + wear ) + ( vPat == 1 ? 1.0 : 0.0 );
	float chip = smoothstep( th, th + 0.05, k ) * step( metal, 0.75 ), halo = smoothstep( th - 0.13, th, k ) * step( metal, 0.75 );
	vec3 rust = mix( vec3( 0.105, 0.046, 0.022 ), vec3( 0.19, 0.095, 0.048 ), b.g );
	// the sun-facing side chalks and fades
	float sunny = clamp( dot( n, uSunSide ), 0.0, 1.0 ); float l = dot( c, vec3( 0.3, 0.55, 0.15 ) );
	if ( metal < 0.5 ) { c = mix( c, mix( vec3( l ), c, 0.72 ) * 1.06 + 0.028, sunny * ( 0.62 + 0.38 * a.g ) * 0.62 ); rough = min( 1.0, rough + 0.16 * sunny * a.g ); }
	c *= 0.93 + 0.14 * a.g;
	float streak = smoothstep( 0.80, 1.0, run ) * ( wear * wear * 1.5 ) * step( metal, 0.75 );
	c = mix( c, c * vec3( 0.66, 0.50, 0.40 ), streak );
	c = mix( c, mix( c, rust, 0.35 ), halo * 0.6 ); c = mix( c, mix( rust, vec3( 0.20, 0.19, 0.18 ), smoothstep( 0.35, 0.75, b.g ) * 0.6 ), chip );
	rough = mix( rough, 0.78, chip ); metal = mix( metal, 0.35, chip * smoothstep( 0.35, 0.75, b.g ) );
	// handled and greasy parts
	float g = clamp( grime * ( 0.42 + 0.72 * smoothstep( 0.1, 1.0, a.g * 0.5 + b.g * 0.5 ) ) + ( 1.0 - ao ) * 0.22 + ( 1.0 - run ) * grime * 0.08, 0.0, 0.9 );
	c = mix( c, vec3( 0.026, 0.020, 0.015 ) + c * 0.10, g * 0.80 ); rough = mix( rough, mix( 0.62, 0.38, b.g ), g * 0.7 );
	// red dust: thick near the ground and on anything that faces up, splashed as mud at boot height
	float low = exp( -max( p.y, 0.0 ) / 0.42 ), top = smoothstep( 0.55, 0.95, n.y );
	float d = clamp( low * ( 0.12 + 0.75 * a.g ) + top * ( 0.05 + 0.34 * a.g * b.g + 0.12 * ( 1.0 - ao ) ) + 0.05 * a.g + 0.10 * smoothstep( 0.6, 1.0, 1.0 - run ) * exp( -max( p.y, 0.0 ) / 4.0 ), 0.0, 0.9 ) * dusty;
	d = max( d, smoothstep( 0.82, 0.86, b.r + 0.14 * low ) * low * 0.9 * dusty );
	c = mix( c, uDust * ( 0.75 + 0.5 * b.g ), d ); rough = mix( rough, 0.94, d ); metal *= 1.0 - d;
	gBend += ( T * ( r.x - 0.5 ) + B * ( r.y - 0.5 ) ) * 2.0 * bump * ( 1.0 - 0.6 * d );
	gRough = clamp( rough + ( r.z - 0.5 ) * 0.34, 0.05, 1.0 ); gMetal = metal;
	return c;
}
`;function de(e,t,n,r){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${ce}
${n?``:r?ue:le}`).replace(`#include <begin_vertex>`,`
	vec3 rigP = position;
	${t?`float rigR = aTag.w * 0.002; vec3 rigC = position - normal * rigR;
	${n?`float rigW = max( rigR, 0.02 );`:`float rigW = max( rigR, -( modelViewMatrix * vec4( rigPoint( rigC ), 1.0 ) ).z * uPx * 0.62 ); vCover = min( 1.0, rigR / rigW );`}
	rigP = rigC + normal * rigW;`:``}
	vec3 transformed = rigPoint( rigP );`),n||(e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = rigTurn( normal );`).replace(`#include <uv_vertex>`,r?`#include <uv_vertex>
	vRest = position; vPaint = vec4( pow( color.rgb, vec3( 2.2 ) ), color.a ); vLamp = int( aTag.z + 0.5 );`:`#include <uv_vertex>
	{
		vec3 q = abs( normal ); uint axis = q.y > max( q.x, q.z ) ? 1u : q.x > q.z ? 0u : 2u; uvec4 c = uvec4( color * 255.0 + 0.5 ), f = uvec4( aSurf * 255.0 + 0.5 );
		vRest = vec4( position, color.a ); vKit = uvec2( c.r | c.g << 8u | c.b << 16u | uint( aTag.y + 0.5 ) << 24u | axis << 28u, f.x | f.y << 8u | f.z << 16u | f.w << 24u );
	}`))}function S(e,{thin:t,signs:n,far:r}={}){let i=new p({vertexColors:!1,transparent:!!(t||n),depthWrite:!n,polygonOffset:!!n,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return i.defines={...i.defines,...n&&{RIG_SIGNS:``},...r&&{RIG_FAR:``},...t&&{RIG_THIN:``}},i.customProgramCacheKey=()=>`rig${t?`T`:``}${n?`S`:``}${r?`F`:``}`,i.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace(`void main() {`,`attribute vec4 color;
${n?`varying vec2 vSign;`:``}
void main() {${n?`
	vSign = uv;`:``}`),de(r,t,!1),r.fragmentShader=r.fragmentShader.replace(`#include <normal_pars_fragment>`,`#include <normal_pars_fragment>
${x}`).replace(`#include <color_fragment>`,n?`vec4 sg = texture2D( uSigns, vSign ); diffuseColor.rgb = rigSurface( sg.rgb ); diffuseColor.a = sg.a;`:`diffuseColor.rgb = rigSurface( rigPaint() );${t?` diffuseColor.a = vCover;`:``}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gMetal;`).replace(`#include <normal_fragment_maps>`,`normal = normalize( normal + ( viewMatrix * vec4( gBend, 0.0 ) ).xyz );`).replace(`#include <aomap_fragment>`,`
	float rigAO = max( vRest.w, 0.35 ) * gSolid; // the live ambient occlusion darkens real corners further
	// the sunlit gravel throws light back up that the sky map, made for grassland, does not know about
	vec3 rigUp = ( vec4( geometryNormal, 0.0 ) * viewMatrix ).xyz; float rigH = max( vRest.y, 0.0 );
	reflectedLight.indirectDiffuse += uBounce * ( 0.5 - 0.5 * rigUp.y ) * ( 1.0 - rigH / sqrt( rigH * rigH + 2600.0 ) ) * BRDF_Lambert( material.diffuseColor );
	reflectedLight.indirectDiffuse *= rigAO;
	reflectedLight.indirectSpecular *= clamp( pow( saturate( dot( geometryNormal, geometryViewDir ) ) + rigAO, exp2( -16.0 * material.roughness - 1.0 ) ) - 1.0 + rigAO, 0.0, 1.0 );
	reflectedLight.directDiffuse *= mix( 0.35, 1.0, gSolid );`)},i}function et(e,t,n,r){return n.customProgramCacheKey=()=>`rig-${t}`,n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`void main() {`,`attribute vec4 color;
void main() {`).replace(`attribute vec4 aSurf, aTag;`,`attribute vec4 aTag;`),de(t,!1,!1,!0),t.vertexShader=t.vertexShader.replace(`attribute vec4 aSurf, aTag;`,`attribute vec4 aTag;`),r(t)},n}function tt(e,t,n,r){let i=Array.from({length:r+1},()=>new g),a=new g,o=new g(1,0,0),s=new g,c=(e,t,n)=>{let a=0;for(let o=0;o<=r;o++){let s=o/r,c=1-s,l=c*c*c,u=3*c*c*s,d=3*c*s*s,f=s*s*s;i[o].set((l+u)*e.x+(d+f)*t.x,l*e.y+u*(e.y-n)+d*(t.y-n)+f*t.y,(l+u)*e.z+(d+f)*t.z),o&&(a+=i[o].distanceTo(i[o-1]))}return a};return{count:(r+1)*n,write(l,u,d,f,p){let m=0,h=60;for(let t=0;t<18;t++){let t=(m+h)/2;c(f,p,t)<e?m=t:h=t}for(let e=0;e<=r;e++){a.subVectors(i[Math.min(e+1,r)],i[Math.max(e-1,0)]).normalize(),s.crossVectors(a,o.set(0,0,1)).normalize(),o.crossVectors(s,a).normalize();for(let r=0;r<n;r++){let a=r/n*Math.PI*2,c=Math.cos(a),f=Math.sin(a),p=(d+e*n+r)*3;u[p]=o.x*c+s.x*f,u[p+1]=o.y*c+s.y*f,u[p+2]=o.z*c+s.z*f,l[p]=i[e].x+u[p]*t,l[p+1]=i[e].y+u[p+1]*t,l[p+2]=i[e].z+u[p+2]*t}}},index(e){let t=[];for(let i=0;i<r;i++)for(let r=0;r<n;r++){let a=(r+1)%n,o=e+i*n+r,s=e+i*n+a;t.push(o,s,s+n,o,s+n,o+n)}return t}}}function nt(t,n){let r=t.attributes.aTag,i=r.count,a=t.index.array,o=[];for(let[e,t,s,c]of n){let n=new Int32Array(i).fill(-1),l=[];for(let t=0;t<i;t++)r.getX(t)===e&&(n[t]=l.length,l.push(t));if(l.length){let e=[];for(let t=0;t<a.length;t+=3)n[a[t]]>=0&&e.push(n[a[t]],n[a[t+1]],n[a[t+2]]);o.push({to:t,dx:s,dz:c,list:l,tri:e})}}if(!o.length)return t;let s=o.reduce((e,t)=>e+t.list.length,i),c=new d,l=new Uint32Array(o.reduce((e,t)=>e+t.tri.length,a.length));l.set(a);for(let n in t.attributes){let r=t.attributes[n],a=r.itemSize,l=(e,t)=>r.isInterleavedBufferAttribute?r.data.array[e*r.data.stride+r.offset+t]:r.array[e*a+t],u=a===3&&n!==`position`?4:a,d=new(r.isInterleavedBufferAttribute?r.data.array:r.array).constructor(s*u),f=i;for(let e=0;e<i;e++)for(let t=0;t<a;t++)d[e*u+t]=l(e,t);for(let e of o)for(let t of e.list){for(let e=0;e<a;e++)d[f*u+e]=l(t,e);n===`position`&&(d[f*u]+=e.dx,d[f*u+2]+=e.dz),n===`aTag`&&(d[f*u]=e.to),f++}c.setAttribute(n,new e(d,u,r.normalized))}let u=i,f=a.length;for(let e of o){for(let t of e.tri)l[f++]=t+u;u+=e.list.length}return c.setIndex(new e(l,1))}async function rt(ce){let{renderer:le,tier:ue,sunDirection:x,shared:rt}=ce,it=ue.name===`high`,C=ue.name===`low`,w=(e,t,n=!0)=>re(`models/${e}`,{color:t,flipY:n,wrap:n?a:i,aniso:Math.min(C?1:4,le.capabilities.getMaxAnisotropy())}),[at,ot,st,ct,lt]=await Promise.all([ie(`models/rig.glb`),w(`rig_wear.webp`),w(`rig_relief.webp`),w(`rig_signs.webp`,!0,!1),w(`rig_ground.webp`,!0,!1)]),ut=at.scene.getObjectByName(`rig`),T=ut.userData,E=T.parts;Object.fromEntries(E.map((e,t)=>[e.name,t]));let dt=new Float32Array(912),D=new Float32Array(b).fill(-1e3),en=new Float32Array(b).fill(1e3),O=new Float32Array(8),k={uPart:{value:dt},uMin:{value:D},uTop:{value:en},uPx:{value:.001},uWear:{value:ot},uRelief:{value:st},uSigns:{value:ct},uBump:{value:1},uDust:{value:new r().setRGB(.37,.275,.185)},uBounce:{value:new r().setRGB(.5,.42,.32)},uSunSide:{value:new g(x.x,.9,x.z+.5).normalize()},uLamp:{value:O},uTime:rt.uTime,uFlow:{value:0}},tn=ce.atmosphere?.sun;tn&&k.uBounce.value.copy(tn.color).multiplyScalar(tn.intensity*.3*x.clone().normalize().y);let nn=[],rn=E.map(()=>new u),an=(e,t)=>{let n=t.elements,r=e*12;for(let e=0;e<3;e++)for(let t=0;t<4;t++)dt[r+e*4+t]=n[t*4+e]},A=new u().makeScale(0,0,0).setPosition(0,-400,0),on=S(k,{far:C}),sn=S(k,{thin:!0,far:C}),cn={solid:S(k,{far:!0}),thin:S(k,{thin:!0,far:!0})},ln={solid:on,thin:sn,atlas:S(k,{signs:!0}),glass:et(k,`glass`,new p({color:791574,roughness:.045,metalness:0,transparent:!0,opacity:.58,envMapIntensity:1.6,side:2,depthWrite:!1}),()=>{}),lamp:et(k,`lamp`,new p({roughness:.22,metalness:0}),e=>{e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec4 vPaint; flat varying int vLamp; uniform float uLamp[ 8 ];
void main() {`).replace(`#include <color_fragment>`,`diffuseColor.rgb = mix( vPaint.rgb, vec3( 0.5 ), 0.5 ) * 0.7;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = vPaint.rgb * uLamp[ vLamp ];`)}),fluid:et(k,`mud`,new p({roughness:.16,metalness:0}),e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_pars_fragment>`,`#include <normal_pars_fragment>
varying vec3 vRest; varying vec4 vPaint; uniform sampler2D uRelief, uWear; uniform float uTime, uFlow;`).replace(`#include <color_fragment>`,`
	float fast = step( 3.0, vRest.y ); // over the screens it runs, in the tanks it turns
	vec2 q = vRest.xz, v = mix( vec2( 0.10, 0.06 ), vec2( 1.6, 0.0 ), fast ) * uTime * uFlow;
	float foam = texture2D( uWear, q * 0.9 - v * 0.9 ).r * 0.5 + texture2D( uWear, q * 0.31 - v * 0.31 + 0.4 ).g * 0.5;
	diffuseColor.rgb = vPaint.rgb * ( 0.62 + 0.5 * foam ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.34, 0.26, 0.19 ), smoothstep( 0.70, 0.86, foam ) * 0.55 );`).replace(`#include <normal_fragment_maps>`,`
	vec2 w = texture2D( uRelief, q * 1.3 - v * 1.3 ).xy + texture2D( uRelief, q.yx * 2.9 - v.yx * 2.9 + 0.3 ).xy - 1.0;
	normal = normalize( normal + ( viewMatrix * vec4( w.x, 0.0, w.y, 0.0 ) ).xyz * ( 0.16 + 0.5 * uFlow * fast ) );`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= max( vPaint.a, 0.35 ); reflectedLight.indirectSpecular *= mix( 0.4, 1.0, vPaint.a );`)})};nn.push(...Object.values(ln));let j=new h,M=new h;j.name=`rig`,M.scale.setScalar(v),j.add(M),at.scene.updateMatrixWorld(!0);let N={},un=new g;ut.children.forEach(t=>{let n=new d,r=t.geometry,i=r.attributes.position,a=new Float32Array(i.count*3);for(let e=0;e<i.count;e++)un.fromBufferAttribute(i,e).applyMatrix4(t.matrixWorld).toArray(a,e*3);n.setAttribute(`position`,new e(a,3)),n.setAttribute(`normal`,r.attributes.normal),n.setAttribute(`color`,r.attributes.color),n.setAttribute(`aTag`,r.attributes._tag),r.attributes._surf&&n.setAttribute(`aSurf`,r.attributes._surf),r.attributes.uv&&n.setAttribute(`uv`,r.attributes.uv),n.setIndex(r.index),N[t.name]=t.name.includes(`_atlas_`)?n:nt(n,T.copies)});let dn=C?[3,1,1,2]:[0,3,1,2],er=it?80:C?22:55,tr=it?430:C?240:340,nr=Object.keys(T.zones),rr=[],ir=new g;for(let e of nr){let t=T.zones[e],r=new n(new g(t[0],t[1],t[2]).multiplyScalar(v),new g(t[3],t[4],t[5]).multiplyScalar(v)),i=C&&e===`rig`?new n(new g(-2,0,-2),new g(2,t[4]*v,2)):r,a=it?17:C?e===`rig`?6:2:9,o=new n(new g(t[0],t[1],t[2]),new g(t[3],t[4],t[5])).getBoundingSphere(new c),l=new ne;l.name=e,o.radius+=1,dn.forEach((t,n)=>{let r=new h;for(let i in ln){let a=N[`${e}_${i}_${t}`];if(!a)continue;a.boundingSphere=o;let c=new s(a,n>1&&cn[i]||ln[i]);c.name=`${e}_${i}_${t}`,c.receiveShadow=i!==`lamp`&&i!==`glass`,c.renderOrder={thin:3,atlas:2,glass:4}[i]||0,i===`thin`&&(c.onBeforeRender=(e,t,n)=>{let r=e.getRenderTarget(),i=r?r.height:e.getContext().drawingBufferHeight;k.uPx.value=2*Math.tan(n.fov*Math.PI/360)/i/v,c.material.uniformsNeedUpdate=!0}),rr.push(c),r.add(c)}l.addLevel(r,n)}),l.update=e=>{let t=Math.tan(e.fov*Math.PI/360)/.325,n=r.distanceToPoint(ir.setFromMatrixPosition(e.matrixWorld))*t,o=i.distanceToPoint(ir)*t<a?0:n<er?1:n<tr?2:3;for(let e=0;e<4;e++)l.levels[e].object.visible=e===o},M.add(l)}{let t=nr.flatMap(e=>[N[`${e}_solid_1`],N[`${e}_thin_1`]]).filter(Boolean),n=t.reduce((e,t)=>e+t.attributes.position.count,0),r=new Float32Array(n*3),i=new Int8Array(n*4),a=new Uint8Array(n*4),o=[],l=0;t.forEach((e,t)=>{r.set(e.attributes.position.array,l*3);let n=e.attributes.normal,s=e.attributes.aTag;for(let e=0;e<n.count;e++)i[(l+e)*4]=n.getX(e)*127,i[(l+e)*4+1]=n.getY(e)*127,i[(l+e)*4+2]=n.getZ(e)*127,a[(l+e)*4]=s.getX(e),a[(l+e)*4+3]=t%2?s.getW(e):0;for(let t=0;t<e.index.count;t++)o.push(e.index.getX(t)+l);l+=n.count});let u=new d;u.setAttribute(`position`,new e(r,3)),u.setAttribute(`normal`,new e(i,4,!0)),u.setAttribute(`aTag`,new e(a,4)),u.setIndex(o),u.boundingSphere=new c(new g(0,6,0),60);let f=o.length,p=new s(u,new m({colorWrite:!1,depthWrite:!1})),h=new ee;h.customProgramCacheKey=()=>`rig-depth`,h.onBeforeCompile=e=>{Object.assign(e.uniforms,k),de(e,!0,!0),e.vertexShader=e.vertexShader.replace(`attribute vec4 aSurf, aTag;`,`attribute vec4 aTag;`).replace(`#include <common>`,`#include <common>`).replace(`#include <beginnormal_vertex>`,``)},p.customDepthMaterial=h,p.castShadow=!0,p.name=`rig shadows`,u.setDrawRange(0,0),p.onBeforeShadow=()=>u.setDrawRange(0,f),p.onAfterShadow=()=>u.setDrawRange(0,0),M.add(p)}let[ar,or]=T.pad,sr={value:0},P=new s(new f(2*ar,2*or).rotateX(-Math.PI/2),new m({map:lt,blending:4,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}));P.material.defines={WALK_NO_AIR:``},P.material.onBeforeCompile=e=>{e.uniforms.uK=sr,e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float uK;
void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
	diffuseColor.rgb = mix( vec3( 1.0 ), diffuseColor.rgb, uK );`)};{let e=P.geometry.attributes.uv;for(let t=0;t<e.count;t++)e.setY(t,1-e.getY(t))}P.position.y=.02,P.renderOrder=-1,M.add(P);let F=Object.fromEntries(Object.entries(T.anchors).map(([e,t])=>[e,new g(...t)])),cr=[{from:`standpipe`,to:`mudHose`,h:tt(23.5,.062,8,30)},{from:`serviceLoop`,to:`loopLow`,h:tt(22.5,.075,7,28)}],lr=cr.reduce((e,t)=>e+t.h.count,0),ur=new Float32Array(lr*3),dr=new Float32Array(lr*3),ei=[];{let e=0;for(let t of cr)t.o=e,ei.push(...t.h.index(e)),e+=t.h.count}let I=new d;I.setAttribute(`position`,new e(ur,3).setUsage(t)),I.setAttribute(`normal`,new e(dr,3).setUsage(t)),I.setIndex(ei),I.boundingSphere=new c(new g(0,25,10),60);let L=new s(I,new p({color:1513498,roughness:.62}));L.castShadow=!0,L.receiveShadow=!0,M.add(L);let R=new o;R.setAttribute(`position`,new e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),R.setIndex([0,1,2,0,2,3]);let ti=new l(new Float32Array(144),4).setUsage(t),ni=new l(new Float32Array(72),2).setUsage(t);R.setAttribute(`aAt`,ti),R.setAttribute(`aTone`,ni),R.instanceCount=36,R.boundingSphere=new c(new g(-8,8,-42),24);let z=new s(R,new te({transparent:!0,depthWrite:!1,uniforms:{uWear:{value:ot}},vertexShader:`attribute vec4 aAt; attribute vec2 aTone; varying vec2 vQ; varying vec2 vTone;
      #include <common>
      void main() { vQ = position.xy; vTone = aTone; vec4 mv = modelViewMatrix * vec4( aAt.xyz, 1.0 ); float a = aTone.y * 6.28; mat2 r = mat2( cos( a ), sin( a ), -sin( a ), cos( a ) ); mv.xy += r * position.xy * aAt.w * ${v.toFixed(5)}; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uWear; varying vec2 vQ; varying vec2 vTone;
      #include <common>
      void main() { float d = 1.0 - dot( vQ, vQ ); if ( d <= 0.0 ) discard; float n = texture2D( uWear, vQ * 0.16 + vTone.y * 7.3 ).g; gl_FragColor = vec4( vec3( 0.30, 0.31, 0.33 ), vTone.x * d * d * smoothstep( 0.1, 0.8, n + d * 0.3 ) );
      #include <tonemapping_fragment>
      }`}));z.renderOrder=6,M.add(z);let ri=[0,1,2].map(e=>F[`stack${e}`]),{t0:ii,t1:ai}=oe(`pad`),B=oe(`lateral`).t1-1,V=ai+1,H=V+2,oi=(B-H)/Math.max(1,Math.round((B-H)/5.9)),U=T.floor,W=T.stand,si=U+1+W,G=U+1,ci=T.block0,li=T.legHi-T.legLo,ui=new g(0,T.mast0,T.pinZ);new g(1,0,0);let K=new u,q=new u,J=new u,Y=new u,X=new u,Z=new g,di=new g,ea=(e,t,n)=>e.makeRotationX(n).premultiply(q.makeTranslation(t.x,t.y,t.z)).multiply(q.makeTranslation(-t.x,-t.y,-t.z)),Q=e=>(e=ae(e))*e*e*(e*(e*6-15)+10),$=(e,t,n)=>ae((n-e)/(t-e)),ta=new g,na={q:ci,string:!1,casing:!1,sy:0,stand:0,spin:0,wrench:0},ra=12.2;function ia(e){let t=na;if(t.string=e<B,t.spin=0,t.wrench=0,t.stand=0,t.casing=!1,t.sy=G-W,e<V)t.q=_(se(e)/v-3.55,G,y(ai,V,e)),t.sy=t.q-W,t.spin=Math.max(0,e-ii)*10;else if(e<H)aa($(V,H,e));else if(e<B){let n=(e-H)/oi,r=n-Math.floor(n+1e-9);if(r<.68){let e=r/.68;t.q=_(si,G,e+Math.sin(e*Math.PI*2)*-.035),t.sy=t.q-W,t.spin=r*oi*10}else aa((r-.68)/.32);t.wrench=Math.max(t.wrench,1-y(0,.035,r))}else{let n=$(B,B+1.4,e)*2,r=n-Math.floor(n),i=U+1+ra;n<2?(t.q=r<.62?_(i,G,Q(r/.62)):_(G,i,Q((r-.62)/.38)),t.casing=r<.62,n<.25&&(t.q=_(si,t.q,Q(n/.25))),t.sy=t.q-ra):(t.q=_(i,ci,Q($(B+1.4,B+2.4,e))),t.string=!1)}return t}function aa(e){let t=na;t.q=_(G,si+.9,Q($(.1,.74,e)))-.9*Q($(.86,.98,e)),t.stand=e,t.wrench=y(.78,.9,e)}function oa(e,t,n){let[r,i,a]=t,o=a*Math.PI/180,s=i-7,c,l,u;if(n<.6){let e=n/.6;c=-34,l=_(105,s,1-(1-e)**2.2),u=0}else{let e=Q((n-.6)/.4),t=1-e;c=t*t*-34+2*t*e*-34+e*e*r,l=t*t*s+2*t*e*i+e*e*i,u=o*y(.05,.95,e)}return e.makeRotationY(u-o).multiply(q.makeTranslation(-r,0,-i)).premultiply(K.makeTranslation(c,0,l))}function sa(e,t,n){let r=t[1]+92*(1-n)**2.4,i=e=>y(58,36,e),a=_(-34,t[0],i(r)),o=Math.atan2(_(-34,t[0],i(r+3))-_(-34,t[0],i(r-3)),6);return e.makeRotationY(o).multiply(q.makeTranslation(-t[0],0,-t[1])).premultiply(K.makeTranslation(a,0,r))}function ca(e){let t=ae(e.rig),n=t<=0?0:t>=1?1:.5-Math.sin(Math.asin(1-2*t)/3),r=e.t,i=ia(r),a=-(1-Q($(.46,.62,n)))*1.4,o=Q($(.58,.88,n)),s=n<.88?0:Q($(.88,.95,n)),c=(e,t)=>{let r=$(e,e+t,n);return r<=0?-1:1.8*(1-Q(r))},l=(e,t,r)=>{let i=E[e],a=$(t,t+r,n);en[e]=a>=1?1e3:_(i.lo,i.hi,Q(a*1.1))},u=c(.13,.18),d=c(.27,.22);J.makeTranslation(0,li*(Math.cos(a)-1)+Math.max(0,u),li*Math.sin(a)),Y.copy(J).multiply(ea(K,ui,(1-o)*Math.PI/2)),d>0&&Y.premultiply(q.makeTranslation(0,d,0)),X.copy(Y).multiply(K.makeTranslation(0,i.q-ci,0));for(let t=0;t<E.length;t++){let o=E[t],f=rn[t];switch(f.identity(),o.how){case`set`:case`shake`:{let n=c(o.at,o.dur);l(t,o.at,o.dur),n<0?f.copy(A):f.makeTranslation(0,n,0),o.how===`shake`&&n>=0&&e.drilling&&(f.elements[12]+=Math.sin(r*151)*.004,f.elements[13]+=Math.cos(r*151)*.004);break}case`drive`:{let e=$(o.at,o.at+o.dur,n);e<=0?f.copy(A):oa(f,o.rest,e);break}case`truck`:{let e=$(o.at,o.at+o.dur,n);e<=0?f.copy(A):sa(f,o.rest,e);break}case`leg`:u<0?f.copy(A):(ea(f,ta.fromArray(o.pin),a),f.elements[13]+=Math.max(0,u),l(t,.13,.12));break;case`floor`:u<0?f.copy(A):f.copy(J),l(t,.15,.2);break;case`roughneck`:if(u<0)f.copy(A);else{let e=i.wrench*.95;f.makeTranslation(.8*e,0,.6*e).premultiply(J)}break;case`mast`:d<0?f.copy(A):f.copy(Y),l(t,.27,.26);break;case`ram`:n<.52?f.copy(A):(f.copy(Y),s&&(Z.subVectors(F.ramBase,F.ramTop).multiplyScalar(s*.93),f.makeTranslation(Z.x,Z.y,Z.z)));break;case`block`:n<.4?f.copy(A):f.copy(X),l(t,.4,.1);break;case`quill`:n<.4?f.copy(A):f.makeRotationY(-i.spin).premultiply(X);break;case`string`:!i.string||n<1?f.copy(A):f.makeRotationY(-i.spin).setPosition(0,i.sy,0),D[t]=U-.05;break;case`casing`:!i.casing||n<1?f.copy(A):f.makeTranslation(0,i.sy,0),D[t]=U-.05;break;case`stand`:{if(i.stand<=.3||n<1){f.copy(A);break}let e=Q($(.34,.84,i.stand)),r=Q($(.3,.4,i.stand));f.makeTranslation(_(T.rackX,0,e),U+.1+.9*r,_(T.rackZ,0,e)),D[t]=U-.05;break}case`stands`:{let e=Q($(o.at,o.at+o.dur,n));e<=0?f.copy(A):f.makeTranslation(0,-(1-e)*W,0),D[t]=U+.1}}an(t,f)}let f=n>.53;if(L.visible=f,f){for(let e of cr)Z.copy(F[e.from]).applyMatrix4(Y),di.copy(F[e.to]).applyMatrix4(X),e.h.write(ur,dr,e.o,Z,di);I.attributes.position.needsUpdate=I.attributes.normal.needsUpdate=!0}let p=y(.95,1,n);O[2]=p*5,O[3]=p*(.15+9*Math.max(0,Math.cos(r%1.4/1.4*Math.PI*2))**10),O[4]=.2,k.uFlow.value=y(ii,ii+1,r)*(1-y(B,B+.6,r));for(let e of rr)e.frustumCulled=n>=1;sr.value=y(.6,1,n);let m=y(.45,.8,n)*(.6+.4*k.uFlow.value);if(z.visible=m>0&&!C,z.visible){for(let e=0;e<36;e++){let t=ri[e%3],n=(e/3|0)%2,i=e/6|0,a=2.6,o=((r+i*a/6+e%6*.37)%a+a)%a/a,s=Math.sin(e*12.9898+Math.floor((r+i*a/6+e%6*.37)/a)*78.233)*43758.5453,c=s-Math.floor(s);ti.setXYZW(e,t.x+(c-.5)*.5*o-1.2*o*o,t.y+.1+3.6*o**.7,t.z+n*1-3.4*o*o+(c-.5)*o,.18+1.5*o),ni.setXY(e,m*.16*y(0,.12,o)*(1-o)**1.6,c)}ti.needsUpdate=ni.needsUpdate=!0}}j.userData.anchors=Object.fromEntries([`doghouse`,`floor`,`crown`,`BOP`,`flare`].map(e=>[e,F[e].clone().multiplyScalar(v)])),j.visible=!1;let la=null;return{object:j,info:T,update(e){if(j.visible=e.rig>0,!j.visible)return;let t=e.t;t!==la&&(la=t,ca(e))}}}export{rt as createRig};
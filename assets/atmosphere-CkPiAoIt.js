const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./timeline-B2o-Mh-Z.js","./timeline-8ii1wYF4.js","./units-D5R03jxl.js"])))=>i.map(i=>d[i]);
import{$r as e,A as t,Dn as n,Dr as r,E as i,Fi as a,Gt as o,Hn as s,Ht as c,Nt as l,Rn as u,U as d,Wi as f,Wn as p,Yt as m,ar as h,do as g,ea as _,fa as v,ft as y,io as b,ir as x,j as S,mt as C,no as ee,or as te,pa as w,qt as T,ro as E,ta as D,uo as ne,zi as re}from"./three.core-DbXhRA8X.js";import{r as O,t as ie}from"./three.module-zSRynHhD.js";import{a as k,o as A,r as ae,s as oe,t as se}from"./units-D5R03jxl.js";import{a as j,c as M,i as N,o as P,s as ce,t as F}from"./grade-Cow9w4xt.js";import{t as le}from"./preload-helper-R788qrqa.js";var{ShaderChunk:I,ShaderLib:L,UniformsLib:R}=O,z=e=>I[e]?.replace(/[ \t]*\/\/.*\n/g,`
`).replace(/\n\s*\n/g,`
`);function B(e,t,n){let r=z(e);if(!r||!r.includes(t))throw Error(`three.js changed: cannot patch ${e}`);I[e]=r.replace(t,n)}var ue=(e,t,n,r)=>{let i=z(e),a=i.indexOf(t),o=i.indexOf(n,a);if(a<0||o<0)throw Error(`three.js changed: cannot patch ${e}`);I[e]=i.slice(0,a)+r+i.slice(o)};function V({count:e,taps:t,maps:n,blocker:r}){let i=Math.max(1,t-4),a=e,o=e=>e.toFixed(7),s={uWalk:{value:P},uSunMaps:{value:n}};r&&(r.isRenderTargetTexture=!1,r.clone=()=>r,s.uSunBlock={value:r});for(let e of[`basic`,`lambert`,`phong`,`standard`,`physical`,`toon`,`matcap`,`points`,`dashed`,`sprite`,`depth`,`normal`,`shadow`])L[e]&&Object.assign(L[e].uniforms,s);Object.assign(R.lights,s),Object.assign(R.fog,s),I.common+=ce,I.tonemapping_pars_fragment+=F,B(`tonemapping_pars_fragment`,`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 wkGrade( vec3 c );
vec3 CustomToneMapping( vec3 color ) { return wkGrade( color ); }`);for(let e of Object.values(L))e.fragmentShader?.includes(`#include <common>`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
#include <wk_air>`));if(I.wk_air=N,I.tonemapping_fragment=`
#if defined( WALK_AIR ) && ! defined( WALK_NO_AIR )
	if ( wkOn > 0.5 ) {
		#ifdef WALK_ADDITIVE
			gl_FragColor.rgb = wkAir( gl_FragColor.rgb, wkRay(), 1.0 / gl_FragCoord.w, 1.0 );
		#else
			gl_FragColor.rgb = wkAir( gl_FragColor.rgb, wkRay(), 1.0 / gl_FragCoord.w, 0.0 );
		#endif
		gl_FragColor.rgb = clamp( wkDithered( gl_FragColor.rgb ), 0.0, 64.0 ); // also stops one bad pixel from blooming across the frame
	}
#endif
`+I.tonemapping_fragment,B(`lights_fragment_begin`,`getSunLightInfo( sunLight, directLight );`,`getSunLightInfo( sunLight, directLight );
		#ifdef WALK_AIR
			directLight.color *= mix( vec3( 1.0 ), wkSunDeep, wkDeep( wkPos().y ) );
		#endif`),B(`lights_fragment_begin`,`getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX )`,`getSunShadow( sunLightShadow )`),I.lights_fragment_maps+=`
#if defined( WALK_AIR ) && defined( RE_IndirectDiffuse )
	{
		vec3 wkP = wkPos(); float wkD = wkDeep( wkP.y );
		vec3 wkN = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		// pale gravel in the sun lights up whatever stands on it from below, far more than the grass around it does
		vec2 wkE2 = smoothstep( vec2( -3.0 ), vec2( 3.0 ), vec2( min( wkP.x - wkPad.x, wkPad.y - wkP.x ), min( wkP.z - wkPad.z, wkPad.w - wkP.z ) ) );
		vec3 wkB = wkBounce * ( wkE2.x * wkE2.y * smoothstep( -0.6, 0.0, wkP.y ) / ( 1.0 + wkP.y * wkP.y * 0.004 ) );
		#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM ) && ( defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG ) )
			iblIrradiance += wkB * ( 0.5 - 0.5 * wkN.y );
		#else
			irradiance += wkB * ( 0.5 - 0.5 * wkN.y );
		#endif
		#if defined( RE_IndirectSpecular )
			radiance += wkB * RECIPROCAL_PI * smoothstep( 0.3, -0.3, reflect( normalize( wkRay() ), wkN ).y );
		#endif
		if ( wkD > 0.0 ) {
			// a big soft source in front of the face and a little above; wraps, so relief stays readable
			float wkWrap = 0.55 + 0.45 * dot( wkN, vec3( 0.848, 0.424, -0.318 ) );
			vec3 wkTo = wkPool.xyz + vec3( wkPool.w * 0.45, wkPool.w * 0.12, 0.0 ) - wkP; float wkR2 = dot( wkTo, wkTo ) / ( wkPool.w * wkPool.w );
			float wkSpot = exp( - 1.35 * wkR2 ) * ( 0.45 + 0.55 * max( dot( wkN, normalize( wkTo ) ), 0.0 ) );
			vec3 wkE = wkFill * wkWrap + wkPoolColor * wkSpot;
			#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM ) && ( defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG ) )
				iblIrradiance = mix( iblIrradiance, wkE, wkD );
			#else
				irradiance = mix( irradiance, wkE, wkD );
			#endif
			#if defined( RE_IndirectSpecular )
				radiance = mix( radiance, wkE * 0.22, wkD );
				clearcoatRadiance = mix( clearcoatRadiance, wkE * 0.30, wkD );
			#endif
		}
	}
#endif
`,L.depth.fragmentShader=L.depth.fragmentShader.replace(`varying vec2 vHighPrecisionZW;`,`varying vec2 vHighPrecisionZW;
varying vec3 vWkDepthPos;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
	if ( wkRemoved( vWkDepthPos ) ) discard;`),L.depth.vertexShader=L.depth.vertexShader.replace(`varying vec2 vHighPrecisionZW;`,`varying vec2 vHighPrecisionZW;
varying vec3 vWkDepthPos;`).replace(/vHighPrecisionZW = gl_Position\.zw;/,()=>`vHighPrecisionZW = gl_Position.zw;
	vec4 wkW = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		wkW = batchingMatrix * wkW;
	#endif
	#ifdef USE_INSTANCING
		wkW = instanceMatrix * wkW;
	#endif
	vWkDepthPos = ( modelMatrix * wkW ).xyz;`),!L.depth.fragmentShader.includes(`wkRemoved(`)||!L.depth.vertexShader.includes(`vWkDepthPos =`))throw Error(`three.js changed: cannot patch depth`);return B(`shadowmap_pars_fragment`,`#define SUN_LIGHT_CASCADES 2`,`#define SUN_LIGHT_CASCADES ${a}
		uniform sampler2DArrayShadow uSunMaps;${r?`
		uniform sampler2D uSunBlock;`:``}`),ue(`shadowmap_pars_fragment`,`float getSunShadow(`,`#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )`,`
		// cascade = ( texel size in scene units, edge margin in uv, depth range in scene units, 1 when in use )
		float wkTile( int i, vec3 q, vec4 k, vec2 texel, float phi ) {
			float r = 1.15;
			${r?`if ( i == 0 ) { // the sun is half a degree wide: shadows of tall things soften with the height that cast them
				const float o = 0.011; float b = max(
					max( texture( uSunBlock, q.xy ).r, texture( uSunBlock, q.xy + vec2( o, 0.0 ) ).r ),
					max( max( texture( uSunBlock, q.xy - vec2( o, 0.0 ) ).r, texture( uSunBlock, q.xy + vec2( 0.0, o ) ).r ), texture( uSunBlock, q.xy - vec2( 0.0, o ) ).r ) );
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float z = q.z;
				#else
					float z = 1.0 - q.z;
				#endif
				r = clamp( max( b - z, 0.0 ) * k.z * 0.0052 / k.x, 1.0, 14.0 );
			}`:``}
			float s = 0.0;
			// the outer samples first: when they agree on a tight disc the rest would say the same, which is true almost everywhere
			for ( int j = ${t-1}; j >= ${i}; j -- ) s += texture( uSunMaps, vec4( q.xy + vogelDiskSample( j, ${t}, phi ) * r * texel, float( i ), q.z ) );
			if ( r < 2.2 && ( s < 0.001 || s > ${(t-i-.001).toFixed(3)} ) ) return s * ${o(1/(t-i))};
			for ( int j = ${i-1}; j >= 0; j -- ) s += texture( uSunMaps, vec4( q.xy + vogelDiskSample( j, ${t}, phi ) * r * texel, float( i ), q.z ) );
			return s * ${o(1/t)};
		}
		float getSunShadow( SunLightShadow sun ) {
			vec3 P = vSunShadowWorldPosition.xyz, N = vSunShadowWorldNormal / max( length( vSunShadowWorldNormal ), 1e-4 );
			float facing = clamp( dot( N, wkSun ), 0.0, 1.0 ), lift = mix( 2.6, 0.9, facing );
			float lit = 1.0, left = 1.0, phi = ( interleavedGradientNoise( gl_FragCoord.xy ) + wkNoise ) * PI2;
			
			for ( int i = 0; i < SUN_LIGHT_CASCADES; i ++ ) {
				vec4 k = sunShadowCascade[ i ];
				if ( k.w < 0.5 ) continue;
				vec3 q = ( sunShadowMatrix[ i ] * vec4( P + N * ( k.x * lift ), 1.0 ) ).xyz;
				float m = max( abs( q.x - 0.5 ), abs( q.y - 0.5 ) ) + k.y;
				if ( m >= 0.5 || q.z <= 0.0 || q.z >= 1.0 ) continue;
				float w = left * ( i == SUN_LIGHT_CASCADES - 1 ? 1.0 : 1.0 - smoothstep( 0.45, 0.5, m ) );
				// things on the pad must not print their shadows through the ground onto the rock below
				if ( i == 0 ) w *= 1.0 - wkCut * smoothstep( 0.4, 3.0, - P.y );
				if ( w > 0.002 ) { lit -= w * ( 1.0 - wkTile( i, q, k, 1.0 / sun.shadowMapSize, phi ) ); left -= w; }
				if ( left < 0.01 ) break;
			}
			return mix( 1.0, lit, sun.shadowIntensity );
		}

	`),s}var H=6360,U=6460,W=Math.PI,G={aod:.058,angstrom:1.3,albedo:.94,g:.68,dust:1.5,thin:8},K=11,de=[1.11776,1.14259,1.01249,1.14716,1.72765,1.73054,1.6887,1.61253,1.91198,2.03474,2.02042,2.02212,1.93377,1.95809,1.91686,1.8298,1.8685,1.8931,1.85149,1.8504,1.8341,1.8345,1.8147,1.78158,1.7533,1.6965,1.68194,1.64654,1.6048,1.52143,1.55622,1.5113,1.474,1.4482,1.41018,1.36775],q=[.0118,.00218,.00282,.00664,.01527,.02763,.0552,.08451,.1582,.2316,.3669,.4924,.7752,.9016,1.48,1.602,2.139,2.755,3.091,3.5,4.266,4.672,4.398,4.701,5.019,4.305,3.74,3.215,2.662,2.238,1.852,1.473,1.209,.9423,.7455,.6566],J=(e,t,n,r)=>Math.exp(-.5*((e-t)/(e<t?n:r))**2),Y=[],X=[],Z=[],et=[],Q=[];{let e=0;for(let t=0;t<K;t++){let n=400+t*30,r=n/1e3,i=de[(n-360)/10],a=t===0||t===10?.5:1;Y[t]=.00124062*r**-4,Z[t]=G.aod/G.dust*(r/.55)**-G.angstrom,X[t]=Z[t]*G.albedo,et[t]=q[(n-360)/10]*5374e-7;let o=1.056*J(n,599.8,37.9,31)+.362*J(n,442,16,26.7)-.065*J(n,501.1,20.4,26.2),s=.821*J(n,568.8,46.9,40.5)+.286*J(n,530.9,16.3,31.1),c=1.217*J(n,437,11.8,36)+.681*J(n,459,26,13.8);e+=s*i*a,Q[t]=[3.2406*o-1.5372*s-.4986*c,-.9689*o+1.8758*s+.0415*c,.0557*o-.204*s+1.057*c].map(e=>e*i*a)}for(let t of Q)for(let n=0;n<3;n++)t[n]/=e}var tt=e=>{let t=[0,0,0];for(let n=0;n<K;n++)for(let r=0;r<3;r++)t[r]+=e[n]*Q[n][r];return t},nt=e=>Math.exp(-e/G.thin),rt=e=>Math.exp(-e/G.dust),it=e=>Math.max(0,1-Math.abs(e-25)/15),at=(e,t)=>{let n=e*t;return-n+Math.sqrt(Math.max(0,n*n-e*e+U*U))},$=(e,t)=>{let n=e*t,r=n*n-e*e+H*H;return t<0&&r>=0?-n-Math.sqrt(r):-1};function ot(e,t){if($(e,t)>0)return null;let n=at(e,t),r=[0,0,0],i=0;for(let a=0;a<40;a++){let o=n*((a+1)/40)**2,s=(i+o)/2,c=o-i,l=Math.sqrt(e*e+s*s+2*e*s*t)-H;i=o,r[0]+=nt(l)*c,r[1]+=rt(l)*c,r[2]+=it(l)*c}return r}var st=(e,t)=>{for(let n=0;n<K;n++)t[n]=e?Math.exp(-(e[0]*Y[n]+e[1]*Z[n]+e[2]*et[n])):0;return t},ct=(e,t)=>3/(8*W)*(1-e*e)*(1+t*t)/((2+e*e)*(1+e*e-2*e*t)**1.5);function lt(e,t=48,n=80){let r=new Float64Array(K).map((e,t)=>.07+.16*t/10),i=6360.55,a=st(ot(i,e),new Float64Array(K)),o=Math.sqrt(1-e*e),s=new Float64Array(2200),c=new Float64Array(K),l=e=>Math.sqrt(Math.max(0,(e-H)/100))*199;for(let t=0;t<200;t++){let n=6360.001+99.998*(t/199)**2;s.set(st(ot(n,e),c),t*K)}let u=(e,t,n,r)=>{let i=Math.min(t-2,n|0),a=Math.min(1,n-i);return e[i*K+r]*(1-a)+e[i*K+K+r]*a},d=new Float64Array(176);for(let t=0;t<16;t++){let n=6360.001+99.998*(t/15)**2,i=new Float64Array(K),a=new Float64Array(K);for(let t=0;t<8;t++){let o=1-2*(t+.5)/8,c=$(n,o),d=c>0?c:at(n,o),f=new Float64Array(K).fill(1),p=0;for(let e=0;e<24;e++){let t=d*((e+1)/24)**2,r=(p+t)/2,c=t-p,m=Math.sqrt(n*n+r*r+2*n*r*o),h=m-H,g=nt(h),_=rt(h),v=it(h),y=l(m);p=t;for(let e=0;e<K;e++){let t=g*Y[e]+_*Z[e]+v*et[e],n=Math.exp(-t*c),r=(1-n)/Math.max(t,1e-12)*f[e]*(g*Y[e]+_*X[e]);i[e]+=r*u(s,200,y,e)/(4*W),a[e]+=r,f[e]*=n}}if(c>0)for(let t=0;t<K;t++)i[t]+=f[t]*s[t]*r[t]/W*Math.max(0,e)}for(let e=0;e<K;e++)d[t*K+e]=i[e]/8/(1-a[e]/8)}let f=new Float32Array(t*n*4),p=new Float64Array(K),m=new Float64Array(K),h=G.g;for(let r=0;r<n;r++){let a=(r/(n-1))**2*W/2,c=Math.sin(a),g=Math.cos(a),_=at(i,c),v=new Float64Array(K),y=new Float64Array(K),b=new Float64Array(K);m.fill(1);let x=0;for(let e=0;e<36;e++){let t=_*((e+1)/36)**2,n=(x+t)/2,r=t-x,a=Math.sqrt(i*i+n*n+2*i*n*c),o=a-H,f=nt(o),p=rt(o),h=it(o),g=l(a),S=g/199*15;x=t;for(let e=0;e<K;e++){let t=f*Y[e]+p*Z[e]+h*et[e],n=Math.exp(-t*r),i=(1-n)/Math.max(t,1e-12)*m[e],a=u(s,200,g,e),o=f*Y[e],c=p*X[e];v[e]+=i*a*o,y[e]+=i*a*c,b[e]+=i*(o+c)*u(d,16,S,e),m[e]*=n}}for(let n=0;n<t;n++){let i=g*Math.cos(W*n/(t-1))*o+c*e,a=3/(16*W)*(1+i*i),s=.92*ct(h,i)+.08*ct(-.35,i);for(let e=0;e<K;e++)p[e]=v[e]*a+y[e]*s+b[e];let l=tt(p);for(let e=0;e<3;e++)f[(r*t+n)*4+e]=Math.max(0,l[e]);f[(r*t+n)*4+3]=1}}let g=[0,0,0,0,0],_=[[0,0,0],[0,0,0],[0,0,0]],v=Math.ceil(Math.sqrt(1.5/90)*(n-1));for(let e=0;e<=v;e++)for(let n=0;n<t;n++){let r=Math.cos(W*n/(t-1)),i=1;for(let a=0;a<5;a++){if(g[a]+=i,a<3)for(let r=0;r<3;r++)_[a][r]+=i*f[(e*t+n)*4+r];i*=r}}let[y,b,x,S,C]=g,ee=y*(x*C-S*S)-b*(b*C-x*S)+x*(b*S-x*x),te=[[x*C-S*S,x*S-b*C,b*S-x*x],[x*S-b*C,y*C-x*x,b*x-y*S],[b*S-x*x,b*x-y*S,y*x-b*b]].map(e=>[0,1,2].map(t=>(e[0]*_[0][t]+e[1]*_[1][t]+e[2]*_[2][t])/ee)),w=[0,0,0];for(let e=1;e<n;e++){let r=((e-1)/(n-1))**2*W/2,i=(e/(n-1))**2*W/2,a=(r+i)/2,o=Math.sin(a)*Math.cos(a)*(i-r)*2*W/t;for(let n=0;n<t;n++)for(let r=0;r<3;r++)w[r]+=(f[(e*t+n)*4+r]+f[((e-1)*t+n)*4+r])/2*o}let T=tt(a),E=T.map((t,n)=>t*e+w[n]),D=E.map((e,t)=>E[1]/e*[1.02,1,.965][t]);for(let e=0;e<f.length;e++)e%4<3&&(f[e]*=D[e%4]);let ne=e=>e.map((e,t)=>e*D[t]);return{W:t,H:n,data:f,sun:ne(T),fit:te.map(ne),dome:ne(w),gain:D,air:{rayleigh:[.00896,.01356,.0265],dust:G.aod/G.dust}}}var ut=`
precision highp float; uniform float size; out vec4 o;
vec2 h2( vec2 p ) { uvec2 q = uvec2( ivec2( p ) ) * uvec2( 1597334673u, 3812015801u ); uint n = ( q.x ^ q.y ) * 1597334673u; uint m = n ^ ( n >> 15 ); m *= 2246822519u; m ^= m >> 13; n = m * 3266489917u; return vec2( float( m & 0xffffu ), float( n >> 16 ) ) / 32767.5 - 1.0; }
// gradient noise that repeats every "per" cells
float gn( vec2 p, vec2 per ) {
	vec2 i = floor( p ), f = p - i, u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
	#define G( a ) dot( h2( mod( i + a, per ) + 7.0 ), f - a )
	return mix( mix( G( vec2( 0, 0 ) ), G( vec2( 1, 0 ) ), u.x ), mix( G( vec2( 0, 1 ) ), G( vec2( 1, 1 ) ), u.x ), u.y );
}
float fbm( vec2 p, vec2 per, int n, float gain ) { float a = 1.0, s = 0.0, w = 0.0; for ( int i = 0; i < n; i ++ ) { s += a * gn( p * per + float( i ) * 0.37, per ); w += a; per *= 2.0; a *= gain; } return s / w; }
void main() {
	vec2 p = gl_FragCoord.xy / size;
	vec2 bend = vec2( fbm( p, vec2( 2.0, 3.0 ), 4, 0.5 ), fbm( p + 0.31, vec2( 3.0, 2.0 ), 4, 0.5 ) );
	// ice falling out of the cloud is drawn into long hooked fibres by the wind
	vec2 q = p + vec2( 0.16, 0.10 ) * bend;
	float fibre = fbm( q + vec2( 0.0, 0.035 ) * fbm( p, vec2( 7.0, 4.0 ), 3, 0.55 ), vec2( 3.0, 22.0 ), 6, 0.62 );
	float veil = fbm( q, vec2( 3.0, 7.0 ), 6, 0.55 );
	float patches = fbm( p + 0.08 * bend, vec2( 2.0, 3.0 ), 4, 0.48 );
	float mottle = fbm( q * 1.0 + 0.5, vec2( 26.0, 34.0 ), 4, 0.55 );
	o = vec4( clamp( fibre * 1.25 + 0.5, 0.0, 1.0 ), clamp( veil * 1.35 + 0.5, 0.0, 1.0 ), clamp( patches * 1.6 + 0.5, 0.0, 1.0 ), clamp( mottle * 1.2 + 0.5, 0.0, 1.0 ) );
}`;function dt(e,n){let i=new g(n,n,{depthBuffer:!1,generateMipmaps:!0,minFilter:s,magFilter:u,wrapS:f,wrapT:f,anisotropy:8}),c=new h(new S().setAttribute(`position`,new t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new a({glslVersion:o,uniforms:{size:{value:n}},depthTest:!1,depthWrite:!1,vertexShader:`in vec3 position; void main() { gl_Position = vec4( position.xy, 0.5, 1.0 ); }`,fragmentShader:ut}));c.frustumCulled=!1;let l=e.getRenderTarget();return e.setRenderTarget(i),e.render(c,new r(-1,1,1,-1,0,1)),e.setRenderTarget(l),c.geometry.dispose(),c.material.dispose(),i.texture}var en=(e,t)=>`
uniform sampler2D uSky, uCloud; uniform float uTime; uniform vec3 uSunColor, uGround;
vec3 skyGradient( vec3 d ) {
	float el = asin( clamp( d.y, 0.0, 1.0 ) ), m = dot( d.xz, wkSunAz ) / max( length( d.xz ), 1e-5 );
	vec2 uv = vec2( acos( clamp( m, -1.0, 1.0 ) ) / PI, sqrt( el / ( 0.5 * PI ) ) );
	vec3 c = texture2D( uSky, ( uv * vec2( ${e-1}.0, ${t-1}.0 ) + 0.5 ) / vec2( ${e}.0, ${t}.0 ) ).rgb;
	// join the fitted horizon that the haze on the land uses
	return mix( wkHorizon( d ), c, smoothstep( 0.0, 0.035, d.y ) );
}
vec3 skyClouds( vec3 c, vec3 d, vec3 eye ) {
	if ( d.y < 0.015 ) return c;
	vec2 p = ( eye.xz + d.xz * ( 3000.0 - eye.y ) / d.y );
	vec2 wind = vec2( 0.94, 0.34 ); p = vec2( dot( p, wind ), dot( p, vec2( - wind.y, wind.x ) ) );
	vec4 a = texture2D( uCloud, p / 34000.0 + vec2( 0.13 - uTime * 0.00034, 0.42 ) ), b = texture2D( uCloud, p / 15500.0 + vec2( 0.61 - uTime * 0.00052, 0.17 ) );
	float where = smoothstep( 0.50, 0.80, a.b + 0.16 * ( b.g - 0.5 ) );
	float ice = where * ( 0.30 * smoothstep( 0.36, 0.86, a.g ) + 0.85 * pow( smoothstep( 0.40, 0.92, b.r * 0.6 + a.r * 0.5 ), 1.4 ) ) * ( 0.72 + 0.5 * b.a );
	ice += 0.10 * smoothstep( 0.5, 0.9, b.b ) * smoothstep( 0.45, 0.85, b.g );
	// seen edge on, thin cloud gathers; far enough away the air swallows it
	float tau = ice * min( 1.0 / max( d.y, 0.16 ), 3.4 ) * 0.31, alpha = 1.0 - exp( - tau );
	float mu = dot( d, wkSun ), g = 0.72, hg = ( 1.0 - g * g ) / pow( 1.0 + g * g - 2.0 * g * mu, 1.5 );
	vec3 lit = uSunColor * ( 0.150 + 0.030 * hg ) + c * 0.55;
	float air = smoothstep( 0.015, 0.16, d.y );
	return mix( c, mix( wkHorizon( d ), lit, 0.35 + 0.65 * air ), alpha * air );
}
`;function tn(e,t,n,r,i){let a={uWalk:{value:P},uSky:{value:t},uCloud:{value:null},uTime:{value:0},uSunColor:{value:r},uGround:{value:i}};a.uCloud.value=n;let o=en(e.W,e.H);return{view:new D({name:`sky`,uniforms:a,depthWrite:!1,depthTest:!0,defines:{WALK_NO_AIR:``},vertexShader:`void main() {
      #ifdef USE_REVERSED_DEPTH_BUFFER
        gl_Position = vec4( position.xy, 0.0, 1.0 );
      #else
        gl_Position = vec4( position.xy, 1.0, 1.0 );
      #endif
    }`,fragmentShader:`
      #include <common>
      #include <wk_air>
      ${o}
      void main() {
        vec3 d = normalize( wkRay() ), c;
        float dark = wkCut > 0.0 ? wkVoidness( d ) : 0.0;
        if ( dark < 1.0 ) {
          c = d.y > 0.0 ? skyClouds( skyGradient( d ), d, wkCam ) : wkHorizon( d );
          float mu = dot( d, wkSun );
          c += uSunColor * ( 60.0 * smoothstep( 0.999955, 0.99998, mu ) + 0.35 * pow( max( mu, 0.0 ), 1800.0 ) );
        } else c = vec3( 0.0 );
        if ( dark > 0.0 ) c = mix( c, wkVoidColor( d ), dark );
        gl_FragColor = vec4( wkDithered( c ), 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),env:new D({name:`sky light`,uniforms:a,side:1,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`
      #include <common>
      #include <wk_air>
      ${o}
      varying vec3 vDir;
      void main() {
        vec3 d = normalize( vDir ), up = vec3( d.x, abs( d.y ), d.z );
        vec3 c = d.y > 0.0 ? skyClouds( skyGradient( d ), d, vec3( 0.0 ) ) : mix( wkHorizon( d ) * 0.8, uGround, smoothstep( 0.0, 0.12, - d.y ) );
        gl_FragColor = vec4( c, 1.0 );
      }`}),uniforms:a}}var nn=e=>P[j.void+3]+P[j.misc+2]*Math.max(0,Math.min(1,(P[j.misc+3]-Math.abs(e))/Math.max(P[j.sun+3],.001))),rn=[512,384],an=class extends n{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.castShadow=!0,this.shadow=null}},on=class{constructor(e){this.tile=e,this.sphere=new v,this.p=new E}intersectsObject(e){let t=e.geometry,n=this.sphere,r=this.tile;e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),n.copy(t.boundingSphere)):(e.boundingSphere===null&&e.computeBoundingSphere(),n.copy(e.boundingSphere)),n.applyMatrix4(e.matrixWorld);let i=n.center,a=n.radius;if(a<r.texel*1.2)return!1;let o=P[j.pad],s=P[j.pad+1],c=P[j.pad+2],l=P[j.pad+3],u=i.x+a>o&&i.x-a<s&&i.z+a>c&&i.z-a<l;if(i.x-a>P[j.void+3]&&i.x+a<nn(Math.abs(i.z)+a)&&!u)return!1;let d=this.p.copy(i).sub(r.center);return Math.abs(d.dot(r.R))<r.hw+a&&Math.abs(d.dot(r.U))<r.hh+a&&d.dot(r.L)>-r.back-a&&d.dot(r.L)<r.front+a}};function sn(e,{base:n,blocker:s}){let{renderer:d,scene:f,camera:p,well:_,sunDirection:y}=e,C=d.capabilities.reversedDepthBuffer,w=y.clone().normalize(),T=new E(0,1,0).cross(w).normalize(),D=w.clone().cross(T).normalize(),O=n*1.5,ie=n*1.125,k=d.getContext(),A=new l(null);A.clone=()=>A;let ae=Array.from({length:5},()=>new g(O,ie));function oe(){let e=k.TEXTURE_2D_ARRAY,t=A.sourceTexture=k.createTexture();d.state.activeTexture(k.TEXTURE0),d.state.bindTexture(e,t),k.texStorage3D(e,1,k.DEPTH_COMPONENT16,O,ie,5);for(let[t,n]of[[k.TEXTURE_MIN_FILTER,k.LINEAR],[k.TEXTURE_MAG_FILTER,k.LINEAR],[k.TEXTURE_WRAP_S,k.CLAMP_TO_EDGE],[k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE],[k.TEXTURE_COMPARE_MODE,k.COMPARE_REF_TO_TEXTURE],[k.TEXTURE_COMPARE_FUNC,C?k.GEQUAL:k.LEQUAL]])k.texParameteri(e,t,n);ae.forEach((e,n)=>{let r=k.createFramebuffer();d.state.bindFramebuffer(k.FRAMEBUFFER,r),k.framebufferTextureLayer(k.FRAMEBUFFER,k.DEPTH_ATTACHMENT,t,0,n),k.drawBuffers([k.NONE]),k.readBuffer(k.NONE),d.setRenderTargetFramebuffer(e,r)}),d.state.unbindTexture(),d.setRenderTarget(null)}oe(),d.domElement.addEventListener(`webglcontextrestored`,()=>{oe();for(let e of F)e.dirty=!0});let N=s?new g(...rn,{format:re,type:m,depthBuffer:!1,minFilter:u,magFilter:u}):null,ce=new x().makeBasis(T,D,w),F=ae.map((e,t)=>{let n=new r(-1,1,1,-1,0,1);n.matrixAutoUpdate=!1,n._reversedDepth=C;let i=e.width,a=e.height,o={index:t,R:T,U:D,L:w,px:i,py:a,cam:n,center:new E,hw:1,hh:1,back:1,front:1,texel:1,key:``,used:!1,dirty:!0,matrix:new x,data:new b},s=new on(o);return o.proxy={isPointLight:!1,name:`sun${t}`,shadow:{autoUpdate:!0,needsUpdate:!0,map:e,camera:n,mapSize:new ee(i,a),radius:1,blurSamples:1,getFrameExtents:()=>cn,getViewportCount:()=>1,updateMatrices(){},getCamera:()=>n,getViewport:()=>ln,getFrustum:()=>s}},o}),le=new an(0xffffff,1);le.position.copy(w).multiplyScalar(1e3),le.shadow={intensity:1,bias:0,normalBias:0,radius:1,map:{texture:{},depthTexture:null},mapSize:new ee(O,ie),autoUpdate:!0,needsUpdate:!1,camera:F[0].cam,getFrameExtents:()=>cn,getViewportCount:()=>F.length,getMatrix:e=>F[e].matrix,_cascadeData:F.map(e=>e.data),dispose(){k.deleteTexture(A.sourceTexture),N?.dispose()}};let I=(e,t,n,r,i,a,o,s)=>{let c=2*i/e.px,l=2*a/e.py;t=Math.round(t/c)*c,n=Math.round(n/l)*l;let u=`${t.toFixed(4)},${n.toFixed(4)},${r.toFixed(1)},${i.toFixed(4)},${a.toFixed(4)},${o.toFixed(1)},${s.toFixed(1)}`;if(u===e.key)return;e.key=u,e.dirty=!0,e.hw=i,e.hh=a,e.back=o,e.front=s,e.texel=Math.max(c,l),e.center.set(0,0,0).addScaledVector(T,t).addScaledVector(D,n).addScaledVector(w,r);let d=e.cam;d.left=-i,d.right=i,d.top=a,d.bottom=-a,d.near=0,d.far=o+s,d._reversedDepth=C,d.matrix.copy(ce).setPosition(e.center.clone().addScaledVector(w,s)),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.copy(d.matrix).invert(),d.matrixWorldAutoUpdate=!1,d.updateProjectionMatrix(),e.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,C?1:.5,C?0:.5,0,0,0,1).multiply(d.projectionMatrix).multiply(d.matrixWorldInverse),e.data.set(e.texel,2.5/Math.min(e.px,e.py),o+s,1)},L=_.data.pad,R={x0:(L.east-L.widthEW/2)*se-9,x1:(L.east+L.widthEW/2)*se+9,z0:(-L.north-L.lengthNS/2)*se-9,z1:(-L.north+L.lengthNS/2)*se+9,y0:-4,y1:18.5};{let e=1e9,t=-1e9,n=1e9,r=-1e9,i=1e9,a=-1e9,o=new E;for(let s of[R.x0,R.x1])for(let c of[R.y0,R.y1])for(let l of[R.z0,R.z1]){o.set(s,c,l);let u=o.dot(T),d=o.dot(D),f=o.dot(w);e=Math.min(e,u),t=Math.max(t,u),n=Math.min(n,d),r=Math.max(r,d),i=Math.min(i,f),a=Math.max(a,f)}let s=(t-e)/2,c=(r-n)/2,l=F[0].px/F[0].py;s/c>l?c=s/l:s=c*l,I(F[0],(e+t)/2,(n+r)/2,(i+a)/2,s,c,(a-i)/2+4,(a-i)/2+12)}let z=Array.from({length:63},()=>({d:new E,t:0})),B=new E,ue=new E,V=new E,H=new x,U=5200,W=e=>(ue.copy(e).sub(F[0].center),Math.abs(ue.dot(T))<F[0].hw*.92&&Math.abs(ue.dot(D))<F[0].hh*.92),G=e=>2**(Math.ceil(Math.log2(e)*3)/3);function K(){p.updateMatrixWorld(),H.copy(p.projectionMatrixInverse).premultiply(p.matrixWorld),V.setFromMatrixPosition(p.matrixWorld);let t=P[j.void+3],n=P[j.hz2+3]>0,r=Math.min(0,e.heightAt(V.x,V.z)||0),i=p.matrixWorld.elements,a=U;for(let e=0;e<z.length;e++){let i=z[e],o=e%9/8*2-1,s=Math.floor(e/9)/6*2-1;i.d.set(o,s,.5).applyMatrix4(H).sub(V).normalize();let c=U;if(i.d.y<0&&V.y>r){let e=(r-V.y)/i.d.y,a=V.x+i.d.x*e,o=V.z+i.d.z*e;(!n||a<t||a>nn(o)||a<R.x1&&o>R.z0&&o<R.z1)&&(c=Math.min(c,e))}if(n&&V.x>t&&i.d.x<0){let e=(t-V.x)/i.d.x;V.y+i.d.y*e<r+2&&nn(V.z+i.d.z*e)>t&&(c=Math.min(c,e))}i.t=c,c<a&&!W(B.copy(V).addScaledVector(i.d,c))&&(a=c)}a=Math.max(1.5,a*.85);let o=a,s=0;for(let e=1;e<=3;e++){let t=F[e],n=o*(e===1?2.6:3.4),r=1e9,a=-1e9,c=1e9,l=-1e9,u=!1;for(let t of z)if(!(t.t<o&&e>1&&t.t<o*.999)){t.t>=o*.85&&t.t<U&&(u=!0);for(let e of[Math.min(o,t.t),Math.min(n,t.t)]){B.copy(V).addScaledVector(t.d,e);let n=B.dot(T),i=B.dot(D);r=Math.min(r,n),a=Math.max(a,n),c=Math.min(c,i),l=Math.max(l,i)}}let d=u?G(Math.max(a-r,(l-c)*4/3)/2*1.06):0;if(!u||d<=s*1.1||d>2600){t.used=!1,t.data.w=0,t.key=``,o=n;continue}s=d,t.used=!0;let f=d/8,p=Math.round((r+a)/2/f)*f,m=Math.round((c+l)/2/f/.75)*f*.75,h=d*1.07;B.copy(V).addScaledVector(ue.set(-i[8],-i[9],-i[10]),Math.min(n,U)*.6);let g=Math.round(B.dot(w)/200)*200;I(t,p,m,g,h,h*.75,350+d*1.6,350+d*1.6),t.data.w=1,o=n}}let de=()=>Math.max(P[j.ends+3],500),q=null;if(N){let e=new a({glslVersion:o,depthTest:!1,depthWrite:!1,blending:0,uniforms:{map:{value:A}},vertexShader:`in vec3 position; void main() { gl_Position = vec4( position.xy, 0.5, 1.0 ); }`,fragmentShader:`precision highp float; uniform highp sampler2DArray map; out vec4 o;
        void main() { ivec2 c = ivec2( gl_FragCoord.xy ), a = c * ${O/rn[0]}; float b = 0.0;
          for ( int y = 0; y < ${ie/rn[1]}; y += 2 ) for ( int x = 0; x < ${O/rn[0]}; x += 2 ) { float z = texelFetch( map, ivec3( a + ivec2( x + ( ( y >> 1 ) & 1 ), y ), 0 ), 0 ).r; b = max( b, ${C?`z`:`1.0 - z`} ); }
          o = vec4( b ); }`}),n=new S().setAttribute(`position`,new t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i=new h(n,e);i.frustumCulled=!1,q={mesh:i,material:e,geometry:n,cam:new r(-1,1,1,-1,0,1),ready:!1}}function J(){let e=A.sourceTexture,t=k.TEXTURE_2D_ARRAY,n=(n,r)=>{d.state.activeTexture(k.TEXTURE0),d.state.bindTexture(t,e),k.texParameteri(t,k.TEXTURE_COMPARE_MODE,n),k.texParameteri(t,k.TEXTURE_MIN_FILTER,r),k.texParameteri(t,k.TEXTURE_MAG_FILTER,r)};n(k.NONE,k.NEAREST),d.setRenderTarget(N),d.renderBufferDirect(q.cam,null,q.geometry,q.material,q.mesh,null),n(k.COMPARE_REF_TO_TEXTURE,k.LINEAR)}let Y=[],X=new i,Z=0;function et(){Y.length=0,f.traverse(e=>{if(!e.isMesh||!e.castShadow||e.geometry.isInstancedBufferGeometry)return;let t=e.boundingBox===void 0?e.geometry:e;t.boundingBox||t.computeBoundingBox(),t.boundingBox.isEmpty()||(X.copy(t.boundingBox).applyMatrix4(e.matrixWorld),X.min.x>R.x0&&X.max.x<R.x1&&X.min.z>R.z0&&X.max.z<R.z1&&X.max.y<R.y1+1&&Y.push(e))})}let Q=d.shadowMap,tt=Q.render.bind(Q),nt=-1,rt=NaN,it=NaN,at=NaN,$=0,ot=0;Q.render=(t,n,r)=>{let i=t.filter(e=>e!==le);if(i.length&&tt(i,n,r),n!==f||!t.includes(le)||ut.keep)return;let a=e.shared.uTime.value,o=P[j.void+3],s=a!==nt;$=s?0:$+1;let c=P[j.misc+2],l=P[j.misc+3];if((o!==rt||c!==it||l!==at||ot!==de())&&(F[4].dirty=!0,rt=o,it=c,at=l,ot=de()),(s||$<20||$%12==0||e.capture)&&(F[0].dirty=!0),s||$<2)for(let e=1;e<4;e++)F[e].dirty=!0;nt=a;let u=d.getRenderTarget();Z++%60==0&&et();let p=!1;for(let e of F){if(!e.dirty||e.index>0&&!e.used||e.index===0&&!ut.padVisible())continue;let[t,i,a,o]=P.subarray(j.pad,j.pad+4);if(e.index>0&&M(j.pad,1,-1,1,-1),e.index>0)for(let e of Y)e.castShadow=!1;if(tt([e.proxy],n,r),M(j.pad,t,i,a,o),e.index>0)for(let e of Y)e.castShadow=!0;e.dirty=!1,p||=e.index===0}q&&p&&q.ready&&J(),d.setRenderTarget(u)};let st=new v(new E((R.x0+R.x1)/2,8,(R.z0+R.z1)/2),52),ct=new c,lt=new x,ut={keep:!1,light:le,block:N,maps:A,tiles:F,box:R,L:w,R:T,U:D,passes:q?[q.material]:[],update(){if(K(),function(){let e=de()*1.36;I(F[4],0,0,0,e,e*.75,e*1.4,e*1.4),F[4].used=!0,F[4].data.w=1}(),q&&!q.ready){let e=d.getRenderTarget(),t=new g(1,1),n=q.mesh.material;q.mesh.material=new te,d.setRenderTarget(t),d.render(q.mesh,q.cam),d.setRenderTarget(e),t.dispose(),q.mesh.material.dispose(),q.mesh.material=n,q.ready=!0,F[0].dirty=!0}},padVisible(){return ct.setFromProjectionMatrix(lt.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),ne,p.reversedDepth),ct.intersectsSphere(st)}};return ut}var cn=new ee(1,1),ln=new b(0,0,1,1),un=5;async function dn(n){let{renderer:r,scene:i,camera:a,tier:o,well:s,sunDirection:c}=n,l=o.name===`high`;r.capabilities.reversedDepthBuffer&&(a._reversedDepth=!0,a.updateProjectionMatrix());let f=sn(n,{base:o.shadow/2,blocker:l});V({count:5,maps:f.maps,taps:l?9:o.name===`medium`?5:3,blocker:f.block?.texture||null});let g=c.clone().normalize(),v=lt(g.y),b=new ee(g.x,g.z).normalize(),x=(e,t=1)=>new d().setRGB(e[0]*t,e[1]*t,e[2]*t,p),te=x(v.sun,un),D=[.17,.135,.085],ne=x([0,1,2].map(e=>D[e]*(v.sun[e]*g.y+v.dome[e])*un/Math.PI));M(j.bounce,...[0,1,2].map(e=>([.44,.4,.34][e]-D[e])*.66*(v.sun[e]*g.y+v.dome[e])*un),0);let re=new Uint16Array(v.W*v.H*4);for(let e=0;e<re.length;e++)re[e]=C.toHalfFloat(e%4==3?1:v.data[e]*un);let O=new y(re,v.W,v.H,e,m);O.minFilter=O.magFilter=u,O.needsUpdate=!0,M(j.cam,0,0,0,0),M(j.ray0,0,0,0,-30);let N=.003048;M(j.sunAz,b.x,b.y,N/G.thin,N/G.dust),M(j.beta,...v.air.rayleigh.map(e=>e*N),v.air.dust*N),M(j.hz0,...v.fit[0].map(e=>e*un),0),M(j.hz1,...v.fit[1].map(e=>e*un),0),M(j.hz2,...v.fit[2].map(e=>e*un),0),M(j.void,.0285,.0255,.0225,1e6),M(j.deepSun,...v.sun.map((e,t)=>.58*v.sun[1]/e*[1.01,1,.985][t]),0),M(j.fill,.625,.62,.61,0),M(j.sun,g.x,g.y,g.z,0);let ce=f.box;M(j.pad,ce.x0+4,ce.x1-4,ce.z0+4,ce.z1-4),M(j.ends,0,0,3300,4e3);let F=tn(v,O,dt(r,l?2048:1024),te,ne),I=new S().setAttribute(`position`,new t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),L=new h(I,F.view);L.frustumCulled=!1,L.renderOrder=1e4,L.name=`sky`;let R=new _,z=new h(new w(10,48,32),F.env);R.add(z);let B=new ie(r),ue=B.fromScene(R,0,.1,100,{size:256});B.dispose(),z.geometry.dispose(),F.env.dispose(),i.environment=ue.texture,i.environmentIntensity=1.1,i.background=null,f.light.color.copy(te),f.light.intensity=1;let H=new T;H.name=`atmosphere`,H.add(f.light,L);let U=new WeakSet;function W(e=i){if(e.traverse(e=>{if(e.material&&e!==L)for(let t of Array.isArray(e.material)?e.material:[e.material])U.has(t)||(U.add(t),t.isShaderMaterial&&!t.isRawShaderMaterial&&t.fragmentShader.includes(`<tonemapping_fragment>`)&&t.fragmentShader.includes(`#include <common>`)&&(t.uniforms.uWalk={value:P},t.fragmentShader.includes(`<wk_air>`)||(t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
#include <wk_air>`)),t.needsUpdate=!0),t.blending===2&&!t.defines?.WALK_ADDITIVE&&(t.defines={...t.defines,WALK_ADDITIVE:``},t.needsUpdate=!0),e.customDepthMaterial?.side===2&&t.shadowSide===null&&(t.shadowSide=2),t.alphaTest>0&&!t.transparent&&!t.alphaToCoverage&&(t.alphaToCoverage=!0,t.needsUpdate=!0))}),n.landEnds){let[e,t,r]=n.landEnds;M(j.ends,e,t,r*.78,r*.985)}}let K=new E,de=new E,q=new E,J=0,Y=null,X=e=>{let t=s.at(e);return oe(t.n,t.e,t.v)},Z={object:H,sun:f.light,shadows:f,sky:L,adopt:W,update(e){Y=e},frame(e,t,r=!1){f.keep=r,!r&&(J++%240==0||J<4)&&W();let i=Y,o=n.shared.uGap.value,c=i&&i.cut>0?A(0,1,Math.log(Math.max(o.x,14*se)/(14*se))/Math.log(600/14)):0;a.updateMatrixWorld(),K.setFromMatrixPosition(a.matrixWorld),M(j.cam,K.x,K.y,K.z,1);let l=a.projectionMatrixInverse.elements,u=a.matrixWorld.elements,d=2/e*l[0],p=2/t*l[5],m=l[12]-l[0],h=l[13]-l[5];for(let e=0;e<3;e++)P[j.ray0+e]=u[e]*m+u[4+e]*h-u[8+e],P[j.rayX+e]=u[e]*d,P[j.rayY+e]=u[4+e]*p;if(P[j.hz2+3]=c,P[j.void+3]=n.shared.uCutX.value,P[j.misc+2]=o.x,P[j.misc+3]=o.y,P[j.sun+3]=o.z,F.uniforms.uTime.value=i?i.t:0,i){let e=s.stages,t=ae(i.stage,0,e.length-.001),n=i.spread*A(0,.4,i.stage)*(1-A(e.length-.5,e.length,i.stage)),r=Math.floor(t),a=e[r].mid,o=e[Math.min(r+1,e.length-1)].mid,c=i.stage>0?k(a,o,t-r):i.md,[l,u,d]=X(c);de.set(l,u,d);let f=A(0,400,i.md)*(1-A(.2,1.6,i.t-tt)),p=Math.max(f,n*.8)*i.cut,m=ae(q.copy(de).sub(K).length()*.3,26,420);M(j.pool,l,u,d,m),M(j.poolColor,.46*p,.43*p,.39*p)}r||f.update()}},{stateAt:et,DURATION:Q}=await le(async()=>{let{stateAt:e,DURATION:t}=await import(`./timeline-B2o-Mh-Z.js`);return{stateAt:e,DURATION:t}},__vite__mapDeps([0,1,2]),import.meta.url),tt=Q;for(let e=0;e<Q;e+=.05)if(et(e,s).md>=s.td.md-1){tt=e;break}return n.atmosphere=Z,Z}export{dn as createAtmosphere};
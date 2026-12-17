import{$r as e,A as t,Ci as n,Dr as r,Fi as i,Gt as a,Ni as o,Rn as s,Rt as c,Ya as l,Yt as u,_r as d,ar as f,bt as p,co as m,do as h,io as g,j as _,no as v,zi as y}from"./three.core-DbXhRA8X.js";import{a as b,n as x,o as S,r as C,t as w}from"./grade-Cow9w4xt.js";var T=new _().setAttribute(`position`,new t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),E=new r(-1,1,1,-1,0,1),D=new f(T);D.frustumCulled=!1,D.matrixAutoUpdate=!1;var O=new Set;function k(e,t,n,r={},o={},s={}){let c=new i({name:t,glslVersion:a,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,defines:o,...s,uniforms:Object.fromEntries(Object.entries(r).map(([e,t])=>[e,{value:t}])),vertexShader:`in vec3 position; void main() { gl_Position = vec4( position.xy, 0.5, 1.0 ); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D;
out vec4 o;
#define F ivec2( gl_FragCoord.xy )
${n}`}),l=c.uniforms;return O.add(c),c.addEventListener(`dispose`,()=>O.delete(c)),{u:l,material:c,draw(t,n){let r=e.autoClear;e.autoClear=!c.transparent,D.material=c,e.setRenderTarget(t,n),e.render(D,E),e.autoClear=r}}}var A={type:l,format:n},j=(t={})=>new h(4,4,{type:u,format:e,depthBuffer:!1,minFilter:s,magFilter:s,generateMipmaps:!1,...t}),M=`
uniform vec4 uLin; // P14, P10, scale, offset
float viewZ( float d ) { return min( uLin.x / ( d * uLin.z + uLin.w + uLin.y ), 60000.0 ); }
`;function N(e,{slices:t,steps:n,radius:r}){let i=j({format:y,type:c,minFilter:d,magFilter:d}),a=j({format:o,minFilter:d,magFilter:d}),s=a.clone(),l=new g,u=new g,f=new v,p=k(e,`ao depth`,`uniform sampler2D uDepth; ${M}
    void main() { ivec2 p = F * 2, m = textureSize( uDepth, 0 ) - 1;
      float a = viewZ( texelFetch( uDepth, min( p, m ), 0 ).r ), b = viewZ( texelFetch( uDepth, min( p + ivec2( 1, 0 ), m ), 0 ).r ), c = viewZ( texelFetch( uDepth, min( p + ivec2( 0, 1 ), m ), 0 ).r ), d = viewZ( texelFetch( uDepth, min( p + 1, m ), 0 ).r );
      o = vec4( min( min( a, b ), min( c, d ) ) ); }`,{uDepth:null,uLin:l}),m=k(e,`ao`,`
    uniform sampler2D uZ; uniform vec4 uProj; uniform vec2 uSize; uniform float uRadius, uNoise;
    #define PI 3.14159265
    vec3 at( ivec2 p, float z ) { return vec3( ( ( vec2( p ) + 0.5 ) / uSize * 2.0 - 1.0 + uProj.zw ) / uProj.xy * z, - z ); }
    vec3 pos( ivec2 p ) { return at( p, texelFetch( uZ, clamp( p, ivec2( 0 ), ivec2( uSize ) - 1 ), 0 ).r ); }
    void main() {
      ivec2 p = F; float z = texelFetch( uZ, p, 0 ).r;
      float rpx = uRadius * uProj.y * uSize.y * 0.5 / z; // radius in pixels here
      float fade = smoothstep( 1.2, 4.0, rpx );
      if ( fade <= 0.0 || z > 50000.0 ) { o = vec4( 1.0, z, 0.0, 1.0 ); return; }
      vec3 P = at( p, z ), V = normalize( - P );
      vec3 l = P - pos( p - ivec2( 1, 0 ) ), r = pos( p + ivec2( 1, 0 ) ) - P, b = P - pos( p - ivec2( 0, 1 ) ), t = pos( p + ivec2( 0, 1 ) ) - P;
      vec3 N = normalize( cross( abs( l.z ) < abs( r.z ) ? l : r, abs( b.z ) < abs( t.z ) ? b : t ) );
      P += N * z * 4e-4;
      float span = min( rpx, 56.0 );
      ivec2 c = p & 3; // a 4x4 pattern, removed exactly by the 4x4 blur
      float noise = fract( ( float( ( c.x ^ c.y ) * 4 + ( c.y * 3 ) ) + 0.5 ) / 16.0 * 1.0 + uNoise ), jitter = fract( float( c.x * 5 + c.y * 11 ) / 16.0 + uNoise * 1.7 );
      float vis = 0.0;
      for ( int s = 0; s < SLICES; s ++ ) {
        float phi = ( float( s ) + noise ) * PI / float( SLICES ); vec2 om = vec2( cos( phi ), sin( phi ) );
        vec3 d = vec3( om, 0.0 ), ortho = d - dot( d, V ) * V, axis = normalize( cross( ortho, V ) ), pn = N - axis * dot( N, axis );
        float len = max( length( pn ), 1e-4 ), cosN = clamp( dot( pn, V ) / len, 0.0, 1.0 ), n = sign( dot( ortho, pn ) ) * acos( cosN );
        float low0 = cos( n + PI * 0.5 ), low1 = cos( n - PI * 0.5 ), h0 = low0, h1 = low1;
        for ( int i = 0; i < STEPS; i ++ ) {
          float k = ( float( i ) + jitter ) / float( STEPS ); k = k * k + 1.3 / span; ivec2 off = ivec2( round( om * k * span ) );
          vec3 a0 = pos( p + off ) - P, a1 = pos( p - off ) - P; float d0 = length( a0 ), d1 = length( a1 );
          float w0 = clamp( ( uRadius - d0 ) / ( uRadius * 0.7 ), 0.0, 1.0 ), w1 = clamp( ( uRadius - d1 ) / ( uRadius * 0.7 ), 0.0, 1.0 );
          h0 = max( h0, mix( low0, dot( a0, V ) / max( d0, 1e-4 ), w0 ) ); h1 = max( h1, mix( low1, dot( a1, V ) / max( d1, 1e-4 ), w1 ) );
        }
        float a = - acos( clamp( h1, -1.0, 1.0 ) ), e = acos( clamp( h0, -1.0, 1.0 ) ), sn = sin( n );
        vis += len * ( ( cosN + 2.0 * a * sn - cos( 2.0 * a - n ) ) + ( cosN + 2.0 * e * sn - cos( 2.0 * e - n ) ) ) * 0.25;
      }
      o = vec4( mix( 1.0, clamp( vis / float( SLICES ), 0.0, 1.0 ), fade ), z, 0.0, 1.0 );
    }`,{uZ:i.texture,uProj:u,uSize:f,uRadius:r,uNoise:0},{SLICES:t,STEPS:n}),h=k(e,`ao blur`,`uniform sampler2D uA;
    void main() { ivec2 m = textureSize( uA, 0 ) - 1; vec2 c = texelFetch( uA, F, 0 ).rg; float s = 0.0, w = 0.0;
      for ( int y = -2; y < 2; y ++ ) for ( int x = -2; x < 2; x ++ ) { vec2 t = texelFetch( uA, clamp( F + ivec2( x, y ), ivec2( 0 ), m ), 0 ).rg; float k = max( 0.0, 1.0 - abs( t.g - c.g ) / ( c.g * 0.02 + 0.02 ) ) + 1e-4; s += t.r * k; w += k; }
      o = vec4( s / w, c.g, 0.0, 1.0 ); }`,{uA:a.texture});return{texture:s.texture,targets:[i,a,s],setSize(e,t){let n=Math.ceil(e/2),r=Math.ceil(t/2);for(let e of[i,a,s])e.setSize(n,r);f.set(n,r)},render(e,t,n,r){let o=t.projectionMatrix.elements;l.copy(n),u.set(o[0],o[5],o[8],o[9]),m.u.uNoise.value=r,p.u.uDepth.value=e,p.draw(i),m.draw(a),h.draw(s)}}}function P(e,t){let n=Array.from({length:t},()=>j(A)),r=Array.from({length:t-1},()=>j(A)),i=k(e,`bloom bright`,`uniform sampler2D uC; uniform vec2 uPx;
    vec4 tap( vec2 uv ) { vec3 c = min( texture( uC, uv ).rgb, vec3( 40.0 ) ); float l = max( c.r, max( c.g, c.b ) ), k = max( l - 1.15, 0.0 ); k = k * k / ( k + 0.6 ); return vec4( c * k / max( l, 1e-4 ), 1.0 ) / ( 1.0 + l ); }
    void main() { vec2 uv = gl_FragCoord.xy * 4.0 * uPx; vec4 s = tap( uv + vec2( -1, -1 ) * uPx ) + tap( uv + vec2( 1, -1 ) * uPx ) + tap( uv + vec2( -1, 1 ) * uPx ) + tap( uv + uPx ); o = vec4( s.rgb / s.a, 1.0 ); }`,{uC:null,uPx:null}),a=k(e,`bloom down`,`uniform sampler2D uC;
    void main() { vec2 p = 1.0 / vec2( textureSize( uC, 0 ) ), uv = gl_FragCoord.xy * 2.0 * p; vec3 c = texture( uC, uv ).rgb * 0.125;
      for ( int i = 0; i < 4; i ++ ) { vec2 s = vec2( ( i & 1 ) * 2 - 1, ( i >> 1 ) * 2 - 1 ); c += texture( uC, uv + s * p ).rgb * 0.125 + texture( uC, uv + s * p * 2.0 ).rgb * 0.03125; }
      c += ( texture( uC, uv + vec2( 2, 0 ) * p ).rgb + texture( uC, uv - vec2( 2, 0 ) * p ).rgb + texture( uC, uv + vec2( 0, 2 ) * p ).rgb + texture( uC, uv - vec2( 0, 2 ) * p ).rgb ) * 0.0625;
      o = vec4( c, 1.0 ); }`,{uC:null}),o=k(e,`bloom up`,`uniform sampler2D uC, uD; uniform float uK;
    void main() { vec2 uv = gl_FragCoord.xy / vec2( textureSize( uD, 0 ) ), p = 1.0 / vec2( textureSize( uC, 0 ) ); vec3 c = texture( uC, uv ).rgb * 4.0;
      for ( int i = 0; i < 4; i ++ ) { vec2 s = vec2( ( i & 1 ) * 2 - 1, ( i >> 1 ) * 2 - 1 ); c += texture( uC, uv + s * p ).rgb; }
      c += 2.0 * ( texture( uC, uv + vec2( p.x, 0 ) ).rgb + texture( uC, uv - vec2( p.x, 0 ) ).rgb + texture( uC, uv + vec2( 0, p.y ) ).rgb + texture( uC, uv - vec2( 0, p.y ) ).rgb );
      o = vec4( mix( texelFetch( uD, F, 0 ).rgb, c / 16.0, uK ), 1.0 ); }`,{uC:null,uD:null,uK:.62});return{texture:r[0].texture,target:r[0],setSize(e,i){let a=Math.ceil(e/4),o=Math.ceil(i/4);for(let e=0;e<t;e++)n[e].setSize(Math.max(2,a),Math.max(2,o)),e<t-1&&r[e].setSize(Math.max(2,a),Math.max(2,o)),a=Math.ceil(a/2),o=Math.ceil(o/2)},render(e,s){i.u.uC.value=e,i.u.uPx.value=s,i.draw(n[0]);for(let e=1;e<t;e++)a.u.uC.value=n[e-1].texture,a.draw(n[e]);for(let e=t-2;e>=0;e--)o.u.uC.value=e===t-2?n[e+1].texture:r[e+1].texture,o.u.uD.value=n[e].texture,o.draw(r[e])}}}function F(e,t){let n=j(),r=j(),i=k(e,`dof prepare`,`uniform sampler2D uC, uDepth; ${M} uniform vec2 uFocus; // distance in focus, blur radius in pixels at infinity
float coc( float z ) { return clamp( uFocus.y * ( z - uFocus.x ) / max( z, 0.1 ), - uFocus.y * 1.6, uFocus.y ); }
    void main() { ivec2 p = F * 2, m = textureSize( uDepth, 0 ) - 1; vec2 uv = ( vec2( p ) + 1.0 ) / vec2( m + 1 );
      float a = viewZ( texelFetch( uDepth, min( p, m ), 0 ).r ), b = viewZ( texelFetch( uDepth, min( p + 1, m ), 0 ).r );
      o = vec4( min( texture( uC, uv ).rgb, vec3( 12.0 ) ), coc( min( a, b ) ) * 0.5 ); }`,{uC:null,uDepth:null,uLin:null,uFocus:null}),a=k(e,`dof gather`,`uniform sampler2D uN; uniform float uMax, uNoise;
    void main() { vec2 px = 1.0 / vec2( textureSize( uN, 0 ) ), uv = gl_FragCoord.xy * px; vec4 c = texture( uN, uv ); float r0 = abs( c.a );
      float phi = ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) + uNoise ) * 6.2831853; vec3 s = c.rgb; float w = 1.0, cover = 0.0;
      for ( int i = 0; i < TAPS; i ++ ) { float r = sqrt( ( float( i ) + 0.5 ) / float( TAPS ) ) * uMax, t = float( i ) * 2.39996323 + phi;
        vec4 q = texture( uN, uv + vec2( cos( t ), sin( t ) ) * r * px ); float qr = abs( q.a );
        if ( q.a > c.a ) qr = min( qr, r0 * 2.0 ); // what is behind must not bleed over what is in front
        float k = smoothstep( r - 1.0, r + 1.0, qr ); s += q.rgb * k; w += k; if ( q.a < -0.5 ) cover += k; }
      o = vec4( s / w, max( r0, cover / float( TAPS ) * uMax * 1.5 ) ); }`,{uN:n.texture,uMax:1,uNoise:0},{TAPS:t});return{texture:r.texture,target:r,setSize(e,t){n.setSize(Math.ceil(e/2),Math.ceil(t/2)),r.setSize(Math.ceil(e/2),Math.ceil(t/2))},render(e,t,o,s,c){i.u.uC.value=e,i.u.uDepth.value=t,i.u.uLin.value=o,i.u.uFocus.value=s,i.draw(n),a.u.uMax.value=s.y*.5*1.6,a.u.uNoise.value=c,a.draw(r)}}}var I=`vec3 encode( vec3 c ) { return mix( c * 12.92, 1.055 * pow( max( c, vec3( 0.0031308 ) ), vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); }`,L=`
uniform sampler2D uC, uBloom, uAO, uDepth, uDof; uniform vec2 uSize; uniform float uFrame; uniform vec2 uFocus; uniform float uWeight;
${M}
${w}
${C}
${I}
uint hash( uvec3 v ) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v.x ^ v.z; }
vec2 rnd( uint n ) { return vec2( float( n & 0xffffu ), float( n >> 16 ) ) / 65535.0; }
vec3 present( vec3 s ) {
	uint n = hash( uvec3( uvec2( gl_FragCoord.xy ), uint( uFrame ) ) ); vec2 a = rnd( n ), b = rnd( n * 747796405u + 2891336453u );
	// grain sits in the middle tones; the dark is left clean so video compression has nothing to chew on
	float l = dot( s, vec3( 0.2126, 0.7152, 0.0722 ) ), g = ( a.x + a.y - 1.0 ) * GRAIN * smoothstep( 0.10, 0.34, l ) * ( 1.0 - 0.75 * smoothstep( 0.6, 1.0, l ) );
	return s + g + ( b.x + b.y - 1.0 ) / 255.0;
}
void main() {
	#ifdef PRESENT
		o = vec4( present( encode( texelFetch( uC, F, 0 ).rgb ) ), 1.0 );
	#else
	vec2 uv = gl_FragCoord.xy / uSize; vec3 c = texelFetch( uC, F, 0 ).rgb;
	float z = viewZ( texelFetch( uDepth, F, 0 ).r );
	#ifdef AO
		vec2 h = gl_FragCoord.xy * 0.5 - 0.5; ivec2 i = ivec2( floor( h ) ), m = textureSize( uAO, 0 ) - 1; vec2 f = h - vec2( i ); float s = 0.0, w = 0.0;
		for ( int k = 0; k < 4; k ++ ) { ivec2 q = ivec2( k & 1, k >> 1 ); vec2 t = texelFetch( uAO, clamp( i + q, ivec2( 0 ), m ), 0 ).rg;
			float kw = ( q.x == 1 ? f.x : 1.0 - f.x ) * ( q.y == 1 ? f.y : 1.0 - f.y ) + 0.02; kw *= max( 1e-3, 1.0 - abs( t.g - z ) / ( z * 0.03 + 0.03 ) ); s += t.r * kw; w += kw; }
		float ao = ( s + 0.012 ) / ( w + 0.012 ), l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
		// sunlight reaches into corners that skylight does not
		ao = mix( ao, 1.0, 0.55 * smoothstep( 0.12, 0.9, l ) );
		vec3 tint = c / max( max( c.r, max( c.g, c.b ) ), 1e-4 ); // light that bounces in a corner takes its colour
		c *= mix( vec3( ao ), pow( vec3( ao ), 1.0 - 0.45 * tint ), 0.7 );
	#endif
	#ifdef DOF
		vec4 d = texture( uDof, uv ); c = mix( c, d.rgb, smoothstep( 0.35, 1.3, d.a ) );
	#endif
	#ifdef BLOOM
		c += texture( uBloom, uv ).rgb * 0.07;
	#endif
	vec2 v = ( uv - 0.5 ) * vec2( min( uSize.x / uSize.y, 1.9 ) / 1.6, 1.0 ); c *= 1.0 - 0.13 * smoothstep( 0.10, 1.0, dot( v, v ) * 1.5 ); // what a good lens does wide open
	#ifdef ACCUMULATE
		o = vec4( wkGrade( c ) * uWeight, 1.0 ); // averaged as light, encoded afterwards
	#else
		o = vec4( present( wkGradeFast( c ) ), 1.0 );
	#endif
	#endif
}`;async function R(e){return e.pipeline=z(e)}function z(t){let{renderer:n,scene:r,camera:i,tier:a,capture:o,query:l,atmosphere:d}=t,f=a.name!==`high`;if(n.info.autoReset=!1,a.name===`low`){n.toneMapping=5;let e=1,t=1;return{target:null,passes:()=>[],setSize(r,i){n.setSize(r,i);let a=n.getDrawingBufferSize(new v);e=a.x,t=a.y},render(){n.info.reset(),d?.frame(e,t),n.setRenderTarget(null),n.render(r,i)}}}let _=n.capabilities.reversedDepthBuffer,y=new g,C=new v,T=new v(1,1),E=new v(1,0),D=o&&Number(l.get(`ss`))>1,M=new h(4,4,{...D?{type:u}:A,samples:4,minFilter:s,magFilter:s,generateMipmaps:!1});M.depthTexture=new p(4,4,c);let R=N(n,f?{slices:1,steps:4,radius:.7}:{slices:2,steps:4,radius:.8}),z=P(n,f?4:6),H=f?null:F(n,D?32:14),U=o&&Number(l.get(`ss`))>1?Math.min(32,Math.round(Number(l.get(`ss`))**2*4)):1,W=U>1?j():null,G=new m(40,40,40,{type:u,format:e,depthBuffer:!1,minFilter:s,magFilter:s}),K=k(n,`bake grade`,w+I+x,{uZ:0});for(let e=0;e<40;e++)K.u.uZ.value=e,K.draw(G,e);n.setRenderTarget(null),K.material.dispose(),S[b.misc+1]=D?0:1/64;let q={},J=(e,t)=>q[`${e}${t}`]||=k(n,`finish`,L,{uC:M.texture,uBloom:z.texture,uAO:R.texture,uDepth:M.depthTexture,uDof:H?.texture||null,uLin:y,uSize:T,uFrame:0,uFocus:E,uLut:G.texture,uWeight:1/U},{AO:``,BLOOM:``,GRAIN:`0.006`,...e&&{DOF:``},...t&&{ACCUMULATE:``}},t?{blending:5,blendSrc:201,blendDst:201,blendEquation:100,transparent:!0}:{}),Y=W&&k(n,`present`,L,{uC:W.texture,uFrame:0},{PRESENT:``,GRAIN:`0.006`});for(let e of H?[!1,!0]:[!1])J(e,U>1);function X(e,a){let o=i.projectionMatrix.elements,s=U>1;s&&(i.updateProjectionMatrix(),o[8]+=B(V(a+1,2))*1.6/T.x,o[9]+=B(V(a+1,3))*1.6/T.y,i.projectionMatrixInverse.copy(i.projectionMatrix).invert());let c=s?a*.61803398875%1:0;S[b.misc]=c,d?.frame(T.x,T.y,a>0),n.setRenderTarget(M),n.render(r,i),function(e,t,n){let r=e.projectionMatrix.elements;return t?n.set(r[14],r[10],1,0):n.set(r[14],r[10],2,-1)}(i,_,y),R.render(M.depthTexture,i,y,c),z.render(M.texture,C);let l=i.userData.focus,u=H&&l?l.strength*T.y*.0034*Math.min(1,14/l.distance):0,f=u>T.y*5e-4;f&&(E.set(l.distance,u),H.render(M.texture,M.depthTexture,y,E,c));let p=J(!!f,e!==null);p.u.uFrame.value=Math.floor((t.shared.uTime.value||0)*24)+1,p.draw(e)}return{subframes:U,target:M,passes:()=>[...O,...t.atmosphere?.shadows.passes||[]],stages:{scene(){return n.setRenderTarget(M),n.render(r,i),M},ao(){return R.render(M.depthTexture,i,y,0),R.targets[2]},bloom(){return z.render(M.texture,C),z.target},dof(){return H?.render(M.texture,M.depthTexture,y,E,0),H?.target},finish(){return J(!1,!1).draw(null),null}},setSize(e,t){U>1&&n.setPixelRatio(1),n.setSize(e,t),n.getDrawingBufferSize(T),M.setSize(T.x,T.y),R.setSize(T.x,T.y),z.setSize(T.x,T.y),H?.setSize(T.x,T.y),W?.setSize(T.x,T.y),C.set(1/T.x,1/T.y)},render(){if(n.info.reset(),U===1)X(null,0);else{n.setRenderTarget(W),n.setClearColor(0,0),n.clear();for(let e=0;e<U;e++)X(W,e);i.updateProjectionMatrix(),Y.u.uFrame.value=Math.floor((t.shared.uTime.value||0)*24)+1,Y.draw(null)}}}}var B=e=>e<.5?Math.sqrt(2*e)-1:1-Math.sqrt(2-2*e);function V(e,t){let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r}export{R as createPipeline};
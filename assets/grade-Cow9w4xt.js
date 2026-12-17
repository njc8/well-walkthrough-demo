var e=new Float32Array(76),t={cam:0,ray0:4,rayX:8,rayY:12,sunAz:16,beta:20,hz0:24,hz1:28,hz2:32,void:36,pool:40,poolColor:44,fill:48,pad:52,ends:56,sun:60,misc:64,deepSun:68,bounce:72},n=(t,...n)=>{for(let r=0;r<n.length;r++)e[t+r]=n[r]},r=`
#define WALK_COMMON
uniform vec4 uWalk[19];
#define wkCam uWalk[0].xyz
#define wkOn uWalk[0].w
#define wkFloor uWalk[1].w
#define wkSunAz uWalk[4].xy
#define wkInvH uWalk[4].zw
#define wkBetaR uWalk[5].rgb
#define wkBetaM uWalk[5].w
#define wkCut uWalk[8].w
#define wkCutX uWalk[9].w
#define wkVoid uWalk[9].rgb
#define wkPool uWalk[10]
#define wkPoolColor uWalk[11].rgb
#define wkFill uWalk[12].rgb
#define wkSunDeep uWalk[17].rgb
#define wkPad uWalk[13]
#define wkEnds uWalk[14]
#define wkSun uWalk[15].xyz
#define wkBounce uWalk[18].rgb
#define wkNoise uWalk[16].x
#define wkGap vec3( uWalk[16].z, uWalk[16].w, uWalk[15].w ) // the opening: width, reach, taper (core/cut.js)
#define wkDither uWalk[16].y

/** earth inside the opening is gone, except the shelf under the pad: the same test as opened() in core/cut.js */
bool wkRemoved( vec3 p ) {
	float edge = wkCutX + wkGap.x * clamp( ( wkGap.y - abs( p.z ) ) / max( wkGap.z, 1e-3 ), 0.0, 1.0 );
	return p.x > wkCutX && p.x < edge && ( p.x < wkPad.x || p.x > wkPad.y || p.z < wkPad.z || p.z > wkPad.w );
}
/** 0 at the surface, 1 well below it, only once the earth is cut open */
float wkDeep( float y ) { return wkCut * smoothstep( 12.0, 75.0, - y ); }
`,i=`
#define WALK_AIR
vec3 wkRay() { return uWalk[1].xyz + uWalk[2].xyz * gl_FragCoord.x + uWalk[3].xyz * gl_FragCoord.y; }
vec3 wkPos() { return wkCam + wkRay() / gl_FragCoord.w; }

/** breaks up the coarse steps of the packed HDR target */
vec3 wkDithered( vec3 c ) { return c * ( 1.0 + wkDither * ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) - 0.5 ) * vec3( 1.0, 1.0, 2.0 ) ); }
/** colour of the air at the horizon in this direction, fitted to the sky */
vec3 wkHorizon( vec3 ray ) {
	float m = dot( ray.xz, wkSunAz ) / max( length( ray.xz ), 1e-4 );
	return uWalk[6].rgb + m * ( uWalk[7].rgb + m * uWalk[8].rgb );
}
/** the dark around the rock: a lit-stage gradient, brightest where the cut meets the land */
vec3 wkVoidColor( vec3 dir ) {
	float up = clamp( dir.y * 1.6 + 0.62, 0.0, 1.0 );
	return wkVoid * mix( 0.50, 1.50, up * up );
}
/** how much of a direction that hits nothing is void rather than sky */
float wkVoidness( vec3 dir ) {
	float reach = min( 6000.0, ( wkCam.x - wkCutX ) / max( - dir.x, 1e-4 ) );
	if ( reach < 0.0 ) reach = 6000.0;
	float y = wkCam.y + dir.y * reach;
	return wkCut * smoothstep( 0.012, -0.03, y / reach );
}
vec3 wkAir( vec3 color, vec3 ray, float depth, float additive ) {
	vec3 v = ray * depth; float d = length( v ); vec3 p = wkCam + v;
	float a = wkCam.y - wkFloor, b = p.y - wkFloor;
	// only the part of the path above ground is hazy
	float open = a > 0.0 ? ( b > 0.0 ? 1.0 : a / ( a - b ) ) : ( b > 0.0 ? b / ( b - a ) : 0.0 );
	open *= 1.0 - wkCut * smoothstep( 1.0, 18.0, - p.y ); // the cut face is shown as if held up to the eye: no miles of blue air over rock
	float y0 = max( a, 0.0 ), dy = max( b, 0.0 ) - y0;
	vec2 k = dy * wkInvH;
	vec2 e = exp( - y0 * wkInvH ) * vec2( abs( k.x ) < 1e-3 ? 1.0 : ( 1.0 - exp( - k.x ) ) / k.x, abs( k.y ) < 1e-3 ? 1.0 : ( 1.0 - exp( - k.y ) ) / k.y );
	d *= open; d *= 1.0 + d * d * 0.4e-7; // a touch more than real beyond five miles, so the modelled land has no visible end
	vec3 T = exp( - ( wkBetaR * e.x + wkBetaM * e.y ) * d );
	color = color * T + wkHorizon( ray ) * ( 1.0 - T ) * ( 1.0 - additive );
	// the modelled land ends: let its rim dissolve instead of stopping
	vec2 q = abs( p.xz - wkEnds.xy );
	float rim = smoothstep( wkEnds.z, wkEnds.w, max( q.x, q.y ) );
	if ( rim > 0.0 ) {
		float under = wkCut * smoothstep( -8.0, -45.0, p.y );
		color = mix( color, mix( wkHorizon( ray ), wkVoidColor( normalize( v ) ), under ) * ( 1.0 - additive ), rim );
	}
	return color;
}
`,a=`
vec3 wkGrade( vec3 x ) { // curve after Uchimura 2017: gentle toe, straight middle, soft shoulder
	const float A = 1.10, M = 0.20, C = 1.20, L0 = 0.35 * ( 1.0 - M ) / A, S0 = M + L0, S1 = M + A * L0, K = A / ( 1.0 - S1 );
	x = max( x * ${1.49.toFixed(3)}, vec3( 0.0 ) );
	vec3 toe = M * pow( x / M, vec3( C ) ), mid = M + A * ( x - M ), top = 1.0 - ( 1.0 - S1 ) * exp( - K * ( x - S0 ) );
	vec3 c = mix( mix( toe, mid, smoothstep( vec3( 0.0 ), vec3( M ), x ) ), top, step( vec3( S0 ), x ) );
	// very bright colours lose a little of theirs, as film and eyes do, so a red truck in full sun does not turn neon
	float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
	return clamp( mix( c, vec3( l ), 0.22 * smoothstep( 0.75, 1.0, max( c.r, max( c.g, c.b ) ) ) ), 0.0, 1.0 );
}
`,o=`
uniform highp sampler3D uLut;
vec3 wkGradeFast( vec3 c ) { // returns display-encoded colour
	vec3 x = clamp( ( log2( max( c, vec3( 2e-5 ) ) ) + 12.0 ) / 17.0, 0.0, 1.0 );
	return texture( uLut, ( x * ${39 .toFixed(1)} + 0.5 ) / ${40 .toFixed(1)} ).rgb;
}`,s=`uniform float uZ; void main() { vec3 x = vec3( gl_FragCoord.xy - 0.5, uZ ) / ${39 .toFixed(1)}; o = vec4( encode( wkGrade( exp2( x * 17.0 - 12.0 ) ) ), 1.0 ); }`;export{t as a,n as c,i,s as n,e as o,o as r,r as s,a as t};
import{a$ as d0,ad as ai,e as u0,b as it,b0 as Xl,M as Mn,V as ye,b1 as Er,a_ as ln,b2 as Go,b3 as Ha,ai as fi,aV as yt,L as ki,ak as wr,b4 as Pi,D as In,W as fn,aa as Ui,av as fo,b5 as h0,b6 as p0,H as Kt,ag as Xr,b7 as m0,b8 as vo,R as jn,b9 as Qr,ba as da,bb as Sr,al as Mr,aj as ua,bc as g0,bd as tt,aZ as Bi,be as eo,bf as _0,bg as v0,bh as ir,bi as E0,bj as S0,bk as M0,bl as T0,bm as x0,bn as b0,bo as A0,bp as w0,bq as R0,br as y0,bs as C0,bt as L0,bu as P0,bv as U0,bw as D0,aG as I0,aH as N0,K as O0,aD as Eo,h as Mi,aC as Ur,aE as F0,aF as pr,bx as B0,by as H0,bz as k0,bA as z0,bB as $l,bC as G0,bD as V0,bE as W0,bF as X0,bG as $0,bH as Y0,bI as K0,S as di,B as Qi,x as si,c as qn,bJ as Yl,an as wi,bK as Yn,bL as to,bM as Kl,bN as Zl,bO as jl,P as ql,bP as Z0,bQ as j0,bR as q0,bS as J0,bT as Jl,bU as Ti,bV as Q0,bW as ef,bX as Ql,bY as ec,bZ as tf,b_ as tc,b$ as nc,c0 as So,c1 as Mo,c2 as To,c3 as xo,c4 as Mt,c5 as ka,c6 as za,c7 as Ga,c8 as Va,c9 as Wa,ca as Xa,cb as $a,cc as Ya,cd as Ka,ce as Za,cf as ja,cg as qa,ch as Ja,ci as Qa,cj as es,ck as ts,cl as ns,cm as is,cn as rs,co as os,cp as as,cq as ss,cr as ls,cs,ct as fs,cu as ds,cv as us,cw as hs,cx as Vo,cy as Wo,cz as Xo,cA as $o,cB as Yo,cC as Ko,cD as Zo,cE as nf,cF as ps,cG as rf,cH as $r,cI as of,cJ as ms,cK as gs,a9 as _s,cL as jo,cM as qo,cN as af,cO as ic,ab as rc,cP as uo,cQ as oc,cR as sf,cS as ac,J as sc,cT as vs,E as ha,cU as Es,cV as lc,cW as Tr,cX as ji,am as cc,ac as fc,U as pa,n as ma,cY as lf,cZ as Ss,c_ as on,c$ as cf,ae as ff,d0 as df,d1 as uf,d2 as hf,d3 as pf,d4 as mf,d5 as gf,d6 as _f,d7 as vf,d8 as Ef,T as Sf,d9 as Mf,da as Tf,db as xf,dc as bf,dd as Af,de as wf,df as Rf,aY as Ms,aX as yf,aJ as Cf,F as ri,Q as Jo,g as Lf,a as Pf,i as Uf,X as Ts,p as xs,G as bs,Y as Dr,l as As,k as lt,s as je}from"./bestiary-Bcj3zWYw.js";function dc(){let e=null,t=!1,n=null,i=null;function r(o,a){n(o,a),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){e=o}}}function Df(e){const t=new WeakMap;function n(s,l){const c=s.array,u=s.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,u),s.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,l,c){const u=l.array,d=l.updateRanges;if(e.bindBuffer(c,s),d.length===0)e.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){const g=d[f],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){const _=d[h];e.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=t.get(s);(!u||u.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,n(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:r,remove:o,update:a}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,id=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,od=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ud=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ru=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ou=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,au=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,su=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,du=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_u=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Eu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Su=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Au=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ru=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Uu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ou=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ku=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$u=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ku=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ju=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ju=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,eh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,th=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ih=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rh=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ah=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ch=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:If,alphahash_pars_fragment:Nf,alphamap_fragment:Of,alphamap_pars_fragment:Ff,alphatest_fragment:Bf,alphatest_pars_fragment:Hf,aomap_fragment:kf,aomap_pars_fragment:zf,batching_pars_vertex:Gf,batching_vertex:Vf,begin_vertex:Wf,beginnormal_vertex:Xf,bsdfs:$f,iridescence_fragment:Yf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Jf,color_fragment:Qf,color_pars_fragment:ed,color_pars_vertex:td,color_vertex:nd,common:id,cube_uv_reflection_fragment:rd,defaultnormal_vertex:od,displacementmap_pars_vertex:ad,displacementmap_vertex:sd,emissivemap_fragment:ld,emissivemap_pars_fragment:cd,colorspace_fragment:fd,colorspace_pars_fragment:dd,envmap_fragment:ud,envmap_common_pars_fragment:hd,envmap_pars_fragment:pd,envmap_pars_vertex:md,envmap_physical_pars_fragment:wd,envmap_vertex:gd,fog_vertex:_d,fog_pars_vertex:vd,fog_fragment:Ed,fog_pars_fragment:Sd,gradientmap_pars_fragment:Md,lightmap_pars_fragment:Td,lights_lambert_fragment:xd,lights_lambert_pars_fragment:bd,lights_pars_begin:Ad,lights_toon_fragment:Rd,lights_toon_pars_fragment:yd,lights_phong_fragment:Cd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Pd,lights_physical_pars_fragment:Ud,lights_fragment_begin:Dd,lights_fragment_maps:Id,lights_fragment_end:Nd,logdepthbuf_fragment:Od,logdepthbuf_pars_fragment:Fd,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:Hd,map_fragment:kd,map_pars_fragment:zd,map_particle_fragment:Gd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Wd,metalnessmap_pars_fragment:Xd,morphinstance_vertex:$d,morphcolor_vertex:Yd,morphnormal_vertex:Kd,morphtarget_pars_vertex:Zd,morphtarget_vertex:jd,normal_fragment_begin:qd,normal_fragment_maps:Jd,normal_pars_fragment:Qd,normal_pars_vertex:eu,normal_vertex:tu,normalmap_pars_fragment:nu,clearcoat_normal_fragment_begin:iu,clearcoat_normal_fragment_maps:ru,clearcoat_pars_fragment:ou,iridescence_pars_fragment:au,opaque_fragment:su,packing:lu,premultiplied_alpha_fragment:cu,project_vertex:fu,dithering_fragment:du,dithering_pars_fragment:uu,roughnessmap_fragment:hu,roughnessmap_pars_fragment:pu,shadowmap_pars_fragment:mu,shadowmap_pars_vertex:gu,shadowmap_vertex:_u,shadowmask_pars_fragment:vu,skinbase_vertex:Eu,skinning_pars_vertex:Su,skinning_vertex:Mu,skinnormal_vertex:Tu,specularmap_fragment:xu,specularmap_pars_fragment:bu,tonemapping_fragment:Au,tonemapping_pars_fragment:wu,transmission_fragment:Ru,transmission_pars_fragment:yu,uv_pars_fragment:Cu,uv_pars_vertex:Lu,uv_vertex:Pu,worldpos_vertex:Uu,background_vert:Du,background_frag:Iu,backgroundCube_vert:Nu,backgroundCube_frag:Ou,cube_vert:Fu,cube_frag:Bu,depth_vert:Hu,depth_frag:ku,distanceRGBA_vert:zu,distanceRGBA_frag:Gu,equirect_vert:Vu,equirect_frag:Wu,linedashed_vert:Xu,linedashed_frag:$u,meshbasic_vert:Yu,meshbasic_frag:Ku,meshlambert_vert:Zu,meshlambert_frag:ju,meshmatcap_vert:qu,meshmatcap_frag:Ju,meshnormal_vert:Qu,meshnormal_frag:eh,meshphong_vert:th,meshphong_frag:nh,meshphysical_vert:ih,meshphysical_frag:rh,meshtoon_vert:oh,meshtoon_frag:ah,points_vert:sh,points_frag:lh,shadow_vert:ch,shadow_frag:fh,sprite_vert:dh,sprite_frag:uh},Pe={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Dn={basic:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:on([Pe.common,Pe.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:on([Pe.lights,Pe.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Dn.physical={uniforms:on([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Ir={r:0,b:0,g:0},mi=new ha,hh=new Mn;function ph(e,t,n,i,r,o,a){const s=new it(0);let l=o===!0?0:1,c,u,d=null,f=0,h=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?n:t).get(S)),S}function _(M){let S=!1;const x=g(M);x===null?p(s,l):x&&x.isColor&&(p(x,1),S=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(M,S){const x=g(S);x&&(x.isCubeTexture||x.mapping===uo)?(u===void 0&&(u=new qn(new sc(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:vs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),mi.copy(S.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hh.makeRotationFromEuler(mi)),u.material.toneMapped=yt.getTransfer(x.colorSpace)!==Mt,(d!==x||f!==x.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,h=e.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new qn(new ql(2,2),new di({name:"BackgroundMaterial",uniforms:vs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=yt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,h=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Ir,ac(e)),i.buffers.color.setClear(Ir.r,Ir.g,Ir.b,S,a)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,S=1){s.set(M),l=S,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(s,l)},render:_,addToRenderList:m,dispose:E}}function mh(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null);let o=r,a=!1;function s(T,w,L,I,N){let H=!1;const U=d(I,L,w);o!==U&&(o=U,c(o.object)),H=h(T,I,L,N),H&&g(T,I,L,N),N!==null&&t.update(N,e.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(T,w,L,I),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function u(T){return e.deleteVertexArray(T)}function d(T,w,L){const I=L.wireframe===!0;let N=i[T.id];N===void 0&&(N={},i[T.id]=N);let H=N[w.id];H===void 0&&(H={},N[w.id]=H);let U=H[I];return U===void 0&&(U=f(l()),H[I]=U),U}function f(T){const w=[],L=[],I=[];for(let N=0;N<n;N++)w[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:I,object:T,attributes:{},index:null}}function h(T,w,L,I){const N=o.attributes,H=w.attributes;let U=0;const O=L.getAttributes();for(const k in O)if(O[k].location>=0){const Q=N[k];let ne=H[k];if(ne===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;U++}return o.attributesNum!==U||o.index!==I}function g(T,w,L,I){const N={},H=w.attributes;let U=0;const O=L.getAttributes();for(const k in O)if(O[k].location>=0){let Q=H[k];Q===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor));const ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),N[k]=ne,U++}o.attributes=N,o.attributesNum=U,o.index=I}function _(){const T=o.newAttributes;for(let w=0,L=T.length;w<L;w++)T[w]=0}function m(T){p(T,0)}function p(T,w){const L=o.newAttributes,I=o.enabledAttributes,N=o.attributeDivisors;L[T]=1,I[T]===0&&(e.enableVertexAttribArray(T),I[T]=1),N[T]!==w&&(e.vertexAttribDivisor(T,w),N[T]=w)}function E(){const T=o.newAttributes,w=o.enabledAttributes;for(let L=0,I=w.length;L<I;L++)w[L]!==T[L]&&(e.disableVertexAttribArray(L),w[L]=0)}function M(T,w,L,I,N,H,U){U===!0?e.vertexAttribIPointer(T,w,L,N,H):e.vertexAttribPointer(T,w,L,I,N,H)}function S(T,w,L,I){_();const N=I.attributes,H=L.getAttributes(),U=w.defaultAttributeValues;for(const O in H){const k=H[O];if(k.location>=0){let $=N[O];if($===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){const Q=$.normalized,ne=$.itemSize,ue=t.get($);if(ue===void 0)continue;const me=ue.buffer,le=ue.type,V=ue.bytesPerElement,B=le===e.INT||le===e.UNSIGNED_INT||$.gpuType===Jl;if($.isInterleavedBufferAttribute){const z=$.data,J=z.stride,ce=$.offset;if(z.isInstancedInterleavedBuffer){for(let ee=0;ee<k.locationSize;ee++)p(k.location+ee,z.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ee=0;ee<k.locationSize;ee++)m(k.location+ee);e.bindBuffer(e.ARRAY_BUFFER,me);for(let ee=0;ee<k.locationSize;ee++)M(k.location+ee,ne/k.locationSize,le,Q,J*V,(ce+ne/k.locationSize*ee)*V,B)}else{if($.isInstancedBufferAttribute){for(let z=0;z<k.locationSize;z++)p(k.location+z,$.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let z=0;z<k.locationSize;z++)m(k.location+z);e.bindBuffer(e.ARRAY_BUFFER,me);for(let z=0;z<k.locationSize;z++)M(k.location+z,ne/k.locationSize,le,Q,ne*V,ne/k.locationSize*z*V,B)}}else if(U!==void 0){const Q=U[O];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(k.location,Q);break;case 3:e.vertexAttrib3fv(k.location,Q);break;case 4:e.vertexAttrib4fv(k.location,Q);break;default:e.vertexAttrib1fv(k.location,Q)}}}}E()}function x(){R();for(const T in i){const w=i[T];for(const L in w){const I=w[L];for(const N in I)u(I[N].object),delete I[N];delete w[L]}delete i[T]}}function b(T){if(i[T.id]===void 0)return;const w=i[T.id];for(const L in w){const I=w[L];for(const N in I)u(I[N].object),delete I[N];delete w[L]}delete i[T.id]}function A(T){for(const w in i){const L=i[w];if(L[T.id]===void 0)continue;const I=L[T.id];for(const N in I)u(I[N].object),delete I[N];delete L[T.id]}}function R(){v(),a=!0,o!==r&&(o=r,c(o.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:R,resetDefaultState:v,dispose:x,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function gh(e,t,n){let i;function r(c){i=c}function o(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,d){d!==0&&(e.drawArraysInstanced(i,c,u,d),n.update(u,i,d))}function s(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];n.update(h,i,1)}function l(c,u,d,f){if(d===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];n.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function _h(e,t,n,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==jn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){const R=A===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pi&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ti&&!R)}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:x,maxSamples:b}}function vh(e){const t=this;let n=null,i=0,r=!1,o=!1;const a=new X0,s=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,h){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=e.get(d);if(!r||g===null||g.length===0||o&&!m)o?u(null):c();else{const E=o?0:i,M=E*4;let S=p.clippingState||null;l.value=S,S=u(g,f,M,h);for(let x=0;x!==M;++x)S[x]=n[x];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,h,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=h+_*4,E=f.matrixWorldInverse;s.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=h;M!==_;++M,S+=4)a.copy(d[M]).applyMatrix4(E,s),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Eh(e){let t=new WeakMap;function n(a,s){return s===jo?a.mapping=Tr:s===qo&&(a.mapping=ji),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===jo||s===qo)if(t.has(a)){const l=t.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new af(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){const s=a.target;s.removeEventListener("dispose",r);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const zi=4,ws=[.125,.215,.35,.446,.526,.582],Si=20,bo=new cc,Rs=new it;let Ao=null,wo=0,Ro=0,yo=!1;const vi=(1+Math.sqrt(5))/2,Ii=1/vi,ys=[new ye(-vi,Ii,0),new ye(vi,Ii,0),new ye(-Ii,0,vi),new ye(Ii,0,vi),new ye(0,vi,-Ii),new ye(0,vi,Ii),new ye(-1,1,-1),new ye(1,1,-1),new ye(-1,1,1),new ye(1,1,1)],Sh=new ye;class Cs{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,o={}){const{size:a=256,position:s=Sh}=o;Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Us(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ps(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ao,wo,Ro),this._renderer.xr.enabled=yo,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Tr||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:wr,format:jn,colorSpace:fo,depthBuffer:!1},r=Ls(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ls(t,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mh(o)),this._blurMaterial=Th(o,t,n)}return r}_compileMaterial(t){const n=new qn(this._lodPlanes[0],t);this._renderer.compile(n,bo)}_sceneToCubeUV(t,n,i,r,o){const l=new Xr(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(Rs),d.toneMapping=ai,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const _=new fc({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new qn(new sc,_);let p=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,p=!0):(_.color.copy(Rs),p=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[M],o.y,o.z)):S===1?(l.up.set(0,0,c[M]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[M],o.z)):(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[M]));const x=this._cubeSize;Nr(r,S*x,M>2?x:0,x,x),d.setRenderTarget(r),p&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=f,t.background=E}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===Tr||t.mapping===ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Us()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ps());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new qn(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=t;const l=this._cubeSize;Nr(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,bo)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=ys[(r-o-1)%ys.length];this._blur(t,o-1,o,a,s)}n.autoClear=i}_blur(t,n,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,r,"latitudinal",o),this._halfBlur(a,t,i,i,r,"longitudinal",o)}_halfBlur(t,n,i,r,o,a,s){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new qn(this._lodPlanes[r],c),f=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*Si-1),_=o/g,m=isFinite(o)?1+Math.floor(u*_):Si;m>Si&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Si}`);const p=[];let E=0;for(let A=0;A<Si;++A){const R=A/_,v=Math.exp(-R*R/2);p.push(v),A===0?E+=v:A<m&&(E+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",s&&(f.poleAxis.value=s);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const S=this._sizeLods[r],x=3*S*(r>M-zi?r-M+zi:0),b=4*(this._cubeSize-S);Nr(n,x,b,3*S,2*S),l.setRenderTarget(n),l.render(d,bo)}}function Mh(e){const t=[],n=[],i=[];let r=e;const o=e-zi+1+ws.length;for(let a=0;a<o;a++){const s=Math.pow(2,r);n.push(s);let l=1/s;a>e-zi?l=ws[a-e+zi-1]:a===0&&(l=0),i.push(l);const c=1/(s-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*h),M=new Float32Array(m*g*h),S=new Float32Array(p*g*h);for(let b=0;b<h;b++){const A=b%3*2/3-1,R=b>2?0:-1,v=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];E.set(v,_*g*b),M.set(f,m*g*b);const T=[b,b,b,b,b,b];S.set(T,p*g*b)}const x=new Qi;x.setAttribute("position",new si(E,_)),x.setAttribute("uv",new si(M,m)),x.setAttribute("faceIndex",new si(S,p)),t.push(x),r>zi&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ls(e,t,n){const i=new fi(e,t,n);return i.texture.mapping=uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function Th(e,t,n){const i=new Float32Array(Si),r=new ye(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ps(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Us(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ga(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xh(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===jo||l===qo,u=l===Tr||l===ji;if(c||u){let d=t.get(s);const f=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==f)return n===null&&(n=new Cs(e)),d=c?n.fromEquirectangular(s,d):n.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),d.texture;if(d!==void 0)return d.texture;{const h=s.image;return c&&h&&h.height>0||u&&h&&r(h)?(n===null&&(n=new Cs(e)),d=c?n.fromEquirectangular(s):n.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),s.addEventListener("dispose",o),d.texture):null}}}return s}function r(s){let l=0;const c=6;for(let u=0;u<c;u++)s[u]!==void 0&&l++;return l===c}function o(s){const l=s.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function bh(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Go("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ah(e,t,n,i){const r={},o=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const h=o.get(f);h&&(t.remove(h),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function s(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,n.memory.geometries++),f}function l(d){const f=d.attributes;for(const h in f)t.update(f[h],e.ARRAY_BUFFER)}function c(d){const f=[],h=d.index,g=d.attributes.position;let _=0;if(h!==null){const E=h.array;_=h.version;for(let M=0,S=E.length;M<S;M+=3){const x=E[M+0],b=E[M+1],A=E[M+2];f.push(x,b,b,A,A,x)}}else if(g!==void 0){const E=g.array;_=g.version;for(let M=0,S=E.length/3-1;M<S;M+=3){const x=M+0,b=M+1,A=M+2;f.push(x,b,b,A,A,x)}}else return;const m=new(lf(f)?pa:ma)(f,1);m.version=_;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function u(d){const f=o.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return o.get(d)}return{get:s,update:l,getWireframeAttribute:u}}function wh(e,t,n){let i;function r(f){i=f}let o,a;function s(f){o=f.type,a=f.bytesPerElement}function l(f,h){e.drawElements(i,h,o,f*a),n.update(h,i,1)}function c(f,h,g){g!==0&&(e.drawElementsInstanced(i,h,o,f*a,g),n.update(h,i,g))}function u(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];n.update(m,i,1)}function d(f,h,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,o,f,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=h[E]*_[E];n.update(p,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Rh(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=s*(o/3);break;case e.LINES:n.lines+=s*(o/2);break;case e.LINE_STRIP:n.lines+=s*(o-1);break;case e.LINE_LOOP:n.lines+=s*o;break;case e.POINTS:n.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function yh(e,t,n){const i=new WeakMap,r=new ln;function o(a,s,l){const c=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(s);if(f===void 0||f.count!==d){let v=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();const h=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,_=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],E=s.morphAttributes.color||[];let M=0;h===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=s.attributes.position.count*M,x=1;S>t.maxTextureSize&&(x=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const b=new Float32Array(S*x*4*d),A=new ic(b,S,x,d);A.type=Ti,A.needsUpdate=!0;const R=M*4;for(let T=0;T<d;T++){const w=m[T],L=p[T],I=E[T],N=S*x*4*T;for(let H=0;H<w.count;H++){const U=H*R;h===!0&&(r.fromBufferAttribute(w,H),b[N+U+0]=r.x,b[N+U+1]=r.y,b[N+U+2]=r.z,b[N+U+3]=0),g===!0&&(r.fromBufferAttribute(L,H),b[N+U+4]=r.x,b[N+U+5]=r.y,b[N+U+6]=r.z,b[N+U+7]=0),_===!0&&(r.fromBufferAttribute(I,H),b[N+U+8]=r.x,b[N+U+9]=r.y,b[N+U+10]=r.z,b[N+U+11]=I.itemSize===4?r.w:1)}}f={count:d,texture:A,size:new Kt(S,x)},i.set(s,f),s.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];const g=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:o}}function Ch(e,t,n,i){let r=new WeakMap;function o(l){const c=i.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const uc=new Sf,Ds=new ua(1,1),hc=new ic,pc=new Ef,mc=new vf,Is=[],Ns=[],Os=new Float32Array(16),Fs=new Float32Array(9),Bs=new Float32Array(4);function er(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let o=Is[r];if(o===void 0&&(o=new Float32Array(r),Is[r]=o),t!==0){i.toArray(o,0);for(let a=1,s=0;a!==t;++a)s+=n,e[a].toArray(o,s)}return o}function Ot(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ft(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ho(e,t){let n=Ns[t];n===void 0&&(n=new Int32Array(t),Ns[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Lh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ph(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ot(n,t))return;e.uniform2fv(this.addr,t),Ft(n,t)}}function Uh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ot(n,t))return;e.uniform3fv(this.addr,t),Ft(n,t)}}function Dh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ot(n,t))return;e.uniform4fv(this.addr,t),Ft(n,t)}}function Ih(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ft(n,t)}else{if(Ot(n,i))return;Bs.set(i),e.uniformMatrix2fv(this.addr,!1,Bs),Ft(n,i)}}function Nh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ft(n,t)}else{if(Ot(n,i))return;Fs.set(i),e.uniformMatrix3fv(this.addr,!1,Fs),Ft(n,i)}}function Oh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ft(n,t)}else{if(Ot(n,i))return;Os.set(i),e.uniformMatrix4fv(this.addr,!1,Os),Ft(n,i)}}function Fh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Bh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ot(n,t))return;e.uniform2iv(this.addr,t),Ft(n,t)}}function Hh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ot(n,t))return;e.uniform3iv(this.addr,t),Ft(n,t)}}function kh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ot(n,t))return;e.uniform4iv(this.addr,t),Ft(n,t)}}function zh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Gh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ot(n,t))return;e.uniform2uiv(this.addr,t),Ft(n,t)}}function Vh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ot(n,t))return;e.uniform3uiv(this.addr,t),Ft(n,t)}}function Wh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ot(n,t))return;e.uniform4uiv(this.addr,t),Ft(n,t)}}function Xh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?(Ds.compareFunction=$l,o=Ds):o=uc,n.setTexture2D(t||o,r)}function $h(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||pc,r)}function Yh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||mc,r)}function Kh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||hc,r)}function Zh(e){switch(e){case 5126:return Lh;case 35664:return Ph;case 35665:return Uh;case 35666:return Dh;case 35674:return Ih;case 35675:return Nh;case 35676:return Oh;case 5124:case 35670:return Fh;case 35667:case 35671:return Bh;case 35668:case 35672:return Hh;case 35669:case 35673:return kh;case 5125:return zh;case 36294:return Gh;case 36295:return Vh;case 36296:return Wh;case 35678:case 36198:case 36298:case 36306:case 35682:return Xh;case 35679:case 36299:case 36307:return $h;case 35680:case 36300:case 36308:case 36293:return Yh;case 36289:case 36303:case 36311:case 36292:return Kh}}function jh(e,t){e.uniform1fv(this.addr,t)}function qh(e,t){const n=er(t,this.size,2);e.uniform2fv(this.addr,n)}function Jh(e,t){const n=er(t,this.size,3);e.uniform3fv(this.addr,n)}function Qh(e,t){const n=er(t,this.size,4);e.uniform4fv(this.addr,n)}function ep(e,t){const n=er(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tp(e,t){const n=er(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function np(e,t){const n=er(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ip(e,t){e.uniform1iv(this.addr,t)}function rp(e,t){e.uniform2iv(this.addr,t)}function op(e,t){e.uniform3iv(this.addr,t)}function ap(e,t){e.uniform4iv(this.addr,t)}function sp(e,t){e.uniform1uiv(this.addr,t)}function lp(e,t){e.uniform2uiv(this.addr,t)}function cp(e,t){e.uniform3uiv(this.addr,t)}function fp(e,t){e.uniform4uiv(this.addr,t)}function dp(e,t,n){const i=this.cache,r=t.length,o=ho(n,r);Ot(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let a=0;a!==r;++a)n.setTexture2D(t[a]||uc,o[a])}function up(e,t,n){const i=this.cache,r=t.length,o=ho(n,r);Ot(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||pc,o[a])}function hp(e,t,n){const i=this.cache,r=t.length,o=ho(n,r);Ot(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let a=0;a!==r;++a)n.setTextureCube(t[a]||mc,o[a])}function pp(e,t,n){const i=this.cache,r=t.length,o=ho(n,r);Ot(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||hc,o[a])}function mp(e){switch(e){case 5126:return jh;case 35664:return qh;case 35665:return Jh;case 35666:return Qh;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return ip;case 35667:case 35671:return rp;case 35668:case 35672:return op;case 35669:case 35673:return ap;case 5125:return sp;case 36294:return lp;case 36295:return cp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return up;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return pp}}class gp{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Zh(n.type)}}class _p{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=mp(n.type)}}class vp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const s=r[o];s.setValue(t,n[s.id],i)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function Hs(e,t){e.seq.push(t),e.map[t.id]=t}function Ep(e,t,n){const i=e.name,r=i.length;for(Co.lastIndex=0;;){const o=Co.exec(i),a=Co.lastIndex;let s=o[1];const l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===r){Hs(n,c===void 0?new gp(s,e,t):new _p(s,e,t));break}else{let d=n.map[s];d===void 0&&(d=new vp(s),Hs(n,d)),n=d}}}class Yr{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(n,r),a=t.getUniformLocation(n,o.name);Ep(o,a,this)}}setValue(t,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let o=0,a=n.length;o!==a;++o){const s=n[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,o=t.length;r!==o;++r){const a=t[r];a.id in n&&i.push(a)}return i}}function ks(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const Sp=37297;let Mp=0;function Tp(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=r;a<o;a++){const s=a+1;i.push(`${s===t?">":" "} ${s}: ${n[a]}`)}return i.join(`
`)}const zs=new tt;function xp(e){yt._getMatrix(zs,yt.workingColorSpace,e);const t=`mat3( ${zs.elements.map(n=>n.toFixed(4))} )`;switch(yt.getTransfer(e)){case lc:return[t,"LinearTransferOETF"];case Mt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Gs(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=(e.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const s=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+Tp(e.getShaderSource(t),s)}else return o}function bp(e,t){const n=xp(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Ap(e,t){let n;switch(t){case _f:n="Linear";break;case gf:n="Reinhard";break;case mf:n="Cineon";break;case pf:n="ACESFilmic";break;case hf:n="AgX";break;case uf:n="Neutral";break;case df:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Or=new ye;function wp(){yt.getLuminanceCoefficients(Or);const e=Or.x.toFixed(4),t=Or.y.toFixed(4),n=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function yp(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Cp(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=e.getActiveAttrib(t,r),a=o.name;let s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),n[a]={type:o.type,location:e.getAttribLocation(t,a),locationSize:s}}return n}function cr(e){return e!==""}function Vs(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ws(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(e){return e.replace(Lp,Up)}const Pp=new Map;function Up(e,t){let n=nt[t];if(n===void 0){const i=Pp.get(t);if(i!==void 0)n=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qo(n)}const Dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xs(e){return e.replace(Dp,Ip)}function Ip(e,t,n,i){let r="";for(let o=parseInt(t);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function $s(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Np(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===ff?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Op(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Tr:case ji:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fp(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ji&&(t="ENVMAP_MODE_REFRACTION"),t}function Bp(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case bf:t="ENVMAP_BLENDING_MULTIPLY";break;case xf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function Hp(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function kp(e,t,n,i){const r=e.getContext(),o=n.defines;let a=n.vertexShader,s=n.fragmentShader;const l=Np(n),c=Op(n),u=Fp(n),d=Bp(n),f=Hp(n),h=Rp(n),g=yp(o),_=r.createProgram();let m,p,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(m=[$s(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[$s(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ai?"#define TONE_MAPPING":"",n.toneMapping!==ai?nt.tonemapping_pars_fragment:"",n.toneMapping!==ai?Ap("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,bp("linearToOutputTexel",n.outputColorSpace),wp(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cr).join(`
`)),a=Qo(a),a=Vs(a,n),a=Ws(a,n),s=Qo(s),s=Vs(s,n),s=Ws(s,n),a=Xs(a),s=Xs(s),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Ss?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ss?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=E+m+a,S=E+p+s,x=ks(r,r.VERTEX_SHADER,M),b=ks(r,r.FRAGMENT_SHADER,S);r.attachShader(_,x),r.attachShader(_,b),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(w){if(e.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",I=r.getShaderInfoLog(x)||"",N=r.getShaderInfoLog(b)||"",H=L.trim(),U=I.trim(),O=N.trim();let k=!0,$=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,_,x,b);else{const Q=Gs(r,x,"vertex"),ne=Gs(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+Q+`
`+ne)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||O==="")&&($=!1);$&&(w.diagnostics={runnable:k,programLog:H,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:p}})}r.deleteShader(x),r.deleteShader(b),R=new Yr(r,_),v=Cp(r,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(_,Sp)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Mp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=b,this}let zp=0;class Gp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Vp(t),n.set(t,i)),i}}class Vp{constructor(t){this.id=zp++,this.code=t,this.usedTimes=0}}function Wp(e,t,n,i,r,o,a){const s=new cf,l=new Gp,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let h=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,T,w,L,I){const N=L.fog,H=I.geometry,U=v.isMeshStandardMaterial?L.environment:null,O=(v.isMeshStandardMaterial?n:t).get(v.envMap||U),k=O&&O.mapping===uo?O.image.height:null,$=g[v.type];v.precision!==null&&(h=r.getMaxPrecision(v.precision),h!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=Q!==void 0?Q.length:0;let ue=0;H.morphAttributes.position!==void 0&&(ue=1),H.morphAttributes.normal!==void 0&&(ue=2),H.morphAttributes.color!==void 0&&(ue=3);let me,le,V,B;if($){const ht=Dn[$];me=ht.vertexShader,le=ht.fragmentShader}else me=v.vertexShader,le=v.fragmentShader,l.update(v),V=l.getVertexShaderID(v),B=l.getFragmentShaderID(v);const z=e.getRenderTarget(),J=e.state.buffers.depth.getReversed(),ce=I.isInstancedMesh===!0,ee=I.isBatchedMesh===!0,Re=!!v.map,Ie=!!v.matcap,F=!!O,Be=!!v.aoMap,Ce=!!v.lightMap,ge=!!v.bumpMap,oe=!!v.normalMap,Se=!!v.displacementMap,de=!!v.emissiveMap,De=!!v.metalnessMap,qe=!!v.roughnessMap,ze=v.anisotropy>0,C=v.clearcoat>0,y=v.dispersion>0,X=v.iridescence>0,Z=v.sheen>0,q=v.transmission>0,D=ze&&!!v.anisotropyMap,ie=C&&!!v.clearcoatMap,ae=C&&!!v.clearcoatNormalMap,Ae=C&&!!v.clearcoatRoughnessMap,Me=X&&!!v.iridescenceMap,fe=X&&!!v.iridescenceThicknessMap,pe=Z&&!!v.sheenColorMap,ke=Z&&!!v.sheenRoughnessMap,Oe=!!v.specularMap,Le=!!v.specularColorMap,Ye=!!v.specularIntensityMap,W=q&&!!v.transmissionMap,Ee=q&&!!v.thicknessMap,xe=!!v.gradientMap,Fe=!!v.alphaMap,Te=v.alphaTest>0,he=!!v.alphaHash,Ve=!!v.extensions;let et=ai;v.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(et=e.toneMapping);const Et={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:me,fragmentShader:le,defines:v.defines,customVertexShaderID:V,customFragmentShaderID:B,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:ee,batchingColor:ee&&I._colorsTexture!==null,instancing:ce,instancingColor:ce&&I.instanceColor!==null,instancingMorph:ce&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?e.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fo,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:Ie,envMap:F,envMapMode:F&&O.mapping,envMapCubeUVHeight:k,aoMap:Be,lightMap:Ce,bumpMap:ge,normalMap:oe,displacementMap:f&&Se,emissiveMap:de,normalMapObjectSpace:oe&&v.normalMapType===sf,normalMapTangentSpace:oe&&v.normalMapType===oc,metalnessMap:De,roughnessMap:qe,anisotropy:ze,anisotropyMap:D,clearcoat:C,clearcoatMap:ie,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ae,dispersion:y,iridescence:X,iridescenceMap:Me,iridescenceThicknessMap:fe,sheen:Z,sheenColorMap:pe,sheenRoughnessMap:ke,specularMap:Oe,specularColorMap:Le,specularIntensityMap:Ye,transmission:q,transmissionMap:W,thicknessMap:Ee,gradientMap:xe,opaque:v.transparent===!1&&v.blending===$r&&v.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Te,alphaHash:he,combine:v.combine,mapUv:Re&&_(v.map.channel),aoMapUv:Be&&_(v.aoMap.channel),lightMapUv:Ce&&_(v.lightMap.channel),bumpMapUv:ge&&_(v.bumpMap.channel),normalMapUv:oe&&_(v.normalMap.channel),displacementMapUv:Se&&_(v.displacementMap.channel),emissiveMapUv:de&&_(v.emissiveMap.channel),metalnessMapUv:De&&_(v.metalnessMap.channel),roughnessMapUv:qe&&_(v.roughnessMap.channel),anisotropyMapUv:D&&_(v.anisotropyMap.channel),clearcoatMapUv:ie&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(v.sheenRoughnessMap.channel),specularMapUv:Oe&&_(v.specularMap.channel),specularColorMapUv:Le&&_(v.specularColorMap.channel),specularIntensityMapUv:Ye&&_(v.specularIntensityMap.channel),transmissionMapUv:W&&_(v.transmissionMap.channel),thicknessMapUv:Ee&&_(v.thicknessMap.channel),alphaMapUv:Fe&&_(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(oe||ze),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Re||Fe),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ue,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:et,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ve&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&v.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const w in v.defines)T.push(w),T.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(E(T,v),M(T,v),T.push(e.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function E(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function M(v,T){s.disableAll(),T.supportsVertexTextures&&s.enable(0),T.instancing&&s.enable(1),T.instancingColor&&s.enable(2),T.instancingMorph&&s.enable(3),T.matcap&&s.enable(4),T.envMap&&s.enable(5),T.normalMapObjectSpace&&s.enable(6),T.normalMapTangentSpace&&s.enable(7),T.clearcoat&&s.enable(8),T.iridescence&&s.enable(9),T.alphaTest&&s.enable(10),T.vertexColors&&s.enable(11),T.vertexAlphas&&s.enable(12),T.vertexUv1s&&s.enable(13),T.vertexUv2s&&s.enable(14),T.vertexUv3s&&s.enable(15),T.vertexTangents&&s.enable(16),T.anisotropy&&s.enable(17),T.alphaHash&&s.enable(18),T.batching&&s.enable(19),T.dispersion&&s.enable(20),T.batchingColor&&s.enable(21),T.gradientMap&&s.enable(22),v.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),v.push(s.mask)}function S(v){const T=g[v.type];let w;if(T){const L=Dn[T];w=rc.clone(L.uniforms)}else w=v.uniforms;return w}function x(v,T){let w;for(let L=0,I=u.length;L<I;L++){const N=u[L];if(N.cacheKey===T){w=N,++w.usedTimes;break}}return w===void 0&&(w=new kp(e,T,v,o),u.push(w)),w}function b(v){if(--v.usedTimes===0){const T=u.indexOf(v);u[T]=u[u.length-1],u.pop(),v.destroy()}}function A(v){l.remove(v)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:x,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:R}}function Xp(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function r(a,s,l){e.get(a)[s]=l}function o(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:o}}function $p(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ys(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ks(){const e=[];let t=0;const n=[],i=[],r=[];function o(){t=0,n.length=0,i.length=0,r.length=0}function a(d,f,h,g,_,m){let p=e[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},e[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function s(d,f,h,g,_,m){const p=a(d,f,h,g,_,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):n.push(p)}function l(d,f,h,g,_,m){const p=a(d,f,h,g,_,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):n.unshift(p)}function c(d,f){n.length>1&&n.sort(d||$p),i.length>1&&i.sort(f||Ys),r.length>1&&r.sort(f||Ys)}function u(){for(let d=t,f=e.length;d<f;d++){const h=e[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:s,unshift:l,finish:u,sort:c}}function Yp(){let e=new WeakMap;function t(i,r){const o=e.get(i);let a;return o===void 0?(a=new Ks,e.set(i,[a])):r>=o.length?(a=new Ks,o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kp(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new ye,color:new it};break;case"SpotLight":n={position:new ye,direction:new ye,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ye,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ye,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return e[t.id]=n,n}}}function Zp(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let jp=0;function qp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Jp(e){const t=new Kp,n=Zp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ye);const r=new ye,o=new Mn,a=new Mn;function s(c){let u=0,d=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,E=0,M=0,S=0,x=0,b=0,A=0;c.sort(qp);for(let v=0,T=c.length;v<T;v++){const w=c[v],L=w.color,I=w.intensity,N=w.distance,H=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=L.r*I,d+=L.g*I,f+=L.b*I;else if(w.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(w.sh.coefficients[U],I);A++}else if(w.isDirectionalLight){const U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const O=w.shadow,k=n.get(w);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[h]=k,i.directionalShadowMap[h]=H,i.directionalShadowMatrix[h]=w.shadow.matrix,E++}i.directional[h]=U,h++}else if(w.isSpotLight){const U=t.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(L).multiplyScalar(I),U.distance=N,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,i.spot[_]=U;const O=w.shadow;if(w.map&&(i.spotLightMap[x]=w.map,x++,O.updateMatrices(w),w.castShadow&&b++),i.spotLightMatrix[_]=O.matrix,w.castShadow){const k=n.get(w);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=H,S++}_++}else if(w.isRectAreaLight){const U=t.get(w);U.color.copy(L).multiplyScalar(I),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=U,m++}else if(w.isPointLight){const U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){const O=w.shadow,k=n.get(w);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=w.shadow.matrix,M++}i.point[g]=U,g++}else if(w.isHemisphereLight){const U=t.get(w);U.skyColor.copy(w.color).multiplyScalar(I),U.groundColor.copy(w.groundColor).multiplyScalar(I),i.hemi[p]=U,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==S||R.numSpotMaps!==x||R.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,R.directionalLength=h,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=S,R.numSpotMaps=x,R.numLightProbes=A,i.version=jp++)}function l(c,u){let d=0,f=0,h=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const M=c[p];if(M.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(M.isSpotLight){const S=i.spot[h];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:s,setupView:l,state:i}}function Zs(e){const t=new Jp(e),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function s(){t.setup(n)}function l(u){t.setupView(n,u)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function Qp(e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let s;return a===void 0?(s=new Zs(e),t.set(r,[s])):o>=a.length?(s=new Zs(e),a.push(s)):s=a[o],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const em=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function nm(e,t,n){let i=new Xl;const r=new Kt,o=new Kt,a=new ln,s=new $0({depthPacking:Y0}),l=new K0,c={},u=n.maxTextureSize,d={[Ui]:fn,[fn]:Ui,[In]:In},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:em,fragmentShader:tm}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new Qi;g.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(b,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const v=e.getRenderTarget(),T=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),L=e.state;L.setBlending(wi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Yn&&this.type===Yn,N=p===Yn&&this.type!==Yn;for(let H=0,U=b.length;H<U;H++){const O=b[H],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const $=k.getFrameExtents();if(r.multiply($),o.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/$.x),r.x=o.x*$.x,k.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/$.y),r.y=o.y*$.y,k.mapSize.y=o.y)),k.map===null||I===!0||N===!0){const ne=this.type!==Yn?{minFilter:pr,magFilter:pr}:{};k.map!==null&&k.map.dispose(),k.map=new fi(r.x,r.y,ne),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();const Q=k.getViewportCount();for(let ne=0;ne<Q;ne++){const ue=k.getViewport(ne);a.set(o.x*ue.x,o.y*ue.y,o.x*ue.z,o.y*ue.w),L.viewport(a),k.updateMatrices(O,ne),i=k.getFrustum(),S(A,R,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Yn&&E(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(v,T,w)};function E(b,A){const R=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new fi(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(A,null,R,f,_,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(A,null,R,h,_,null)}function M(b,A,R,v){let T=null;const w=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)T=w;else if(T=R.isPointLight===!0?l:s,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=T.uuid,I=A.uuid;let N=c[L];N===void 0&&(N={},c[L]=N);let H=N[I];H===void 0&&(H=T.clone(),N[I]=H,A.addEventListener("dispose",x)),T=H}if(T.visible=A.visible,T.wireframe=A.wireframe,v===Yn?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:d[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=e.properties.get(T);L.light=R}return T}function S(b,A,R,v,T){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Yn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const I=t.update(b),N=b.material;if(Array.isArray(N)){const H=I.groups;for(let U=0,O=H.length;U<O;U++){const k=H[U],$=N[k.materialIndex];if($&&$.visible){const Q=M(b,$,v,T);b.onBeforeShadow(e,b,A,R,I,Q,k),e.renderBufferDirect(R,null,I,Q,b,k),b.onAfterShadow(e,b,A,R,I,Q,k)}}}else if(N.visible){const H=M(b,N,v,T);b.onBeforeShadow(e,b,A,R,I,H,null),e.renderBufferDirect(R,null,I,H,b,null),b.onAfterShadow(e,b,A,R,I,H,null)}}const L=b.children;for(let I=0,N=L.length;I<N;I++)S(L[I],A,R,v,T)}function x(b){b.target.removeEventListener("dispose",x);for(const R in c){const v=c[R],T=b.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}const im={[Zo]:Ko,[Yo]:Wo,[$o]:Vo,[eo]:Xo,[Ko]:Zo,[Wo]:Yo,[Vo]:$o,[Xo]:eo};function rm(e,t){function n(){let W=!1;const Ee=new ln;let xe=null;const Fe=new ln(0,0,0,0);return{setMask:function(Te){xe!==Te&&!W&&(e.colorMask(Te,Te,Te,Te),xe=Te)},setLocked:function(Te){W=Te},setClear:function(Te,he,Ve,et,Et){Et===!0&&(Te*=et,he*=et,Ve*=et),Ee.set(Te,he,Ve,et),Fe.equals(Ee)===!1&&(e.clearColor(Te,he,Ve,et),Fe.copy(Ee))},reset:function(){W=!1,xe=null,Fe.set(-1,0,0,0)}}}function i(){let W=!1,Ee=!1,xe=null,Fe=null,Te=null;return{setReversed:function(he){if(Ee!==he){const Ve=t.get("EXT_clip_control");he?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Ee=he;const et=Te;Te=null,this.setClear(et)}},getReversed:function(){return Ee},setTest:function(he){he?z(e.DEPTH_TEST):J(e.DEPTH_TEST)},setMask:function(he){xe!==he&&!W&&(e.depthMask(he),xe=he)},setFunc:function(he){if(Ee&&(he=im[he]),Fe!==he){switch(he){case Zo:e.depthFunc(e.NEVER);break;case Ko:e.depthFunc(e.ALWAYS);break;case Yo:e.depthFunc(e.LESS);break;case eo:e.depthFunc(e.LEQUAL);break;case $o:e.depthFunc(e.EQUAL);break;case Xo:e.depthFunc(e.GEQUAL);break;case Wo:e.depthFunc(e.GREATER);break;case Vo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Fe=he}},setLocked:function(he){W=he},setClear:function(he){Te!==he&&(Ee&&(he=1-he),e.clearDepth(he),Te=he)},reset:function(){W=!1,xe=null,Fe=null,Te=null,Ee=!1}}}function r(){let W=!1,Ee=null,xe=null,Fe=null,Te=null,he=null,Ve=null,et=null,Et=null;return{setTest:function(ht){W||(ht?z(e.STENCIL_TEST):J(e.STENCIL_TEST))},setMask:function(ht){Ee!==ht&&!W&&(e.stencilMask(ht),Ee=ht)},setFunc:function(ht,zn,Un){(xe!==ht||Fe!==zn||Te!==Un)&&(e.stencilFunc(ht,zn,Un),xe=ht,Fe=zn,Te=Un)},setOp:function(ht,zn,Un){(he!==ht||Ve!==zn||et!==Un)&&(e.stencilOp(ht,zn,Un),he=ht,Ve=zn,et=Un)},setLocked:function(ht){W=ht},setClear:function(ht){Et!==ht&&(e.clearStencil(ht),Et=ht)},reset:function(){W=!1,Ee=null,xe=null,Fe=null,Te=null,he=null,Ve=null,et=null,Et=null}}}const o=new n,a=new i,s=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,h=[],g=null,_=!1,m=null,p=null,E=null,M=null,S=null,x=null,b=null,A=new it(0,0,0),R=0,v=!1,T=null,w=null,L=null,I=null,N=null;const H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,O=0;const k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=O>=2);let $=null,Q={};const ne=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),me=new ln().fromArray(ne),le=new ln().fromArray(ue);function V(W,Ee,xe,Fe){const Te=new Uint8Array(4),he=e.createTexture();e.bindTexture(W,he),e.texParameteri(W,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(W,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ve=0;Ve<xe;Ve++)W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?e.texImage3D(Ee,0,e.RGBA,1,1,Fe,0,e.RGBA,e.UNSIGNED_BYTE,Te):e.texImage2D(Ee+Ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return he}const B={};B[e.TEXTURE_2D]=V(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=V(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=V(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=V(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),z(e.DEPTH_TEST),a.setFunc(eo),ge(!1),oe(ps),z(e.CULL_FACE),Be(wi);function z(W){u[W]!==!0&&(e.enable(W),u[W]=!0)}function J(W){u[W]!==!1&&(e.disable(W),u[W]=!1)}function ce(W,Ee){return d[W]!==Ee?(e.bindFramebuffer(W,Ee),d[W]=Ee,W===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=Ee),W===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=Ee),!0):!1}function ee(W,Ee){let xe=h,Fe=!1;if(W){xe=f.get(Ee),xe===void 0&&(xe=[],f.set(Ee,xe));const Te=W.textures;if(xe.length!==Te.length||xe[0]!==e.COLOR_ATTACHMENT0){for(let he=0,Ve=Te.length;he<Ve;he++)xe[he]=e.COLOR_ATTACHMENT0+he;xe.length=Te.length,Fe=!0}}else xe[0]!==e.BACK&&(xe[0]=e.BACK,Fe=!0);Fe&&e.drawBuffers(xe)}function Re(W){return g!==W?(e.useProgram(W),g=W,!0):!1}const Ie={[ir]:e.FUNC_ADD,[v0]:e.FUNC_SUBTRACT,[_0]:e.FUNC_REVERSE_SUBTRACT};Ie[Af]=e.MIN,Ie[wf]=e.MAX;const F={[D0]:e.ZERO,[U0]:e.ONE,[P0]:e.SRC_COLOR,[L0]:e.SRC_ALPHA,[C0]:e.SRC_ALPHA_SATURATE,[y0]:e.DST_COLOR,[R0]:e.DST_ALPHA,[w0]:e.ONE_MINUS_SRC_COLOR,[A0]:e.ONE_MINUS_SRC_ALPHA,[b0]:e.ONE_MINUS_DST_COLOR,[x0]:e.ONE_MINUS_DST_ALPHA,[T0]:e.CONSTANT_COLOR,[M0]:e.ONE_MINUS_CONSTANT_COLOR,[S0]:e.CONSTANT_ALPHA,[E0]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(W,Ee,xe,Fe,Te,he,Ve,et,Et,ht){if(W===wi){_===!0&&(J(e.BLEND),_=!1);return}if(_===!1&&(z(e.BLEND),_=!0),W!==of){if(W!==m||ht!==v){if((p!==ir||S!==ir)&&(e.blendEquation(e.FUNC_ADD),p=ir,S=ir),ht)switch(W){case $r:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _s:e.blendFunc(e.ONE,e.ONE);break;case gs:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ms:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case $r:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _s:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case gs:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ms:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}E=null,M=null,x=null,b=null,A.set(0,0,0),R=0,m=W,v=ht}return}Te=Te||Ee,he=he||xe,Ve=Ve||Fe,(Ee!==p||Te!==S)&&(e.blendEquationSeparate(Ie[Ee],Ie[Te]),p=Ee,S=Te),(xe!==E||Fe!==M||he!==x||Ve!==b)&&(e.blendFuncSeparate(F[xe],F[Fe],F[he],F[Ve]),E=xe,M=Fe,x=he,b=Ve),(et.equals(A)===!1||Et!==R)&&(e.blendColor(et.r,et.g,et.b,Et),A.copy(et),R=Et),m=W,v=!1}function Ce(W,Ee){W.side===In?J(e.CULL_FACE):z(e.CULL_FACE);let xe=W.side===fn;Ee&&(xe=!xe),ge(xe),W.blending===$r&&W.transparent===!1?Be(wi):Be(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),o.setMask(W.colorWrite);const Fe=W.stencilWrite;s.setTest(Fe),Fe&&(s.setMask(W.stencilWriteMask),s.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),s.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),de(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):J(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(W){T!==W&&(W?e.frontFace(e.CW):e.frontFace(e.CCW),T=W)}function oe(W){W!==nf?(z(e.CULL_FACE),W!==w&&(W===ps?e.cullFace(e.BACK):W===rf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):J(e.CULL_FACE),w=W}function Se(W){W!==L&&(U&&e.lineWidth(W),L=W)}function de(W,Ee,xe){W?(z(e.POLYGON_OFFSET_FILL),(I!==Ee||N!==xe)&&(e.polygonOffset(Ee,xe),I=Ee,N=xe)):J(e.POLYGON_OFFSET_FILL)}function De(W){W?z(e.SCISSOR_TEST):J(e.SCISSOR_TEST)}function qe(W){W===void 0&&(W=e.TEXTURE0+H-1),$!==W&&(e.activeTexture(W),$=W)}function ze(W,Ee,xe){xe===void 0&&($===null?xe=e.TEXTURE0+H-1:xe=$);let Fe=Q[xe];Fe===void 0&&(Fe={type:void 0,texture:void 0},Q[xe]=Fe),(Fe.type!==W||Fe.texture!==Ee)&&($!==xe&&(e.activeTexture(xe),$=xe),e.bindTexture(W,Ee||B[W]),Fe.type=W,Fe.texture=Ee)}function C(){const W=Q[$];W!==void 0&&W.type!==void 0&&(e.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function y(){try{e.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function X(){try{e.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{e.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{e.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function D(){try{e.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{e.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{e.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{e.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{e.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{e.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(W){me.equals(W)===!1&&(e.scissor(W.x,W.y,W.z,W.w),me.copy(W))}function ke(W){le.equals(W)===!1&&(e.viewport(W.x,W.y,W.z,W.w),le.copy(W))}function Oe(W,Ee){let xe=c.get(Ee);xe===void 0&&(xe=new WeakMap,c.set(Ee,xe));let Fe=xe.get(W);Fe===void 0&&(Fe=e.getUniformBlockIndex(Ee,W.name),xe.set(W,Fe))}function Le(W,Ee){const Fe=c.get(Ee).get(W);l.get(Ee)!==Fe&&(e.uniformBlockBinding(Ee,Fe,W.__bindingPointIndex),l.set(Ee,Fe))}function Ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},$=null,Q={},d={},f=new WeakMap,h=[],g=null,_=!1,m=null,p=null,E=null,M=null,S=null,x=null,b=null,A=new it(0,0,0),R=0,v=!1,T=null,w=null,L=null,I=null,N=null,me.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:z,disable:J,bindFramebuffer:ce,drawBuffers:ee,useProgram:Re,setBlending:Be,setMaterial:Ce,setFlipSided:ge,setCullFace:oe,setLineWidth:Se,setPolygonOffset:de,setScissorTest:De,activeTexture:qe,bindTexture:ze,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:X,texImage2D:Me,texImage3D:fe,updateUBOMapping:Oe,uniformBlockBinding:Le,texStorage2D:ae,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:q,compressedTexSubImage2D:D,compressedTexSubImage3D:ie,scissor:pe,viewport:ke,reset:Ye}}function om(e,t,n,i,r,o,a){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,u=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return h?new OffscreenCanvas(C,y):Mf("canvas")}function _(C,y,X){let Z=1;const q=ze(C);if((q.width>X||q.height>X)&&(Z=X/Math.max(q.width,q.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const D=Math.floor(Z*q.width),ie=Math.floor(Z*q.height);d===void 0&&(d=g(D,ie));const ae=y?g(D,ie):d;return ae.width=D,ae.height=ie,ae.getContext("2d").drawImage(C,0,0,D,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+D+"x"+ie+")."),ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){e.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(C,y,X,Z,q=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let D=y;if(y===e.RED&&(X===e.FLOAT&&(D=e.R32F),X===e.HALF_FLOAT&&(D=e.R16F),X===e.UNSIGNED_BYTE&&(D=e.R8)),y===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(D=e.R8UI),X===e.UNSIGNED_SHORT&&(D=e.R16UI),X===e.UNSIGNED_INT&&(D=e.R32UI),X===e.BYTE&&(D=e.R8I),X===e.SHORT&&(D=e.R16I),X===e.INT&&(D=e.R32I)),y===e.RG&&(X===e.FLOAT&&(D=e.RG32F),X===e.HALF_FLOAT&&(D=e.RG16F),X===e.UNSIGNED_BYTE&&(D=e.RG8)),y===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(D=e.RG8UI),X===e.UNSIGNED_SHORT&&(D=e.RG16UI),X===e.UNSIGNED_INT&&(D=e.RG32UI),X===e.BYTE&&(D=e.RG8I),X===e.SHORT&&(D=e.RG16I),X===e.INT&&(D=e.RG32I)),y===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(D=e.RGB8UI),X===e.UNSIGNED_SHORT&&(D=e.RGB16UI),X===e.UNSIGNED_INT&&(D=e.RGB32UI),X===e.BYTE&&(D=e.RGB8I),X===e.SHORT&&(D=e.RGB16I),X===e.INT&&(D=e.RGB32I)),y===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(D=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(D=e.RGBA16UI),X===e.UNSIGNED_INT&&(D=e.RGBA32UI),X===e.BYTE&&(D=e.RGBA8I),X===e.SHORT&&(D=e.RGBA16I),X===e.INT&&(D=e.RGBA32I)),y===e.RGB&&(X===e.UNSIGNED_INT_5_9_9_9_REV&&(D=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(D=e.R11F_G11F_B10F)),y===e.RGBA){const ie=q?lc:yt.getTransfer(Z);X===e.FLOAT&&(D=e.RGBA32F),X===e.HALF_FLOAT&&(D=e.RGBA16F),X===e.UNSIGNED_BYTE&&(D=ie===Mt?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT_4_4_4_4&&(D=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(D=e.RGB5_A1)}return(D===e.R16F||D===e.R32F||D===e.RG16F||D===e.RG32F||D===e.RGBA16F||D===e.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function S(C,y){let X;return C?y===null||y===Mr||y===Sr?X=e.DEPTH24_STENCIL8:y===Ti?X=e.DEPTH32F_STENCIL8:y===to&&(X=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mr||y===Sr?X=e.DEPTH_COMPONENT24:y===Ti?X=e.DEPTH_COMPONENT32F:y===to&&(X=e.DEPTH_COMPONENT16),X}function x(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==pr&&C.minFilter!==Mi?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function b(C){const y=C.target;y.removeEventListener("dispose",b),R(y),y.isVideoTexture&&u.delete(y)}function A(C){const y=C.target;y.removeEventListener("dispose",A),T(y)}function R(C){const y=i.get(C);if(y.__webglInit===void 0)return;const X=C.source,Z=f.get(X);if(Z){const q=Z[y.__cacheKey];q.usedTimes--,q.usedTimes===0&&v(C),Object.keys(Z).length===0&&f.delete(X)}i.remove(C)}function v(C){const y=i.get(C);e.deleteTexture(y.__webglTexture);const X=C.source,Z=f.get(X);delete Z[y.__cacheKey],a.memory.textures--}function T(C){const y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let q=0;q<y.__webglFramebuffer[Z].length;q++)e.deleteFramebuffer(y.__webglFramebuffer[Z][q]);else e.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)e.deleteFramebuffer(y.__webglFramebuffer[Z]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const X=C.textures;for(let Z=0,q=X.length;Z<q;Z++){const D=i.get(X[Z]);D.__webglTexture&&(e.deleteTexture(D.__webglTexture),a.memory.textures--),i.remove(X[Z])}i.remove(C)}let w=0;function L(){w=0}function I(){const C=w;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),w+=1,C}function N(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function H(C,y){const X=i.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(X,C,y);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+y)}function U(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){B(X,C,y);return}n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+y)}function O(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){B(X,C,y);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+y)}function k(C,y){const X=i.get(C);if(C.version>0&&X.__version!==C.version){z(X,C,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+y)}const $={[O0]:e.REPEAT,[N0]:e.CLAMP_TO_EDGE,[I0]:e.MIRRORED_REPEAT},Q={[pr]:e.NEAREST,[F0]:e.NEAREST_MIPMAP_NEAREST,[Ur]:e.NEAREST_MIPMAP_LINEAR,[Mi]:e.LINEAR,[Eo]:e.LINEAR_MIPMAP_NEAREST,[ki]:e.LINEAR_MIPMAP_LINEAR},ne={[W0]:e.NEVER,[V0]:e.ALWAYS,[G0]:e.LESS,[$l]:e.LEQUAL,[z0]:e.EQUAL,[k0]:e.GEQUAL,[H0]:e.GREATER,[B0]:e.NOTEQUAL};function ue(C,y){if(y.type===Ti&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Mi||y.magFilter===Eo||y.magFilter===Ur||y.magFilter===ki||y.minFilter===Mi||y.minFilter===Eo||y.minFilter===Ur||y.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,$[y.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,$[y.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,$[y.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Q[y.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Q[y.minFilter]),y.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ne[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pr||y.minFilter!==Ur&&y.minFilter!==ki||y.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function me(C,y){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",b));const Z=y.source;let q=f.get(Z);q===void 0&&(q={},f.set(Z,q));const D=N(y);if(D!==C.__cacheKey){q[D]===void 0&&(q[D]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,X=!0),q[D].usedTimes++;const ie=q[C.__cacheKey];ie!==void 0&&(q[C.__cacheKey].usedTimes--,ie.usedTimes===0&&v(y)),C.__cacheKey=D,C.__webglTexture=q[D].texture}return X}function le(C,y,X){return Math.floor(Math.floor(C/X)/y)}function V(C,y,X,Z){const D=C.updateRanges;if(D.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,X,Z,y.data);else{D.sort((fe,pe)=>fe.start-pe.start);let ie=0;for(let fe=1;fe<D.length;fe++){const pe=D[ie],ke=D[fe],Oe=pe.start+pe.count,Le=le(ke.start,y.width,4),Ye=le(pe.start,y.width,4);ke.start<=Oe+1&&Le===Ye&&le(ke.start+ke.count-1,y.width,4)===Le?pe.count=Math.max(pe.count,ke.start+ke.count-pe.start):(++ie,D[ie]=ke)}D.length=ie+1;const ae=e.getParameter(e.UNPACK_ROW_LENGTH),Ae=e.getParameter(e.UNPACK_SKIP_PIXELS),Me=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let fe=0,pe=D.length;fe<pe;fe++){const ke=D[fe],Oe=Math.floor(ke.start/4),Le=Math.ceil(ke.count/4),Ye=Oe%y.width,W=Math.floor(Oe/y.width),Ee=Le,xe=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ye),e.pixelStorei(e.UNPACK_SKIP_ROWS,W),n.texSubImage2D(e.TEXTURE_2D,0,Ye,W,Ee,xe,X,Z,y.data)}C.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ae),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ae),e.pixelStorei(e.UNPACK_SKIP_ROWS,Me)}}function B(C,y,X){let Z=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=e.TEXTURE_3D);const q=me(C,y),D=y.source;n.bindTexture(Z,C.__webglTexture,e.TEXTURE0+X);const ie=i.get(D);if(D.version!==ie.__version||q===!0){n.activeTexture(e.TEXTURE0+X);const ae=yt.getPrimaries(yt.workingColorSpace),Ae=y.colorSpace===Bi?null:yt.getPrimaries(y.colorSpace),Me=y.colorSpace===Bi||ae===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let fe=_(y.image,!1,r.maxTextureSize);fe=qe(y,fe);const pe=o.convert(y.format,y.colorSpace),ke=o.convert(y.type);let Oe=M(y.internalFormat,pe,ke,y.colorSpace,y.isVideoTexture);ue(Z,y);let Le;const Ye=y.mipmaps,W=y.isVideoTexture!==!0,Ee=ie.__version===void 0||q===!0,xe=D.dataReady,Fe=x(y,fe);if(y.isDepthTexture)Oe=S(y.format===Qr,y.type),Ee&&(W?n.texStorage2D(e.TEXTURE_2D,1,Oe,fe.width,fe.height):n.texImage2D(e.TEXTURE_2D,0,Oe,fe.width,fe.height,0,pe,ke,null));else if(y.isDataTexture)if(Ye.length>0){W&&Ee&&n.texStorage2D(e.TEXTURE_2D,Fe,Oe,Ye[0].width,Ye[0].height);for(let Te=0,he=Ye.length;Te<he;Te++)Le=Ye[Te],W?xe&&n.texSubImage2D(e.TEXTURE_2D,Te,0,0,Le.width,Le.height,pe,ke,Le.data):n.texImage2D(e.TEXTURE_2D,Te,Oe,Le.width,Le.height,0,pe,ke,Le.data);y.generateMipmaps=!1}else W?(Ee&&n.texStorage2D(e.TEXTURE_2D,Fe,Oe,fe.width,fe.height),xe&&V(y,fe,pe,ke)):n.texImage2D(e.TEXTURE_2D,0,Oe,fe.width,fe.height,0,pe,ke,fe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){W&&Ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Oe,Ye[0].width,Ye[0].height,fe.depth);for(let Te=0,he=Ye.length;Te<he;Te++)if(Le=Ye[Te],y.format!==jn)if(pe!==null)if(W){if(xe)if(y.layerUpdates.size>0){const Ve=Es(Le.width,Le.height,y.format,y.type);for(const et of y.layerUpdates){const Et=Le.data.subarray(et*Ve/Le.data.BYTES_PER_ELEMENT,(et+1)*Ve/Le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Te,0,0,et,Le.width,Le.height,1,pe,Et)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Te,0,0,0,Le.width,Le.height,fe.depth,pe,Le.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Te,Oe,Le.width,Le.height,fe.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?xe&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Te,0,0,0,Le.width,Le.height,fe.depth,pe,ke,Le.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Te,Oe,Le.width,Le.height,fe.depth,0,pe,ke,Le.data)}else{W&&Ee&&n.texStorage2D(e.TEXTURE_2D,Fe,Oe,Ye[0].width,Ye[0].height);for(let Te=0,he=Ye.length;Te<he;Te++)Le=Ye[Te],y.format!==jn?pe!==null?W?xe&&n.compressedTexSubImage2D(e.TEXTURE_2D,Te,0,0,Le.width,Le.height,pe,Le.data):n.compressedTexImage2D(e.TEXTURE_2D,Te,Oe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?xe&&n.texSubImage2D(e.TEXTURE_2D,Te,0,0,Le.width,Le.height,pe,ke,Le.data):n.texImage2D(e.TEXTURE_2D,Te,Oe,Le.width,Le.height,0,pe,ke,Le.data)}else if(y.isDataArrayTexture)if(W){if(Ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Oe,fe.width,fe.height,fe.depth),xe)if(y.layerUpdates.size>0){const Te=Es(fe.width,fe.height,y.format,y.type);for(const he of y.layerUpdates){const Ve=fe.data.subarray(he*Te/fe.data.BYTES_PER_ELEMENT,(he+1)*Te/fe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,he,fe.width,fe.height,1,pe,ke,Ve)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,pe,ke,fe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Oe,fe.width,fe.height,fe.depth,0,pe,ke,fe.data);else if(y.isData3DTexture)W?(Ee&&n.texStorage3D(e.TEXTURE_3D,Fe,Oe,fe.width,fe.height,fe.depth),xe&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,pe,ke,fe.data)):n.texImage3D(e.TEXTURE_3D,0,Oe,fe.width,fe.height,fe.depth,0,pe,ke,fe.data);else if(y.isFramebufferTexture){if(Ee)if(W)n.texStorage2D(e.TEXTURE_2D,Fe,Oe,fe.width,fe.height);else{let Te=fe.width,he=fe.height;for(let Ve=0;Ve<Fe;Ve++)n.texImage2D(e.TEXTURE_2D,Ve,Oe,Te,he,0,pe,ke,null),Te>>=1,he>>=1}}else if(Ye.length>0){if(W&&Ee){const Te=ze(Ye[0]);n.texStorage2D(e.TEXTURE_2D,Fe,Oe,Te.width,Te.height)}for(let Te=0,he=Ye.length;Te<he;Te++)Le=Ye[Te],W?xe&&n.texSubImage2D(e.TEXTURE_2D,Te,0,0,pe,ke,Le):n.texImage2D(e.TEXTURE_2D,Te,Oe,pe,ke,Le);y.generateMipmaps=!1}else if(W){if(Ee){const Te=ze(fe);n.texStorage2D(e.TEXTURE_2D,Fe,Oe,Te.width,Te.height)}xe&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,ke,fe)}else n.texImage2D(e.TEXTURE_2D,0,Oe,pe,ke,fe);m(y)&&p(Z),ie.__version=D.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function z(C,y,X){if(y.image.length!==6)return;const Z=me(C,y),q=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+X);const D=i.get(q);if(q.version!==D.__version||Z===!0){n.activeTexture(e.TEXTURE0+X);const ie=yt.getPrimaries(yt.workingColorSpace),ae=y.colorSpace===Bi?null:yt.getPrimaries(y.colorSpace),Ae=y.colorSpace===Bi||ie===ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Me=y.isCompressedTexture||y.image[0].isCompressedTexture,fe=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let he=0;he<6;he++)!Me&&!fe?pe[he]=_(y.image[he],!0,r.maxCubemapSize):pe[he]=fe?y.image[he].image:y.image[he],pe[he]=qe(y,pe[he]);const ke=pe[0],Oe=o.convert(y.format,y.colorSpace),Le=o.convert(y.type),Ye=M(y.internalFormat,Oe,Le,y.colorSpace),W=y.isVideoTexture!==!0,Ee=D.__version===void 0||Z===!0,xe=q.dataReady;let Fe=x(y,ke);ue(e.TEXTURE_CUBE_MAP,y);let Te;if(Me){W&&Ee&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Fe,Ye,ke.width,ke.height);for(let he=0;he<6;he++){Te=pe[he].mipmaps;for(let Ve=0;Ve<Te.length;Ve++){const et=Te[Ve];y.format!==jn?Oe!==null?W?xe&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,et.width,et.height,Oe,et.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,Ye,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?xe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,et.width,et.height,Oe,Le,et.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,Ye,et.width,et.height,0,Oe,Le,et.data)}}}else{if(Te=y.mipmaps,W&&Ee){Te.length>0&&Fe++;const he=ze(pe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Fe,Ye,he.width,he.height)}for(let he=0;he<6;he++)if(fe){W?xe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,pe[he].width,pe[he].height,Oe,Le,pe[he].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,pe[he].width,pe[he].height,0,Oe,Le,pe[he].data);for(let Ve=0;Ve<Te.length;Ve++){const Et=Te[Ve].image[he].image;W?xe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,Et.width,Et.height,Oe,Le,Et.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,Ye,Et.width,Et.height,0,Oe,Le,Et.data)}}else{W?xe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Oe,Le,pe[he]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,Oe,Le,pe[he]);for(let Ve=0;Ve<Te.length;Ve++){const et=Te[Ve];W?xe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,Oe,Le,et.image[he]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,Ye,Oe,Le,et.image[he])}}}m(y)&&p(e.TEXTURE_CUBE_MAP),D.__version=q.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function J(C,y,X,Z,q,D){const ie=o.convert(X.format,X.colorSpace),ae=o.convert(X.type),Ae=M(X.internalFormat,ie,ae,X.colorSpace),Me=i.get(y),fe=i.get(X);if(fe.__renderTarget=y,!Me.__hasExternalTextures){const pe=Math.max(1,y.width>>D),ke=Math.max(1,y.height>>D);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?n.texImage3D(q,D,Ae,pe,ke,y.depth,0,ie,ae,null):n.texImage2D(q,D,Ae,pe,ke,0,ie,ae,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),de(y)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,q,fe.__webglTexture,0,Se(y)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,q,fe.__webglTexture,D),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(C,y,X){if(e.bindRenderbuffer(e.RENDERBUFFER,C),y.depthBuffer){const Z=y.depthTexture,q=Z&&Z.isDepthTexture?Z.type:null,D=S(y.stencilBuffer,q),ie=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=Se(y);de(y)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae,D,y.width,y.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,D,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,D,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,C)}else{const Z=y.textures;for(let q=0;q<Z.length;q++){const D=Z[q],ie=o.convert(D.format,D.colorSpace),ae=o.convert(D.type),Ae=M(D.internalFormat,ie,ae,D.colorSpace),Me=Se(y);X&&de(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,Ae,y.width,y.height):de(y)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,Ae,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Ae,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const q=Z.__webglTexture,D=Se(y);if(y.depthTexture.format===da)de(y)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,q,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,q,0);else if(y.depthTexture.format===Qr)de(y)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,q,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Re(C){const y=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){const q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",q)};Z.addEventListener("dispose",q),y.__depthDisposeCallback=q}y.__boundDepthTexture=Z}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const Z=C.texture.mipmaps;Z&&Z.length>0?ee(y.__webglFramebuffer[0],C):ee(y.__webglFramebuffer,C)}else if(X){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=e.createRenderbuffer(),ce(y.__webglDepthbuffer[Z],C,!1);else{const q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,D=y.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,D),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,D)}}else{const Z=C.texture.mipmaps;if(Z&&Z.length>0?n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),ce(y.__webglDepthbuffer,C,!1);else{const q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,D=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,D),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,D)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(C,y,X){const Z=i.get(C);y!==void 0&&J(Z.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&Re(C)}function F(C){const y=C.texture,X=i.get(C),Z=i.get(y);C.addEventListener("dispose",A);const q=C.textures,D=C.isWebGLCubeRenderTarget===!0,ie=q.length>1;if(ie||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=y.version,a.memory.textures++),D){X.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[ae]=[];for(let Ae=0;Ae<y.mipmaps.length;Ae++)X.__webglFramebuffer[ae][Ae]=e.createFramebuffer()}else X.__webglFramebuffer[ae]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)X.__webglFramebuffer[ae]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(ie)for(let ae=0,Ae=q.length;ae<Ae;ae++){const Me=i.get(q[ae]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&de(C)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ae=0;ae<q.length;ae++){const Ae=q[ae];X.__webglColorRenderbuffer[ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[ae]);const Me=o.convert(Ae.format,Ae.colorSpace),fe=o.convert(Ae.type),pe=M(Ae.internalFormat,Me,fe,Ae.colorSpace,C.isXRRenderTarget===!0),ke=Se(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ke,pe,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,X.__webglColorRenderbuffer[ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(X.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(D){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),ue(e.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)J(X.__webglFramebuffer[ae][Ae],C,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae);else J(X.__webglFramebuffer[ae],C,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(y)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ie){for(let ae=0,Ae=q.length;ae<Ae;ae++){const Me=q[ae],fe=i.get(Me);let pe=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pe,fe.__webglTexture),ue(pe,Me),J(X.__webglFramebuffer,C,Me,e.COLOR_ATTACHMENT0+ae,pe,0),m(Me)&&p(pe)}n.unbindTexture()}else{let ae=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ae,Z.__webglTexture),ue(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)J(X.__webglFramebuffer[Ae],C,y,e.COLOR_ATTACHMENT0,ae,Ae);else J(X.__webglFramebuffer,C,y,e.COLOR_ATTACHMENT0,ae,0);m(y)&&p(ae),n.unbindTexture()}C.depthBuffer&&Re(C)}function Be(C){const y=C.textures;for(let X=0,Z=y.length;X<Z;X++){const q=y[X];if(m(q)){const D=E(C),ie=i.get(q).__webglTexture;n.bindTexture(D,ie),p(D),n.unbindTexture()}}}const Ce=[],ge=[];function oe(C){if(C.samples>0){if(de(C)===!1){const y=C.textures,X=C.width,Z=C.height;let q=e.COLOR_BUFFER_BIT;const D=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=i.get(C),ae=y.length>1;if(ae)for(let Me=0;Me<y.length;Me++)n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);const Ae=C.texture.mipmaps;Ae&&Ae.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Me=0;Me<y.length;Me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ie.__webglColorRenderbuffer[Me]);const fe=i.get(y[Me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe,0)}e.blitFramebuffer(0,0,X,Z,0,0,X,Z,q,e.NEAREST),l===!0&&(Ce.length=0,ge.length=0,Ce.push(e.COLOR_ATTACHMENT0+Me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ce.push(D),ge.push(D),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ae)for(let Me=0;Me<y.length;Me++){n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,ie.__webglColorRenderbuffer[Me]);const fe=i.get(y[Me]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,fe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Se(C){return Math.min(r.maxSamples,C.samples)}function de(C){const y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function De(C){const y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function qe(C,y){const X=C.colorSpace,Z=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==fo&&X!==Bi&&(yt.getTransfer(X)===Mt?(Z!==jn||q!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Ie,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=J,this.useMultisampledRTT=de}function am(e,t){function n(i,r=Bi){let o;const a=yt.getTransfer(r);if(i===Pi)return e.UNSIGNED_BYTE;if(i===Kl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Z0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===j0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===q0)return e.BYTE;if(i===J0)return e.SHORT;if(i===to)return e.UNSIGNED_SHORT;if(i===Jl)return e.INT;if(i===Mr)return e.UNSIGNED_INT;if(i===Ti)return e.FLOAT;if(i===wr)return e.HALF_FLOAT;if(i===Q0)return e.ALPHA;if(i===ef)return e.RGB;if(i===jn)return e.RGBA;if(i===da)return e.DEPTH_COMPONENT;if(i===Qr)return e.DEPTH_STENCIL;if(i===Ql)return e.RED;if(i===ec)return e.RED_INTEGER;if(i===tf)return e.RG;if(i===tc)return e.RG_INTEGER;if(i===nc)return e.RGBA_INTEGER;if(i===So||i===Mo||i===To||i===xo)if(a===Mt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===So)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===So)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===za||i===Ga||i===Va)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ka)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===za)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ga)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wa||i===Xa||i===$a)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Wa||i===Xa)return a===Mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===$a)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ya||i===Ka||i===Za||i===ja||i===qa||i===Ja||i===Qa||i===es||i===ts||i===ns||i===is||i===rs||i===os||i===as)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ya)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ka)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Za)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qa)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qa)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===es)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ts)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ns)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===is)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rs)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===os)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===as)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ss||i===ls||i===cs)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ss)return a===Mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ls)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cs)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fs||i===ds||i===us||i===hs)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===fs)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ds)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===us)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hs)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class cm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new jl(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new di({vertexShader:sm,fragmentShader:lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new qn(new ql(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fm extends p0{constructor(t,n){super();const i=this;let r=null,o=1,a=null,s="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null;const _=typeof XRWebGLBinding<"u",m=new cm,p={},E=n.getContextAttributes();let M=null,S=null;const x=[],b=[],A=new Kt;let R=null;const v=new Xr;v.viewport=new ln;const T=new Xr;T.viewport=new ln;const w=[v,T],L=new m0;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let z=x[B];return z===void 0&&(z=new vo,x[B]=z),z.getTargetRaySpace()},this.getControllerGrip=function(B){let z=x[B];return z===void 0&&(z=new vo,x[B]=z),z.getGripSpace()},this.getHand=function(B){let z=x[B];return z===void 0&&(z=new vo,x[B]=z),z.getHandSpace()};function H(B){const z=b.indexOf(B.inputSource);if(z===-1)return;const J=x[z];J!==void 0&&(J.update(B.inputSource,B.frame,c||a),J.dispatchEvent({type:B.type,data:B.inputSource}))}function U(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",O);for(let B=0;B<x.length;B++){const z=b[B];z!==null&&(b[B]=null,x[B].disconnect(z))}I=null,N=null,m.reset();for(const B in p)delete p[B];t.setRenderTarget(M),h=null,f=null,d=null,r=null,S=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){s=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",U),r.addEventListener("inputsourceschange",O),E.xrCompatible!==!0&&await n.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ce=null,ee=null;E.depth&&(ee=E.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=E.stencil?Qr:da,ce=E.stencil?Sr:Mr);const Re={colorFormat:n.RGBA8,depthFormat:ee,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(Re),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new fi(f.textureWidth,f.textureHeight,{format:jn,type:Pi,depthTexture:new ua(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const J={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(r,n,J),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new fi(h.framebufferWidth,h.framebufferHeight,{format:jn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(s),V.setContext(r),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(B){for(let z=0;z<B.removed.length;z++){const J=B.removed[z],ce=b.indexOf(J);ce>=0&&(b[ce]=null,x[ce].disconnect(J))}for(let z=0;z<B.added.length;z++){const J=B.added[z];let ce=b.indexOf(J);if(ce===-1){for(let Re=0;Re<x.length;Re++)if(Re>=b.length){b.push(J),ce=Re;break}else if(b[Re]===null){b[Re]=J,ce=Re;break}if(ce===-1)break}const ee=x[ce];ee&&ee.connect(J)}}const k=new ye,$=new ye;function Q(B,z,J){k.setFromMatrixPosition(z.matrixWorld),$.setFromMatrixPosition(J.matrixWorld);const ce=k.distanceTo($),ee=z.projectionMatrix.elements,Re=J.projectionMatrix.elements,Ie=ee[14]/(ee[10]-1),F=ee[14]/(ee[10]+1),Be=(ee[9]+1)/ee[5],Ce=(ee[9]-1)/ee[5],ge=(ee[8]-1)/ee[0],oe=(Re[8]+1)/Re[0],Se=Ie*ge,de=Ie*oe,De=ce/(-ge+oe),qe=De*-ge;if(z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(qe),B.translateZ(De),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ee[10]===-1)B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const ze=Ie+De,C=F+De,y=Se-qe,X=de+(ce-qe),Z=Be*F/C*ze,q=Ce*F/C*ze;B.projectionMatrix.makePerspective(y,X,Z,q,ze,C),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ne(B,z){z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let z=B.near,J=B.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(J=m.depthFar)),L.near=T.near=v.near=z,L.far=T.far=v.far=J,(I!==L.near||N!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far),L.layers.mask=B.layers.mask|6,v.layers.mask=L.layers.mask&3,T.layers.mask=L.layers.mask&5;const ce=B.parent,ee=L.cameras;ne(L,ce);for(let Re=0;Re<ee.length;Re++)ne(ee[Re],ce);ee.length===2?Q(L,v,T):L.projectionMatrix.copy(v.projectionMatrix),ue(B,L,ce)};function ue(B,z,J){J===null?B.matrix.copy(z.matrixWorld):(B.matrix.copy(J.matrixWorld),B.matrix.invert(),B.matrix.multiply(z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=g0*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(B){return p[B]};let me=null;function le(B,z){if(u=z.getViewerPose(c||a),g=z,u!==null){const J=u.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let ce=!1;J.length!==L.cameras.length&&(L.cameras.length=0,ce=!0);for(let F=0;F<J.length;F++){const Be=J[F];let Ce=null;if(h!==null)Ce=h.getViewport(Be);else{const oe=d.getViewSubImage(f,Be);Ce=oe.viewport,F===0&&(t.setRenderTargetTextures(S,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(S))}let ge=w[F];ge===void 0&&(ge=new Xr,ge.layers.enable(F),ge.viewport=new ln,w[F]=ge),ge.matrix.fromArray(Be.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Be.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),F===0&&(L.matrix.copy(ge.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ce===!0&&L.cameras.push(ge)}const ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const F=d.getDepthInformation(J[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(ee&&ee.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let F=0;F<J.length;F++){const Be=J[F].camera;if(Be){let Ce=p[Be];Ce||(Ce=new jl,p[Be]=Ce);const ge=d.getCameraImage(Be);Ce.sourceTexture=ge}}}}for(let J=0;J<x.length;J++){const ce=b[J],ee=x[J];ce!==null&&ee!==void 0&&ee.update(ce,z,c||a)}me&&me(B,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}const V=new dc;V.setAnimationLoop(le),this.setAnimationLoop=function(B){me=B},this.dispose=function(){}}}const gi=new ha,dm=new Mn;function um(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ac(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,E,M,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),u(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,S)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),_(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&s(m,p)):p.isPointsMaterial?l(m,p,E,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),M=E.envMap,S=E.envMapRotation;M&&(m.envMap.value=M,gi.copy(S),gi.x*=-1,gi.y*=-1,gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(dm.makeRotationFromEuler(gi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function s(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=M*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hm(e,t,n,i){let r={},o={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const S=M.program;i.uniformBlockBinding(E,S)}function c(E,M){let S=r[E.id];S===void 0&&(g(E),S=u(E),r[E.id]=S,E.addEventListener("dispose",m));const x=M.program;i.updateUBOMapping(E,x);const b=t.render.frame;o[E.id]!==b&&(f(E),o[E.id]=b)}function u(E){const M=d();E.__bindingPointIndex=M;const S=e.createBuffer(),x=E.__size,b=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,x,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,S),S}function d(){for(let E=0;E<s;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const M=r[E.id],S=E.uniforms,x=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let b=0,A=S.length;b<A;b++){const R=Array.isArray(S[b])?S[b]:[S[b]];for(let v=0,T=R.length;v<T;v++){const w=R[v];if(h(w,b,v,x)===!0){const L=w.__offset,I=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let H=0;H<I.length;H++){const U=I[H],O=_(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,e.bufferSubData(e.UNIFORM_BUFFER,L+N,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,N),N+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(E,M,S,x){const b=E.value,A=M+"_"+S;if(x[A]===void 0)return typeof b=="number"||typeof b=="boolean"?x[A]=b:x[A]=b.clone(),!0;{const R=x[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return x[A]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(E){const M=E.uniforms;let S=0;const x=16;for(let A=0,R=M.length;A<R;A++){const v=Array.isArray(M[A])?M[A]:[M[A]];for(let T=0,w=v.length;T<w;T++){const L=v[T],I=Array.isArray(L.value)?L.value:[L.value];for(let N=0,H=I.length;N<H;N++){const U=I[N],O=_(U),k=S%x,$=k%O.boundary,Q=k+$;S+=$,Q!==0&&x-Q<O.storage&&(S+=x-Q),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=O.storage}}}const b=S%x;return b>0&&(S+=x-b),E.__size=S,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),e.deleteBuffer(r[M.id]),delete r[M.id],delete o[M.id]}function p(){for(const E in r)e.deleteBuffer(r[E]);a=[],r={},o={}}return{bind:l,update:c,dispose:p}}class t_{constructor(t={}){const{canvas:n=d0(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let x=!1;this._outputColorSpace=u0;let b=0,A=0,R=null,v=-1,T=null;const w=new ln,L=new ln;let I=null;const N=new it(0);let H=0,U=n.width,O=n.height,k=1,$=null,Q=null;const ne=new ln(0,0,U,O),ue=new ln(0,0,U,O);let me=!1;const le=new Xl;let V=!1,B=!1;const z=new Mn,J=new ye,ce=new ln,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function Ie(){return R===null?k:1}let F=i;function Be(P,Y){return n.getContext(P,Y)}try{const P={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Er}`),n.addEventListener("webglcontextlost",xe,!1),n.addEventListener("webglcontextrestored",Fe,!1),n.addEventListener("webglcontextcreationerror",Te,!1),F===null){const Y="webgl2";if(F=Be(Y,P),F===null)throw Be(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ce,ge,oe,Se,de,De,qe,ze,C,y,X,Z,q,D,ie,ae,Ae,Me,fe,pe,ke,Oe,Le,Ye;function W(){Ce=new bh(F),Ce.init(),Oe=new am(F,Ce),ge=new _h(F,Ce,t,Oe),oe=new rm(F,Ce),ge.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),Se=new Rh(F),de=new Xp,De=new om(F,Ce,oe,de,ge,Oe,Se),qe=new Eh(S),ze=new xh(S),C=new Df(F),Le=new mh(F,C),y=new Ah(F,C,Se,Le),X=new Ch(F,y,C,Se),fe=new yh(F,ge,De),ae=new vh(de),Z=new Wp(S,qe,ze,Ce,ge,Le,ae),q=new um(S,de),D=new Yp,ie=new Qp(Ce),Me=new ph(S,qe,ze,oe,X,h,l),Ae=new nm(S,X,ge),Ye=new hm(F,Se,ge,oe),pe=new gh(F,Ce,Se),ke=new wh(F,Ce,Se),Se.programs=Z.programs,S.capabilities=ge,S.extensions=Ce,S.properties=de,S.renderLists=D,S.shadowMap=Ae,S.state=oe,S.info=Se}W();const Ee=new fm(S,F);this.xr=Ee,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=Ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(U,O,!1))},this.getSize=function(P){return P.set(U,O)},this.setSize=function(P,Y,te=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,O=Y,n.width=Math.floor(P*k),n.height=Math.floor(Y*k),te===!0&&(n.style.width=P+"px",n.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(U*k,O*k).floor()},this.setDrawingBufferSize=function(P,Y,te){U=P,O=Y,k=te,n.width=Math.floor(P*te),n.height=Math.floor(Y*te),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(ne)},this.setViewport=function(P,Y,te,re){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,Y,te,re),oe.viewport(w.copy(ne).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(ue)},this.setScissor=function(P,Y,te,re){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,Y,te,re),oe.scissor(L.copy(ue).multiplyScalar(k).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(P){oe.setScissorTest(me=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){Q=P},this.getClearColor=function(P){return P.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,te=!0){let re=0;if(P){let K=!1;if(R!==null){const we=R.texture.format;K=we===nc||we===tc||we===ec}if(K){const we=R.texture.type,Ne=we===Pi||we===Mr||we===to||we===Sr||we===Kl||we===Zl,Ge=Me.getClearColor(),He=Me.getClearAlpha(),Je=Ge.r,Qe=Ge.g,Xe=Ge.b;Ne?(g[0]=Je,g[1]=Qe,g[2]=Xe,g[3]=He,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Je,_[1]=Qe,_[2]=Xe,_[3]=He,F.clearBufferiv(F.COLOR,0,_))}else re|=F.COLOR_BUFFER_BIT}Y&&(re|=F.DEPTH_BUFFER_BIT),te&&(re|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),Me.dispose(),D.dispose(),ie.dispose(),de.dispose(),qe.dispose(),ze.dispose(),X.dispose(),Le.dispose(),Ye.dispose(),Z.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Un),Ee.removeEventListener("sessionend",Da),hi.stop()};function xe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const P=Se.autoReset,Y=Ae.enabled,te=Ae.autoUpdate,re=Ae.needsUpdate,K=Ae.type;W(),Se.autoReset=P,Ae.enabled=Y,Ae.autoUpdate=te,Ae.needsUpdate=re,Ae.type=K}function Te(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function he(P){const Y=P.target;Y.removeEventListener("dispose",he),Ve(Y)}function Ve(P){et(P),de.remove(P)}function et(P){const Y=de.get(P).programs;Y!==void 0&&(Y.forEach(function(te){Z.releaseProgram(te)}),P.isShaderMaterial&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,te,re,K,we){Y===null&&(Y=ee);const Ne=K.isMesh&&K.matrixWorld.determinant()<0,Ge=o0(P,Y,te,re,K);oe.setMaterial(re,Ne);let He=te.index,Je=1;if(re.wireframe===!0){if(He=y.getWireframeAttribute(te),He===void 0)return;Je=2}const Qe=te.drawRange,Xe=te.attributes.position;let st=Qe.start*Je,mt=(Qe.start+Qe.count)*Je;we!==null&&(st=Math.max(st,we.start*Je),mt=Math.min(mt,(we.start+we.count)*Je)),He!==null?(st=Math.max(st,0),mt=Math.min(mt,He.count)):Xe!=null&&(st=Math.max(st,0),mt=Math.min(mt,Xe.count));const Rt=mt-st;if(Rt<0||Rt===1/0)return;Le.setup(K,re,Ge,te,He);let St,_t=pe;if(He!==null&&(St=C.get(He),_t=ke,_t.setIndex(St)),K.isMesh)re.wireframe===!0?(oe.setLineWidth(re.wireframeLinewidth*Ie()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(K.isLine){let Ke=re.linewidth;Ke===void 0&&(Ke=1),oe.setLineWidth(Ke*Ie()),K.isLineSegments?_t.setMode(F.LINES):K.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else K.isPoints?_t.setMode(F.POINTS):K.isSprite&&_t.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))_t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ke=K._multiDrawStarts,At=K._multiDrawCounts,dt=K._multiDrawCount,hn=He?C.get(He).bytesPerElement:1,Di=de.get(re).currentProgram.getUniforms();for(let pn=0;pn<dt;pn++)Di.setValue(F,"_gl_DrawID",pn),_t.render(Ke[pn]/hn,At[pn])}else if(K.isInstancedMesh)_t.renderInstances(st,Rt,K.count);else if(te.isInstancedBufferGeometry){const Ke=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,At=Math.min(te.instanceCount,Ke);_t.renderInstances(st,Rt,At)}else _t.render(st,Rt)};function Et(P,Y,te){P.transparent===!0&&P.side===In&&P.forceSinglePass===!1?(P.side=fn,P.needsUpdate=!0,Pr(P,Y,te),P.side=Ui,P.needsUpdate=!0,Pr(P,Y,te),P.side=In):Pr(P,Y,te)}this.compile=function(P,Y,te=null){te===null&&(te=P),p=ie.get(te),p.init(Y),M.push(p),te.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),P!==te&&P.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const re=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const we=K.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){const Ge=we[Ne];Et(Ge,te,K),re.add(Ge)}else Et(we,te,K),re.add(we)}),p=M.pop(),re},this.compileAsync=function(P,Y,te=null){const re=this.compile(P,Y,te);return new Promise(K=>{function we(){if(re.forEach(function(Ne){de.get(Ne).currentProgram.isReady()&&re.delete(Ne)}),re.size===0){K(P);return}setTimeout(we,10)}Ce.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ht=null;function zn(P){ht&&ht(P)}function Un(){hi.stop()}function Da(){hi.start()}const hi=new dc;hi.setAnimationLoop(zn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(P){ht=P,Ee.setAnimationLoop(P),P===null?hi.stop():hi.start()},Ee.addEventListener("sessionstart",Un),Ee.addEventListener("sessionend",Da),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Y),Y=Ee.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,Y,R),p=ie.get(P,M.length),p.init(Y),M.push(p),z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),le.setFromProjectionMatrix(z,Ha,Y.reversedDepth),B=this.localClippingEnabled,V=ae.init(this.clippingPlanes,B),m=D.get(P,E.length),m.init(),E.push(m),Ee.enabled===!0&&Ee.isPresenting===!0){const we=S.xr.getDepthSensingMesh();we!==null&&go(we,Y,-1/0,S.sortObjects)}go(P,Y,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort($,Q),Re=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Re&&Me.addToRenderList(m,P),this.info.render.frame++,V===!0&&ae.beginShadows();const te=p.state.shadowsArray;Ae.render(te,P,Y),V===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=m.opaque,K=m.transmissive;if(p.setupLights(),Y.isArrayCamera){const we=Y.cameras;if(K.length>0)for(let Ne=0,Ge=we.length;Ne<Ge;Ne++){const He=we[Ne];Na(re,K,P,He)}Re&&Me.render(P);for(let Ne=0,Ge=we.length;Ne<Ge;Ne++){const He=we[Ne];Ia(m,P,He,He.viewport)}}else K.length>0&&Na(re,K,P,Y),Re&&Me.render(P),Ia(m,P,Y);R!==null&&A===0&&(De.updateMultisampleRenderTarget(R),De.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(S,P,Y),Le.resetDefaultState(),v=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],V===!0&&ae.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function go(P,Y,te,re){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||le.intersectsSprite(P)){re&&ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(z);const Ne=X.update(P),Ge=P.material;Ge.visible&&m.push(P,Ne,Ge,te,ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||le.intersectsObject(P))){const Ne=X.update(P),Ge=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ce.copy(Ne.boundingSphere.center)),ce.applyMatrix4(P.matrixWorld).applyMatrix4(z)),Array.isArray(Ge)){const He=Ne.groups;for(let Je=0,Qe=He.length;Je<Qe;Je++){const Xe=He[Je],st=Ge[Xe.materialIndex];st&&st.visible&&m.push(P,Ne,st,te,ce.z,Xe)}}else Ge.visible&&m.push(P,Ne,Ge,te,ce.z,null)}}const we=P.children;for(let Ne=0,Ge=we.length;Ne<Ge;Ne++)go(we[Ne],Y,te,re)}function Ia(P,Y,te,re){const K=P.opaque,we=P.transmissive,Ne=P.transparent;p.setupLightsView(te),V===!0&&ae.setGlobalState(S.clippingPlanes,te),re&&oe.viewport(w.copy(re)),K.length>0&&Lr(K,Y,te),we.length>0&&Lr(we,Y,te),Ne.length>0&&Lr(Ne,Y,te),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Na(P,Y,te,re){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new fi(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?wr:Pi,minFilter:ki,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const we=p.state.transmissionRenderTarget[re.id],Ne=re.viewport||w;we.setSize(Ne.z*S.transmissionResolutionScale,Ne.w*S.transmissionResolutionScale);const Ge=S.getRenderTarget(),He=S.getActiveCubeFace(),Je=S.getActiveMipmapLevel();S.setRenderTarget(we),S.getClearColor(N),H=S.getClearAlpha(),H<1&&S.setClearColor(16777215,.5),S.clear(),Re&&Me.render(te);const Qe=S.toneMapping;S.toneMapping=ai;const Xe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),V===!0&&ae.setGlobalState(S.clippingPlanes,re),Lr(P,te,re),De.updateMultisampleRenderTarget(we),De.updateRenderTargetMipmap(we),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let mt=0,Rt=Y.length;mt<Rt;mt++){const St=Y[mt],_t=St.object,Ke=St.geometry,At=St.material,dt=St.group;if(At.side===In&&_t.layers.test(re.layers)){const hn=At.side;At.side=fn,At.needsUpdate=!0,Oa(_t,te,re,Ke,At,dt),At.side=hn,At.needsUpdate=!0,st=!0}}st===!0&&(De.updateMultisampleRenderTarget(we),De.updateRenderTargetMipmap(we))}S.setRenderTarget(Ge,He,Je),S.setClearColor(N,H),Xe!==void 0&&(re.viewport=Xe),S.toneMapping=Qe}function Lr(P,Y,te){const re=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,we=P.length;K<we;K++){const Ne=P[K],Ge=Ne.object,He=Ne.geometry,Je=Ne.group;let Qe=Ne.material;Qe.allowOverride===!0&&re!==null&&(Qe=re),Ge.layers.test(te.layers)&&Oa(Ge,Y,te,He,Qe,Je)}}function Oa(P,Y,te,re,K,we){P.onBeforeRender(S,Y,te,re,K,we),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(S,Y,te,re,P,we),K.transparent===!0&&K.side===In&&K.forceSinglePass===!1?(K.side=fn,K.needsUpdate=!0,S.renderBufferDirect(te,Y,re,K,P,we),K.side=Ui,K.needsUpdate=!0,S.renderBufferDirect(te,Y,re,K,P,we),K.side=In):S.renderBufferDirect(te,Y,re,K,P,we),P.onAfterRender(S,Y,te,re,K,we)}function Pr(P,Y,te){Y.isScene!==!0&&(Y=ee);const re=de.get(P),K=p.state.lights,we=p.state.shadowsArray,Ne=K.state.version,Ge=Z.getParameters(P,K.state,we,Y,te),He=Z.getProgramCacheKey(Ge);let Je=re.programs;re.environment=P.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(P.isMeshStandardMaterial?ze:qe).get(P.envMap||re.environment),re.envMapRotation=re.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Je===void 0&&(P.addEventListener("dispose",he),Je=new Map,re.programs=Je);let Qe=Je.get(He);if(Qe!==void 0){if(re.currentProgram===Qe&&re.lightsStateVersion===Ne)return Ba(P,Ge),Qe}else Ge.uniforms=Z.getUniforms(P),P.onBeforeCompile(Ge,S),Qe=Z.acquireProgram(Ge,He),Je.set(He,Qe),re.uniforms=Ge.uniforms;const Xe=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=ae.uniform),Ba(P,Ge),re.needsLights=s0(P),re.lightsStateVersion=Ne,re.needsLights&&(Xe.ambientLightColor.value=K.state.ambient,Xe.lightProbe.value=K.state.probe,Xe.directionalLights.value=K.state.directional,Xe.directionalLightShadows.value=K.state.directionalShadow,Xe.spotLights.value=K.state.spot,Xe.spotLightShadows.value=K.state.spotShadow,Xe.rectAreaLights.value=K.state.rectArea,Xe.ltc_1.value=K.state.rectAreaLTC1,Xe.ltc_2.value=K.state.rectAreaLTC2,Xe.pointLights.value=K.state.point,Xe.pointLightShadows.value=K.state.pointShadow,Xe.hemisphereLights.value=K.state.hemi,Xe.directionalShadowMap.value=K.state.directionalShadowMap,Xe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xe.spotShadowMap.value=K.state.spotShadowMap,Xe.spotLightMatrix.value=K.state.spotLightMatrix,Xe.spotLightMap.value=K.state.spotLightMap,Xe.pointShadowMap.value=K.state.pointShadowMap,Xe.pointShadowMatrix.value=K.state.pointShadowMatrix),re.currentProgram=Qe,re.uniformsList=null,Qe}function Fa(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=Yr.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Ba(P,Y){const te=de.get(P);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function o0(P,Y,te,re,K){Y.isScene!==!0&&(Y=ee),De.resetTextureUnits();const we=Y.fog,Ne=re.isMeshStandardMaterial?Y.environment:null,Ge=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fo,He=(re.isMeshStandardMaterial?ze:qe).get(re.envMap||Ne),Je=re.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Qe=!!te.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Xe=!!te.morphAttributes.position,st=!!te.morphAttributes.normal,mt=!!te.morphAttributes.color;let Rt=ai;re.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Rt=S.toneMapping);const St=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,_t=St!==void 0?St.length:0,Ke=de.get(re),At=p.state.lights;if(V===!0&&(B===!0||P!==T)){const Zt=P===T&&re.id===v;ae.setState(re,P,Zt)}let dt=!1;re.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==At.state.version||Ke.outputColorSpace!==Ge||K.isBatchedMesh&&Ke.batching===!1||!K.isBatchedMesh&&Ke.batching===!0||K.isBatchedMesh&&Ke.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ke.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ke.instancing===!1||!K.isInstancedMesh&&Ke.instancing===!0||K.isSkinnedMesh&&Ke.skinning===!1||!K.isSkinnedMesh&&Ke.skinning===!0||K.isInstancedMesh&&Ke.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ke.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ke.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ke.instancingMorph===!1&&K.morphTexture!==null||Ke.envMap!==He||re.fog===!0&&Ke.fog!==we||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ae.numPlanes||Ke.numIntersection!==ae.numIntersection)||Ke.vertexAlphas!==Je||Ke.vertexTangents!==Qe||Ke.morphTargets!==Xe||Ke.morphNormals!==st||Ke.morphColors!==mt||Ke.toneMapping!==Rt||Ke.morphTargetsCount!==_t)&&(dt=!0):(dt=!0,Ke.__version=re.version);let hn=Ke.currentProgram;dt===!0&&(hn=Pr(re,Y,K));let Di=!1,pn=!1,nr=!1;const wt=hn.getUniforms(),xn=Ke.uniforms;if(oe.useProgram(hn.program)&&(Di=!0,pn=!0,nr=!0),re.id!==v&&(v=re.id,pn=!0),Di||T!==P){oe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),wt.setValue(F,"projectionMatrix",P.projectionMatrix),wt.setValue(F,"viewMatrix",P.matrixWorldInverse);const nn=wt.map.cameraPosition;nn!==void 0&&nn.setValue(F,J.setFromMatrixPosition(P.matrixWorld)),ge.logarithmicDepthBuffer&&wt.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&wt.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,pn=!0,nr=!0)}if(K.isSkinnedMesh){wt.setOptional(F,K,"bindMatrix"),wt.setOptional(F,K,"bindMatrixInverse");const Zt=K.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),wt.setValue(F,"boneTexture",Zt.boneTexture,De))}K.isBatchedMesh&&(wt.setOptional(F,K,"batchingTexture"),wt.setValue(F,"batchingTexture",K._matricesTexture,De),wt.setOptional(F,K,"batchingIdTexture"),wt.setValue(F,"batchingIdTexture",K._indirectTexture,De),wt.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&wt.setValue(F,"batchingColorTexture",K._colorsTexture,De));const bn=te.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&fe.update(K,te,hn),(pn||Ke.receiveShadow!==K.receiveShadow)&&(Ke.receiveShadow=K.receiveShadow,wt.setValue(F,"receiveShadow",K.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(xn.envMap.value=He,xn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Y.environment!==null&&(xn.envMapIntensity.value=Y.environmentIntensity),pn&&(wt.setValue(F,"toneMappingExposure",S.toneMappingExposure),Ke.needsLights&&a0(xn,nr),we&&re.fog===!0&&q.refreshFogUniforms(xn,we),q.refreshMaterialUniforms(xn,re,k,O,p.state.transmissionRenderTarget[P.id]),Yr.upload(F,Fa(Ke),xn,De)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Yr.upload(F,Fa(Ke),xn,De),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&wt.setValue(F,"center",K.center),wt.setValue(F,"modelViewMatrix",K.modelViewMatrix),wt.setValue(F,"normalMatrix",K.normalMatrix),wt.setValue(F,"modelMatrix",K.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Zt=re.uniformsGroups;for(let nn=0,_o=Zt.length;nn<_o;nn++){const pi=Zt[nn];Ye.update(pi,hn),Ye.bind(pi,hn)}}return hn}function a0(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function s0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,Y,te){const re=de.get(P);re.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),de.get(P.texture).__webglTexture=Y,de.get(P.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:te,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){const te=de.get(P);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0};const l0=F.createFramebuffer();this.setRenderTarget=function(P,Y=0,te=0){R=P,b=Y,A=te;let re=!0,K=null,we=!1,Ne=!1;if(P){const He=de.get(P);if(He.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(F.FRAMEBUFFER,null),re=!1;else if(He.__webglFramebuffer===void 0)De.setupRenderTarget(P);else if(He.__hasExternalTextures)De.rebindTextures(P,de.get(P.texture).__webglTexture,de.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Xe=P.depthTexture;if(He.__boundDepthTexture!==Xe){if(Xe!==null&&de.has(Xe)&&(P.width!==Xe.image.width||P.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(P)}}const Je=P.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ne=!0);const Qe=de.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qe[Y])?K=Qe[Y][te]:K=Qe[Y],we=!0):P.samples>0&&De.useMultisampledRTT(P)===!1?K=de.get(P).__webglMultisampledFramebuffer:Array.isArray(Qe)?K=Qe[te]:K=Qe,w.copy(P.viewport),L.copy(P.scissor),I=P.scissorTest}else w.copy(ne).multiplyScalar(k).floor(),L.copy(ue).multiplyScalar(k).floor(),I=me;if(te!==0&&(K=l0),oe.bindFramebuffer(F.FRAMEBUFFER,K)&&re&&oe.drawBuffers(P,K),oe.viewport(w),oe.scissor(L),oe.setScissorTest(I),we){const He=de.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,He.__webglTexture,te)}else if(Ne){const He=Y;for(let Je=0;Je<P.textures.length;Je++){const Qe=de.get(P.textures[Je]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,te,He)}}else if(P!==null&&te!==0){const He=de.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,te)}v=-1},this.readRenderTargetPixels=function(P,Y,te,re,K,we,Ne,Ge=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=de.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He){oe.bindFramebuffer(F.FRAMEBUFFER,He);try{const Je=P.textures[Ge],Qe=Je.format,Xe=Je.type;if(!ge.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-re&&te>=0&&te<=P.height-K&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge),F.readPixels(Y,te,re,K,Oe.convert(Qe),Oe.convert(Xe),we))}finally{const Je=R!==null?de.get(R).__webglFramebuffer:null;oe.bindFramebuffer(F.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(P,Y,te,re,K,we,Ne,Ge=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=de.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He)if(Y>=0&&Y<=P.width-re&&te>=0&&te<=P.height-K){oe.bindFramebuffer(F.FRAMEBUFFER,He);const Je=P.textures[Ge],Qe=Je.format,Xe=Je.type;if(!ge.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,we.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge),F.readPixels(Y,te,re,K,Oe.convert(Qe),Oe.convert(Xe),0);const mt=R!==null?de.get(R).__webglFramebuffer:null;oe.bindFramebuffer(F.FRAMEBUFFER,mt);const Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await h0(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,we),F.deleteBuffer(st),F.deleteSync(Rt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,te=0){const re=Math.pow(2,-te),K=Math.floor(P.image.width*re),we=Math.floor(P.image.height*re),Ne=Y!==null?Y.x:0,Ge=Y!==null?Y.y:0;De.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,te,0,0,Ne,Ge,K,we),oe.unbindTexture()};const c0=F.createFramebuffer(),f0=F.createFramebuffer();this.copyTextureToTexture=function(P,Y,te=null,re=null,K=0,we=null){we===null&&(K!==0?(Go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=K,K=0):we=0);let Ne,Ge,He,Je,Qe,Xe,st,mt,Rt;const St=P.isCompressedTexture?P.mipmaps[we]:P.image;if(te!==null)Ne=te.max.x-te.min.x,Ge=te.max.y-te.min.y,He=te.isBox3?te.max.z-te.min.z:1,Je=te.min.x,Qe=te.min.y,Xe=te.isBox3?te.min.z:0;else{const bn=Math.pow(2,-K);Ne=Math.floor(St.width*bn),Ge=Math.floor(St.height*bn),P.isDataArrayTexture?He=St.depth:P.isData3DTexture?He=Math.floor(St.depth*bn):He=1,Je=0,Qe=0,Xe=0}re!==null?(st=re.x,mt=re.y,Rt=re.z):(st=0,mt=0,Rt=0);const _t=Oe.convert(Y.format),Ke=Oe.convert(Y.type);let At;Y.isData3DTexture?(De.setTexture3D(Y,0),At=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(De.setTexture2DArray(Y,0),At=F.TEXTURE_2D_ARRAY):(De.setTexture2D(Y,0),At=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);const dt=F.getParameter(F.UNPACK_ROW_LENGTH),hn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Di=F.getParameter(F.UNPACK_SKIP_PIXELS),pn=F.getParameter(F.UNPACK_SKIP_ROWS),nr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,St.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Je),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Xe);const wt=P.isDataArrayTexture||P.isData3DTexture,xn=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){const bn=de.get(P),Zt=de.get(Y),nn=de.get(bn.__renderTarget),_o=de.get(Zt.__renderTarget);oe.bindFramebuffer(F.READ_FRAMEBUFFER,nn.__webglFramebuffer),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let pi=0;pi<He;pi++)wt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,de.get(P).__webglTexture,K,Xe+pi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,de.get(Y).__webglTexture,we,Rt+pi)),F.blitFramebuffer(Je,Qe,Ne,Ge,st,mt,Ne,Ge,F.DEPTH_BUFFER_BIT,F.NEAREST);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||de.has(P)){const bn=de.get(P),Zt=de.get(Y);oe.bindFramebuffer(F.READ_FRAMEBUFFER,c0),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,f0);for(let nn=0;nn<He;nn++)wt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,K,Xe+nn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,K),xn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.__webglTexture,we,Rt+nn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zt.__webglTexture,we),K!==0?F.blitFramebuffer(Je,Qe,Ne,Ge,st,mt,Ne,Ge,F.COLOR_BUFFER_BIT,F.NEAREST):xn?F.copyTexSubImage3D(At,we,st,mt,Rt+nn,Je,Qe,Ne,Ge):F.copyTexSubImage2D(At,we,st,mt,Je,Qe,Ne,Ge);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xn?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(At,we,st,mt,Rt,Ne,Ge,He,_t,Ke,St.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(At,we,st,mt,Rt,Ne,Ge,He,_t,St.data):F.texSubImage3D(At,we,st,mt,Rt,Ne,Ge,He,_t,Ke,St):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,we,st,mt,Ne,Ge,_t,Ke,St.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,we,st,mt,St.width,St.height,_t,St.data):F.texSubImage2D(F.TEXTURE_2D,we,st,mt,Ne,Ge,_t,Ke,St);F.pixelStorei(F.UNPACK_ROW_LENGTH,dt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,hn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Di),F.pixelStorei(F.UNPACK_SKIP_ROWS,pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,nr),we===0&&Y.generateMipmaps&&F.generateMipmap(At),oe.unbindTexture()},this.initRenderTarget=function(P){de.get(P).__webglFramebuffer===void 0&&De.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?De.setTextureCube(P,0):P.isData3DTexture?De.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?De.setTexture2DArray(P,0):De.setTexture2D(P,0),oe.unbindTexture()},this.resetState=function(){b=0,A=0,R=null,oe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(t),n.unpackColorSpace=yt._getUnpackColorSpace()}}const En=2*Math.PI,rt=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),se=(e,t,n)=>e+(t-e)*n,G=(e,t,n)=>{const i=rt((e-t)/(n-t));return i*i*(3-2*i)},Pt=(e,t,n)=>{const i=Math.abs(e-t)/n;return i<1?(1-i*i)**2:0},j=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],be=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],at=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Sn=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ct=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ut=e=>Math.hypot(e[0],e[1],e[2]),We=e=>at(e,1/(ut(e)||1)),ft=(e,t,n)=>[se(e[0],t[0],n),se(e[1],t[1],n),se(e[2],t[2],n)],_n=e=>[-e[0],e[1],e[2]],Ln=(e,t)=>We(j(e,t,-Sn(e,t)));function xr(e,t,n){const i=Math.cos(n),r=Math.sin(n);return j(j(at(e,i),Ct(t,e),r),t,Sn(t,e)*(1-i))}function dn(e){const t=e.length-1,n=r=>r<0?j(e[0],be(e[0],e[1]),-r):r>t?j(e[t],be(e[t],e[t-1]),r-t):e[r],i=r=>{const o=rt(Math.floor(r),0,t-1);return[o,r-o]};return{last:t,at(r){const[o,a]=i(r),[s,l,c,u]=[n(o-1),n(o),n(o+1),n(o+2)];return s.map((d,f)=>.5*(2*l[f]+(c[f]-s[f])*a+(2*s[f]-5*l[f]+4*c[f]-u[f])*a*a+(3*l[f]-3*c[f]+u[f]-s[f])*a**3))},along(r){const[o,a]=i(r),[s,l,c,u]=[n(o-1),n(o),n(o+1),n(o+2)];return We(s.map((d,f)=>.5*(c[f]-s[f]+2*(2*s[f]-5*l[f]+4*c[f]-u[f])*a+3*(3*l[f]-3*c[f]+u[f]-s[f])*a*a)))}}}function gc(e){return t=>{let n=1;for(;n<e.length-1&&t>e[n][0];)n++;const[i,r]=[e[n-1],e[n]],o=rt((t-i[0])/(r[0]-i[0]||1));return i.slice(1).map((a,s)=>se(a,r[s+1],o))}}function xt(e,t=0){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Dt(e,t){const n=Math.floor(e),i=Math.floor(t),r=G(e-n,0,1),o=G(t-i,0,1);return se(se(xt(n,i),xt(n+1,i),r),se(xt(n,i+1),xt(n+1,i+1),r),o)}const vt=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],wn=e=>[-e[0],-e[1],-e[2],e[3]],Yt=(e,t)=>{const n=t*Math.PI/360,i=Math.sin(n);return[e[0]*i,e[1]*i,e[2]*i,Math.cos(n)]},$t=(e,t)=>{const n=at(Ct(e,t),2);return j(j(t,n,e[3]),Ct(e,n))},Wi=(e,t,n)=>{const i=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]<0?-1:1,r=e.map((a,s)=>se(a,i*t[s],n)),o=Math.hypot(...r);return r.map(a=>a/o)},_a=(e,t)=>{const n=Ct(e,t),i=1+Sn(e,t);if(i<1e-6)return[1,0,0,0];const r=Math.hypot(...n,i);return[n[0]/r,n[1]/r,n[2]/r,i/r]};function ea([e,t,n]){const i=e[0]+t[1]+n[2];let r;if(i>0){const a=2*Math.sqrt(i+1);r=[(t[2]-n[1])/a,(n[0]-e[2])/a,(e[1]-t[0])/a,a/4]}else if(e[0]>t[1]&&e[0]>n[2]){const a=2*Math.sqrt(1+e[0]-t[1]-n[2]);r=[a/4,(t[0]+e[1])/a,(n[0]+e[2])/a,(t[2]-n[1])/a]}else if(t[1]>n[2]){const a=2*Math.sqrt(1+t[1]-e[0]-n[2]);r=[(t[0]+e[1])/a,a/4,(n[1]+t[2])/a,(n[0]-e[2])/a]}else{const a=2*Math.sqrt(1+n[2]-e[0]-t[1]);r=[(n[0]+e[2])/a,(n[1]+t[2])/a,a/4,(e[1]-t[0])/a]}const o=Math.hypot(...r);return r.map(a=>a/o)}const pm=e=>({tempo:e**.42,heft:rt(Math.log2(e/.25)/4)}),ta={ease:e=>e*e*(3-2*e),fall:e=>e**2.3,brake:e=>1-(1-e)**2.3,swing:e=>1+2.4*(e-1)**3+1.4*(e-1)**2,even:e=>e};function ot(e,t){let n=0;for(;n<t.length&&t[n][0]<=e;)n++;if(!n)return t[0][1];if(n===t.length)return t.at(-1)[1];const[i,r]=t[n-1],[o,a,s="ease"]=t[n];return se(r,a,ta[s]((e-i)/(o-i)))}function js(e){const t=((e+.1)%1+1)%1,n=.3;return t<n?ta.ease(t/n):1-ta.ease((t-n)/(1-n))}function n_(e,{bones:t,head:n,share:i}){const r=e.map(c=>c.world(n)),o=r.reduce((c,{at:u})=>j(c,u,1/e.length),[0,0,0]),a=r.reduce((c,{turn:u},d)=>Wi(c,u,1/(d+1)),r[0].turn),s=t.length,l=t.map((c,u)=>(s-u)/t.reduce((d,f,h)=>d+(s-h)**2/s,0));e.forEach((c,u)=>{const{at:d,turn:f}=r[u],h=c.world(t[0]).at,g=[se(o[0],d[0],i),se(o[1],d[1],i),d[2]],_=_a(We(be(d,h)),We(be(g,h)));t.forEach((m,p)=>c.turns[m]=vt(wn(c.world(c.bind[m].parent).turn),vt(Wi([0,0,0,1],_,l[p]),c.world(m).turn))),c.turns[n]=vt(wn(c.world(t.at(-1)).turn),Wi(a,f,i))})}function mm(e,t,{step:n,loop:i}){const r=i?1+Math.ceil(5/(e.length*n)):1,o=4,a=n/o;for(const{parent:s,bones:l,pace:c,damp:u,tone:d=.5,most:f}of t){const h=[],g=e.map(m=>l.map(p=>m.turns[p]??[0,0,0,1])),_=Math.cos(f*Math.PI/180);for(let m=0;m<r;m++)e.forEach((p,E)=>{let M=p.world(s),S=M.turn,x=p.bind[s];l.forEach((b,A)=>{const R=p.bind[b],v=j(M.at,$t(M.turn,at(be(R.at,x.at),p.stretch[b]??1))),T=Wi(vt(M.turn,g[E][A]),S=vt(S,g[E][A]),d),w=$t(T,be(R.tip,R.at)),L=ut(w),I=j(v,w),N=l.length>1?A/(l.length-1):0,H=En*se(...c,N),U=h[A]??={root:v,tip:I,at:I,speed:[0,0,0]};for(let ne=1;ne<=o;ne++){const ue=be(ft(U.tip,I,ne/o),U.at),me=ft(U.root,v,ne/o);U.speed=j(at(U.speed,Math.exp(-2*u*H*a)),ue,H*H*a);const le=j(me,We(be(j(U.at,U.speed,a),me)),L);U.speed=at(be(le,U.at),1/a),U.at=le}U.root=v,U.tip=I;let O=We(be(U.at,v));const k=at(w,1/L),$=k[0]*O[0]+k[1]*O[1]+k[2]*O[2];if($<_){const ne=We(j(O,k,-$));O=j(at(k,_),ne,Math.sqrt(1-_*_)),U.at=j(v,O,L)}const Q=vt(_a(k,O),T);p.turns[b]=vt(wn(M.turn),Q),M={turn:Q,at:v},x=R})})}}const gm=.5*(Math.sqrt(3)-1),rr=(3-Math.sqrt(3))/6,_m=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];function _c(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function i_(e){const t=_c(e),n=new Uint8Array(512),i=Array.from({length:256},(r,o)=>o);for(let r=255;r>0;r--){const o=Math.floor(t()*(r+1));[i[r],i[o]]=[i[o],i[r]]}for(let r=0;r<512;r++)n[r]=i[r&255];return(r,o)=>{const a=(r+o)*gm,s=Math.floor(r+a),l=Math.floor(o+a),c=(s+l)*rr,u=r-(s-c),d=o-(l-c),f=u>d?1:0,h=1-f,g=u-f+rr,_=d-h+rr,m=u-1+2*rr,p=d-1+2*rr,E=s&255,M=l&255;let S=0;for(const[x,b,A,R]of[[u,d,0,0],[g,_,f,h],[m,p,1,1]]){const v=.5-x*x-b*b;if(v>0){const T=_m[n[E+A+n[M+R]]&7];S+=v*v*v*v*(T[0]*x+T[1]*b)}}return 70*S}}function r_(e,t,n,i=5,r=2,o=.5){let a=0,s=1,l=0;for(let c=0;c<i;c++)a+=s*e(t,n),l+=s,s*=o,t*=r,n*=r;return a/l}function o_(e,t,n,i=5){let r=0,o=.5,a=1;for(let s=0;s<i;s++){let l=1-Math.abs(e(t,n));l*=l*a,a=Math.min(1,l*2),r+=l*o,o*=.5,t*=2.03,n*=2.03}return r}const vm=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),a_=(e,t,n)=>{const i=vm((n-e)/(t-e));return i*i*(3-2*i)},s_=(e,t,n)=>e+(t-e)*n,vc=e=>Math.ceil(e/4)*4;function Em(e,t,n,i){const r=t.reduce((l,c)=>l+c.length,0),o=vc(r);t.push(new Uint8Array(o-r),n);const a=e.bufferViews.push({buffer:0,byteOffset:o,byteLength:n.length})-1,s=e.images.push({mimeType:"image/png",bufferView:a})-1;return e.textures.push(i===void 0?{source:s}:{source:s,sampler:i})-1}function Sm(e,t,n,i,r,o){const a=t.reduce((d,f)=>d+f.length,0),s=vc(a);t.push(new Uint8Array(s-a),new Uint8Array(n.buffer,n.byteOffset,n.byteLength));const l=e.bufferViews.push({buffer:0,byteOffset:s,byteLength:n.byteLength})-1,c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[i],u={bufferView:l,componentType:r,type:i,count:n.length/c};if(o){u.min=[1/0,1/0,1/0],u.max=[-1/0,-1/0,-1/0];for(let d=0;d<n.length;d++)u.min[d%3]=Math.min(u.min[d%3],n[d]),u.max[d%3]=Math.max(u.max[d%3],n[d])}return e.accessors.push(u)-1}const Lo=5126,qs=5123,Mm=5125;class Tm{chunks=[];textures={};known=new Map;constructor(t,{scale:n=1,images:i={},extras:r={}}={}){this.scale=n,this.doc={asset:{version:"2.0",generator:"wyvern builder",extras:{mazatStyle:"Cinematic",...r}},scene:0,scenes:[{name:t,nodes:[]}],nodes:[],meshes:[],skins:[],materials:[],textures:[],images:[],samplers:[33071,10497].map(o=>({magFilter:9729,minFilter:9987,wrapS:o,wrapT:o})),accessors:[],bufferViews:[],buffers:[{byteLength:0}],animations:[],extensionsUsed:["KHR_materials_unlit","VRMC_materials_mtoon"]};for(const[o,a]of Object.entries(i))this.textures[o]=Em(this.doc,this.chunks,a,/^(gear|armor)/.test(o)?1:0)}array(t,n,i=Lo,r=!1){return Sm(this.doc,this.chunks,t,n,i,r)}skeleton(t){const{doc:n,scale:i}=this;this.joints=t,this.index=Object.fromEntries(t.map((o,a)=>[o.name,a]));for(const o of t){n.nodes.push({name:o.name,translation:at(this.local(o,be(o.at,t[this.index[o.parent]]?.at??[0,0,0])),i),rotation:ea(o.axes.map(s=>this.local(o,s)))});const a=n.nodes[this.index[o.parent]];a?(a.children??=[]).push(this.index[o.name]):n.scenes[0].nodes.push(this.index[o.name])}const r=new Float32Array(16*t.length);t.forEach(({at:o,axes:a},s)=>{a.forEach((l,c)=>{for(let u=0;u<3;u++)r[16*s+4*u+c]=l[u];r[16*s+12+c]=-Sn(l,o)*i}),r[16*s+15]=1}),n.skins.push({name:n.scenes[0].name,joints:t.map((o,a)=>a),skeleton:0,inverseBindMatrices:this.array(r,"MAT4")}),n.accessors.at(-1).count=t.length}local({parent:t},n){const i=this.joints[this.index[t]]?.axes;return i?i.map(r=>Sn(n,r)):n}mesh(t,n,{at:i,normal:r,uv:o,hold:a,index:s,morph:l={}}){if(!s.length)return;const{doc:c,scale:u}=this,d=i.length,f=new Uint16Array(4*d),h=new Float32Array(4*d);a.forEach((E,M)=>{const S=E.reduce((R,[,v])=>R+v,0),x=new Map;for(const[R,v]of E)x.set(R,(x.get(R)??0)+v/S);const b=[...x].filter(([,R])=>R>1e-5).sort((R,v)=>v[1]-R[1]).slice(0,4),A=b.reduce((R,[,v])=>R+v,0);b.forEach(([R,v],T)=>{if(this.index[R]===void 0)throw Error("No bone called "+R);f[4*M+T]=this.index[R],h[4*M+T]=v/A})});const g=d>65535,_={attributes:{POSITION:this.array(Float32Array.from(i.flat(),E=>E*u),"VEC3",Lo,!0),NORMAL:this.array(Float32Array.from(r.flat()),"VEC3"),TEXCOORD_0:this.array(Float32Array.from(o.flat()),"VEC2"),JOINTS_0:this.array(f,"VEC4",qs),WEIGHTS_0:this.array(h,"VEC4")},indices:this.array(g?Uint32Array.from(s):Uint16Array.from(s),"SCALAR",g?Mm:qs),material:this.known.get(n)??this.known.set(n,c.materials.push(this.material(n))-1).get(n)};for(const E of Object.values(_.attributes))c.bufferViews[c.accessors[E].bufferView].target=34962;c.bufferViews[c.accessors[_.indices].bufferView].target=34963;const m={name:t,primitives:[_]},p=Object.entries(l).filter(([,E])=>E.size);p.length&&(_.targets=p.map(([,E])=>{const M=new Float32Array(3*d);for(const[x,b]of E)M.set(at(b,u),3*x);const S=this.array(M,"VEC3",Lo,!0);return c.bufferViews[c.accessors[S].bufferView].target=34962,{POSITION:S}}),m.weights=p.map(()=>0),m.extras={targetNames:p.map(([E])=>E)}),c.scenes[0].nodes.push(c.nodes.push({name:t,mesh:c.meshes.push(m)-1,skin:0})-1)}material({name:t,map:n,light:i,relief:r,line:o=0,shade:a=[.655,.548,.743],color:s=[1,1,1,1],back:l=!1}){const c=g=>g&&this.textures[g]!==void 0?{index:this.textures[g]}:void 0,u=c(n),d=c(i),f=c(r),h={specVersion:"1.0",transparentWithZWrite:!1,renderQueueOffsetNumber:0,shadeColorFactor:o?a:s.slice(0,3).map(g=>g*.8),shadingShiftFactor:-.04,shadingToonyFactor:.95,giEqualizationFactor:.9,parametricRimColorFactor:o?[.035,.035,.05]:[0,0,0],rimLightingMixFactor:1,parametricRimFresnelPowerFactor:5,parametricRimLiftFactor:0,outlineWidthMode:o?"worldCoordinates":"none",outlineWidthFactor:.0026*o*this.scale**.75,outlineColorFactor:[.2,.17,.26],outlineLightingMixFactor:1};return u&&(h.shadeMultiplyTexture={...u}),{name:t,pbrMetallicRoughness:{baseColorFactor:s,metallicFactor:0,roughnessFactor:.9,...u?{baseColorTexture:u}:{}},...d?{emissiveTexture:d,emissiveFactor:[1,1,1]}:{},...f?{normalTexture:f}:{},alphaMode:"OPAQUE",doubleSided:l,extensions:{KHR_materials_unlit:{},VRMC_materials_mtoon:h}}}clip({name:t,times:n,turns:i,shifts:r={},grows:o={},weights:a={},extras:s={}}){const{doc:l,joints:c,index:u,scale:d}=this,f=n.length,h={name:t,samplers:[],channels:[],extras:s},g=this.array(n,"SCALAR");Object.assign(l.accessors[g],{min:[0],max:[n.at(-1)]});let _;const m=(E,M,S,x,b)=>{const A=S.every((v,T)=>Math.abs(v-S[T%b])<1e-6);A&&_===void 0&&(_=this.array(new Float32Array(1),"SCALAR"),Object.assign(l.accessors[_],{min:[0],max:[0]}));const R=this.array(A?S.slice(0,b):S,x);h.channels.push({sampler:h.samplers.push({input:A?_:g,interpolation:"LINEAR",output:R})-1,target:{node:E,path:M}})},p=this.axes??=c.map(E=>ea(E.axes));c.forEach((E,M)=>{const S=u[E.parent],x=S===void 0?[0,0,0,1]:wn(p[S]),b=new Float32Array(4*f);let A;for(let R=0;R<f;R++){const v=i[E.name]?[...i[E.name].subarray(4*R,4*R+4)]:[0,0,0,1];let T=vt(vt(x,v),p[M]);A&&T.reduce((L,I,N)=>L+I*A[N],0)<0&&(T=T.map(L=>-L));const w=Math.hypot(...T);b.set(A=T.map(L=>L/w),4*R)}m(M,"rotation",b,"VEC4",4)});for(const[E,M]of Object.entries(r)){const S=u[E],x=l.nodes[S].translation,b=new Float32Array(3*f);for(let A=0;A<f;A++){const R=this.local(c[S],M.subarray(3*A,3*A+3));for(let v=0;v<3;v++)b[3*A+v]=x[v]+R[v]*d}m(S,"translation",b,"VEC3",3)}for(const[E,M]of Object.entries(o))m(u[E],"scale",M,"VEC3",3);for(const[E,M]of Object.entries(a)){const S=l.nodes.findIndex(A=>A.name===E),x=l.meshes[l.nodes[S].mesh].extras.targetNames,b=new Float32Array(x.length*f);for(const[A,R]of Object.entries(M))for(let v=0;v<f;v++)b[v*x.length+x.indexOf(A)]=R[v];m(S,"weights",b,"SCALAR",x.length)}l.animations.push(h)}pack(){const{doc:t,chunks:n}=this,i=d=>(4-d%4)%4;let r=n.reduce((d,f)=>d+f.length,0);r+=i(r);const o=Object.fromEntries(Object.entries({...t,buffers:[{byteLength:r}]}).filter(([,d])=>!Array.isArray(d)||d.length)),a=new TextEncoder().encode(JSON.stringify(o)),s=a.length+i(a.length),l=new Uint8Array(28+s+r),c=new DataView(l.buffer);[1179937895,2,l.length,s,1313821514].forEach((d,f)=>c.setUint32(4*f,d,!0)),l.fill(32,20,20+s),l.set(a,20),c.setUint32(20+s,r,!0),c.setUint32(24+s,5130562,!0);let u=28+s;for(const d of n)l.set(d,u),u+=d.length;return l}}const It=(e,t,n)=>typeof e=="number"?se(e,t,n):e&&e.map((i,r)=>It(i,t[r],n)),xm=[[[0,.012,.013,.012],[.4,.019,.023,.018],[1,.03,.036,.029],[2,.046,.055,.045],[3,.062,.075,.061],[4,.08,.097,.079],[5,.1,.121,.099],[6,.123,.147,.122],[7,.149,.175,.147],[8,.176,.2,.17],[8.72,.196,.208,.19],[9.36,.196,.2,.196],[9.72,.188,.192,.2],[10.12,.202,.196,.24],[10.82,.258,.212,.34],[11.42,.294,.224,.392],[11.7,.282,.224,.384],[12,.248,.218,.346],[12.35,.206,.198,.276],[12.75,.168,.172,.212],[13.2,.139,.147,.168],[13.7,.12,.13,.14],[14.5,.104,.114,.116],[15.2,.098,.106,.104],[15.65,.104,.112,.106],[16,.124,.13,.124]],[[0,.013,.015,.013],[.4,.022,.027,.021],[1,.036,.046,.035],[2,.058,.073,.056],[3,.082,.102,.079],[4,.11,.135,.106],[5,.142,.17,.137],[6,.18,.208,.172],[7,.222,.246,.208],[8,.26,.276,.24],[8.72,.282,.286,.258],[9.36,.272,.28,.254],[9.72,.262,.274,.262],[10.12,.286,.28,.32],[10.82,.374,.308,.448],[11.42,.43,.324,.52],[11.7,.42,.326,.512],[12,.374,.316,.462],[12.35,.316,.292,.38],[12.75,.262,.26,.3],[13.2,.218,.228,.24],[13.7,.186,.2,.2],[14.5,.156,.172,.164],[15.2,.136,.15,.14],[15.65,.132,.144,.134],[16,.142,.15,.146]]],bm=e=>gc(It(...xm,e)),Am=(e,t)=>.11*Pt(e,11.55,1.25)*Pt(t,5.6,2.1)+.07*Pt(e,11.1,1.3)*Pt(t,1.4,1.9)+.08*Pt(e,8.7,1.5)*Pt(t,2.4,2.4)-.09*Pt(e,9.9,.9)*Pt(t,5,3)+.1*Pt(e,12.7,1.5)*Pt(t,2,2.1)+.05*Pt(e,11.6,2)*Pt(t,8,1.1)-.05*Pt(e,11.7,1.4)*Pt(t,7.1,.9),wm=[[[.12,.158,.106,.222,.218],[.34,.162,.112,.214,.214],[.6,.138,.102,.178,.168],[.83,.102,.086,.136,.106],[1,.082,.076,.118,.074],[1.16,.073,.067,.085,.084],[1.38,.07,.064,.06,.104],[1.64,.053,.049,.048,.072],[1.85,.046,.042,.045,.051],[2,.046,.042,.052,.057],[2.17,.043,.039,.046,.048],[2.48,.043,.039,.042,.045],[2.78,.053,.05,.047,.046]],[[.12,.214,.13,.31,.3],[.34,.232,.146,.318,.312],[.6,.206,.142,.272,.258],[.83,.152,.122,.205,.17],[1,.12,.106,.178,.112],[1.16,.11,.098,.128,.138],[1.38,.112,.098,.088,.178],[1.64,.086,.078,.072,.128],[1.85,.07,.063,.068,.084],[2,.072,.064,.082,.094],[2.17,.068,.06,.074,.076],[2.48,.067,.06,.066,.068],[2.78,.076,.071,.066,.065]]],Rm=e=>It(...wm,e),ym=[[[.02,.122,.132,.158,.16],[.2,.092,.098,.12,.124],[.45,.068,.071,.087,.091],[.74,.051,.052,.063,.07],[1,.048,.047,.059,.073],[1.14,.05,.049,.064,.067],[1.34,.045,.045,.06,.056],[1.66,.037,.037,.046,.045],[1.86,.042,.042,.054,.045],[2,.05,.05,.071,.048],[2.2,.044,.044,.06,.043],[2.5,.033,.033,.041,.034],[2.95,.021,.021,.026,.026]],[[.02,.165,.18,.22,.226],[.2,.128,.138,.168,.174],[.45,.096,.101,.124,.131],[.74,.074,.075,.092,.103],[1,.07,.068,.086,.108],[1.14,.072,.07,.096,.1],[1.34,.065,.064,.09,.083],[1.66,.052,.052,.066,.065],[1.86,.058,.058,.078,.064],[2,.07,.07,.101,.067],[2.2,.062,.062,.084,.06],[2.5,.045,.045,.056,.047],[2.95,.028,.028,.034,.034]]],Cm=e=>It(...ym,e),Lm=[[[.09,[0,.176],[.08,.174],[.15,.144],[.182,.066],[.188,-.006],[.182,-.078],[.164,-.138],[.1,-.186],[0,-.19]],[.18,[0,.21],[.094,.212],[.196,.184],[.198,.082],[.236,.004],[.216,-.066],[.2,-.142],[.146,-.212],[0,-.206]],[.27,[0,.214],[.1,.224],[.226,.216],[.18,.112],[.24,.004],[.204,-.044],[.193,-.074],[.146,-.186],[0,-.186]],[.355,[0,.198],[.094,.212],[.226,.212],null,[.216,-.012],[.178,-.052],[.17,-.068],[.129,-.158],[0,-.164]],[.435,[0,.166],[.078,.182],[.196,.178],null,[.178,-.014],[.149,-.06],[.141,-.074],[.108,-.14],[0,-.148]],[.52,[0,.13],[.06,.142],[.132,.124],[.12,.054],[.134,-.012],[.121,-.06],[.113,-.073],[.088,-.128],[0,-.136]],[.64,[0,.1],[.046,.107],[.084,.084],[.09,.034],[.104,-.01],[.096,-.049],[.089,-.062],[.071,-.114],[0,-.123]],[.77,[0,.081],[.041,.087],[.071,.067],[.08,.026],[.092,-.012],[.085,-.048],[.078,-.06],[.062,-.106],[0,-.115]],[.885,[0,.078],[.041,.091],[.072,.072],[.076,.024],[.078,-.022],[.072,-.066],[.064,-.077],[.052,-.114],[0,-.123]],[.96,[0,.05],[.03,.057],[.05,.043],[.053,.006],[.052,-.04],[.046,-.083],[.038,-.086],[.03,-.108],[0,-.115]]],[[.07,[0,.172],[.08,.17],[.158,.142],[.196,.068],[.208,-.01],[.202,-.092],[.186,-.162],[.114,-.216],[0,-.21]],[.165,[0,.182],[.09,.19],[.196,.166],[.206,.086],[.25,.008],[.228,-.074],[.214,-.16],[.152,-.25],[0,-.22]],[.265,[0,.174],[.09,.188],[.216,.17],[.186,.106],[.236,.028],[.202,-.042],[.192,-.078],[.142,-.206],[0,-.192]],[.335,[0,.162],[.082,.18],[.212,.156],null,[.216,.02],[.18,-.054],[.17,-.074],[.126,-.176],[0,-.172]],[.405,[0,.146],[.07,.165],[.186,.136],null,[.184,.014],[.157,-.062],[.148,-.078],[.112,-.156],[0,-.158]],[.48,[0,.128],[.056,.146],[.136,.112],[.116,.064],[.148,.01],[.134,-.06],[.126,-.074],[.096,-.142],[0,-.148]],[.62,[0,.102],[.044,.12],[.088,.086],[.082,.042],[.118,0],[.108,-.05],[.1,-.063],[.077,-.124],[0,-.133]],[.765,[0,.082],[.039,.099],[.072,.068],[.073,.028],[.098,-.012],[.092,-.054],[.084,-.066],[.066,-.112],[0,-.121]],[.88,[0,.07],[.042,.092],[.071,.068],[.07,.022],[.077,-.028],[.073,-.076],[.064,-.087],[.053,-.126],[0,-.137]],[.955,[0,.028],[.026,.038],[.045,.026],[.048,-.006],[.049,-.05],[.044,-.1],[.036,-.1],[.029,-.128],[0,-.137]]]],Ec=e=>It(...Lm,e),va={cute:{label:"Cute",lids:[[-58,10],[-45,33],[-17,46],[17,40],[44,19],[58,-10],[45,-30],[16,-42],[-17,-40],[-46,-19]],rest:{surprised:.45,happy:.55},eye:1.14,dome:.03,ledge:-.016,jaw:-.006,fangs:.55,gaze:{iris:.82,slit:.27,tall:.5,white:"#fbf5ee",light:1.2},pose:{neck:[-3,-1,1,2],head:-9,tilt:7,look:1.15,raise:0,open:0,tail:1.25,lift:12,breath:1.1}},fierce:{label:"Fierce",lids:[[-61,20],[-46,29],[-17,23],[17,8],[43,-8],[58,-19],[44,-25],[16,-27],[-17,-20],[-46,-2]],rest:{angry:.95},eye:.98,dome:-.036,ledge:.022,jaw:.02,fangs:1.35,gaze:{iris:.64,slit:.085,tall:.56,white:"#f1dfc6",light:.8},pose:{neck:[17,13,-2,-7],head:-23,tilt:0,look:.75,raise:9,open:.05,tail:1.2,lift:4,breath:1.7}},evil:{label:"Evil",lids:[[-63,27],[-47,31],[-17,19],[17,2],[43,-13],[60,-23],[44,-26],[16,-21],[-17,-8],[-47,10]],rest:{angry:.85,happy:.7},eye:.94,dome:-.046,ledge:.018,jaw:-.004,fangs:1.55,gaze:{iris:.6,slit:.05,tall:.6,white:"#251726",light:.45},pose:{neck:[27,12,-12,-17],head:-7,tilt:-5,look:.6,raise:14,open:-.03,tail:.8,lift:-2,breath:.8}},aloof:{label:"Aloof",lids:[[-61,13],[-46,18],[-17,19],[17,12],[43,-1],[58,-15],[44,-23],[16,-29],[-17,-24],[-46,-7]],rest:{surprised:.5,sad:.12},eye:.98,dome:.004,ledge:-.006,jaw:-.013,fangs:.75,gaze:{iris:.7,slit:.1,tall:.6,white:"#f6f3f4",light:.9},pose:{neck:[-13,-7,-1,6],head:-7,tilt:2,turn:9,look:.6,raise:3,open:-.04,tail:.5,lift:0,breath:.7}},bored:{label:"Bored",lids:[[-59,-15],[-46,-4],[-17,6],[17,11],[43,7],[57,-10],[44,-26],[16,-38],[-17,-38],[-46,-27]],rest:{sad:1},eye:1.04,dome:-.008,ledge:.008,jaw:.024,fangs:.85,gaze:{iris:.74,slit:.2,tall:.44,white:"#f0e8dc",light:.55},pose:{neck:[16,15,6,0],head:-31,tilt:3,look:.45,raise:-15,open:.02,tail:.32,lift:-8,breath:.9,yawn:!0}},intense:{label:"Intense",lids:[[-60,17],[-46,32],[-17,33],[17,17],[43,-2],[58,-17],[44,-21],[16,-25],[-17,-19],[-46,-3]],rest:{angry:.5},eye:1.04,dome:-.028,ledge:.016,jaw:.004,fangs:1.05,gaze:{iris:.5,slit:.06,tall:.3,white:"#fbf4e8",light:.75},pose:{neck:[10,14,1,-9],head:-21,tilt:0,look:.14,raise:5,open:0,tail:.42,lift:6,breath:.5}}},Pm={lids:[[-60,16],[-46,31],[-17,38],[17,27],[43,5],[58,-14],[44,-24],[16,-32],[-17,-28],[-46,-9]],rest:{},eye:1,dome:0,ledge:0,jaw:0,fangs:1,gaze:va.fierce.gaze,pose:{neck:[0,0,0,0],head:0,tilt:0,look:1,raise:0,open:0,tail:1,lift:0,breath:1}},Gi=(e,t)=>e<t?e*1048576+t:t*1048576+e;function Js(e){const t=new Int32Array(e.length+1);return e.forEach((n,i)=>t[i+1]=t[i]+n.length),{start:t,index:Int32Array.from(e.flat())}}function Qs({size:e,data:t,start:n,index:i,sharp:r=new Map}){const o=t.length/e,a=n.length-1,s=i.length,l=new Map,c=[],u=[],d=new Int32Array(s),f=new Int32Array(s);for(let R=0;R<a;R++)for(let v=n[R];v<n[R+1];v++){const T=v+1<n[R+1]?v+1:n[R];f[T]=v;const w=i[v],L=i[T],I=Gi(w,L);let N=l.get(I);if(N===void 0)l.set(I,N=c.length/2),c.push(w,L),u.push(R,-1);else if(u[2*N+1]<0)u[2*N+1]=R;else throw Error("An edge of the cage has more than two faces");d[v]=N}const h=c.length/2,g=new Float32Array((o+h+a)*e),_=new Map;for(let R=0;R<a;R++){const v=(o+h+R)*e,T=n[R+1]-n[R];for(let w=n[R];w<n[R+1];w++)for(let L=0,I=i[w]*e;L<e;L++)g[v+L]+=t[I+L]/T}const m=new Uint8Array(o),p=new Uint8Array(o),E=new Uint8Array(o),M=new Float32Array(o),S=new Float32Array(o*e),x=new Float32Array(o*e);for(let R=0;R<h;R++){const v=c[2*R],T=c[2*R+1],w=u[2*R],L=u[2*R+1],I=L<0?9:r.get(Gi(v,T))??0,N=Math.min(1,I),H=(o+R)*e;p[v]++,p[T]++,I>0&&(E[v]++,E[T]++,M[v]+=I,M[T]+=I,I>1&&L>=0&&_.set(Gi(v,o+R),I-1).set(Gi(T,o+R),I-1));for(let U=0;U<e;U++){const O=t[v*e+U],k=t[T*e+U],$=(O+k)/2,Q=L<0?$:(O+k+g[(o+h+w)*e+U]+g[(o+h+L)*e+U])/4;g[H+U]=Q+($-Q)*N,x[v*e+U]+=2*$,x[T*e+U]+=2*$,I>0&&(S[v*e+U]+=k,S[T*e+U]+=O)}}for(let R=0;R<a;R++)for(let v=n[R];v<n[R+1];v++){const T=i[v];m[T]++;for(let w=0;w<e;w++)x[T*e+w]+=g[(o+h+R)*e+w]}for(let R=0;R<o;R++){const v=p[R];if(!v)continue;const T=E[R]>2||E[R]===2&&m[R]===1,w=E[R]<2?0:Math.min(1,M[R]/E[R]);for(let L=0;L<e;L++){const I=R*e+L,N=t[I],H=m[R]===v?(x[I]/v+(v-3)*N)/v:N,U=T?N:.75*N+S[I]/8;g[I]=H+(U-H)*w}}const b=new Int32Array(4*s),A=new Int32Array(s+1);for(let R=0;R<a;R++)for(let v=n[R];v<n[R+1];v++)A[v+1]=4*(v+1),b.set([i[v],o+d[v],o+h+R,o+d[f[v]]],4*v);return{size:e,data:g,start:A,index:b,sharp:_}}const na=e=>6/(4+2*Math.cos(2*Math.PI/e)),{sin:el,cos:Um,PI:Dm}=Math,gn=8,Im=na(2*gn);function Rr({k:e,line:t,adult:n}){const i=e.bulk,r=bm(n),o=l=>{const[c,u,d]=r(l),f=l<8?se(i**.55,i**.9,l/8):l<12?i:se(i,i**.6*e.head**.35,G(l,12,15));return[c*f,u*f,d*f]},a=l=>{const c=t.at(l),u=t.along(l),d=[0,u[2],-u[1]],[f,h,g]=o(l);return(_,m=Im)=>{const p=_*Dm/gn,E=Um(p),M=el(p),S=E>0?E*h*(1+.05*E**8):E*g,x=M*f*(E<0?1+.07*el(2*p)**2:1);return n&&(m*=1+n*Am(l,_)),j([x*m,c[1],c[2]],d,S*m)}};return{half:a,thick:o,skin:(l,c,u=0)=>{const d=a(l)(c,1),f=We(be(d,t.at(l)));return{at:j(d,f,-u),out:f,along:t.along(l)}}}}const{sin:or,cos:ar,PI:Nm}=Math,Gn=e=>e*Nm/180,Sc={neck:[.62,1.5,.52,1.42],tail:[.6,1.45,.56,1.36],wings:[.66,1.32,.5,1.52],bulk:[.8,1.32,1.2,1],legs:[.76,1.28,.7,1.06],head:[.8,1.45,1.72,1],snout:[.7,1.35,.6,.96],eyes:[.78,1.42,1.26,.62],horns:[.5,1.5,.26,1.08],spikes:[.45,1.8,.4,1.25]},Om=Object.keys(Sc),Fm=[.5,2.2],l_={hatchling:0,young:.5,grown:1},sr=[.17,.6,1.5],Bm={wyvern:{size:1.45,wings:1.34,tail:1.95,back:1.42,second:.6}},tl={straight:(e,t,n)=>[e,t,n],hooked(e,t,n,i){const r=G(n,.83,1);return i?[e*(1-.2*r),t+.008*r,n-.045*r]:[e*(1-.26*r),t+.034*Pt(n,.76,.27)*G(t,-.03,.06)-.052*r**1.4,n+.03*r]},broad(e,t,n,i){const r=G(n,.48,.8);return[e*(1+.46*r),i?t-.012*r:t*(1-.14*r*G(t,0,.05)),n-.035*G(n,.9,1)]},upturned(e,t,n){return[e*(1-.05*G(n,.5,.8)),t-.026*Pt(n,.65,.2)*G(t,0,.07)+.04*G(n,.72,.96),n-.01*G(n,.9,1)]}},en=8,yr=4,Mc=en+1,nl=Mc+1,Hi=Mc+2,fr=Hi+yr+1;function Hm({kind:e="wyvern",shape:t={},parts:n={},character:i,size:r=0,legendary:o=!1}={},a=1){const s=rt(1-2*a),l=rt(2*a-1),c=(D,ie)=>It(D,ie,l),u=va[i]??Pm,d=u.pose.neck.reduce((D,ie)=>D+ie),f=d>0?c(1,.6):1,h={...u.pose,neck:u.pose.neck.map(D=>D*f),head:u.pose.head+(1-f)*d},g={...u,pose:h,dome:u.dome*c(1,.7)+.03*s,ledge:u.ledge-.05*s},_={},m=(D,[ie,ae])=>(D=rt((D??0)/100,-1,1),D<0?ie**-D:ae**D);for(const[D,ie]of Object.entries(Sc))_[D]=m(t[D],ie)**se(.62,1,a)*ie[2]**s*ie[3]**l;_.eyes=rt(_.eyes*g.eye,c(.72,.46),c(1.6,1));const p=o&&Bm[e],E=se(.5,1,a);if(p)for(const D of["wings","tail"])_[D]*=p[D]**E;const M=m(r,Fm)*(p?p.size**E:1)*sr[1]*(sr[0]/sr[1])**s*(sr[2]/sr[1])**l,S=_.bulk,x=S**.75,[b,A,R]=[c(.19,.24),c(.085,.12),_.legs],v={hip:[c(.21,.29)*S,A+c(.955,.98)*R,-.27],knee:[b+c(.17,.23)*S,A+c(.665,.655)*R,-.27+c(.36,.42)*R],heel:[b+c(.15,.19)*S,A+c(.3,.335)*R,-.27+c(.03,0)*R],ball:[b+c(.16,.2)*S,A,-.27+c(.255,.275)*R]},T=se(c(.39,.52),.29,s)*(p?p.back**E:1),w=[0,v.hip[1]+c(.07,.09),c(-.24,-.26)],L=j(w,[0,c(.075,.13),T]),I=j(L,[0,c(.105,.16),T]),N=[j(I,[0,c(.14,.26),c(.27,.3)])];for(const[D,ie]of c([[.17,.2],[.23,.1],[.225,.055],[.14,.14]],[[.2,.2],[.25,.09],[.24,.015],[.16,.09]]))N.push(j(N.at(-1),[0,D*_.neck,ie*_.neck]));const H=N.pop(),U=[j(w,[0,c(-.03,-.06),c(-.32,-.42)])];c([[.34,-8],[.34,-10],[.33,-9],[.32,-6],[.31,-2],[.3,3],[.28,8],[.27,12]],[[.34,-15],[.34,-17],[.33,-14],[.32,-8],[.31,-1],[.3,6],[.28,12],[.27,16]]).forEach(([D,ie])=>U.push(j(U.at(-1),[0,or(Gn(ie)),-ar(Gn(ie))],D*_.tail)));const O=Gn(-15),k=[0,or(O),ar(O)],$=[0,ar(O),-or(O)],Q=.86*_.head,ne=tl[n.snout]??tl.straight,ue={at:H,front:k,up:$,size:Q,place(D,ie,ae,Ae=!1){return[D,ie,ae]=ne(D,ie,ae,Ae),j(j(j(H,[D*Q,0,0]),$,ie*Q),k,(ae>.5?.5+(ae-.5)*_.snout:ae)*Q)},inverse(D,ie,ae){const Ae=be([D,ie,ae],H),Me=Sn(Ae,k)/Q;return[D/Q,Sn(Ae,$)/Q,Me>.5?.5+(Me-.5)/_.snout:Me]}},me=dn([...U.toReversed(),w,L,I,...N,H,j(H,k,.3*Q)]),le=1.25*_.wings,V=j(I,[c(.225,.33)*S,c(.165,.225)*S,.05]),B=V[1]*m(t.wings,[.95,1.1])*(p?1.05:1),z=j(V,We([.8,.28,-.55]),se(.56,.32,s)*B),J=j(z,We([.75,.22,.52]),se(.98,.54,s)*B),ce=[{length:2.2,way:[.955,.07,-.285],arch:.075,slim:[1,0]},{length:2.05,way:[.79,.02,-.61],arch:.065,slim:[1,0]},{length:1.8,way:[.5,-.03,-.865],arch:.055,slim:[.96,3]},{length:1.5,way:[.13,-.075,-.99],arch:.045,slim:[.88,7]}].map(({length:D,way:ie,arch:ae,slim:[Ae,Me]})=>{const fe=D*le*(p?Ae:1),pe=xr(We(ie),[0,1,0],p?Gn(-Me):0),ke=Ln([-pe[2],0,pe[0]],pe);return{length:fe,at:Le=>j(j(j(J,pe,.03+(fe-.03)*Le),ke,-4*ae*fe*Le*(1-Le)*-1),[0,1,0],.16*fe*Le*(1-Le)),way:pe,ahead:ke}});ce.forEach((D,ie)=>D.name="Finger"+(ie+1));const ee=We([.42,.34,.84]),Re=[{name:"",bone:"chest",base:j(I,[.08*S,.13*S,.06]),shoulder:V,elbow:z,wrist:J,thumb:ee,ribs:ce,limb:x,span:le,flank:[[11.35,1.75],[p?9.9:9.75,2.3]]}],{skin:Ie,thick:F}=Rr({k:_,line:me,adult:l});if(p){const D=p.second*E**.5,ie=Ie(8.85,1.25,.06),ae=Me=>xr(Me,[0,1,0],Gn(30)),Ae=Me=>j(ie.at,ae(be(Me,V)),D);Re.push({name:"Back",bone:"hips",base:ft(me.at(8.85),ie.at,.45),shoulder:ie.at,elbow:Ae(z),wrist:Ae(J),thumb:ae(ee),limb:x*D,span:le*D,ribs:ce.map(Me=>({...Me,length:Me.length*D,at:fe=>Ae(Me.at(fe)),way:ae(Me.way),ahead:ae(Me.ahead)})),flank:[[8.65,1.25],[6.4,1.7]],put:Ae,way:ae})}for(const D of Re){const[ie,ae]=D.flank[1],Ae=Ie(ie,ae,.02).at,Me=D.ribs[3].at(.995);D.web={tip:Me,tail:Ae,middle:ft(Me,Ae,.5),bone:Ri(ie).reduce((fe,pe)=>pe[1]>fe[1]?pe:fe)[0]}}const Be={at:ue.place(...c([.092,.092,.382],[.13,.086,.372])),radius:.098*Q*_.eyes,gaze:We(j(j(at([1,0,0],or(Gn(56))),k,ar(Gn(56))),$,.04))},Ce=[],ge=(D,ie,ae,Ae,Me=[1,0,0])=>{const fe=We(be(Ae,ae)),pe=Ln(Me,fe);Ce.push({name:D,parent:ie,at:ae,tip:Ae,axes:[pe,fe,Ct(pe,fe)]})};ge("root",null,[0,0,0],[0,0,.5]),ge("hips","root",w,L),ge("spine","hips",L,I),ge("chest","spine",I,N[0]),N.forEach((D,ie)=>ge("neck"+(ie+1),ie?"neck"+ie:"chest",D,N[ie+1]??H)),ge("head","neck"+yr,H,ue.place(0,.02,.6));const oe=ue.place(0,c(-.05,-.06),c(.15,.13));ge("jaw","head",oe,ue.place(0,-.1,.9,!0));for(let D=0;D<3;D++)ge("tongue"+(D+1),D?"tongue"+D:"jaw",ue.place(0,-.085,.3+.2*D,!0),ue.place(0,-.085,.5+.2*D,!0));for(let D=0;D<en;D++)ge("tail"+(D+1),D?"tail"+D:"hips",U[D],U[D+1]);const Se=(D,ie,ae,Ae,Me,fe)=>{ge("left"+D,fe?ie:"left"+ie,ae,Ae,Me);const{axes:pe}=Ce.at(-1);Ce.push({name:"right"+D,parent:fe?ie:"right"+ie,at:_n(ae),tip:_n(Ae),axes:[at(_n(pe[0]),-1),_n(pe[1]),_n(pe[2])]})};Se("Eye","head",Be.at,j(Be.at,Be.gaze,.1),$,!0),Se("UpperLeg","hips",v.hip,v.knee,[1,0,0],!0),Se("LowerLeg","UpperLeg",v.knee,v.heel),Se("Foot","LowerLeg",v.heel,v.ball),Se("Toes","Foot",v.ball,j(v.ball,[0,-.02,.2]));const de=(.75+.25*x)*se(c(1,1.42),1.15,s),De=[{name:"OuterToe",from:[.05,-.012,.055],angle:27,length:.23},{name:"MiddleToe",from:[0,-.008,.075],angle:2,length:.27},{name:"InnerToe",from:[-.05,-.012,.055],angle:-23,length:.225},{name:"BackToe",from:[-.004,0,-.045],angle:184,length:.15}].map(D=>{const ie=[or(Gn(D.angle)),0,ar(Gn(D.angle))],ae=j(v.ball,D.from,de),Ae=D.length*de,Me=j(j(ae,ie,.46*Ae),[0,.012*de-.02,0]),fe=j(j(ae,ie,Ae),[0,.028-ae[1],0]),pe=[ie[2],0,-ie[0]];return Se(D.name+"1","Toes",ae,Me,pe),Se(D.name+"2",D.name+"1",Me,fe,pe),{...D,at:ae,middle:Me,tip:fe,way:ie,across:pe}}),qe=[0,1,0];for(const{name:D,bone:ie,base:ae,shoulder:Ae,elbow:Me,wrist:fe,ribs:pe,thumb:ke,limb:Oe,web:Le}of Re){Se(D+"Shoulder",ie,ae,Ae,qe,!0),Se(D+"UpperArm",D+"Shoulder",Ae,Me,qe),Se(D+"LowerArm",D+"UpperArm",Me,fe,qe),Se(D+"Web",D+"UpperArm",Me,Le.middle,qe),Se(D+"Hand",D+"LowerArm",fe,j(fe,pe[1].way,.15),qe),Se(D+"Thumb",D+"Hand",fe,j(fe,ke,.3*Oe),qe);for(const Ye of pe)[0,.36,.7].forEach((W,Ee)=>Se(D+Ye.name+"ABC"[Ee],D+(Ee?Ye.name+"ABC"[Ee-1]:"Hand"),Ye.at(W),Ye.at([.36,.7,1][Ee]),qe))}const ze=be(z,V),C=be(J,z),y={shoulder:V,upper:We(ze),lower:We(C),back:We(Ct(C,ze)),lengths:[ut(ze),ut(C)],high:c(.043,.066)*x*_.wings**.35},[X,Z]=({club:[.14,.27],fan:[.3,.32],blade:[.1,.44],spikes:[.1,.22]}[n.tail]??[0,0]).map(D=>D*_.spikes**.8),q={high:D=>Math.max(1.08*F(D)[2],D<.6?X:0)+.015,beyond:Z};return{...pm(w[1]*M),k:_,face:g,grown:a,child:s,adult:l,scale:M,limb:x,line:me,hips:w,spine:L,chest:I,neck:N,skull:H,tail:U,head:ue,jaw:oe,eye:Be,leg:v,toes:De,foot:de,wings:Re,arm:y,trail:q,joints:Ce}}const km=[...Array.from({length:en},(e,t)=>["tail"+(en-t),t,t+1]),["hips",en,nl],["spine",nl,Hi],["chest",Hi,Hi+1],...Array.from({length:yr},(e,t)=>["neck"+(t+1),Hi+1+t,Hi+2+t]),["head",fr,1/0]];function Ri(e){const t=[];for(const[n,i,r]of km){const o=(i?G(e,i-.5,i+.5):1)*(r<1/0?1-G(e,r-.5,r+.5):1);o>0&&t.push([n,o])}return t}function Xi(e){return t=>{const n=[];return e.forEach(([i,r,o],a)=>{const s=e[a+1],l=(a?G(t,i-o,i+o):1)*(s?1-G(t,s[0]-s[2],s[0]+s[2]):1);l>0&&n.push([r,l])}),n}}const mr=(e,t,n)=>{const i=new Map;for(const[r,o]of[[e,1-n],[t,n]])for(const[a,s]of r)s*o>0&&i.set(a,(i.get(a)??0)+s*o);return[...i]},Kr=e=>e.replace(/^(left|right)/,t=>t==="left"?"right":"left");class Ea{at=[];normal=[];uv=[];hold=[];index=[];morph={};point(t,n,i,r){return this.at.push(t),this.normal.push(n),this.uv.push(i),this.hold.push(r)-1}tube(t,{uv:n,hold:i}){const r=t[0].length,o=t.length-1,a=t.map(f=>at(f.reduce((h,g)=>j(h,g)),1/r));let s=[0];for(let f=1;f<=o;f++)s.push(s[f-1]+ut(be(a[f],a[f-1])));const l=Ct(be(t[1][1],t[1][0]),be(t[o>1?2:1][0],t[o>1?1:0][0])),c=Sn(l,be(t[1][0],a[1]))>0?1:-1,u=t.map((f,h)=>{const g=s[h]/s[o];return Array.from({length:r+1},(_,m)=>{const p=be(f[(m+1)%r],f[(m+r-1)%r]),E=be(t[Math.min(o,h+1)][m%r],t[Math.max(0,h-1)][m%r]);let M=We(at(Ct(p,E),c));return ut(M)>.5||(M=We(be(f[m%r],a[h]))),this.point(f[m%r],M,n(m/r,g,h),i(g,h))})}),d=(f,h,g,_)=>c>0?this.index.push(f,h,g,f,g,_):this.index.push(f,g,h,f,_,g);for(let f=0;f<o;f++)for(let h=0;h<r;h++)d(u[f][h],u[f][h+1],u[f+1][h+1],u[f+1][h]);for(const[f,h]of[[0,1],[o,o-1]]){const g=s[f]/s[o],_=We(be(a[f],a[h])),m=this.point(a[f],_,n(.5,g,f),i(g,f));for(let p=0;p<r;p++){const[E,M]=f===0==c>0?[u[f][p+1],u[f][p]]:[u[f][p],u[f][p+1]];this.index.push(m,E,M)}}return u}sheet(t,{uv:n,hold:i,thick:r=.003,edge:o=[]}){const a=t.length-1,s=t[0].length-1,l=(f,h)=>o.includes("end")&&h===s||o.includes("left")&&f===0||o.includes("right")&&f===a,c=(f,h)=>t[Math.min(a,Math.max(0,f))][Math.min(s,Math.max(0,h))],u=t.map((f,h)=>f.map((g,_)=>We(Ct(be(c(h+1,_),c(h-1,_)),be(c(h,_+1),c(h,_-1))))));for(const f of u)for(let h=s;h>=0;h--)ut(f[h])||(f[h]=f[Math.min(s,h+1)]);for(const[f,h]of[[0,1],[a,a-1]])for(let g=0;g<=s;g++)ut(u[f][g])||(u[f][g]=u[h][g]);const d=[1,-1].map(f=>t.map((h,g)=>h.map((_,m)=>{const p=u[g][m];if(!l(g,m))return this.point(j(_,p,f*r),at(p,f),n(g/a,m/s,g,m),i(g/a,m/s,g,m));let E=[0,0,0];return o.includes("end")&&m===s&&(E=j(E,We(be(_,c(g,s-1))))),o.includes("left")&&g===0&&(E=j(E,We(be(_,c(1,m))))),o.includes("right")&&g===a&&(E=j(E,We(be(_,c(a-1,m))))),this.point(_,We(j(Ln(E,p),p,f*.25)),n(g/a,m/s,g,m),i(g/a,m/s,g,m))})));for(const[f,h]of[[d[0],1],[d[1],-1]])for(let g=0;g<a;g++)for(let _=0;_<s;_++){const[m,p,E,M]=[f[g][_],f[g+1][_],f[g+1][_+1],f[g][_+1]];h>0?this.index.push(m,p,E,m,E,M):this.index.push(m,E,p,m,M,E)}}mirror(t=0,n=0){const i=this.at.length,r=this.index.length,o=i-t;for(let a=t;a<i;a++)this.point(_n(this.at[a]),_n(this.normal[a]),this.uv[a],this.hold[a].map(([s,l])=>[Kr(s),l]));for(let a=n;a<r;a+=3)this.index.push(this.index[a]+o,this.index[a+2]+o,this.index[a+1]+o)}get mark(){return[this.at.length,this.index.length]}}function Bn(e,t,{sides:n=8,front:i=[0,1,0],shape:r=null}={}){const o=e.length-1;let a=[0];for(let l=1;l<=o;l++)a.push(a[l-1]+ut(be(e[l],e[l-1])));let s=i;return e.map((l,c)=>{const u=We(be(e[Math.min(o,c+1)],e[Math.max(0,c-1)]));s=Ln(s,u);const d=Ct(u,s),f=a[c]/a[o],h=t(f),[g,_]=Array.isArray(h)?h:[h,h];return Array.from({length:n},(m,p)=>{const E=p/n*En,[M,S]=r?r(Math.sin(E),Math.cos(E)):[Math.sin(E),Math.cos(E)];return j(j(l,d,M*g),s,S*_)})})}const Hn=(e,t)=>Array.from({length:t},(n,i)=>e.at(i/(t-1)*e.last));function c_(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},a={},s=e[0].morphTargetsRelative,l=new Qi;let c=0;for(let u=0;u<e.length;++u){const d=e[u];let f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.attributes[h]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(s!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(d.morphAttributes[h])}if(t){let h;if(n)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(n){let u=0;const d=[];for(let f=0;f<e.length;++f){const h=e[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+u);u+=e[f].attributes.position.count}l.setIndex(d)}for(const u in o){const d=il(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let _=0;_<a[u].length;++_)h.push(a[u][_][f]);const g=il(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function il(e){let t,n,i,r=-1,o=0;for(let c=0;c<e.length;++c){const u=e[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*n}const a=new t(o),s=new si(a,n,i);let l=0;for(let c=0;c<e.length;++c){const u=e[c];if(u.isInterleavedBufferAttribute){const d=l/n;for(let f=0,h=u.count;f<h;f++)for(let g=0;g<n;g++){const _=u.getComponent(f,g);s.setComponent(f+d,g,_)}}else a.set(u.array,l);l+=u.count*n}return r!==void 0&&(s.gpuType=r),s}function f_(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},i=e.getIndex(),r=e.getAttribute("position"),o=i?i.count:r.count;let a=0;const s=Object.keys(e.attributes),l={},c={},u=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let E=0,M=s.length;E<M;E++){const S=s[E],x=e.attributes[S];l[S]=new x.constructor(new x.array.constructor(x.count*x.itemSize),x.itemSize,x.normalized);const b=e.morphAttributes[S];b&&(c[S]||(c[S]=[]),b.forEach((A,R)=>{const v=new A.array.constructor(A.count*A.itemSize);c[S][R]=new A.constructor(v,A.itemSize,A.normalized)}))}const h=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=h*_;for(let E=0;E<o;E++){const M=i?i.getX(E):E;let S="";for(let x=0,b=s.length;x<b;x++){const A=s[x],R=e.getAttribute(A),v=R.itemSize;for(let T=0;T<v;T++)S+=`${~~(R[d[T]](M)*_+m)},`}if(S in n)u.push(n[S]);else{for(let x=0,b=s.length;x<b;x++){const A=s[x],R=e.getAttribute(A),v=e.morphAttributes[A],T=R.itemSize,w=l[A],L=c[A];for(let I=0;I<T;I++){const N=d[I],H=f[I];if(w[H](a,R[N](M)),v)for(let U=0,O=v.length;U<O;U++)L[U][H](a,v[U][N](M))}}n[S]=a,u.push(a),a++}}const p=e.clone();for(const E in e.attributes){const M=l[E];if(p.setAttribute(E,new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),E in c)for(let S=0;S<c[E].length;S++){const x=c[E][S];p.morphAttributes[E][S]=new x.constructor(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)}}return p.setIndex(u),p}function d_(e,t){if(t===Rf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Ms||t===yf){let n=e.getIndex();if(n===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=n.count-2,r=[];if(t===Ms)for(let a=1;a<=i;a++)r.push(n.getX(0)),r.push(n.getX(a)),r.push(n.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(n.getX(a)),r.push(n.getX(a+1)),r.push(n.getX(a+2))):(r.push(n.getX(a+2)),r.push(n.getX(a+1)),r.push(n.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}new it;new Kt;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye(0,1,0);new ye;new ye;new ye(0,0,1);new ye;new ye;new ye;new ye(0,0,1);var zm=Object.defineProperty,rl=Object.getOwnPropertySymbols,Gm=Object.prototype.hasOwnProperty,Vm=Object.prototype.propertyIsEnumerable,ol=(e,t,n)=>t in e?zm(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,al=(e,t)=>{for(var n in t||(t={}))Gm.call(t,n)&&ol(e,n,t[n]);if(rl)for(var n of rl(t))Vm.call(t,n)&&ol(e,n,t[n]);return e},xi=(e,t,n)=>new Promise((i,r)=>{var o=l=>{try{s(n.next(l))}catch(c){r(c)}},a=l=>{try{s(n.throw(l))}catch(c){r(c)}},s=l=>l.done?i(l.value):Promise.resolve(l.value).then(o,a);s((n=n.apply(e,t)).next())}),Wm={"":3e3,srgb:3001};function Xm(e,t){parseInt(Er,10)>=152?e.colorSpace=t:e.encoding=Wm[t]}var $m=class{get pending(){return Promise.all(this._pendings)}constructor(e,t){this._parser=e,this._materialParams=t,this._pendings=[]}assignPrimitive(e,t){t!=null&&(this._materialParams[e]=t)}assignColor(e,t,n){if(t!=null){const i=new it().fromArray(t);n&&i.convertSRGBToLinear(),this._materialParams[e]=i}}assignTexture(e,t,n){return xi(this,null,function*(){const i=xi(this,null,function*(){if(t!=null){const r=yield this._parser.assignTexture(this._materialParams,e,t);if(r==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}n&&Xm(r,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(e,t,n){return xi(this,null,function*(){return this.assignTexture(e,t!=null?{index:t}:void 0,n)})}},Ym=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,Km=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

    mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

      vec3 q0 = dFdx( eye_pos.xyz );
      vec3 q1 = dFdy( eye_pos.xyz );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = surf_norm;

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

      return mat3( T * scale, B * scale, N );

    }

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

  #ifdef FLAT_SHADED

    vec3 fdx = dFdx( vViewPosition );
    vec3 fdy = dFdy( vViewPosition );
    vec3 normal = normalize( cross( fdx, fdy ) );

  #else

    vec3 normal = normalize( vNormal );

    #ifdef DOUBLE_SIDED

      normal *= faceDirection;

    #endif

  #endif

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn[0] *= faceDirection;
      tbn[1] *= faceDirection;

    #endif

  #endif

  #ifdef USE_CLEARCOAT_NORMALMAP

    #ifdef USE_TANGENT

      mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn2[0] *= faceDirection;
      tbn2[1] *= faceDirection;

    #endif

  #endif

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

    DirectionalLight directionalLight;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow directionalLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

      directionalLight = directionalLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,Zm={None:"none"},sl={None:"none",ScreenCoordinates:"screenCoordinates"},jm={3e3:"",3001:"srgb"};function Po(e){return parseInt(Er,10)>=152?e.colorSpace:jm[e.encoding]}var Tc=class extends di{constructor(e={}){var t;super({vertexShader:Ym,fragmentShader:Km}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=oc,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=Zm.None,this._outlineWidthMode=sl.None,this._isOutline=!1,e.transparentWithZWrite&&(e.depthWrite=!0),delete e.transparentWithZWrite,e.fog=!0,e.lights=!0,e.clipping=!0,this.uniforms=rc.merge([Pe.common,Pe.normalmap,Pe.emissivemap,Pe.fog,Pe.lights,{litFactor:{value:new it(1,1,1)},mapUvTransform:{value:new tt},colorAlpha:{value:1},normalMapUvTransform:{value:new tt},shadeColorFactor:{value:new it(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new tt},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new tt},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new it(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new tt},parametricRimColorFactor:{value:new it(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new tt},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new it(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new tt},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new tt},outlineWidthFactor:{value:0},outlineColorFactor:{value:new it(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new tt},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(t=e.uniforms)!=null?t:{}]),this.setValues(e),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([n,i])=>`${n}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${Po(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${Po(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${Po(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=n=>{const i=parseInt(Er,10),r=Object.entries(al(al({},this._generateDefines()),this.defines)).filter(([o,a])=>!!a).map(([o,a])=>`#define ${o} ${a}`).join(`
`)+`
`;n.vertexShader=r+n.vertexShader,n.fragmentShader=r+n.fragmentShader,i<154&&(n.fragmentShader=n.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(e){this.uniforms.litFactor.value=e}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get normalMap(){return this.uniforms.normalMap.value}set normalMap(e){this.uniforms.normalMap.value=e}get normalScale(){return this.uniforms.normalScale.value}set normalScale(e){this.uniforms.normalScale.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=e}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(e){this.uniforms.emissiveIntensity.value=e}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(e){this.uniforms.emissiveMap.value=e}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(e){this.uniforms.shadeColorFactor.value=e}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(e){this.uniforms.shadeMultiplyTexture.value=e}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(e){this.uniforms.shadingShiftFactor.value=e}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(e){this.uniforms.shadingShiftTexture.value=e}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(e){this.uniforms.shadingShiftTextureScale.value=e}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(e){this.uniforms.shadingToonyFactor.value=e}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(e){this.uniforms.giEqualizationFactor.value=e}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(e){this.uniforms.matcapFactor.value=e}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(e){this.uniforms.matcapTexture.value=e}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(e){this.uniforms.parametricRimColorFactor.value=e}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(e){this.uniforms.rimMultiplyTexture.value=e}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(e){this.uniforms.rimLightingMixFactor.value=e}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(e){this.uniforms.parametricRimFresnelPowerFactor.value=e}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(e){this.uniforms.parametricRimLiftFactor.value=e}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(e){this.uniforms.outlineWidthMultiplyTexture.value=e}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(e){this.uniforms.outlineWidthFactor.value=e}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(e){this.uniforms.outlineColorFactor.value=e}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(e){this.uniforms.outlineLightingMixFactor.value=e}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(e){this.uniforms.uvAnimationMaskTexture.value=e}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(e){this.uniforms.uvAnimationScrollXOffset.value=e}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(e){this.uniforms.uvAnimationScrollYOffset.value=e}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(e){this.uniforms.uvAnimationRotationPhase.value=e}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(e){this._ignoreVertexColor=e,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(e){this._v0CompatShade=e,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(e){this._debugMode=e,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(e){this._outlineWidthMode=e,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(e){this._isOutline=e,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(e){this._uploadUniformsWorkaround(),this._updateUVAnimation(e)}copy(e){return super.copy(e),this.map=e.map,this.normalMap=e.normalMap,this.emissiveMap=e.emissiveMap,this.shadeMultiplyTexture=e.shadeMultiplyTexture,this.shadingShiftTexture=e.shadingShiftTexture,this.matcapTexture=e.matcapTexture,this.rimMultiplyTexture=e.rimMultiplyTexture,this.outlineWidthMultiplyTexture=e.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=e.uvAnimationMaskTexture,this.normalMapType=e.normalMapType,this.uvAnimationScrollXSpeedFactor=e.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=e.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=e.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=e.ignoreVertexColor,this.v0CompatShade=e.v0CompatShade,this.debugMode=e.debugMode,this.outlineWidthMode=e.outlineWidthMode,this.isOutline=e.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(e){this.uniforms.uvAnimationScrollXOffset.value+=e*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=e*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=e*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){const e=parseInt(Er,10),t=this.outlineWidthMultiplyTexture!==null,n=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:e,OUTLINE:this._isOutline,MTOON_USE_UV:t||n,MTOON_UVS_VERTEX_ONLY:t&&!n,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===sl.ScreenCoordinates}}_updateTextureMatrix(e,t){e.value&&(e.value.matrixAutoUpdate&&e.value.updateMatrix(),t.value.copy(e.value.matrix))}},qm=new Set(["1.0","1.0-beta"]),xc=class Zr{get name(){return Zr.EXTENSION_NAME}constructor(t,n={}){var i,r,o,a;this.parser=t,this.materialType=(i=n.materialType)!=null?i:Tc,this.renderOrderOffset=(r=n.renderOrderOffset)!=null?r:0,this.v0CompatShade=(o=n.v0CompatShade)!=null?o:!1,this.debugMode=(a=n.debugMode)!=null?a:"none",this._mToonMaterialSet=new Set}beforeRoot(){return xi(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(t){return xi(this,null,function*(){t.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(t){return this._getMToonExtension(t)?this.materialType:null}extendMaterialParams(t,n){const i=this._getMToonExtension(t);return i?this._extendMaterialParams(i,n):null}loadMesh(t){return xi(this,null,function*(){var n;const i=this.parser,o=(n=i.json.meshes)==null?void 0:n[t];if(o==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${t}] of glTF but the mesh doesn't exist`);const a=o.primitives,s=yield i.loadMesh(t);if(a.length===1){const l=s,c=a[0].material;c!=null&&this._setupPrimitive(l,c)}else{const l=s;for(let c=0;c<a.length;c++){const u=l.children[c],d=a[c].material;d!=null&&this._setupPrimitive(u,d)}}return s})}_removeUnlitExtensionIfMToonExists(){const i=this.parser.json.materials;i?.map((r,o)=>{var a;this._getMToonExtension(o)&&((a=r.extensions)!=null&&a.KHR_materials_unlit)&&delete r.extensions.KHR_materials_unlit})}_getMToonExtension(t){var n,i;const a=(n=this.parser.json.materials)==null?void 0:n[t];if(a==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${t}] of glTF but the material doesn't exist`);return}const s=(i=a.extensions)==null?void 0:i[Zr.EXTENSION_NAME];if(s==null)return;const l=s.specVersion;if(!qm.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${Zr.EXTENSION_NAME} specVersion "${l}"`);return}return s}_extendMaterialParams(t,n){return xi(this,null,function*(){var i;delete n.metalness,delete n.roughness;const r=new $m(this.parser,n);r.assignPrimitive("transparentWithZWrite",t.transparentWithZWrite),r.assignColor("shadeColorFactor",t.shadeColorFactor),r.assignTexture("shadeMultiplyTexture",t.shadeMultiplyTexture,!0),r.assignPrimitive("shadingShiftFactor",t.shadingShiftFactor),r.assignTexture("shadingShiftTexture",t.shadingShiftTexture,!0),r.assignPrimitive("shadingShiftTextureScale",(i=t.shadingShiftTexture)==null?void 0:i.scale),r.assignPrimitive("shadingToonyFactor",t.shadingToonyFactor),r.assignPrimitive("giEqualizationFactor",t.giEqualizationFactor),r.assignColor("matcapFactor",t.matcapFactor),r.assignTexture("matcapTexture",t.matcapTexture,!0),r.assignColor("parametricRimColorFactor",t.parametricRimColorFactor),r.assignTexture("rimMultiplyTexture",t.rimMultiplyTexture,!0),r.assignPrimitive("rimLightingMixFactor",t.rimLightingMixFactor),r.assignPrimitive("parametricRimFresnelPowerFactor",t.parametricRimFresnelPowerFactor),r.assignPrimitive("parametricRimLiftFactor",t.parametricRimLiftFactor),r.assignPrimitive("outlineWidthMode",t.outlineWidthMode),r.assignPrimitive("outlineWidthFactor",t.outlineWidthFactor),r.assignTexture("outlineWidthMultiplyTexture",t.outlineWidthMultiplyTexture,!1),r.assignColor("outlineColorFactor",t.outlineColorFactor),r.assignPrimitive("outlineLightingMixFactor",t.outlineLightingMixFactor),r.assignTexture("uvAnimationMaskTexture",t.uvAnimationMaskTexture,!1),r.assignPrimitive("uvAnimationScrollXSpeedFactor",t.uvAnimationScrollXSpeedFactor),r.assignPrimitive("uvAnimationScrollYSpeedFactor",t.uvAnimationScrollYSpeedFactor),r.assignPrimitive("uvAnimationRotationSpeedFactor",t.uvAnimationRotationSpeedFactor),r.assignPrimitive("v0CompatShade",this.v0CompatShade),r.assignPrimitive("debugMode",this.debugMode),yield r.pending})}_setupPrimitive(t,n){const i=this._getMToonExtension(n);if(i){const r=this._parseRenderOrder(i);t.renderOrder=r+this.renderOrderOffset,this._generateOutline(t),this._addToMaterialSet(t);return}}_shouldGenerateOutline(t){return typeof t.outlineWidthMode=="string"&&t.outlineWidthMode!=="none"&&typeof t.outlineWidthFactor=="number"&&t.outlineWidthFactor>0}_generateOutline(t){const n=t.material;if(!(n instanceof Cf)||!this._shouldGenerateOutline(n))return;t.material=[n];const i=n.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=fn,t.material.push(i);const r=t.geometry,o=r.index?r.index.count:r.attributes.position.count/3;r.addGroup(0,o,0),r.addGroup(0,o,1)}_addToMaterialSet(t){const n=t.material,i=new Set;Array.isArray(n)?n.forEach(r=>i.add(r)):i.add(n);for(const r of i)this._mToonMaterialSet.add(r)}_parseRenderOrder(t){var n;return(t.transparentWithZWrite?0:19)+((n=t.renderQueueOffsetNumber)!=null?n:0)}};xc.EXTENSION_NAME="VRMC_materials_mtoon";var u_=xc;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new tt;new ye;new ye;new ye;new ye;new Mn;new ye;new ye;new Mn;new ye;new ye;new Mn;new Mn;new ye;new ye;const{sin:yi,cos:sn,PI:gr,max:$i,min:Sa}=Math,no=["under","relief","ink","shade","limb","flesh","open","place"],Jm={under:.5,relief:1,ink:0,shade:0,limb:0,flesh:0,open:1,place:0};let Qm=class{points=[];spots=[];faces=[];sharp=[];point(t,n,i={},r=null){return this.points.push({at:t,hold:n,paint:{...Jm,...i},morph:r})-1}spot(...t){return this.spots.push(t)-1}face(t,n,i){this.faces.push({v:n,t:i,part:t})}strip(t,n,i,r=0,o=n[0].length-1){for(let a=r;a<o;a++)this.face(t,[n[0][a],n[0][a+1],i[0][a+1],i[0][a]],[n[1][a],n[1][a+1],i[1][a+1],i[1][a]])}};const e1={trunk:["body",.006,.006,.878,.372],tail:["body",.006,.384,.994,.566],leg:["body",.006,.578,.6,.994],arm:["body",.612,.578,.994,.848],toes:["body",.612,.86,.994,.994],pads:["body",.89,.006,.994,.372],head:["head",.008,.008,.992,.62],nose:["head",.008,.64,.22,.992],mouth:["head",.24,.64,.992,.992]},Kn=e=>{const[,t,n,i,r]=e1[e];return(o,a)=>[se(t,i,o),se(n,r,a)]},Vi={trunk:32,leg:20,arm:16};function t1(e,t=!1){const n=new Qm,{k:i,limb:r,line:o}=e,a=i.bulk,{half:s,thick:l}=Rr(e),c=[0,.4,1,2,3,4,5,6,6.8,7.45,8,8.4,8.72,9.04,9.36,9.72,10.12,10.5,10.82,11.12,11.42,11.7,12,12.35,12.75,13.2,13.7,14.2,14.7,15.2,15.65,16],u=c.indexOf(8.4),d=c.indexOf(10.82),f=(v,T)=>v>=u&&v<u+3&&T>=3&&T<6,h=(v,T)=>v>=d&&v<d+3&&T>=1&&T<4;let g=0,_;const m=c.map((v,T)=>{const w=s(v),[L,I,N]=l(v),H=En*Math.sqrt((L*L+((I+N)/2)**2)/2),U=o.at(v);_&&(g+=ut(be(U,_.o))/((H+_.around)/2)*Vi.trunk),_={o:U,around:H};const O=Array.from({length:gn+1},(k,$)=>{const Q=(V,B,z)=>{const J=$i(V-T,T-V-3,0),ce=$i(B-$,$-z,0);return Math.hypot(J,ce)},ne=Q(u,3,6),ue=Q(d,1,4);let me=Ri(v);ne<1&&(me=mr(me,[["leftUpperLeg",1]],.26*(1-ne))),ue<1&&(me=mr(me,[["leftShoulder",1]],.45*(1-ue)));const le=w($);return n.point($===0||$===gn?[0,le[1],le[2]]:le,me,{under:$/gn,relief:G(v,0,3),open:G(Sa(ne,ue),0,1.1),shade:$i(.5*G(ne,1.2,0)*G($,4,6),.35*G(ue,1.2,0)*G($,2,4)),place:v/fr})});return{s:v,ids:O,along:g,around:H}}),p=c.indexOf(8),E=(v,T,w)=>{const L=Kn(v);let I=[0];for(let N=T+1;N<=w;N++)I.push(I.at(-1)+ut(be(o.at(c[N]),o.at(c[N-1]))));return Array.from({length:w-T+1},(N,H)=>Array.from({length:gn+1},(U,O)=>n.spot(...L(I[H]/I.at(-1),O/gn),O/gn*(Vi.trunk/2),m[T+H].along)))},M=(v,T,w)=>{const L=E(v,T,w);for(let I=T;I<w;I++)for(let N=0;N<gn;N++){if(f(I,N)||h(I,N))continue;const[H,U,O,k]=[m[I].ids,m[I+1].ids,L[I-T],L[I-T+1]];n.face(v,[H[N],U[N],U[N+1],H[N+1]],[O[N],k[N],k[N+1],O[N+1]])}};M("tail",0,p),M("trunk",p,m.length-1);const S=(v,T,w)=>{const L=(I,N)=>m[v+I].ids[N];return[...[0,1,2].map(I=>L(I,T)),...[0,1,2].map(I=>L(3,T+I)),...[3,2,1].map(I=>L(I,w)),...[0,1,2].map(I=>L(0,w-I))]},x=na(12),b=(v,T,w,[L,I,N,H],U,O)=>{const k=Ln(w,T),$=Ct(T,k);return Array.from({length:12},(Q,ne)=>{const ue=(ne*30-45)*gr/180,me=sn(ue),le=yi(ue);return n.point(j(j(v,k,me*(me>0?L:I)*x),$,le*(le>0?N:H)*x),U,typeof O=="function"?O(ue,ne):O)})},A=v=>[...v,v[0]],R=(v,T,w,L)=>{const I=Kn(T);let N=0;const H=w.at(-1).reach,U=w.map((O,k)=>(k&&(N+=(O.reach-w[k-1].reach)/((O.around+w[k-1].around)/2)*L),Array.from({length:13},($,Q)=>n.spot(...I(O.reach/H,Q/12),Q/12*L,N))));for(let O=1;O<w.length;O++)n.strip(v,[A(w[O-1].ids),U[O-1]],[A(w[O].ids),U[O]])};{const{hip:v,knee:T,heel:w,ball:L}=e.leg,I=r,N=[v,T,w,L],H=Xi([[-1,"hips",0],[.05,"leftUpperLeg",.34],[1,"leftLowerLeg",.24],[2,"leftFoot",.2],[2.95,"leftToes",.2]]),U=ll(N,[0,.34,.3,.2]),k=[{ids:S(u,3,6),reach:0,around:1.05*a}];let $=e.leg.hip,Q=.03;for(const[oe,Se,de,De,qe]of Rm(e.adult)){const{at:ze,way:C}=U(oe),y=G(oe,1,0),X=xr(C,[0,0,1],.62*G(oe,.5,0)),Z=j(ze,[1,0,0],.035*a*G(oe,.7,.1)),q=se(I,a,.6*y)*(1+.17*G(oe,.5,1.5));Q+=ut(be(Z,$)),$=Z;const D=b(Z,X,[1,0,0],[Se*q,de*q,De*q,qe*q],H(oe),ie=>({under:se(.46,.68,G(-sn(ie),.1,.9))-.1*y*G(sn(ie),0,1),limb:G(oe,.6,2.3),shade:.4*G(-sn(ie),.3,1)*G(oe,.6,0),open:G(oe,.02,.4),place:m[u+1].s/fr}));k.push({ids:D,reach:Q,around:En*((Se+de)/2+(De+qe)/2)*q/2})}R("leg","leg",k,Vi.leg);const ne=e.foot,ue=k.at(-1).ids,me={under:.42,limb:1,relief:.55,open:0,place:m[u+1].s/fr},le=(oe,Se,de,De)=>b([L[0],oe,L[2]+.012*ne],[0,-1,0],[1,0,0],[Se*ne,Se*ne,de*ne,De*ne],[["leftToes",1]],me),V=le(L[1]+.02*ne,.08,.086,.064),B=le(.006,.082,.088,.066),z=Kn("pads"),J=oe=>Array.from({length:13},(Se,de)=>n.spot(...z(oe,de/12),de,oe*6)),[ce,ee,Re]=[J(0),J(.3),J(.6)];n.strip("pads",[A(ue),ce],[A(V),ee]);const Ie=[[1,1],[1,2],[2,1],[2,2]].map(([oe,Se])=>n.point([L[0]+se(.024,-.024,oe-1)*ne,.004,L[2]+se(-.018,.04,Se-1)*ne],[["leftToes",1]],{...me,under:.9,shade:.4})),F=cl(B,Ie),Be=F.map((oe,Se)=>oe.map((de,De)=>n.spot(...z(.7+.1*De,.02+.24*Se),De,Se)));for(let oe=0;oe<3;oe++)for(let Se=0;Se<3;Se++)n.face("pads",[F[oe][Se],F[oe][Se+1],F[oe+1][Se+1],F[oe+1][Se]],[Be[oe][Se],Be[oe][Se+1],Be[oe+1][Se+1],Be[oe+1][Se]]);const Ce={3:0,4:1,5:2,10:3},ge=Kn("toes");for(let oe=0;oe<12;oe++){const Se=(oe+1)%12;if(!(oe in Ce)){n.face("pads",[V[oe],V[Se],B[Se],B[oe]],[ee[oe],ee[oe+1],Re[oe+1],Re[oe]]);continue}const de=e.toes[Ce[oe]],De=de.name==="BackToe",qe=na(4)*.72*ne,ze=De?[[.2,.034,.08,.012],[.5,.03,.06,.006],[.82,.027,.052,.004],[1,.017,.042,.008]]:[[.12,.041,.1,.008],[.36,.037,.1,.012],[.58,.034,.076,.006],[.82,.035,.072,.001],[1,.022,.056,.006]];let C=[V[oe],V[Se],B[Se],B[oe]];const y=Ce[oe]/4,X=D=>Array.from({length:5},(ie,ae)=>n.spot(...ge(y+(.012+.226*D),ae/4),ae*2,D*9));let Z=X(0);const q=Xi([[-1,"leftToes",0],[.05,"left"+de.name+"1",.12],[.5,"left"+de.name+"2",.16]]);ze.forEach(([D,ie,ae,Ae],Me)=>{const fe=j([de.at[0],0,de.at[2]],de.way,D*de.length),pe=de.across[0]>0?1:-1,ke=at(de.across,pe*(De?-1:1)),Oe=(ae+Ae)/2,Le=(ae-Ae)/2,Ye=(xe,Fe)=>{const Te=j([fe[0],(Oe+Fe*Le*1.33)*ne,fe[2]],ke,xe*ie*qe*1.05);return n.point(Te,q(D),{...me,under:Fe>0?.42:.85,shade:Fe>0?0:.3})},W=[Ye(1,1),Ye(-1,1),Ye(-1,-1),Ye(1,-1)],Ee=X(D);for(let xe=0;xe<4;xe++)n.face("toes",[C[xe],C[(xe+1)%4],W[(xe+1)%4],W[xe]],[Z[xe],Z[xe+1],Ee[xe+1],Ee[xe]]);if(C=W,Z=Ee,Me===ze.length-1){const xe=[[0,0],[0,1],[1,1],[1,0]].map(([Fe,Te])=>n.spot(...ge(y+.004+.006*Fe,.4+.1*Te),Fe,Te));n.face("toes",W,xe)}})}}{const[{shoulder:v,elbow:T,wrist:w,ribs:L}]=e.wings,I=j(w,We(ft(L[0].way,L[1].way,.4)),.11*i.wings),N=r*i.wings**.35,H=[v,T,w,I],U=Xi([[-1,"leftShoulder",0],[.04,"leftUpperArm",.3],[1,"leftLowerArm",.22],[2,"leftHand",.16]]),O=ll(H,[0,.3,.22,0]),k=[{ids:S(d,1,4),reach:0,around:.95*a}];let $=v,Q=.06;const ne=ee=>Re=>({under:se(.3,.72,G(-sn(Re),-.3,.8)),limb:G(ee,.8,1.95),shade:.3*G(-sn(Re),.2,1)*G(ee,.6,0),open:G(ee,0,.4),relief:se(1,.7,G(ee,.5,2)),place:m[d+1].s/fr});for(const[ee,Re,Ie,F,Be]of Cm(e.adult)){const{at:Ce,way:ge}=O(ee),oe=se(N,a,.5*G(ee,.5,0));Q+=ut(be(Ce,$)),$=Ce,k.push({ids:b(Ce,ge,[0,1,0],[Re*oe,Ie*oe,F*oe,Be*oe],U(ee),ne(ee)),reach:Q,around:En*((Re+Ie)/2+(F+Be)/2)*oe/2})}R("arm","arm",k,Vi.arm);const ue=k.at(-1).ids,me=j(O(3).at,O(3).way,.012),le=Ln([0,1,0],O(3).way),V=Ct(O(3).way,le),B=[[1,-1],[1,1],[-1,-1],[-1,1]].map(([ee,Re])=>n.point(j(j(me,le,.01*ee),V,.012*Re),[["leftHand",1]],ne(3)(0))),z=cl(ue,B),J=Kn("pads"),ce=z.map((ee,Re)=>ee.map((Ie,F)=>n.spot(...J(.7+.1*F,.78+.07*Re),F,Re)));for(let ee=0;ee<3;ee++)for(let Re=0;Re<3;Re++)n.face("palm",[z[ee][Re],z[ee][Re+1],z[ee+1][Re+1],z[ee+1][Re]],[ce[ee][Re],ce[ee][Re+1],ce[ee+1][Re+1],ce[ee+1][Re]])}return i1(n,e,m.at(-1),t),n}function ll(e,t){const n=e.slice(1).map((i,r)=>({from:e[r],to:i,way:We(be(i,e[r]))}));return i=>{const r=rt(Math.floor(i),0,n.length-1);for(const o of[r,r+1]){const a=t[o]??0;if(!a||!n[o])continue;const s=(i-o+a)/(2*a);if(s<0||s>1)continue;const l=ft(e[o],e[o-1],a),c=ft(e[o],e[o+1],a);return{at:ft(ft(l,e[o],s),ft(e[o],c,s),s),way:We(ft(n[o-1].way,n[o].way,G(s,0,1)))}}return{at:j(ft(n[r].from,n[r].to,Sa(1,i-r)),n[r].way,0),way:n[r].way}}}const cl=(e,[t,n,i,r])=>[[e[0],e[1],e[2],e[3]],[e[11],t,n,e[4]],[e[10],i,r,e[5]],[e[9],e[8],e[7],e[6]]],n1=[[-58,2],[-46,-8],[-17,-21],[17,-27],[43,-23],[57,-15],[44,-19],[17,-20],[-17,-14],[-46,-1]],bc=[[-60,14],[-46,37],[-17,47],[17,38],[43,15],[58,-12],[44,-28],[16,-38],[-17,-36],[-46,-16]];function Ma(e){const{gaze:t}=e.eye,n=Ln(e.head.front,t),i=Ct(t,n),r=i[1]>0?i:at(i,-1),o=l=>{const c=l.map(d=>{const[f,h]=d.map(g=>g*gr/180);return[Math.atan2(yi(h),sn(h)*yi(f)),Math.acos(sn(h)*sn(f))]}).sort((d,f)=>d[0]-f[0]),u=d=>(d%En+En)%En;return d=>{const f=Math.atan2(yi(d),sn(d)),h=c.findIndex(([m])=>m>f),[g,_]=[c.at(h<0?-1:h-1),c[$i(0,h)]];return se(g[1],_[1],u(f-g[0])/u(_[0]-g[0]))}},[a,s]=[e.face.lids,bc].map(o);return{ahead:n,above:r,calm:a,most:l=>$i(a(l),s(l)),polar:l=>[Math.atan2(Sn(l,r),Sn(l,n)),Math.acos(rt(Sn(l,t)/ut(l),-1,1))]}}function i1(e,t,n,i){const{place:r,size:o}=t.head,{at:a,radius:s,gaze:l}=t.eye,{face:c}=t,{lids:u}=c,d=1+(t.k.eyes-1)*se(1,.45,t.adult),f=Ec(t.adult),h=(V,B)=>It(V,B,t.adult),g=e.points.length,{ahead:_,above:m}=Ma(t),p=(V,B,z)=>{const J=V*gr/180,ce=B*gr/180;return j(a,j(j(at(l,sn(ce)*sn(J)),_,sn(ce)*yi(J)),m,yi(ce)),s*z)},E=[[0,0,0,0,0,.02,.1,.14,.14],[0,0,0,0,0,.12,.34,.46,.46],[0,0,0,0,.02,.2,.74,.86,.86]],M=V=>V<=0?[["head",1]]:V>=1?[["jaw",1]]:[["head",1-V],["jaw",V]],S=(V,B)=>({under:[.02,.12,.26,.38,.5,.66,.74,.9,1][B],relief:V<3?.85:.5,ink:0,place:1+V/100}),x=(V,B,[z,J])=>{const ce=G(V,1,2.6)*G(V,7,4.4);return B<2&&(J+=c.dome*[1,.9][B]*ce),B===2&&(z+=c.ledge*ce,J+=.35*c.dome*ce),B>6&&(J-=c.jaw*G(V,0,3)*se(1,.55,G(V,6,10)),z+=B<8?.7*c.jaw*G(V,0,3)*G(V,9,6):0),[z,J]},b=(V,B=0,z=0)=>j(j([z*o,0,0],t.head.up,V*o),t.head.front,B*o),A=(V,B)=>{const z={},J=B===2?1:B===1?.45:B===3?.35:0;if(J&&V>=2&&V<=6){const ce=G(V,2.6,5.4);z.angry=at(b(se(.012,-.036,ce),.012*ce,-.01*ce),J),z.sad=at(b(se(-.026,.024,ce)),J),z.surprised=at(b(.024),J)}if(B===5&&V>=3&&(z.angry=b(.012*G(V,3,6),0,.004),z.happy=b(.016*(1-G(V,3,6)),-.012*(1-G(V,3,6)))),B===6&&V>=3&&(z.happy=b(.014*(1-G(V,3,6)),-.012*(1-G(V,3,6)))),B===4&&V>=2&&V<=6&&(z.happy=b(.014)),!Object.keys(z).length)return null;if(R(z),i&&B<3)for(const ce in z)ce!=="rest"&&(z[ce]=at(z[ce],.25));return z},R=V=>{const B=Object.entries(c.rest).reduce((z,[J,ce])=>V[J]?j(z,V[J],ce):z,[0,0,0]);for(const z of["angry","happy","sad","surprised"])V[z]=j(V[z]??[0,0,0],B,-.7);return V.rest=B,V},v=[n.ids];f.forEach(([V,...B],z)=>{const J=z+1;v.push(B.map((ce,ee)=>{if(!ce)return null;const Re=A(J,ee);let Ie=r(...x(J,ee,ce),V,ee>5);if(Re&&(Ie=j(Ie,Re.rest)),J>=3&&J<=6&&ee>=2&&ee<=4&&(Ie=j(Ie,be(Ie,a),(d-1)*.62)),ee===0||ee===gn?Ie[0]=0:Ie=[Ie[0]*1.02,Ie[1],Ie[2]],J>=3&&(ee===5||ee===6)){const Be=G(J,2.5,4)*.0032*o;Ie=j(j(Ie,t.head.up,ee===5?-Be:Be),[1,0,0],ee===5?.5*Be:-.5*Be)}const F=J<3?E[J-1][ee]:J===3?E[2][ee]:ee>=6?1:0;return e.point(Ie,M(F),S(J,ee),Re)}))});const T=v.length-1,w=Kn("head"),L=[0,.12,.25,.39,.53,.65,.68,.82,1],I=[0,.06,.15,.25,.36,.47,.58,.7,.82,.92,1];let N=n.along;const H=v.map((V,B)=>(B&&(N+=(f[B-1][0]-(B>1?f[B-2][0]:0))*o*Vi.trunk/(1.3*o*se(1,.62,G(B,5,9)))),L.map((z,J)=>e.spot(...w(I[B],z),J/gn*(Vi.trunk/2),N)))),U="head";for(let V=0;V<T;V++)for(let B=0;B<gn;B++)V>=3&&V<6&&(B===2||B===3)||V>=3&&B===5||e.face(U,[v[V][B],v[V+1][B],v[V+1][B+1],v[V][B+1]],[H[V][B],H[V+1][B],H[V+1][B+1],H[V][B+1]]);const O=(V,B,z,J)=>{for(let ce=B;ce<z;ce++)e.sharp.push([v[ce][V],v[ce+1][V],J])};O(2,1,7,se(h(2,2.6),.7,t.child)),O(4,1,6,h(1.4,2)),O(4,6,T,h(.5,1.5)),O(7,1,T,1.2),O(1,h(6,5)|0,T,h(.7,1.7)),O(5,3,T,1.6),O(6,3,T,1.6);{const V=[[3,3],[3,2],[4,2],[5,2],[6,2],[6,3],[6,4],[5,4],[4,4],[3,4]],B=V.map(([q,D])=>v[q][D]),z=V.map(([q,D])=>[I[q],L[D]]),J=[(I[3]+I[6])/2,L[3]],ce=q=>q>=1&&q<=4,ee=q=>q===0||q===5,Re=(q,D)=>({under:ce(q)?.12:.42,relief:0,ink:D,shade:0,place:1.05}),Ie=q=>z.map(([D,ie])=>[se(J[0],D,q),se(J[1],ie,q)]),F=(q,D,ie,ae)=>be(p(D,ie,ae),q),Be=(q,D)=>{const[ie,ae]=n1[D],[Ae,Me]=u[D],[fe,pe]=bc[D],ke=Oe=>F(q,Ae,ce(D)?$i(Oe,ae+5):ee(D)?Oe:Sa(Oe,ae-2),1.05);return{blink:F(q,ie,ae,ce(D)?1.105:1.06),angry:ke(Me-(ce(D)?[0,2,8,15,11][D]:0)*(1.2-(c.rest.angry??0))),happy:ke(Me+(ce(D)?-7:ee(D)?0:12)),sad:ke(Me-(ce(D)?[0,16,12,4,0][D]:0)),surprised:F(q,fe,pe,1.05)}},Ce=q=>{for(const D in q)D!=="blink"&&(q[D]=q[D].map(ie=>Math.abs(ie)<1e-9?0:ie));return q},ge=V.map((q,D)=>{const[ie,ae]=u[D],Ae=p(ie,ae,1.04),Me=e.points[B[D]].at;let fe=ft(Ae,Me,ce(D)?.42:.5);const pe=be(fe,a);ut(pe)<s*1.13&&(fe=j(a,We(pe),s*1.13));const ke=Be(Ae,D);for(const Oe in ke)ke[Oe]=at(ke[Oe],Oe==="blink"?ce(D)?1.14:1.05:.55);return e.point(fe,M(0),Re(D,ce(D)?.3:.05),Ce(ke))}),oe=V.map((q,D)=>{const ie=p(u[D][0],u[D][1],1.045),ae=Be(ie,D);return e.point(ie,M(0),Re(D,1),Ce(ae))}),Se=V.map((q,D)=>{const ie=p(u[D][0]*1.02,u[D][1]*1.02,.9),ae=Be(p(u[D][0],u[D][1],1.045),D);return e.point(ie,M(0),Re(D,1),Ce(ae))}),de=[[-22,8],[20,2],[-22,-8],[20,-10]].map(([q,D])=>e.point(p(q,D,.6),M(0),Re(0,1))),De=[B,ge,oe,Se],qe=[1,.7,.42,.3].map(q=>Ie(q).map(([D,ie])=>e.spot(...w(D,ie),0,0)));for(let q=1;q<De.length;q++)e.strip(U,[[...De[q-1],De[q-1][0]],[...qe[q-1],qe[q-1][0]]],[[...De[q],De[q][0]],[...qe[q],qe[q][0]]]);const[ze,C]=[Se,qe[3]],y=[[-.33,0],[.33,0]].map(([q])=>e.spot(...w(J[0]+q*.05,J[1]),0,0)),X=de[0],Z=de[1];e.points[X].at=p(-20,2,.6),e.points[Z].at=p(20,-3,.6),e.face(U,[ze[0],ze[1],ze[2],X],[C[0],C[1],C[2],y[0]]),e.face(U,[ze[2],ze[3],Z,X],[C[2],C[3],y[1],y[0]]),e.face(U,[ze[3],ze[4],ze[5],Z],[C[3],C[4],C[5],y[1]]),e.face(U,[ze[5],ze[6],ze[7],Z],[C[5],C[6],C[7],y[1]]),e.face(U,[ze[7],ze[8],X,Z],[C[7],C[8],y[0],y[1]]),e.face(U,[ze[8],ze[9],ze[0],X],[C[8],C[9],C[0],y[0]]),e.points.length-=2}const k=Kn("nose"),$=(V,B,z,J,ce={},ee=0)=>{const Re=r(V,B,z,ee>0);return V||(Re[0]=0),e.point(Re,M(ee),{...S(9,J),relief:.2,...ce},J===5?{angry:b(.012)}:null)},Q={side:[2,3,4,5].map(V=>v[T][V]),a:[v[T][1],$(.026,h(.014,-.008),h(.985,.984),3),$(.025,h(-.038,-.056),h(.995,.998),4),$(.022,h(-.096,-.116),h(.988,.985),5)],c:[v[T][0],$(0,h(.018,-.004),h(.996,.994),3),$(0,h(-.04,-.06),h(1.01,1.016),4),$(0,h(-.112,-.138),h(1,1.002),5)]},ne=(V,B,z)=>{const J=Kn(V);return B.map((ce,ee)=>ce.map((Re,Ie)=>e.spot(...J(se(z[0],z[2],ee/(B.length-1)),se(z[1],z[3],Ie/(ce.length-1))),ee,Ie)))};{const V=[Q.side,Q.a,Q.c],B=ne("nose",V,[0,0,1,.55]);for(let z=0;z<2;z++)for(let J=0;J<3;J++)e.face(U,[V[z][J],V[z+1][J],V[z+1][J+1],V[z][J+1]],[B[z][J],B[z+1][J],B[z+1][J+1],B[z][J+1]])}const ue={a:$(.024,h(-.09,-.104),.966,6,{},1),c:$(0,h(-.091,-.106),.972,6,{},1)};{const[V,B,z]=[v[T][6],v[T][7],v[T][8]],J=(Be,Ce)=>e.spot(...k(Be,Ce),0,0),[ce,ee,Re,Ie,F]=[J(0,.62),J(.5,.62),J(1,.62),J(.4,.98),J(1,.98)];e.face(U,[V,ue.a,B],[ce,ee,Ie]),e.face(U,[ue.a,ue.c,z,B],[ee,Re,F,Ie])}for(const[V,B,z]of[[v[T][5],Q.a[3],Q.c[3]],[v[T][6],ue.a,ue.c]])e.sharp.push([V,B,1.6],[B,z,1.6]);{const V=(C,y,X)=>({under:.8,relief:0,ink:C,flesh:y,shade:X,place:1.1}),B=(C,y,X,Z,q,D)=>{const ie=r(y,X,f[C-1][0]+Z,q>.5);return y||(ie[0]=0),e.point(ie,M(q),D)},z={up:[],low:[]};for(let C=3;C<T;C++){const[y,X]=f[C-1][6],[Z,q]=f[C-1][7],D=C===3;z.up.push([B(C,y-.02,X+.012,D?-.02:0,D?.35:0,V(.2,1,.35)),B(C,y*.52,X+.04,D?-.1:0,D?.1:0,V(0,1,D?1:.25)),B(C,0,X+.05,D?-.12:0,D?.1:0,V(0,1,D?1:.2))]),z.low.push([B(C,Z-.02,q-.01,D?-.02:0,D?.65:1,V(.2,1,.35)),B(C,Z*.52,q-.034,D?-.1:0,D?.6:1,V(0,1,D?1:.25)),B(C,0,q-.038,D?-.12:0,D?.6:1,V(0,1,D?1:.2))])}const J=h(0,-.013);z.up.push([B(T,.042,-.07+J,-.014,0,V(.2,1,.3)),B(T,.022,-.07+J,.006,0,V(0,1,.3)),B(T,0,-.07+J,.01,0,V(0,1,.3))]),z.low.push([B(T,.034,-.098+J,-.016,1,V(.2,1,.3)),B(T,.018,-.102+J,-.01,1,V(0,1,.3)),B(T,0,-.104+J,-.008,1,V(0,1,.3))]);const ce=Kn("mouth"),ee=z.up.length,Re=C=>z.up.map((y,X)=>[0,1,2,3].map(Z=>e.spot(...ce(C+.47*[0,.22,.62,1][Z],X/(ee-1)*.88),Z,X))),[Ie,F]=[Re(0),Re(.52)];for(let C=0;C<ee-1;C++){const y=v[3+C],X=v[4+C];e.face("mouth",[y[5],X[5],z.up[C+1][0],z.up[C][0]],[Ie[C][0],Ie[C+1][0],Ie[C+1][1],Ie[C][1]]),e.face("mouth",[X[6],y[6],z.low[C][0],z.low[C+1][0]],[F[C+1][0],F[C][0],F[C][1],F[C+1][1]]);for(let Z=0;Z<2;Z++)e.face("mouth",[z.up[C][Z],z.up[C+1][Z],z.up[C+1][Z+1],z.up[C][Z+1]],[Ie[C][Z+1],Ie[C+1][Z+1],Ie[C+1][Z+2],Ie[C][Z+2]]),e.face("mouth",[z.low[C+1][Z],z.low[C][Z],z.low[C][Z+1],z.low[C+1][Z+1]],[F[C+1][Z+1],F[C][Z+1],F[C][Z+2],F[C+1][Z+2]])}const Be=(C,y)=>C.map((X,Z)=>e.spot(...ce(y+.47*[.22,.62,1][Z],.96),Z,9)),Ce=[v[T][5],Q.a[3],Q.c[3]],ge=[v[T][6],ue.a,ue.c],oe=Be(Ce,0),Se=Be(ge,.52);for(let C=0;C<2;C++)e.face("mouth",[Ce[C],Ce[C+1],z.up[ee-1][C+1],z.up[ee-1][C]],[oe[C],oe[C+1],Ie[ee-1][C+2],Ie[ee-1][C+1]]),e.face("mouth",[ge[C+1],ge[C],z.low[ee-1][C],z.low[ee-1][C+1]],[Se[C+1],Se[C],F[ee-1][C+1],F[ee-1][C+2]]);const[de,De]=[z.up[0],z.low[0]],qe=(C,y)=>e.spot(...ce(.02+.3*C,.975+.02*y),0,0),ze=[0,.33,.66,1].map(C=>[qe(C,0),qe(C,1)]);e.face("mouth",[v[3][6],v[3][5],de[0],De[0]],[ze[0][1],ze[0][0],ze[1][0],ze[1][1]]);for(let C=0;C<2;C++)e.face("mouth",[De[C],de[C],de[C+1],De[C+1]],[ze[C+1][1],ze[C+1][0],ze[C+2][0],ze[C+2][1]])}const me=t.jaw,le=24*gr/180;for(let V=g;V<e.points.length;V++){const B=e.points[V],z=B.hold.find(([J])=>J==="jaw")?.[1]??0;z&&(B.morph={...B.morph,aa:at(be(xr(be(B.at,me),[1,0,0],le),be(B.at,me)),z)})}}const Uo=["blinkLeft","blinkRight","angry","happy","sad","surprised","aa"];function p_(e,t=2,n=!1){const i=t1(e,n),r=[],o=U=>{let O=r.indexOf(U);return O<0&&(O=r.push(U)-1),O};for(const U of i.points)for(const[O]of U.hold)o(O),o(Kr(O));const a=no.length,s=Uo.length*3,l=3+a+s+r.length,c=U=>Math.abs(U.at[0])<1e-7,u=[];let d=i.points.length;i.points.forEach((U,O)=>u[O]=c(U)?O:d++);const f=new Float32Array(d*l),h=(U,O,k)=>{const $=U*l;f.set(k?_n(O.at):O.at,$),no.forEach((ne,ue)=>f[$+3+ue]=O.paint[ne]),Uo.forEach((ne,ue)=>{const me=ne.match(/^blink(Left|Right)$/)?.[1];if(me&&c(O)===!1&&me==="Right"!==k)return;const le=O.morph?.[me?"blink":ne];le&&f.set(k?_n(le):le,$+3+a+3*ue)});const Q=O.hold.reduce((ne,[,ue])=>ne+ue,0);for(const[ne,ue]of O.hold)c(O)&&ne.startsWith("left")?(f[$+3+a+s+o(ne)]+=ue/Q/2,f[$+3+a+s+o(Kr(ne))]+=ue/Q/2):f[$+3+a+s+o(k?Kr(ne):ne)]+=ue/Q};i.points.forEach((U,O)=>{h(O,U,!1),u[O]!==O&&h(u[O],U,!0)});const g=i.spots.length,_=new Float32Array(2*g*4);i.spots.forEach((U,O)=>(_.set(U,4*O),_.set(U,4*(g+O))));const m=[],p=[],E=[];for(const U of i.faces)m.push(U.v,U.v.map(O=>u[O]).reverse()),p.push(U.t,U.t.map(O=>g+O).reverse()),E.push(U.part,U.part);const M=Array.from({length:gn+1},(U,O)=>O),S=[...M,...M.slice(1,-1).reverse().map(U=>u[U])];m.push(S),p.push(S.map((U,O)=>i.spot(.004+.002*sn(O/16*En),.39+.002*yi(O/16*En),0,0)).map((U,O)=>2*g+O)),E.push("tail");const x=new Float32Array(_.length+S.length*4);x.set(_),i.spots.slice(g).forEach((U,O)=>x.set(U,_.length+4*O));const b=new Map;for(const[U,O,k]of i.sharp)b.set(Gi(U,O),k).set(Gi(u[U],u[O]),k);let A={size:l,data:f,sharp:b,...Js(m)},R={size:4,data:x,...Js(p)},v=E.map((U,O)=>O);for(let U=0;U<t;U++){const O=new Int32Array(A.index.length);for(let k=0;k<A.start.length-1;k++)O.fill(v[k],A.start[k],A.start[k+1]);A=Qs(A),R=Qs(R),v=O}const{at:T,radius:w}=e.eye,{calm:L,polar:I}=Ma(e),N=A.data,H=U=>{const O=be(U,T),k=ut(O),[$,Q]=I(O),ne=1.035+.045*G(Q-L($),0,.3);if(k>=(ne+.06)*w)return U;const ue=w*(ne+.06*Math.exp((k/w-ne-.06)/.06)),me=j(T,O,ue/k),le=.5*U[0];if(me[0]>=le)return me;const V=Math.sqrt(Math.max(0,ue*ue-(le-T[0])**2))/Math.hypot(O[1],O[2]);return V<4?[le,T[1]+O[1]*V,T[2]+O[2]*V]:me};for(let U=0;U<N.length;U+=l){const O=N[U]<0?_n:V=>V,k=V=>O([N[V],N[V+1],N[V+2]]),$=(V,B)=>O(B).forEach((z,J)=>N[V+J]=z),Q=k(U);if(ut(be(Q,T))>1.6*w)continue;const[ne,ue]=I(be(Q,T)),me=ue<1.02*L(ne)+.03;if(me&&ut(be(Q,T))<.995*w)continue;const le=me?Q:H(Q);Math.abs(Q[0])<1e-7&&(le[0]=0),$(U,le);for(let V=0;V<Uo.length;V++){const B=U+3+a+3*V,z=k(B);(z[0]||z[1]||z[2])&&$(B,be(H(j(Q,z)),le))}}return{cage:i,mesh:A,atlas:R,parts:E,owner:v,bones:r,size:l,offset:{paint:3,morph:3+a,bones:3+a+s}}}const{sin:Fr,cos:Do,PI:dr,max:Br}=Math,r1=2*dr,Io=[1,0,0],fl=[0,1,0],dl=[0,0,1],ul=(e,t)=>ea([t,e,Ct(t,e)]),Ni=(e,t,n,i)=>vt(ul(n,Ln(i,n)),wn(ul(e,Ln(t,e)))),o1=([e,t,n,i])=>[e,-t,-n,i],a1=We([.3,.75,.6]),s1=(e,t)=>{const n=.85*t,i=.145*t;return e>n?n+i*(1-Math.exp((n-e)/i)):e},l1=[-.6,.3,.2,.1];class br{turns={};stretch={};grow={};slide={};shift=[0,0,0];blink=0;constructor(t){this.p=t,this.bind=Object.fromEntries(t.joints.map(n=>[n.name,n]))}set(t,n=0,i=0,r=0){this.turns[t]=vt(Yt(dl,r),vt(Yt(fl,i),Yt(Io,n)))}pair(t,n=0,i=0,r=0,o){this.set("left"+t,n,i,r);const[a,s,l]=o??[n,i,r];this.set("right"+t,a,-s,-l)}blend(t,n){const i=[0,0,0,1];for(const r of new Set([...Object.keys(this.turns),...Object.keys(t.turns)]))this.turns[r]=Wi(this.turns[r]??i,t.turns[r]??i,n(r));for(const r of new Set([...Object.keys(this.stretch),...Object.keys(t.stretch)]))this.stretch[r]=se(this.stretch[r]??1,t.stretch[r]??1,n(r))}world(t){const{parent:n,at:i}=this.bind[t],r=this.turns[t]??[0,0,0,1];if(!n)return{turn:r,at:i};const o=this.world(n),a=at(be(i,this.bind[n].at),this.stretch[t]??1),s=j(o.at,$t(o.turn,this.slide[t]?j(a,this.slide[t]):a));return{turn:vt(o.turn,r),at:t==="hips"?j(s,this.shift):s}}put(t,n,i){const{parent:r,at:o}=this.bind[t],a=this.world(r),s=wn(a.turn);this.turns[t]=vt(s,i),this.slide[t]=be($t(s,be(n,a.at)),be(o,this.bind[r].at))}carry(t){const{at:n,axes:i}=this.bind[t],{at:r,turn:o}=this.world(t),a=this.grow[t];return s=>{let l=be(s,n);return a&&(l=i.reduce((c,u,d)=>j(c,u,Sn(l,u)*a[d]),[0,0,0])),j(r,$t(o,l))}}foot(t,n,{lift:i=0,tilt:r=0,yaw:o=0,splay:a=0}={}){const s=t==="left"?1:-1,l=Q=>[Q[0]*s,Q[1],Q[2]],{hip:c,knee:u,heel:d,ball:f}=this.p.leg,[h,g,_,m]=[c,u,d,f].map(l),p=this.world("hips"),E=j(p.at,$t(p.turn,be(h,this.bind.hips.at))),M=Yt(fl,o*s),S=$t(M,$t(Yt(Io,i),be(_,m)));let x=j(n,S);const b=ut(be(g,h)),A=ut(be(_,g));let R=be(x,E),v=ut(R);const T=(b+A)*.992;v>T&&(x=j(E,We(R),T),R=be(x,E),v=T);const w=We(R),L=(b*b-A*A+v*v)/(2*v),I=Math.sqrt(Br(0,b*b-L*L)),N=$t(p.turn,$t(M,[.16*s+a*s,.1,1])),H=We(j(N,w,-Sn(N,w))),U=j(j(E,w,L),H,I);let O=p.turn;const k=(Q,ne,ue,me)=>{const le=vt(_a($t(O,We(be(ue,ne))),We(me)),O);this.turns[t+Q]=vt(wn(O),le),O=le};k("UpperLeg",h,g,be(U,E)),k("LowerLeg",g,_,be(x,U)),k("Foot",_,m,be(n,x));const $=vt(M,Yt(Io,r));this.turns[t+"Toes"]=vt(wn(O),$)}hang(t,n){const i=r=>Math.sin(r*dr/180);return Br(0,this.p.foot*(.2*i(t+.5*n)+.33*i(t+1.5*n)))}curl(t,n){const i=(r,o)=>this.set(t+r,o);for(const r of["OuterToe","MiddleToe","InnerToe"])i(r+"1",n*.5),i(r+"2",n);i("BackToe1",-n*.4),i("BackToe2",-n*.6)}prop(t,n,{elbow:i=[.75,.5,-.8],shrug:r=0,fan:o=[28,50],out:a=[20,9],cup:s=0,free:l=0}={}){if(this.rear)return;const c=t==="left"?le=>le:o1,{arm:u,wings:d}=this.p,{ribs:f,thumb:h}=d[0],{chest:g,leftShoulder:_}=this.bind,m=this.world("chest"),p=c(m.turn),E=j(t==="left"?m.at:_n(m.at),$t(p,be(_.at,g.at))),M=G(l,0,1),S=(le,V,B)=>{const z=c(B?vt(wn(B),V):V);this.turns[t+le]=M>0?Wi(z,this.turns[t+le]??[0,0,0,1],M):z},x=vt(p,Yt(dl,r));S("Shoulder",x,p);const b=j(E,$t(x,be(u.shoulder,_.at))),[A,R]=u.lengths,v=be(n,b),T=s1(ut(v),A+R),w=We(v),L=(A*A-R*R+T*T)/(2*T),I=j(j(b,w,L),Ln(i,w),Math.sqrt(Br(0,A*A-L*L))),N=We(be(I,b)),H=We(be(j(b,w,T),I)),U=We(Ct(H,N)),O=Ni(u.upper,u.back,N,U),k=Ni(u.lower,u.back,H,U);S("UpperArm",O,x),S("LowerArm",k,O);const $=d.length>1,Q=le=>{const[V,B]=[se(...o,le)-($?se(6,12,le):0),se(...a,le)+($?8:0)].map(z=>z*dr/180);return[Fr(B)*Do(V),Fr(V),-Do(B)*Do(V)]},ne=We(Ct(f[0].way,f[3].way)),ue=We(Ct(Q(0),Q(1))),me=Ni(We(j(f[1].way,f[2].way)),ne,Q(.5),ue);S("Hand",me,k),S("Thumb",Ni(h,ne,$t(p,a1),ue),me),f.forEach((le,V)=>{S(le.name+"A",Ni(le.way,ne,Q(V/3),ue),me);for(const B of["B","C"])S(le.name+B,Yt(le.ahead,-s*.5))})}neck(t,n=0,i=0,{shape:r=[.3,.25,.22,.23],own:o=0,bend:a=[0,0,0,0],long:s=1}={}){const{neck:l}=this.p.face.pose,c=d=>[t*r[d]+o*l[d]+a[d],n*r[d],i*r[d]],u=c(0);for(let d=0;d<yr;d++)this.set("neck"+(d+1),...c(d).map((f,h)=>f+u[h]*l1[d])),this.stretch[d?"neck"+(d+1):"head"]=s}tail(t,{nod:n=0,swing:i=0,lift:r=0,side:o=0,lag:a=.35}={}){const s=Math.max(1,this.p.k.tail/1.9);i*=s,n*=s,a*=s;for(let l=0;l<en;l++){const c=l/(en-1),u=r1*(t-a*c);this.set("tail"+(l+1),(r*(1-.4*c)+n*Fr(u)*(.5+c))/en,(o+i*Fr(u)*(.5+c))/en)}}drag(){const{p:t}=this;for(let n=1;n<=en;n++){const i="tail"+n,{at:r,turn:o}=this.world(i),a=be(this.bind[i].tip,this.bind[i].at),s=$t(o,n<en?a:at(a,1+t.trail.beyond/ut(a))),l=ut(s),c=rt((t.trail.high(en-n)-r[1])/l,-.9,.9),u=Math.hypot(s[0],s[2]);if(s[1]/l>=c||!u)continue;const d=(Math.asin(c)-Math.asin(s[1]/l))*180/dr,f=this.world(n>1?"tail"+(n-1):"hips").turn;this.turns[i]=vt(wn(f),vt(Yt([-s[2]/u,0,s[0]/u],d),o))}}skim(){for(const t of["left","right"])for(let n=0;n<2;n++){const i=t+"Hand",{at:r,turn:o}=this.world(i);let a=0,s;for(const l of this.p.wings[0].ribs){const c=t+l.name+"C",u=be(this.carry(c)(this.bind[c].tip),r),d=ut(u),f=Math.hypot(u[0],u[2]),h=Math.asin(rt((.03-r[1])/d,-1,1))-Math.asin(u[1]/d);h>a&&f&&(a=h,s=[-u[2]/f,0,u[0]/f])}if(!a)break;this.turns[i]=vt(wn(this.world(t+"LowerArm").turn),vt(Yt(s,a*180/dr),o))}}wings(t,n=t){const{rear:i}=this,[r,o]=i?.raise??[0,1];for(const[a,s,l]of[["left",1,t],["right",-1,n]]){const{sweep:c=0,drop:u=0,twist:d=0,spread:f=0}=l,h=i?.limp??1,g=r+o*(l.raise??0),_=h*(l.cup??0),m=h*(l.lag??0),p=h*(1-(l.open??1)),E=(S,x,b,A)=>this.set(a+(i?"Back":"")+S,x,b*s,A*s);E("Shoulder",d*.3,c*.25+5*p,g*.3),E("UpperArm",d*.7+u*.25,c*.75+46*p,g*.7-u),E("LowerArm",0,-98*p,m*.6),E("Hand",0,88*p,m*.6-_*.3),[26,5,-16,-36].forEach((S,x)=>{const b=[-1,-.3,.35,.9][x]*f,A=_*[1,.95,.9,.85][x];E(`Finger${x+1}A`,0,S*p+b,-A*.35),E(`Finger${x+1}B`,0,S*p*.12,-A*.4),E(`Finger${x+1}C`,0,S*p*.1,-A*.45)}),E("Thumb",0,-18*p,0)}}webs(){for(const{name:t,elbow:n,web:i}of this.p.wings)for(const r of["left","right"]){const o=r==="left"?d=>d:_n,a=r+t+"Web",s=this.carry(r+t+"Finger4C")(o(i.tip)),l=this.carry(i.bone)(o(i.tail)),c=be(ft(s,l,.5),this.world(r+t+"LowerArm").at),u=Ni(We(o(be(i.middle,n))),o(be(i.tip,i.tail)),We(c),be(s,l));this.turns[a]=vt(wn(this.world(r+t+"UpperArm").turn),u),this.grow[a]=[1,ut(c)/ut(be(i.middle,n)),ut(be(s,l))/ut(be(i.tip,i.tail))]}}follow({pose:t,loop:n,length:i,rear:{late:r,...o}},a){const s=new br(this.p);s.rear=o,t(s,(n?(a-r+1)%1:Br(0,a-r))*i);for(const l in s.turns)/^(left|right)Back(?!Toe)/.test(l)&&(this.turns[l]=s.turns[l])}}const ur=(e,t)=>e<t?e*1048576+t:t*1048576+e;function hl(e){const t=new Int32Array(e.length+1);return e.forEach((n,i)=>t[i+1]=t[i]+n.length),{start:t,index:Int32Array.from(e.flat())}}function pl({size:e,data:t,start:n,index:i,sharp:r=new Map}){const o=t.length/e,a=n.length-1,s=i.length,l=new Map,c=[],u=[],d=new Int32Array(s),f=new Int32Array(s);for(let R=0;R<a;R++)for(let v=n[R];v<n[R+1];v++){const T=v+1<n[R+1]?v+1:n[R];f[T]=v;const w=i[v],L=i[T],I=ur(w,L);let N=l.get(I);if(N===void 0)l.set(I,N=c.length/2),c.push(w,L),u.push(R,-1);else if(u[2*N+1]<0)u[2*N+1]=R;else throw Error("An edge of the cage has more than two faces");d[v]=N}const h=c.length/2,g=new Float32Array((o+h+a)*e),_=new Map;for(let R=0;R<a;R++){const v=(o+h+R)*e,T=n[R+1]-n[R];for(let w=n[R];w<n[R+1];w++)for(let L=0,I=i[w]*e;L<e;L++)g[v+L]+=t[I+L]/T}const m=new Uint8Array(o),p=new Uint8Array(o),E=new Uint8Array(o),M=new Float32Array(o),S=new Float32Array(o*e),x=new Float32Array(o*e);for(let R=0;R<h;R++){const v=c[2*R],T=c[2*R+1],w=u[2*R],L=u[2*R+1],I=L<0?9:r.get(ur(v,T))??0,N=Math.min(1,I),H=(o+R)*e;p[v]++,p[T]++,I>0&&(E[v]++,E[T]++,M[v]+=I,M[T]+=I,I>1&&L>=0&&_.set(ur(v,o+R),I-1).set(ur(T,o+R),I-1));for(let U=0;U<e;U++){const O=t[v*e+U],k=t[T*e+U],$=(O+k)/2,Q=L<0?$:(O+k+g[(o+h+w)*e+U]+g[(o+h+L)*e+U])/4;g[H+U]=Q+($-Q)*N,x[v*e+U]+=2*$,x[T*e+U]+=2*$,I>0&&(S[v*e+U]+=k,S[T*e+U]+=O)}}for(let R=0;R<a;R++)for(let v=n[R];v<n[R+1];v++){const T=i[v];m[T]++;for(let w=0;w<e;w++)x[T*e+w]+=g[(o+h+R)*e+w]}for(let R=0;R<o;R++){const v=p[R];if(!v)continue;const T=E[R]>2||E[R]===2&&m[R]===1,w=E[R]<2?0:Math.min(1,M[R]/E[R]);for(let L=0;L<e;L++){const I=R*e+L,N=t[I],H=m[R]===v?(x[I]/v+(v-3)*N)/v:N,U=T?N:.75*N+S[I]/8;g[I]=H+(U-H)*w}}const b=new Int32Array(4*s),A=new Int32Array(s+1);for(let R=0;R<a;R++)for(let v=n[R];v<n[R+1];v++)A[v+1]=4*(v+1),b.set([i[v],o+d[v],o+h+R,o+d[f[v]]],4*v);return{size:e,data:g,start:A,index:b,sharp:_}}const c1=e=>6/(4+2*Math.cos(2*Math.PI/e));class No{constructor(t=[]){this.names=t,this.pts=[],this.uvs=[],this.faces=[],this.sharp=new Map}get size(){return 3+this.names.length}point([t,n,i],r={}){return this.pts.push(t,n,i,...this.names.map(o=>r[o]??0)),this.pts.length/this.size-1}uv(t,n){return this.uvs.push(t,n),this.uvs.length/2-1}face(t,n){this.faces.push({v:t,t:n})}crease(t,n,i=1){this.sharp.set(ur(t,n),i)}}const Oo=e=>new ye(...e);function ml(e,t,{segs:n=8,chart:i=[0,0,1,1],start:r=null,end:o=null,crease:a=[],seams:s=[],swollen:l=!0,upright:c=!1}={}){const u=t.length,d=l?c1(n):1,f=t.map(w=>Oo(w.at)),h=f.map((w,L)=>c?new ye(0,1,0):f[Math.min(u-1,L+1)].clone().sub(f[Math.max(0,L-1)]).normalize());let g=t[0].up?Oo(t[0].up):Math.abs(h[0].y)>.9?new ye(1,0,0):new ye(0,1,0);g.addScaledVector(h[0],-g.dot(h[0])).normalize();const _=[];for(let w=0;w<u;w++)w&&g.addScaledVector(h[w],-g.dot(h[w])).normalize(),_.push([g.clone(),h[w].clone().cross(g).normalize()]);const m=t.map((w,L)=>{const[I,N]=_[L];return Array.from({length:n},(H,U)=>{const O=U/n*2*Math.PI;let k;if(w.points){const[$,Q]=w.points[U];k=f[L].clone().addScaledVector(I,$).addScaledVector(N,Q)}else{const $=(typeof w.r=="function"?w.r(O):w.r)*d;k=f[L].clone().addScaledVector(I,Math.cos(O)*$).addScaledVector(N,Math.sin(O)*$)}return w.shift&&k.add(Oo(w.shift(O,k))),k})});let p=0;const E=m.map((w,L)=>p+=L?w.reduce((I,N,H)=>I+N.distanceTo(m[L-1][H]),0)/n:0),[M,S,x,b]=i,A=[],R=[];for(let w=0;w<u;w++){const L=m[w].map(H=>e.point([H.x,H.y,H.z],t[w].ex)),I=S+(b-S)*(p?E[w]/p:0),N=[];for(let H=0;H<=n;H++)N.push(e.uv(M+(x-M)*H/n,I));A.push(L),R.push(N)}for(let w=0;w<u-1;w++)for(let L=0;L<n;L++){const I=(L+1)%n;e.face([A[w][L],A[w][I],A[w+1][I],A[w+1][L]],[R[w][L],R[w][L+1],R[w+1][L+1],R[w+1][L]])}for(const[w,L]of a)for(let I=0;I<n;I++)e.crease(A[w][I],A[w][(I+1)%n],L);for(const[w,L]of s)for(let I=0;I<u-1;I++)e.crease(A[I][w],A[I+1][w],L);const v=(w,L,I)=>{const[N,H,U,O]=L,k=w.map(($,Q)=>[$,e.uv(N+(U-N)*(.5+.5*Math.cos(Q/n*2*Math.PI)),H+(O-H)*(.5+.5*Math.sin(Q/n*2*Math.PI)))]);I&&k.reverse(),e.face(k.map($=>$[0]),k.map($=>$[1]))};r&&v(A[0],r,!0),o&&v(A[u-1],o,!1);const T=m.reduce((w,L)=>w+L.reduce((I,N,H)=>I+N.distanceTo(L[(H+1)%n]),0),0)/u;return{ids:A,frames:_,length:p,around:T,places:m}}function f1(e,t=2){const n=e.size,i=t?E=>[E]:E=>E.length===4?[E]:Array.from({length:Math.ceil((E.length-2)/2)},(M,S)=>[E[S],E[S+1],E[E.length-2-S],E[E.length-1-S]]);let r={size:n,data:Float32Array.from(e.pts),...hl(e.faces.flatMap(E=>i(E.v))),sharp:e.sharp},o={size:2,data:Float32Array.from(e.uvs),...hl(e.faces.flatMap(E=>i(E.t)))};for(let E=0;E<t;E++)r=pl(r),o=pl(o);const a=r.data.length/n,s=r.index.length/4,l=new Float32Array(a*3),c=(E,M)=>r.data[E*n+M];for(let E=0;E<s;E++){const[M,S,x,b]=r.index.subarray(4*E,4*E+4),A=c(x,0)-c(M,0),R=c(x,1)-c(M,1),v=c(x,2)-c(M,2),T=c(b,0)-c(S,0),w=c(b,1)-c(S,1),L=c(b,2)-c(S,2),I=R*L-v*w,N=v*T-A*L,H=A*w-R*T;for(const U of[M,S,x,b])l[3*U]+=I,l[3*U+1]+=N,l[3*U+2]+=H}for(let E=0;E<a;E++){const M=Math.hypot(l[3*E],l[3*E+1],l[3*E+2])||1;for(let S=0;S<3;S++)l[3*E+S]/=M}const u=new Map,d=[],f=[],h=[],g=e.names.map(()=>[]),_=[],m=E=>{const M=r.index[E],S=o.index[E],x=M*4194304+S;let b=u.get(x);return b!==void 0||(b=d.length/3,u.set(x,b),d.push(c(M,0),c(M,1),c(M,2)),f.push(l[3*M],l[3*M+1],l[3*M+2]),h.push(o.data[2*S],o.data[2*S+1]),e.names.forEach((A,R)=>g[R].push(c(M,3+R)))),b};for(let E=0;E<s;E++){const[M,S,x,b]=[0,1,2,3].map(A=>m(4*E+A));S!==x&&_.push(M,S,x),M!==b&&_.push(M,x,b)}const p=new Qi;return p.setAttribute("position",new ri(d,3)),p.setAttribute("normal",new ri(f,3)),p.setAttribute("uv",new ri(h,2)),e.names.forEach((E,M)=>p.setAttribute(E,new ri(g[M],1))),p.setIndex(d.length/3>65535?new pa(_,1):new ma(_,1)),p}const d1=[[12.8,118.6,9.6,118.2,5.6,115.4,.46,.06],[12.9,116.2,10.8,114.6,9.4,111.2,.36,.08],[12.2,121,10.2,122,7.8,121.9,.26,.1],[9.9,107.4,10,101.8,7.7,95.2,.6,.3],[4,106.2,4.9,102.2,4.3,98.2,.38,.3],[14.2,99.2,10.2,97.2,5.4,98,.46,.08],[14.2,95.4,11.4,93.8,8,93.9,.36,.08],[8.9,74,8.6,85,6.4,93,.95,.02],[-12.8,118.2,-9.4,117.2,-6.4,113.2,.48,.06],[-12.9,115.4,-11.4,113.2,-10.6,109.4,.34,.08],[-8.6,106.8,-10,100.8,-8.6,93.6,.62,.32],[-2.8,105.6,-2.2,101.6,-3.2,96.4,.4,.3],[-14.2,98,-10.8,96.4,-7,97.4,.44,.08],[-5.2,74,-5.9,84,-5.2,91.2,.86,.02],[-12,74,-12.3,81,-11.4,87,.7,.02],[21,118.4,25,117.2,29.6,112.6,.5,.06],[21,115.4,23.8,113.6,26,109.6,.36,.08],[20,101.4,25,99.2,31.8,100.2,.52,.1],[20,97.6,24.2,95.8,28.8,96.2,.4,.1],[26.4,74,26.2,84,27.8,91.6,.86,.02],[-21,117.6,-24.4,116.4,-28,111.2,.5,.06],[-20,100,-25.6,98,-31,99.4,.5,.1],[-20,96,-23.4,94.4,-27.6,95,.38,.1],[-23.6,74,-24,83,-25.6,89,.78,.02],[-30.4,74,-30.6,81,-30,86.6,.64,.02]],u1=[[12.8,118.6,9.8,118.2,6.6,115.8,.36,.06],[12.9,116,11.2,114.4,10.2,111.8,.28,.08],[-12.8,118,-9.8,117,-7.2,113.8,.38,.06],[9.6,106.8,10.2,103.4,9.4,100,.4,.3],[4.6,105.6,5.2,103,4.6,100.2,.28,.3],[-8.8,106.4,-10,103,-9.6,99.6,.42,.3],[-3.4,105.2,-3,102.6,-3.4,100,.28,.3],[21,118,25,116.8,28.6,112.8,.4,.06],[-21,117.4,-24.4,116.2,-27.4,111.8,.4,.06],[-13.2,97.4,-13.6,93.4,-14.4,88.6,.4,.04],[-8.8,97.4,-9,92,-9.8,85.4,.44,.04],[-4.4,97.4,-4.4,94,-4.9,90.2,.34,.04],[-.6,97.4,-.4,93,-.5,87.4,.38,.04],[3.6,97.4,3.8,94.4,4.2,91,.32,.04],[7.4,97.4,7.7,92.4,8.6,86.2,.44,.04],[12.2,97.4,12.5,93.8,13.2,89.8,.36,.04],[18,97.4,18.2,93,18.8,87.6,.42,.04],[24,97.4,24.2,94,24.6,90,.36,.04],[29.6,97.4,29.6,92.4,29.8,86.4,.44,.04],[-19,97.4,-19.2,93.6,-19.8,89.4,.38,.04],[-25,97.4,-25.2,92.6,-25.8,86.8,.44,.04],[-31,97.4,-31,94,-31.2,90.2,.34,.04],[-15.6,-30,-14.9,30,-14,82,1,0],[-10.4,-30,-9.8,24,-9.2,68,.7,0],[-6,-30,-5.6,30,-4.8,78,1.1,0],[-.8,-30,-1,20,-1.1,61,.66,0],[4.4,-30,4.2,32,3.8,80,1.05,0],[9.6,-30,9.2,24,8.4,70,.76,0],[15.4,-30,14.9,32,13.4,83,1.05,0],[20.6,-30,20.4,24,20,71,.8,0],[26.4,-30,26.2,30,25.8,80,1.05,0],[31.8,-30,31.6,24,31.4,67,.7,0],[-21.4,-30,-21,26,-20.4,72,.8,0],[-27.2,-30,-27,32,-26.4,81,1.1,0],[-32.4,-30,-32.2,22,-32,64,.62,0]],gl=e=>[[.6,.8,4.4,1.9,9.2-e,3.8,.42,.06],[.6,24.6,4,23.8,7.6+e,21.8,.36,.06],[.2,8.4,2.6,9.4,5.4+e,9.6,.28,.1],[14.2+e,4.2,16.4+e,7,16.2,10.2,.32,.45],[17.4,2.8,19.2,6.6,18.2+e,11,.44,.45],[20.6,2.2+e,21.8,6.2,20.6,10,.46,.45],[23.4,3.4,24.2,6.4,22.8+e,9,.32,.45],[20.2,16.4,21,19,19.8,21.6,.26,.5],[33.8+e,2.8,34.8,6,33.6,9.4,.34,.45],[36.2,5,37,8.6,35.8+e,12,.32,.45],[32.8,15.6,33.8,18.8,32.6+e,22.2,.3,.45],[36.4,17.8,37,20.6,36.2,23.4,.26,.45]],_l=e=>[[79.4,41.6,80.6,36.4,83.6+e,31.2,.42,.05],[76.8,42,76.6,37.2,78.2,31.8-e,.4,.05],[73.8,42,72.8,38.6,72.8-e,34.8,.32,.05],[76,3,75.4,7.6,76.8,12.6+e,.38,.06],[47.4,26.6,46.2,30.6,47+e,34.6,.32,.4],[43.2-e,38.6,42,34.6,42.8,30.6,.34,.4],[46.6,5.8,45.2,11,46.4+e,16,.46,.5],[43.8,5.2,42.6,11.4,43.6,17.2-e,.42,.5],[49,8.6,48.4,12,49,15.2,.28,.5],[10.4,27,9.2,32.4,10.2+e,38,.36,.45],[13.8,26,12.8,30.6,13.4,35.8-e,.32,.45],[11.8,5.2,10.4,10.6,11.2+e,16.4,.36,.45]],Hr=34.56,h1={tops:{x:0,y:0,w:1024,h:1024,u:[-Hr,Hr],v:[130,-30]},dress:{x:1024,y:0,w:1024,h:1024,u:[-Hr,Hr],v:[130,-30]},armL:{x:2048,y:0,w:512,h:256,u:[-2,42],v:[0,26]},armR:{x:2048,y:256,w:512,h:256,u:[-2,42],v:[0,26]},legL:{x:2048,y:512,w:512,h:256,u:[0,88],v:[0,44]},legR:{x:2048,y:768,w:512,h:256,u:[0,88],v:[0,44]}},p1={width:2560,height:1024,range:1.2};function m1(){const{width:e,height:t,range:n}=p1,i=new Uint8Array(e*t),r={tops:d1,dress:u1,armL:gl(0),armR:gl(1.1),legL:_l(0),legR:_l(1.3)};for(const[o,a]of Object.entries(h1)){const s=a.w/(a.u[1]-a.u[0]),l=a.h/(a.v[1]-a.v[0]);for(const[c,u,d,f,h,g,_,m]of r[o]){const p=[];let M=0;for(let S=0;S<=24;S++){const x=S/24,b=(1-x)*(1-x),A=2*x*(1-x),R=x*x,v=b*c+A*d+R*h,T=b*u+A*f+R*g,w=p[S-1];w&&(M+=Math.hypot(v-w[0],T-w[1])),p.push([v,T,M])}for(let S=0;S<24;S++){const[x,b,A]=p[S],[R,v,T]=p[S+1],w=_+n,L=[Math.min(x,R)-w,Math.max(x,R)+w].map(O=>(O-a.u[0])*s).sort((O,k)=>O-k),I=[Math.min(b,v)-w,Math.max(b,v)+w].map(O=>(O-a.v[0])*l).sort((O,k)=>O-k),N=R-x,H=v-b,U=N*N+H*H||1e-9;for(let O=Math.max(0,Math.floor(I[0]));O<Math.min(a.h,I[1]);O++)for(let k=Math.max(0,Math.floor(L[0]));k<Math.min(a.w,L[1]);k++){const $=a.u[0]+(k+.5)/s,Q=a.v[0]+(O+.5)/l,ne=Math.min(1,Math.max(0,(($-x)*N+(Q-b)*H)/U)),ue=Math.hypot($-x-N*ne,Q-b-H*ne),me=(A+(T-A)*ne)/M,le=_*(me<m?Math.sqrt(Math.max(0,me/m)):Math.max(0,1-(me-m)/(1-m))**.85),V=Math.round(255*Math.min(1,Math.max(0,.5+(le-ue-.03)/(2*n)))),B=(a.y+O)*e+a.x+k;V>i[B]&&(i[B]=V)}}}}return{data:i,width:e,height:t}}function Ta(e=""){const t=/^Adorn (metal|gem|pearl|gloss|leather|glow|lens|shade) _KIN/.exec(e);return t?t[1]:/EyeHighlight/i.test(e)?"glint":/EyeIris|\biris|\bpupil/i.test(e)?"iris":/EyeWhite|sclera|\beye(ball|white)?s?\b/i.test(e)?"white":/FaceEyeline|FaceEyelash|FaceBrow|lash|brow/i.test(e)?"line":/FaceMouth|\bmouth|teeth|tongue/i.test(e)?"mouth":/_CLOTH/.test(e)?"cloth":/_Face_\d+_SKIN|^face\b|\bface\b.*skin|skin.*\bface\b/i.test(e)?"face":/_SKIN|^body$|\bskin\b/i.test(e)?"skin":/hairback|scalp/i.test(e)?"scalp":/hair/i.test(e)?"hair":"cloth"}const vl=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
#endif
uniform vec3 mzHead;
uniform vec3 mzUp;
uniform vec3 mzFront;
uniform float mzShadows;
uniform sampler2D mzHairMap;
uniform mat4 mzHairMatrix;
uniform float mzHairReady;
uniform sampler2D mzEyes;
uniform vec3 mzEyesSize;
uniform float mzMask;
// Visibility of the face from its own light. See hairShadow below.
float mzBangs( vec3 at ) {
  if ( mzHairReady < .5 ) return 1.;
  vec3 q = ( mzHairMatrix * vec4( at, 1. ) ).xyz;
  if ( q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1. || q.z > 1. ) return 1.;
  float open = 0.;
  for ( int y = -1; y <= 1; y ++ )
    for ( int x = -1; x <= 1; x ++ )
      open += step( q.z - .0022, texture2D( mzHairMap, q.xy + vec2( x, y ) * MZ_TEXEL ).r );
  return open / 9.;
}
float mzHash( float n ) { return fract( sin( n * 91.345 ) * 47453.5453 ); }
float mzLuma( vec3 c ) { return dot( c, vec3( .2126, .7152, .0722 ) ); }
// Darken along the colour's own hue. A power curve separates the channels, so
// saturated colours stay clean and near-whites take their hue from the tint.
vec3 mzShade( vec3 base, vec3 tint, float depth ) {
  vec3 c = pow( max( base, vec3( 1e-4 ) ), vec3( 1. + depth ) );
  return c * tint;
}
`,g1={skin:`
    float mzWidth = .085;
    vec3 mzWarm = mix( vec3( 1.10, .90, .84 ), vec3( 1.02, .985, 1.0 ), mzWoven );
    float mzDepth = mix( .20, .34, mzWoven );
    if ( mzWoven > 0. ) {
      // Tights and other cloth painted on the skin.
      float mzMost = max( mzBase.r, max( mzBase.g, mzBase.b ) );
      float mzDye = ( mzMost - min( mzBase.r, min( mzBase.g, mzBase.b ) ) ) / max( mzMost, .001 );
      vec3 mzCool = min( vec3( 1. ), mzTint * vec3( .754, .98, 1.38 ) );
      mzCool = mix( mix( vec3( mzLuma( mzCool ) ), mzCool, .42 ) * vec3( .97, 1., 1.02 ), mzCool, smoothstep( .04, .26, mzDye ) );
      mzTint = mix( mzTint, mzCool, mzWoven );
    }
  `,cloth:`
    float mzWidth = .065;
    vec3 mzWarm = vec3( 1.02, .985, 1.0 );
    float mzDepth = .34;
    // White and grey fabric shows every tint. Keep its shadow a quiet blue grey.
    float mzMost = max( mzBase.r, max( mzBase.g, mzBase.b ) );
    float mzDye = ( mzMost - min( mzBase.r, min( mzBase.g, mzBase.b ) ) ) / max( mzMost, .001 );
    mzTint = mix( mix( vec3( mzLuma( mzTint ) ), mzTint, .42 ) * vec3( .97, 1., 1.02 ), mzTint, smoothstep( .04, .26, mzDye ) );
  `,hair:`
    float mzWidth = .075;
    vec3 mzWarm = vec3( 1.05, .97, 1.0 );
    float mzDepth = .40;
    // The number of this strand, and how deep it lies under others.
    // Interpolation can land just below a whole number, hence the margin.
    float mzStrand = floor( vMzHair.w + .004 );
    float mzUnder = clamp( ( vMzHair.w - mzStrand - .03 ) / .94, 0., 1. );
    mzBase = mix( mzBase, pow( max( mzBase, vec3( 1e-4 ) ), vec3( 1.18 ) ) * vec3( .58, .50, .56 ), mzUnder );
  `},_1=`
  vec3 mzV = normalize( vViewPosition );
  vec3 mzN = normal;
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    // Lined garments have an inner layer with inward normals. Offset along the
    // visible side instead of the vertex normal, or its triangles shade themselves.
    vec4 mzCoord = vDirectionalShadowCoord[ 0 ] +
      directionalShadowMatrix[ 0 ] * vec4( inverseTransformDirection( normal, viewMatrix ) * .005, 0. );
    shadow = receiveShadow ? getShadow( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, 1., directionalLightShadows[ 0 ].shadowBias, directionalLightShadows[ 0 ].shadowRadius, mzCoord ) : 1.;
  #endif
  #if NUM_DIR_LIGHTS > 0
    vec3 mzL = directionalLights[ 0 ].direction;
    vec3 mzPower = directionalLights[ 0 ].color / 1.85;
    float mzVisible = mix( 1., smoothstep( .28, .72, shadow ), mzShadows );
  #else
    vec3 mzL = normalize( vec3( .39, .656, .647 ) );
    vec3 mzPower = vec3( 1. );
    float mzVisible = 1.;
  #endif
  #ifdef MZ_FACE
    // Round off the head so the terminator is one clean curve.
    vec3 mzRound = - vViewPosition - mzHead;
    mzRound += mzFront * .055 + mzUp * .012;
    mzRound -= mzUp * dot( mzRound, mzUp ) * .60;
    // Towards the ears and the neck it is lit like the skin it meets there.
    float mzWhole = 1. - vMzSeam.x;
    mzN = normalize( mix( normal, normalize( mzRound ), .80 * mzWhole ) );
    // Height of the light matters less on a face than its side. Lower it, or
    // every raised key light would cut off the chin.
    mzL = normalize( mzL - mzUp * dot( mzL, mzUp ) * .45 * mzWhole );
    mzVisible = mix( 1., mzBangs( - vViewPosition ), mzShadows );
  #endif
  vec3 mzBase = material.diffuseColor;
  vec3 mzTint = shadeColorFactor;
  float mzAmount = clamp( ( 1. - ( mzTint.r + mzTint.g + mzTint.b ) / 3. ) * 2.4, 0., 1. );
  MZ_KIND
  #ifdef MZ_HAIR
    vec3 mzSphere = normalize( - vViewPosition - mzHead );
    float mzNear = 1. - smoothstep( .15, .26, length( - vViewPosition - mzHead ) );
    float mzComb = step( .3, dot( vMzHair.xyz, vMzHair.xyz ) );
    mzN = normalize( mix( normal, mzSphere, mix( .30 + .42 * mzNear, .20 + .36 * mzNear, mzComb ) ) );
  #endif
  float mzDot = dot( mzN, mzL );
  float mzCut = - material.shadingShift;
  float mzEdge = smoothstep( mzCut - mzWidth, mzCut + mzWidth, mzDot );
  // Near the terminator a shadow map shows the mesh's facets. The light ramp
  // already covers that zone, so let cast shadows start past it.
  #ifndef MZ_FACE
    mzVisible = mix( 1., mzVisible, smoothstep( mzCut - .04, mzCut + .05, mzDot ) );
  #endif
  #if defined( MZ_FACE ) || defined( MZ_SKIN )
    // The underside of the jaw belongs to the neck.
    float mzJaw = clamp( fwidth( vMzSeam.y ), .02, .2 );
    mzVisible *= 1. - smoothstep( .5 - mzJaw, .5 + mzJaw, vMzSeam.y ) * mzShadows;
  #endif
  float mzLit = mzEdge * mzVisible;
  // Deep colours lose less, so dark skin and black cloth keep their shape.
  mzDepth *= mix( .45, 1., smoothstep( .02, .35, mzLuma( mzBase ) ) );
  vec3 mzDark = mix( mzBase, mzShade( mzBase, mzTint, mzDepth ), mzAmount );
  // Light falls off slowly inside each tone. Bounce from below keeps the
  // shadow side round.
  float mzFall = smoothstep( mzCut, 1., mzDot );
  vec3 mzBright = mzBase * mix( .955, 1.045, mzFall );
  #ifdef MZ_SKIN
    mzBright *= mix( mix( vec3( 1.04, .99, .95 ), vec3( 1.02, 1., .975 ), smoothstep( .25, .75, mzLuma( mzBase ) ) ), vec3( 1. ), mzWoven );
  #endif
  #ifdef MZ_HAIR
    // Every strand is round and catches its own light.
    mzBright *= mix( 1., mix( .86, mix( 1.10, 1.0, smoothstep( .3, .8, max( mzBase.r, max( mzBase.g, mzBase.b ) ) ) ), smoothstep( -.25, .85, dot( normal, mzL ) ) ), mzComb );
  #endif
  float mzSky = mzN.y * .5 + .5;
  mzDark *= mix( vec3( 1.05, .985, .97 ), vec3( .95, .97, 1.06 ), mzSky );
  mzDark *= mix( .90, 1.04, smoothstep( -1., mzCut, mzDot ) );
  #ifdef MZ_CLOTH
    // Drawn fold shadows. The sheet holds distances, so the edge stays sharp.
    if ( vMzFold.z > .02 ) {
      float mzFar = texture2D( mzFolds, vMzFold.xy ).r - .5 - .16 * ( 1. - vMzFold.z );
      float mzSoft = clamp( fwidth( mzFar ), .004, .2 );
      float mzPen = smoothstep( - mzSoft, mzSoft, mzFar );
      mzLit *= 1. - .82 * mzPen;
      mzDark *= 1. - .11 * mzPen;
    }
  #endif
  vec3 col = mix( mzDark * mix( vec3( 1. ), mzPower, .55 ), mzBright * mzPower, mzLit );
  // Saturated transition between light and shade.
  float mzBand = 4. * mzEdge * ( 1. - mzEdge );
  col *= mix( vec3( 1. ), mzWarm, mzBand * mzVisible * mzAmount );
`,v1=`
  #ifdef MTOON_USE_UV
  {
    // A band around the crown that slides with the camera and the light.
    vec3 H = normalize( mzV * 1.25 + mzL * .55 + mzUp * .30 );
    float high = dot( mzSphere, mzUp );
    float want = .50 + .22 * dot( H, mzUp );
    float gate = smoothstep( .40, .72, dot( mzSphere, H ) ) * smoothstep( .05, .40, dot( normal, mzV ) ) * mzNear;
    gate *= mix( .16, 1., mzLit ) * mzAmount;
    // Lighter, still in the hair's own hue. Plain white reads as grease.
    float peak = max( mzBase.r, max( mzBase.g, mzBase.b ) );
    // Brown shines gold, red shines orange, blue shines towards the sky.
    vec3 hue = pow( max( mzBase / max( peak, 1e-3 ), vec3( 1e-3 ) ), mzBase.r > mzBase.b ? vec3( .60, .62, .84 ) : vec3( .66, .58, .60 ) );
    vec3 shine = mix( hue, vec3( 1. ), .16 + .34 * peak ) * mix( .60, 1.06, smoothstep( 0., .55, peak ) );
    // Black and grey hair has no hue of its own. Reflect the sky instead.
    float plain = 1. - smoothstep( .10, .34, 1. - min( mzBase.r, min( mzBase.g, mzBase.b ) ) / max( peak, 1e-3 ) );
    shine = mix( shine, mix( vec3( .23, .30, .52 ), vec3( .96, .97, 1.05 ), smoothstep( .02, .55, peak ) ), plain );
    float ring, glow;
    if ( mzComb > .5 ) {
      // Combed hair. Every lock carries its own stroke of light, a little higher
      // or lower than its neighbour, with a clean top and a brushed lower edge.
      vec3 T = normalize( vMzHair.xyz );
      float q = dot( normal, cross( T, mzV ) );
      float edge = abs( q );
      float a = mzHash( mzStrand * 1.7 + .3 );
      float b = mzHash( mzStrand * 3.1 + 7.7 );
      float c = mzHash( mzStrand * 5.3 + 2.1 );
      // Bristles thinner than a few pixels share one average, or they flicker.
      float fine = 1. - smoothstep( .25, .9, fwidth( q ) * 9. );
      float bristle = mix( .5, mzHash( floor( q * 9. + .5 ) * 3.7 + mzStrand * 1.3 ), fine );
      float d = high - want + ( a - .5 ) * .06;
      float round = 1. - edge * edge;
      // The stroke starts rounded and runs out in bristles of different length.
      float top = .024 + .020 * b - .034 * ( 1. - round ) - .012 * bristle;
      float low = - ( .040 + .045 * c + .13 * bristle * bristle ) * ( 1. - .55 * edge );
      float soft = .005 + fwidth( d );
      ring = smoothstep( low - soft, mix( low, top, .55 ), d ) * ( 1. - smoothstep( top - soft, top + soft, d ) ) * mix( .66, 1., b );
      // Here and there a fainter stroke further down.
      float d2 = d + .24 + .07 * c;
      ring = max( ring, .24 * exp( - pow( d2 / ( .022 + .05 * bristle * bristle + .02 * b ), 2. ) ) * smoothstep( .5, .85, c ) * round * round );
      glow = exp( - d * d * 22. ) * .9;
      // Light that runs along bends and waves, all the way to the tips.
      vec3 S = normalize( T + normal * ( .06 + .22 * ( a - .5 ) + .10 * ( bristle - .5 ) ) );
      float bend = dot( S, normalize( mzL * .8 + mzV ) );
      float along = sqrt( max( 0., 1. - bend * bend ) );
      float lit = smoothstep( -.05, .55, dot( normal, mzL ) ) * mzLit * ( 1. - mzUnder ) * mzAmount;
      float spark = smoothstep( .985, .9992, along ) * mix( .35, 1., bristle ) * ( 1. - .8 * edge ) * ( 1. - .7 * mzNear );
      col = mix( col, shine * mzPower, spark * lit * mix( .22, .34, peak ) );
      col += mzBase * pow( along, 9. ) * lit * mzPower * .16;
      // Tips are thin. Some light passes through.
      col += mzBase * vec3( 1.06, .97, .86 ) * smoothstep( .5, 1., uv.y ) * mzLit * mzPower * .10;
      gate *= ( 1. - .85 * mzUnder ) * mix( 1., .35, step( 63.5, mzStrand ) );
      // Hair that has just left the skin still stands in its own shade.
      gate *= mix( .3, 1., smoothstep( .03, .2, uv.y ) );
    } else {
      // Each lock shifts the band a little along its own length, which breaks the edge.
      float front = abs( uv.x - .5 ) * 2.;
      float tooth = abs( fract( uv.x * 5. + .5 ) - .5 ) * 2.;
      float jag = ( mzHash( floor( uv.x * 5. + .5 ) ) - .5 ) * .10;
      float d = high - want + jag;
      // Rounded top edge, pointed lower edge between the locks.
      float top = .030 - front * front * .022;
      float low = - .035 - .062 * tooth * ( 1. - .5 * front );
      ring = smoothstep( low - .012, low + .012, d ) * ( 1. - smoothstep( top - .010, top + .010, d ) );
      glow = exp( - d * d * 38. );
    }
    col += mzBase * glow * gate * .22;
    col = mix( col, shine * mzPower, ring * gate * mix( .56, .74, peak ) );
  }
  #endif
`,E1=`
  if ( mzEyesSize.z > 0. ) {
    vec4 eyes = texture2D( mzEyes, gl_FragCoord.xy / mzEyesSize.xy );
    col = mix( col, eyes.rgb / max( eyes.a, 1e-3 ), smoothstep( .3, .9, eyes.a ) * mzEyesSize.z );
  }
`,S1=`
  {
    vec3 mzR = mzN;
    #ifdef MZ_HAIR
      // The head of hair has an edge, not each of its strands.
      mzR = normalize( mix( mzN, mzSphere, .75 * mzNear ) );
    #endif
    float facing = 1. - max( 0., dot( mzR, mzV ) );
    float side = smoothstep( -.35, .55, dot( mzR, normalize( mzL + vec3( 0., .35, -.9 ) ) ) );
    float line = smoothstep( MZ_RIM_START, MZ_RIM_START + .13, facing ) * side;
    float peak = max( mzBase.r, max( mzBase.g, mzBase.b ) );
    vec3 glow = mix( mzBase, vec3( .92, .95, 1.06 ), .03 + .32 * peak ) * MZ_RIM;
    #ifdef MZ_HAIR
      glow *= mix( .45, 1., mzNear );
    #endif
    col += glow * line * mix( .45, 1., mzLit ) * mzPower * mzAmount;
  }
`,M1=`
  {
    vec3 H = normalize( mzL + mzV );
    float s = max( 0., dot( mzN, H ) );
    col += mzBase * ( smoothstep( .90, .985, s ) * .035 + pow( s, 9. ) * .035 ) * mzLit * mzPower * mzAmount;
  }
`,T1={metal:`
  {
    vec3 R = reflect( - mzV, normal );
    float h = R.y + R.x * .16;
    float wide = fwidth( h );
    float w = clamp( wide * 1.1, .02, .8 );
    float sky = mix( 1.42, .98, smoothstep( .02, .62, h ) ) + .42 * smoothstep( .72 - w, .80 + w, h );
    float ground = mix( .30, .92, smoothstep( -.04, -.92, h ) );
    float tone = mix( ground, sky, smoothstep( - w, w, h + .05 ) );
    // Links thinner than a pixel show their average, or they would flicker.
    tone = mix( tone, .96, smoothstep( .5, 1.6, wide ) * .75 );
    tone *= mix( .66, 1., mix( .35, 1., mzEdge ) * mix( .7, 1., mzVisible ) );
    vec3 deep = pow( max( mzBase, vec3( 1e-4 ) ), vec3( 1.42 ) ) * vec3( .52, .45, .56 );
    vec3 c = mix( deep, mzBase, smoothstep( .22, 1., tone ) );
    c = mix( c, mix( mzBase, vec3( 1. ), .62 ), clamp( tone - 1., 0., 1. ) * 1.15 );
    float s = max( 0., dot( normal, normalize( mzL + mzV ) ) );
    c = mix( c, mix( mzBase, vec3( 1.08 ), .82 ), smoothstep( .945, .98, s ) * mix( .3, .95, mzVisible ) );
    col = c * mix( vec3( 1. ), mzPower, .8 );
  }
  `,gem:`
  {
    // Every facet has its own share of light, and the far side of a stone glows.
    float s = max( 0., dot( normal, normalize( mzL + mzV ) ) );
    float glow = clamp( .5 - .62 * dot( normal.xy, normalize( mzL.xy + vec2( .001 ) ) ), 0., 1. );
    float own = fract( dot( normal, vec3( 7.31, 11.87, 5.13 ) ) * 2.3 );
    float pale = min( mzBase.r, min( mzBase.g, mzBase.b ) );
    vec3 deep = pow( max( mzBase, vec3( 1e-4 ) ), vec3( 1.5 ) ) * mix( vec3( .55 ), vec3( .60, .66, .80 ), smoothstep( .4, .9, pale ) );
    vec3 c = mix( deep, mzBase * 1.12 + .05, clamp( .18 + .62 * glow + .5 * ( own - .5 ), 0., 1. ) );
    c = mix( c, vec3( 1.08 ), clamp( smoothstep( .90, .97, s ) + smoothstep( .86, .97, own ) * .55, 0., 1. ) * .92 );
    col = c * mix( vec3( 1. ), mzPower, .7 ) * mix( .72, 1., mzVisible );
  }
  `,pearl:`
  {
    float d = dot( normal, mzL );
    float edge = 1. - max( 0., dot( normal, mzV ) );
    vec3 c = mzBase * mix( vec3( .70, .66, .78 ), vec3( 1.02 ), smoothstep( -.40, .60, d ) * mix( .5, 1., mzVisible ) );
    c += mzBase * .20 * smoothstep( .25, .95, dot( normal, vec3( .33, -.92, .20 ) ) );
    c *= mix( vec3( 1. ), vec3( 1.0, .925, .965 ), smoothstep( .30, .80, edge ) );
    c = mix( c, vec3( 1.05 ), smoothstep( .90, .975, max( 0., dot( normal, normalize( mzL + mzV ) ) ) ) * .85 );
    col = c * mix( vec3( 1. ), mzPower, .8 );
  }
  `,gloss:`
  {
    float s = max( 0., dot( normal, normalize( mzL + mzV ) ) );
    vec3 R = reflect( - mzV, normal );
    float peak = max( mzBase.r, max( mzBase.g, mzBase.b ) );
    float w = clamp( fwidth( R.y ), .02, .5 );
    col += ( mzBase * .35 + vec3( .055, .06, .07 ) ) * smoothstep( .28 - w, .36 + w, R.y ) * smoothstep( .86 + w, .70 - w, R.y ) * mix( .35, 1., mzLit ) * .55;
    col = mix( col, mix( mzBase, vec3( 1.04 ), .80 ), smoothstep( .955, .978, s ) * mix( .25, .88, mzVisible ) );
    col += vec3( .05, .055, .07 ) * smoothstep( .62, .95, 1. - max( 0., dot( normal, mzV ) ) ) * ( 1. - peak * .5 );
  }
  `,leather:`
  {
    // Smooth leather only has a long, soft band of light.
    vec3 R = reflect( - mzV, normal );
    float band = smoothstep( .10, .42, R.y ) * smoothstep( .95, .55, R.y );
    col += ( mzBase * .30 + vec3( .030, .032, .040 ) ) * band * mix( .4, 1., mzLit );
  }
  `,glow:"col = mzBase * 1.10 + .06;"},x1=`
  {
    vec3 base = material.diffuseColor;
    vec3 deep = pow( max( base, vec3( 1e-4 ) ), vec3( 1.55 ) ) * MZ_INK;
    col = deep;
  }
`,ti={sum:"vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;",rim:"col += rimMix * rim;",line:"col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );",offset:"vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;",bias:"gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic"};let Vn;function b1(){if(Vn)return Vn;const{data:e,width:t,height:n}=m1();return Vn=new Lf(e,t,n,Ql),Vn.magFilter=Mi,Vn.minFilter=ki,Vn.generateMipmaps=!0,Vn.anisotropy=4,Vn.needsUpdate=!0,Vn}function Bt(e,t,n){if(!e.includes(t))throw Error("Cinematic shading is not compatible with this MToon version.");return e.replace(t,()=>n)}const hr=2048;function A1(e,t){const i=[];if(e.scene.traverse(d=>{if(!d.isMesh)return;const f=Ta([d.material].flat()[0]?.name);f!=="hair"&&f!=="cloth"||(d.layers.enable(29),i.push(d))}),!i.length)return()=>{};const r=new fi(hr,hr,{depthTexture:new ua(hr,hr)});r.texture.generateMipmaps=!1;const o=new cc(-.21,.21,.21,-.21,.01,1);o.layers.set(29);const a=new Map,s=new Map;for(const d of i){const f=[d.material].flat()[0];a.has(f)||a.set(f,new fc({colorWrite:!1,side:In,map:f.map??null,alphaTest:f.map?f.alphaTest||.5:0}))}const l=new Mn().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),c=new ye,u=new ye;return t.mzHairMap.value=r.depthTexture,{dispose(){r.dispose();for(const d of a.values())d.dispose()},render(d,f,h,g,_,m){c.set(.39,.656,.647),m&&(m.getWorldPosition(c),c.sub(m.target.getWorldPosition(u)).normalize()),c.addScaledVector(_,1.15).normalize(),o.position.copy(g).addScaledVector(c,.5),o.up.set(0,1,0),o.lookAt(g),o.updateMatrixWorld();const p=d.getRenderTarget(),E=f.background,M=d.shadowMap.autoUpdate,S=d.xr.enabled;for(const x of i)s.set(x,x.material),x.material=a.get([x.material].flat()[0])??x.material;f.background=null,d.shadowMap.autoUpdate=!1,d.xr.enabled=!1,d.setRenderTarget(r),d.clear(),d.render(f,o),d.setRenderTarget(p);for(const[x,b]of s)x.material=b;d.xr.enabled=S,d.shadowMap.autoUpdate=M,f.background=E,t.mzHairMatrix.value.multiplyMatrices(l,o.projectionMatrix).multiply(o.matrixWorldInverse).multiply(h.matrixWorld),t.mzHairReady.value=1}}}function w1(e,t){let i=0,r=!1;if(e.scene.traverse(l=>{if(!l.isMesh)return;const c=Ta([l.material].flat()[0]?.name);["iris","glint","white","line","face"].includes(c)&&l.layers.enable(30),(c==="iris"||c==="line")&&i++,c==="shade"&&(r=!0)}),!i||r)return;const o=new fi(4,4,{type:wr,samples:2}),a=new it,s=new Kt;return t.mzEyes.value=o.texture,{dispose:()=>o.dispose(),render(l,c,u,d,f){const h=f.dot(R1.copy(u.position).setFromMatrixPosition(u.matrixWorld).sub(d).normalize()),g=.28*Pf.smoothstep(h,.3,.72);if(t.mzEyesSize.value.z=g,!g)return;const _=l.getRenderTarget();_?s.set(_.width,_.height):l.getDrawingBufferSize(s),(o.width!==s.x||o.height!==s.y)&&o.setSize(s.x,s.y),t.mzEyesSize.value.set(s.x,s.y,g);const m=u.layers.mask,p=c.background,E=l.shadowMap.autoUpdate,M=l.getClearAlpha();l.getClearColor(a),u.layers.set(30),c.background=null,l.shadowMap.autoUpdate=!1,l.setClearColor(0,0),l.setRenderTarget(o),l.clear(),t.mzMask.value=1,l.render(c,u),t.mzMask.value=0,l.setRenderTarget(_),l.setClearColor(a,M),l.shadowMap.autoUpdate=E,c.background=p,u.layers.mask=m}}}const R1=new ye;new ye;new ye;new ye;new ye;function y1(e){const t={mzHead:{value:new ye},mzUp:{value:new ye(0,1,0)},mzFront:{value:new ye(0,0,1)},mzShadows:{value:1},mzHairMap:{value:null},mzHairMatrix:{value:new Mn},mzHairReady:{value:0},mzEyes:{value:null},mzEyesSize:{value:new ye},mzMask:{value:0},mzFolds:{value:b1()}},n=A1(e,t),i=w1(e,t),r=e.humanoid?.getRawBoneNode?.("head"),o=new Jo;r&&(e.scene.updateMatrixWorld(!0),r.getWorldQuaternion(o).invert());const a=new ye,s=new ye,l=new ye,c=new Jo;let u=!1,d=-1,f;function h(g,_,m){if(!r||u||d===g.info.render.frame&&f===m)return;r.getWorldPosition(a),r.getWorldQuaternion(c).multiply(o),s.set(0,1,0).applyQuaternion(c),l.set(0,0,1).applyQuaternion(c),a.addScaledVector(s,.075).addScaledVector(l,.01);let p;if(_.traverseVisible(M=>{!p&&M.isDirectionalLight&&(p=M)}),n.render){u=!0;try{n.render(g,_,m,a,l,p)}finally{u=!1}}const E=m.matrixWorldInverse;if(t.mzHead.value.copy(a).applyMatrix4(E),t.mzUp.value.copy(s).transformDirection(E),t.mzFront.value.copy(l).transformDirection(E),i){u=!0;try{i.render(g,_,m,a,l)}finally{u=!1}}d=g.info.render.frame,f=m}for(const g of e.materials){if(!g.isMToonMaterial)continue;const _=Ta(g.name),m=T1[_],p=!!m||["face","skin","hair","scalp","cloth"].includes(_);g.map&&(g.map.anisotropy=8),g.map&&g.alphaTest>0&&!g.transparent&&(_==="scalp"||_==="cloth")&&(g.userData.mzSoft=!0);const E=g.onBeforeCompile,M=g.customProgramCacheKey;g.customProgramCacheKey=()=>M.call(g)+"-mazat-cinematic-"+_,g.onBeforeCompile=(S,x)=>{E.call(g,S,x),Object.assign(S.uniforms,t);let b=S.fragmentShader,A=S.vertexShader;if(p){const v=_==="hair"||_==="scalp",T=_==="face"||_==="skin";b=Bt(b,ti.sum,_1.replace("MZ_KIND",g1[v?"hair":T?"skin":"cloth"])),b=Bt(b,ti.rim,m??(_==="hair"?v1:_==="cloth"?M1:"")+S1+(_==="hair"?E1:"")),b=(v?`#define MZ_HAIR
varying vec4 vMzHair;
`:T?`#define MZ_SKIN
`:`#define MZ_CLOTH
varying vec3 vMzFold;
uniform sampler2D mzFolds;
`)+`#define MZ_RIM ${v?".42":T?".20":".22"}
#define MZ_RIM_START ${v?".66":T?".70":".68"}
`+b,b=Bt(b,"// == main procedure",vl+`
// == main procedure`),T&&(b=Bt(b,"#include <alphatest_fragment>",`float mzWoven = ${_==="skin"?"1. - smoothstep( .78, .985, diffuseColor.a )":"0."};
  #include <alphatest_fragment>`))}else _==="iris"||_==="glint"||_==="line"?b=Bt(b,ti.sum,_==="iris"?"vec3 col = material.diffuseColor * mix( vec3( .74, .70, .80 ), vec3( 1. ), mzBangs( - vViewPosition ) );":"vec3 col = material.diffuseColor;"):_==="lens"||_==="shade"?b=Bt(b,ti.sum,"vec3 col = material.diffuseColor;"):b=Bt(b,ti.sum,"vec3 col = material.diffuseColor * mix( vec3( .66, .60, .74 ), vec3( 1. ), mzBangs( - vViewPosition ) );");p||(b=Bt(b,"// == main procedure",vl+`
// == main procedure`)),b=`#define MZ_TEXEL ${(1/hr).toFixed(8)}
`+(_==="face"?`#define MZ_FACE
`:"")+(_==="face"||_==="skin"?`varying vec2 vMzSeam;
`:"")+b,_==="white"&&(b=Bt(b,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  if ( mzMask > .5 ) gl_FragColor.a *= .55;`)),_==="face"&&(b=Bt(b,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  if ( mzMask > .5 ) gl_FragColor = vec4( 0. );`)),_==="scalp"&&(b=Bt(b,"#include <alphatest_fragment>",`#if defined( ALPHA_TO_COVERAGE ) && defined( OUTLINE )
    if ( diffuseColor.a < .96 ) discard;
  #elif defined( ALPHA_TO_COVERAGE )
    diffuseColor.a = smoothstep( .03, .93, diffuseColor.a );
    if ( diffuseColor.a == 0. ) discard;
  #else
    #include <alphatest_fragment>
  #endif`)),g.userData.mzSoft&&(b=Bt(b,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  #ifdef ALPHA_TO_COVERAGE
    gl_FragColor.rgb *= gl_FragColor.a;
  #endif`)),b=Bt(b,ti.line,x1.replace("MZ_INK",_==="face"||_==="skin"?"vec3( .50, .24, .22 )":_==="hair"||_==="scalp"?"vec3( .30, .24, .32 )":"vec3( .22, .19, .27 )")),A=Bt(A,ti.offset,`vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal * clamp( - mvPosition.z * .46, .40, 1.7 )${_==="hair"||_==="scalp"?" * 1.6":""};`);const R={hair:.012,scalp:.012,face:.006}[_]??(m?5e-4:.0012);A=Bt(A,ti.bias,`vec4 mzPushed = projectionMatrix * ( modelViewMatrix * vec4( outlineOffset + transformed, 1.0 ) - vec4( 0., 0., ${R.toFixed(4)}, 0. ) );
    gl_Position.z = mzPushed.z / mzPushed.w * gl_Position.w;`),(_==="hair"||_==="scalp")&&(A=Bt(`attribute vec4 _hair;
varying vec4 vMzHair;
`+A,"#include <begin_vertex>",`#include <begin_vertex>
  vMzHair = _hair;
  #ifdef USE_SKINNING
    vMzHair.xyz = ( skinMatrix * vec4( _hair.xyz, 0. ) ).xyz;
  #endif
  vMzHair.xyz = normalMatrix * vMzHair.xyz;`)),(_==="face"||_==="skin")&&(A=Bt(`attribute vec2 _seam;
varying vec2 vMzSeam;
`+A,"#include <begin_vertex>",`#include <begin_vertex>
  vMzSeam = _seam;`)),(_==="cloth"||m)&&(A=Bt(`attribute vec3 _fold;
varying vec3 vMzFold;
`+A,"#include <begin_vertex>",`#include <begin_vertex>
  vMzFold = _fold;`)),S.fragmentShader=b,S.vertexShader=A},g.needsUpdate=!0}return e.scene.traverse(g=>{if(!g.isMesh)return;const _=g.onBeforeRender;g.onBeforeRender=function(m,p,E,...M){h(m,p,E),_?.call(this,m,p,E,...M)}}),t}function El(e,t="utf8"){return new TextDecoder(t).decode(e)}const C1=new TextEncoder;function L1(e){return C1.encode(e)}const P1=1024*8,U1=(()=>{const e=new Uint8Array(4),t=new Uint32Array(e.buffer);return!((t[0]=1)&e[0])})(),Fo={int8:globalThis.Int8Array,uint8:globalThis.Uint8Array,int16:globalThis.Int16Array,uint16:globalThis.Uint16Array,int32:globalThis.Int32Array,uint32:globalThis.Uint32Array,uint64:globalThis.BigUint64Array,int64:globalThis.BigInt64Array,float32:globalThis.Float32Array,float64:globalThis.Float64Array};class Ac{buffer;byteLength;byteOffset;length;offset;lastWrittenByte;littleEndian;_data;_mark;_marks;constructor(t=P1,n={}){let i=!1;typeof t=="number"?t=new ArrayBuffer(t):(i=!0,this.lastWrittenByte=t.byteLength);const r=n.offset?n.offset>>>0:0,o=t.byteLength-r;let a=r;(ArrayBuffer.isView(t)||t instanceof Ac)&&(t.byteLength!==t.buffer.byteLength&&(a=t.byteOffset+r),t=t.buffer),i?this.lastWrittenByte=o:this.lastWrittenByte=0,this.buffer=t,this.length=o,this.byteLength=o,this.byteOffset=a,this.offset=0,this.littleEndian=!0,this._data=new DataView(this.buffer,a,o),this._mark=0,this._marks=[]}available(t=1){return this.offset+t<=this.length}isLittleEndian(){return this.littleEndian}setLittleEndian(){return this.littleEndian=!0,this}isBigEndian(){return!this.littleEndian}setBigEndian(){return this.littleEndian=!1,this}skip(t=1){return this.offset+=t,this}back(t=1){return this.offset-=t,this}seek(t){return this.offset=t,this}mark(){return this._mark=this.offset,this}reset(){return this.offset=this._mark,this}pushMark(){return this._marks.push(this.offset),this}popMark(){const t=this._marks.pop();if(t===void 0)throw new Error("Mark stack empty");return this.seek(t),this}rewind(){return this.offset=0,this}ensureAvailable(t=1){if(!this.available(t)){const i=(this.offset+t)*2,r=new Uint8Array(i);r.set(new Uint8Array(this.buffer,this.byteOffset,this.byteLength)),this.buffer=r.buffer,this.byteOffset=0,this.length=i,this.byteLength=i,this._data=new DataView(this.buffer)}return this}readBoolean(){return this.readUint8()!==0}readInt8(){return this._data.getInt8(this.offset++)}readUint8(){return this._data.getUint8(this.offset++)}readByte(){return this.readUint8()}readBytes(t=1){return this.readArray(t,"uint8")}readArray(t,n){const i=Fo[n].BYTES_PER_ELEMENT*t,r=this.byteOffset+this.offset,o=this.buffer.slice(r,r+i);if(this.littleEndian===U1&&n!=="uint8"&&n!=="int8"){const s=new Uint8Array(this.buffer.slice(r,r+i));s.reverse();const l=new Fo[n](s.buffer);return this.offset+=i,l.reverse(),l}const a=new Fo[n](o);return this.offset+=i,a}readInt16(){const t=this._data.getInt16(this.offset,this.littleEndian);return this.offset+=2,t}readUint16(){const t=this._data.getUint16(this.offset,this.littleEndian);return this.offset+=2,t}readInt32(){const t=this._data.getInt32(this.offset,this.littleEndian);return this.offset+=4,t}readUint32(){const t=this._data.getUint32(this.offset,this.littleEndian);return this.offset+=4,t}readFloat32(){const t=this._data.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t}readFloat64(){const t=this._data.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t}readBigInt64(){const t=this._data.getBigInt64(this.offset,this.littleEndian);return this.offset+=8,t}readBigUint64(){const t=this._data.getBigUint64(this.offset,this.littleEndian);return this.offset+=8,t}readChar(){return String.fromCharCode(this.readInt8())}readChars(t=1){let n="";for(let i=0;i<t;i++)n+=this.readChar();return n}readUtf8(t=1){return El(this.readBytes(t))}decodeText(t=1,n="utf8"){return El(this.readBytes(t),n)}writeBoolean(t){return this.writeUint8(t?255:0),this}writeInt8(t){return this.ensureAvailable(1),this._data.setInt8(this.offset++,t),this._updateLastWrittenByte(),this}writeUint8(t){return this.ensureAvailable(1),this._data.setUint8(this.offset++,t),this._updateLastWrittenByte(),this}writeByte(t){return this.writeUint8(t)}writeBytes(t){this.ensureAvailable(t.length);for(let n=0;n<t.length;n++)this._data.setUint8(this.offset++,t[n]);return this._updateLastWrittenByte(),this}writeInt16(t){return this.ensureAvailable(2),this._data.setInt16(this.offset,t,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeUint16(t){return this.ensureAvailable(2),this._data.setUint16(this.offset,t,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeInt32(t){return this.ensureAvailable(4),this._data.setInt32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeUint32(t){return this.ensureAvailable(4),this._data.setUint32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat32(t){return this.ensureAvailable(4),this._data.setFloat32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat64(t){return this.ensureAvailable(8),this._data.setFloat64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigInt64(t){return this.ensureAvailable(8),this._data.setBigInt64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigUint64(t){return this.ensureAvailable(8),this._data.setBigUint64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeChar(t){return this.writeUint8(t.charCodeAt(0))}writeChars(t){for(let n=0;n<t.length;n++)this.writeUint8(t.charCodeAt(n));return this}writeUtf8(t){return this.writeBytes(L1(t))}toArray(){return new Uint8Array(this.buffer,this.byteOffset,this.lastWrittenByte)}getWrittenByteLength(){return this.lastWrittenByte-this.byteOffset}_updateLastWrittenByte(){this.offset>this.lastWrittenByte&&(this.lastWrittenByte=this.offset)}}const wc=[];for(let e=0;e<256;e++){let t=e;for(let n=0;n<8;n++)t&1?t=3988292384^t>>>1:t=t>>>1;wc[e]=t}const Sl=4294967295;function D1(e,t,n){let i=e;for(let r=0;r<n;r++)i=wc[(i^t[r])&255]^i>>>8;return i}function I1(e,t){return(D1(Sl,e,t)^Sl)>>>0}function N1(e,t){e.writeUint32(I1(new Uint8Array(e.buffer,e.byteOffset+e.offset-t,t),t))}const O1=new Uint16Array([255]),F1=new Uint8Array(O1.buffer);F1[0];const B1=new Uint16Array([255]),H1=new Uint8Array(B1.buffer);H1[0];const k1="tEXt",z1=0;new TextDecoder("latin1");function G1(e){if(Rc(e),e.length===0||e.length>79)throw new Error("keyword length must be between 1 and 79")}const V1=/^[\u0000-\u00FF]*$/;function Rc(e){if(!V1.test(e))throw new Error("invalid latin1 text")}function m_(e,t,n){G1(t),Rc(n);const i=t.length+1+n.length;e.writeUint32(i),e.writeChars(k1),e.writeChars(t),e.writeByte(z1),e.writeChars(n),N1(e,i+4)}const rn=({from:e,to:t,top:n,low:i,round:r,iris:o})=>{const a=([s,l],[c,u])=>{const d=g=>e[1]+(t[1]-e[1])*g,f=l-d(s),h=[];for(let g=0;g<=16;g++){const _=Math.abs(g-8)/8,m=1-Math.sin(_*Math.PI/2),p=g<8?s*m:1-(1-s)*m,E=g<8?c:u;h.push([e[0]+(t[0]-e[0])*p,d(p)+f*(1-(1-m)**2)**(1/E)])}return h};return{up:a(n,r),low:a(i,r.slice(2)).reverse().slice(1,-1),iris:o}};rn({from:[17.1,-4],to:[53.5,-.6],top:[.5,9.8],low:[.55,-11],round:[1.42,1.6,1.35,1.5],iris:[33.1,-.3,12.2,13]}),rn({from:[17.5,-2.2],to:[53.5,-5.4],top:[.44,7.8],low:[.62,-9.8],round:[1.35,1.5,1.2,1.6],iris:[33.1,.2,11.6,12.2]}),rn({from:[16.9,-4.8],to:[54.1,1.4],top:[.58,8.6],low:[.46,-9],round:[1.2,1.45,1.4,1.25],iris:[33.1,.6,11.4,12]}),rn({from:[16.5,-4.2],to:[54.9,2.6],top:[.62,6.2],low:[.44,-6.8],round:[1.15,1.35,1.3,1.15],iris:[33.3,.4,10.4,10.6]}),rn({from:[17.3,-2.8],to:[54.1,-.6],top:[.5,4.6],low:[.54,-9],round:[1.8,2.2,1.3,1.5],iris:[33.1,-.2,11,11.8]}),rn({from:[16.5,-3.8],to:[54.7,.6],top:[.54,7],low:[.52,-8],round:[1.2,1.35,1.25,1.2],iris:[33.2,.4,11,11.4]}),rn({from:[16.3,-4.4],to:[54.9,1.8],top:[.57,7.6],low:[.44,-8.2],round:[1.15,1.4,1.3,1.1],iris:[33.2,.6,11,11.6]}),rn({from:[17.1,-3],to:[53.7,-1],top:[.46,9.6],low:[.52,-9.8],round:[1.4,1.55,1.35,1.5],iris:[33.1,.4,11.8,12.6]}),rn({from:[17.5,-2.8],to:[53.9,-4.4],top:[.43,3.4],low:[.57,-9.6],round:[1.6,1.75,1.25,1.5],iris:[33.1,-.8,11.4,12.2]}),rn({from:[17.7,-3.4],to:[53.1,-.2],top:[.5,11],low:[.52,-10.8],round:[1.5,1.7,1.45,1.55],iris:[33.3,.4,12,13.6]}),rn({from:[18.3,-2.8],to:[52.3,-2],top:[.5,4.6],low:[.54,-8.4],round:[1.4,1.55,1.3,1.4],iris:[33.5,-1,10.2,10.6]}),rn({from:[16.5,-4.8],to:[54.9,1.4],top:[.6,6.4],low:[.5,-8.4],round:[1.1,1.45,1.35,1.25],iris:[33.1,.6,10.2,10.6]}),rn({from:[16.5,-4],to:[54.9,-.2],top:[.52,8.6],low:[.54,-9.2],round:[1.3,1.5,1.3,1.35],iris:[33.3,.4,11.6,12]}),rn({from:[17.3,-4],to:[53.3,-2],top:[.5,8],low:[.52,-10],round:[1.45,1.6,1.4,1.5],iris:[33.3,0,11.6,12.4]});const W1={eyeWidth:"Eye width",eyeHeight:"Eye height",browLength:"Brow length",browThickness:"Brow thickness",browArch:"Brow arch",browGap:"Brow gap",faceWidth:"Face width",cheeks:"Cheeks",cheekbones:"Cheekbones",jawCorners:"Jaw corners",chinWidth:"Chin width",chinDepth:"Chin depth",noseHeight:"Nose height",noseBridge:"Nose bridge",noseTip:"Nose tip",noseWidth:"Nose width",mouthHeight:"Mouth height",catMouth:"Cat mouth"};[...Object.keys(W1)];const jt=(e,t,{tip:n=.12,bend:i=.25,at:r=.55,end:o=82}={})=>{const l=-10.2-e,c=1/120,u=_=>{const m=Array.from({length:120},(b,A)=>{const R=(A+.5)/120;return _*Math.exp(-((R/(1.14*n))**4))+1+i*Math.exp(-(((R-r)/.2)**2))}),p=o*Math.PI/180/m.reduce((b,A)=>b+A,0);let[E,M,S]=[0,0,0];const x=[[0,0]];for(const b of m)S+=b*p/2,E+=Math.cos(S)*c,M+=Math.sin(S)*c,S+=b*p/2,x.push([E,M]);return x};let[d,f]=[-.9,80];for(let _=0;_<40;_++){const m=(d+f)/2,[p,E]=u(m).at(-1);p/E>t/l?d=m:f=m}const h=u((d+f)/2),g=l/h.at(-1)[1];return h.filter((_,m)=>m%5===0).map(([_,m])=>[_*g,e+m*g])};jt(-74.5,66.5,{tip:.15,bend:.15,end:85}),jt(-76.5,65,{tip:.14,bend:.15,at:.6,end:83}),jt(-75.5,64.5,{tip:.11,bend:.2,end:82}),jt(-77.5,63,{tip:.11,bend:.15,end:80}),jt(-78,63.5,{tip:.13,bend:.2,end:81}),jt(-78.5,63.5,{tip:.125,bend:.2,end:81}),jt(-79.5,63,{tip:.11,bend:.25,end:81}),jt(-76.5,65.5,{tip:.15,bend:.25,at:.5,end:83}),jt(-77,64.5,{tip:.13,bend:.1,end:82}),jt(-75.5,64.5,{tip:.12,bend:.15,end:82}),jt(-78,65,{tip:.17,bend:.25,at:.5,end:83}),jt(-78.5,64,{tip:.14,bend:.35,at:.5,end:82}),jt(-77.5,64.5,{tip:.13,bend:.2,end:82}),jt(-76,67.5,{tip:.18,bend:.1,at:.6,end:87}),jt(-84.5,67,{tip:.24,bend:.45,at:.45,end:85});const X1=Float64Array.from({length:256},(e,t)=>t/255<=.04045?t/255/12.92:((t/255+.055)/1.055)**2.4),Ml=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),$1=e=>255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055);function yc(e){const[t,n,i]=e.match(/\w\w/g).map(c=>X1[parseInt(c,16)]),r=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*i),o=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*i),a=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*i),s=1.9779984951*r-2.428592205*o+.4505937099*a,l=.0259040371*r+.7827717662*o-.808675766*a;return[.2104542553*r+.793617785*o-.0040720468*a,Math.hypot(s,l),(Math.atan2(l,s)*180/Math.PI+360)%360]}function Tl(e,t,n){const i=t*Math.cos(n*Math.PI/180),r=t*Math.sin(n*Math.PI/180),o=(e+.3963377774*i+.2158037573*r)**3,a=(e-.1055613458*i-.0638541728*r)**3,s=(e-.0894841775*i-1.291485548*r)**3;return[4.0767416621*o-3.3077115913*a+.2309699292*s,-1.2684380046*o+2.6097574011*a-.3413193965*s,-.0041960863*o-.7034186147*a+1.707614701*s]}function io(e,t,n){e=Ml(e,.02,.995);let i=Tl(e,t,n);for(let r=0;r<24&&i.some(o=>o<-5e-4||o>1.0005);r++)i=Tl(e,t*=.92,n);return i.map(r=>$1(Ml(r)))}const g_=e=>"#"+Array.from(e,t=>Math.round(t).toString(16).padStart(2,"0")).join(""),{floor:Qn,imul:Zn,min:Cc,max:Y1,abs:K1,sign:Z1}=Math;function xa(e){const t=Zn(e|0,2654435761);return(n,i,r)=>{let o=Zn(n,374761393)+Zn(i,668265263)+Zn(r,1440662683)+t|0;return o=Zn(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}}function ba(e,t=0){let n=Zn(e*64|0,374761393)+Zn(t*64|0,668265263)+144066|0;return n=Zn(n^n>>>13,1274126177),n=Zn(n^n>>>15,1440662683),((n^n>>>16)>>>0)/4294967296}function Aa(e=1){const t=xa(e),n=new Float32Array(32768);for(let i=0;i<n.length;i++)n[i]=t(i&31,i>>5&31,i>>10)*2-1;return(i,r,o)=>{const a=Qn(i),s=Qn(r),l=Qn(o);let c=i-a,u=r-s,d=o-l;c=c*c*(3-2*c),u=u*u*(3-2*u),d=d*d*(3-2*d);const f=a&31,h=a+1&31,g=(s&31)<<5,_=(s+1&31)<<5,m=(l&31)<<10,p=(l+1&31)<<10,E=n[f|g|m]+(n[h|g|m]-n[f|g|m])*c,M=n[f|_|m]+(n[h|_|m]-n[f|_|m])*c,S=n[f|g|p]+(n[h|g|p]-n[f|g|p])*c,x=n[f|_|p]+(n[h|_|p]-n[f|_|p])*c,b=E+(M-E)*u;return b+(S+(x-S)*u-b)*d}}const Bo=[0,-1,1];function kn(e=1){const t=xa(e),n=new Float32Array(4*32768),i={f1:0,f2:0,id:0,cx:0,cy:0,cz:0};for(let r=0;r<32768;r++)for(let o=0;o<4;o++)n[4*r+o]=t(r&31,r>>5&31,(r>>10)+57*o);return(r,o,a)=>{const s=Qn(r),l=Qn(o),c=Qn(a),u=r-s,d=o-l,f=a-c;let h=9,g=9;for(let _=0;_<3;_++){const m=Bo[_],p=m===0?0:m<0?f*f:(1-f)*(1-f);if(p>=g)continue;const E=(c+m&31)<<10;for(let M=0;M<3;M++){const S=Bo[M],x=p+(S===0?0:S<0?d*d:(1-d)*(1-d));if(x>=g)continue;const b=(l+S&31)<<5|E;for(let A=0;A<3;A++){const R=Bo[A];if(x+(R===0?0:R<0?u*u:(1-u)*(1-u))>=g)continue;const v=4*(s+R&31|b),T=R+n[v]-u,w=S+n[v+1]-d,L=m+n[v+2]-f,I=T*T+w*w+L*L;I<h?(g=h,h=I,i.id=n[v+3],i.cx=s+R+n[v],i.cy=l+S+n[v+1],i.cz=c+m+n[v+2]):I<g&&(g=I)}}}return i.f1=Math.sqrt(h),i.f2=Math.sqrt(g),i}}function wa(e=1){const t=xa(e),n={f:9,id:0,dx:0,dy:0,dz:0};return(i,r,o,a)=>{const s=Qn(i),l=Qn(r),c=Qn(o);return n.f=9,n.id=t(s,l,c),n.id>a||(n.id/=a,n.dx=i-s-.38-.24*t(l,c,s),n.dy=r-l-.38-.24*t(c,s,l),n.dz=o-c-.38-.24*t(s,c,l),n.f=Math.sqrt(n.dx**2+n.dy**2+n.dz**2)),n}}function Ue(e,{cool:t=18,rich:n=.3,deep:i=.72,glow:r=.7}={}){const[a,s,l]=yc(e),c=new Float32Array(579),u=(275-l+540)%360-180;for(let d=0;d<=192;d++){const f=d/96-1,h=f<0?io(a*(1+i*f),s*(1-n*f),l-Z1(u)*Cc(K1(u),t)*f):io(a+(1-a)*r*f,s*(1-.4*f),l);c.set(h.map(g=>g/255),3*d)}return(d,f=[0,0,0,1])=>{const h=3*Math.round((Math.min(1,Math.max(-1,d))+1)*96);return f[0]=c[h],f[1]=c[h+1],f[2]=c[h+2],f}}const _e=(e,t,n)=>(e[0]+=(t[0]-e[0])*n,e[1]+=(t[1]-e[1])*n,e[2]+=(t[2]-e[2])*n,e);function j1(e,t,{line:n=1,width:i=.012,shade:r=[.655,.548,.743],cutout:o=0,side:a=Ui,glow:s=null}={}){const l=new Tc({map:t,shadeMultiplyTexture:t,color:new it(1,1,1),shadeColorFactor:new it(...n?r:[.8,.8,.8]),shadingShiftFactor:-.04,shadingToonyFactor:.95,giEqualizationFactor:.9,parametricRimColorFactor:new it(...n?[.035,.035,.05]:[0,0,0]),rimLightingMixFactor:1,parametricRimFresnelPowerFactor:5,parametricRimLiftFactor:0,outlineWidthMode:n?"worldCoordinates":"none",outlineWidthFactor:n?i*n:0,outlineColorFactor:new it(.2,.17,.26),outlineLightingMixFactor:1,side:a,alphaTest:o});return l.uniforms.alphaTest.value=o,s&&(l.emissiveMap=s,l.emissive=new it(1,1,1)),l.name=e,l}function q1(e,t,{cast:n=!0}={}){const i=new qn(e,t);if(i.castShadow=n,i.receiveShadow=!0,t.outlineWidthMode!=="none"&&t.outlineWidthFactor>0){const r=t.clone();r.name+=" (Outline)",r.isOutline=!0,r.side=fn,r.uniforms.alphaTest.value=t.alphaTest,i.material=[t,r];const o=e.index?e.index.count:e.attributes.position.count;e.clearGroups(),e.addGroup(0,o,0),e.addGroup(0,o,1)}return i.userData.sculpt=!0,i}function __(e){const t=new Set;if(e.traverse(n=>{if(n.isMesh&&n.userData.sculpt)for(const i of[n.material].flat())t.add(i)}),!!t.size){Uf.take||y1({scene:e,materials:[...t]});for(const n of t)delete n.userData.mzSoft}}function J1(e,t=.012){const n=e.map((a,s)=>s).sort((a,s)=>e[s][1]-e[a][1]||e[s][0]-e[a][0]),i=a=>{const s=[];let l=[[t,t]];for(const c of n){const u=e[c][0]*a+t,d=e[c][1]*a+t;let f=null;for(let p=0;p<l.length;p++){const E=l[p][0];if(E+u>1)break;let M=0;for(let S=p;S<l.length&&l[S][0]<E+u;S++)M=Y1(M,l[S][1]);(!f||M<f.y)&&(f={a:p,x:E,y:M})}if(!f||f.y+d>1)return null;const{x:h,y:g}=f;s[c]=[h,g,h+u-t,g+d-t];const _=[];let m=t;for(const[p,E]of l)p<h&&_.push([p,E]),p<=h+u&&(m=E);_.push([h,g+d]),h+u<1&&!l.some(([p])=>p===h+u)&&_.push([h+u,m]);for(const[p,E]of l)p>=h+u&&_.push([p,E]);l=_}return s};let r=0,o=Cc(1/Math.max(...e.flat()),1.02/Math.sqrt(e.reduce((a,[s,l])=>a+s*l,0)));for(let a=0;a<20;a++){const s=(r+o)/2;i(s)?r=s:o=s}return i(r)}const{PI:ia,sin:ei,cos:li,abs:Ei,max:Ut,min:an,hypot:Yi,floor:kr,round:ra,ceil:xl}=Math,Q1=2*ia,Wn=e=>e.isVector3?e.clone():new ye(...e);class v_{constructor({seed:t=7,hung:n=!1,fine:i=1}={}){this.seed=t,this.hung=n,this.fine=i,this.r=_c(t*31+7),this.n=Aa(t+90),this.parts=[],this.M=new Mn,this.nodes=[{name:null}],this.here=0}put({at:t=[0,0,0],turn:n=0,tilt:i=0,roll:r=0,size:o=1,q:a=null},s){const l=this.M;a??=new Jo().setFromEuler(new ha(i,n,r,"YXZ")),this.M=l.clone().multiply(new Mn().compose(Wn(t),a,new ye().setScalar(o)));const c=s(this);return this.M=l,c}node(t,n,i){const r=this.here;this.here=this.nodes.push({name:t,at:Wn(n).applyMatrix4(this.M)})-1;const o=i(this);return this.here=r,o}spot(t){return Wn(t).applyMatrix4(this.M)}add(t,n,{ends:i=[!0,!0],crease:r=[],seams:o=[],corners:a=null,dense:s=1,...l}={}){if(As.coarse&&l.fair)return null;const c=this.M.getMaxScaleOnAxis();return this.parts.push({rows:t.map(u=>u.map(d=>d.clone().applyMatrix4(this.M))),mat:n,ends:i,crease:r,seams:o,corners:a,dense:s,size:c,node:this.here,id:this.r(),...l}),this.parts.at(-1)}pole(t,n,i,{segs:r=8,wave:o=0,chamfer:a=!0,tip:s=!1,ends:l=[!0,!0],...c}={}){const u=typeof n=="function"?n:Array.isArray(n)?M=>n[0]+(n[1]-n[0])*M:()=>n;let d=Ts(t).map(Wn);r=Dr(r);const f=d.reduce((M,S,x)=>M+(x?S.distanceTo(d[x-1]):0),0);let h=0,g=d.map((M,S)=>(h+=S?M.distanceTo(d[S-1]):0)/f);const _=d.map(()=>1);if(a){const M=an(.25*d[0].distanceTo(d[1]),u(0,0)*.35),S=an(.25*d.at(-1).distanceTo(d.at(-2)),Ut(u(1,0)*.35,1e-4)),x=d[0].clone().lerp(d[1],M/d[0].distanceTo(d[1])),b=d.at(-1).clone().lerp(d.at(-2),S/d.at(-1).distanceTo(d.at(-2)));d=[d[0],x,...d.slice(1,-1),b,d.at(-1)],g=[0,M/f,...g.slice(1,-1),1-S/f,1],_.splice(0,_.length,.8,...d.slice(1,-1).map(()=>1),s?1:.8)}const m=this.r()*90,p=d.map((M,S)=>({at:M.toArray(),r:x=>Ut(4e-4,u(g[S],x)*_[S]*(1+(o?o*this.n(li(x)*.9+m,g[S]*f*2.2/Ut(.02,u(.5,0)*6),ei(x)*.9):0))),ex:{}})),{places:E}=ml(new No([]),p,{segs:r});return this.add(E,i,{ends:l,...c})}board(t,n,i,r,o,{up:a=[0,1,0],bow:s=0,taper:l=1,steps:c=s?5:2,chip:u=0,cut:d=.22,...f}={}){const h=Wn(t),g=Wn(n),_=g.clone().sub(h),m=_.length();_.normalize();const p=Wn(a);p.addScaledVector(_,-p.dot(_)).normalize();const E=new ye().crossVectors(_,p),M=an(i,r)*d,S=an(M,m*.2),x=[0,S/m,...Array.from({length:Ut(0,c-2)},(A,R)=>(R+1)/(c-1)),1-S/m,1],b=x.map((A,R)=>{const v=R===0||R===x.length-1,T=i/2*(1+(l-1)*A)*(1+u*(this.r()-.5))-(v?M*.7:0),w=r/2-(v?M*.7:0),L=an(M,T*.6,w*.8),I=h.clone().addScaledVector(_,A*m).addScaledVector(p,s*4*A*(1-A));return[[-T+L,w],[T-L,w],[T,w-L],[T,-w+L],[T-L,-w],[-T+L,-w],[-T,-w+L],[-T,w-L]].map(([N,H])=>I.clone().addScaledVector(E,N).addScaledVector(p,H))});return this.add(b,o,{corners:[0,1,2,3,4,5,6,7],box:!0,...f})}lathe(t,n,{segs:i=14,at:r=[0,0,0],shape:o=null,squash:a=1,ends:s=[!0,!0],round:l=0,...c}={}){l&&(t=eg(t,l)),i=Dr(i);const u=t.map(([f,h])=>({at:[r[0],r[1]+h,r[2]],r:g=>Ut(4e-4,f*(o?o(g,h,f):1)),ex:{}})),{places:d}=ml(new No([]),u,{segs:i,upright:!0});if(a!==1)for(const f of d)for(const h of f)h.z=r[2]+(h.z-r[2])*a;return this.add(d,n,{ends:s,...c})}blob(t,[n,i,r],o,{segs:a=10,rings:s=7,lump:l=0,foot:c=-1,...u}={}){const d=this.r()*90,f=Wn(t);a=Dr(a),s=Dr(s);const h=Array.from({length:s},(g,_)=>{const m=c+(1-c)*(_+.18)/(s-.64),p=ei(m*ia/2),E=li(m*ia/2);return Array.from({length:a},(M,S)=>{const x=S/a*Q1,b=new ye(ei(x)*E,p,li(x)*E),A=1+l*this.n(b.x*1.3+d,b.y*1.3,b.z*1.3);return new ye(f.x+b.x*n*A,f.y+b.y*i*A,f.z+b.z*r*A)})});return this.add(h,o,{ends:[!0,!0],...u})}sheet(t,n,{thick:i=.012,...r}={}){t=Ts(t);const o=t[0].length,a=t.length,s=t.map(c=>c.map(Wn)),l=s.map((c,u)=>{const d=c.map((f,h)=>{const g=s[an(a-1,u+1)][h].clone().sub(s[Ut(0,u-1)][h]),_=c[an(o-1,h+1)].clone().sub(c[Ut(0,h-1)]);return g.cross(_).normalize()});return[...c.map((f,h)=>f.clone().addScaledVector(d[h],-i/2)),...c.map((f,h)=>f.clone().addScaledVector(d[h],i/2)).reverse()]});return this.add(l,n,{corners:[0,o-1,o,2*o-1],sheet:o,...r})}lay(){const t=[];for(const s of this.parts){const{rows:l}=s,c=l[0].length,u=new Float64Array(c+1);for(const f of l)for(let h=0;h<c;h++)u[h+1]+=f[h].distanceTo(f[(h+1)%c])/l.length*(s.weigh?s.weigh[h]:1);for(let f=0;f<c;f++)u[f+1]+=u[f];const d=[0];for(let f=1;f<l.length;f++)d.push(d[f-1]+l[f].reduce((h,g,_)=>h+g.distanceTo(l[f-1][_]),0)/c);Object.assign(s,{A:u[c],L:d.at(-1),across:u,down:d,marks:s.corners?.map(f=>u[f])}),s.caps=[0,1].map(f=>{if(!s.ends[f])return null;const h=f?l.at(-1):l[0],g=h.reduce((x,b)=>x.add(b),new ye).divideScalar(c),_=h[1].clone().sub(h[0]).normalize(),m=new ye;for(let x=0;x<c;x++)m.add(h[x].clone().sub(g).cross(h[(x+1)%c].clone().sub(g)));const p=m.normalize().cross(_),E=h.map(x=>[x.clone().sub(g).dot(_),x.clone().sub(g).dot(p)]),M=[0,1].map(x=>Ut(...E.map(b=>Ei(b[x])),1e-4)),S={flat:E,ext:M,slot:-1};return Ut(...M)>.006*s.size&&(S.slot=t.push([2*M[0]*s.dense,2*M[1]*s.dense])-1),S})}const n=this.parts.reduce((s,l)=>s+l.A*l.L*l.dense**2,0),i=.4*Math.sqrt(n+t.reduce((s,[l,c])=>s+l*c,0)),r=(s,l,c)=>{const u=Math.ceil(l*c/i),d=[0];for(let f=1;f<u;f++){const h=l*f/u;let g=d.at(-1)+1;for(;g<s.length-2&&Ei(s[g+1]-h)<Ei(s[g]-h);)g++;g<s.length-1&&g>d.at(-1)&&d.push(g)}return[...d,s.length-1]};for(const s of this.parts){const l=r(s.across,s.A,s.dense),c=r(s.down,s.L,s.dense);s.pieces=[];for(let u=0;u<c.length-1;u++)for(let d=0;d<l.length-1;d++){const[f,h,g,_]=[s.across[l[d]],s.across[l[d+1]],s.down[c[u]],s.down[c[u+1]]];s.pieces.push({j0:l[d],j1:l[d+1],i0:c[u],i1:c[u+1],a0:f,a1:h,d0:g,d1:_,slot:t.push([Ut(h-f,.001)*s.dense,Ut(_-g,.001)*s.dense])-1})}}const o=t.push([.001,.001])-1,a=J1(t,t.length>160?.0028:.004);for(const s of this.parts){for(const l of s.pieces)l.box=a[l.slot];for(const l of s.caps)l&&(l.box=l.slot<0?null:a[l.slot])}this.dot=a[o]}cage(){const t=new No(["part"]);return this.parts.forEach((n,i)=>{const{rows:r,across:o,down:a}=n,s=r[0].length,l=r.length,c=r.map(u=>u.map(d=>t.point([d.x,d.y,d.z],{part:i})));for(const{box:u,i0:d,i1:f,j0:h,j1:g,a0:_,a1:m,d0:p,d1:E}of n.pieces){const M=[];for(let S=d;S<=f;S++)M[S]=Array.from({length:g+1},(x,b)=>b<h?-1:t.uv(u[0]+(u[2]-u[0])*(o[b]-_)/(m-_||1),u[1]+(u[3]-u[1])*(a[S]-p)/(E-p||1)));for(let S=d;S<f;S++)for(let x=h;x<g;x++){if(n.bare?.[x])continue;const b=(x+1)%s;t.face([c[S][x],c[S][b],c[S+1][b],c[S+1][x]],[M[S][x],M[S][x+1],M[S+1][x+1],M[S+1][x]])}}for(const[u,d]of n.crease)for(let f=0;f<s;f++)t.crease(c.at(u)[f],c.at(u)[(f+1)%s],d);for(const[u,d]of n.seams)for(let f=0;f<l-1;f++)t.crease(c[f][u],c[f+1][u],d);for(const[u,d,f,h]of n.edges??[])t.crease(c[u][d],c[u][f],h);n.caps.forEach((u,d)=>{if(!u)return;const f=u.box??this.dot,h=(d?c[l-1]:c[0]).map((g,_)=>[g,t.uv(f[0]+(f[2]-f[0])*(.5+.5*u.flat[_][0]/u.ext[0]),f[1]+(f[3]-f[1])*(.5+.5*u.flat[_][1]/u.ext[1]))]);if(n.sheet){for(let g=0,_=h.length;g<n.sheet-1;g++){const m=[h[g],h[g+1],h[_-2-g],h[_-1-g]];d||m.reverse(),t.face(m.map(p=>p[0]),m.map(p=>p[1]))}return}d||h.reverse(),t.face(h.map(g=>g[0]),h.map(g=>g[1]))})}),t}painter(){const n=(i,r)=>i&&r.u>=i[0]-.0015&&r.u<=i[2]+.0015&&r.v>=i[1]-.0015&&r.v<=i[3]+.0015;return(i,r)=>{const o=this.parts[ra(i.part)],a=o.pieces.length===1?n(o.pieces[0].box,i)?o.pieces[0]:null:o.pieces.find(l=>n(l.box,i)),s=1/o.size;if(i.p=o,i.id=o.id,i.k=s,i.back=0,i.ca=i.cl=0,i.wide=(o.sheet?o.across[o.sheet-1]:o.A)*s,a){const l=a.box;if(i.cap=0,i.turn=(a.a0+(a.a1-a.a0)*bl((i.u-l[0])/(l[2]-l[0])))/o.A,i.run=o.L?(a.d0+(a.d1-a.d0)*bl((i.v-l[1])/(l[3]-l[1])))/o.L:0,i.a=i.turn*o.A*s,i.l=i.run*o.L*s,i.edge=o.ends[0]||o.ends[1]?an(i.l,o.L*s-i.l):9,o.marks)for(const c of o.marks)i.edge=an(i.edge,Ei(i.a-c*s),o.A*s-i.a+c*s);if(o.sheet){const c=o.across[o.sheet-1];i.back=i.turn*o.A>(c+o.across[o.sheet])/2?1:0,i.a=i.back?Ut(0,o.A-i.turn*o.A)*s:i.a}}else{const l=n(o.caps[1]?.box,i)?1:0,c=o.caps[l];i.cap=l?1:-1,i.run=l,i.l=l*o.L*s,i.turn=0,i.a=0,c?.box?(i.ca=((i.u-c.box[0])/(c.box[2]-c.box[0])*2-1)*c.ext[0]*s,i.cl=((i.v-c.box[1])/(c.box[3]-c.box[1])*2-1)*c.ext[1]*s,i.edge=o.box2||o.marks?an(c.ext[0]*s-Ei(i.ca),c.ext[1]*s-Ei(i.cl)):an(...c.ext)*s-Yi(i.ca,i.cl)):i.ca=i.cl=i.edge=0}i.edge=Ut(0,i.edge),i.pm=i.px*s,r[3]=1,o.mat(i,r)}}geometry(t){this.dot||this.lay();const n=f1(this.cage(),As.on?Ut(0,t-1):t);return n.setAttribute("occ",new ri(rg(n,!this.hung,this.fine),1)),n}build({name:t="Made thing",size:n=1024,levels:i=1,line:r=null,cast:o=!0,glow:a=!1,soon:s=!0,side:l=Ui,cutout:c=0}={}){this.dot||this.parts.sort((m,p)=>!!m.fair-!!p.fair);const u=this.geometry(i);r===null&&(u.computeBoundingBox(),r=tg(u.boundingBox.max.y-u.boundingBox.min.y));const d=xs(u,n,this.painter(),{names:["part","occ"],soon:s,alpha:c>0}),f=j1(t,d,{line:r?1:0,width:r,glow:a?d:null,side:l,cutout:c}),h=new bs,g={};let _=null;return this.nodes.forEach((m,p)=>{const E=this.nodes.length>1?ig(u,b=>this.parts[b].node===p):u;if(!E.index.count)return;let M=E.index.count;for(;M&&this.parts[ra(E.attributes.part.getX(E.index.getX(M-1)))].fair;)M-=3;for(const b of["part","occ"])(E!==u||this.nodes.length===1)&&E.deleteAttribute(b);const S=q1(E,f,{cast:o});if(M<E.index.count&&E.groups[1]&&(E.groups[1].count=M),_?S.material=_:_=S.material,!p)return void h.add(S);const x=new bs;x.name=m.name,x.position.copy(m.at),S.position.copy(m.at).negate(),x.add(S),h.add(x),g[m.name]=x}),{group:h,nodes:g,map:d,mesh:h.children[0]}}far({size:t=512,levels:n=0,ink:i="#7a3a34"}={}){const r=this.geometry(n),o=xs(r,t,this.painter(),{names:["part","occ"],soon:!0});return ng(r,o,i)}}const bl=e=>an(1,Ut(0,e));function eg(e,t){const n=[];for(let i=0;i<e.length-1;i++){const[r,o,a,s]=[e[Ut(0,i-1)],e[i],e[i+1],e[an(e.length-1,i+2)]];for(let l=0;l<=t;l++){const c=l/(t+1),u=Yi(a[0]-o[0],a[1]-o[1]),d=(m,p)=>{const E=Yi(p[0]-m[0],p[1]-m[1])||1;return[(p[0]-m[0])/E*u,(p[1]-m[1])/E*u]},f=d(r,a),h=d(o,s),g=c*c,_=g*c;n.push([0,1].map(m=>(2*_-3*g+1)*o[m]+(_-2*g+c)*f[m]+(3*g-2*_)*a[m]+(_-g)*h[m]))}}return n.push(e.at(-1)),n}const tg=e=>.005*Ut(.05,e/2.3)**.75;function ng(e,t,n){const i=e.attributes.position.count,r=new it(n).toArray(),o=new Qi;for(const a of["position","normal","uv"])o.setAttribute(a,e.attributes[a]);return o.setIndex(e.index),o.setAttribute("color",new ri(Float32Array.from({length:3*i},(a,s)=>r[s%3]),3)),o.setAttribute("shade",new ri(new Float32Array(3*i),3)),o.setAttribute("glow",new ri(new Float32Array(i),1)),o.userData.map=t,t.userData.keep=!0,o}function ig(e,t){const n=e.attributes.part.array,i=e.index.array,r=new Map,o=[],a=[];for(let l=0;l<i.length;l+=3)if(t(ra(n[i[l]])))for(let c=0;c<3;c++){const u=i[l+c];r.has(u)||r.set(u,o.push(u)-1),a.push(r.get(u))}const s=new Qi;for(const[l,c]of Object.entries(e.attributes)){const u=c.itemSize,d=new Float32Array(o.length*u);o.forEach((f,h)=>{for(let g=0;g<u;g++)d[h*u+g]=c.array[f*u+g]}),s.setAttribute(l,new si(d,u))}return s.setIndex(o.length>65535?new pa(a,1):new ma(a,1)),s}function rg(e,t=!0,n=1){e.computeBoundingBox();const{min:i,max:r}=e.boundingBox,o=r.clone().sub(i),a=Ut(o.x,o.y,o.z,.05)/(64*n),s=[o.x,o.y,o.z].map(m=>xl(m/a)+3),l=new Uint8Array(s[0]*s[1]*s[2]),c=e.attributes.position.array,u=e.attributes.normal.array,d=e.index.array,f=(m,p,E)=>{if(t&&p<0&&i.y<a*4)return 1;const M=kr((m-i.x)/a)+1,S=kr((p-i.y)/a)+1,x=kr((E-i.z)/a)+1;return M<0||S<0||x<0||M>=s[0]||S>=s[1]||x>=s[2]?0:l[M+s[0]*(S+s[1]*x)]};for(let m=0;m<d.length;m+=3){const[p,E,M]=[3*d[m],3*d[m+1],3*d[m+2]],S=Ut(Yi(c[E]-c[p],c[E+1]-c[p+1],c[E+2]-c[p+2]),Yi(c[M]-c[p],c[M+1]-c[p+1],c[M+2]-c[p+2])),x=an(40,xl(S/(a*.8)));for(let b=0;b<=x;b++)for(let A=0;A<=x-b;A++){const R=b/x,v=A/x,T=[0,1,2].map(w=>kr((c[p+w]+(c[E+w]-c[p+w])*R+(c[M+w]-c[p+w])*v-[i.x,i.y,i.z][w])/a)+1);l[T[0]+s[0]*(T[1]+s[1]*T[2])]=1}}const h=[2,3.2,5,8],g=[1,.8,.5,.25],_=new Float32Array(c.length/3);for(let m=0;m<_.length;m++){const[p,E,M]=[u[3*m],u[3*m+1],u[3*m+2]],S=Yi(M,p)||1,[x,b,A]=Ei(E)>.95?[1,0,0]:[M/S,0,-p/S],[R,v,T]=[E*A-M*b,M*x-p*A,p*b-E*x];let w=0;for(let L=0;L<7;L++){const I=L?.5:1,N=L?.866:0,H=L*1.0472,U=p*I+(x*li(H)+R*ei(H))*N,O=E*I+(b*li(H)+v*ei(H))*N,k=M*I+(A*li(H)+T*ei(H))*N;for(let $=0;$<4;$++)if(f(c[3*m]+U*h[$]*a,c[3*m+1]+O*h[$]*a,c[3*m+2]+k*h[$]*a)){w+=g[$];break}}_[m]=w/7}return _}function E_(e,t,n=4,i=0){const r=e.geometry,o=r.attributes.position,a=new Float32Array(o.count*3),s=new Float32Array(o.count*3);for(let l=0;l<o.count;l++){const[c,u,d]=t(o.getX(l),o.getY(l),o.getZ(l));for(let f=0;f<3;f++)a[3*l+f]=d[f]*c*li(u),s[3*l+f]=-d[f]*c*ei(u),i&&(o.array[3*l+f]+=i*d[f]*c)}return i&&(r.computeBoundingBox(),r.computeBoundingSphere()),r.morphAttributes.position=[new si(a,3),new si(s,3)],r.morphTargetsRelative=!0,e.updateMorphTargets(),l=>{const c=.75+.25*ei(l*.9+1);e.morphTargetInfluences[0]=c*ei(l*n),e.morphTargetInfluences[1]=c*li(l*n)}}const{PI:og,sin:qi,cos:ro,abs:Wt,max:ui,min:Rn,floor:Pn,round:Lc,hypot:oo,atan2:ag}=Math,Pc=2*og,$e=(e,t,n,i)=>je(e-n*i*.75,e+n*i*.75,t),ct=e=>e-Pn(e),Uc=Aa(21),Dc=Aa(77),Ze=(e,t,n)=>.68*Uc(e,t,n)+.42*Dc(1.7*e+1.1*n+.6*t,1.8*t-.7*e,1.7*n-1.1*e),Nt=(e,t,n)=>.68*Dc(e,t,n)+.42*Uc(1.6*e-1.2*n-.5*t,1.8*t+.8*e,1.6*n+1.2*e),Al=Ue("#5a2436",{deep:.6}),sg=Ue("#e6c88e"),Tn=e=>.16*e.ny-.62*je(.16,.85,e.occ)+.07*Ze(e.x*2.1,e.y*2.1,e.z*2.1),ve=[0,0,0,1];function un(e,t,{foot:n=.35,much:i=.75}={}){const r=.35*Nt(e.x*7,e.y*7,e.z*7);_e(t,Al(.1+.25*e.ny,ve),i*je(.5,.86,e.occ+.3*r)*.8),n&&_e(t,Al(.18,ve),i*(1-je(0,n,e.y+n*r))*.62)}function Cr(e,t,n=1){if(!n)return;const i=e.ny+.5*Nt(e.x*3.1,3,e.z*3.1)-.5*(1-n);_e(t,sg(.05+.1*Ze(e.x*9,0,e.z*9),ve),.85*$e(.98,i,e.px,6)*(e.ny>.6?1:0))}function jr(e,{grain:t=46,worn:n=.5,foot:i=.35,sand:r=0,knots:o=.3,dark:a=null,rough:s=1}={}){const l=Ue(e,{rich:.35}),c=Ue(e,{glow:.9}),u=Ue(a??"#3f1f2c",{deep:.4}),d=wa(5);return(f,h)=>{const g=Tn(f)+.16*(f.id-.5),_=f.pm;if(f.cap){const A=oo(f.ca,f.cl),R=ag(f.cl,f.ca);l(g+.12,h);const v=A*85+.9*Ze(f.ca*30,f.cl*30,f.id*40);_e(h,l(g-.22,ve),lt(ct(v)-.5,.17,_*85)*.9);const T=Wt(qi(R*1.5+f.id*9))*A;return _e(h,u(0,ve),lt(T,.0022*(1+A*30),_)*je(.1,.4,A*30)*.8),_e(h,c(g+.42,ve),1-$e(.0045,f.edge,_,1)),un(f,h,{foot:i})}const m=f.id*57,p=f.a*t+.55*Ze(f.l*1.7,f.a*5,m)+.18*Ze(f.l*9,f.a*30,m),E=Pn(p),M=ct(p),S=ba(E,f.id*9);l(g+.15*(S>.7?1:S>.3?0:-1)*s,h),_e(h,c(g+.34,ve),$e(.34,Ze(f.l*3.1,E,m),_,3)*lt(M-.45,.24,_*t)*.65),_e(h,u(.15,ve),lt(Rn(M,1-M),.085,_*t)*je(-.15,.2,Ze(f.l*4.3,E*1.7,m+4))*.75);const x=o&&d(f.a*5,f.l*3.1,m,o*.4);if(x&&x.f<.3){const A=oo(x.dx*1.6,x.dy*.8);_e(h,u(.25,ve),lt(A-.1,.02,_*5)*.8),_e(h,u(.05,ve),(1-$e(.05,A,_,5))*.85)}const b=.006*Nt(f.l*21,f.a*21,m)+.003*Ze(f.l*60,0,m);_e(h,c(g+.4,ve),(1-$e(.0085*n*2,f.edge+b,_,1))*(n?.9:0)),_e(h,u(.1,ve),$e(.6,Nt(f.l*26,f.a*14,m+9),_,26)*(1-$e(.014,f.edge,_,1))*.7),un(f,h,{foot:i}),Cr(f,h,r)}}function S_(e="#f3dfb4",{foot:t=.3,scale:n=1,sand:i=.6,old:r=.4}={}){const o=Ue(e,{cool:30,rich:.5,deep:.62}),a=Ue("#d99a4e"),s=Ue("#5a2c38",{deep:.4}),l=Ue("#fff6dc"),c=kn(9),u=kn(12);return(d,f)=>{const h=d.px*(1/n),[g,_,m]=[d.x/n,d.y/n,d.z/n],p=Tn(d)+.06,E=Ze(g*4,_*4,m*4)+.4*Nt(g*13,_*13,m*13);if(o(p+.1*$e(.1,E,h,6)-.05,f),_e(f,a(p+.15,ve),$e(.42-.2*r,E*.8-.35*d.ny+.6*d.occ,h,5)*.55),d.cap){const R=u(g*60,_*60,m*60);a(p-.1,f),_e(f,s(.1,ve),(1-$e(.42,R.f1,h,60))*.8),_e(f,l(.3,ve),1-$e(.006*n,d.edge,d.pm,1));return}const M=26/n,S=d.a*M+.8*Ze(d.l*3/n,d.a*4,d.id*31),x=ct(S),b=je(.12,.3,Nt(d.l*2.6/n,Pn(S)*1.3,d.id*17));_e(f,s(.12,ve),lt(Rn(x,1-x),.05*b+.004,d.pm*M)*b*.8),_e(f,l(.4,ve),lt(Rn(x,1-x)-.1,.035,d.pm*M)*b*.5);const A=c(g*34,_*34,m*34);_e(f,s(.25,ve),(1-$e(.2,A.f1,h,34))*(A.id<.3?.7:0)*je(0,.3,.4*E+.3*d.occ)),_e(f,l(.45,ve),$e(.86,d.ny+.25*Ze(g*9,_*9,m*9),h,9)*.75),un(d,f,{foot:t,much:.6}),Cr(d,f,i)}}function M_(e="#dc9a5c",{foot:t=.7,bricks:n=.35,band:i=null,sand:r=.5,straw:o=1}={}){const a=Ue(e,{rich:.4}),s=Ue("#a85a3a"),l=Ue("#e0b27c"),c=Ue("#5a2832",{deep:.4}),u=Ue("#f2cf7e"),d=kn(14),f=wa(31);return(h,g)=>{const{x:_,y:m,z:p,px:E}=h,M=h.cap?_+p:h.a,S=h.cap?p:h.l,x=Tn(h)+.05*je(0,2.5,m),b=d(M*3.4,S*5.2,h.id*60),A=.5*(b.id-.5)+.6*(S*5.2-b.cy);if(a(x+.09*A,g),_e(g,a(x-.2,ve),lt(b.f2-b.f1,.035,E*4.5)*je(-.1,.25,Ze(M*3,S*3,2))*.6),_e(g,a(x+.24,ve),lt(b.f2-b.f1-.1,.035,E*4.5)*je(0,.35,Ze(M*3,S*3,2))*.6),_e(g,a(x+.16,ve),$e(.3,Nt(M*.9,S*.9,h.id*9)+.2*Ze(M*6,S*6,4),E,2)*.5),i&&!h.cap){const w=i(h,M,S);w&&w[0]>0&&_e(g,w[1](x+(w[2]??0),ve),w[0]*(1-.75*$e(.44,Ze(M*8,S*8,7),E,14)))}if(o){const w=f(M*11,S*11,h.id*20,.2);if(w.f<.6){const L=w.id*Pc,I=w.dx*ro(L)+w.dy*qi(L),N=-w.dx*qi(L)+w.dy*ro(L);_e(g,u(.1,ve),lt(N,.022,E*11)*lt(I,.2,E*11)*.8)}}const R=Nt(M*1.25+7,S*1.25,h.id*44)+.28*Ze(M*5,S*5,8)+.09*Ze(M*17,S*17,8)+.3*(1-je(0,.8,m)),v=1.02-n;if(n&&!h.cap&&R>v-.06){const w=S/.14,L=Pn(w),I=M/.31+L%2*.5,N=Pn(I),H=Rn(Rn(ct(w),1-ct(w))*.14,Rn(ct(I),1-ct(I))*.31),U=$e(v,R,E,3);_e(g,c(.1,ve),$e(v-.035,R,E,3)*.8),_e(g,s(x-.05+.25*(ba(L,N)-.5)-.25*je(.02,0,ct(w)*.14),ve),U),_e(g,l(x-.45,ve),U*(1-$e(.012,H+.004*Ze(M*40,S*40,1),E,1)))}const T=d(M*1.1+5,S*1.1,60+h.id*20);_e(g,c(.1,ve),lt(T.f2-T.f1+.05*Ze(M*14,S*14,0),.008,E*1.2)*je(.2,.45,Nt(M*1.7,S*1.7,3))*.75),_e(g,a(x+.4,ve),(1-$e(.02,h.edge+.012*Ze(M*12,S*12,2),E,1))*.7),un(h,g,{foot:t,much:.85}),Cr(h,g,r)}}function lg(e="#c8623a",{trim:t="#f3d9a4",dark:n="#4a2030",bands:i=[[.55,.6,"line"],[.62,.76,"teeth"],[.78,.83,"line"]]}={}){const r=Ue(e,{rich:.35}),o=Ue(t),a=Ue(n,{deep:.4});return(s,l)=>{const c=s.pm,u=Tn(s)+.05*Ze(s.x*9,s.y*9,s.z*9),d=s.l*70+.6*Ze(s.turn*6,s.l*5,s.id*9);r(u+.05*(ct(d)-.5),l),_e(l,r(u+.28,ve),lt(ct(d)-.7,.1,c*70)*je(0,.3,Ze(s.turn*5,Pn(d),s.id*5))*.5);for(const[f,h,g]of i){if(s.cap||s.run<f||s.run>h)continue;const _=(s.run-f)/(h-f),m=Lc(s.p.A*s.k/ui(.03,(h-f)*s.p.L*s.k*.9)),p=ct(s.turn*m),E=c*m/(s.p.A*s.k),M=g==="line"?1:g==="teeth"?$e(0,1-2*Wt(p-.5)-_,E,2):g==="dots"?1-$e(.3,oo(p-.5,_-.5),E,1):lt(_-.5-.3*qi(p*Pc),.16,E);_e(l,o(u+.05,ve),M*(1-.8*$e(.4,Nt(s.x*21,s.y*21,s.z*21),s.px,21))*.95)}_e(l,a(.05,ve),$e(.52,Nt(s.x*6,s.y*6,s.z*6)+.4*Ze(s.x*2,s.y*2,s.z*2),s.px,7)*.5),_e(l,r(u+.5,ve),$e(.78,s.ny+.2*Ze(s.x*14,s.y*14,s.z*14),s.px,14)*.5),un(s,l,{foot:.06,much:.7})}}function Ic(e="#f2e2bf",{trim:t="#d2603a",thread:n="#fff1cf",hem:i=.03,seam:r=0,pattern:o=null,patches:a=0,foot:s=.5,weave:l=150,sand:c=0,stain:u=.5}={}){const d=Ue(e,{cool:26,rich:.5,deep:.62}),f=t&&Ue(t,{rich:.3}),h=Ue(n),g=Ue("#5a2c3a",{deep:.4}),_=Ue("#c98a4a"),m=kn(41);return(p,E)=>{const{a:M,l:S}=p,x=p.pm,b=Tn(p)-.1*p.back+.05*Ze(M*3,S*3,p.id*8);if(d(b,E),x*l<1.2){const A=M*l,R=S*l,v=(Pn(A)+Pn(R))%2;_e(E,d(b-.1,ve),lt(ct(v?A:R)-.5,.14,x*l)*.45)}if(_e(E,d(b+.22,ve),$e(.36,Ze(M*2.1,S*6,p.id*20)+.3*Nt(M*9,S*24,2),x,8)*.45),_e(E,_(b+.1,ve),u*$e(.4,Nt(M*1.6,S*1.6,p.id*30)+.3*Ze(M*7,S*7,1)-.25*je(0,1.2,p.y),x,5)*.4),o){const A=o(p);A&&A[0]>0&&_e(E,A[1](b+(A[2]??.05),ve),A[0]*(1-.55*$e(.5,Ze(p.x*9,p.y*13,p.z*9),p.px,16)))}if(a){const A=m(M*1.3,S*1.3,p.id*9);if(A.id<a){const R=(M*1.3-A.cx)*ro(A.id*40)+(S*1.3-A.cy)*qi(A.id*40),v=-(M*1.3-A.cx)*qi(A.id*40)+(S*1.3-A.cy)*ro(A.id*40),T=.19-ui(Wt(R),Wt(v)*1.25);_e(E,g(.2,ve),$e(-.012,T,x,1.3)*.8),_e(E,_(b+.25,ve),$e(0,T,x,1.3)),_e(E,h(.2,ve),lt(T-.03,.007,x)*(ct((Wt(R)>Wt(v)*1.25?v:R)*16)<.6?1:0))}}if(r){const A=Wt(M-Lc(M/r)*r);_e(E,g(.2,ve),lt(A,.0025,x)*.75),_e(E,d(b+.3,ve),lt(A-.008,.003,x)*.8),_e(E,h(.1,ve),lt(A-.02,.003,x)*(ct(S*24)<.55?.9:0))}if(f&&i){const A=p.edge;_e(E,f(b+.02*Ze(M*9,S*9,3),ve),1-$e(i,A,x,1)),_e(E,g(.15,ve),lt(A-i,.0024,x)*.8),_e(E,h(.1,ve),lt(A-i*.72,.0026,x)*(ct((M+S)*26)<.55?.9:0))}un(p,E,{foot:s,much:.6}),Cr(p,E,c)}}function cg(e="#a4532f",{stitch:t="#f2cf8e",inset:n=.014,worn:i=1,foot:r=0,tooled:o=null}={}){const a=Ue(e,{rich:.35}),s=Ue("#3a1826",{deep:.4}),l=t&&Ue(t),c=kn(8);return(u,d)=>{const f=u.pm,{a:h,l:g}=u,_=Tn(u)+.05,m=c(h*95,g*95,u.id*40);if(a(_+.09*(m.id-.5)+.08*Ze(h*6,g*6,u.id*8),d),f*95<.9&&_e(d,s(.15,ve),(1-$e(.07,m.f2-m.f1,f,95))*.4),_e(d,a(_+.36,ve),$e(.45,Nt(h*9,g*9,u.id*10)+.35*u.ny,f,9)*.45*i),o){const p=o(u);p>0&&_e(d,s(.1,ve),p*.7)}_e(d,a(_+.5,ve),(1-$e(.0035,u.edge+.002*Ze(h*40,g*40,0),f,1))*.85),_e(d,s(.1,ve),lt(u.edge-.0065,.0016,f)*.6),l&&u.edge<1&&_e(d,l(.1,ve),lt(u.edge-n,.0019,f)*(ct((h+g)*60)<.6?1:0)),un(u,d,{foot:r,much:.6})}}function wl(e="#77718a",{rust:t=.35,dents:n=38}={}){const i=Ue(e,{rich:.4,deep:.8,glow:.95}),r=Ue("#a8502e"),o=Ue("#241a30",{deep:.4}),a=kn(3);return(s,l)=>{const c=s.px,{x:u,y:d,z:f}=s,h=a(u*n,d*n,f*n),g=s.ny+.35*(h.id-.5)+.2*(d*n-h.cy);i(-.1-.5*je(.2,.8,s.occ),l),_e(l,i(-.5,ve),1-$e(-.25,g,c,n*.5)),_e(l,i(.55,ve),$e(.5,g,c,n*.5)*.9),_e(l,i(.95,ve),$e(.86,g,c,n*.5)),_e(l,i(.8,ve),(1-$e(.0035,s.edge,s.pm,1))*.9),_e(l,o(.2,ve),lt(Ze(u*19+d*8,d*19,f*19),.02,c*19)*.3),_e(l,r(.05+.2*Ze(u*30,d*30,f*30),ve),t*$e(.62-.4*t,Nt(u*8,d*8,f*8)+.5*s.occ+.25*Ze(u*26,d*26,f*26),c,14)),_e(l,o(0,ve),je(.6,.9,s.occ)*.6)}}function fg(e="#e0b878",{lay:t=34}={}){const n=Ue(e,{rich:.4}),i=Ue("#5a2c30",{deep:.4});return(r,o)=>{const a=Tn(r),s=r.l*t+r.turn*2,l=ct(s);n(a+.35*(.5-Wt(l-.45))-.05,o),_e(o,n(a+.35,ve),lt(ct(s*4)-.5,.16,r.pm*t*4)*.25),_e(o,i(.1,ve),lt(Rn(l,1-l),.09,r.pm*t)*.85),un(r,o,{foot:.1,much:.5})}}function dg(e="#e4b652",{course:t=.42,foot:n=0,sand:i=0}={}){const r=Ue(e,{rich:.4,deep:.66}),o=Ue("#6e3626",{deep:.45}),a=Ue("#9aa044"),s=Ue("#c9703a");return(l,c)=>{const u=l.pm,d=l.cap?l.ca*3:l.a,f=l.cap?l.cl:l.l,h=.06*Ze(d*9,0,3)+.035*Ze(d*41,0,5),g=(f+h)/t,_=Pn(g),m=ct(g),p=d*85+1.4*Ze(f*2.5,d*3,_*7),E=Pn(p),M=ba(E,_*3+l.id*9),S=Tn(l)+.02;r(S+.2*(M-.5)+.22*je(.35,.02,m)-.42*je(.72,1,m),c),M>.93?_e(c,a(S,ve),.7):M<.08&&_e(c,s(S,ve),.7),_e(c,o(.15,ve),lt(Rn(ct(p),1-ct(p)),.11,u*85)*je(-.2,.25,Nt(f*5,E,_))*.6),_e(c,r(S+.5,ve),lt(ct(p)-.5,.16,u*85)*(M>.75?.7:0)*je(.5,.1,m)),_e(c,o(.05,ve),je(.955,.985,m)*.85),un(l,c,{foot:n,much:.7}),Cr(l,c,i)}}function T_(e="#4fa07c",{tip:t="#e2453a",foot:n="#c9d68a",spots:i="#cdeec6",many:r=.5,lines:o=0,edge:a=null,dark:s="#1c4a44"}={}){const l=Ue(e,{cool:34,rich:.2,deep:.62}),c=Ue(t,{rich:.3}),u=Ue(n),d=Ue(i),f=Ue(s,{deep:.4}),h=a&&Ue(a),g=kn(17);return(_,m)=>{const p=_.pm,E=_.run,M=.07*Ze(_.a*40,_.l*12,_.id*30),S=Tn(_)+.14*_.ny+.06;if(l(S,m),_e(m,l(S+.24,ve),$e(.45,Ze(_.l*7,Pn(_.turn*14),_.id*20),p,5)*.45),o){const x=_.turn*o;_e(m,f(.2,ve),lt(Rn(ct(x),1-ct(x)),.05,p*o/(_.p.A*_.k))*.5)}if(_e(m,u(S+.1,ve),.85*(1-je(.02,.24,E+M))),r){const x=g(_.a*32,_.l*24,_.id*50);x.id<r&&_e(m,d(S+.2,ve),(1-$e(.12+.16*x.id,x.f1,p,28))*je(.95,.6,E)*.9)}_e(m,c(S+.1,ve),$e(.8,E+M,p,1/ui(.05,_.p.L*_.k))),h&&_e(m,h(S+.1,ve),1-$e(.006,_.edge,p,1)),un(_,m,{foot:.12,much:.65})}}function x_(e,{gloss:t=.7,gleam:n=.9,blush:i=null,foot:r=0,freckles:o=0,freckle:a="#fff0c0",more:s=null}={}){const l=Ue(e,{rich:.3,deep:.62}),c=i&&Ue(i),u=Ue("#fff4da"),d=Ue(a),f=kn(29);return(h,g)=>{const _=Tn(h)+.12*h.ny+.05;if(l(_,g),c&&_e(g,c(_,ve),je(-.1,.35,h.nx*.5+h.ny*.4+.5*Ze(h.x*9,h.y*9,h.z*9))*.85),s&&s(h,_,g),o){const m=f(h.x*o,h.y*o,h.z*o);_e(g,d(.1,ve),(1-$e(.16,m.f1,h.px,o))*(m.id<.6?.85:0))}t&&_e(g,u(.6,ve),$e(n,h.ny*.78-h.nx*.45+h.nz*.42+.04*Nt(h.x*40,h.y*40,h.z*40),h.px,12)*t),un(h,g,{foot:r,much:.6})}}function b_(e,{lift:t=0,much:n=.5,...i}={}){const r=Ue(e,i);return(o,a)=>{r(Tn(o)+t+.05*Ze(o.x*23,o.y*23,o.z*23),a),n&&un(o,a,{foot:0,much:n})}}function A_(e="#5fa53c",{veins:t=8,dry:n=.35,scorch:i="#d8883a",back:r="#a9c768",foot:o=.05,rim:a=null,line:s="#1d4a34"}={}){const l=Ue(e,{cool:32,rich:.15,deep:.6,glow:.62}),c=Ue(r),u=Ue(i),d=Ue(s,{deep:.4}),f=a&&Ue(a);return(h,g)=>{const _=h.a/(h.wide||1)*2-1,m=h.run,p=h.pm/ui(.01,h.wide),E=.04+.2*h.ny-.34*je(.3,.95,h.occ)+.14*(h.id-.5);l(E+.16*(m-.4)+(_>0?-.13:.05),g),h.back&&_e(g,c(E-.14,ve),.6);const M=m*t-Wt(_)*2.1+h.id*3,S=ct(M);_e(g,l(E+.34,ve),lt(S-.62,.17,p*t*.6)*je(.95,.5,Wt(_))*je(.02,.16,Wt(_))*.55),_e(g,d(.2,ve),lt(Rn(S,1-S),.04,p*t*.6)*je(.92,.7,Wt(_))*.55),_e(g,c(E+.25,ve),lt(_,.075*(1-.7*m),p*2)),_e(g,d(.15,ve),lt(Wt(_)-.1*(1-.7*m),.03,p*2)*.7);const x=.35*Ze(h.x*26,h.y*26,h.z*26);n&&_e(g,u(E+.1,ve),$e(1.02-.3*n,ui(Wt(_),m*1.02)+x*.6+.2*(h.id-.6),p,2)*.9),f&&_e(g,f(E+.1,ve),je(.8,.9,Wt(_))),_e(g,d(.05,ve),je(.93,.97,Wt(_))*.8),un(h,g,{foot:o,much:.55})}}function w_(e,{tip:t=null,size:n=70,husk:i="#7a2a30"}={}){const r=Ue(e,{rich:.3}),o=t&&Ue(t),a=Ue(i,{deep:.5}),s=kn(47);return(l,c)=>{const u=s(l.x*n,l.y*n*.8,l.z*n),d=u.cy-l.y*n*.8,f=Tn(l)+.1*l.ny+.22*(u.id-.5)-.3*d;r(f,c),o&&_e(c,o(f+.05,ve),je(.45,.8,l.run+.5*(u.id-.5))),_e(c,r(f+.6,ve),(1-$e(.2,oo(u.f1,0)+.5*(d+.18),l.px,n))*.7),_e(c,a(.05,ve),(1-$e(.09,u.f2-u.f1,l.px,n))*.8)}}function R_(e="#8a4a34",{crumbs:t=11,cracked:n=0}={}){const i=Ue(e,{rich:.4,deep:.65}),r=Ue("#dcae72"),o=Ue("#4a2230",{deep:.4}),a=kn(19),s=wa(7);return(l,c)=>{const{x:u,y:d,z:f,px:h}=l,g=.12*l.ny-.12+.08*Ze(u*2.3,1,f*2.3);i(g,c);const _=a(u*t,d*t,f*t);_e(c,i(g+.2*(_.id-.3),ve),.8),_e(c,o(.1,ve),(1-$e(n?.12:.07,_.f2-_.f1+.08*Nt(u*40,d*40,f*40),h,t))*(n?.95:.7)),_e(c,r(g+.15,ve),$e(.55,9*(d-.045)+.7*Ze(u*5,0,f*5)+.3*Nt(u*17,0,f*17),h,12)*.75),_e(c,o(0,ve),je(.035,0,d+.02*Ze(u*9,0,f*9))*.55);const m=s(u*14,d*14,f*14,.2);m.f<.5&&_e(c,r(.3,ve),(1-$e(.16,m.f,h,14))*.8)}}function y_(e,{foot:t="#e8602a",line:n="#8a3a2a"}={}){const i=Ue(e,{rich:.3,glow:.7}),r=Ue(t,{rich:.3}),o=Ue(n);return(a,s)=>{const l=Wt(a.a/(a.wide||1)*2-1),c=.2+.05*a.ny+.08*(a.id-.5);i(c+.18*(a.run-.5),s),_e(s,r(c,ve),je(.42,.05,a.run+.12*l)*.85),_e(s,r(c,ve),lt(ct(l*2.5)-.5,.07,a.pm*5/ui(.004,a.wide))*je(.85,.4,a.run)*.45),_e(s,o(.1,ve),je(.93,1,ui(l,a.run))*.45)}}function C_(e="#5a4448",{foot:t="#c9a884",rings:n=14,gleam:i=.8}={}){const r=Ue(e,{rich:.3,deep:.6}),o=Ue(t),a=Ue("#2f1a28",{deep:.4}),s=Ue("#fff0d8");return(l,c)=>{const{x:u,y:d,z:f,px:h}=l,g=Tn(l)+.08*l.ny,_=l.run*n+.25*Ze(l.turn*6,l.run*9,l.id*20),m=ct(_);r(g+.16*(m-.4),c),_e(c,o(g+.14*(m-.4),ve),je(.62,.05,l.run+.12*Ze(u*6,d*6,f*6))),_e(c,a(.12,ve),lt(Rn(m,1-m),.06,h*n/ui(.05,l.p.L))*je(.9,.6,l.run)*.8),_e(c,s(.4,ve),$e(.7,l.ny+.2*Ze(u*9,d*9,f*9),h,9)*.45*i),un(l,c,{foot:.15,much:.6})}}function L_(e="#dfbf76"){const t=Ue(e,{rich:.2}),n=Ue("#c9a45a");return(i,r)=>{const{x:o,y:a,z:s,px:l}=i;t(.1*i.ny-.08,r);const c=ct(s*2.2+.35*o+.8*Ze(o*.7,a,s*.7));_e(r,n(.02,ve),lt(c-.5,.05,l*2.2)*je(-.2,.25,Ze(o*.9+4,0,s*1.4))*.6)}}const{PI:yn,sin:gt,cos:Xt,abs:On,max:Nc,min:Ra,floor:Ar,hypot:ug,sqrt:Oc}=Math,kt=2*yn,zt={wood:jr("#b8733f"),light:jr("#d49a58",{grain:40}),dark:jr("#7d4433"),iron:wl("#77718a"),gold:wl("#e2a93c",{rust:.05,dents:26}),rope:fg(),hide:cg("#a4532f"),straw:dg("#e8bd5a",{course:.16}),sack:hg()};function hg(){const e=Ic("#dcb172",{trim:null,hem:0,weave:90,foot:.12,patches:.22,stain:.8}),t=Ue("#dcb172",{rich:.4}),n=Ue("#b8442f"),i=Ue("#5a2c30",{deep:.4}),r=[0,0,0,1],o=(a,s)=>{for(let l=0;l<3;l++)a[l]+=(r[l]-a[l])*s};return(a,s)=>{if(e(a,s),a.cap)return;const l=gt(a.turn*kt*7+a.id*9+2.5*gt(a.l*9))*je(.45,.78,a.run)+.7*gt(a.turn*kt*4+a.l*14)*je(.3,.05,a.run);t(-.3,r),o(s,$e(.45,-l,a.pm,12)*.6),t(.45,r),o(s,$e(.62,l,a.pm,12)*.5),n(.05+.15*a.ny,r);for(const u of[.34,.385])o(s,1-je(.011-a.pm,.011+a.pm,On(a.run-u)*a.p.L*a.k));const c=On(a.turn-.31)*a.p.A*a.k;i(.1,r),o(s,(1-je(.002,.002+a.pm,c))*.8),o(s,(1-je(.012,.012+a.pm,c))*(1-je(.1,.14+a.pm*30,On(ct(a.l*32)-.5)))*.8)}}function P_(e,{s:t=.9,open:n=!1,planks:i=4}={}){const{wood:r,light:o,iron:a}=zt,s=t/2,l=t/i,c=.045*Oc(t);if((d=>{for(const f of[0,1,2,3])e.put({turn:f*yn/2},()=>{for(let h=0;h<i;h++){const g=d+l*(h+.5),_=.012*(.5+e.r());e.board([-s+.02,g,s-c/2],[s-.02,g+(e.r()-.5)*.012,s-c/2+(e.r()-.5)*.012],l-_,c,e.r()<.3?o:r,{up:[0,0,1]})}f%2===0&&e.board([-s+.1,d+.1,s+.012],[s-.1,d+t-.1,s+.012],l*.55,c*.8,o,{up:[0,0,1]}),e.board([s-.03,d-.01,s-.03],[s-.03,d+t+.015,s-.03],.085,.085,o,{up:[0,0,1]});for(const h of[.13,t-.13])e.board([s-.2,d+h,s+.018],[s+.016,d+h,s+.018],.05,.012,a,{up:[0,0,1]}),e.board([s+.018,d+h,s+.016],[s+.018,d+h,s-.2],.05,.012,a,{up:[1,0,0]})})})(0),n)e.board([-s+.05,t*.5,0],[s-.05,t*.5,0],t-.1,c,r);else for(let d=0;d<i;d++)e.board([-s,t+.004,-s+l*(d+.5)],[s,t+.004+(e.r()-.5)*.01,-s+l*(d+.5)],l-.014,c,e.r()<.35?o:r,{up:[0,1,0]})}const pg=(()=>{const e=jr("#b06a3c",{grain:60}),t=Ue("#3f1f2c",{deep:.4}),n=[0,0,0,1];return(i,r)=>{const o=i.cap;o&&(i.cap=0,i.a=i.ca+1,i.l=i.cl+1,i.edge=1,i.id+=.31*Ar(i.ca*9)),e(i,r),i.cap=o;const a=i.cap?0:14,s=i.cap?ct(i.ca*9):ct(i.turn*a),l=(i.cap?1/9:i.p.A*i.k/a)*Ra(s,1-s),c=Ar(i.cap?i.ca*9:i.turn*a)*.618;for(let d=0;d<3;d++)r[d]*=.9+.2*ct(c);t(.1,n);const u=1-je(.003-i.pm,.003+i.pm,l);for(let d=0;d<3;d++)r[d]+=(n[d]-r[d])*u*.85}})();function U_(e,{h:t=1,r:n=.42}={}){const i=o=>n*(.84+.16*gt(yn*Ra(1,Nc(0,o)))),r=[0,.03,.25,.5,.75,.97,1].map(o=>[i(o),o*t]);e.lathe([[i(0)*.9,.045*t],[i(0)*.93,0],...r,[i(1)*.92,t],[i(1)*.9,t*.955]],pg,{segs:16});for(const o of[.13,.3,.7,.87])e.lathe([[i(o-.03)+.002,(o-.034)*t],[i(o-.03)+.014,(o-.03)*t],[i(o+.03)+.014,(o+.03)*t],[i(o+.03)+.002,(o+.034)*t]],zt.iron,{segs:16,ends:[!1,!1]})}function D_(e,{h:t=.62,r:n=.24,tied:i=!0,lean:r=.05}={}){const o=e.r()*9,a=[[.55,0],[.93,.05],[1.06,.2],[1,.45],[.8,.68],[.42,.82],...i?[[.24,.87],[.36,.94],[.44,1.02]]:[[.62,.86],[.7,.92],[.6,.9],[.5,.8]]],s=e.lathe(a.map(([l,c])=>[l*n,c*t]),zt.sack,{segs:14,round:1,shape:(l,c)=>1+.07*gt(3*l+o+c*5)+(c>.72*t?.14*gt(7*l+o):.03*gt(7*l))});for(const l of s.rows)for(const c of l)c.x+=r*(c.y/t)**2;return i&&e.pole(ya([r*.75,.87*t,0],.27*n,8),.011,zt.rope,{segs:5,chamfer:!1}),[r,t]}const ya=(e,t,n=10,i=0,r=1)=>Array.from({length:n*r+1},(o,a)=>[e[0]+Xt(a/n*kt)*t,e[1]+i*Xt(a/n*kt)*t+.004*a*(r>1?1:0),e[2]+gt(a/n*kt)*t]),mg=(e="#dca452",{band:t="#b8442f",strands:n=22,posts:i=22}={})=>{const r=Ue(e,{rich:.4}),o=t&&Ue(t),a=Ue("#54262c",{deep:.45}),s=[0,0,0,1];return(l,c)=>{const u=gg(l.p.A*l.k*i),d=l.turn*u,f=l.cap?l.cl*60:l.l*n*1.9,h=Ar(d),g=Ar(f),_=(h+g)%2,m=ct(d),p=ct(f),E=.16*l.ny-.55*je(.2,.85,l.occ)+.12*(ct((g*7+h)*.618)-.5),M=_?gt(m*yn):1-.75*gt(m*yn);(t&&!l.cap&&l.run>.3&&l.run<.42?o:r)(E-.3+.5*M+.12*(.5-On(p-.55)),c),a(.1,s);const x=1-je(.05,.05+l.pm*n*3,Ra(p,1-p));for(let b=0;b<3;b++)c[b]+=(s[b]-c[b])*x*.8}},gg=e=>Nc(4,2*Math.round(e/2));function I_(e,{h:t=.34,foot:n=.2,mouth:i=.28,handle:r=!1,dye:o=mg()}={}){e.lathe([[n,0],[n*1.06,t*.06],[(n+i)/2+.02,t*.45],[i,t*.94],[i-.016,t*.94],[(n+i)/2+.02-.016,t*.45],[n*1.02-.016,t*.1],[n*.4,t*.09]],o,{segs:18,round:1}),e.pole(ya([0,t*.95,0],i-.016/2,16),.021,zt.rope,{segs:6,chamfer:!1,ends:[!1,!1]}),r&&e.pole(Array.from({length:11},(s,l)=>[Xt(l/10*yn)*(i-.016/2),t*.9+gt(l/10*yn)*i*1.05,0]),.018,zt.rope,{segs:6})}function N_(e,{h:t=.6,r:n=.22,hex:i="#c8623a",trim:r,bands:o,lid:a=!1}={}){const s=[[.42,0],[.5,.02],[.86,.2],[1,.42],[.92,.62],[.6,.8],[.46,.87],[.52,.95],[.6,1],[.5,1],[.4,.92],[.42,.84],[.5,.78]];e.lathe(s.map(([l,c])=>[l*n,c*t]),lg(i,{...r&&{trim:r},bands:o??[[.3,.33,"line"],[.34,.46,"teeth"],[.47,.5,"line"]]}),{segs:18,round:1}),a&&e.lathe([[.62*n,t],[.64*n,t+.02],[.3*n,t+.05],[.14*n,t+.06],[.17*n,t+.09],[.1*n,t+.11]],zt.light,{segs:12})}function O_(e,{L:t=1.05,r:n=.16,hex:i="#efe0bd",trim:r="#d2603a"}={}){const o=Ic(i,{trim:null,hem:0,foot:.05,seam:0}),a=Ue(r,{rich:.3}),s=Ue("#5a2c3a"),l=[0,0,0,1],c=(u,d)=>{if(o(u,d),u.cap){const f=ug(u.ca,u.cl)*42-Math.atan2(u.cl,u.ca)/kt;s(.1,l);const h=1-je(.08,.08+u.pm*42,On(ct(f)-.5)-.02);for(let g=0;g<3;g++)d[g]+=(l[g]-d[g])*h*.85}else if(On(u.run-.5)>.4){a(.05+.15*u.ny-.4*u.occ,l);for(let f=0;f<3;f++)d[f]=l[f]}};e.pole([[-t/2,n,0],[-t/6,n,0],[t/6,n,0],[t/2,n,0]],(u,d)=>n*(1+.035*gt(5*d+u*9))*(On(On(u-.5)-.26)<.05?.94:1),c,{segs:14});for(const u of[-.26,.26])e.pole(Array.from({length:11},(d,f)=>[u*t,n+Xt(f/10*kt)*(n+.004),gt(f/10*kt)*(n+.004)]),.017,zt.hide,{segs:5,chamfer:!1}),e.board([u*t-.025,n*1.75,n*.72],[u*t+.025,n*1.75,n*.72],.05,.014,zt.gold,{up:[0,.7,.7]})}function F_(e,t,{h:n=.3}={}){const i=n*.3;e.lathe([[i*1.25,0],[i*1.3,n*.03],[i*1.05,n*.09]],zt.iron,{segs:6}),e.lathe([[i*1.3,n*.72],[i*1.34,n*.75],[i*.55,n*.95],[i*.3,n]],zt.iron,{segs:6});for(let r=0;r<6;r++){const o=r/6*kt+yn/6;e.pole([[Xt(o)*i*1.08,n*.06,gt(o)*i*1.08],[Xt(o)*i*1.14,n*.75,gt(o)*i*1.14]],n*.026,zt.iron,{segs:4})}e.pole(Array.from({length:9},(r,o)=>[Xt(o/8*kt)*n*.13,n*1.12+gt(o/8*kt)*n*.13,0]),n*.022,zt.iron,{segs:4,chamfer:!1})}const B_=(e,t)=>{const n=Ue(e,{rich:.3}),i=Ue(t),r=[0,0,0,1];return(o,a)=>{n(.1,a),i(.3,r);const s=je(.9,.35,On(o.run-.45)*2);for(let l=0;l<3;l++)a[l]+=(r[l]-a[l])*s}};function H_(e,{r:t=.2,turns:n=3}={}){for(let i=0;i<n;i++)e.pole(ya([.01*gt(i*2),.024+.036*i,.012*Xt(i*3)],t*(1-.06*i),14),.021,zt.rope,{segs:6,chamfer:!1,ends:[!1,!1]})}function k_(e,{L:t=.9,n=11,r:i=.13}={}){for(let r=0;r<n;r++){const o=r*2.39996,a=i*Oc((r+.4)/n),s=(e.r()-.5)*.12*t;e.pole([[-t/2+s,i+Xt(o)*a,gt(o)*a],[0,i+Xt(o)*a*.86,gt(o)*a*.86+(e.r()-.5)*.02],[t/2+s,i+Xt(o+.2)*a,gt(o+.2)*a]],[.022+e.r()*.012,.014+e.r()*.008],r%3?zt.dark:zt.wood,{segs:6,wave:.12})}for(const r of[-.22,.24])e.pole(Array.from({length:9},(o,a)=>[r*t,i+Xt(a/8*kt)*i*1.02,gt(a/8*kt)*i*1.02]),.013,zt.rope,{segs:5,chamfer:!1})}function z_(e,{r:t=.6,spokes:n=10,w:i=.09,broken:r=[]}={}){const{wood:o,light:a,iron:s}=zt,l=(u,d,f=24)=>Array.from({length:f+1},(h,g)=>[Xt(g/f*kt)*u,gt(g/f*kt)*u,d]),c=6;for(let u=0;u<c;u++){if(r.includes(u))continue;const d=u/c*kt+.02,f=(u+1)/c*kt-.02,h=Array.from({length:6},(g,_)=>{const m=d+(f-d)*_/5;return[[-i/2,t*.84],[-i/2,t*.97],[i/2,t*.97],[i/2,t*.84]].map(([p,E])=>new ye(Xt(m)*E,gt(m)*E,p))});e.add(h,u%2?o:a,{corners:[0,1,2,3],seams:[[0,2],[1,2],[2,2],[3,2]]}),e.pole(l(t*.985,0,24).slice(u*4,u*4+5),(g,_)=>On(gt(_))>.7?.02:i*.56,s,{segs:8,chamfer:!1})}for(let u=0;u<n;u++){const d=(u+.5)/n*kt,f=r.includes(Ar((u+.5)/n*c))?.55:.88;e.pole([[Xt(d)*t*.12,gt(d)*t*.12,0],[Xt(d)*t*.5,gt(d)*t*.5,0],[Xt(d)*t*f,gt(d)*t*f,0]],h=>t*(.05-.016*gt(h*yn)),a,{segs:6})}e.put({tilt:yn/2},()=>e.lathe([[t*.1,-i*.95],[t*.13,-i*.9],[t*.18,-i*.4],[t*.18,i*.4],[t*.13,i*.9],[t*.08,i*.95]],o,{segs:12}));for(const u of[-.7,.7])e.put({tilt:yn/2,at:[0,0,0]},()=>e.lathe([[t*.15,u*i-.014],[t*.165,u*i-.012],[t*.165,u*i+.012],[t*.15,u*i+.014]],s,{segs:12,ends:[!1,!1]}))}const{min:_g,max:vg}=Math,Eg=(e,t=0,n=1)=>vg(t,_g(n,e)),{abs:Sg,min:Mg}=Math,zr=160;function Tg(e,{cool:t=18,rich:n=.3,deep:i=.72,glow:r=.7}={}){const[o,a,s]=yc(e),l=new Float32Array((2*zr+1)*3),c=(275-s+540)%360-180;for(let u=0;u<=2*zr;u++){const d=u/zr-1;l.set(d<0?io(o*(1+i*d),a*(1-n*d),s-Math.sign(c)*Mg(Sg(c),t)*d):io(o+(1-o)*r*d,a*(1-.4*d),s),3*u)}return(u,d)=>{const f=3*Math.round((Eg(u,-1,1)+1)*zr);return d[0]=l[f],d[1]=l[f+1],d[2]=l[f+2],d}}const{sin:Fn,cos:Ci,PI:Nn,abs:Ki,max:ao,min:po}=Math,Oi={horns:["swept","curled","twin","crown","single","antlers","none"],crest:["spikes","plates","sail","none"],cheeks:["frills","spikes","none"],tail:["blade","fan","club","spikes","none"],snout:["straight","broad","upturned","hooked"],wings:["scalloped","straight","ragged"]},oa=(e,t)=>[.02+.46*e,.02+.96*t],Jn=(e,t)=>[.52+.2*e,.02+.96*t],xg=(e,t)=>[.77+.2*e,.02+.96*t];function Vt(e,t,n,i,{sides:r=12,steps:o=16,flat:a=1,uv:s=oa,front:l,power:c=.8,shape:u}={}){const d=Hn(dn(t),o);e.tube(Bn(d,f=>{const h=n*ao(0,1-f)**c+.0012;return[h*a,h]},{sides:r,front:l,shape:u}),{uv:(f,h)=>s(f,h),hold:()=>i})}const bg={swept:{first:[[[[.1,.17,.2],[[.05,.12,-.12],[.075,.1,-.24],[.04,.015,-.27],[-.03,.03,-.25],[-.05,.1,-.17]],.066]],[[[.1,.13,.13],[[.05,.12,-.11],[.09,.12,-.21],[.06,.04,-.27],[-.01,0,-.26],[-.06,.07,-.18]],.07]]],later:[[[.165,.09,.08],[[.07,.04,-.11],[.08,.04,-.17],[.03,.04,-.17],[-.02,.06,-.11]],.046]]},twin:{first:[[[[.1,.16,.22],[[.1,.1,-.08],[.13,.12,-.1],[.05,.16,-.02],[-.04,.17,.08]],.064],[[.15,.08,.13],[[.08,.02,-.12],[.07,.01,-.16],[0,.05,-.16]],.042]],[[[.105,.13,.13],[[.1,.09,-.12],[.13,.1,-.15],[.05,.15,-.07],[-.05,.17,.06]],.072],[[.165,.075,.07],[[.09,.01,-.12],[.08,.01,-.16],[.01,.05,-.15]],.046]]],later:[]},crown:{first:[[[[.047,.172,.2],[[.018,.128,-.165],[.021,.102,-.198],[.009,.153,-.165]],.05],[[.112,.146,.2],[[.06,.09,-.165],[.07,.072,-.198],[.03,.108,-.165]],.046],[[.15,.086,.15],[[.102,.022,-.14],[.119,.018,-.168],[.051,.027,-.14]],.038],[[.163,0,.13],[[.102,-.038,-.1],[.119,-.03,-.12],[.051,-.045,-.1]],.03]],[[[.045,.145,.12],[[.02,.13,-.15],[.03,.11,-.22],[.01,.1,-.21]],.052],[[.115,.13,.12],[[.07,.09,-.15],[.09,.07,-.21],[.03,.08,-.2]],.048],[[.165,.075,.07],[[.1,.03,-.13],[.11,.02,-.18],[.04,.05,-.17]],.04],[[.185,0,.06],[[.09,-.03,-.09],[.1,-.04,-.13],[.04,0,-.13]],.032]]],later:[]},single:{later:[[[.12,.13,.1],[[.05,.08,-.13],[.06,.05,-.2],[.02,.03,-.19],[-.02,.05,-.12]],.046]]},curled:{later:[]},antlers:{later:[[[.16,.08,.08],[[.07,.03,-.12],[.06,.02,-.16],[.01,.04,-.13]],.038]]},none:{later:[[[.06,.15,.1],[[.015,.045,-.07],[.01,.03,-.09]],.042],[[.13,.13,.09],[[.04,.03,-.07],[.025,.02,-.08]],.04]]}},Ag=({horns:e},t)=>({swept:t,antlers:t,twin:1,crown:1})[e]??0,wg=({horns:e,cheeks:t},n)=>e==="curled"?(t==="frills"?.95:.52)*n.horns**.7*po(1,1.1/n.spikes**.75):1,Fc=e=>{const{size:t,at:n}=e.head;let i=14.3;if(e.adult)for(;i>12&&ut(be(e.line.at(i),n))<.55*t;)i-=.05;return ao(0,Rr(e).thick(i)[0]/t-se(.12,.142,e.adult))},Bc=(e,t=Ca(e))=>{const n=(i,r)=>It(i,r,e.adult);return[t.from(e.head.place(0,n(.17,.13),n(.33,.3)),[[0,.17,.09],[0,.22,.06],[0,.22,-.01],[0,.18,-.06]],t.g**n(1,.75)),.06*t.thick]},Hc=e=>{const t=(o,a)=>It(o,a,e.adult),n=e.k.spikes**.7,{size:i,place:r}=e.head;return[Ca(e).from(r(...kc(e)(t([.178,.17,.26],[.19,.13,.19]),.03*i)),t([[.045,.01,-.055],[.035,.012,-.07],[.012,.022,-.05]],[[.045,.012,-.06],[.035,.012,-.08],[.01,.022,-.06]]),n),t(.032,.03)*i*n**.5]},[G_,V_]=[Bc,Hc].map(e=>t=>{const[n,i]=e(t);return{path:Hn(dn(n),49),radius:r=>i*(1-r)**.8+.0012}}),kc=e=>{const{size:t,inverse:n}=e.head,i=n(...e.eye.at);return([r,o,a],s)=>{const l=(1.12*e.eye.radius+s)/t+.02,c=Math.hypot(r-i[0],o-i[1]);return[r,o,c<l?po(a,i[2]-Math.sqrt(l*l-c*c)):a]}};function Ca(e){const{size:t,front:n,up:i}=e.head,r=.86*e.k.horns;return{g:r,thick:t*r**.4,from(o,a,s){const l=[o];for(const[c,u,d]of a)l.push(j(l.at(-1),j(j([c,0,0],i,u),n,d),s*t));return l}}}function W_(e,t,n){const{horns:i,cheeks:r}=n,{adult:o}=t,{place:a,size:s}=t.head,{g:l,thick:c,from:u}=Ca(t),d=[["head",1]],[f,h]=e.mark,g=kc(t),_=(x,b)=>It(x,b,o),m=bg[i],p=x=>i==="crown"&&r!=="none"?x.slice(0,3):x;for(const[x,b,A]of m.first?p(_(...m.first)):[])Vt(e,u(a(...g(x,A*c)),b,l),A*c,d,{sides:14,steps:7*b.length});if(o)for(const[x,b,A]of m.later)Vt(e,u(a(...g(x,A*c)),b,.85*l*o),A*c*o,d,{sides:10,steps:5*b.length});if(i==="curled"){const x=1.5*Fc(t)+.01,b=Array.from({length:10},(A,R)=>{const v=R/9,T=-.35+v*_(5.3,5.9),w=se(_(.24,.22),_(.1,.075),v)*l**_(.8,.7);return a(_(.13,.14)+_(.17,.26)*G(v,0,1)+.05*Fn(v*Nn)+x*G(v,0,.3),_(.02,-.02)+w*Ci(T)+(R?0:-.04),_(.1,.02)-w*Fn(T))});Vt(e,b,_(.075,.08)*c,d,{sides:14,steps:40,power:.62})}else if(i==="antlers"){const x=dn(u(a(...g(_([.095,.17,.2],[.1,.13,.15]),.05*c)),_([[.09,.13,-.1],[.13,.15,-.13],[.08,.2,-.05],[-.01,.2,.05]],[[.1,.12,-.12],[.15,.12,-.17],[.1,.18,-.1],[-.02,.21,.03]]),l)),b=_(.05,.056)*c;Vt(e,[0,1,2,3,4].map(R=>x.at(R)),b,d,{steps:26,power:.6});const A=[[.75,.02,.09,.17,.8],[1.75,.07,.13,.13,.95],[2.7,.13,.12,-.03,.85]];o&&A.push([2.25,-.02,.17,-.09,.8*o],[3.2,.09,.14,.07,.6*o]);for(const[R,v,T,w,L]of A)Vt(e,u(x.at(R),[[v*.6*L,T*.35*L,w*.6*L],[v*.3*L,T*.8*L,w*.3*L]],l),b*.62,d,{sides:9,steps:9})}const E=t.k.spikes**.7,M={sides:8,steps:9,flat:.75};Vt(e,...Hc(t),d,M);const S=[[.15,-.21,.13,1],[.138,-.184,.22,.8],[.12,-.157,.3,.6]];if(o)for(const[x,b,A,R]of r==="spikes"||i==="curled"?S.slice(1):S)Vt(e,u(a(x,b,A,!0),[[.03*R,-.02*R,-.045*R],[.012*R,-.02*R,-.07*R]],E*o),.022*R**.6*s*E**.5*o,[["jaw",1]],M);if(e.mirror(f,h),i==="single")Vt(e,...Bc(t),d,{sides:14,steps:28});else if(i!=="none"&&(Vt(e,u(a(0,_(.055,.056),_(.83,.8)),_([[0,.055,-.01],[0,.06,-.045]],[[0,.042,-.018],[0,.044,-.05]]),E),.03*s*E**.5,d,{sides:8,steps:8,flat:.62}),o))for(const[x,b,A]of[[.69,.078,.6]])Vt(e,u(a(0,b,x),[[0,.05*A,-.012],[0,.055*A,-.04*A]],E),.028*A**.5*s*E**.5*o,d,{sides:8,steps:8,flat:.62})}function X_(e,t,n,i){const{place:r,size:o}=n.head,a=i.cheeks,s=Ag(i,n.adult),l=n.k.spikes**.75*wg(i,n.k),c=[["head",.75],["jaw",.25]];if(a==="spikes"){const[u,d]=e.mark;It([[.19,.03,.13,.13,.03,-.17,.034],[.19,-.07,.13,.12,-.05,-.16,.031],[.165,-.145,.12,.085,-.095,-.135,.027]],[[.19,.015,.13,.13,-.015,-.17,.032],[.19,-.075,.13,.12,-.065,-.16,.031],[.165,-.145,.12,.085,-.095,-.135,.027]],s).forEach(([f,h,g,_,m,p,E],M)=>{const S=r(f*.92,h,g),x=b=>be(r(f*.92+_*b,h+m*b,g+p*b),S);Vt(e,[S,j(S,x(.5),l),j(j(S,x(1),l),n.head.up,.02*o)],E*o*l**.5,M===2?[["jaw",1]]:c,{sides:8,steps:9,flat:.8})}),e.mirror(u,d)}else if(a==="frills"){const[u,d]=e.mark,[f,h]=t.mark,g=[.19,-.03,.12],_=1.4*Fc(n),m=[["head",.88],["jaw",.12]],p=It([[.15,.17,-.2],[.2,.05,-.29],[.17,-.09,-.24],[.1,-.17,-.12]],[[.12,.14,-.28],[.16,.045,-.37],[.14,-.06,-.29],[.09,-.15,-.15]],n.adult),E=It([[.17,.01,-.2],[.2,-.05,-.26],[.16,-.13,-.21],[.09,-.18,-.11]],[[.15,0,-.27],[.17,-.055,-.34],[.14,-.12,-.26],[.08,-.17,-.13]],n.adult),M=It([[.12,.045,-.03],[.17,.055,-.05],[.16,.057,-.045],[.1,.06,-.03]],[[.12,.05,-.11],[.16,.015,-.14],[.15,-.025,-.12],[.1,-.06,-.07]],n.adult),S=(i.horns==="curled"?M:It(p,E,s)).map(([x,b,A],R)=>{const v=[g[0]*.95,g[1]+.045-.032*R,g[2]-.004*R];return dn([r(...v),r(v[0]+x*.55*l+.7*_,v[1]+b*.5*l,v[2]+A*.45*l),r(v[0]+x*.85*l+_,v[1]+b*l,v[2]+A*l)])});S.forEach((x,b)=>e.tube(Bn(Hn(x,9),A=>.017*o*(1-.8*A)*l**.4,{sides:6}),{uv:Jn,hold:()=>b===3?[["head",.6],["jaw",.4]]:m}));for(let x=0;x<3;x++){const b=Array.from({length:7},(A,R)=>{const v=R/6;return Array.from({length:8},(T,w)=>{const L=(w===7?1:w/7*.98)*(.97-.2*Fn(Nn*v))*2;return ft(S[x].at(L),S[x+1].at(L),v)})});t.sheet(b,{thick:.0025,uv:(A,R)=>[se(.012,.65,R),se(.25,.44,A)],hold:A=>x===2?[["head",se(.88,.6,A)],["jaw",se(.12,.4,A)]]:m,edge:["end"]})}e.mirror(u,d),t.mirror(f,h)}}function $_(e,t,n,i){if(i==="none")return;const r=Rr(n),{adult:o,line:a}=n,s=n.k.spikes,l=d=>(se(.045,.04,o)+.115*G(d,1,9.5)*G(d,16,11))*s;if(i==="sail"){const g=m=>{const p=se(1.3,15.7,m/64),{at:E,out:M,along:S}=r.skin(p,0,.012),x=.8+.2*Ki(Ci(m/64*Nn*11))**.6,b=n.gear?.clear(E)??1;return{s:p,at:E,out:M,along:S,h:1.45*l(p)*x*G(m,0,7)*G(64-m,-1,7)*G(b,0,1)+.012}},_=Array.from({length:65},(m,p)=>{const{at:E,out:M,along:S,h:x}=g(p);return[0,.3,.6,.96,1].map(b=>j(j(E,M,x*b),S,-.5*x*b))});t.sheet(_,{thick:.004,uv:(m,p,E)=>[se(.012,.65,p),se(.02,.21,Ki(E/64*11%1))],hold:(m,p,E)=>Ri(g(E).s),edge:["end"]});for(let m=0;m<=11;m++){const{s:p,at:E,out:M,along:S,h:x}=g(rt(Math.round(m/11*64),3,61));if(x<.03)continue;const b=j(j(E,M,x*1.14),S,-.6*x);e.tube(Bn([E,ft(E,b,.4),ft(E,b,.75),b],A=>.013*s**.4*(1-.8*A),{sides:6}),{uv:Jn,hold:()=>Ri(p)})}return}const c=i==="plates",u=c?[[0,0],[.42,-.2],[.78,-.56],[1,-1.02]]:[[0,0],[.45,-.18],[.8,-.5],[1,-.92]];for(let d=15.3;d>1;){const f=(c?1:1.2)*l(d),{at:h,out:g,along:_}=r.skin(d,0,.012+.08*f),m=(c?.5:.17)*f+.007,p=Ri(d),E=n.gear?.clear(h,m)??1,M=E&&Bn(Hn(dn(u.map(([x,b])=>j(j(h,g,x*f),_,b*f))),11),x=>{const b=m*(1-x)**(c?.78:.85);return[b*(c?.17:.6)+.0012,b+.001]},{sides:c?10:8,front:_,shape:c?(x,b)=>[x*(1-.75*Ki(b)),b]:null});E&&e.tube(M,{uv:Jn,hold:()=>p});const S=2*m*(c?.86:1.5)+.03;d-=S/(ut(be(a.at(d+.1),a.at(d-.1)))/.2)}}function Y_(e,t,n,i){if(i==="none")return;const r=n.k.spikes**.8,{line:o}=n,a=o.at(0),s=at(o.along(0),-1),l=Ln([0,1,0],s),c=[["tail8",1]],u=(d,f,h)=>j(j(j(a,s,d*r),[1,0,0],f*r),l,h*r);if(i==="blade"){const h=Hn(dn([[-.1,.02],[-.02,.032],[.05,.12],[.1,.152],[.17,.135],[.27,.085],[.38,.035],[.46,.003]].map(([g,_])=>[g,_,0])),19).map(([g,_],m)=>{const p=u(g,0,0),E=G(m,5,1);return Array.from({length:16},(M,S)=>{const x=S/16*2*Nn,b=A=>A*Ki(A)**se(1.5,0,E);return j(j(p,[1,0,0],b(Fn(x))*ao(.003,_)*r),l,b(Ci(x))*ao(.003,_*se(.6,.95,E))*r)})});e.tube(h,{uv:oa,hold:()=>c})}else if(i==="fan"){const d=[-1,-.5,0,.5,1].map(f=>dn([u(-.12,0,0),u(.12-.02*Ki(f),0,.12*f),u(.36-.1*Ki(f),0,.3*f)]));for(const f of d)e.tube(Bn(Hn(f,8),h=>.014*r**.5*(1-.8*h),{sides:6}),{uv:Jn,hold:()=>c});for(let f=0;f<4;f++){const h=Array.from({length:6},(g,_)=>Array.from({length:9},(m,p)=>{const E=_/5,M=(p===8?1:p/8*.98)*2*(.97-.14*Fn(Nn*E));return ft(d[f].at(M),d[f+1].at(M),E)}));t.sheet(h,{thick:.0025,uv:(g,_)=>[se(.012,.65,_),se(.48,.67,g)],hold:()=>c,edge:["end"]})}}else if(i==="club"){const d=Hn(dn([u(-.12,0,0),u(0,0,0),u(.12,0,0),u(.24,0,0)]),13);e.tube(Bn(d,f=>r*(.03+.078*Fn(Nn*rt(f*1.02-.02))**.8),{sides:12,front:l}),{uv:oa,hold:()=>c});for(let f=0;f<8;f++){const h=f/4*Nn+(f>3?Nn/4:0),g=j(at([1,0,0],Fn(h)),l,Ci(h)),_=j(u(f>3?.13:.04,0,0),g,.07*r);Vt(e,[_,j(j(_,g,.06*r),s,.014*r),j(j(_,g,.1*r),s,.05*r)],.03*r,c,{sides:7,steps:7,uv:Jn})}}else if(i==="spikes"){for(const[d,f]of[[.35,.3],[1.25,.24]])for(const h of[1,-1]){const g=o.at(d),_=We(j(j(at([h,0,0],.8),l,.5),s,.55));Vt(e,[g,j(g,_,.5*f*r),j(j(g,_,f*r),s,.1*f*r)],.03*r**.6,Ri(d),{sides:8,steps:9,uv:Jn})}Vt(e,[u(-.08,0,0),u(.08,0,.01),u(.22,0,.05)],.026*r**.6,c,{sides:8,steps:9,uv:Jn})}}function K_(e,t){const[n,i]=e.mark,r=t.foot;for(const l of t.toes){const c=l.name==="BackToe",u=(c?.1:.135)*r*t.k.spikes**.35,d=j([l.at[0],.03*r,l.at[2]],l.way,l.length-.035*r),f=[d,j(j(d,l.way,.5*u),[0,.016*r,0]),j([d[0],.004,d[2]],l.way,1.05*u+.02)];Vt(e,f,(c?.022:.028)*r,[["left"+l.name+"2",1]],{sides:8,steps:9,uv:Jn,flat:.8,power:.7})}const{heel:o,ball:a}=t.leg,s=We(be(o,j(a,[0,.1,0])));Vt(e,[j(o,s,-.05),j(j(o,s,.035),[0,.012,-.01]),j(j(o,s,.09),[0,.06,-.03])],.034*t.limb*t.k.spikes**.4,[["leftFoot",1]],{sides:7,steps:7,uv:Jn}),e.mirror(n,i)}function Z_(e,t,n){const{place:i,size:r,up:o,front:a}=n.head,{face:s}=n,l=se(It(1,1.15,n.adult),.55,n.child),[c,u]=e.mark,d=Ec(n.adult).slice(2),f=dn([...d.map(([M,...S],x)=>[S[5][0]-.01,S[5][1]+.005,M+(x?0:.03)]),[.012,It(-.092,-.106,n.adult),.982]]),h=dn([...d.map(([M,...S],x)=>[S[6][0]-(x?.013:.023),S[6][1]-.01,x?po(M,.94):M+.04]),[.01,It(-.1,-.113,n.adult),.955]]),g=(M,S,x,b,A,R)=>{const v=i(...M,A==="jaw"),T=We(j(at(o,b),a,R)),w=[j(v,T,-.012*r),j(v,T,.5*S*r),j(j(v,T,S*r),a,-.12*S*r)];Vt(e,w,x*r,[[A,1]],{sides:6,steps:5,uv:xg,power:.75})};for(let M=0;M<15;M++){const S=.35+M/14*7.5,[x,b,A]=f.at(S);[0,0,0,1,0,0,0,1,0,0,1,0,0,0,0][M]||g([x,b,A],se(.026,.034,M%3/2)*l,.0085,-1,"head",.05)}for(let M=0;M<13;M++){const[S,x,b]=h.at(.4+M/12*7.3);g([S,x,b],(M===10?.045:se(.024,.032,M%3/2))*l,M===10?.011:.008,1,"jaw",.05)}const _=s.fangs*se(It(1,1.12,n.adult),.6,n.child),m=_**.35;for(const[M,S,x]of[[5.8,.082,.0145],[3.95,.052,.0115],[2.3,.044,.0105]]){const[b,A,R]=f.at(M);g([b+.007,A+.007,R],S*_,x*m,-1,"head",.01)}e.mirror(c,u);const p=[[-.1,.24],[-.082,.36],[-.083,.52],[-.085,.68],[-.088,.84]].map(([M,S])=>i(0,M,S,!0)),E=Xi([[-1,"jaw",0],[.12,"tongue1",.12],[.45,"tongue2",.15],[.76,"tongue3",.12]]);t.tube(Bn(Hn(dn(p),13),M=>[r*.05*(1-M**3)**.6+.002,r*.013*(1-.5*M)+.001],{sides:10,front:o}),{uv:(M,S)=>[.02+.96*M,.02+.96*S],hold:E});for(const M of[e,t])Rg(M,n)}function Rg(e,t){const n=24*Nn/180;e.morph.aa??=new Map,e.hold.forEach((i,r)=>{const o=i.reduce((a,[s,l])=>a+(/^(jaw|tongue)/.test(s)?l:0),0);o&&e.morph.aa.set(r,at(be(xr(be(e.at[r],t.jaw),[1,0,0],n),be(e.at[r],t.jaw)),o))})}const aa=1.42;function j_(e,t){const{at:n,radius:i,gaze:r}=t.eye,[o,a]=e.mark,s=28,l=12,{ahead:c,above:u,calm:d,most:f}=Ma(t),h=Array.from({length:l+1},(m,p)=>Array.from({length:s+1},(E,M)=>{const S=M/s*2*Nn,x=p/l*po(aa,f(S)+.2),b=j(at(c,Ci(S)),u,Fn(S)),A=j(at(r,Ci(x)),b,Fn(x)),R=.49*(x/aa);return e.point(j(n,A,i*(1-.1*G(x-d(S),.03,.22))),A,[.5+R*Ci(S),.5-R*Fn(S)],[["leftEye",1]])})),g=Ct(c,u)[0]*r[0]>0;for(let m=0;m<l;m++)for(let p=0;p<s;p++){const[E,M,S,x]=[h[m][p],h[m+1][p],h[m+1][p+1],h[m][p+1]];g?e.index.push(E,M,S,E,S,x):e.index.push(E,S,M,E,x,S)}const _=e.at.length;e.mirror(o,a);for(const[m,p,E,M]of[["blinkLeft",o,_,r],["blinkRight",_,e.at.length,_n(r)]]){const S=e.morph[m]??=new Map;for(let x=p;x<E;x++)S.set(x,at(M,-.28*i))}}const{sin:Xn,PI:$n,min:Ho,max:Rl}=Math,zc={web1:[.006,.01,.655,.22],web2:[.006,.24,.655,.45],web3:[.006,.47,.655,.68],front:[.006,.7,.655,.8],bone:[.006,.82,.655,.99],arm:[.672,.01,.994,.99]},Gr=e=>{const[t,n,i,r]=zc[e];return(o,a)=>[se(t,i,o),se(n,r,a)]},yl=[0,.36,.7],yg={scalloped:{deep:1,tear:0},straight:{deep:.4,tear:0},ragged:{deep:1.05,tear:.17}};function q_(e,t,n,i){for(const r of n.wings)Cg(e,t,n,r,i)}function Cg(e,t,n,i,r="scalloped"){const{deep:o,tear:a}=yg[r],s=(N,H,U)=>H===0||H===U?0:a*[.25,1,.1,.7,0,.55][(H*7+N*5)%6]*(.6+.4*xt(H,N)),{k:l}=n,{ribs:c,wrist:u,elbow:d,shoulder:f,limb:h,span:g,thumb:_}=i,m=N=>"left"+i.name+N,[p,E]=e.mark,[M,S]=t.mark,x=N=>Xi([[-1,m("Hand"),0],...yl.map((H,U)=>[H,m(c[N].name+"ABC"[U]),U?.13:.03])]);c.forEach((N,H)=>{const U=[0,.004,.012,.026,.05,...Array.from({length:17},(le,V)=>(V+2)/18)].map(N.at),O=[.034,.026,.024,.023][H]*h,k=x(H),$=Gr("bone");e.tube(Bn(U,le=>{const V=yl.reduce((B,z)=>Rl(B,1-Math.abs(le-z)/.06),0);return O*(se(1,.3,le**.8)+.2*G(V,0,1)+.35*G(le,.12,0))*Math.sqrt(1-(1-Ho(1,le/.022+.02))**2)},{sides:9}),{uv:(le,V)=>$(V,(H+.06+.88*le)/4),hold:le=>k(le)});const Q=N.at(1),ne=We(be(Q,N.at(.9))),ue=[.15,.11,.09,.08][H]*h**.5,me=Hn(dn([j(Q,ne,-.02),j(Q,ne,.45*ue),j(j(Q,ne,ue),N.ahead,H?-.1*ue:-.35*ue)]),6);t.tube(Bn(me,le=>O*.5*(1-le)**.7+.001,{sides:6}),{uv:(le,V)=>[.52+.2*le,.02+.96*V],hold:()=>k(1)})});const A=(N=>[...Array.from({length:N},(H,U)=>(U/N)**.92*.985),1])(16);for(let N=0;N<3;N++){const[H,U]=[c[N],c[N+1]],[O,k]=[x(N),x(N+1)],$=Gr("web"+(N+1)),Q=[.2,.19,.18][N]*o,ne=me=>1-Q*(4*me*(1-me))**.75-s(N,Math.round(12*me),12),ue=Array.from({length:13},(me,le)=>{const V=le/12;return A.map(B=>{const z=.02+.975*B*ne(V),J=ft(H.at(z),U.at(z),V);return j(J,[0,1,0],.055*H.length*Xn($n*V)*Xn($n*Ho(1,B*.82)))})});e.sheet(ue,{uv:(me,le,V,B)=>$(A[B],me),hold:(me,le,V,B)=>{const z=.02+.975*A[B]*ne(me);return mr(O(z),k(z),me)},edge:["end"]})}const{skin:R}=Rr(n),v=[We(be(d,f)),We(be(u,d))].map(N=>We(Ct(N,[0,1,0]))),T=.028*h,w=Xi([[-1,i.bone,0],[.06,m("Shoulder"),.1],[.24,m("UpperArm"),.14],[1,m("LowerArm"),.2],[1.96,m("Hand"),.08]]),L=(N,H)=>{const U=i.name?g/l.wings:1,O=j(f,[-.05*l.bulk*U,-.015*U,(H>0?-.03:.05)*U]),k=N<1?ft(O,d,N):ft(d,u,N-1),$=ft(k,ft(O,u,N/2),.32*Xn($n*rt(N/2))**6);return j($,ft(v[0],v[1],G(N,.7,1.3)),H*T)};{const N=Gr("arm"),H=c[3],U=x(3),O=16,[[k,$],[Q,ne]]=i.flank,ue=ge=>se(k,Q,ge),me=ge=>R(ue(ge),se($,ne,ge),.02).at,le=ge=>L(2-2*ge,1),V=me(1),B=H.at(.995),[z,J,ce,ee]=[le(0),B,le(1),V],Re=ge=>{const oe=ft(B,V,ge);return j(j(oe,be(d,oe),.36*se(o,1,.5)*(4*ge*(1-ge))**.8+.7*s(3,Math.round(ge*O),O)),[0,1,0],-.05*Xn($n*ge))},Ie=Array.from({length:O+1},(ge,oe)=>{const Se=oe/O;return A.map(de=>{const De=j(j(ft(H.at(.995*de),me(de),Se),le(Se),1-de),Re(Se),de),qe=ft(ft(z,J,de),ft(ce,ee,de),Se);return j(be(De,qe),[0,1,0],.07*g*Xn($n*Se)*Xn($n*Ho(1,de*.85)))})}),F=ge=>ge.reduce((oe,Se,de)=>[...oe,de?oe[de-1]+ut(be(Se,ge[de-1])):0],[]),Be=A.map((ge,oe)=>F(Ie.map(Se=>Se[oe]))),Ce=Ie.map(F);e.sheet(Ie,{uv:(ge,oe,Se,de)=>N(A[de],ge),hold:(ge,oe,Se,de)=>{const[De,qe,ze]=[Se,O/2,O].map(Z=>Be[de][Z]),C=De<qe?De/qe:(ze-De)/(ze-qe),y=[[De<qe?U(.995*A[de]):Ri(ue(A[de])),Rl(0,1/(C+1e-4)-1)],[w(2-2*ge),ze/2*(1/(Ce[Se][de]+1e-4)-.4/Ce[Se].at(-1))],[[[m("Web"),1]],2.6]],X=new Map;for(const[Z,q]of y)for(const[D,ie]of Z)X.set(D,(X.get(D)??0)+ie*q);return[...X]},edge:["end"]})}{const N=Gr("front"),H=12,U=ne=>se(.36,1.94,ne),[O,k]=[L(U(0),-.4),L(U(1),-.4)],$=ne=>{const ue=ft(O,k,ne);return j(ue,be(d,ue),.42*Xn($n*ne)**.6)},Q=Array.from({length:H+1},(ne,ue)=>{const me=ue/H;return[0,.25,.5,.75,.96,1].map(le=>j(ft(L(U(me),-.4),$(me),le),[0,1,0],.03*Xn($n*le)*Xn($n*me)))});e.sheet(Q.toReversed(),{uv:(ne,ue)=>N(1-ne,ue),hold:(ne,ue)=>mr(w(U(1-ne)),mr([[m("UpperArm"),1]],[[m("LowerArm"),1]],G(1-ne,.1,.9)),ue*.7),edge:["end"]})}const I=(N,H,U,O,k,$)=>{const Q=Hn(dn([j(N,H,-.03),j(N,H,.5*O),j(j(N,H,O),U,.45*O)]),8);t.tube(Bn(Q,ne=>k*(1-ne)**.72+.001,{sides:8}),{uv:(ne,ue)=>[.52+.2*ne,.02+.96*ue],hold:()=>[[$,1]]})};I(j(u,_,.045*h),_,[0,-.4,.1],.21*l.spikes**.35*h,.029*h,m("Thumb")),I(j(ft(f,d,.86),[0,.03*h,0]),We([-.12,.86,-.5]),[0,-.1,-.5],.15*l.spikes**.7*h,.03*h,m("UpperArm")),e.mirror(p,E),t.mirror(M,S)}const{abs:bt,max:Tt,min:cn,floor:vn,sin:Cn,cos:so,PI:Ji,hypot:Zi,atan2:Lg,exp:Cl}=Math,mn=Object.fromEntries(no.map((e,t)=>[e,t])),qt=no.length,Pg=["saddle","stripes","spots","bands","plain"];function Ht(e,t){const n=Tg(e,t),i=new Uint8Array(768),r=[0,0,0];for(let o=0;o<256;o++){n(o/127.5-1,r);for(let a=0;a<3;a++)i[3*o+a]=rt(r[a],0,255)+.5}return i}const ci=e=>rt((e+1)*127.5,0,255),Gc=e=>{const t=gc(e),n=new Uint8Array(768);for(let i=0;i<256;i++)n.set(t(i/255),3*i);return n},Vc=()=>Gc([[0,"#4a2413"],[.3,"#9a5a1c"],[.5,"#dc9c30"],[.64,"#ffd76a"],[.72,"#fffbe2"],[.8,"#ffe184"],[1,"#fff5cc"]].map(([e,t])=>[e,...tr(t)]));function J_(e){const t=tr(e),n=r=>t.map((o,a)=>o*r*[1,.92,.95][a]),i=r=>t.map(o=>se(o,255,r));return Gc([[0,...n(.26)],[.3,...n(.6)],[.5,...t],[.64,...i(.38)],[.72,...i(.9)],[.8,...i(.5)],[1,...i(.75)]])}const tr=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Ug=e=>"#"+e.map(t=>Math.round(rt(t,0,255)).toString(16).padStart(2,"0")).join("");function Dg(e,t){const n=tr(e).map(f=>se(f,255,.35)),i=n[0]*.3+n[1]*.59+n[2]*.11,r=t*Ji/180,[o,a,s]=n.map(f=>f-i),[l,c]=[o-.5*(a+s)+28,.866*(a-s)+10],[u,d]=[l*so(r)-c*Cn(r),l*Cn(r)+c*so(r)];return Ug([i+2/3*u,i-u/3+d/1.732,i-u/3-d/1.732])}const Ll=1.55,Fi={row:0,column:0,edge:0,tip:0,across:0};function sa(e,t){let n=vn(t+Ll);for(;;n--){const i=(n-t)/Ll;let r=Math.round(e);r+n&1&&(r+=e>r?1:-1);const o=e-r,a=i<=0?1.01:1-i**1.75;if(bt(o)<=a||i<=0)return Fi.row=n,Fi.column=r,Fi.edge=i<=0?1:(a-bt(o))*se(1,.62,i),Fi.tip=Tt(0,i),Fi.across=o,Fi}}const Pl={saddle(e,t,n){const i=.17+.13*Cn(t*.42)+.06*Cn(t*.97+1.3)+.1*(n-.5);return G(e,i+.03,i-.03)},stripes(e,t,n){const i=t/7.2+.1*Cn(t*.31),r=vn(i),o=bt(i-r-.5)*2,a=.34+.16*xt(r,5);return Tt(G(e,.1,.05),o<.62*(1-e/a)+.12*(n-.5)?1:0)},spots(e,t,n,i){let r=G(e,.09,.04);const o=vn(i/4.6),a=vn(t/5.4);for(let s=-1;s<=1;s++)for(let l=-1;l<=1;l++){const c=xt(o+l,a+s);if(c<.22)continue;const u=Zi((o+l+.3+.4*xt(a+s,o+l))*4.6-i,((a+s+.3+.4*xt(o+l+9,a+s))*5.4-t)*.8);u<(1.1+1*c)*G(e,.62,.3)&&(r=Tt(r,u>.62*(1.1+c)||c<.5?1:.35))}return r},bands(e,t,n){const i=(t+1.2*n)/8.5;return i-vn(i)<.42-.2*e?1:G(e,.08,.04)},plain:(e,t,n)=>G(e+.06*(n-.5),.13,.07)},Ul=new Set(["pads","toes","palm"]);function Ig(e,t,n,i,r,o){const a=.03*Cn(n*.55)+.05*(o-.5);return e==="trunk"||e==="tail"?t<.2+a?1:0:e==="head"?t<.2+.5*a?1:0:e==="leg"?bt(i-5)<3.4+30*a&&r<.3?1:0:e==="arm"&&t<.46+a?1:0}const Ng=1.72,Og=.86;function*Q_(e,t,n,{pattern:i="saddle",head:r,old:o=!1}={}){const a=n*n,s=new Uint8Array(a),l=new Int8Array(a),c=new Uint8Array(a),u=new Uint8Array(a),d=new Uint8Array(a),f=new Uint8Array(a),h=new Uint8Array(a),g=new Uint8Array(a),{mesh:_,atlas:m,parts:p,owner:E,offset:M}=e,S=_.size,x=_.start.length-1,b=Pl[i]??Pl.saddle,A=new Float64Array(qt+5),R=Array.from({length:3},()=>new Float64Array(qt+5)),v=t==="head",T=(w,L)=>{const I=A[mn.under],N=A[mn.place],H=A[qt+3],U=A[qt+4],O=A[mn.open],k=A[mn.limb];let $=(o?.26:.1)*(.5-I),Q=0,ne=0,ue=0,me=o?Og:1,le=sa(H*me,U*me),V=0;o&&(V=Ig(L,I+(le.column/me-H)/16,le.row/me,le.column/me,k,xt(le.column+31,le.row+7))*O,V<.5&&(le=sa(H*(me=Ng),U*me)));const B=xt(le.column+31,le.row+7),z=le.column/me,J=le.row/me,ce=I+(z-H)/16;L==="trunk"||L==="tail"?Q=b(Tt(0,ce),J,B,z)*O:L==="leg"||L==="arm"?Q=Tt(i==="plain"?0:b(Tt(0,(I-.3)*1.25),J+3,B,z)*G(O,.5,1)*G(k,.9,.3),.85*G(k+.1*(B-.5),.55,.95)):Ul.has(L)&&(Q=.85);let ee=A[mn.relief]*se(.45,1,O);if(Ul.has(L)&&(ee*=.5),V<.5?ee*=se(o?.3:.55,1,G(Dt(H*.13+3,U*.11+8),.35,.65))*se(1,.72,G(I,.2,.55)):ee=Tt(ee,.85),L==="trunk"||L==="tail"||v&&L==="head"){const F=(v?2.6:2.3)*(o?.62:1),Be=(1-I)*16,Ce=(o?.012:.018)*Be*Be,ge=(U+Ce)/F,oe=vn(ge),Se=ge-oe,de=v?.71:.705+.022*so((Se-.5)*2*Ji)+.012*xt(oe,3);if(ne=v?G(I,de-.012,de+.012):G(I,de-.008,de+.008),ne>0&&(!v||N<1.035)){const De=G(Se,.1,.02)*se(1,.6,v?1:0);$=se($,.06+.14*G(Se,.95,.15)-.62*De+.16*G(Se,.1,.17)*G(Se,.32,.17)-(o?.22*G(I,.8,.7):0),ne),ee*=1-ne}$-=.2*G(bt(I-de),.035,0)*(1-ne)}else if(L==="leg"||L==="arm"){$+=.12*G(I,.5,.68)*(1-k);const F=L==="leg"&&o?G(bt(H-7.5),3.1,2.8)*G(k,.38,.44):0;if(F){const Be=U*.95+.05*(H-7.5)**2-vn(U*.95+.05*(H-7.5)**2);$=se($,$+.1+.2*G(Be,.9,.2)-.6*G(Be,.13,.03)-.4*G(bt(H-7.5),2.5,2.9),F),ee*=1-F}}if(ee>.02){const F=G(le.edge,.17,.03),Be=G(le.tip,.35,.8)*G(le.edge,.12,.34)*G(bt(le.across),.5,.1);let Ce=.12*(B-.5)+.2*(le.tip-.45)-.55*F+.34*Be;V>.5&&(Ce+=.24*G(le.across,.02,.1)*G(le.across,.34,.12)*le.tip-.2*G(le.across,0,-.05)*G(le.across,-.3,-.05)*G(le.edge,.05,.3)-.25*G(le.edge,.3,.05)),l[w]=127*rt(ee*Ce,-1,1)}let Ie=L==="trunk"||L==="tail"?Q*G(le.edge,.05,.3)*se(.45,1,B):0;if(h[w]=255*rt(1.25*(Dt(H*.1+5,U*.085)-.5)+.4*(B-.5)+.5),$+=.05*(Dt(A[qt]*9+40,A[qt+1]*9+A[qt+2]*9)-.5),$-=.75*A[mn.shade]*(A[mn.flesh]>.5?0:1),k>.5&&($-=.1*G(k,.5,1)),v&&L==="head"){const[F,Be,Ce]=r.inverse(A[qt],A[qt+1],A[qt+2]),ge=bt(F),oe=I+(le.column-H)/16+.05*(B-.5),Se=Tt(G(I,.27,.255)*G(Ce,.62,.5),G(oe,.215,.2))*G(Ce+.05*(B-.5),.9,.87),de=G(bt(Be-.09-(.34-Ce)*.22),.05*G(Ce,.02,.3)+.012,.004)*G(Ce,.36,.3)*G(ge,.12,.15),De=G(bt(Be-.052+(Ce-.5)*.1),.018*G(Ce,.8,.5)+.002,.001)*G(Ce,.45,.5)*G(Ce,.82,.76)*G(ge,.05,.08);Q=Tt(Se*(i==="plain"?.8:1),de,De),Ie=Tt(de,De);const qe=Zi((ge-.05)/.017,(Be-.052-(Ce-.9)*.3)/.012,(Ce-.905)/.026);ue=Tt(ue,G(qe,1.15,.85)),$+=.1*G(qe,1.9,1.25)*G(Be,.04,.06);const ze=G(bt(I-.7),.05,.012)*G(Ce,.25,.3);$-=.3*ze,ue=Tt(ue,G(A[mn.ink],.42,.6)),A[mn.relief]<.2&&Ce<.6&&(Q=Tt(Q,G(A[mn.ink],.06,.32)*.9),$-=.35*G(A[mn.ink],.02,.4))}if(L==="mouth"){const F=G(A[mn.flesh],.25,.6);s[w]=ci(.12-1.15*A[mn.shade]+.1*(Dt(H*3,U*3)-.5)),d[w]=F>.5?255:90,F<=.5&&(c[w]=180);return}s[w]=ci($),c[w]=255*rt(Q),u[w]=255*rt(ne),f[w]=255*rt(Ie*(1-ne)),d[w]=127*rt(ue)};for(let w=0;w<x;w++){w%256===255&&(yield);const L=p[E[w]];if((L==="head"||L==="mouth")!==v)continue;const I=_.start[w];if(!((_.data[_.index[I]*S]+_.data[_.index[I+2]*S])/2<-1e-5))for(const H of[[0,1,2],[0,2,3]]){const[U,O,k]=H.map((le,V)=>{const B=_.index[I+le]*S,z=m.index[I+le]*4,J=R[V];for(let ce=0;ce<qt;ce++)J[ce]=_.data[B+M.paint+ce];for(let ce=0;ce<3;ce++)J[qt+ce]=_.data[B+ce];return J[qt+3]=m.data[z+2],J[qt+4]=m.data[z+3],[m.data[z]*n,m.data[z+1]*n]}),$=(O[0]-U[0])*(k[1]-U[1])-(O[1]-U[1])*(k[0]-U[0]);if(bt($)<1e-9)continue;const Q=Tt(0,vn(cn(U[0],O[0],k[0])-.5)),ne=cn(n-1,Math.ceil(Tt(U[0],O[0],k[0]))),ue=Tt(0,vn(cn(U[1],O[1],k[1])-.5)),me=cn(n-1,Math.ceil(Tt(U[1],O[1],k[1])));for(let le=ue;le<=me;le++)for(let V=Q;V<=ne;V++){const B=V+.5,z=le+.5,J=((B-U[0])*(k[1]-U[1])-(z-U[1])*(k[0]-U[0]))/$,ce=((O[0]-U[0])*(z-U[1])-(O[1]-U[1])*(B-U[0]))/$,ee=1-J-ce;if(ee<-1e-6||J<-1e-6||ce<-1e-6)continue;const Re=le*n+V;if(!g[Re]){for(let Ie=0;Ie<qt+5;Ie++)A[Ie]=R[0][Ie]*ee+R[1][Ie]*J+R[2][Ie]*ce;T(Re,L),g[Re]=1}}}}return{size:n,light:s,fine:l,mark:c,pale:u,extra:d,glow:f,play:h,bleed:Fg(g,n,7)}}function Fg(e,t,n){const i=[];let r=[];for(let o=1;o<t-1;o++)for(let a=1;a<t-1;a++){const s=o*t+a;e[s]&&!(e[s-1]&&e[s+1]&&e[s-t]&&e[s+t])&&r.push(s)}for(let o=0;o<n;o++){const a=[];for(const s of r)for(const l of[-1,1,-t,t]){const c=s+l;if(c<0||c>=e.length||e[c])continue;const u=c%t;u===0||u===t-1||(e[c]=1,i.push(c,s),a.push(c))}r=a}return Int32Array.from(i)}function ev({size:e,light:t,fine:n,mark:i,pale:r,extra:o,glow:a,play:s,bleed:l},c,u=60,d="none"){const f=e*e,h=new Uint8ClampedArray(4*f),g=Ht(c.scales),_=Ht(c.markings),m=d==="gilded"?Vc():Ht(c.belly,{rich:.5}),p=d==="opal"?Array.from({length:24},(b,A)=>Ht(Dg(c.scales,(A/23-.5)*250))):null,E=d==="glow"?Ht(c.eyes,{glow:1}):null,M=Ht(c.mouth??"#c2485a",{cool:30,deep:.86}),S=_.subarray(66,69),x=u/100;for(let b=0,A=0;b<f;b++,A+=4){const R=3*Tt(0,cn(255,Math.round(t[b]+x*n[b])));if(o[b]>128)h[A]=M[R],h[A+1]=M[R+1],h[A+2]=M[R+2];else{const v=i[b]/255,T=r[b]/255,w=cn(1,o[b]/127),L=p?p[s[b]*24>>8]:g,I=E?a[b]/255:0;for(let N=0;N<3;N++){let H=L[R+N]+(_[R+N]-L[R+N])*v;H+=(m[R+N]-H)*T,I&&(H+=(E[600+N]-H)*.85*I),h[A+N]=H+(S[N]-H)*w}}h[A+3]=255}for(let b=0;b<l.length;b+=2){const[A,R]=[4*l[b],4*l[b+1]];h[A]=h[R],h[A+1]=h[R+1],h[A+2]=h[R+2]}return{width:e,height:e,data:h}}function tv({size:e,width:t=e,height:n=e,glow:i},r){const o=t/2,a=n/2,s=new Uint8ClampedArray(4*o*a),l=tr(r);for(let c=0,u=0;c<a;c++)for(let d=0;d<o;d++,u+=4){const f=2*(c*t+d),h=(i[f]+i[f+1]+i[f+t]+i[f+t+1])/1020;for(let g=0;g<3;g++)s[u+g]=.72*l[g]*h;s[u+3]=255}return{width:o,height:a,data:s}}function Bg(e,t){const n=[];for(let i=0;i<t;i++){const r=i%2?1:0,o=.04+.8*((i+.5*xt(i,e))/t),a=cn(1.05,o+.32+.3*xt(i,e+1)),s=r?.5+.12*(xt(i,e+2)-.2):.5-.12*(xt(i,e+2)-.2);n.push({from:r,start:o,end:a,stop:s,bow:.55+.25*xt(i,e+3)})}return n}function nv(e,t="saddle",n=!1){const i=e/2,r=new Uint8Array(e*i),o=new Uint8Array(e*i),a=new Uint8Array(e*i),s=new Uint8Array(e*i),l=(c,u,d,f,h,g=0)=>{const _=u*e+c;s[_]=255*rt(g),r[_]=ci(d),o[_]=255*h+.5,a[_]=f};return Object.entries(zc).forEach(([c,[u,d,f,h]],g)=>{const _=Tt(0,vn(u*e)-5),m=cn(e-1,Math.ceil(f*e)+5),p=Tt(0,vn(d*i)-5),E=cn(i-1,Math.ceil(h*i)+5),M=Bg(g*17+3,(c==="arm"?13:9)*(n?2:1)),S=(c==="arm"?.62:1)*(n?.72:1);for(let x=p;x<=E;x++)for(let b=_;b<=m;b++){const A=rt((x/i-d)/(h-d)),R=rt((b/e-u)/(f-u));if(c==="bone"){const N=A*4%1,H=R*26%1,U=bt(N-.5)*2;l(b,x,.05-.25*G(H,.12,.02)+.12*G(U,.5,.9)-.12*G(R,.5,1),1,.75);continue}const v=cn(A,1-A),T=c==="front"?cn(1,2*v):v;let w=.05+.2*G(R,.1,.85)-.34*Cl(-T/.055)-.12*Cl(-T/.2);if(w-=.2*G(R,.22,0),w+=.13*G(Dt(R*9+g*5,A*5),.45,.8)*G(v,.05,.25),w+=.05*(Dt(R*40,A*26+g)-.5),n){const N=Dt(A*34+g*9,R*2.2)-.5;w+=(N>0?.2:.3)*N*G(R,.95,.35)-.16*G(Dt(R*7+20,A*4+g*3),.55,.85)-.1*G(R,.55,.05)}let L=0,I=0;if(c!=="front"){for(const U of M){const O=(R-U.start)/(U.end-U.start);if(O<0||O>1)continue;const k=se(U.from,U.stop,O**U.bow)+.012*Cn(O*14+U.start*40),$=.0085*S*(1-.72*O),Q=bt(A-k)*se(1,.75,O),ne=G(Q,$*1.5,$*.4)*(1-.45*O);w-=.3*ne,I=Tt(I,ne,.35*G(Q,$*6,$)*(1-O)),w+=.08*G(Q,$*3.2,$*1.5)*G(Q,$*.9,$*1.5)}const N=n?.09+.1*bt(Cn(A*Ji*7))**1.5*(.5+Dt(A*9,g))+.05*Dt(A*31,g+4):.1+.07*bt(Cn(A*Ji*5))+.03*Dt(A*9,g),H=G(1-R,N,N-.03);t!=="plain"&&(L=H*.75),w-=.16*H,w+=.35*G(R,.985,.995)}else w-=.1*G(R,.8,1);l(b,x,w,0,L,I)}}),{width:e,height:i,light:r,mark:o,bone:a,glow:s}}function iv({width:e,height:t,light:n,mark:i,bone:r,glow:o},a,s="none"){const l=new Uint8ClampedArray(4*e*t),c=s==="glow"?tr(a.eyes):null,u=Ht(a.wings,{cool:26,rich:.1}),d=Ht(a.scales),f=Ht(a.markings);for(let h=0,g=0;h<n.length;h++,g+=4){const _=3*n[h],m=r[h]?d:u,p=i[h]/255,E=c?o[h]/255:0;for(let M=0;M<3;M++)l[g+M]=m[_+M]+(f[_+M]-m[_+M])*p,E&&(l[g+M]+=(cn(255,c[M]+40)-l[g+M])*.8*E);l[g+3]=255}return s==="starlit"&&Hg({width:e,height:t,data:l,light:n,bone:r},a.wings),{width:e,height:t,data:l}}function Hg({width:e,height:t,data:n,light:i,bone:r},o){const a=Ht("#2b2a6b",{cool:10}),s=tr(o),l=1024/e;for(let c=0,u=0;c<t;c++)for(let d=0;d<e;d++,u++){if(r[u])continue;const[f,h]=[d*l,c*l],g=G(.6*Dt(f/74,h/58)+.28*Dt(f/27+9,h/25)+.12*Dt(f/9,h/9),.42,.78),_=3*i[u];for(let m=0;m<3;m++)n[4*u+m]=a[_+m]*(1-.3*g)+s[m]*(.12+.75*g)*(.35+i[u]/255)}for(let c=0;c<900;c++){const u=xt(c,1)*e,d=xt(c,2)*t,f=(.7+2.4*xt(c,3)**5)/l,h=Math.ceil(4*f);for(let g=Tt(0,vn(d-h));g<cn(t,d+h);g++)for(let _=Tt(0,vn(u-h));_<cn(e,u+h);_++){const m=g*e+_;if(r[m])continue;const[p,E]=[bt(_-u)/f,bt(g-d)/f],M=Tt(G(Zi(p,E),1.1,.5),f*l>1.6?G(p*E*6+Tt(p,E)*.3,1.1,.1):0);for(let S=0;S<3;S++)n[4*m+S]+=([255,250,235][S]-n[4*m+S])*M}}}function rv(e,t,n="none",i=!1){const r=new Uint8ClampedArray(4*t*t),o=n==="gilded",a=o?Vc():Ht(e.horns,{cool:30,rich:.1,deep:.8}),s=Ht("#f4ecd8",{cool:40});for(let l=0,c=0;l<t;l++)for(let u=0;u<t;u++,c+=4){const d=(u+.5)/t,f=(l+.5)/t;let h,g=a;if(d<.5){const m=d/.5,p=f+.012*Cn(m*4*Ji),E=(i?26*p**.86+.5*Dt(p*30,m*3):p*17)%1;h=.12-.62*G(f,.45,1)-.3*G(f,.12,0)+.06*(Dt(m*30,f*5)-.5),i&&(h+=.34*(Dt(Math.abs(m-.5)*46,f*2.6+7)-.5)-.28*G(f,.3,.02)),h-=(.3*G(E,.2,.04)-.14*G(E,.2,.34)*G(E,.62,.34))*G(f,.88,.5)}else if(d<.75){const m=(d-.52)/.2;h=-.02-.72*G(f,.2,.95)+.3*G(bt((m+.12)%1-.5),.13,.03)*G(f,1,.3)-.25*G(f,.12,0)}else g=s,h=.1-.5*G(f,.32,.02)+.3*G(f,.4,.9);o&&g===a&&(h=rt(.55*h+.12+.42*so((d<.5?d/.5:(d-.52)/.2)*4*Ji+2*Cn(f*5)),-1,1));const _=3*(ci(h)|0);r[c]=g[_],r[c+1]=g[_+1],r[c+2]=g[_+2],r[c+3]=255}return{width:t,height:t,data:r}}function ov(e,t,{iris:n,slit:i,tall:r,white:o,light:a}){const s=new Uint8ClampedArray(4*t*t),l=Ht(e.eyes,{cool:34,rich:-.1,deep:.9,glow:.85}),c=parseInt(o.slice(1,3),16)<128,u=Ht(o,{cool:60,rich:-.6,deep:.8}),d=[0,0,0],f=(g,_,m,p)=>{d[0]+=(g-d[0])*p,d[1]+=(_-d[1])*p,d[2]+=(m-d[2])*p},h=aa/.49;for(let g=0,_=0;g<t;g++)for(let m=0;m<t;m++,_+=4){const p=((m+.5)/t-.5)*h,E=(.5-(g+.5)/t)*h,M=Zi(p,E),S=Lg(E,p),x=h/t*1.2;let b=3*(ci(.1-.75*G(E,.1,.62))|0);if(d[0]=u[b],d[1]=u[b+1],d[2]=u[b+2],c&&f(l[600],l[601],l[602],.55*G(M,n*1.7,n*.9)),M<n+x){const v=M/n,T=Dt(S*22+60,v*3)-.5;let w=se(.5,-.52,G(E/n,-.62,.72))+.26*T*G(v,.3,.6);w+=.3*G(bt(v-.56),.1,0)*G(E,.35,-.2),w-=(c?.2:.75)*G(v,.84,.97),c&&(w+=.35),b=3*(ci(w)|0),f(l[b],l[b+1],l[b+2],G(M,n+x,n-x));const L=rt(1-(E/r)**2),I=bt(p)-i*L**(i>.15?.55:.8);bt(E)<r+.05&&(b=3*(ci(.62)|0),f(l[b],l[b+1],l[b+2],.65*G(I,.075,.02)*G(E,.4,-.3)*L),f(20,8,22,G(I,x,-x)*(bt(E)<r?1:0)))}const A=Zi((p-.27)/(.15*a),(E-.25)/(.19*a)),R=Zi((p+.27)/(.075*a),(E+.3)/(.085*a));f(255,255,255,G(A,1.06,.94)),f(255,250,240,.85*G(R,1.1,.9)),s[_]=d[0],s[_+1]=d[1],s[_+2]=d[2],s[_+3]=255}return{width:t,height:t,data:s}}const{sin:Gt,cos:la,PI:Qt,max:Lt,min:Wc}=Math,_r=30,pt=(e,t=1,n=0)=>Gt(En*(e*t+n)),ko=(e,t)=>(e%t+t)%t,Jt=(e,t)=>G(e,t-.09,t)*(1-G(e,t+.05,t+.17)),Xc=[.12,.3,.34,.24],ni=({p:e,rear:t})=>t?{open:.95,raise:56,sweep:-4,cup:10,twist:-10,spread:6}:{open:.3,raise:24,sweep:6,drop:10,cup:30,twist:-50,spread:10},$c=({arm:{shoulder:e,high:t}})=>[e[0]+.4*e[1],t,e[2]+.15*e[1]],Yc=({child:e,k:t})=>-.2*t.legs*(1-e);function _i(e,{x:t=0,y:n=0,z:i=0,heels:r=[0,0],tilt:o=0,rise:a=0,...s}={}){e.shift=[t,n,i];const{p:l}=e,{ball:c}=l.leg;for(const[u,d,f]of[["left",1,r[0]],["right",-1,r[1]]])e.foot(u,[d*c[0],c[1]+a,c[2]+Yc(l)],{lift:f,tilt:o}),l.child||e.prop(u,$c(l),s)}function Kc(e,t){e.shift=[0,.75+t,.1]}function Zc(e,t){for(const n of["left","right"]){const i=n==="left"?1:-1;e.set(n+"UpperLeg",24+t(0)*.6,0,5*i),e.set(n+"LowerLeg",40+t(.06)),e.set(n+"Foot",-8+t(.1)),e.set(n+"Toes",42+t(.14)),e.curl(n,26)}}function Dl(e,t,n=1){const{heft:i,wings:r}=e.p,o=.56,a=t<o?la(Qt*t/o):-la(Qt*(t-o)/(1-o)),s=t>o?Gt(Qt*(t-o)/(1-o)):0,l=t<o?Gt(Qt*t/o):0,c=se(.1,.17,i);Kc(e,-c*pt(t,1,.2)),e.set("hips",14+4*pt(t,1,.02)),e.set("spine",3-2.4*pt(t,1,.08)),e.set("chest",4-4*pt(t,1,.12)),e.neck(31+6*pt(t,1,.26),0,0,{shape:Xc}),e.set("head",-42-4.5*pt(t,1,.3)),e.set("jaw",-1+2*l),e.tail(t,{nod:34,lift:-10,lag:.45}),e.wings({open:1-(r.length>1?.3:.46)*s**1.3,raise:8+44*n*a,sweep:-9*l+10*s,cup:-20*l+30*s,lag:-10*l+12*s,twist:12*l-16*s,spread:3*l}),Zc(e,u=>8*pt(t-u,1,.1)),e.blink=0}const Il=e=>/Leg|Foot|Toe/.test(e)?"legs":/Shoulder|UpperArm/.test(e)?"arms":/Arm|Hand|Finger|Thumb/.test(e)?"hands":/^(neck|head|jaw|tongue)/.test(e)?"neck":/^tail/.test(e)?"tail":"body",bi={Idle:{length:5,loop:!0,rear:{late:.04},pose(e,t){const n=e.p.face.pose,{legs:i}=e.p.k,r=t/5,o=(h=0)=>{const g=ko(2*r-h,1);return G(g,0,.4)*(1-G(g,.45,1))},a=(h=0)=>ot(ko(t-h,5),[[0,1],[1.7,1],[2.6,-1],[4.1,-1],[5,1]]),s=(h=0)=>ot(ko(t-h,5),[[0,-.25],[.55,-.3],[.95,1],[2.05,.9],[2.5,-.95],[4.1,-1],[4.6,-.2],[5,-.25]]),l=n.yawn?ot(t,[[2.6,0],[3.3,1],[3.75,1.05,"even"],[4.2,0]]):0,c=h=>13*n.look*s(h),u=ot(t,[[2.85,0],[3.1,-.35],[3.4,1,"brake"],[4.1,0]])*n.tail;e.set("hips",.5-1.1*o(.1),2*a()+(n.turn??0)*.2,2.1*a()),e.set("spine",-1.2*n.breath*o(),-1.2*a(.1)+.05*c(.2),-1.4*a(.1)),e.set("chest",.8-3*n.breath*o(),-.8*a(.16)+.12*c(.16),-.9*a(.16)),e.neck(3.4-3.4*o(.08)-9*l,.7*c(.08)+.6*(n.turn??0),-.6*a(.2),{own:1}),e.set("head",1+3*o(.14)+n.head-10*l,.55*c()+.2*(n.turn??0),2.6*n.look*s(.1)+n.tilt*s(.05)),e.set("jaw",-1.5+1.6*o(.2)+33*l),e.tail(r,{swing:46*n.tail,nod:8*n.tail,lift:4+n.lift,side:34*u,lag:.42});const d=ni(e);e.wings({...d,open:d.open+n.open,raise:d.raise+n.raise+3.4*n.breath*(o(.06)-.5),cup:d.cup+5*o(.2),spread:d.spread+3*o()}),_i(e,{x:.03*i*a(),y:-.022+.014*n.breath*o(.03)-.006*(1-a()**2),heels:[9*Lt(0,-a(.12)),9*Lt(0,a(.12))],shrug:1.6*n.breath*o(.04),fan:[29+.4*n.raise+2.4*n.breath*o(.1),48+.4*n.raise+3*n.breath*o(.14)],cup:8+4*o(.25)});const f=6.5*n.look*s(-.12)-3*n.look*s(.1);e.set("leftEye",0,f,0),e.set("rightEye",0,f,0),e.blink=Lt(Jt(t,.72),Jt(t,2.24),n.yawn?Wc(1,l):Jt(t,4.3),Jt(t,n.yawn?4.75:4.55));for(const[h,g]of[[1,-7],[2,5],[3,14]])e.set("tongue"+h,g*l)}},Walk:{length:1.3,loop:!0,rear:{late:.06},stride:e=>1.02*e.k.legs,events:e=>[["step",0,"leftToes"],["step",.5,"rightToes"],...e.child?[]:[["step",.15,"leftHand"],["step",.65,"rightHand"]]],pose(e,t){const n=t/1.3,{p:i}=e,{child:r,heft:o}=i,{ball:a}=i.leg,s=i.face.pose,l=i.k.legs,c=bi.Walk.stride(i),u=$c(i),d=1-r,f=.62,h=se(.03,.062,o),g=(v=0)=>-h*js(2*(n-v)),_=(v=0)=>-h*js(2*(n-.15-v)),m=(v=0)=>6.5*pt(n-v,1,-.25),p=(v=0)=>se(3,4.2,o)*pt(n-v,1,-.06),E=(v=0)=>5*pt(n-.15-v,1,-.25)*d,M=(v=0)=>se(2.6,4,o)*pt(n-.15-v,1,-.06)*d,S=Math.atan2(_()-g(),i.chest[2]-i.hips[2])*-180*d/Qt,x=-.034*la(En*n*2+.5)*r;e.shift=[.042*l*pt(n,1,-.06),(-.022+d*g())*l+(x-.012*r)*l,.012*pt(n,2,.1)],e.set("hips",1.5+.6*S+1.5*r*pt(n,2,.1),m(),p()),e.set("spine",.4*S,.5*(E()-m()),.5*(M()-p())),e.set("chest",.5+1.2*pt(n,2,-.1),.5*(E()-m())-3*r*m(.05)/6.5,.5*(M()-p()));const b=-_(.07)/h;e.neck(5+4.6*b*d+8*r*pt(n,2,.05),-.75*(E(.05)+.7*r*m(.05)),-.6*M(.05),{own:.7,long:1+.03*r*pt(n,2,.1)}),e.set("head",-6.5+.7*s.head-3.6*b*d-6*r*pt(n,2,.08),-.3*E(.08),-.4*M(.1)+2*r*pt(n)),e.set("jaw",-1+1.2*b*o),e.tail(n+.06,{swing:62*se(1,s.tail,.6),nod:4,lift:8+s.lift-.75*S,lag:.4});const A=ni(e);e.wings({...A,raise:A.raise+(e.rear?5:17)+se(3,7,r)*pt(n,2,.05),cup:A.cup+5*pt(n,2,-.15)});const R=v=>{if(v<f){const w=v/f,L=G(w,.72,1);return{z:se(.5,-.5,w)*c*f,lift:se(-10,26,G(w,.1,1)),tilt:26*L,curl:-17*L,high:0,air:0,load:Gt(Qt*w)}}const T=(v-f)/(1-f);return{z:se(-.5,.5,G(T,0,1))*c*f,lift:se(26,-10,G(T,.25,1))+se(34,14,r)*Gt(Qt*T)**1.3,tilt:se(26,0,G(T,0,.75))-9*Pt(T,.84,.16),curl:se(-17,0,G(T,0,.5))+22*Gt(Qt*T)**1.2,high:Gt(Qt*T**se(.9,1.3,o)),air:Gt(Qt*T),load:0}};["left","right"].forEach((v,T)=>{const w=T?-1:1,L=R((n+T*.5)%1),I=R((n+T*.5+.85)%1);e.foot(v,[w*se(a[0],.2,.25),a[1]+.13*l*L.high+e.hang(L.tilt,L.curl),a[2]+Yc(i)+L.z+.03*l*r],L),e.curl(v,L.curl),r||e.prop(v,[u[0],u[1]+.21*l*I.high,u[2]+I.z],{shrug:7*I.air+se(3,7,o)*I.load,fan:[29+5*I.air,47+3*I.air],cup:8+5*I.air})})}},Fly:{length:1.2,loop:!0,airborne:!0,rear:{late:.03,raise:[24,.76],limp:.3},events:()=>[["beat",.2]],pose:(e,t)=>Dl(e,t/1.2)},TakeOff:{length:2.4,loop:!1,link:!0,rear:{late:.015},events:()=>[["lift",1],["beat",1.42]],pose(e,t){const{p:n}=e,{child:i}=n,r=n.k.legs,o=n.face.pose,a=1.2,s=ni(e),l=(m=0)=>ot(t-m,[[0,0],[.46,1],[.64,1.07,"even"],[.88,0,"fall"]]),c=(m=0)=>ot(t-m,[[.6,0],[.9,1,"fall"],[1.25,.85],[2,0]]),u=1-rt(Lt(l(),c()));e.set("hips",5*l()-24*c()),e.set("spine",4*l(.03)-8*c(.03)),e.set("chest",7*l(.05)-9*c(.05)),e.neck(2+22*c(.04),0,0,{own:u,bend:[-17,-9,4,8].map(m=>m*l(.07)),long:1-.03*l(.05)+.06*c(.04)}),e.set("head",1+o.head*u+9*l(.12)-16*ot(t,[[.3,0],[.6,1]])-6*c(.04)),e.set("jaw",-1.5+13*c()*(1-G(t,1.1,1.4))),e.tail(t/2.4,{lift:14*l()-26*c(.12),swing:10*Gt(Qt*t/2.4),nod:8,lag:.4}),e.wings({...s,raise:s.raise-(e.rear?-4:14)*l(),open:s.open}),_i(e,{y:ot(t,[[0,-.022],[.46,-.17*r],[.64,-.18*r,"even"],[.88,.2*r,"fall"],[1.18,.2*r+.44,"brake"]]),z:-.1*l()+.18*c(),heels:[0,0].map(()=>7*l()+34*c()),fan:[29+5*l(),48+4*l()],shrug:6*l(),cup:8+10*l()});const d=new br(n),f={arms:[.66,1.4],hands:[.66,1.4],legs:[.92,1.5],body:[1,1.6],neck:[1.05,1.7],tail:[1.1,1.9]};d.rear=e.rear&&bi.Fly.rear;const h=.2,g=t-a,_=g>h?g:Lt(0,g+h)**2/(4*h);Dl(d,_/1.2,se(1.12,1,G(t,1.6,2.3))),e.blend(d,m=>G(t,...f[Il(m)])),e.shift=e.shift.map((m,p)=>se(m,d.shift[p],G(t,.95,a))),e.blink=Lt(.9*Pt(t,.4,.2),.35*c()*(1-G(t,1.1,1.4))),e.mood={angry:.7*G(t,.2,.6)*(1-G(t,1.4,2.1))*(1-.5*i)}}},Glide:{length:4,loop:!0,airborne:!0,rear:{late:.05,raise:[20,1]},pose(e,t){const n=t/4,i=(a=0)=>10*pt(n+a);Kc(e,.06*pt(n,2,.25)),e.set("hips",13+1.5*pt(n,2),0,.6*i()),e.set("spine",2,.2*i(.04),.2*i(.02)),e.set("chest",3-pt(n,2,.1),.25*i(.06),.2*i(.03)),e.neck(30+2.5*pt(n,2,.2),.7*i(.1),-.4*i(.05),{shape:Xc}),e.set("head",-39,.6*i(.13),-.5*i(.06)),e.set("jaw",-1),e.tail(n,{swing:30,nod:8,lift:-6,side:-1.4*i(-.03),lag:.3});const r=2.2*pt(n,9)+1.4*pt(n,13,.3),o=a=>({open:1,raise:13+3*pt(n,2,.1)+a*.45*i(.03),cup:-15+r,sweep:-2-a*.3*i(.05),lag:-4,twist:2});e.wings(o(-1),o(1)),Zc(e,a=>2.5*pt(n-a,2)),e.blink=Jt(t,1.7)}},Land:{length:2.6,loop:!1,link:!0,rear:{late:.02},events:e=>[["beat",.52],["touch",.86],["impact",.86,"leftToes",.5],["impact",.86,"rightToes",.5],...e.child?[]:[["impact",1.44,"chest",.45]]],pose(e,t){const{p:n}=e,{child:i,heft:r}=n,o=n.k.legs,a=n.face.pose,s=ni(e),l=(m=0)=>ot(t-m,[[0,0],[.44,1],[.86,1.05,"even"],[1.02,.95],[1.44,0,"fall"]]),c=ot(t,[[0,0],[.5,-1.02],[.88,1],[1.12,.3]]),u=(m=0)=>ot(t-m,[[.84,0],[1.06,1,"brake"],[1.4,.3]])*se(.6,1,r),d=(m=0)=>ot(t-m,[[1.42,0],[1.58,1,"brake"],[1.76,.86],[2.5,0]])*se(.4,1,r)*(1-i),f=G(t,1.4,2.3);e.set("hips",-27*l()+6*u()+4*d()),e.set("spine",-7*l(.03)+3*u(.03)+2*d(.03)),e.set("chest",-7*l(.05)+5*u(.05)+7*d(.05)),e.neck(2+38*l(.03),0,0,{shape:[.4,.3,.18,.12],own:f,bend:[3,5,5,4].map(m=>m*(u(.08)+d(.1))),long:1-.03*u(.08)}),e.set("head",1+a.head*f+2*l(.05)+7*u(.12)+6*d(.14)),e.set("jaw",-1.5+9*ot(t,[[.4,0],[.8,1],[1.2,0]])+5*d(.02)),e.tail(t/2.6,{lift:-4+22*l(.1)-14*u(.05)-12*d(),swing:12*Gt(Qt*t/2.6),nod:8,lag:.4});const h=ot(t,[[.9,1],[1.44,0,"ease"]]);e.wings({open:se(s.open,1,e.rear?1:h),raise:se(s.raise,e.rear?60:26,h)-(e.rear?6:24)*c*h,sweep:se(s.sweep,-9-(e.rear?0:13)*c,h),drop:se(s.drop??0,0,h),cup:se(s.cup,e.rear?0:4-18*c,h),twist:se(s.twist,-24,h),spread:7}),_i(e,{y:ot(t,[[0,.81],[.44,.68],[.86,.01,"even"]])+(-.022-.14*u()-.09*d())*o*G(t,.6,.86),z:.1-.16*l()-.1*G(t,1,1.5)+.03*d(),heels:[0,0].map(()=>ot(t,[[.3,-14],[.84,-10],[1,9],[1.5,0]])),tilt:ot(t,[[.2,-34],[.74,-26],[.88,0]]),rise:ot(t,[[0,.62],[.44,.5],[.86,0,"even"]]),free:ot(t,[[.86,1],[1.44,0,"even"]]),fan:[29-9*d(.05),48-11*d(.08)],shrug:8*d(),cup:8+10*d(.06)});for(const m of["left","right"])e.curl(m,30*G(t,.1,.5)*(1-G(t,.74,.9)));const g=new br(n),_={arms:[0,.75],hands:[0,.75],legs:[.04,.5],body:[0,.7],neck:[0,.4],tail:[.05,.6]};g.rear=e.rear&&bi.Glide.rear,bi.Glide.pose(g,t),e.blend(g,m=>1-G(t,..._[Il(m)])),e.shift=e.shift.map((m,p)=>se(g.shift[p],m,G(t,0,.3))),e.blink=Lt(G(t,.8,.88)*(1-G(t,1,1.15)),Jt(t,1.56),Jt(t,2.2)),e.mood={}}},Roar:{length:4.4,loop:!1,rear:{late:.02},events:e=>[["roar",.95],...e.child?[]:[["impact",3.42,"chest",.6]]],pose(e,t){const{p:n}=e,{child:i,heft:r}=n,o=n.k.legs,a=n.face.pose,s=ni(e),l=(E=0)=>ot(t-E,[[0,0],[.5,1],[.62,1.04,"even"],[.95,0]]),c=(E=0)=>ot(t-E,[[.58,0],[1.12,1.07,"ease"],[1.4,1],[2.75,.97,"even"],[2.95,1],[3.42,0,"fall"]])*se(1,.42,i),u=ot(t,[[.85,0],[.92,-.05],[1.22,1.05,"brake"],[1.5,1],[2.5,.92],[2.85,0]]),d=G(t,1.1,1.3)*(1-G(t,2.4,2.8)),f=(E=0)=>ot(t-E,[[3.4,0],[3.56,1,"brake"],[3.75,.85],[4.35,0]])*se(.4,1,r)*(1-i),h=d*(.6*Gt(t*47)+.4*Gt(t*71+1)),g=d*ot(t,[[1.1,-1],[1.35,-1],[2.35,1]]),_=1-rt(Lt(l(),c()));e.set("hips",5*l()-22*c()+4*f()),e.set("spine",4*l(.03)-8*c(.04)+2*f(.03),2*g),e.set("chest",6*l(.05)-7*c(.07)+.6*h+6*f(.05),4*g);const m=c(.12);e.neck(34*m+.6*h+2,9*g+1.2*h,0,{shape:[.44,.3,.16,.1],own:_,bend:[-16*l(.08),-8*l(.08),4*l(.1),8*l(.1)].map((E,M)=>E+[3,5,4,3][M]*f(.1)),long:1+.04*u*d-.02*l()}),e.set("head",13*l(.12)-20*c(.18)-5*u+1.3*h+1+a.head*_+5*f(.14),5*g+1.6*h,2.2*h+3*g),e.set("jaw",-1.5+2.5*l()+41*u+1.8*h+6*f(.02)),e.set("tongue1",-9*u),e.set("tongue2",7*u+3*h),e.set("tongue3",17*u+6*h),e.tail(t/2,{lift:12*l()+24*c(.1)-16*f(),swing:24*Gt(Qt*t/4.4),nod:8*u,lag:.4});const p=c(.08);e.wings({open:se(s.open,.97,p),raise:se(s.raise-(e.rear?0:16*l()),e.rear?62:40,p)+.7*h,sweep:se(s.sweep,-8,p),drop:se(s.drop??0,0,p),cup:se(s.cup,12,p)+4*h,twist:se(s.twist,-20,p),spread:6+4*d}),_i(e,{y:-.02+(-.13*l()-.03*c()-.09*f())*o+.002*h,z:-.08*l()-.03*c()+.03*f(),heels:[0,0].map(()=>6*l()),free:ot(t,[[.6,0],[1.2,1,"even"],[2.85,1],[3.42,0,"even"]]),fan:[29+4*l()-10*f(.05),48+3*l()-12*f(.08)],shrug:8*f(),cup:8+10*f(.06)}),e.blink=Lt(.95*G(t,.22,.42)*(1-G(t,.6,.8)),.25*d,Jt(t,3.5),Jt(t,4)),e.mood={angry:G(t,.4,.85)*(1-G(t,3,3.6))}}},Bite:{length:2,loop:!1,rear:{late:.02},events:()=>[["bite",.64,"head"]],pose(e,t){const{p:n}=e,{child:i}=n,r=n.k.legs,o=n.face.pose,a=ni(e),s=(f=0)=>ot(t-f,[[0,0],[.4,1],[.5,1.07,"even"],[.61,0,"fall"]]),l=(f=0)=>ot(t-f,[[.47,0],[.62,1,"fall"],[.74,1.1,"brake"],[.92,.94],[1.2,.86],[1.8,0]]),c=(f=0)=>Gt(En*2.7*(t-.74-f))*G(t-f,.74,.84)*(1-G(t-f,1.12,1.42)),u=1-rt(Lt(s(),l()));e.set("hips",-4*s()+6*l(),3*s()+2.5*c(),0),e.set("spine",-4*s(.02)+3*l(.01),2*c(.02),1.5*c()),e.set("chest",-8*s(.03)+7*l(.02),4*c(.03),3*c(.02)),e.neck(2,13*c(.05),9*c(.05),{own:u,bend:[0,1,2,3].map(f=>[-26,-8,13,17][f]*s(.04)+[20,16,11,3][f]*l(.02+.01*f)),long:1-.04*s(.04)+.09*l(.03)}),e.set("head",1+o.head*u+14*s(.05)-73*l(.03),9*c(.08),15*c(.07)),e.set("jaw",-1.5+40*ot(t,[[0,0],[.35,.1],[.48,.22],[.58,1,"brake"],[.64,.02,"fall"],[.69,.07,"brake"],[.76,.02]])),e.tail(t/2,{lift:16*s()-10*l(.05),side:40*s(.05)-30*l(.1),swing:14*Gt(Qt*t/2),nod:6,lag:.4});const d=s(.05)*.4+l(.05);e.wings({...a,open:a.open+(e.rear?0:.3*d),raise:a.raise+(e.rear?6:26)*d,cup:a.cup-8*d}),_i(e,{y:(-.02-.07*s()-.05*l())*r,z:(-.13*s()+se(.12,.16,i)*l())*r,heels:[0,0].map(()=>-4*s()+12*l()),fan:[29+8*s(.06)-4*l(.06),48+6*s(.08)-2*l(.08)],shrug:5*s()-2*l(),cup:8+8*l(.06)}),e.blink=Lt(G(t,.56,.63)*(1-G(t,.8,.95)),Jt(t,1.6)),e.mood={angry:G(t,.05,.35)*(1-G(t,1.4,1.85))}}},Slam:{length:4.4,loop:!1,from:.5,rear:{late:.03},events:()=>[["impact",1.94,"chest",1]],pose(e,t){const{p:n}=e,{heft:i}=n,r=n.k.legs,o=n.face.pose,a=ni(e),s=(g=0)=>ot(t-g,[[0,0],[.55,1],[.7,1.05,"even"],[1.05,0]]),l=(g=0)=>ot(t-g,[[.64,0],[1.34,1],[1.62,1.06,"even"],[1.94,0,"fall"]]),c=(g=0)=>ot(t-g,[[1.92,0],[2.08,1,"brake"],[2.2,.9],[2.55,.94],[3.6,0]])*se(.75,1,i),u=ot(t,[[1.3,0],[1.6,.3],[1.94,.25],[2.14,1,"brake"],[2.65,.9],[3,0]]),d=Math.exp(-7*Lt(0,t-1.94))*(t>1.94)*Gt(t*80),f=1-rt(Lt(s(),l(),c()));e.set("hips",6*s()-32*l()+3*c()+.5*d,0,0),e.set("spine",4*s(.03)-9*l(.03)+4*c(.02)),e.set("chest",6*s(.05)-9*l(.05)+11*c(.03)+.8*d),e.neck(2,0,1.2*d,{own:f,bend:[0,1,2,3].map(g=>[-14,-8,6,10][g]*s(.06)+[8,14,14,10][g]*l(.08)+[12,9,5,2][g]*c(.06+.02*g)),long:1+.05*Pt(t,1.98,.12)-.04*c()}),e.set("head",1+o.head*f+12*s(.08)+20*l(.1)-24*c(.12)-4*u),e.set("jaw",-1.5+38*u+2*d);for(const[g,_]of[[1,-9],[2,7],[3,17]])e.set("tongue"+g,_*u);e.tail(t/3,{lift:14*s()-10*l(.1)+34*ot(t,[[1.7,0],[2,1,"brake"],[2.24,-.3,"fall"],[2.6,0]]),swing:16*Gt(Qt*t/4.4),nod:6,lag:.4});const h=l(.05);e.wings({open:se(a.open,.88,e.rear?h:ot(t,[[.95,0],[1.42,1],[1.7,1],[1.94,.55]])),raise:se(a.raise-(e.rear?0:12*s()),e.rear?64:58,e.rear?h:l(-.06)),sweep:se(a.sweep,-14,h),drop:se(a.drop??0,0,h),cup:se(a.cup,22,h)+(e.rear?14*c(.08):0),twist:se(a.twist,-14,h),spread:8}),_i(e,{y:(-.02-.15*s()+.03*l()-se(.1,.17,i)*c())*r+.004*d,z:-.08*s()+.02*l()+.05*c(),heels:[0,0].map(()=>8*s()+4*c()),free:ot(t,[[.64,0],[1.3,1,"even"],[1.94,0,"even"]]),fan:[29+4*s()-15*c(.04),48+3*s()-18*c(.07)],shrug:13*c(),cup:8+14*c(.05)}),e.blink=Lt(Jt(t,.3),G(t,1.88,1.96)*(1-G(t,2.1,2.25)),.2*u,Jt(t,3.3),Jt(t,3.9)),e.mood={angry:G(t,.1,.5)*(1-G(t,3.1,3.8))}}},Swipe:{length:2.8,loop:!1,rear:{late:.02},events:()=>[["swing",1,"tail"+en]],pose(e,t){const{p:n}=e,i=n.k.legs,r=n.face.pose,o=ni(e),a=(c=0)=>ot(t-c,[[0,0],[.52,1],[.66,1.08,"even"],[.88,0,"fall"]]),s=(c=0)=>ot(t-c,[[.62,0],[.92,1,"fall"],[1.12,1.12,"brake"],[1.5,.9],[2.45,0]]),l=1-rt(Lt(a(),s()));e.set("hips",2*a()-2*s(),13*a()-24*s(),-4*a()+5*s()),e.set("spine",0,-6*a(.03)+11*s(.02),2*a()-2*s()),e.set("chest",2*a(),-5*a(.05)+10*s(.04),2*a()-3*s()),e.neck(4+6*a()+5*s(),26*a(-.05)+42*s(-.02),3*a()+4*s(),{own:l}),e.set("head",-2+r.head*l-2*s(),16*a(-.1)+24*s(-.06),6*a()+5*s()),e.set("jaw",-1.5+16*ot(t,[[.55,0],[.9,1],[1.3,.8],[1.7,0]]));for(let c=0;c<en;c++){const u=.022*c,d=6.5*a(u)-11*s(u);e.set("tail"+(c+1),(c<3?1.6:-.6)*(a(u)+s(u))+.5,d)}e.wings({...o,open:o.open+(e.rear?0:.25*s(.05)),raise:o.raise+(e.rear?12:20)*(.4*a(.05)+s(.05))}),_i(e,{x:(.05*a()-.1*s())*i,y:(-.02-.09*a()-.06*s())*i,z:.03*s(),heels:[8*s(),8*a()],fan:[29+5*a(.05)+17*s(-.04),48+4*a(.08)+9*s()],shrug:4*a()}),e.blink=Lt(Jt(t,.42),Jt(t,1.9)),e.mood={angry:G(t,.05,.4)*(1-G(t,1.7,2.3))}}}},av=e=>Object.keys(bi).filter(t=>(bi[t].from??0)<=e.grown);function kg(e){const t=Lt(1,e.k.tail/1.4)**.5,n=(i,r)=>Array.from({length:i},(o,a)=>r+(a+1));return[{parent:"neck1",bones:[...n(yr,"neck").slice(1),"head"],pace:[4.6,3.4],damp:.55,most:12},{parent:"hips",bones:n(en,"tail"),pace:[2.6/t,1.25/t],damp:se(.45,.65,e.heft),most:24},...e.wings.flatMap(({name:i,ribs:r})=>["left","right"].flatMap(o=>r.map(a=>({parent:o+i+"Hand",bones:[..."ABC"].map(s=>o+i+a.name+s),pace:[4.4,3],damp:.42,most:12}))))]}function zg(e,t,n=bi[t]){const i=n.length*e.tempo,r=2*Lt(6,Math.round(i*_r/2)),o=[];for(let a=0;a<r+!n.loop;a++){const s=new br(e);n.pose(s,a/r*n.length),e.wings.length>1&&s.follow(n,a/r),o.push(s)}mm(o,kg(e),{step:n.length/r,loop:n.loop});for(const a of o)n.airborne||(a.drag(),a.skim()),a.webs(),e.gear?.settle(a,t);return n.loop&&o.push(o[0]),{clip:n,length:i,count:r,poses:o}}function sv(e,t,n){const{clip:i,length:r,count:o,poses:a}=zg(e,t,n),s=Float32Array.from(a,(_,m)=>m/o*r),l={},c={hips:new Float32Array(3*a.length)},u={},d={blinkLeft:new Float32Array(a.length),angry:new Float32Array(a.length)};a.forEach((_,m)=>{c.hips.set(_.shift,3*m);for(const[p,E]of Object.entries(_.stretch)){const{at:M,parent:S}=_.bind[p];(c[p]??=new Float32Array(3*a.length)).set(at(be(M,_.bind[S].at),E-1),3*m)}for(const p in _.slide)(c[p]??=new Float32Array(3*a.length)).set(_.slide[p],3*m);for(const p in _.grow)(u[p]??=new Float32Array(3*a.length)).set(_.grow[p],3*m);d.blinkLeft[m]=rt(_.blink),d.angry[m]=rt(_.mood?.angry??0);for(const p in _.turns)(l[p]??=Vg(a.length)).set(_.turns[p],4*m)}),d.blinkRight=d.blinkLeft;const f={loop:i.loop,bounds:Gg(e,a)};i.stride&&(f.metresPerSecond=+(i.stride(e)*e.scale/r).toFixed(3)),i.events&&(f.events=i.events(e).map(([_,m,p,E=.35])=>({event:_,time:+((i.loop?m*i.length:m)*e.tempo).toFixed(3),...p&&{bone:p},force:+(E*e.heft).toFixed(3)})));const{blinkLeft:h,blinkRight:g}=d;return{name:t,times:s,turns:l,shifts:c,grows:u,weights:{Head:d,Eyes:{blinkLeft:h,blinkRight:g}},extras:f}}function Gg(e,t){const n=[1/0,1/0,1/0],i=n.map(o=>-o),r=e.joints.filter(({name:o})=>!/^(root|Leash|Saddle|Stirrup)/.test(o));for(let o=0;o<t.length;o+=3)for(const{name:a,tip:s}of r)t[o].carry(a)(s).forEach((l,c)=>{n[c]=Wc(n[c],l),i[c]=Lt(i[c],l)});return[n,i].map(o=>o.map(a=>+(a*e.scale).toFixed(3)))}const Vg=e=>Float32Array.from({length:4*e},(t,n)=>n%4===3?1:0),{sin:tn,cos:oi,exp:lo,PI:Li,floor:qr,abs:jc,max:qc,min:mo}=Math,vr=.36,Nl=.134,Jc=.007,ca=9;function La(e){const t=Li*e,n=Nl*tn(t)*(1+.17*oi(t)),i=Nl*(oi(t)*(1+.17*oi(t))-.17*tn(t)**2),r=vr/2*tn(t),o=Math.hypot(i,r)||1;return e<=0?{r:0,y:0,out:[0,-1]}:e>=1?{r:0,y:vr,out:[0,1]}:{r:n,y:vr/2*(1-oi(t)),out:[r/o,-i/o]}}const Qc=(e,t,n)=>{const i=(e%1+1)%1*2*t,r=qr(i),o=a=>(a&1?1:-1)*(.55+.45*xt(a%(2*t),n));return se(o(r),o(r+1),i-r)},Vr=e=>.6+.045*Qc(e,ca,1),Ol=(e,t,n)=>.024*Qc(e,4,n)*G(t-e,0,.12),co=.03,e0=.92,t0=(e,t)=>[(e+co)/(1+2*co),e0*(1-t)];function Pa(e,t,n){const{r:i,y:r,out:o}=La(t),a=2*Li*e,s=[o[0]*tn(a),o[1],o[0]*oi(a)];return{at:j([i*tn(a),r,i*oi(a)],s,-n),n:s}}function Fl(e,t){const n=new Ea,i=[[t,1]],[r,o]=[0,Jc].map((c,u)=>e.map(d=>d.map(([f,h])=>{const{at:g,n:_}=Pa(f,h,c);return n.point(g,u?at(_,-1):_,u?[.3+.4*f,.965+.02*h]:t0(f,h),i)}))),a=e.length-1,s=e[0].length-1;for(let c=0;c<a;c++)for(let u=0;u<s;u++)for(const[d,f]of[[r,!1],[o,!0]]){const[h,g,_,m]=[d[c][u],d[c+1][u],d[c+1][u+1],d[c][u+1]];f?n.index.push(h,_,g,h,m,_):n.index.push(h,g,_,h,_,m)}return{s:n,rim:(c,u)=>{const d=c.map(([h,g])=>[n.at[r[h][g]],n.at[o[h][g]],n.uv[r[h][g]],n.normal[r[h][g]]]),f=d.map(([h,g,_,m],p)=>{const E=We(Ct(be(d[mo(d.length-1,p+1)][0],d[qc(0,p-1)][0]),be(g,h))),M=(b,A,R)=>n.point(b,R,A,i),S=at(E,u),x=j(ft(h,g,.16),S,.0014);return[M(h,_,m),M(x,_,m),M(x,[.8,.97],S),M(g,[.8,.97],S)]});for(let h=0;h+1<f.length;h++)for(const g of[0,2]){const[_,m,p,E]=[f[h][g],f[h][g+1],f[h+1][g+1],f[h+1][g]];u>0?n.index.push(_,E,p,_,p,m):n.index.push(_,p,E,_,m,p)}},I:a,J:s}}const An=e=>Array.from({length:e+1},(t,n)=>n/e);function Wg(){const e=new Ea,t=An(40).map(n=>An(56).map(i=>{const{at:r,n:o}=Pa(i,n,-.0022);return e.point(r,o,t0(i,n),[["whole",1]])}));for(let n=0;n+1<t.length;n++)for(let i=0;i+1<t[n].length;i++){const[r,o,a,s]=[t[n][i],t[n][i+1],t[n+1][i+1],t[n+1][i]];n&&e.index.push(r,o,a),n+2<t.length?e.index.push(r,a,s):e.index.push(r,o,s)}return e}function Xg(){const e=Fl(An(8*ca).map(r=>An(10).map(o=>[r,se(Vr(r),1,o)])),"cap");e.rim(An(e.I).map((r,o)=>[o,0]),-1);const t=(r,o,a)=>{const s=Fl(An(4*ca).map(l=>An(14).map(c=>{let u=se(r.at,o.at,l),d=0;for(let f=0;f<4;f++)d=Vr(u)*c,u=se(r.at+Ol(d,Vr(r.at),r.seed),o.at+Ol(d,Vr(o.at),o.seed),l);return[u,d]})),a);return s.rim(An(s.I).map((l,c)=>[c,s.J]),1),s.rim(An(s.J).map((l,c)=>[0,c]),1),s.rim(An(s.J).map((l,c)=>[s.I,c]),-1),s},n={at:0,seed:3},i={at:.5,seed:5};return[e,t(n,i,"leftShell"),t(i,{...n,at:1},"rightShell"),{s:Wg()}].map(({s:r})=>r)}const n0=[{name:"root",at:[0,0,0]},{name:"egg",parent:"root",at:[0,0,0]},{name:"cap",parent:"egg",at:[0,.72*vr,0]},{name:"leftShell",parent:"egg",at:[0,0,0]},{name:"rightShell",parent:"egg",at:[0,0,0]},{name:"whole",parent:"egg",at:[0,0,0]}].map(e=>({axes:[[1,0,0],[0,1,0],[0,0,1]],...e}));function $g(e,t,n){const i=e*Li/180;let r=1/0;for(const o of An(40)){const{r:a,y:s}=La(se(t,n,o));for(const l of[a,-a])l>0&&(r=mo(r,s*oi(i)-l*tn(i)))}return-r}const Yg=(e,t,n)=>{const i=e-t;return n*(i<0?-.24*G(i,-.17,0):tn(30*i)*lo(-5.5*i)-.24*lo(-30*i))},Bl=(e,t)=>{const[n,i]=[1,2].map(r=>t.reduce((o,a)=>o+Yg(e,a[0],a[r]),0));return vt(Yt(Ua,n),Yt(fa,i))},Jr=(e,t,n,i=.14)=>{const r=rt((e-t)/i);return 4*n*r*(1-r)},fa=[1,0,0],Ua=[0,0,1],i0=e=>({grow:[.01,.01,.01],shift:e}),Hl=Object.fromEntries(["cap","leftShell","rightShell"].map(e=>[e,i0([0,.05,0])])),lr=.3,Wr=.66,zo=512,r0={Rest:{length:5,loop:!0,pose:e=>({egg:{turn:Bl(e,[[.95,5,2],[1.5,-3,3],[3.45,-2,-5]])},...Hl})},Hatch:{length:3.4,loop:!1,pose(e){const t=e-Gl,n=G(e,1.56,1.8),i=(.004*G(e,lr,lr+.06)+.006*G(e,.86,.92))*(1-.9*n),r=t<0?1.5*G(e,1.5,Gl)*tn(70*e):0,o=zl(1,t);return{egg:{turn:vt(Bl(e,[[lr,7,-3],[.86,-8,6],[1.26,9,4],[1.42,-10,-3]].map(([a,...s])=>[a,...s.map(l=>l*(1-rt(t/.3)))])),Yt(Ua,r)),shift:[0,Jr(e,.86,.01)+Jr(e,1.26,.014)+Jr(e,1.42,.02),0]},...e<lr-1.5/_r?Hl:{cap:Zg(t,i,G(e,.84,.92)*(1-n)),leftShell:o,rightShell:zl(-1,t)},whole:e<lr?{}:i0(j($t(o.turn,Kg),o.shift))}}}},Kg=Pa(.25,.3,.7*Jc).at;function Zg(e,t,n){if(e<=0)return{turn:Yt(fa,-2.5*n),shift:[0,t,0]};const i=e-Wr,r=mo(1,e/Wr),o=i<0?zo*r:zo+17*tn(12*i)*lo(-4.5*i),a=i<0?e*(kl(zo)/Wr+4.9*Wr)-4.9*e*e:kl(o)+Jr(i,0,.045,.2);return{turn:Yt(fa,-o),shift:[.02*r,a,-.4*r-.03*G(i,0,.2)]}}function kl(e){const t=e*Li/180,n=.72*vr;let i=1/0;for(const r of An(40)){const{r:o,y:a}=La(se(.6,1,r));for(const s of[o,-o])i=mo(i,(a-n)*oi(t)+s*tn(t))}return-i-n}function zl(e,t){const n=rt((t-.05)/.5)**2.4,i=qc(0,t-.55),r=74*n-15*tn(10*i)*lo(-3.8*i);return{turn:Yt(Ua,-e*r),shift:n?[e*(.012+.05*n),$g(r,0,.6),0]:[0,0,0]}}const Gl=1.85;function jg(e){const{length:t,loop:n,pose:i}=r0[e],r=Math.round(t*_r),o=Float32Array.from({length:r+1},(c,u)=>u/_r),a={},s={},l={};for(const{name:c}of n0.slice(1))c!=="egg"&&(l[c]=new Float32Array(3*(r+1)).fill(1)),c!=="whole"&&(a[c]=Float32Array.from({length:4*(r+1)},(u,d)=>d%4===3?1:0)),s[c]=new Float32Array(3*(r+1));for(let c=0;c<=r;c++)for(const[u,{turn:d,shift:f,grow:h}]of Object.entries(i(n&&c===r?0:c/_r)))d&&a[u].set(d,4*c),f&&s[u].set(f,3*c),h&&l[u].set(h,3*c);return{name:e,times:o,turns:a,shifts:s,grows:l,extras:{loop:n}}}const qg={name:"Wyvern egg _KIN",map:"egg",line:.8};function lv(e,{images:t={},extras:n={}}={}){const i=new Tm(e.name+" (egg)",{scale:Hm(e,0).scale/.155,images:t,extras:n});i.skeleton(n0);const r=new Ea;for(const o of Xg()){const a=r.at.length;o.at.forEach((s,l)=>r.point(s,o.normal[l],o.uv[l],o.hold[l]));for(const s of o.index)r.index.push(a+s)}i.mesh("Egg",qg,r);for(const o of Object.keys(r0))i.clip(jg(o));return i}const Vl={saddle:(e,t)=>t>.6+.07*tn(6*Li*e)+.045*tn(10*Li*e+1),stripes:(e,t)=>jc((e*7+.09*tn(t*9))%1-.5)<.26*G(t,.06,.5),bands:(e,t)=>(t*4.6+.12*tn(4*Li*e)+.2)%1<.42,plain:(e,t)=>t>.86,spots(e,t,n,i){for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){const[a,s]=[((qr(n/4)+o)%7+7)%7,qr(i/4)+r],l=xt(a,s+40);if(l>.3&&Math.hypot((qr(n/4)+o+.2+.6*xt(s,a))*4-n,((s+.2+.6*xt(a+5,s))*4-i)*.9)<.8+1.4*l)return!0}return!1}};function cv({colors:e,parts:t,relief:n,rare:i},r){const o=new Uint8ClampedArray(4*r*r),a=28,s=24,l=Ht(e.scales),c=Ht(i==="glow"?e.eyes:e.markings),u=Ht(e.belly,{rich:.4}),d=Ht("#f6ecda",{cool:30}),f=Vl[t.pattern]??Vl.saddle,h=.35+n/110;for(let g=0,_=0;g<r;g++)for(let m=0;m<r;m++,_+=4){const p=(g+.5)/r,E=(m+.5)/r*(1+2*co)-co,M=1-p/e0;let S,x,b=0,A;if(M<0)S=x=d,A=.05+.1*(Dt(E*30,p*40)-.5);else{const v=sa(E*a,(1-M)*s),T=(v.column%a+a)%a,w=1-v.row/s,L=xt(T+3,v.row+11),I=G(v.edge,.2,.04),N=G(v.tip,.3,.75)*G(v.edge,.12,.36)*G(jc(v.across),.5,.1),H=f(T/a,w+.03*(L-.5),T,v.row);S=H?c:l,x=u,b=H?.12:G(w+.12*(L-.5),.5,.12)*.9,A=.16*(M-.45)+h*(.16*(L-.5)+.2*(v.tip-.45)-.55*I+.36*N),i==="glow"&&H&&(A+=.3)}const R=3*(ci(A)|0);for(let v=0;v<3;v++)o[_+v]=S[R+v]+(x[R+v]-S[R+v])*b;o[_+3]=255}return{width:r,height:r,data:o}}const Jg={horns:{label:"Horns",options:Oi.horns},crest:{label:"Back crest",options:Oi.crest},cheeks:{label:"Cheeks",options:Oi.cheeks},snout:{label:"Snout",options:Oi.snout},tail:{label:"Tail tip",options:Oi.tail},wings:{label:"Wing edge",options:Oi.wings},pattern:{label:"Pattern",options:Pg}},Qg={none:"None",glow:"Glowing marks",gilded:"Gilded",starlit:"Starlit wings",opal:"Opal scales"},Ai={version:1,kind:"wyvern",name:"Wyvern",character:"cute",size:0,rare:"none",legendary:!1,shape:Object.fromEntries(Om.map(e=>[e,0])),parts:{horns:"swept",crest:"spikes",cheeks:"frills",snout:"straight",tail:"blade",wings:"scalloped",pattern:"saddle"},relief:60,colors:{scales:"#2f8f95",markings:"#1c3f63",belly:"#f3e4c4",wings:"#d2603a",horns:"#ead9b4",eyes:"#ffb21f"}},ii=(e,{shape:t={},parts:n={},colors:i={},...r})=>({...Ai,...r,name:e,shape:{...Ai.shape,...t},parts:{...Ai.parts,...n},colors:{...Ai.colors,...i}}),fv={tide:ii("Tide",{parts:{snout:"upturned"}}),ember:ii("Ember",{character:"fierce",size:40,shape:{bulk:45,neck:-10,horns:25,spikes:40,head:10},parts:{horns:"twin",crest:"plates",cheeks:"spikes",snout:"broad",tail:"club",pattern:"stripes"},colors:{scales:"#b8322c",markings:"#3a1626",belly:"#f0c384",wings:"#f08a2c",horns:"#5a4448",eyes:"#ffe04a"}}),frost:ii("Frost",{character:"aloof",size:15,shape:{bulk:-40,neck:45,tail:35,wings:30,legs:20,horns:15,spikes:-15,snout:15},parts:{horns:"crown",crest:"sail",cheeks:"frills",tail:"fan",wings:"straight",pattern:"plain"},colors:{scales:"#dfe9f7",markings:"#6d93d6",belly:"#ffffff",wings:"#86b7f0",horns:"#b9d6ea",eyes:"#3fc9ff"}}),thorn:ii("Thorn",{character:"bored",size:85,shape:{bulk:60,neck:15,tail:20,legs:-25,spikes:45,wings:-20},parts:{horns:"curled",crest:"spikes",cheeks:"spikes",snout:"broad",tail:"spikes",pattern:"spots"},colors:{scales:"#6f9a3c",markings:"#2f4a24",belly:"#efe2a4",wings:"#a8552f",horns:"#d8c090",eyes:"#ff8a2c"}}),dusk:ii("Dusk",{character:"evil",size:-10,shape:{bulk:-25,wings:30,legs:15,horns:45,neck:35,tail:25,snout:20,spikes:25},parts:{horns:"swept",crest:"plates",cheeks:"frills",snout:"hooked",tail:"blade",wings:"ragged",pattern:"bands"},colors:{scales:"#3b3358",markings:"#17131f",belly:"#a893c9",wings:"#c33f7d",horns:"#f1dcc0",eyes:"#8dff6a"}}),volt:ii("Volt",{character:"intense",size:-65,rare:"glow",shape:{bulk:-45,wings:45,legs:30,tail:30,snout:-15,spikes:10},parts:{horns:"single",crest:"spikes",cheeks:"none",tail:"spikes",pattern:"stripes"},colors:{scales:"#26304f",markings:"#10142a",belly:"#c9d4ea",wings:"#3d5fc4",horns:"#e6ebf5",eyes:"#49f2ff"}})};ii("Solenn",{character:"intense",size:35,rare:"gilded",legendary:!0,relief:62,shape:{bulk:5,neck:25,tail:10,wings:20,legs:10,horns:25,spikes:15,snout:8},parts:{horns:"crown",crest:"sail",cheeks:"frills",snout:"hooked",tail:"fan"},colors:{scales:"#f3ead6",markings:"#d09a3e",belly:"#fffaf0",wings:"#efb14c",horns:"#e9c46a",eyes:"#ff8f2e"}}),ii("Nyxara",{character:"evil",size:60,rare:"starlit",legendary:!0,relief:58,shape:{bulk:15,neck:15,tail:20,wings:30,horns:35,spikes:35,snout:5},parts:{horns:"antlers",crest:"plates",cheeks:"spikes",tail:"blade",wings:"ragged",pattern:"bands"},colors:{scales:"#2b2c4d",markings:"#121327",belly:"#8d8cc4",wings:"#5146b8",horns:"#cfc8ee",eyes:"#c79bff"}});const Wl=e=>e&&typeof e=="object"&&!Array.isArray(e);function dv(e={}){if(!Wl(e))throw Error("A wyvern recipe is an object.");for(const r of Object.keys(e))if(!(r in Ai))throw Error("Unknown wyvern field: "+r);if((e.version??1)!==1)throw Error("This wyvern was made with a newer version.");const t=structuredClone(Ai);if(e.name!==void 0){if(typeof e.name!="string"||!e.name.trim()||e.name.length>60)throw Error("A name has 1 to 60 characters.");t.name=e.name.trim()}const n=(r,o,a)=>{if(typeof r!="number"||!(r>=o&&r<=100))throw Error(`${a} must be a number from ${o} to 100.`);return r},i=(r,o)=>{if(e[r]!==void 0){if(!Object.hasOwn(o,e[r]))throw Error(`Unknown ${r}: ${e[r]}`);t[r]=e[r]}};if(i("kind",{wyvern:1}),i("character",va),i("rare",Qg),e.legendary!==void 0){if(typeof e.legendary!="boolean")throw Error("legendary must be true or false.");t.legendary=e.legendary}e.relief!==void 0&&(t.relief=n(e.relief,0,"relief")),e.size!==void 0&&(t.size=n(e.size,-100,"size"));for(const[r,o]of[["shape",(a,s)=>n(a,-100,s)],["parts",(a,s)=>{if(!Jg[s].options.includes(a))throw Error(`Unknown ${s}: ${a}`);return a}],["colors",(a,s)=>{if(typeof a!="string"||!/^#[0-9a-f]{6}$/i.test(a))throw Error(`${s} must be a colour like #2f8f95.`);return a.toLowerCase()}]])if(e[r]!==void 0){if(!Wl(e[r]))throw Error(r+" must be an object.");for(const[a,s]of Object.entries(e[r])){if(!Object.hasOwn(Ai[r],a))throw Error(`Unknown ${r} entry: ${a}`);t[r][a]=o(s,a)}}return t}export{dg as $,P_ as A,U_ as B,No as C,D_ as D,O_ as E,v_ as F,H_ as G,F_ as H,B_ as I,N_ as J,Ic as K,jr as L,wl as M,b_ as N,E_ as O,Tn as P,w_ as Q,A_ as R,y_ as S,R_ as T,T_ as U,x_ as V,I_ as W,L_ as X,C_ as Y,Wn as Z,M_ as _,ot as a,ci as a$,tg as a0,k_ as a1,un as a2,cv as a3,z_ as a4,fv as a5,be as a6,br as a7,mm as a8,j as a9,Ln as aA,ea as aB,gc as aC,d_ as aD,u_ as aE,se as aF,Pt as aG,Kr as aH,Gi as aI,Js as aJ,Ma as aK,Qs as aL,_n as aM,xr as aN,mr as aO,Xi as aP,pm as aQ,n_ as aR,js as aS,Ac as aT,m_ as aU,N1 as aV,tv as aW,ov as aX,iv as aY,Ht as aZ,Dt as a_,$t as aa,ut as ab,We as ac,Sn as ad,vt as ae,wn as af,_a as ag,Yt as ah,Wi as ai,Pe as aj,r_ as ak,vm as al,s_ as am,t_ as an,o_ as ao,Tm as ap,Ea as aq,Ct as ar,at as as,ft as at,Hn as au,dn as av,Bn as aw,En as ax,G as ay,rt as az,Ue as b,xt as b0,zc as b1,G_ as b2,Rg as b3,V_ as b4,Rr as b5,no as b6,Uo as b7,fr as b8,gn as b9,Ec as ba,J_ as bb,qg as bc,rv as bd,va as be,Pm as bf,ev as bg,dv as bh,lv as bi,l_ as bj,Hm as bk,av as bl,sv as bm,nv as bn,Q_ as bo,p_ as bp,q_ as bq,W_ as br,X_ as bs,$_ as bt,Y_ as bu,K_ as bv,Z_ as bw,j_ as bx,y1 as by,g_ as bz,j1 as c,ml as d,f1 as e,kn as f,__ as g,ba as h,wa as i,i_ as j,c_ as k,yc as l,f_ as m,Aa as n,_e as o,J1 as p,a_ as q,_c as r,q1 as s,io as t,$e as u,ct as v,zt as w,ya as x,cg as y,S_ as z};

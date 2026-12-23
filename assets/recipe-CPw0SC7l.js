import{a$ as Vl,ae as Pn,e as Wl,b as nt,b0 as Ds,M as cn,V as ye,b1 as Fi,a_ as Xt,b2 as Zr,b3 as Na,aj as In,aV as Et,L as si,al as Wi,b4 as Qn,D as hn,X as en,g as Bi,av as Mr,b5 as Xl,b6 as Yl,J as Dt,ah as or,b7 as Kl,b8 as Cr,R as wn,b9 as hr,ba as ma,bb as Hi,am as ki,ak as ga,bc as $l,bd as Ze,aZ as ai,be as pr,bf as Zl,bg as jl,bh as Mi,bi as ql,bj as Jl,bk as Ql,bl as ec,bm as tc,bn as nc,bo as ic,bp as rc,bq as ac,br as oc,bs as sc,bt as lc,bu as cc,bv as fc,bw as uc,aG as dc,aH as hc,N as pc,aD as yr,j as Vn,aC as Zi,aE as mc,aF as Ui,bx as gc,by as _c,bz as vc,bA as Ec,bB as Is,bC as Sc,bD as Mc,bE as Tc,bF as xc,bG as Ac,bH as wc,bI as bc,S as Nn,B as _a,y as Pi,c as Ln,bJ as Ns,ao as $n,bK as xn,bL as mr,bM as Os,bN as Fs,bO as Bs,P as Hs,bP as Rc,bQ as Cc,bR as yc,bS as Lc,bT as ks,bU as Wn,bV as Uc,bW as Pc,bX as zs,bY as Gs,bZ as Dc,b_ as Vs,b$ as Ws,c0 as Lr,c1 as Ur,c2 as Pr,c3 as Dr,c4 as dt,c5 as Oa,c6 as Fa,c7 as Ba,c8 as Ha,c9 as ka,ca as za,cb as Ga,cc as Va,cd as Wa,ce as Xa,cf as Ya,cg as Ka,ch as $a,ci as Za,cj as ja,ck as qa,cl as Ja,cm as Qa,cn as eo,co as to,cp as no,cq as io,cr as ro,cs as ao,ct as oo,cu as so,cv as lo,cw as co,cx as jr,cy as qr,cz as Jr,cA as Qr,cB as ea,cC as ta,cD as na,cE as Ic,cF as fo,cG as Nc,cH as sr,cI as Oc,cJ as uo,cK as ho,ab as po,cL as ia,cM as ra,cN as Fc,cO as Xs,ac as Ys,cP as Tr,cQ as Ks,cR as Bc,cS as $s,K as Zs,cT as mo,E as js,cU as go,cV as qs,cW as zi,cX as gi,an as Js,ad as Qs,U as Hc,o as kc,cY as zc,cZ as _o,c_ as Vt,c$ as Gc,af as Vc,d0 as Wc,d1 as Xc,d2 as Yc,d3 as Kc,d4 as $c,d5 as Zc,d6 as jc,d7 as qc,d8 as Jc,T as Qc,d9 as ef,da as tf,db as nf,dc as rf,dd as af,de as of,df as sf,aY as vo,aX as lf,aJ as cf,Q as Eo,i as ff,a as uf}from"./bestiary-BfQfKjP6.js";function el(){let e=null,t=!1,n=null,i=null;function r(a,o){n(a,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function df(e){const t=new WeakMap;function n(s,c){const l=s.array,p=s.usage,d=l.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,l,p),s.onUploadCallback();let m;if(l instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=e.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=e.SHORT;else if(l instanceof Uint32Array)m=e.UNSIGNED_INT;else if(l instanceof Int32Array)m=e.INT;else if(l instanceof Int8Array)m=e.BYTE;else if(l instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,c,l){const p=c.array,d=c.updateRanges;if(e.bindBuffer(l,s),d.length===0)e.bufferSubData(l,0,p);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){const v=d[u],_=d[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,d[u]=_)}d.length=u+1;for(let m=0,v=d.length;m<v;m++){const _=d[m];e.bufferSubData(l,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=t.get(s);c&&(e.deleteBuffer(c.buffer),t.delete(s))}function o(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const p=t.get(s);(!p||p.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=t.get(s);if(l===void 0)t.set(s,n(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:r,remove:a,update:o}}var hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Rf=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Of=`#define PI 3.141592653589793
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
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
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
}`,d0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tu=`#ifdef USE_SKINNING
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
#endif`,nu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ru=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,au=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ou=`#ifdef USE_TRANSMISSION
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
#endif`,su=`#ifdef USE_TRANSMISSION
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
#endif`,lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hu=`uniform sampler2D t2D;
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
}`,pu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_u=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vu=`#include <common>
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
}`,Eu=`#if DEPTH_PACKING == 3200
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
}`,Su=`#define DISTANCE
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
}`,Mu=`#define DISTANCE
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
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Au=`uniform float scale;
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
}`,wu=`uniform vec3 diffuse;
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
}`,bu=`#include <common>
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
}`,Ru=`uniform vec3 diffuse;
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
}`,Cu=`#define LAMBERT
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
}`,yu=`#define LAMBERT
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
}`,Lu=`#define MATCAP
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
}`,Uu=`#define MATCAP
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
}`,Pu=`#define NORMAL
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
}`,Du=`#define NORMAL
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
}`,Iu=`#define PHONG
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
}`,Nu=`#define PHONG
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
}`,Ou=`#define STANDARD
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
}`,Fu=`#define STANDARD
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
}`,Bu=`#define TOON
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
}`,Hu=`#define TOON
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
}`,ku=`uniform float size;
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
}`,zu=`uniform vec3 diffuse;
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
}`,Gu=`#include <common>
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
}`,Vu=`uniform vec3 color;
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
}`,Wu=`uniform float rotation;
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
}`,Xu=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:hf,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:_f,alphatest_pars_fragment:vf,aomap_fragment:Ef,aomap_pars_fragment:Sf,batching_pars_vertex:Mf,batching_vertex:Tf,begin_vertex:xf,beginnormal_vertex:Af,bsdfs:wf,iridescence_fragment:bf,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Uf,color_fragment:Pf,color_pars_fragment:Df,color_pars_vertex:If,color_vertex:Nf,common:Of,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Bf,displacementmap_pars_vertex:Hf,displacementmap_vertex:kf,emissivemap_fragment:zf,emissivemap_pars_fragment:Gf,colorspace_fragment:Vf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:Kf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:a0,envmap_vertex:Zf,fog_vertex:jf,fog_pars_vertex:qf,fog_fragment:Jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:s0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:f0,lights_physical_pars_fragment:u0,lights_fragment_begin:d0,lights_fragment_maps:h0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:v0,map_fragment:E0,map_pars_fragment:S0,map_particle_fragment:M0,map_particle_pars_fragment:T0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:A0,morphinstance_vertex:w0,morphcolor_vertex:b0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:y0,normal_fragment_begin:L0,normal_fragment_maps:U0,normal_pars_fragment:P0,normal_pars_vertex:D0,normal_vertex:I0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:H0,opaque_fragment:k0,packing:z0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Z0,shadowmap_vertex:j0,shadowmask_pars_fragment:q0,skinbase_vertex:J0,skinning_pars_vertex:Q0,skinning_vertex:eu,skinnormal_vertex:tu,specularmap_fragment:nu,specularmap_pars_fragment:iu,tonemapping_fragment:ru,tonemapping_pars_fragment:au,transmission_fragment:ou,transmission_pars_fragment:su,uv_pars_fragment:lu,uv_pars_vertex:cu,uv_vertex:fu,worldpos_vertex:uu,background_vert:du,background_frag:hu,backgroundCube_vert:pu,backgroundCube_frag:mu,cube_vert:gu,cube_frag:_u,depth_vert:vu,depth_frag:Eu,distanceRGBA_vert:Su,distanceRGBA_frag:Mu,equirect_vert:Tu,equirect_frag:xu,linedashed_vert:Au,linedashed_frag:wu,meshbasic_vert:bu,meshbasic_frag:Ru,meshlambert_vert:Cu,meshlambert_frag:yu,meshmatcap_vert:Lu,meshmatcap_frag:Uu,meshnormal_vert:Pu,meshnormal_frag:Du,meshphong_vert:Iu,meshphong_frag:Nu,meshphysical_vert:Ou,meshphysical_frag:Fu,meshtoon_vert:Bu,meshtoon_frag:Hu,points_vert:ku,points_frag:zu,shadow_vert:Gu,shadow_frag:Vu,sprite_vert:Wu,sprite_frag:Xu},Ce={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},dn={basic:{uniforms:Vt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Vt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Vt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Vt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Vt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Vt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Vt([Ce.points,Ce.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Vt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Vt([Ce.common,Ce.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Vt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Vt([Ce.sprite,Ce.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Vt([Ce.common,Ce.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Vt([Ce.lights,Ce.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};dn.physical={uniforms:Vt([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ji={r:0,b:0,g:0},Bn=new js,Yu=new cn;function Ku(e,t,n,i,r,a,o){const s=new nt(0);let c=a===!0?0:1,l,p,d=null,u=0,m=null;function v(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?n:t).get(S)),S}function _(w){let S=!1;const R=v(w);R===null?f(s,c):R&&R.isColor&&(f(R,1),S=!0);const T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(w,S){const R=v(S);R&&(R.isCubeTexture||R.mapping===Tr)?(p===void 0&&(p=new Ln(new Zs(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:mo(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(T,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Bn.copy(S.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),p.material.uniforms.envMap.value=R,p.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(Bn)),p.material.toneMapped=Et.getTransfer(R.colorSpace)!==dt,(d!==R||u!==R.version||m!==e.toneMapping)&&(p.material.needsUpdate=!0,d=R,u=R.version,m=e.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ln(new Hs(2,2),new Nn({name:"BackgroundMaterial",uniforms:mo(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Et.getTransfer(R.colorSpace)!==dt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,d=R,u=R.version,m=e.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,S){w.getRGB(ji,$s(e)),i.buffers.color.setClear(ji.r,ji.g,ji.b,S,o)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(w,S=1){s.set(w),c=S,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(s,c)},render:_,addToRenderList:h,dispose:x}}function $u(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=u(null);let a=r,o=!1;function s(E,L,I,H,F){let G=!1;const P=d(H,I,L);a!==P&&(a=P,l(a.object)),G=m(E,H,I,F),G&&v(E,H,I,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(E,L,I,H),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return e.createVertexArray()}function l(E){return e.bindVertexArray(E)}function p(E){return e.deleteVertexArray(E)}function d(E,L,I){const H=I.wireframe===!0;let F=i[E.id];F===void 0&&(F={},i[E.id]=F);let G=F[L.id];G===void 0&&(G={},F[L.id]=G);let P=G[H];return P===void 0&&(P=u(c()),G[H]=P),P}function u(E){const L=[],I=[],H=[];for(let F=0;F<n;F++)L[F]=0,I[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:H,object:E,attributes:{},index:null}}function m(E,L,I,H){const F=a.attributes,G=L.attributes;let P=0;const N=I.getAttributes();for(const z in N)if(N[z].location>=0){const Q=F[z];let ne=G[z];if(ne===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(ne=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(ne=E.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;P++}return a.attributesNum!==P||a.index!==H}function v(E,L,I,H){const F={},G=L.attributes;let P=0;const N=I.getAttributes();for(const z in N)if(N[z].location>=0){let Q=G[z];Q===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor));const ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),F[z]=ne,P++}a.attributes=F,a.attributesNum=P,a.index=H}function _(){const E=a.newAttributes;for(let L=0,I=E.length;L<I;L++)E[L]=0}function h(E){f(E,0)}function f(E,L){const I=a.newAttributes,H=a.enabledAttributes,F=a.attributeDivisors;I[E]=1,H[E]===0&&(e.enableVertexAttribArray(E),H[E]=1),F[E]!==L&&(e.vertexAttribDivisor(E,L),F[E]=L)}function x(){const E=a.newAttributes,L=a.enabledAttributes;for(let I=0,H=L.length;I<H;I++)L[I]!==E[I]&&(e.disableVertexAttribArray(I),L[I]=0)}function w(E,L,I,H,F,G,P){P===!0?e.vertexAttribIPointer(E,L,I,F,G):e.vertexAttribPointer(E,L,I,H,F,G)}function S(E,L,I,H){_();const F=H.attributes,G=I.getAttributes(),P=L.defaultAttributeValues;for(const N in G){const z=G[N];if(z.location>=0){let J=F[N];if(J===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),J!==void 0){const Q=J.normalized,ne=J.itemSize,de=t.get(J);if(de===void 0)continue;const me=de.buffer,le=de.type,V=de.bytesPerElement,O=le===e.INT||le===e.UNSIGNED_INT||J.gpuType===ks;if(J.isInterleavedBufferAttribute){const B=J.data,q=B.stride,ce=J.offset;if(B.isInstancedInterleavedBuffer){for(let ee=0;ee<z.locationSize;ee++)f(z.location+ee,B.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ee=0;ee<z.locationSize;ee++)h(z.location+ee);e.bindBuffer(e.ARRAY_BUFFER,me);for(let ee=0;ee<z.locationSize;ee++)w(z.location+ee,ne/z.locationSize,le,Q,q*V,(ce+ne/z.locationSize*ee)*V,O)}else{if(J.isInstancedBufferAttribute){for(let B=0;B<z.locationSize;B++)f(z.location+B,J.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let B=0;B<z.locationSize;B++)h(z.location+B);e.bindBuffer(e.ARRAY_BUFFER,me);for(let B=0;B<z.locationSize;B++)w(z.location+B,ne/z.locationSize,le,Q,ne*V,ne/z.locationSize*B*V,O)}}else if(P!==void 0){const Q=P[N];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(z.location,Q);break;case 3:e.vertexAttrib3fv(z.location,Q);break;case 4:e.vertexAttrib4fv(z.location,Q);break;default:e.vertexAttrib1fv(z.location,Q)}}}}x()}function R(){y();for(const E in i){const L=i[E];for(const I in L){const H=L[I];for(const F in H)p(H[F].object),delete H[F];delete L[I]}delete i[E]}}function T(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const I in L){const H=L[I];for(const F in H)p(H[F].object),delete H[F];delete L[I]}delete i[E.id]}function b(E){for(const L in i){const I=i[L];if(I[E.id]===void 0)continue;const H=I[E.id];for(const F in H)p(H[F].object),delete H[F];delete I[E.id]}}function y(){g(),o=!0,a!==r&&(a=r,l(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:y,resetDefaultState:g,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:h,disableUnusedAttributes:x}}function Zu(e,t,n){let i;function r(l){i=l}function a(l,p){e.drawArrays(i,l,p),n.update(p,i,1)}function o(l,p,d){d!==0&&(e.drawArraysInstanced(i,l,p,d),n.update(p,i,d))}function s(l,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,p,0,d);let m=0;for(let v=0;v<d;v++)m+=p[v];n.update(m,i,1)}function c(l,p,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)o(l[v],p[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,p,0,u,0,d);let v=0;for(let _=0;_<d;_++)v+=p[_]*u[_];n.update(v,i,1)}}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function ju(e,t,n,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==wn&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(b){const y=b===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Qn&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Wn&&!y)}function c(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const p=c(l);p!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);const d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=v>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:R,maxSamples:T}}function qu(e){const t=this;let n=null,i=0,r=!1,a=!1;const o=new xc,s=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||i!==0||r;return r=u,i=d.length,m},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){n=p(d,u,0)},this.setState=function(d,u,m){const v=d.clippingPlanes,_=d.clipIntersection,h=d.clipShadows,f=e.get(d);if(!r||v===null||v.length===0||a&&!h)a?p(null):l();else{const x=a?0:i,w=x*4;let S=f.clippingState||null;c.value=S,S=p(v,u,w,m);for(let R=0;R!==w;++R)S[R]=n[R];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(d,u,m,v){const _=d!==null?d.length:0;let h=null;if(_!==0){if(h=c.value,v!==!0||h===null){const f=m+_*4,x=u.matrixWorldInverse;s.getNormalMatrix(x),(h===null||h.length<f)&&(h=new Float32Array(f));for(let w=0,S=m;w!==_;++w,S+=4)o.copy(d[w]).applyMatrix4(x,s),o.normal.toArray(h,S),h[S+3]=o.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,h}}function Ju(e){let t=new WeakMap;function n(o,s){return s===ia?o.mapping=zi:s===ra&&(o.mapping=gi),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===ia||s===ra)if(t.has(o)){const c=t.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fc(c.height);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",r),n(l.texture,o.mapping)}else return null}}return o}function r(o){const s=o.target;s.removeEventListener("dispose",r);const c=t.get(s);c!==void 0&&(t.delete(s),c.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const li=4,So=[.125,.215,.35,.446,.526,.582],Gn=20,Ir=new Js,Mo=new nt;let Nr=null,Or=0,Fr=0,Br=!1;const zn=(1+Math.sqrt(5))/2,ti=1/zn,To=[new ye(-zn,ti,0),new ye(zn,ti,0),new ye(-ti,0,zn),new ye(ti,0,zn),new ye(0,zn,-ti),new ye(0,zn,ti),new ye(-1,1,-1),new ye(1,1,-1),new ye(-1,1,1),new ye(1,1,1)],Qu=new ye;class xo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,a={}){const{size:o=256,position:s=Qu}=a;Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,s),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Or,Fr),this._renderer.xr.enabled=Br,t.scissorTest=!1,qi(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===zi||t.mapping===gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Wi,format:wn,colorSpace:Mr,depthBuffer:!1},r=Ao(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ao(t,n,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ed(a)),this._blurMaterial=td(a,t,n)}return r}_compileMaterial(t){const n=new Ln(this._lodPlanes[0],t);this._renderer.compile(n,Ir)}_sceneToCubeUV(t,n,i,r,a){const c=new or(90,1,n,i),l=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(Mo),d.toneMapping=Pn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const _=new Qs({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),h=new Ln(new Zs,_);let f=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,f=!0):(_.color.copy(Mo),f=!0);for(let w=0;w<6;w++){const S=w%3;S===0?(c.up.set(0,l[w],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+p[w],a.y,a.z)):S===1?(c.up.set(0,0,l[w]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+p[w],a.z)):(c.up.set(0,l[w],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+p[w]));const R=this._cubeSize;qi(r,S*R,w>2?R:0,R,R),d.setRenderTarget(r),f&&d.render(h,c),d.render(t,c)}h.geometry.dispose(),h.material.dispose(),d.toneMapping=m,d.autoClear=u,t.background=x}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===zi||t.mapping===gi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wo());const a=r?this._cubemapMaterial:this._equirectMaterial,o=new Ln(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=t;const c=this._cubeSize;qi(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Ir)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=To[(r-a-1)%To.length];this._blur(t,a-1,a,o,s)}n.autoClear=i}_blur(t,n,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",a),this._halfBlur(o,t,i,i,r,"longitudinal",a)}_halfBlur(t,n,i,r,a,o,s){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,d=new Ln(this._lodPlanes[r],l),u=l.uniforms,m=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Gn-1),_=a/v,h=isFinite(a)?1+Math.floor(p*_):Gn;h>Gn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Gn}`);const f=[];let x=0;for(let b=0;b<Gn;++b){const y=b/_,g=Math.exp(-y*y/2);f.push(g),b===0?x+=g:b<h&&(x+=2*g)}for(let b=0;b<f.length;b++)f[b]=f[b]/x;u.envMap.value=t.texture,u.samples.value=h,u.weights.value=f,u.latitudinal.value=o==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:w}=this;u.dTheta.value=v,u.mipInt.value=w-i;const S=this._sizeLods[r],R=3*S*(r>w-li?r-w+li:0),T=4*(this._cubeSize-S);qi(n,R,T,3*S,2*S),c.setRenderTarget(n),c.render(d,Ir)}}function ed(e){const t=[],n=[],i=[];let r=e;const a=e-li+1+So.length;for(let o=0;o<a;o++){const s=Math.pow(2,r);n.push(s);let c=1/s;o>e-li?c=So[o-e+li-1]:o===0&&(c=0),i.push(c);const l=1/(s-2),p=-l,d=1+l,u=[p,p,d,p,d,d,p,p,d,d,p,d],m=6,v=6,_=3,h=2,f=1,x=new Float32Array(_*v*m),w=new Float32Array(h*v*m),S=new Float32Array(f*v*m);for(let T=0;T<m;T++){const b=T%3*2/3-1,y=T>2?0:-1,g=[b,y,0,b+2/3,y,0,b+2/3,y+1,0,b,y,0,b+2/3,y+1,0,b,y+1,0];x.set(g,_*v*T),w.set(u,h*v*T);const E=[T,T,T,T,T,T];S.set(E,f*v*T)}const R=new _a;R.setAttribute("position",new Pi(x,_)),R.setAttribute("uv",new Pi(w,h)),R.setAttribute("faceIndex",new Pi(S,f)),t.push(R),r>li&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ao(e,t,n){const i=new In(e,t,n);return i.texture.mapping=Tr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qi(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function td(e,t,n){const i=new Float32Array(Gn),r=new ye(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Gn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:va(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function wo(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:va(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function bo(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function va(){return`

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
	`}function nd(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const c=s.mapping,l=c===ia||c===ra,p=c===zi||c===gi;if(l||p){let d=t.get(s);const u=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return n===null&&(n=new xo(e)),d=l?n.fromEquirectangular(s,d):n.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),d.texture;if(d!==void 0)return d.texture;{const m=s.image;return l&&m&&m.height>0||p&&m&&r(m)?(n===null&&(n=new xo(e)),d=l?n.fromEquirectangular(s):n.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),s.addEventListener("dispose",a),d.texture):null}}}return s}function r(s){let c=0;const l=6;for(let p=0;p<l;p++)s[p]!==void 0&&c++;return c===l}function a(s){const c=s.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function id(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function rd(e,t,n,i){const r={},a=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete r[u.id];const m=a.get(u);m&&(t.remove(m),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function s(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,n.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)t.update(u[m],e.ARRAY_BUFFER)}function l(d){const u=[],m=d.index,v=d.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let w=0,S=x.length;w<S;w+=3){const R=x[w+0],T=x[w+1],b=x[w+2];u.push(R,T,T,b,b,R)}}else if(v!==void 0){const x=v.array;_=v.version;for(let w=0,S=x.length/3-1;w<S;w+=3){const R=w+0,T=w+1,b=w+2;u.push(R,T,T,b,b,R)}}else return;const h=new(zc(u)?Hc:kc)(u,1);h.version=_;const f=a.get(d);f&&t.remove(f),a.set(d,h)}function p(d){const u=a.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&l(d)}else l(d);return a.get(d)}return{get:s,update:c,getWireframeAttribute:p}}function ad(e,t,n){let i;function r(u){i=u}let a,o;function s(u){a=u.type,o=u.bytesPerElement}function c(u,m){e.drawElements(i,m,a,u*o),n.update(m,i,1)}function l(u,m,v){v!==0&&(e.drawElementsInstanced(i,m,a,u*o,v),n.update(m,i,v))}function p(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,u,0,v);let h=0;for(let f=0;f<v;f++)h+=m[f];n.update(h,i,1)}function d(u,m,v,_){if(v===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let f=0;f<u.length;f++)l(u[f]/o,m[f],_[f]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,a,u,0,_,0,v);let f=0;for(let x=0;x<v;x++)f+=m[x]*_[x];n.update(f,i,1)}}this.setMode=r,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=p,this.renderMultiDrawInstances=d}function od(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=s*(a/3);break;case e.LINES:n.lines+=s*(a/2);break;case e.LINE_STRIP:n.lines+=s*(a-1);break;case e.LINE_LOOP:n.lines+=s*a;break;case e.POINTS:n.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function sd(e,t,n){const i=new WeakMap,r=new Xt;function a(o,s,c){const l=o.morphTargetInfluences,p=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=p!==void 0?p.length:0;let u=i.get(s);if(u===void 0||u.count!==d){let g=function(){b.dispose(),i.delete(s),s.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();const m=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,_=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],x=s.morphAttributes.color||[];let w=0;m===!0&&(w=1),v===!0&&(w=2),_===!0&&(w=3);let S=s.attributes.position.count*w,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const T=new Float32Array(S*R*4*d),b=new Xs(T,S,R,d);b.type=Wn,b.needsUpdate=!0;const y=w*4;for(let E=0;E<d;E++){const L=h[E],I=f[E],H=x[E],F=S*R*4*E;for(let G=0;G<L.count;G++){const P=G*y;m===!0&&(r.fromBufferAttribute(L,G),T[F+P+0]=r.x,T[F+P+1]=r.y,T[F+P+2]=r.z,T[F+P+3]=0),v===!0&&(r.fromBufferAttribute(I,G),T[F+P+4]=r.x,T[F+P+5]=r.y,T[F+P+6]=r.z,T[F+P+7]=0),_===!0&&(r.fromBufferAttribute(H,G),T[F+P+8]=r.x,T[F+P+9]=r.y,T[F+P+10]=r.z,T[F+P+11]=H.itemSize===4?r.w:1)}}u={count:d,texture:b,size:new Dt(S,R)},i.set(s,u),s.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];const v=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",v),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function ld(e,t,n,i){let r=new WeakMap;function a(c){const l=i.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),r.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return d}function o(){r=new WeakMap}function s(c){const l=c.target;l.removeEventListener("dispose",s),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:a,dispose:o}}const tl=new Qc,Ro=new ga(1,1),nl=new Xs,il=new Jc,rl=new qc,Co=[],yo=[],Lo=new Float32Array(16),Uo=new Float32Array(9),Po=new Float32Array(4);function vi(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let a=Co[r];if(a===void 0&&(a=new Float32Array(r),Co[r]=a),t!==0){i.toArray(a,0);for(let o=1,s=0;o!==t;++o)s+=n,e[o].toArray(a,s)}return a}function wt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function bt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function xr(e,t){let n=yo[t];n===void 0&&(n=new Int32Array(t),yo[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function cd(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fd(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2fv(this.addr,t),bt(n,t)}}function ud(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wt(n,t))return;e.uniform3fv(this.addr,t),bt(n,t)}}function dd(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4fv(this.addr,t),bt(n,t)}}function hd(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bt(n,t)}else{if(wt(n,i))return;Po.set(i),e.uniformMatrix2fv(this.addr,!1,Po),bt(n,i)}}function pd(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bt(n,t)}else{if(wt(n,i))return;Uo.set(i),e.uniformMatrix3fv(this.addr,!1,Uo),bt(n,i)}}function md(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bt(n,t)}else{if(wt(n,i))return;Lo.set(i),e.uniformMatrix4fv(this.addr,!1,Lo),bt(n,i)}}function gd(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _d(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2iv(this.addr,t),bt(n,t)}}function vd(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wt(n,t))return;e.uniform3iv(this.addr,t),bt(n,t)}}function Ed(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4iv(this.addr,t),bt(n,t)}}function Sd(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Md(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2uiv(this.addr,t),bt(n,t)}}function Td(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wt(n,t))return;e.uniform3uiv(this.addr,t),bt(n,t)}}function xd(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4uiv(this.addr,t),bt(n,t)}}function Ad(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Ro.compareFunction=Is,a=Ro):a=tl,n.setTexture2D(t||a,r)}function wd(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||il,r)}function bd(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||rl,r)}function Rd(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||nl,r)}function Cd(e){switch(e){case 5126:return cd;case 35664:return fd;case 35665:return ud;case 35666:return dd;case 35674:return hd;case 35675:return pd;case 35676:return md;case 5124:case 35670:return gd;case 35667:case 35671:return _d;case 35668:case 35672:return vd;case 35669:case 35673:return Ed;case 5125:return Sd;case 36294:return Md;case 36295:return Td;case 36296:return xd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ad;case 35679:case 36299:case 36307:return wd;case 35680:case 36300:case 36308:case 36293:return bd;case 36289:case 36303:case 36311:case 36292:return Rd}}function yd(e,t){e.uniform1fv(this.addr,t)}function Ld(e,t){const n=vi(t,this.size,2);e.uniform2fv(this.addr,n)}function Ud(e,t){const n=vi(t,this.size,3);e.uniform3fv(this.addr,n)}function Pd(e,t){const n=vi(t,this.size,4);e.uniform4fv(this.addr,n)}function Dd(e,t){const n=vi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Id(e,t){const n=vi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Nd(e,t){const n=vi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Od(e,t){e.uniform1iv(this.addr,t)}function Fd(e,t){e.uniform2iv(this.addr,t)}function Bd(e,t){e.uniform3iv(this.addr,t)}function Hd(e,t){e.uniform4iv(this.addr,t)}function kd(e,t){e.uniform1uiv(this.addr,t)}function zd(e,t){e.uniform2uiv(this.addr,t)}function Gd(e,t){e.uniform3uiv(this.addr,t)}function Vd(e,t){e.uniform4uiv(this.addr,t)}function Wd(e,t,n){const i=this.cache,r=t.length,a=xr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),bt(i,a));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||tl,a[o])}function Xd(e,t,n){const i=this.cache,r=t.length,a=xr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),bt(i,a));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||il,a[o])}function Yd(e,t,n){const i=this.cache,r=t.length,a=xr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),bt(i,a));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||rl,a[o])}function Kd(e,t,n){const i=this.cache,r=t.length,a=xr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),bt(i,a));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||nl,a[o])}function $d(e){switch(e){case 5126:return yd;case 35664:return Ld;case 35665:return Ud;case 35666:return Pd;case 35674:return Dd;case 35675:return Id;case 35676:return Nd;case 5124:case 35670:return Od;case 35667:case 35671:return Fd;case 35668:case 35672:return Bd;case 35669:case 35673:return Hd;case 5125:return kd;case 36294:return zd;case 36295:return Gd;case 36296:return Vd;case 35678:case 36198:case 36298:case 36306:case 35682:return Wd;case 35679:case 36299:case 36307:return Xd;case 35680:case 36300:case 36308:case 36293:return Yd;case 36289:case 36303:case 36311:case 36292:return Kd}}class Zd{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Cd(n.type)}}class jd{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=$d(n.type)}}class qd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(t,n[s.id],i)}}}const Hr=/(\w+)(\])?(\[|\.)?/g;function Do(e,t){e.seq.push(t),e.map[t.id]=t}function Jd(e,t,n){const i=e.name,r=i.length;for(Hr.lastIndex=0;;){const a=Hr.exec(i),o=Hr.lastIndex;let s=a[1];const c=a[2]==="]",l=a[3];if(c&&(s=s|0),l===void 0||l==="["&&o+2===r){Do(n,l===void 0?new Zd(s,e,t):new jd(s,e,t));break}else{let d=n.map[s];d===void 0&&(d=new qd(s),Do(n,d)),n=d}}}class lr{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(n,r),o=t.getUniformLocation(n,a.name);Jd(a,o,this)}}setValue(t,n,i,r){const a=this.map[n];a!==void 0&&a.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let a=0,o=n.length;a!==o;++a){const s=n[a],c=i[s.id];c.needsUpdate!==!1&&s.setValue(t,c.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,a=t.length;r!==a;++r){const o=t[r];o.id in n&&i.push(o)}return i}}function Io(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const Qd=37297;let eh=0;function th(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===t?">":" "} ${s}: ${n[o]}`)}return i.join(`
`)}const No=new Ze;function nh(e){Et._getMatrix(No,Et.workingColorSpace,e);const t=`mat3( ${No.elements.map(n=>n.toFixed(4))} )`;switch(Et.getTransfer(e)){case qs:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Oo(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return n.toUpperCase()+`

`+a+`

`+th(e.getShaderSource(t),s)}else return a}function ih(e,t){const n=nh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function rh(e,t){let n;switch(t){case jc:n="Linear";break;case Zc:n="Reinhard";break;case $c:n="Cineon";break;case Kc:n="ACESFilmic";break;case Yc:n="AgX";break;case Xc:n="Neutral";break;case Wc:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ji=new ye;function ah(){Et.getLuminanceCoefficients(Ji);const e=Ji.x.toFixed(4),t=Ji.y.toFixed(4),n=Ji.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ri).join(`
`)}function sh(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function lh(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(t,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),n[o]={type:a.type,location:e.getAttribLocation(t,o),locationSize:s}}return n}function Ri(e){return e!==""}function Fo(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bo(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ch=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(e){return e.replace(ch,uh)}const fh=new Map;function uh(e,t){let n=je[t];if(n===void 0){const i=fh.get(t);if(i!==void 0)n=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return aa(n)}const dh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ho(e){return e.replace(dh,hh)}function hh(e,t,n,i){let r="";for(let a=parseInt(t);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ko(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function ph(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ns?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function mh(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case zi:case gi:t="ENVMAP_TYPE_CUBE";break;case Tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gh(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===gi&&(t="ENVMAP_MODE_REFRACTION"),t}function _h(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case rf:t="ENVMAP_BLENDING_MULTIPLY";break;case nf:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function vh(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Eh(e,t,n,i){const r=e.getContext(),a=n.defines;let o=n.vertexShader,s=n.fragmentShader;const c=ph(n),l=mh(n),p=gh(n),d=_h(n),u=vh(n),m=oh(n),v=sh(a),_=r.createProgram();let h,f,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ri).join(`
`),h.length>0&&(h+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ri).join(`
`),f.length>0&&(f+=`
`)):(h=[ko(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),f=[ko(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+p:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Pn?"#define TONE_MAPPING":"",n.toneMapping!==Pn?je.tonemapping_pars_fragment:"",n.toneMapping!==Pn?rh("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ih("linearToOutputTexel",n.outputColorSpace),ah(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ri).join(`
`)),o=aa(o),o=Fo(o,n),o=Bo(o,n),s=aa(s),s=Fo(s,n),s=Bo(s,n),o=Ho(o),s=Ho(s),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,f=["#define varying in",n.glslVersion===_o?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=x+h+o,S=x+f+s,R=Io(r,r.VERTEX_SHADER,w),T=Io(r,r.FRAGMENT_SHADER,S);r.attachShader(_,R),r.attachShader(_,T),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(L){if(e.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(R)||"",F=r.getShaderInfoLog(T)||"",G=I.trim(),P=H.trim(),N=F.trim();let z=!0,J=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,_,R,T);else{const Q=Oo(r,R,"vertex"),ne=Oo(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+Q+`
`+ne)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(P===""||N==="")&&(J=!1);J&&(L.diagnostics={runnable:z,programLog:G,vertexShader:{log:P,prefix:h},fragmentShader:{log:N,prefix:f}})}r.deleteShader(R),r.deleteShader(T),y=new lr(r,_),g=lh(r,_)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let g;this.getAttributes=function(){return g===void 0&&b(this),g};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,Qd)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eh++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let Sh=0;class Mh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Th(t),n.set(t,i)),i}}class Th{constructor(t){this.id=Sh++,this.code=t,this.usedTimes=0}}function xh(e,t,n,i,r,a,o){const s=new Gc,c=new Mh,l=new Set,p=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function h(g,E,L,I,H){const F=I.fog,G=H.geometry,P=g.isMeshStandardMaterial?I.environment:null,N=(g.isMeshStandardMaterial?n:t).get(g.envMap||P),z=N&&N.mapping===Tr?N.image.height:null,J=v[g.type];g.precision!==null&&(m=r.getMaxPrecision(g.precision),m!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",m,"instead."));const Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ne=Q!==void 0?Q.length:0;let de=0;G.morphAttributes.position!==void 0&&(de=1),G.morphAttributes.normal!==void 0&&(de=2),G.morphAttributes.color!==void 0&&(de=3);let me,le,V,O;if(J){const at=dn[J];me=at.vertexShader,le=at.fragmentShader}else me=g.vertexShader,le=g.fragmentShader,c.update(g),V=c.getVertexShaderID(g),O=c.getFragmentShaderID(g);const B=e.getRenderTarget(),q=e.state.buffers.depth.getReversed(),ce=H.isInstancedMesh===!0,ee=H.isBatchedMesh===!0,we=!!g.map,Ue=!!g.matcap,D=!!N,Ne=!!g.aoMap,be=!!g.lightMap,ge=!!g.bumpMap,ae=!!g.normalMap,ve=!!g.displacementMap,ue=!!g.emissiveMap,Le=!!g.metalnessMap,Xe=!!g.roughnessMap,Be=g.anisotropy>0,A=g.clearcoat>0,M=g.dispersion>0,X=g.iridescence>0,$=g.sheen>0,j=g.transmission>0,U=Be&&!!g.anisotropyMap,ie=A&&!!g.clearcoatMap,oe=A&&!!g.clearcoatNormalMap,xe=A&&!!g.clearcoatRoughnessMap,Ee=X&&!!g.iridescenceMap,fe=X&&!!g.iridescenceThicknessMap,pe=$&&!!g.sheenColorMap,Fe=$&&!!g.sheenRoughnessMap,De=!!g.specularMap,Re=!!g.specularColorMap,Ve=!!g.specularIntensityMap,W=j&&!!g.transmissionMap,_e=j&&!!g.thicknessMap,Me=!!g.gradientMap,Ie=!!g.alphaMap,Se=g.alphaTest>0,he=!!g.alphaHash,ke=!!g.extensions;let $e=Pn;g.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($e=e.toneMapping);const ft={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:me,fragmentShader:le,defines:g.defines,customVertexShaderID:V,customFragmentShaderID:O,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:m,batching:ee,batchingColor:ee&&H._colorsTexture!==null,instancing:ce,instancingColor:ce&&H.instanceColor!==null,instancingMorph:ce&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:B===null?e.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Mr,alphaToCoverage:!!g.alphaToCoverage,map:we,matcap:Ue,envMap:D,envMapMode:D&&N.mapping,envMapCubeUVHeight:z,aoMap:Ne,lightMap:be,bumpMap:ge,normalMap:ae,displacementMap:u&&ve,emissiveMap:ue,normalMapObjectSpace:ae&&g.normalMapType===Bc,normalMapTangentSpace:ae&&g.normalMapType===Ks,metalnessMap:Le,roughnessMap:Xe,anisotropy:Be,anisotropyMap:U,clearcoat:A,clearcoatMap:ie,clearcoatNormalMap:oe,clearcoatRoughnessMap:xe,dispersion:M,iridescence:X,iridescenceMap:Ee,iridescenceThicknessMap:fe,sheen:$,sheenColorMap:pe,sheenRoughnessMap:Fe,specularMap:De,specularColorMap:Re,specularIntensityMap:Ve,transmission:j,transmissionMap:W,thicknessMap:_e,gradientMap:Me,opaque:g.transparent===!1&&g.blending===sr&&g.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Se,alphaHash:he,combine:g.combine,mapUv:we&&_(g.map.channel),aoMapUv:Ne&&_(g.aoMap.channel),lightMapUv:be&&_(g.lightMap.channel),bumpMapUv:ge&&_(g.bumpMap.channel),normalMapUv:ae&&_(g.normalMap.channel),displacementMapUv:ve&&_(g.displacementMap.channel),emissiveMapUv:ue&&_(g.emissiveMap.channel),metalnessMapUv:Le&&_(g.metalnessMap.channel),roughnessMapUv:Xe&&_(g.roughnessMap.channel),anisotropyMapUv:U&&_(g.anisotropyMap.channel),clearcoatMapUv:ie&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(g.sheenRoughnessMap.channel),specularMapUv:De&&_(g.specularMap.channel),specularColorMapUv:Re&&_(g.specularColorMap.channel),specularIntensityMapUv:Ve&&_(g.specularIntensityMap.channel),transmissionMapUv:W&&_(g.transmissionMap.channel),thicknessMapUv:_e&&_(g.thicknessMap.channel),alphaMapUv:Ie&&_(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ae||Be),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(we||Ie),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:de,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:$e,decodeVideoTexture:we&&g.map.isVideoTexture===!0&&Et.getTransfer(g.map.colorSpace)===dt,decodeVideoTextureEmissive:ue&&g.emissiveMap.isVideoTexture===!0&&Et.getTransfer(g.emissiveMap.colorSpace)===dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===hn,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ke&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&g.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function f(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)E.push(L),E.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(x(E,g),w(E,g),E.push(e.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function x(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapCubeUVHeight),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.morphAttributeCount),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function w(g,E){s.disableAll(),E.supportsVertexTextures&&s.enable(0),E.instancing&&s.enable(1),E.instancingColor&&s.enable(2),E.instancingMorph&&s.enable(3),E.matcap&&s.enable(4),E.envMap&&s.enable(5),E.normalMapObjectSpace&&s.enable(6),E.normalMapTangentSpace&&s.enable(7),E.clearcoat&&s.enable(8),E.iridescence&&s.enable(9),E.alphaTest&&s.enable(10),E.vertexColors&&s.enable(11),E.vertexAlphas&&s.enable(12),E.vertexUv1s&&s.enable(13),E.vertexUv2s&&s.enable(14),E.vertexUv3s&&s.enable(15),E.vertexTangents&&s.enable(16),E.anisotropy&&s.enable(17),E.alphaHash&&s.enable(18),E.batching&&s.enable(19),E.dispersion&&s.enable(20),E.batchingColor&&s.enable(21),E.gradientMap&&s.enable(22),g.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),g.push(s.mask)}function S(g){const E=v[g.type];let L;if(E){const I=dn[E];L=Ys.clone(I.uniforms)}else L=g.uniforms;return L}function R(g,E){let L;for(let I=0,H=p.length;I<H;I++){const F=p[I];if(F.cacheKey===E){L=F,++L.usedTimes;break}}return L===void 0&&(L=new Eh(e,E,g,a),p.push(L)),L}function T(g){if(--g.usedTimes===0){const E=p.indexOf(g);p[E]=p[p.length-1],p.pop(),g.destroy()}}function b(g){c.remove(g)}function y(){c.dispose()}return{getParameters:h,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:T,releaseShaderCache:b,programs:p,dispose:y}}function Ah(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,c){e.get(o)[s]=c}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:a}}function wh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function zo(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Go(){const e=[];let t=0;const n=[],i=[],r=[];function a(){t=0,n.length=0,i.length=0,r.length=0}function o(d,u,m,v,_,h){let f=e[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:v,renderOrder:d.renderOrder,z:_,group:h},e[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=_,f.group=h),t++,f}function s(d,u,m,v,_,h){const f=o(d,u,m,v,_,h);m.transmission>0?i.push(f):m.transparent===!0?r.push(f):n.push(f)}function c(d,u,m,v,_,h){const f=o(d,u,m,v,_,h);m.transmission>0?i.unshift(f):m.transparent===!0?r.unshift(f):n.unshift(f)}function l(d,u){n.length>1&&n.sort(d||wh),i.length>1&&i.sort(u||zo),r.length>1&&r.sort(u||zo)}function p(){for(let d=t,u=e.length;d<u;d++){const m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:s,unshift:c,finish:p,sort:l}}function bh(){let e=new WeakMap;function t(i,r){const a=e.get(i);let o;return a===void 0?(o=new Go,e.set(i,[o])):r>=a.length?(o=new Go,a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Rh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new ye,color:new nt};break;case"SpotLight":n={position:new ye,direction:new ye,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ye,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ye,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return e[t.id]=n,n}}}function Ch(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let yh=0;function Lh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Uh(e){const t=new Rh,n=Ch(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ye);const r=new ye,a=new cn,o=new cn;function s(l){let p=0,d=0,u=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let m=0,v=0,_=0,h=0,f=0,x=0,w=0,S=0,R=0,T=0,b=0;l.sort(Lh);for(let g=0,E=l.length;g<E;g++){const L=l[g],I=L.color,H=L.intensity,F=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)p+=I.r*H,d+=I.g*H,u+=I.b*H;else if(L.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(L.sh.coefficients[P],H);b++}else if(L.isDirectionalLight){const P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const N=L.shadow,z=n.get(L);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=L.shadow.matrix,x++}i.directional[m]=P,m++}else if(L.isSpotLight){const P=t.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(I).multiplyScalar(H),P.distance=F,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,i.spot[_]=P;const N=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,N.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[_]=N.matrix,L.castShadow){const z=n.get(L);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=G,S++}_++}else if(L.isRectAreaLight){const P=t.get(L);P.color.copy(I).multiplyScalar(H),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),i.rectArea[h]=P,h++}else if(L.isPointLight){const P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){const N=L.shadow,z=n.get(L);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,i.pointShadow[v]=z,i.pointShadowMap[v]=G,i.pointShadowMatrix[v]=L.shadow.matrix,w++}i.point[v]=P,v++}else if(L.isHemisphereLight){const P=t.get(L);P.skyColor.copy(L.color).multiplyScalar(H),P.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[f]=P,f++}}h>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=d,i.ambient[2]=u;const y=i.hash;(y.directionalLength!==m||y.pointLength!==v||y.spotLength!==_||y.rectAreaLength!==h||y.hemiLength!==f||y.numDirectionalShadows!==x||y.numPointShadows!==w||y.numSpotShadows!==S||y.numSpotMaps!==R||y.numLightProbes!==b)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=h,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=b,y.directionalLength=m,y.pointLength=v,y.spotLength=_,y.rectAreaLength=h,y.hemiLength=f,y.numDirectionalShadows=x,y.numPointShadows=w,y.numSpotShadows=S,y.numSpotMaps=R,y.numLightProbes=b,i.version=yh++)}function c(l,p){let d=0,u=0,m=0,v=0,_=0;const h=p.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){const w=l[f];if(w.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(h),d++}else if(w.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(h),S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(h),m++}else if(w.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(h),o.identity(),a.copy(w.matrixWorld),a.premultiply(h),o.extractRotation(a),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const S=i.point[u];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(h),u++}else if(w.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(h),_++}}}return{setup:s,setupView:c,state:i}}function Vo(e){const t=new Uh(e),n=[],i=[];function r(p){l.camera=p,n.length=0,i.length=0}function a(p){n.push(p)}function o(p){i.push(p)}function s(){t.setup(n)}function c(p){t.setupView(n,p)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Ph(e){let t=new WeakMap;function n(r,a=0){const o=t.get(r);let s;return o===void 0?(s=new Vo(e),t.set(r,[s])):a>=o.length?(s=new Vo(e),o.push(s)):s=o[a],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const Dh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ih=`uniform sampler2D shadow_pass;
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
}`;function Nh(e,t,n){let i=new Ds;const r=new Dt,a=new Dt,o=new Xt,s=new Ac({depthPacking:wc}),c=new bc,l={},p=n.maxTextureSize,d={[Bi]:en,[en]:Bi,[hn]:hn},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Dh,fragmentShader:Ih}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new _a;v.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ln(v,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let f=this.type;this.render=function(T,b,y){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||T.length===0)return;const g=e.getRenderTarget(),E=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),I=e.state;I.setBlending($n),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=f!==xn&&this.type===xn,F=f===xn&&this.type!==xn;for(let G=0,P=T.length;G<P;G++){const N=T[G],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const J=z.getFrameExtents();if(r.multiply(J),a.copy(z.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/J.x),r.x=a.x*J.x,z.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/J.y),r.y=a.y*J.y,z.mapSize.y=a.y)),z.map===null||H===!0||F===!0){const ne=this.type!==xn?{minFilter:Ui,magFilter:Ui}:{};z.map!==null&&z.map.dispose(),z.map=new In(r.x,r.y,ne),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const Q=z.getViewportCount();for(let ne=0;ne<Q;ne++){const de=z.getViewport(ne);o.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),I.viewport(o),z.updateMatrices(N,ne),i=z.getFrustum(),S(b,y,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===xn&&x(z,y),z.needsUpdate=!1}f=this.type,h.needsUpdate=!1,e.setRenderTarget(g,E,L)};function x(T,b){const y=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(r.x,r.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(b,null,y,u,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(b,null,y,m,_,null)}function w(T,b,y,g){let E=null;const L=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)E=L;else if(E=y.isPointLight===!0?c:s,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const I=E.uuid,H=b.uuid;let F=l[I];F===void 0&&(F={},l[I]=F);let G=F[H];G===void 0&&(G=E.clone(),F[H]=G,b.addEventListener("dispose",R)),E=G}if(E.visible=b.visible,E.wireframe=b.wireframe,g===xn?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:d[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=e.properties.get(E);I.light=y}return E}function S(T,b,y,g,E){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===xn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const H=t.update(T),F=T.material;if(Array.isArray(F)){const G=H.groups;for(let P=0,N=G.length;P<N;P++){const z=G[P],J=F[z.materialIndex];if(J&&J.visible){const Q=w(T,J,g,E);T.onBeforeShadow(e,T,b,y,H,Q,z),e.renderBufferDirect(y,null,H,Q,T,z),T.onAfterShadow(e,T,b,y,H,Q,z)}}}else if(F.visible){const G=w(T,F,g,E);T.onBeforeShadow(e,T,b,y,H,G,null),e.renderBufferDirect(y,null,H,G,T,null),T.onAfterShadow(e,T,b,y,H,G,null)}}const I=T.children;for(let H=0,F=I.length;H<F;H++)S(I[H],b,y,g,E)}function R(T){T.target.removeEventListener("dispose",R);for(const y in l){const g=l[y],E=T.target.uuid;E in g&&(g[E].dispose(),delete g[E])}}}const Oh={[na]:ta,[ea]:qr,[Qr]:jr,[pr]:Jr,[ta]:na,[qr]:ea,[jr]:Qr,[Jr]:pr};function Fh(e,t){function n(){let W=!1;const _e=new Xt;let Me=null;const Ie=new Xt(0,0,0,0);return{setMask:function(Se){Me!==Se&&!W&&(e.colorMask(Se,Se,Se,Se),Me=Se)},setLocked:function(Se){W=Se},setClear:function(Se,he,ke,$e,ft){ft===!0&&(Se*=$e,he*=$e,ke*=$e),_e.set(Se,he,ke,$e),Ie.equals(_e)===!1&&(e.clearColor(Se,he,ke,$e),Ie.copy(_e))},reset:function(){W=!1,Me=null,Ie.set(-1,0,0,0)}}}function i(){let W=!1,_e=!1,Me=null,Ie=null,Se=null;return{setReversed:function(he){if(_e!==he){const ke=t.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=he;const $e=Se;Se=null,this.setClear($e)}},getReversed:function(){return _e},setTest:function(he){he?B(e.DEPTH_TEST):q(e.DEPTH_TEST)},setMask:function(he){Me!==he&&!W&&(e.depthMask(he),Me=he)},setFunc:function(he){if(_e&&(he=Oh[he]),Ie!==he){switch(he){case na:e.depthFunc(e.NEVER);break;case ta:e.depthFunc(e.ALWAYS);break;case ea:e.depthFunc(e.LESS);break;case pr:e.depthFunc(e.LEQUAL);break;case Qr:e.depthFunc(e.EQUAL);break;case Jr:e.depthFunc(e.GEQUAL);break;case qr:e.depthFunc(e.GREATER);break;case jr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ie=he}},setLocked:function(he){W=he},setClear:function(he){Se!==he&&(_e&&(he=1-he),e.clearDepth(he),Se=he)},reset:function(){W=!1,Me=null,Ie=null,Se=null,_e=!1}}}function r(){let W=!1,_e=null,Me=null,Ie=null,Se=null,he=null,ke=null,$e=null,ft=null;return{setTest:function(at){W||(at?B(e.STENCIL_TEST):q(e.STENCIL_TEST))},setMask:function(at){_e!==at&&!W&&(e.stencilMask(at),_e=at)},setFunc:function(at,vn,un){(Me!==at||Ie!==vn||Se!==un)&&(e.stencilFunc(at,vn,un),Me=at,Ie=vn,Se=un)},setOp:function(at,vn,un){(he!==at||ke!==vn||$e!==un)&&(e.stencilOp(at,vn,un),he=at,ke=vn,$e=un)},setLocked:function(at){W=at},setClear:function(at){ft!==at&&(e.clearStencil(at),ft=at)},reset:function(){W=!1,_e=null,Me=null,Ie=null,Se=null,he=null,ke=null,$e=null,ft=null}}}const a=new n,o=new i,s=new r,c=new WeakMap,l=new WeakMap;let p={},d={},u=new WeakMap,m=[],v=null,_=!1,h=null,f=null,x=null,w=null,S=null,R=null,T=null,b=new nt(0,0,0),y=0,g=!1,E=null,L=null,I=null,H=null,F=null;const G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,N=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=N>=2);let J=null,Q={};const ne=e.getParameter(e.SCISSOR_BOX),de=e.getParameter(e.VIEWPORT),me=new Xt().fromArray(ne),le=new Xt().fromArray(de);function V(W,_e,Me,Ie){const Se=new Uint8Array(4),he=e.createTexture();e.bindTexture(W,he),e.texParameteri(W,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(W,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ke=0;ke<Me;ke++)W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?e.texImage3D(_e,0,e.RGBA,1,1,Ie,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(_e+ke,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return he}const O={};O[e.TEXTURE_2D]=V(e.TEXTURE_2D,e.TEXTURE_2D,1),O[e.TEXTURE_CUBE_MAP]=V(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[e.TEXTURE_2D_ARRAY]=V(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),O[e.TEXTURE_3D]=V(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),B(e.DEPTH_TEST),o.setFunc(pr),ge(!1),ae(fo),B(e.CULL_FACE),Ne($n);function B(W){p[W]!==!0&&(e.enable(W),p[W]=!0)}function q(W){p[W]!==!1&&(e.disable(W),p[W]=!1)}function ce(W,_e){return d[W]!==_e?(e.bindFramebuffer(W,_e),d[W]=_e,W===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=_e),W===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=_e),!0):!1}function ee(W,_e){let Me=m,Ie=!1;if(W){Me=u.get(_e),Me===void 0&&(Me=[],u.set(_e,Me));const Se=W.textures;if(Me.length!==Se.length||Me[0]!==e.COLOR_ATTACHMENT0){for(let he=0,ke=Se.length;he<ke;he++)Me[he]=e.COLOR_ATTACHMENT0+he;Me.length=Se.length,Ie=!0}}else Me[0]!==e.BACK&&(Me[0]=e.BACK,Ie=!0);Ie&&e.drawBuffers(Me)}function we(W){return v!==W?(e.useProgram(W),v=W,!0):!1}const Ue={[Mi]:e.FUNC_ADD,[jl]:e.FUNC_SUBTRACT,[Zl]:e.FUNC_REVERSE_SUBTRACT};Ue[af]=e.MIN,Ue[of]=e.MAX;const D={[uc]:e.ZERO,[fc]:e.ONE,[cc]:e.SRC_COLOR,[lc]:e.SRC_ALPHA,[sc]:e.SRC_ALPHA_SATURATE,[oc]:e.DST_COLOR,[ac]:e.DST_ALPHA,[rc]:e.ONE_MINUS_SRC_COLOR,[ic]:e.ONE_MINUS_SRC_ALPHA,[nc]:e.ONE_MINUS_DST_COLOR,[tc]:e.ONE_MINUS_DST_ALPHA,[ec]:e.CONSTANT_COLOR,[Ql]:e.ONE_MINUS_CONSTANT_COLOR,[Jl]:e.CONSTANT_ALPHA,[ql]:e.ONE_MINUS_CONSTANT_ALPHA};function Ne(W,_e,Me,Ie,Se,he,ke,$e,ft,at){if(W===$n){_===!0&&(q(e.BLEND),_=!1);return}if(_===!1&&(B(e.BLEND),_=!0),W!==Oc){if(W!==h||at!==g){if((f!==Mi||S!==Mi)&&(e.blendEquation(e.FUNC_ADD),f=Mi,S=Mi),at)switch(W){case sr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case po:e.blendFunc(e.ONE,e.ONE);break;case ho:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case uo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case sr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case po:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ho:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}x=null,w=null,R=null,T=null,b.set(0,0,0),y=0,h=W,g=at}return}Se=Se||_e,he=he||Me,ke=ke||Ie,(_e!==f||Se!==S)&&(e.blendEquationSeparate(Ue[_e],Ue[Se]),f=_e,S=Se),(Me!==x||Ie!==w||he!==R||ke!==T)&&(e.blendFuncSeparate(D[Me],D[Ie],D[he],D[ke]),x=Me,w=Ie,R=he,T=ke),($e.equals(b)===!1||ft!==y)&&(e.blendColor($e.r,$e.g,$e.b,ft),b.copy($e),y=ft),h=W,g=!1}function be(W,_e){W.side===hn?q(e.CULL_FACE):B(e.CULL_FACE);let Me=W.side===en;_e&&(Me=!Me),ge(Me),W.blending===sr&&W.transparent===!1?Ne($n):Ne(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),a.setMask(W.colorWrite);const Ie=W.stencilWrite;s.setTest(Ie),Ie&&(s.setMask(W.stencilWriteMask),s.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),s.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ue(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):q(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(W){E!==W&&(W?e.frontFace(e.CW):e.frontFace(e.CCW),E=W)}function ae(W){W!==Ic?(B(e.CULL_FACE),W!==L&&(W===fo?e.cullFace(e.BACK):W===Nc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):q(e.CULL_FACE),L=W}function ve(W){W!==I&&(P&&e.lineWidth(W),I=W)}function ue(W,_e,Me){W?(B(e.POLYGON_OFFSET_FILL),(H!==_e||F!==Me)&&(e.polygonOffset(_e,Me),H=_e,F=Me)):q(e.POLYGON_OFFSET_FILL)}function Le(W){W?B(e.SCISSOR_TEST):q(e.SCISSOR_TEST)}function Xe(W){W===void 0&&(W=e.TEXTURE0+G-1),J!==W&&(e.activeTexture(W),J=W)}function Be(W,_e,Me){Me===void 0&&(J===null?Me=e.TEXTURE0+G-1:Me=J);let Ie=Q[Me];Ie===void 0&&(Ie={type:void 0,texture:void 0},Q[Me]=Ie),(Ie.type!==W||Ie.texture!==_e)&&(J!==Me&&(e.activeTexture(Me),J=Me),e.bindTexture(W,_e||O[W]),Ie.type=W,Ie.texture=_e)}function A(){const W=Q[J];W!==void 0&&W.type!==void 0&&(e.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function M(){try{e.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function X(){try{e.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{e.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{e.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function U(){try{e.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{e.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{e.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{e.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{e.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{e.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(W){me.equals(W)===!1&&(e.scissor(W.x,W.y,W.z,W.w),me.copy(W))}function Fe(W){le.equals(W)===!1&&(e.viewport(W.x,W.y,W.z,W.w),le.copy(W))}function De(W,_e){let Me=l.get(_e);Me===void 0&&(Me=new WeakMap,l.set(_e,Me));let Ie=Me.get(W);Ie===void 0&&(Ie=e.getUniformBlockIndex(_e,W.name),Me.set(W,Ie))}function Re(W,_e){const Ie=l.get(_e).get(W);c.get(_e)!==Ie&&(e.uniformBlockBinding(_e,Ie,W.__bindingPointIndex),c.set(_e,Ie))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),p={},J=null,Q={},d={},u=new WeakMap,m=[],v=null,_=!1,h=null,f=null,x=null,w=null,S=null,R=null,T=null,b=new nt(0,0,0),y=0,g=!1,E=null,L=null,I=null,H=null,F=null,me.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:B,disable:q,bindFramebuffer:ce,drawBuffers:ee,useProgram:we,setBlending:Ne,setMaterial:be,setFlipSided:ge,setCullFace:ae,setLineWidth:ve,setPolygonOffset:ue,setScissorTest:Le,activeTexture:Xe,bindTexture:Be,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:X,texImage2D:Ee,texImage3D:fe,updateUBOMapping:De,uniformBlockBinding:Re,texStorage2D:oe,texStorage3D:xe,texSubImage2D:$,texSubImage3D:j,compressedTexSubImage2D:U,compressedTexSubImage3D:ie,scissor:pe,viewport:Fe,reset:Ve}}function Bh(e,t,n,i,r,a,o){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,p=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,M){return m?new OffscreenCanvas(A,M):ef("canvas")}function _(A,M,X){let $=1;const j=Be(A);if((j.width>X||j.height>X)&&($=X/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const U=Math.floor($*j.width),ie=Math.floor($*j.height);d===void 0&&(d=v(U,ie));const oe=M?v(U,ie):d;return oe.width=U,oe.height=ie,oe.getContext("2d").drawImage(A,0,0,U,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+U+"x"+ie+")."),oe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function h(A){return A.generateMipmaps}function f(A){e.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(A,M,X,$,j=!1){if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let U=M;if(M===e.RED&&(X===e.FLOAT&&(U=e.R32F),X===e.HALF_FLOAT&&(U=e.R16F),X===e.UNSIGNED_BYTE&&(U=e.R8)),M===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(U=e.R8UI),X===e.UNSIGNED_SHORT&&(U=e.R16UI),X===e.UNSIGNED_INT&&(U=e.R32UI),X===e.BYTE&&(U=e.R8I),X===e.SHORT&&(U=e.R16I),X===e.INT&&(U=e.R32I)),M===e.RG&&(X===e.FLOAT&&(U=e.RG32F),X===e.HALF_FLOAT&&(U=e.RG16F),X===e.UNSIGNED_BYTE&&(U=e.RG8)),M===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(U=e.RG8UI),X===e.UNSIGNED_SHORT&&(U=e.RG16UI),X===e.UNSIGNED_INT&&(U=e.RG32UI),X===e.BYTE&&(U=e.RG8I),X===e.SHORT&&(U=e.RG16I),X===e.INT&&(U=e.RG32I)),M===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(U=e.RGB8UI),X===e.UNSIGNED_SHORT&&(U=e.RGB16UI),X===e.UNSIGNED_INT&&(U=e.RGB32UI),X===e.BYTE&&(U=e.RGB8I),X===e.SHORT&&(U=e.RGB16I),X===e.INT&&(U=e.RGB32I)),M===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),X===e.UNSIGNED_INT&&(U=e.RGBA32UI),X===e.BYTE&&(U=e.RGBA8I),X===e.SHORT&&(U=e.RGBA16I),X===e.INT&&(U=e.RGBA32I)),M===e.RGB&&(X===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),M===e.RGBA){const ie=j?qs:Et.getTransfer($);X===e.FLOAT&&(U=e.RGBA32F),X===e.HALF_FLOAT&&(U=e.RGBA16F),X===e.UNSIGNED_BYTE&&(U=ie===dt?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function S(A,M){let X;return A?M===null||M===ki||M===Hi?X=e.DEPTH24_STENCIL8:M===Wn?X=e.DEPTH32F_STENCIL8:M===mr&&(X=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===Hi?X=e.DEPTH_COMPONENT24:M===Wn?X=e.DEPTH_COMPONENT32F:M===mr&&(X=e.DEPTH_COMPONENT16),X}function R(A,M){return h(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ui&&A.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){const M=A.target;M.removeEventListener("dispose",T),y(M),M.isVideoTexture&&p.delete(M)}function b(A){const M=A.target;M.removeEventListener("dispose",b),E(M)}function y(A){const M=i.get(A);if(M.__webglInit===void 0)return;const X=A.source,$=u.get(X);if($){const j=$[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&g(A),Object.keys($).length===0&&u.delete(X)}i.remove(A)}function g(A){const M=i.get(A);e.deleteTexture(M.__webglTexture);const X=A.source,$=u.get(X);delete $[M.__cacheKey],o.memory.textures--}function E(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let j=0;j<M.__webglFramebuffer[$].length;j++)e.deleteFramebuffer(M.__webglFramebuffer[$][j]);else e.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)e.deleteFramebuffer(M.__webglFramebuffer[$]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const X=A.textures;for(let $=0,j=X.length;$<j;$++){const U=i.get(X[$]);U.__webglTexture&&(e.deleteTexture(U.__webglTexture),o.memory.textures--),i.remove(X[$])}i.remove(A)}let L=0;function I(){L=0}function H(){const A=L;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),L+=1,A}function F(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function G(A,M){const X=i.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(X,A,M);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+M)}function P(A,M){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){O(X,A,M);return}n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+M)}function N(A,M){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){O(X,A,M);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+M)}function z(A,M){const X=i.get(A);if(A.version>0&&X.__version!==A.version){B(X,A,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+M)}const J={[pc]:e.REPEAT,[hc]:e.CLAMP_TO_EDGE,[dc]:e.MIRRORED_REPEAT},Q={[Ui]:e.NEAREST,[mc]:e.NEAREST_MIPMAP_NEAREST,[Zi]:e.NEAREST_MIPMAP_LINEAR,[Vn]:e.LINEAR,[yr]:e.LINEAR_MIPMAP_NEAREST,[si]:e.LINEAR_MIPMAP_LINEAR},ne={[Tc]:e.NEVER,[Mc]:e.ALWAYS,[Sc]:e.LESS,[Is]:e.LEQUAL,[Ec]:e.EQUAL,[vc]:e.GEQUAL,[_c]:e.GREATER,[gc]:e.NOTEQUAL};function de(A,M){if(M.type===Wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===yr||M.magFilter===Zi||M.magFilter===si||M.minFilter===Vn||M.minFilter===yr||M.minFilter===Zi||M.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,J[M.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,J[M.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,J[M.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,Q[M.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ui||M.minFilter!==Zi&&M.minFilter!==si||M.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function me(A,M){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));const $=M.source;let j=u.get($);j===void 0&&(j={},u.set($,j));const U=F(M);if(U!==A.__cacheKey){j[U]===void 0&&(j[U]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,X=!0),j[U].usedTimes++;const ie=j[A.__cacheKey];ie!==void 0&&(j[A.__cacheKey].usedTimes--,ie.usedTimes===0&&g(M)),A.__cacheKey=U,A.__webglTexture=j[U].texture}return X}function le(A,M,X){return Math.floor(Math.floor(A/X)/M)}function V(A,M,X,$){const U=A.updateRanges;if(U.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,X,$,M.data);else{U.sort((fe,pe)=>fe.start-pe.start);let ie=0;for(let fe=1;fe<U.length;fe++){const pe=U[ie],Fe=U[fe],De=pe.start+pe.count,Re=le(Fe.start,M.width,4),Ve=le(pe.start,M.width,4);Fe.start<=De+1&&Re===Ve&&le(Fe.start+Fe.count-1,M.width,4)===Re?pe.count=Math.max(pe.count,Fe.start+Fe.count-pe.start):(++ie,U[ie]=Fe)}U.length=ie+1;const oe=e.getParameter(e.UNPACK_ROW_LENGTH),xe=e.getParameter(e.UNPACK_SKIP_PIXELS),Ee=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let fe=0,pe=U.length;fe<pe;fe++){const Fe=U[fe],De=Math.floor(Fe.start/4),Re=Math.ceil(Fe.count/4),Ve=De%M.width,W=Math.floor(De/M.width),_e=Re,Me=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ve),e.pixelStorei(e.UNPACK_SKIP_ROWS,W),n.texSubImage2D(e.TEXTURE_2D,0,Ve,W,_e,Me,X,$,M.data)}A.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,oe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ee)}}function O(A,M,X){let $=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=e.TEXTURE_3D);const j=me(A,M),U=M.source;n.bindTexture($,A.__webglTexture,e.TEXTURE0+X);const ie=i.get(U);if(U.version!==ie.__version||j===!0){n.activeTexture(e.TEXTURE0+X);const oe=Et.getPrimaries(Et.workingColorSpace),xe=M.colorSpace===ai?null:Et.getPrimaries(M.colorSpace),Ee=M.colorSpace===ai||oe===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let fe=_(M.image,!1,r.maxTextureSize);fe=Xe(M,fe);const pe=a.convert(M.format,M.colorSpace),Fe=a.convert(M.type);let De=w(M.internalFormat,pe,Fe,M.colorSpace,M.isVideoTexture);de($,M);let Re;const Ve=M.mipmaps,W=M.isVideoTexture!==!0,_e=ie.__version===void 0||j===!0,Me=U.dataReady,Ie=R(M,fe);if(M.isDepthTexture)De=S(M.format===hr,M.type),_e&&(W?n.texStorage2D(e.TEXTURE_2D,1,De,fe.width,fe.height):n.texImage2D(e.TEXTURE_2D,0,De,fe.width,fe.height,0,pe,Fe,null));else if(M.isDataTexture)if(Ve.length>0){W&&_e&&n.texStorage2D(e.TEXTURE_2D,Ie,De,Ve[0].width,Ve[0].height);for(let Se=0,he=Ve.length;Se<he;Se++)Re=Ve[Se],W?Me&&n.texSubImage2D(e.TEXTURE_2D,Se,0,0,Re.width,Re.height,pe,Fe,Re.data):n.texImage2D(e.TEXTURE_2D,Se,De,Re.width,Re.height,0,pe,Fe,Re.data);M.generateMipmaps=!1}else W?(_e&&n.texStorage2D(e.TEXTURE_2D,Ie,De,fe.width,fe.height),Me&&V(M,fe,pe,Fe)):n.texImage2D(e.TEXTURE_2D,0,De,fe.width,fe.height,0,pe,Fe,fe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){W&&_e&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,De,Ve[0].width,Ve[0].height,fe.depth);for(let Se=0,he=Ve.length;Se<he;Se++)if(Re=Ve[Se],M.format!==wn)if(pe!==null)if(W){if(Me)if(M.layerUpdates.size>0){const ke=go(Re.width,Re.height,M.format,M.type);for(const $e of M.layerUpdates){const ft=Re.data.subarray($e*ke/Re.data.BYTES_PER_ELEMENT,($e+1)*ke/Re.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,$e,Re.width,Re.height,1,pe,ft)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,Re.width,Re.height,fe.depth,pe,Re.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Se,De,Re.width,Re.height,fe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Me&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,Re.width,Re.height,fe.depth,pe,Fe,Re.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Se,De,Re.width,Re.height,fe.depth,0,pe,Fe,Re.data)}else{W&&_e&&n.texStorage2D(e.TEXTURE_2D,Ie,De,Ve[0].width,Ve[0].height);for(let Se=0,he=Ve.length;Se<he;Se++)Re=Ve[Se],M.format!==wn?pe!==null?W?Me&&n.compressedTexSubImage2D(e.TEXTURE_2D,Se,0,0,Re.width,Re.height,pe,Re.data):n.compressedTexImage2D(e.TEXTURE_2D,Se,De,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Me&&n.texSubImage2D(e.TEXTURE_2D,Se,0,0,Re.width,Re.height,pe,Fe,Re.data):n.texImage2D(e.TEXTURE_2D,Se,De,Re.width,Re.height,0,pe,Fe,Re.data)}else if(M.isDataArrayTexture)if(W){if(_e&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,De,fe.width,fe.height,fe.depth),Me)if(M.layerUpdates.size>0){const Se=go(fe.width,fe.height,M.format,M.type);for(const he of M.layerUpdates){const ke=fe.data.subarray(he*Se/fe.data.BYTES_PER_ELEMENT,(he+1)*Se/fe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,he,fe.width,fe.height,1,pe,Fe,ke)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,pe,Fe,fe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,De,fe.width,fe.height,fe.depth,0,pe,Fe,fe.data);else if(M.isData3DTexture)W?(_e&&n.texStorage3D(e.TEXTURE_3D,Ie,De,fe.width,fe.height,fe.depth),Me&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,pe,Fe,fe.data)):n.texImage3D(e.TEXTURE_3D,0,De,fe.width,fe.height,fe.depth,0,pe,Fe,fe.data);else if(M.isFramebufferTexture){if(_e)if(W)n.texStorage2D(e.TEXTURE_2D,Ie,De,fe.width,fe.height);else{let Se=fe.width,he=fe.height;for(let ke=0;ke<Ie;ke++)n.texImage2D(e.TEXTURE_2D,ke,De,Se,he,0,pe,Fe,null),Se>>=1,he>>=1}}else if(Ve.length>0){if(W&&_e){const Se=Be(Ve[0]);n.texStorage2D(e.TEXTURE_2D,Ie,De,Se.width,Se.height)}for(let Se=0,he=Ve.length;Se<he;Se++)Re=Ve[Se],W?Me&&n.texSubImage2D(e.TEXTURE_2D,Se,0,0,pe,Fe,Re):n.texImage2D(e.TEXTURE_2D,Se,De,pe,Fe,Re);M.generateMipmaps=!1}else if(W){if(_e){const Se=Be(fe);n.texStorage2D(e.TEXTURE_2D,Ie,De,Se.width,Se.height)}Me&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,Fe,fe)}else n.texImage2D(e.TEXTURE_2D,0,De,pe,Fe,fe);h(M)&&f($),ie.__version=U.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function B(A,M,X){if(M.image.length!==6)return;const $=me(A,M),j=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+X);const U=i.get(j);if(j.version!==U.__version||$===!0){n.activeTexture(e.TEXTURE0+X);const ie=Et.getPrimaries(Et.workingColorSpace),oe=M.colorSpace===ai?null:Et.getPrimaries(M.colorSpace),xe=M.colorSpace===ai||ie===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,pe=[];for(let he=0;he<6;he++)!Ee&&!fe?pe[he]=_(M.image[he],!0,r.maxCubemapSize):pe[he]=fe?M.image[he].image:M.image[he],pe[he]=Xe(M,pe[he]);const Fe=pe[0],De=a.convert(M.format,M.colorSpace),Re=a.convert(M.type),Ve=w(M.internalFormat,De,Re,M.colorSpace),W=M.isVideoTexture!==!0,_e=U.__version===void 0||$===!0,Me=j.dataReady;let Ie=R(M,Fe);de(e.TEXTURE_CUBE_MAP,M);let Se;if(Ee){W&&_e&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ie,Ve,Fe.width,Fe.height);for(let he=0;he<6;he++){Se=pe[he].mipmaps;for(let ke=0;ke<Se.length;ke++){const $e=Se[ke];M.format!==wn?De!==null?W?Me&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,$e.width,$e.height,De,$e.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,Ve,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Me&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,$e.width,$e.height,De,Re,$e.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,Ve,$e.width,$e.height,0,De,Re,$e.data)}}}else{if(Se=M.mipmaps,W&&_e){Se.length>0&&Ie++;const he=Be(pe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ie,Ve,he.width,he.height)}for(let he=0;he<6;he++)if(fe){W?Me&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,pe[he].width,pe[he].height,De,Re,pe[he].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,pe[he].width,pe[he].height,0,De,Re,pe[he].data);for(let ke=0;ke<Se.length;ke++){const ft=Se[ke].image[he].image;W?Me&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,ft.width,ft.height,De,Re,ft.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,Ve,ft.width,ft.height,0,De,Re,ft.data)}}else{W?Me&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,De,Re,pe[he]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,De,Re,pe[he]);for(let ke=0;ke<Se.length;ke++){const $e=Se[ke];W?Me&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,De,Re,$e.image[he]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,Ve,De,Re,$e.image[he])}}}h(M)&&f(e.TEXTURE_CUBE_MAP),U.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function q(A,M,X,$,j,U){const ie=a.convert(X.format,X.colorSpace),oe=a.convert(X.type),xe=w(X.internalFormat,ie,oe,X.colorSpace),Ee=i.get(M),fe=i.get(X);if(fe.__renderTarget=M,!Ee.__hasExternalTextures){const pe=Math.max(1,M.width>>U),Fe=Math.max(1,M.height>>U);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,U,xe,pe,Fe,M.depth,0,ie,oe,null):n.texImage2D(j,U,xe,pe,Fe,0,ie,oe,null)}n.bindFramebuffer(e.FRAMEBUFFER,A),ue(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,j,fe.__webglTexture,0,ve(M)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,j,fe.__webglTexture,U),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(A,M,X){if(e.bindRenderbuffer(e.RENDERBUFFER,A),M.depthBuffer){const $=M.depthTexture,j=$&&$.isDepthTexture?$.type:null,U=S(M.stencilBuffer,j),ie=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=ve(M);ue(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe,U,M.width,M.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,U,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,U,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,A)}else{const $=M.textures;for(let j=0;j<$.length;j++){const U=$[j],ie=a.convert(U.format,U.colorSpace),oe=a.convert(U.type),xe=w(U.internalFormat,ie,oe,U.colorSpace),Ee=ve(M);X&&ue(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,xe,M.width,M.height):ue(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee,xe,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,xe,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const j=$.__webglTexture,U=ve(M);if(M.depthTexture.format===ma)ue(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(M.depthTexture.format===hr)ue(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function we(A){const M=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=$}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const $=A.texture.mipmaps;$&&$.length>0?ee(M.__webglFramebuffer[0],A):ee(M.__webglFramebuffer,A)}else if(X){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=e.createRenderbuffer(),ce(M.__webglDepthbuffer[$],A,!1);else{const j=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,U=M.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,U),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,U)}}else{const $=A.texture.mipmaps;if($&&$.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),ce(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,U=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,U),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,U)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(A,M,X){const $=i.get(A);M!==void 0&&q($.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&we(A)}function D(A){const M=A.texture,X=i.get(A),$=i.get(M);A.addEventListener("dispose",b);const j=A.textures,U=A.isWebGLCubeRenderTarget===!0,ie=j.length>1;if(ie||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=M.version,o.memory.textures++),U){X.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[oe]=[];for(let xe=0;xe<M.mipmaps.length;xe++)X.__webglFramebuffer[oe][xe]=e.createFramebuffer()}else X.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)X.__webglFramebuffer[oe]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(ie)for(let oe=0,xe=j.length;oe<xe;oe++){const Ee=i.get(j[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=e.createTexture(),o.memory.textures++)}if(A.samples>0&&ue(A)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){const xe=j[oe];X.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[oe]);const Ee=a.convert(xe.format,xe.colorSpace),fe=a.convert(xe.type),pe=w(xe.internalFormat,Ee,fe,xe.colorSpace,A.isXRRenderTarget===!0),Fe=ve(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,pe,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,X.__webglColorRenderbuffer[oe])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(X.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(U){n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),de(e.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)q(X.__webglFramebuffer[oe][xe],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,xe);else q(X.__webglFramebuffer[oe],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);h(M)&&f(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ie){for(let oe=0,xe=j.length;oe<xe;oe++){const Ee=j[oe],fe=i.get(Ee);let pe=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pe,fe.__webglTexture),de(pe,Ee),q(X.__webglFramebuffer,A,Ee,e.COLOR_ATTACHMENT0+oe,pe,0),h(Ee)&&f(pe)}n.unbindTexture()}else{let oe=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(oe,$.__webglTexture),de(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)q(X.__webglFramebuffer[xe],A,M,e.COLOR_ATTACHMENT0,oe,xe);else q(X.__webglFramebuffer,A,M,e.COLOR_ATTACHMENT0,oe,0);h(M)&&f(oe),n.unbindTexture()}A.depthBuffer&&we(A)}function Ne(A){const M=A.textures;for(let X=0,$=M.length;X<$;X++){const j=M[X];if(h(j)){const U=x(A),ie=i.get(j).__webglTexture;n.bindTexture(U,ie),f(U),n.unbindTexture()}}}const be=[],ge=[];function ae(A){if(A.samples>0){if(ue(A)===!1){const M=A.textures,X=A.width,$=A.height;let j=e.COLOR_BUFFER_BIT;const U=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=i.get(A),oe=M.length>1;if(oe)for(let Ee=0;Ee<M.length;Ee++)n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);const xe=A.texture.mipmaps;xe&&xe.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ie.__webglColorRenderbuffer[Ee]);const fe=i.get(M[Ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe,0)}e.blitFramebuffer(0,0,X,$,0,0,X,$,j,e.NEAREST),c===!0&&(be.length=0,ge.length=0,be.push(e.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.resolveDepthBuffer===!1&&(be.push(U),ge.push(U),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<M.length;Ee++){n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,ie.__webglColorRenderbuffer[Ee]);const fe=i.get(M[Ee]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,fe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const M=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function ve(A){return Math.min(r.maxSamples,A.samples)}function ue(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(A){const M=o.render.frame;p.get(A)!==M&&(p.set(A,M),A.update())}function Xe(A,M){const X=A.colorSpace,$=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==Mr&&X!==ai&&(Et.getTransfer(X)===dt?($!==wn||j!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Be(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=P,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=Ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ue}function Hh(e,t){function n(i,r=ai){let a;const o=Et.getTransfer(r);if(i===Qn)return e.UNSIGNED_BYTE;if(i===Os)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Fs)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Rc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Cc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===yc)return e.BYTE;if(i===Lc)return e.SHORT;if(i===mr)return e.UNSIGNED_SHORT;if(i===ks)return e.INT;if(i===ki)return e.UNSIGNED_INT;if(i===Wn)return e.FLOAT;if(i===Wi)return e.HALF_FLOAT;if(i===Uc)return e.ALPHA;if(i===Pc)return e.RGB;if(i===wn)return e.RGBA;if(i===ma)return e.DEPTH_COMPONENT;if(i===hr)return e.DEPTH_STENCIL;if(i===zs)return e.RED;if(i===Gs)return e.RED_INTEGER;if(i===Dc)return e.RG;if(i===Vs)return e.RG_INTEGER;if(i===Ws)return e.RGBA_INTEGER;if(i===Lr||i===Ur||i===Pr||i===Dr)if(o===dt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Lr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Lr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oa||i===Fa||i===Ba||i===Ha)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Oa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ba)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ha)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ka||i===za||i===Ga)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ka||i===za)return o===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ga)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Va||i===Wa||i===Xa||i===Ya||i===Ka||i===$a||i===Za||i===ja||i===qa||i===Ja||i===Qa||i===eo||i===to||i===no)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Va)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ya)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$a)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Za)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ja)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eo)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===to)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===no)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===io||i===ro||i===ao)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===io)return o===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ro)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ao)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oo||i===so||i===lo||i===co)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===oo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===so)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===co)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const kh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zh=`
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

}`;class Gh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Bs(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Nn({vertexShader:kh,fragmentShader:zh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ln(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vh extends Yl{constructor(t,n){super();const i=this;let r=null,a=1,o=null,s="local-floor",c=1,l=null,p=null,d=null,u=null,m=null,v=null;const _=typeof XRWebGLBinding<"u",h=new Gh,f={},x=n.getContextAttributes();let w=null,S=null;const R=[],T=[],b=new Dt;let y=null;const g=new or;g.viewport=new Xt;const E=new or;E.viewport=new Xt;const L=[g,E],I=new Kl;let H=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let B=R[O];return B===void 0&&(B=new Cr,R[O]=B),B.getTargetRaySpace()},this.getControllerGrip=function(O){let B=R[O];return B===void 0&&(B=new Cr,R[O]=B),B.getGripSpace()},this.getHand=function(O){let B=R[O];return B===void 0&&(B=new Cr,R[O]=B),B.getHandSpace()};function G(O){const B=T.indexOf(O.inputSource);if(B===-1)return;const q=R[B];q!==void 0&&(q.update(O.inputSource,O.frame,l||o),q.dispatchEvent({type:O.type,data:O.inputSource}))}function P(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",N);for(let O=0;O<R.length;O++){const B=T[O];B!==null&&(T[O]=null,R[O].disconnect(B))}H=null,F=null,h.reset();for(const O in f)delete f[O];t.setRenderTarget(w),m=null,u=null,d=null,r=null,S=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",P),r.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await n.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ce=null,ee=null;x.depth&&(ee=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,q=x.stencil?hr:ma,ce=x.stencil?Hi:ki);const we={colorFormat:n.RGBA8,depthFormat:ee,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(we),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new In(u.textureWidth,u.textureHeight,{format:wn,type:Qn,depthTexture:new ga(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,n,q),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new In(m.framebufferWidth,m.framebufferHeight,{format:wn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),V.setContext(r),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(O){for(let B=0;B<O.removed.length;B++){const q=O.removed[B],ce=T.indexOf(q);ce>=0&&(T[ce]=null,R[ce].disconnect(q))}for(let B=0;B<O.added.length;B++){const q=O.added[B];let ce=T.indexOf(q);if(ce===-1){for(let we=0;we<R.length;we++)if(we>=T.length){T.push(q),ce=we;break}else if(T[we]===null){T[we]=q,ce=we;break}if(ce===-1)break}const ee=R[ce];ee&&ee.connect(q)}}const z=new ye,J=new ye;function Q(O,B,q){z.setFromMatrixPosition(B.matrixWorld),J.setFromMatrixPosition(q.matrixWorld);const ce=z.distanceTo(J),ee=B.projectionMatrix.elements,we=q.projectionMatrix.elements,Ue=ee[14]/(ee[10]-1),D=ee[14]/(ee[10]+1),Ne=(ee[9]+1)/ee[5],be=(ee[9]-1)/ee[5],ge=(ee[8]-1)/ee[0],ae=(we[8]+1)/we[0],ve=Ue*ge,ue=Ue*ae,Le=ce/(-ge+ae),Xe=Le*-ge;if(B.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Xe),O.translateZ(Le),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ee[10]===-1)O.projectionMatrix.copy(B.projectionMatrix),O.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const Be=Ue+Le,A=D+Le,M=ve-Xe,X=ue+(ce-Xe),$=Ne*D/A*Be,j=be*D/A*Be;O.projectionMatrix.makePerspective(M,X,$,j,Be,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function ne(O,B){B===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(B.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let B=O.near,q=O.far;h.texture!==null&&(h.depthNear>0&&(B=h.depthNear),h.depthFar>0&&(q=h.depthFar)),I.near=E.near=g.near=B,I.far=E.far=g.far=q,(H!==I.near||F!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,F=I.far),I.layers.mask=O.layers.mask|6,g.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;const ce=O.parent,ee=I.cameras;ne(I,ce);for(let we=0;we<ee.length;we++)ne(ee[we],ce);ee.length===2?Q(I,g,E):I.projectionMatrix.copy(g.projectionMatrix),de(O,I,ce)};function de(O,B,q){q===null?O.matrix.copy(B.matrixWorld):(O.matrix.copy(q.matrixWorld),O.matrix.invert(),O.matrix.multiply(B.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(B.projectionMatrix),O.projectionMatrixInverse.copy(B.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=$l*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(I)},this.getCameraTexture=function(O){return f[O]};let me=null;function le(O,B){if(p=B.getViewerPose(l||o),v=B,p!==null){const q=p.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let ce=!1;q.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let D=0;D<q.length;D++){const Ne=q[D];let be=null;if(m!==null)be=m.getViewport(Ne);else{const ae=d.getViewSubImage(u,Ne);be=ae.viewport,D===0&&(t.setRenderTargetTextures(S,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(S))}let ge=L[D];ge===void 0&&(ge=new or,ge.layers.enable(D),ge.viewport=new Xt,L[D]=ge),ge.matrix.fromArray(Ne.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ne.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(be.x,be.y,be.width,be.height),D===0&&(I.matrix.copy(ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(ge)}const ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const D=d.getDepthInformation(q[0]);D&&D.isValid&&D.texture&&h.init(D,r.renderState)}if(ee&&ee.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let D=0;D<q.length;D++){const Ne=q[D].camera;if(Ne){let be=f[Ne];be||(be=new Bs,f[Ne]=be);const ge=d.getCameraImage(Ne);be.sourceTexture=ge}}}}for(let q=0;q<R.length;q++){const ce=T[q],ee=R[q];ce!==null&&ee!==void 0&&ee.update(ce,B,l||o)}me&&me(O,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),v=null}const V=new el;V.setAnimationLoop(le),this.setAnimationLoop=function(O){me=O},this.dispose=function(){}}}const Hn=new js,Wh=new cn;function Xh(e,t){function n(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function i(h,f){f.color.getRGB(h.fogColor.value,$s(e)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function r(h,f,x,w,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(h,f):f.isMeshToonMaterial?(a(h,f),d(h,f)):f.isMeshPhongMaterial?(a(h,f),p(h,f)):f.isMeshStandardMaterial?(a(h,f),u(h,f),f.isMeshPhysicalMaterial&&m(h,f,S)):f.isMeshMatcapMaterial?(a(h,f),v(h,f)):f.isMeshDepthMaterial?a(h,f):f.isMeshDistanceMaterial?(a(h,f),_(h,f)):f.isMeshNormalMaterial?a(h,f):f.isLineBasicMaterial?(o(h,f),f.isLineDashedMaterial&&s(h,f)):f.isPointsMaterial?c(h,f,x,w):f.isSpriteMaterial?l(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,n(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,n(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,n(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===en&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,n(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===en&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,n(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,n(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);const x=t.get(f),w=x.envMap,S=x.envMapRotation;w&&(h.envMap.value=w,Hn.copy(S),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),h.envMapRotation.value.setFromMatrix4(Wh.makeRotationFromEuler(Hn)),h.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,h.aoMapTransform))}function o(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,n(f.map,h.mapTransform))}function s(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function c(h,f,x,w){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*x,h.scale.value=w*.5,f.map&&(h.map.value=f.map,n(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,n(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function l(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,n(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,n(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function p(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function d(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function u(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function m(h,f,x){h.ior.value=f.ior,f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=x.texture,h.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,h.specularIntensityMapTransform))}function v(h,f){f.matcap&&(h.matcap.value=f.matcap)}function _(h,f){const x=t.get(f).light;h.referencePosition.value.setFromMatrixPosition(x.matrixWorld),h.nearDistance.value=x.shadow.camera.near,h.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Yh(e,t,n,i){let r={},a={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,w){const S=w.program;i.uniformBlockBinding(x,S)}function l(x,w){let S=r[x.id];S===void 0&&(v(x),S=p(x),r[x.id]=S,x.addEventListener("dispose",h));const R=w.program;i.updateUBOMapping(x,R);const T=t.render.frame;a[x.id]!==T&&(u(x),a[x.id]=T)}function p(x){const w=d();x.__bindingPointIndex=w;const S=e.createBuffer(),R=x.__size,T=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,R,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,S),S}function d(){for(let x=0;x<s;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const w=r[x.id],S=x.uniforms,R=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let T=0,b=S.length;T<b;T++){const y=Array.isArray(S[T])?S[T]:[S[T]];for(let g=0,E=y.length;g<E;g++){const L=y[g];if(m(L,T,g,R)===!0){const I=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let F=0;for(let G=0;G<H.length;G++){const P=H[G],N=_(P);typeof P=="number"||typeof P=="boolean"?(L.__data[0]=P,e.bufferSubData(e.UNIFORM_BUFFER,I+F,L.__data)):P.isMatrix3?(L.__data[0]=P.elements[0],L.__data[1]=P.elements[1],L.__data[2]=P.elements[2],L.__data[3]=0,L.__data[4]=P.elements[3],L.__data[5]=P.elements[4],L.__data[6]=P.elements[5],L.__data[7]=0,L.__data[8]=P.elements[6],L.__data[9]=P.elements[7],L.__data[10]=P.elements[8],L.__data[11]=0):(P.toArray(L.__data,F),F+=N.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,I,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(x,w,S,R){const T=x.value,b=w+"_"+S;if(R[b]===void 0)return typeof T=="number"||typeof T=="boolean"?R[b]=T:R[b]=T.clone(),!0;{const y=R[b];if(typeof T=="number"||typeof T=="boolean"){if(y!==T)return R[b]=T,!0}else if(y.equals(T)===!1)return y.copy(T),!0}return!1}function v(x){const w=x.uniforms;let S=0;const R=16;for(let b=0,y=w.length;b<y;b++){const g=Array.isArray(w[b])?w[b]:[w[b]];for(let E=0,L=g.length;E<L;E++){const I=g[E],H=Array.isArray(I.value)?I.value:[I.value];for(let F=0,G=H.length;F<G;F++){const P=H[F],N=_(P),z=S%R,J=z%N.boundary,Q=z+J;S+=J,Q!==0&&R-Q<N.storage&&(S+=R-Q),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=N.storage}}}const T=S%R;return T>0&&(S+=R-T),x.__size=S,x.__cache={},this}function _(x){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function h(x){const w=x.target;w.removeEventListener("dispose",h);const S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),e.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function f(){for(const x in r)e.deleteBuffer(r[x]);o=[],r={},a={}}return{bind:c,update:l,dispose:f}}class fg{constructor(t={}){const{canvas:n=Vl(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),_=new Int32Array(4);let h=null,f=null;const x=[],w=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let R=!1;this._outputColorSpace=Wl;let T=0,b=0,y=null,g=-1,E=null;const L=new Xt,I=new Xt;let H=null;const F=new nt(0);let G=0,P=n.width,N=n.height,z=1,J=null,Q=null;const ne=new Xt(0,0,P,N),de=new Xt(0,0,P,N);let me=!1;const le=new Ds;let V=!1,O=!1;const B=new cn,q=new ye,ce=new Xt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function Ue(){return y===null?z:1}let D=i;function Ne(C,Y){return n.getContext(C,Y)}try{const C={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Fi}`),n.addEventListener("webglcontextlost",Me,!1),n.addEventListener("webglcontextrestored",Ie,!1),n.addEventListener("webglcontextcreationerror",Se,!1),D===null){const Y="webgl2";if(D=Ne(Y,C),D===null)throw Ne(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let be,ge,ae,ve,ue,Le,Xe,Be,A,M,X,$,j,U,ie,oe,xe,Ee,fe,pe,Fe,De,Re,Ve;function W(){be=new id(D),be.init(),De=new Hh(D,be),ge=new ju(D,be,t,De),ae=new Fh(D,be),ge.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),ve=new od(D),ue=new Ah,Le=new Bh(D,be,ae,ue,ge,De,ve),Xe=new Ju(S),Be=new nd(S),A=new df(D),Re=new $u(D,A),M=new rd(D,A,ve,Re),X=new ld(D,M,A,ve),fe=new sd(D,ge,Le),oe=new qu(ue),$=new xh(S,Xe,Be,be,ge,Re,oe),j=new Xh(S,ue),U=new bh,ie=new Ph(be),Ee=new Ku(S,Xe,Be,ae,X,m,c),xe=new Nh(S,X,ge),Ve=new Yh(D,ve,ge,ae),pe=new Zu(D,be,ve),Fe=new ad(D,be,ve),ve.programs=$.programs,S.capabilities=ge,S.extensions=be,S.properties=ue,S.renderLists=U,S.shadowMap=xe,S.state=ae,S.info=ve}W();const _e=new Vh(S,D);this.xr=_e,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(P,N,!1))},this.getSize=function(C){return C.set(P,N)},this.setSize=function(C,Y,te=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=C,N=Y,n.width=Math.floor(C*z),n.height=Math.floor(Y*z),te===!0&&(n.style.width=C+"px",n.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(P*z,N*z).floor()},this.setDrawingBufferSize=function(C,Y,te){P=C,N=Y,z=te,n.width=Math.floor(C*te),n.height=Math.floor(Y*te),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,Y,te,re){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,Y,te,re),ae.viewport(L.copy(ne).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(de)},this.setScissor=function(C,Y,te,re){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,Y,te,re),ae.scissor(I.copy(de).multiplyScalar(z).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){ae.setScissorTest(me=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,te=!0){let re=0;if(C){let K=!1;if(y!==null){const Ae=y.texture.format;K=Ae===Ws||Ae===Vs||Ae===Gs}if(K){const Ae=y.texture.type,Pe=Ae===Qn||Ae===ki||Ae===mr||Ae===Hi||Ae===Os||Ae===Fs,He=Ee.getClearColor(),Oe=Ee.getClearAlpha(),Ye=He.r,Ke=He.g,Ge=He.b;Pe?(v[0]=Ye,v[1]=Ke,v[2]=Ge,v[3]=Oe,D.clearBufferuiv(D.COLOR,0,v)):(_[0]=Ye,_[1]=Ke,_[2]=Ge,_[3]=Oe,D.clearBufferiv(D.COLOR,0,_))}else re|=D.COLOR_BUFFER_BIT}Y&&(re|=D.DEPTH_BUFFER_BIT),te&&(re|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Ie,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),Ee.dispose(),U.dispose(),ie.dispose(),ue.dispose(),Xe.dispose(),Be.dispose(),X.dispose(),Re.dispose(),Ve.dispose(),$.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",un),_e.removeEventListener("sessionend",ya),On.stop()};function Me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const C=ve.autoReset,Y=xe.enabled,te=xe.autoUpdate,re=xe.needsUpdate,K=xe.type;W(),ve.autoReset=C,xe.enabled=Y,xe.autoUpdate=te,xe.needsUpdate=re,xe.type=K}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function he(C){const Y=C.target;Y.removeEventListener("dispose",he),ke(Y)}function ke(C){$e(C),ue.remove(C)}function $e(C){const Y=ue.get(C).programs;Y!==void 0&&(Y.forEach(function(te){$.releaseProgram(te)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,te,re,K,Ae){Y===null&&(Y=ee);const Pe=K.isMesh&&K.matrixWorld.determinant()<0,He=Fl(C,Y,te,re,K);ae.setMaterial(re,Pe);let Oe=te.index,Ye=1;if(re.wireframe===!0){if(Oe=M.getWireframeAttribute(te),Oe===void 0)return;Ye=2}const Ke=te.drawRange,Ge=te.attributes.position;let et=Ke.start*Ye,st=(Ke.start+Ke.count)*Ye;Ae!==null&&(et=Math.max(et,Ae.start*Ye),st=Math.min(st,(Ae.start+Ae.count)*Ye)),Oe!==null?(et=Math.max(et,0),st=Math.min(st,Oe.count)):Ge!=null&&(et=Math.max(et,0),st=Math.min(st,Ge.count));const vt=st-et;if(vt<0||vt===1/0)return;Re.setup(K,re,He,te,Oe);let ut,lt=pe;if(Oe!==null&&(ut=A.get(Oe),lt=Fe,lt.setIndex(ut)),K.isMesh)re.wireframe===!0?(ae.setLineWidth(re.wireframeLinewidth*Ue()),lt.setMode(D.LINES)):lt.setMode(D.TRIANGLES);else if(K.isLine){let We=re.linewidth;We===void 0&&(We=1),ae.setLineWidth(We*Ue()),K.isLineSegments?lt.setMode(D.LINES):K.isLineLoop?lt.setMode(D.LINE_LOOP):lt.setMode(D.LINE_STRIP)}else K.isPoints?lt.setMode(D.POINTS):K.isSprite&&lt.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const We=K._multiDrawStarts,gt=K._multiDrawCounts,it=K._multiDrawCount,$t=Oe?A.get(Oe).bytesPerElement:1,ei=ue.get(re).currentProgram.getUniforms();for(let Zt=0;Zt<it;Zt++)ei.setValue(D,"_gl_DrawID",Zt),lt.render(We[Zt]/$t,gt[Zt])}else if(K.isInstancedMesh)lt.renderInstances(et,vt,K.count);else if(te.isInstancedBufferGeometry){const We=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,gt=Math.min(te.instanceCount,We);lt.renderInstances(et,vt,gt)}else lt.render(et,vt)};function ft(C,Y,te){C.transparent===!0&&C.side===hn&&C.forceSinglePass===!1?(C.side=en,C.needsUpdate=!0,$i(C,Y,te),C.side=Bi,C.needsUpdate=!0,$i(C,Y,te),C.side=hn):$i(C,Y,te)}this.compile=function(C,Y,te=null){te===null&&(te=C),f=ie.get(te),f.init(Y),w.push(f),te.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),C!==te&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),f.setupLights();const re=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ae=K.material;if(Ae)if(Array.isArray(Ae))for(let Pe=0;Pe<Ae.length;Pe++){const He=Ae[Pe];ft(He,te,K),re.add(He)}else ft(Ae,te,K),re.add(Ae)}),f=w.pop(),re},this.compileAsync=function(C,Y,te=null){const re=this.compile(C,Y,te);return new Promise(K=>{function Ae(){if(re.forEach(function(Pe){ue.get(Pe).currentProgram.isReady()&&re.delete(Pe)}),re.size===0){K(C);return}setTimeout(Ae,10)}be.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let at=null;function vn(C){at&&at(C)}function un(){On.stop()}function ya(){On.start()}const On=new el;On.setAnimationLoop(vn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(C){at=C,_e.setAnimationLoop(C),C===null?On.stop():On.start()},_e.addEventListener("sessionstart",un),_e.addEventListener("sessionend",ya),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Y),Y=_e.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,Y,y),f=ie.get(C,w.length),f.init(Y),w.push(f),B.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),le.setFromProjectionMatrix(B,Na,Y.reversedDepth),O=this.localClippingEnabled,V=oe.init(this.clippingPlanes,O),h=U.get(C,x.length),h.init(),x.push(h),_e.enabled===!0&&_e.isPresenting===!0){const Ae=S.xr.getDepthSensingMesh();Ae!==null&&br(Ae,Y,-1/0,S.sortObjects)}br(C,Y,0,S.sortObjects),h.finish(),S.sortObjects===!0&&h.sort(J,Q),we=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,we&&Ee.addToRenderList(h,C),this.info.render.frame++,V===!0&&oe.beginShadows();const te=f.state.shadowsArray;xe.render(te,C,Y),V===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=h.opaque,K=h.transmissive;if(f.setupLights(),Y.isArrayCamera){const Ae=Y.cameras;if(K.length>0)for(let Pe=0,He=Ae.length;Pe<He;Pe++){const Oe=Ae[Pe];Ua(re,K,C,Oe)}we&&Ee.render(C);for(let Pe=0,He=Ae.length;Pe<He;Pe++){const Oe=Ae[Pe];La(h,C,Oe,Oe.viewport)}}else K.length>0&&Ua(re,K,C,Y),we&&Ee.render(C),La(h,C,Y);y!==null&&b===0&&(Le.updateMultisampleRenderTarget(y),Le.updateRenderTargetMipmap(y)),C.isScene===!0&&C.onAfterRender(S,C,Y),Re.resetDefaultState(),g=-1,E=null,w.pop(),w.length>0?(f=w[w.length-1],V===!0&&oe.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?h=x[x.length-1]:h=null};function br(C,Y,te,re){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||le.intersectsSprite(C)){re&&ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(B);const Pe=X.update(C),He=C.material;He.visible&&h.push(C,Pe,He,te,ce.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||le.intersectsObject(C))){const Pe=X.update(C),He=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ce.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ce.copy(Pe.boundingSphere.center)),ce.applyMatrix4(C.matrixWorld).applyMatrix4(B)),Array.isArray(He)){const Oe=Pe.groups;for(let Ye=0,Ke=Oe.length;Ye<Ke;Ye++){const Ge=Oe[Ye],et=He[Ge.materialIndex];et&&et.visible&&h.push(C,Pe,et,te,ce.z,Ge)}}else He.visible&&h.push(C,Pe,He,te,ce.z,null)}}const Ae=C.children;for(let Pe=0,He=Ae.length;Pe<He;Pe++)br(Ae[Pe],Y,te,re)}function La(C,Y,te,re){const K=C.opaque,Ae=C.transmissive,Pe=C.transparent;f.setupLightsView(te),V===!0&&oe.setGlobalState(S.clippingPlanes,te),re&&ae.viewport(L.copy(re)),K.length>0&&Ki(K,Y,te),Ae.length>0&&Ki(Ae,Y,te),Pe.length>0&&Ki(Pe,Y,te),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Ua(C,Y,te,re){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[re.id]===void 0&&(f.state.transmissionRenderTarget[re.id]=new In(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Wi:Qn,minFilter:si,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Ae=f.state.transmissionRenderTarget[re.id],Pe=re.viewport||L;Ae.setSize(Pe.z*S.transmissionResolutionScale,Pe.w*S.transmissionResolutionScale);const He=S.getRenderTarget(),Oe=S.getActiveCubeFace(),Ye=S.getActiveMipmapLevel();S.setRenderTarget(Ae),S.getClearColor(F),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear(),we&&Ee.render(te);const Ke=S.toneMapping;S.toneMapping=Pn;const Ge=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),f.setupLightsView(re),V===!0&&oe.setGlobalState(S.clippingPlanes,re),Ki(C,te,re),Le.updateMultisampleRenderTarget(Ae),Le.updateRenderTargetMipmap(Ae),be.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let st=0,vt=Y.length;st<vt;st++){const ut=Y[st],lt=ut.object,We=ut.geometry,gt=ut.material,it=ut.group;if(gt.side===hn&&lt.layers.test(re.layers)){const $t=gt.side;gt.side=en,gt.needsUpdate=!0,Pa(lt,te,re,We,gt,it),gt.side=$t,gt.needsUpdate=!0,et=!0}}et===!0&&(Le.updateMultisampleRenderTarget(Ae),Le.updateRenderTargetMipmap(Ae))}S.setRenderTarget(He,Oe,Ye),S.setClearColor(F,G),Ge!==void 0&&(re.viewport=Ge),S.toneMapping=Ke}function Ki(C,Y,te){const re=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Ae=C.length;K<Ae;K++){const Pe=C[K],He=Pe.object,Oe=Pe.geometry,Ye=Pe.group;let Ke=Pe.material;Ke.allowOverride===!0&&re!==null&&(Ke=re),He.layers.test(te.layers)&&Pa(He,Y,te,Oe,Ke,Ye)}}function Pa(C,Y,te,re,K,Ae){C.onBeforeRender(S,Y,te,re,K,Ae),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(S,Y,te,re,C,Ae),K.transparent===!0&&K.side===hn&&K.forceSinglePass===!1?(K.side=en,K.needsUpdate=!0,S.renderBufferDirect(te,Y,re,K,C,Ae),K.side=Bi,K.needsUpdate=!0,S.renderBufferDirect(te,Y,re,K,C,Ae),K.side=hn):S.renderBufferDirect(te,Y,re,K,C,Ae),C.onAfterRender(S,Y,te,re,K,Ae)}function $i(C,Y,te){Y.isScene!==!0&&(Y=ee);const re=ue.get(C),K=f.state.lights,Ae=f.state.shadowsArray,Pe=K.state.version,He=$.getParameters(C,K.state,Ae,Y,te),Oe=$.getProgramCacheKey(He);let Ye=re.programs;re.environment=C.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(C.isMeshStandardMaterial?Be:Xe).get(C.envMap||re.environment),re.envMapRotation=re.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",he),Ye=new Map,re.programs=Ye);let Ke=Ye.get(Oe);if(Ke!==void 0){if(re.currentProgram===Ke&&re.lightsStateVersion===Pe)return Ia(C,He),Ke}else He.uniforms=$.getUniforms(C),C.onBeforeCompile(He,S),Ke=$.acquireProgram(He,Oe),Ye.set(Oe,Ke),re.uniforms=He.uniforms;const Ge=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=oe.uniform),Ia(C,He),re.needsLights=Hl(C),re.lightsStateVersion=Pe,re.needsLights&&(Ge.ambientLightColor.value=K.state.ambient,Ge.lightProbe.value=K.state.probe,Ge.directionalLights.value=K.state.directional,Ge.directionalLightShadows.value=K.state.directionalShadow,Ge.spotLights.value=K.state.spot,Ge.spotLightShadows.value=K.state.spotShadow,Ge.rectAreaLights.value=K.state.rectArea,Ge.ltc_1.value=K.state.rectAreaLTC1,Ge.ltc_2.value=K.state.rectAreaLTC2,Ge.pointLights.value=K.state.point,Ge.pointLightShadows.value=K.state.pointShadow,Ge.hemisphereLights.value=K.state.hemi,Ge.directionalShadowMap.value=K.state.directionalShadowMap,Ge.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ge.spotShadowMap.value=K.state.spotShadowMap,Ge.spotLightMatrix.value=K.state.spotLightMatrix,Ge.spotLightMap.value=K.state.spotLightMap,Ge.pointShadowMap.value=K.state.pointShadowMap,Ge.pointShadowMatrix.value=K.state.pointShadowMatrix),re.currentProgram=Ke,re.uniformsList=null,Ke}function Da(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=lr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ia(C,Y){const te=ue.get(C);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function Fl(C,Y,te,re,K){Y.isScene!==!0&&(Y=ee),Le.resetTextureUnits();const Ae=Y.fog,Pe=re.isMeshStandardMaterial?Y.environment:null,He=y===null?S.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Mr,Oe=(re.isMeshStandardMaterial?Be:Xe).get(re.envMap||Pe),Ye=re.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ke=!!te.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ge=!!te.morphAttributes.position,et=!!te.morphAttributes.normal,st=!!te.morphAttributes.color;let vt=Pn;re.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(vt=S.toneMapping);const ut=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,lt=ut!==void 0?ut.length:0,We=ue.get(re),gt=f.state.lights;if(V===!0&&(O===!0||C!==E)){const It=C===E&&re.id===g;oe.setState(re,C,It)}let it=!1;re.version===We.__version?(We.needsLights&&We.lightsStateVersion!==gt.state.version||We.outputColorSpace!==He||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==Oe||re.fog===!0&&We.fog!==Ae||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==oe.numPlanes||We.numIntersection!==oe.numIntersection)||We.vertexAlphas!==Ye||We.vertexTangents!==Ke||We.morphTargets!==Ge||We.morphNormals!==et||We.morphColors!==st||We.toneMapping!==vt||We.morphTargetsCount!==lt)&&(it=!0):(it=!0,We.__version=re.version);let $t=We.currentProgram;it===!0&&($t=$i(re,Y,K));let ei=!1,Zt=!1,Si=!1;const _t=$t.getUniforms(),rn=We.uniforms;if(ae.useProgram($t.program)&&(ei=!0,Zt=!0,Si=!0),re.id!==g&&(g=re.id,Zt=!0),ei||E!==C){ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(D,"projectionMatrix",C.projectionMatrix),_t.setValue(D,"viewMatrix",C.matrixWorldInverse);const zt=_t.map.cameraPosition;zt!==void 0&&zt.setValue(D,q.setFromMatrixPosition(C.matrixWorld)),ge.logarithmicDepthBuffer&&_t.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&_t.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,Zt=!0,Si=!0)}if(K.isSkinnedMesh){_t.setOptional(D,K,"bindMatrix"),_t.setOptional(D,K,"bindMatrixInverse");const It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),_t.setValue(D,"boneTexture",It.boneTexture,Le))}K.isBatchedMesh&&(_t.setOptional(D,K,"batchingTexture"),_t.setValue(D,"batchingTexture",K._matricesTexture,Le),_t.setOptional(D,K,"batchingIdTexture"),_t.setValue(D,"batchingIdTexture",K._indirectTexture,Le),_t.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&_t.setValue(D,"batchingColorTexture",K._colorsTexture,Le));const an=te.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&fe.update(K,te,$t),(Zt||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,_t.setValue(D,"receiveShadow",K.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(rn.envMap.value=Oe,rn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Y.environment!==null&&(rn.envMapIntensity.value=Y.environmentIntensity),Zt&&(_t.setValue(D,"toneMappingExposure",S.toneMappingExposure),We.needsLights&&Bl(rn,Si),Ae&&re.fog===!0&&j.refreshFogUniforms(rn,Ae),j.refreshMaterialUniforms(rn,re,z,N,f.state.transmissionRenderTarget[C.id]),lr.upload(D,Da(We),rn,Le)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(lr.upload(D,Da(We),rn,Le),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&_t.setValue(D,"center",K.center),_t.setValue(D,"modelViewMatrix",K.modelViewMatrix),_t.setValue(D,"normalMatrix",K.normalMatrix),_t.setValue(D,"modelMatrix",K.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const It=re.uniformsGroups;for(let zt=0,Rr=It.length;zt<Rr;zt++){const Fn=It[zt];Ve.update(Fn,$t),Ve.bind(Fn,$t)}}return $t}function Bl(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Hl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(C,Y,te){const re=ue.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ue.get(C.texture).__webglTexture=Y,ue.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:te,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const te=ue.get(C);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0};const kl=D.createFramebuffer();this.setRenderTarget=function(C,Y=0,te=0){y=C,T=Y,b=te;let re=!0,K=null,Ae=!1,Pe=!1;if(C){const Oe=ue.get(C);if(Oe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(D.FRAMEBUFFER,null),re=!1;else if(Oe.__webglFramebuffer===void 0)Le.setupRenderTarget(C);else if(Oe.__hasExternalTextures)Le.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ge=C.depthTexture;if(Oe.__boundDepthTexture!==Ge){if(Ge!==null&&ue.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(C)}}const Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Pe=!0);const Ke=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?K=Ke[Y][te]:K=Ke[Y],Ae=!0):C.samples>0&&Le.useMultisampledRTT(C)===!1?K=ue.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[te]:K=Ke,L.copy(C.viewport),I.copy(C.scissor),H=C.scissorTest}else L.copy(ne).multiplyScalar(z).floor(),I.copy(de).multiplyScalar(z).floor(),H=me;if(te!==0&&(K=kl),ae.bindFramebuffer(D.FRAMEBUFFER,K)&&re&&ae.drawBuffers(C,K),ae.viewport(L),ae.scissor(I),ae.setScissorTest(H),Ae){const Oe=ue.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,te)}else if(Pe){const Oe=Y;for(let Ye=0;Ye<C.textures.length;Ye++){const Ke=ue.get(C.textures[Ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ye,Ke.__webglTexture,te,Oe)}}else if(C!==null&&te!==0){const Oe=ue.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Oe.__webglTexture,te)}g=-1},this.readRenderTargetPixels=function(C,Y,te,re,K,Ae,Pe,He=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){ae.bindFramebuffer(D.FRAMEBUFFER,Oe);try{const Ye=C.textures[He],Ke=Ye.format,Ge=Ye.type;if(!ge.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-re&&te>=0&&te<=C.height-K&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels(Y,te,re,K,De.convert(Ke),De.convert(Ge),Ae))}finally{const Ye=y!==null?ue.get(y).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,Y,te,re,K,Ae,Pe,He=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe)if(Y>=0&&Y<=C.width-re&&te>=0&&te<=C.height-K){ae.bindFramebuffer(D.FRAMEBUFFER,Oe);const Ye=C.textures[He],Ke=Ye.format,Ge=Ye.type;if(!ge.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.bufferData(D.PIXEL_PACK_BUFFER,Ae.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels(Y,te,re,K,De.convert(Ke),De.convert(Ge),0);const st=y!==null?ue.get(y).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,st);const vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xl(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ae),D.deleteBuffer(et),D.deleteSync(vt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,te=0){const re=Math.pow(2,-te),K=Math.floor(C.image.width*re),Ae=Math.floor(C.image.height*re),Pe=Y!==null?Y.x:0,He=Y!==null?Y.y:0;Le.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,Pe,He,K,Ae),ae.unbindTexture()};const zl=D.createFramebuffer(),Gl=D.createFramebuffer();this.copyTextureToTexture=function(C,Y,te=null,re=null,K=0,Ae=null){Ae===null&&(K!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=K,K=0):Ae=0);let Pe,He,Oe,Ye,Ke,Ge,et,st,vt;const ut=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(te!==null)Pe=te.max.x-te.min.x,He=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,Ye=te.min.x,Ke=te.min.y,Ge=te.isBox3?te.min.z:0;else{const an=Math.pow(2,-K);Pe=Math.floor(ut.width*an),He=Math.floor(ut.height*an),C.isDataArrayTexture?Oe=ut.depth:C.isData3DTexture?Oe=Math.floor(ut.depth*an):Oe=1,Ye=0,Ke=0,Ge=0}re!==null?(et=re.x,st=re.y,vt=re.z):(et=0,st=0,vt=0);const lt=De.convert(Y.format),We=De.convert(Y.type);let gt;Y.isData3DTexture?(Le.setTexture3D(Y,0),gt=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Le.setTexture2DArray(Y,0),gt=D.TEXTURE_2D_ARRAY):(Le.setTexture2D(Y,0),gt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);const it=D.getParameter(D.UNPACK_ROW_LENGTH),$t=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ei=D.getParameter(D.UNPACK_SKIP_PIXELS),Zt=D.getParameter(D.UNPACK_SKIP_ROWS),Si=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ut.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ge);const _t=C.isDataArrayTexture||C.isData3DTexture,rn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const an=ue.get(C),It=ue.get(Y),zt=ue.get(an.__renderTarget),Rr=ue.get(It.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,zt.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let Fn=0;Fn<Oe;Fn++)_t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,K,Ge+Fn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.get(Y).__webglTexture,Ae,vt+Fn)),D.blitFramebuffer(Ye,Ke,Pe,He,et,st,Pe,He,D.DEPTH_BUFFER_BIT,D.NEAREST);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||ue.has(C)){const an=ue.get(C),It=ue.get(Y);ae.bindFramebuffer(D.READ_FRAMEBUFFER,zl),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gl);for(let zt=0;zt<Oe;zt++)_t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,K,Ge+zt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,K),rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,Ae,vt+zt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,Ae),K!==0?D.blitFramebuffer(Ye,Ke,Pe,He,et,st,Pe,He,D.COLOR_BUFFER_BIT,D.NEAREST):rn?D.copyTexSubImage3D(gt,Ae,et,st,vt+zt,Ye,Ke,Pe,He):D.copyTexSubImage2D(gt,Ae,et,st,Ye,Ke,Pe,He);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(gt,Ae,et,st,vt,Pe,He,Oe,lt,We,ut.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(gt,Ae,et,st,vt,Pe,He,Oe,lt,ut.data):D.texSubImage3D(gt,Ae,et,st,vt,Pe,He,Oe,lt,We,ut):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ae,et,st,Pe,He,lt,We,ut.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ae,et,st,ut.width,ut.height,lt,ut.data):D.texSubImage2D(D.TEXTURE_2D,Ae,et,st,Pe,He,lt,We,ut);D.pixelStorei(D.UNPACK_ROW_LENGTH,it),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ei),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Si),Ae===0&&Y.generateMipmaps&&D.generateMipmap(gt),ae.unbindTexture()},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&Le.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Le.setTextureCube(C,0):C.isData3DTexture?Le.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Le.setTexture2DArray(C,0):Le.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){T=0,b=0,y=null,ae.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Na}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(t),n.unpackColorSpace=Et._getUnpackColorSpace()}}const tn=2*Math.PI,qe=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),se=(e,t,n)=>e+(t-e)*n,k=(e,t,n)=>{const i=qe((e-t)/(n-t));return i*i*(3-2*i)},Tt=(e,t,n)=>{const i=Math.abs(e-t)/n;return i<1?(1-i*i)**2:0},Z=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],Te=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Qe=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],nn=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],St=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],rt=e=>Math.hypot(e[0],e[1],e[2]),ze=e=>Qe(e,1/(rt(e)||1)),tt=(e,t,n)=>[se(e[0],t[0],n),se(e[1],t[1],n),se(e[2],t[2],n)],Jt=e=>[-e[0],e[1],e[2]],fn=(e,t)=>ze(Z(e,t,-nn(e,t)));function Gi(e,t,n){const i=Math.cos(n),r=Math.sin(n);return Z(Z(Qe(e,i),St(t,e),r),t,nn(t,e)*(1-i))}function Kt(e){const t=e.length-1,n=r=>r<0?Z(e[0],Te(e[0],e[1]),-r):r>t?Z(e[t],Te(e[t],e[t-1]),r-t):e[r],i=r=>{const a=qe(Math.floor(r),0,t-1);return[a,r-a]};return{last:t,at(r){const[a,o]=i(r),[s,c,l,p]=[n(a-1),n(a),n(a+1),n(a+2)];return s.map((d,u)=>.5*(2*c[u]+(l[u]-s[u])*o+(2*s[u]-5*c[u]+4*l[u]-p[u])*o*o+(3*c[u]-3*l[u]+p[u]-s[u])*o**3))},along(r){const[a,o]=i(r),[s,c,l,p]=[n(a-1),n(a),n(a+1),n(a+2)];return ze(s.map((d,u)=>.5*(l[u]-s[u]+2*(2*s[u]-5*c[u]+4*l[u]-p[u])*o+3*(3*c[u]-3*l[u]+p[u]-s[u])*o*o)))}}}function al(e){return t=>{let n=1;for(;n<e.length-1&&t>e[n][0];)n++;const[i,r]=[e[n-1],e[n]],a=qe((t-i[0])/(r[0]-i[0]||1));return i.slice(1).map((o,s)=>se(o,r[s+1],a))}}function pt(e,t=0){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function xt(e,t){const n=Math.floor(e),i=Math.floor(t),r=k(e-n,0,1),a=k(t-i,0,1);return se(se(pt(n,i),pt(n+1,i),r),se(pt(n,i+1),pt(n+1,i+1),r),a)}const ct=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],sn=e=>[-e[0],-e[1],-e[2],e[3]],Pt=(e,t)=>{const n=t*Math.PI/360,i=Math.sin(n);return[e[0]*i,e[1]*i,e[2]*i,Math.cos(n)]},Ut=(e,t)=>{const n=Qe(St(e,t),2);return Z(Z(t,n,e[3]),St(e,n))},ui=(e,t,n)=>{const i=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]<0?-1:1,r=e.map((o,s)=>se(o,i*t[s],n)),a=Math.hypot(...r);return r.map(o=>o/a)},Ea=(e,t)=>{const n=St(e,t),i=1+nn(e,t);if(i<1e-6)return[1,0,0,0];const r=Math.hypot(...n,i);return[n[0]/r,n[1]/r,n[2]/r,i/r]};function oa([e,t,n]){const i=e[0]+t[1]+n[2];let r;if(i>0){const o=2*Math.sqrt(i+1);r=[(t[2]-n[1])/o,(n[0]-e[2])/o,(e[1]-t[0])/o,o/4]}else if(e[0]>t[1]&&e[0]>n[2]){const o=2*Math.sqrt(1+e[0]-t[1]-n[2]);r=[o/4,(t[0]+e[1])/o,(n[0]+e[2])/o,(t[2]-n[1])/o]}else if(t[1]>n[2]){const o=2*Math.sqrt(1+t[1]-e[0]-n[2]);r=[(t[0]+e[1])/o,o/4,(n[1]+t[2])/o,(n[0]-e[2])/o]}else{const o=2*Math.sqrt(1+n[2]-e[0]-t[1]);r=[(n[0]+e[2])/o,(n[1]+t[2])/o,o/4,(e[1]-t[0])/o]}const a=Math.hypot(...r);return r.map(o=>o/a)}const Kh=e=>({tempo:e**.42,heft:qe(Math.log2(e/.25)/4)}),sa={ease:e=>e*e*(3-2*e),fall:e=>e**2.3,brake:e=>1-(1-e)**2.3,swing:e=>1+2.4*(e-1)**3+1.4*(e-1)**2,even:e=>e};function Je(e,t){let n=0;for(;n<t.length&&t[n][0]<=e;)n++;if(!n)return t[0][1];if(n===t.length)return t.at(-1)[1];const[i,r]=t[n-1],[a,o,s="ease"]=t[n];return se(r,o,sa[s]((e-i)/(a-i)))}function Wo(e){const t=((e+.1)%1+1)%1,n=.3;return t<n?sa.ease(t/n):1-sa.ease((t-n)/(1-n))}function ug(e,{bones:t,head:n,share:i}){const r=e.map(l=>l.world(n)),a=r.reduce((l,{at:p})=>Z(l,p,1/e.length),[0,0,0]),o=r.reduce((l,{turn:p},d)=>ui(l,p,1/(d+1)),r[0].turn),s=t.length,c=t.map((l,p)=>(s-p)/t.reduce((d,u,m)=>d+(s-m)**2/s,0));e.forEach((l,p)=>{const{at:d,turn:u}=r[p],m=l.world(t[0]).at,v=[se(a[0],d[0],i),se(a[1],d[1],i),d[2]],_=Ea(ze(Te(d,m)),ze(Te(v,m)));t.forEach((h,f)=>l.turns[h]=ct(sn(l.world(l.bind[h].parent).turn),ct(ui([0,0,0,1],_,c[f]),l.world(h).turn))),l.turns[n]=ct(sn(l.world(t.at(-1)).turn),ui(o,u,i))})}function $h(e,t,{step:n,loop:i}){const r=i?1+Math.ceil(5/(e.length*n)):1,a=4,o=n/a;for(const{parent:s,bones:c,pace:l,damp:p,tone:d=.5,most:u}of t){const m=[],v=e.map(h=>c.map(f=>h.turns[f]??[0,0,0,1])),_=Math.cos(u*Math.PI/180);for(let h=0;h<r;h++)e.forEach((f,x)=>{let w=f.world(s),S=w.turn,R=f.bind[s];c.forEach((T,b)=>{const y=f.bind[T],g=Z(w.at,Ut(w.turn,Qe(Te(y.at,R.at),f.stretch[T]??1))),E=ui(ct(w.turn,v[x][b]),S=ct(S,v[x][b]),d),L=Ut(E,Te(y.tip,y.at)),I=rt(L),H=Z(g,L),F=c.length>1?b/(c.length-1):0,G=tn*se(...l,F),P=m[b]??={root:g,tip:H,at:H,speed:[0,0,0]};for(let ne=1;ne<=a;ne++){const de=Te(tt(P.tip,H,ne/a),P.at),me=tt(P.root,g,ne/a);P.speed=Z(Qe(P.speed,Math.exp(-2*p*G*o)),de,G*G*o);const le=Z(me,ze(Te(Z(P.at,P.speed,o),me)),I);P.speed=Qe(Te(le,P.at),1/o),P.at=le}P.root=g,P.tip=H;let N=ze(Te(P.at,g));const z=Qe(L,1/I),J=z[0]*N[0]+z[1]*N[1]+z[2]*N[2];if(J<_){const ne=ze(Z(N,z,-J));N=Z(Qe(z,_),ne,Math.sqrt(1-_*_)),P.at=Z(g,N,I)}const Q=ct(Ea(z,N),E);f.turns[T]=ct(sn(w.turn),Q),w={turn:Q,at:g},R=y})})}}const Zh=.5*(Math.sqrt(3)-1),Ti=(3-Math.sqrt(3))/6,jh=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];function qh(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function dg(e){const t=qh(e),n=new Uint8Array(512),i=Array.from({length:256},(r,a)=>a);for(let r=255;r>0;r--){const a=Math.floor(t()*(r+1));[i[r],i[a]]=[i[a],i[r]]}for(let r=0;r<512;r++)n[r]=i[r&255];return(r,a)=>{const o=(r+a)*Zh,s=Math.floor(r+o),c=Math.floor(a+o),l=(s+c)*Ti,p=r-(s-l),d=a-(c-l),u=p>d?1:0,m=1-u,v=p-u+Ti,_=d-m+Ti,h=p-1+2*Ti,f=d-1+2*Ti,x=s&255,w=c&255;let S=0;for(const[R,T,b,y]of[[p,d,0,0],[v,_,u,m],[h,f,1,1]]){const g=.5-R*R-T*T;if(g>0){const E=jh[n[x+b+n[w+y]]&7];S+=g*g*g*g*(E[0]*R+E[1]*T)}}return 70*S}}function hg(e,t,n,i=5,r=2,a=.5){let o=0,s=1,c=0;for(let l=0;l<i;l++)o+=s*e(t,n),c+=s,s*=a,t*=r,n*=r;return o/c}function pg(e,t,n,i=5){let r=0,a=.5,o=1;for(let s=0;s<i;s++){let c=1-Math.abs(e(t,n));c*=c*o,o=Math.min(1,c*2),r+=c*a,a*=.5,t*=2.03,n*=2.03}return r}const Jh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),mg=(e,t,n)=>{const i=Jh((n-e)/(t-e));return i*i*(3-2*i)},gg=(e,t,n)=>e+(t-e)*n;function _g(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _a;let l=0;for(let p=0;p<e.length;++p){const d=e[p];let u=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(t){let m;if(n)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,p),l+=m}}if(n){let p=0;const d=[];for(let u=0;u<e.length;++u){const m=e[u].index;for(let v=0;v<m.count;++v)d.push(m.getX(v)+p);p+=e[u].attributes.position.count}c.setIndex(d)}for(const p in a){const d=Xo(a[p]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,d)}for(const p in o){const d=o[p][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let u=0;u<d;++u){const m=[];for(let _=0;_<o[p].length;++_)m.push(o[p][_][u]);const v=Xo(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(v)}}return c}function Xo(e){let t,n,i,r=-1,a=0;for(let l=0;l<e.length;++l){const p=e[l];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=p.itemSize),n!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.count*n}const o=new t(a),s=new Pi(o,n,i);let c=0;for(let l=0;l<e.length;++l){const p=e[l];if(p.isInterleavedBufferAttribute){const d=c/n;for(let u=0,m=p.count;u<m;u++)for(let v=0;v<n;v++){const _=p.getComponent(u,v);s.setComponent(u+d,v,_)}}else o.set(p.array,c);c+=p.count*n}return r!==void 0&&(s.gpuType=r),s}function vg(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},i=e.getIndex(),r=e.getAttribute("position"),a=i?i.count:r.count;let o=0;const s=Object.keys(e.attributes),c={},l={},p=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let x=0,w=s.length;x<w;x++){const S=s[x],R=e.attributes[S];c[S]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);const T=e.morphAttributes[S];T&&(l[S]||(l[S]=[]),T.forEach((b,y)=>{const g=new b.array.constructor(b.count*b.itemSize);l[S][y]=new b.constructor(g,b.itemSize,b.normalized)}))}const m=t*.5,v=Math.log10(1/t),_=Math.pow(10,v),h=m*_;for(let x=0;x<a;x++){const w=i?i.getX(x):x;let S="";for(let R=0,T=s.length;R<T;R++){const b=s[R],y=e.getAttribute(b),g=y.itemSize;for(let E=0;E<g;E++)S+=`${~~(y[d[E]](w)*_+h)},`}if(S in n)p.push(n[S]);else{for(let R=0,T=s.length;R<T;R++){const b=s[R],y=e.getAttribute(b),g=e.morphAttributes[b],E=y.itemSize,L=c[b],I=l[b];for(let H=0;H<E;H++){const F=d[H],G=u[H];if(L[G](o,y[F](w)),g)for(let P=0,N=g.length;P<N;P++)I[P][G](o,g[P][F](w))}}n[S]=o,p.push(o),o++}}const f=e.clone();for(const x in e.attributes){const w=c[x];if(f.setAttribute(x,new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)),x in l)for(let S=0;S<l[x].length;S++){const R=l[x][S];f.morphAttributes[x][S]=new R.constructor(R.array.slice(0,o*R.itemSize),R.itemSize,R.normalized)}}return f.setIndex(p),f}function Eg(e,t){if(t===sf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===vo||t===lf){let n=e.getIndex();if(n===null){const o=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)o.push(c);e.setIndex(o),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=n.count-2,r=[];if(t===vo)for(let o=1;o<=i;o++)r.push(n.getX(0)),r.push(n.getX(o)),r.push(n.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(n.getX(o)),r.push(n.getX(o+1)),r.push(n.getX(o+2))):(r.push(n.getX(o+2)),r.push(n.getX(o+1)),r.push(n.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=e.clone();return a.setIndex(r),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}new nt;new Dt;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye(0,1,0);new ye;new ye;new ye(0,0,1);new ye;new ye;new ye;new ye(0,0,1);var Qh=Object.defineProperty,Yo=Object.getOwnPropertySymbols,ep=Object.prototype.hasOwnProperty,tp=Object.prototype.propertyIsEnumerable,Ko=(e,t,n)=>t in e?Qh(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,$o=(e,t)=>{for(var n in t||(t={}))ep.call(t,n)&&Ko(e,n,t[n]);if(Yo)for(var n of Yo(t))tp.call(t,n)&&Ko(e,n,t[n]);return e},Xn=(e,t,n)=>new Promise((i,r)=>{var a=c=>{try{s(n.next(c))}catch(l){r(l)}},o=c=>{try{s(n.throw(c))}catch(l){r(l)}},s=c=>c.done?i(c.value):Promise.resolve(c.value).then(a,o);s((n=n.apply(e,t)).next())}),np={"":3e3,srgb:3001};function ip(e,t){parseInt(Fi,10)>=152?e.colorSpace=t:e.encoding=np[t]}var rp=class{get pending(){return Promise.all(this._pendings)}constructor(e,t){this._parser=e,this._materialParams=t,this._pendings=[]}assignPrimitive(e,t){t!=null&&(this._materialParams[e]=t)}assignColor(e,t,n){if(t!=null){const i=new nt().fromArray(t);n&&i.convertSRGBToLinear(),this._materialParams[e]=i}}assignTexture(e,t,n){return Xn(this,null,function*(){const i=Xn(this,null,function*(){if(t!=null){const r=yield this._parser.assignTexture(this._materialParams,e,t);if(r==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}n&&ip(r,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(e,t,n){return Xn(this,null,function*(){return this.assignTexture(e,t!=null?{index:t}:void 0,n)})}},ap=`// #define PHONG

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

}`,op=`// #define PHONG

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
`,sp={None:"none"},Zo={None:"none",ScreenCoordinates:"screenCoordinates"},lp={3e3:"",3001:"srgb"};function kr(e){return parseInt(Fi,10)>=152?e.colorSpace:lp[e.encoding]}var cp=class extends Nn{constructor(e={}){var t;super({vertexShader:ap,fragmentShader:op}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=Ks,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=sp.None,this._outlineWidthMode=Zo.None,this._isOutline=!1,e.transparentWithZWrite&&(e.depthWrite=!0),delete e.transparentWithZWrite,e.fog=!0,e.lights=!0,e.clipping=!0,this.uniforms=Ys.merge([Ce.common,Ce.normalmap,Ce.emissivemap,Ce.fog,Ce.lights,{litFactor:{value:new nt(1,1,1)},mapUvTransform:{value:new Ze},colorAlpha:{value:1},normalMapUvTransform:{value:new Ze},shadeColorFactor:{value:new nt(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Ze},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Ze},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new nt(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Ze},parametricRimColorFactor:{value:new nt(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Ze},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new nt(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Ze},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Ze},outlineWidthFactor:{value:0},outlineColorFactor:{value:new nt(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Ze},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(t=e.uniforms)!=null?t:{}]),this.setValues(e),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([n,i])=>`${n}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${kr(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${kr(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${kr(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=n=>{const i=parseInt(Fi,10),r=Object.entries($o($o({},this._generateDefines()),this.defines)).filter(([a,o])=>!!o).map(([a,o])=>`#define ${a} ${o}`).join(`
`)+`
`;n.vertexShader=r+n.vertexShader,n.fragmentShader=r+n.fragmentShader,i<154&&(n.fragmentShader=n.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(e){this.uniforms.litFactor.value=e}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get normalMap(){return this.uniforms.normalMap.value}set normalMap(e){this.uniforms.normalMap.value=e}get normalScale(){return this.uniforms.normalScale.value}set normalScale(e){this.uniforms.normalScale.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=e}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(e){this.uniforms.emissiveIntensity.value=e}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(e){this.uniforms.emissiveMap.value=e}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(e){this.uniforms.shadeColorFactor.value=e}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(e){this.uniforms.shadeMultiplyTexture.value=e}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(e){this.uniforms.shadingShiftFactor.value=e}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(e){this.uniforms.shadingShiftTexture.value=e}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(e){this.uniforms.shadingShiftTextureScale.value=e}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(e){this.uniforms.shadingToonyFactor.value=e}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(e){this.uniforms.giEqualizationFactor.value=e}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(e){this.uniforms.matcapFactor.value=e}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(e){this.uniforms.matcapTexture.value=e}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(e){this.uniforms.parametricRimColorFactor.value=e}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(e){this.uniforms.rimMultiplyTexture.value=e}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(e){this.uniforms.rimLightingMixFactor.value=e}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(e){this.uniforms.parametricRimFresnelPowerFactor.value=e}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(e){this.uniforms.parametricRimLiftFactor.value=e}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(e){this.uniforms.outlineWidthMultiplyTexture.value=e}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(e){this.uniforms.outlineWidthFactor.value=e}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(e){this.uniforms.outlineColorFactor.value=e}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(e){this.uniforms.outlineLightingMixFactor.value=e}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(e){this.uniforms.uvAnimationMaskTexture.value=e}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(e){this.uniforms.uvAnimationScrollXOffset.value=e}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(e){this.uniforms.uvAnimationScrollYOffset.value=e}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(e){this.uniforms.uvAnimationRotationPhase.value=e}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(e){this._ignoreVertexColor=e,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(e){this._v0CompatShade=e,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(e){this._debugMode=e,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(e){this._outlineWidthMode=e,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(e){this._isOutline=e,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(e){this._uploadUniformsWorkaround(),this._updateUVAnimation(e)}copy(e){return super.copy(e),this.map=e.map,this.normalMap=e.normalMap,this.emissiveMap=e.emissiveMap,this.shadeMultiplyTexture=e.shadeMultiplyTexture,this.shadingShiftTexture=e.shadingShiftTexture,this.matcapTexture=e.matcapTexture,this.rimMultiplyTexture=e.rimMultiplyTexture,this.outlineWidthMultiplyTexture=e.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=e.uvAnimationMaskTexture,this.normalMapType=e.normalMapType,this.uvAnimationScrollXSpeedFactor=e.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=e.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=e.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=e.ignoreVertexColor,this.v0CompatShade=e.v0CompatShade,this.debugMode=e.debugMode,this.outlineWidthMode=e.outlineWidthMode,this.isOutline=e.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(e){this.uniforms.uvAnimationScrollXOffset.value+=e*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=e*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=e*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){const e=parseInt(Fi,10),t=this.outlineWidthMultiplyTexture!==null,n=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:e,OUTLINE:this._isOutline,MTOON_USE_UV:t||n,MTOON_UVS_VERTEX_ONLY:t&&!n,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===Zo.ScreenCoordinates}}_updateTextureMatrix(e,t){e.value&&(e.value.matrixAutoUpdate&&e.value.updateMatrix(),t.value.copy(e.value.matrix))}},fp=new Set(["1.0","1.0-beta"]),ol=class cr{get name(){return cr.EXTENSION_NAME}constructor(t,n={}){var i,r,a,o;this.parser=t,this.materialType=(i=n.materialType)!=null?i:cp,this.renderOrderOffset=(r=n.renderOrderOffset)!=null?r:0,this.v0CompatShade=(a=n.v0CompatShade)!=null?a:!1,this.debugMode=(o=n.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Xn(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(t){return Xn(this,null,function*(){t.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(t){return this._getMToonExtension(t)?this.materialType:null}extendMaterialParams(t,n){const i=this._getMToonExtension(t);return i?this._extendMaterialParams(i,n):null}loadMesh(t){return Xn(this,null,function*(){var n;const i=this.parser,a=(n=i.json.meshes)==null?void 0:n[t];if(a==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${t}] of glTF but the mesh doesn't exist`);const o=a.primitives,s=yield i.loadMesh(t);if(o.length===1){const c=s,l=o[0].material;l!=null&&this._setupPrimitive(c,l)}else{const c=s;for(let l=0;l<o.length;l++){const p=c.children[l],d=o[l].material;d!=null&&this._setupPrimitive(p,d)}}return s})}_removeUnlitExtensionIfMToonExists(){const i=this.parser.json.materials;i?.map((r,a)=>{var o;this._getMToonExtension(a)&&((o=r.extensions)!=null&&o.KHR_materials_unlit)&&delete r.extensions.KHR_materials_unlit})}_getMToonExtension(t){var n,i;const o=(n=this.parser.json.materials)==null?void 0:n[t];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${t}] of glTF but the material doesn't exist`);return}const s=(i=o.extensions)==null?void 0:i[cr.EXTENSION_NAME];if(s==null)return;const c=s.specVersion;if(!fp.has(c)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${cr.EXTENSION_NAME} specVersion "${c}"`);return}return s}_extendMaterialParams(t,n){return Xn(this,null,function*(){var i;delete n.metalness,delete n.roughness;const r=new rp(this.parser,n);r.assignPrimitive("transparentWithZWrite",t.transparentWithZWrite),r.assignColor("shadeColorFactor",t.shadeColorFactor),r.assignTexture("shadeMultiplyTexture",t.shadeMultiplyTexture,!0),r.assignPrimitive("shadingShiftFactor",t.shadingShiftFactor),r.assignTexture("shadingShiftTexture",t.shadingShiftTexture,!0),r.assignPrimitive("shadingShiftTextureScale",(i=t.shadingShiftTexture)==null?void 0:i.scale),r.assignPrimitive("shadingToonyFactor",t.shadingToonyFactor),r.assignPrimitive("giEqualizationFactor",t.giEqualizationFactor),r.assignColor("matcapFactor",t.matcapFactor),r.assignTexture("matcapTexture",t.matcapTexture,!0),r.assignColor("parametricRimColorFactor",t.parametricRimColorFactor),r.assignTexture("rimMultiplyTexture",t.rimMultiplyTexture,!0),r.assignPrimitive("rimLightingMixFactor",t.rimLightingMixFactor),r.assignPrimitive("parametricRimFresnelPowerFactor",t.parametricRimFresnelPowerFactor),r.assignPrimitive("parametricRimLiftFactor",t.parametricRimLiftFactor),r.assignPrimitive("outlineWidthMode",t.outlineWidthMode),r.assignPrimitive("outlineWidthFactor",t.outlineWidthFactor),r.assignTexture("outlineWidthMultiplyTexture",t.outlineWidthMultiplyTexture,!1),r.assignColor("outlineColorFactor",t.outlineColorFactor),r.assignPrimitive("outlineLightingMixFactor",t.outlineLightingMixFactor),r.assignTexture("uvAnimationMaskTexture",t.uvAnimationMaskTexture,!1),r.assignPrimitive("uvAnimationScrollXSpeedFactor",t.uvAnimationScrollXSpeedFactor),r.assignPrimitive("uvAnimationScrollYSpeedFactor",t.uvAnimationScrollYSpeedFactor),r.assignPrimitive("uvAnimationRotationSpeedFactor",t.uvAnimationRotationSpeedFactor),r.assignPrimitive("v0CompatShade",this.v0CompatShade),r.assignPrimitive("debugMode",this.debugMode),yield r.pending})}_setupPrimitive(t,n){const i=this._getMToonExtension(n);if(i){const r=this._parseRenderOrder(i);t.renderOrder=r+this.renderOrderOffset,this._generateOutline(t),this._addToMaterialSet(t);return}}_shouldGenerateOutline(t){return typeof t.outlineWidthMode=="string"&&t.outlineWidthMode!=="none"&&typeof t.outlineWidthFactor=="number"&&t.outlineWidthFactor>0}_generateOutline(t){const n=t.material;if(!(n instanceof cf)||!this._shouldGenerateOutline(n))return;t.material=[n];const i=n.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=en,t.material.push(i);const r=t.geometry,a=r.index?r.index.count:r.attributes.position.count/3;r.addGroup(0,a,0),r.addGroup(0,a,1)}_addToMaterialSet(t){const n=t.material,i=new Set;Array.isArray(n)?n.forEach(r=>i.add(r)):i.add(n);for(const r of i)this._mToonMaterialSet.add(r)}_parseRenderOrder(t){var n;return(t.transparentWithZWrite?0:19)+((n=t.renderQueueOffsetNumber)!=null?n:0)}};ol.EXTENSION_NAME="VRMC_materials_mtoon";var Sg=ol;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new ye;new Ze;new ye;new ye;new ye;new ye;new cn;new ye;new ye;new cn;new ye;new ye;new cn;new cn;new ye;new ye;const up=[[12.8,118.6,9.6,118.2,5.6,115.4,.46,.06],[12.9,116.2,10.8,114.6,9.4,111.2,.36,.08],[12.2,121,10.2,122,7.8,121.9,.26,.1],[9.9,107.4,10,101.8,7.7,95.2,.6,.3],[4,106.2,4.9,102.2,4.3,98.2,.38,.3],[14.2,99.2,10.2,97.2,5.4,98,.46,.08],[14.2,95.4,11.4,93.8,8,93.9,.36,.08],[8.9,74,8.6,85,6.4,93,.95,.02],[-12.8,118.2,-9.4,117.2,-6.4,113.2,.48,.06],[-12.9,115.4,-11.4,113.2,-10.6,109.4,.34,.08],[-8.6,106.8,-10,100.8,-8.6,93.6,.62,.32],[-2.8,105.6,-2.2,101.6,-3.2,96.4,.4,.3],[-14.2,98,-10.8,96.4,-7,97.4,.44,.08],[-5.2,74,-5.9,84,-5.2,91.2,.86,.02],[-12,74,-12.3,81,-11.4,87,.7,.02],[21,118.4,25,117.2,29.6,112.6,.5,.06],[21,115.4,23.8,113.6,26,109.6,.36,.08],[20,101.4,25,99.2,31.8,100.2,.52,.1],[20,97.6,24.2,95.8,28.8,96.2,.4,.1],[26.4,74,26.2,84,27.8,91.6,.86,.02],[-21,117.6,-24.4,116.4,-28,111.2,.5,.06],[-20,100,-25.6,98,-31,99.4,.5,.1],[-20,96,-23.4,94.4,-27.6,95,.38,.1],[-23.6,74,-24,83,-25.6,89,.78,.02],[-30.4,74,-30.6,81,-30,86.6,.64,.02]],dp=[[12.8,118.6,9.8,118.2,6.6,115.8,.36,.06],[12.9,116,11.2,114.4,10.2,111.8,.28,.08],[-12.8,118,-9.8,117,-7.2,113.8,.38,.06],[9.6,106.8,10.2,103.4,9.4,100,.4,.3],[4.6,105.6,5.2,103,4.6,100.2,.28,.3],[-8.8,106.4,-10,103,-9.6,99.6,.42,.3],[-3.4,105.2,-3,102.6,-3.4,100,.28,.3],[21,118,25,116.8,28.6,112.8,.4,.06],[-21,117.4,-24.4,116.2,-27.4,111.8,.4,.06],[-13.2,97.4,-13.6,93.4,-14.4,88.6,.4,.04],[-8.8,97.4,-9,92,-9.8,85.4,.44,.04],[-4.4,97.4,-4.4,94,-4.9,90.2,.34,.04],[-.6,97.4,-.4,93,-.5,87.4,.38,.04],[3.6,97.4,3.8,94.4,4.2,91,.32,.04],[7.4,97.4,7.7,92.4,8.6,86.2,.44,.04],[12.2,97.4,12.5,93.8,13.2,89.8,.36,.04],[18,97.4,18.2,93,18.8,87.6,.42,.04],[24,97.4,24.2,94,24.6,90,.36,.04],[29.6,97.4,29.6,92.4,29.8,86.4,.44,.04],[-19,97.4,-19.2,93.6,-19.8,89.4,.38,.04],[-25,97.4,-25.2,92.6,-25.8,86.8,.44,.04],[-31,97.4,-31,94,-31.2,90.2,.34,.04],[-15.6,-30,-14.9,30,-14,82,1,0],[-10.4,-30,-9.8,24,-9.2,68,.7,0],[-6,-30,-5.6,30,-4.8,78,1.1,0],[-.8,-30,-1,20,-1.1,61,.66,0],[4.4,-30,4.2,32,3.8,80,1.05,0],[9.6,-30,9.2,24,8.4,70,.76,0],[15.4,-30,14.9,32,13.4,83,1.05,0],[20.6,-30,20.4,24,20,71,.8,0],[26.4,-30,26.2,30,25.8,80,1.05,0],[31.8,-30,31.6,24,31.4,67,.7,0],[-21.4,-30,-21,26,-20.4,72,.8,0],[-27.2,-30,-27,32,-26.4,81,1.1,0],[-32.4,-30,-32.2,22,-32,64,.62,0]],jo=e=>[[.6,.8,4.4,1.9,9.2-e,3.8,.42,.06],[.6,24.6,4,23.8,7.6+e,21.8,.36,.06],[.2,8.4,2.6,9.4,5.4+e,9.6,.28,.1],[14.2+e,4.2,16.4+e,7,16.2,10.2,.32,.45],[17.4,2.8,19.2,6.6,18.2+e,11,.44,.45],[20.6,2.2+e,21.8,6.2,20.6,10,.46,.45],[23.4,3.4,24.2,6.4,22.8+e,9,.32,.45],[20.2,16.4,21,19,19.8,21.6,.26,.5],[33.8+e,2.8,34.8,6,33.6,9.4,.34,.45],[36.2,5,37,8.6,35.8+e,12,.32,.45],[32.8,15.6,33.8,18.8,32.6+e,22.2,.3,.45],[36.4,17.8,37,20.6,36.2,23.4,.26,.45]],qo=e=>[[79.4,41.6,80.6,36.4,83.6+e,31.2,.42,.05],[76.8,42,76.6,37.2,78.2,31.8-e,.4,.05],[73.8,42,72.8,38.6,72.8-e,34.8,.32,.05],[76,3,75.4,7.6,76.8,12.6+e,.38,.06],[47.4,26.6,46.2,30.6,47+e,34.6,.32,.4],[43.2-e,38.6,42,34.6,42.8,30.6,.34,.4],[46.6,5.8,45.2,11,46.4+e,16,.46,.5],[43.8,5.2,42.6,11.4,43.6,17.2-e,.42,.5],[49,8.6,48.4,12,49,15.2,.28,.5],[10.4,27,9.2,32.4,10.2+e,38,.36,.45],[13.8,26,12.8,30.6,13.4,35.8-e,.32,.45],[11.8,5.2,10.4,10.6,11.2+e,16.4,.36,.45]],Qi=34.56,hp={tops:{x:0,y:0,w:1024,h:1024,u:[-Qi,Qi],v:[130,-30]},dress:{x:1024,y:0,w:1024,h:1024,u:[-Qi,Qi],v:[130,-30]},armL:{x:2048,y:0,w:512,h:256,u:[-2,42],v:[0,26]},armR:{x:2048,y:256,w:512,h:256,u:[-2,42],v:[0,26]},legL:{x:2048,y:512,w:512,h:256,u:[0,88],v:[0,44]},legR:{x:2048,y:768,w:512,h:256,u:[0,88],v:[0,44]}},pp={width:2560,height:1024,range:1.2};function mp(){const{width:e,height:t,range:n}=pp,i=new Uint8Array(e*t),r={tops:up,dress:dp,armL:jo(0),armR:jo(1.1),legL:qo(0),legR:qo(1.3)};for(const[a,o]of Object.entries(hp)){const s=o.w/(o.u[1]-o.u[0]),c=o.h/(o.v[1]-o.v[0]);for(const[l,p,d,u,m,v,_,h]of r[a]){const f=[];let w=0;for(let S=0;S<=24;S++){const R=S/24,T=(1-R)*(1-R),b=2*R*(1-R),y=R*R,g=T*l+b*d+y*m,E=T*p+b*u+y*v,L=f[S-1];L&&(w+=Math.hypot(g-L[0],E-L[1])),f.push([g,E,w])}for(let S=0;S<24;S++){const[R,T,b]=f[S],[y,g,E]=f[S+1],L=_+n,I=[Math.min(R,y)-L,Math.max(R,y)+L].map(N=>(N-o.u[0])*s).sort((N,z)=>N-z),H=[Math.min(T,g)-L,Math.max(T,g)+L].map(N=>(N-o.v[0])*c).sort((N,z)=>N-z),F=y-R,G=g-T,P=F*F+G*G||1e-9;for(let N=Math.max(0,Math.floor(H[0]));N<Math.min(o.h,H[1]);N++)for(let z=Math.max(0,Math.floor(I[0]));z<Math.min(o.w,I[1]);z++){const J=o.u[0]+(z+.5)/s,Q=o.v[0]+(N+.5)/c,ne=Math.min(1,Math.max(0,((J-R)*F+(Q-T)*G)/P)),de=Math.hypot(J-R-F*ne,Q-T-G*ne),me=(b+(E-b)*ne)/w,le=_*(me<h?Math.sqrt(Math.max(0,me/h)):Math.max(0,1-(me-h)/(1-h))**.85),V=Math.round(255*Math.min(1,Math.max(0,.5+(le-de-.03)/(2*n)))),O=(o.y+N)*e+o.x+z;V>i[O]&&(i[O]=V)}}}}return{data:i,width:e,height:t}}function Sa(e=""){const t=/^Adorn (metal|gem|pearl|gloss|leather|glow|lens|shade) _KIN/.exec(e);return t?t[1]:/EyeHighlight/i.test(e)?"glint":/EyeIris|\biris|\bpupil/i.test(e)?"iris":/EyeWhite|sclera|\beye(ball|white)?s?\b/i.test(e)?"white":/FaceEyeline|FaceEyelash|FaceBrow|lash|brow/i.test(e)?"line":/FaceMouth|\bmouth|teeth|tongue/i.test(e)?"mouth":/_CLOTH/.test(e)?"cloth":/_Face_\d+_SKIN|^face\b|\bface\b.*skin|skin.*\bface\b/i.test(e)?"face":/_SKIN|^body$|\bskin\b/i.test(e)?"skin":/hairback|scalp/i.test(e)?"scalp":/hair/i.test(e)?"hair":"cloth"}const Jo=`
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
`,gp={skin:`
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
  `},_p=`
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
`,vp=`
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
`,Ep=`
  if ( mzEyesSize.z > 0. ) {
    vec4 eyes = texture2D( mzEyes, gl_FragCoord.xy / mzEyesSize.xy );
    col = mix( col, eyes.rgb / max( eyes.a, 1e-3 ), smoothstep( .3, .9, eyes.a ) * mzEyesSize.z );
  }
`,Sp=`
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
`,Mp=`
  {
    vec3 H = normalize( mzL + mzV );
    float s = max( 0., dot( mzN, H ) );
    col += mzBase * ( smoothstep( .90, .985, s ) * .035 + pow( s, 9. ) * .035 ) * mzLit * mzPower * mzAmount;
  }
`,Tp={metal:`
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
  `,glow:"col = mzBase * 1.10 + .06;"},xp=`
  {
    vec3 base = material.diffuseColor;
    vec3 deep = pow( max( base, vec3( 1e-4 ) ), vec3( 1.55 ) ) * MZ_INK;
    col = deep;
  }
`,Rn={sum:"vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;",rim:"col += rimMix * rim;",line:"col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );",offset:"vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;",bias:"gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic"};let En;function Ap(){if(En)return En;const{data:e,width:t,height:n}=mp();return En=new ff(e,t,n,zs),En.magFilter=Vn,En.minFilter=si,En.generateMipmaps=!0,En.anisotropy=4,En.needsUpdate=!0,En}function Rt(e,t,n){if(!e.includes(t))throw Error("Cinematic shading is not compatible with this MToon version.");return e.replace(t,()=>n)}const Ci=2048;function wp(e,t){const i=[];if(e.scene.traverse(d=>{if(!d.isMesh)return;const u=Sa([d.material].flat()[0]?.name);u!=="hair"&&u!=="cloth"||(d.layers.enable(29),i.push(d))}),!i.length)return()=>{};const r=new In(Ci,Ci,{depthTexture:new ga(Ci,Ci)});r.texture.generateMipmaps=!1;const a=new Js(-.21,.21,.21,-.21,.01,1);a.layers.set(29);const o=new Map,s=new Map;for(const d of i){const u=[d.material].flat()[0];o.has(u)||o.set(u,new Qs({colorWrite:!1,side:hn,map:u.map??null,alphaTest:u.map?u.alphaTest||.5:0}))}const c=new cn().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l=new ye,p=new ye;return t.mzHairMap.value=r.depthTexture,{dispose(){r.dispose();for(const d of o.values())d.dispose()},render(d,u,m,v,_,h){l.set(.39,.656,.647),h&&(h.getWorldPosition(l),l.sub(h.target.getWorldPosition(p)).normalize()),l.addScaledVector(_,1.15).normalize(),a.position.copy(v).addScaledVector(l,.5),a.up.set(0,1,0),a.lookAt(v),a.updateMatrixWorld();const f=d.getRenderTarget(),x=u.background,w=d.shadowMap.autoUpdate,S=d.xr.enabled;for(const R of i)s.set(R,R.material),R.material=o.get([R.material].flat()[0])??R.material;u.background=null,d.shadowMap.autoUpdate=!1,d.xr.enabled=!1,d.setRenderTarget(r),d.clear(),d.render(u,a),d.setRenderTarget(f);for(const[R,T]of s)R.material=T;d.xr.enabled=S,d.shadowMap.autoUpdate=w,u.background=x,t.mzHairMatrix.value.multiplyMatrices(c,a.projectionMatrix).multiply(a.matrixWorldInverse).multiply(m.matrixWorld),t.mzHairReady.value=1}}}function bp(e,t){let i=0,r=!1;if(e.scene.traverse(c=>{if(!c.isMesh)return;const l=Sa([c.material].flat()[0]?.name);["iris","glint","white","line","face"].includes(l)&&c.layers.enable(30),(l==="iris"||l==="line")&&i++,l==="shade"&&(r=!0)}),!i||r)return;const a=new In(4,4,{type:Wi,samples:2}),o=new nt,s=new Dt;return t.mzEyes.value=a.texture,{dispose:()=>a.dispose(),render(c,l,p,d,u){const m=u.dot(Rp.copy(p.position).setFromMatrixPosition(p.matrixWorld).sub(d).normalize()),v=.28*uf.smoothstep(m,.3,.72);if(t.mzEyesSize.value.z=v,!v)return;const _=c.getRenderTarget();_?s.set(_.width,_.height):c.getDrawingBufferSize(s),(a.width!==s.x||a.height!==s.y)&&a.setSize(s.x,s.y),t.mzEyesSize.value.set(s.x,s.y,v);const h=p.layers.mask,f=l.background,x=c.shadowMap.autoUpdate,w=c.getClearAlpha();c.getClearColor(o),p.layers.set(30),l.background=null,c.shadowMap.autoUpdate=!1,c.setClearColor(0,0),c.setRenderTarget(a),c.clear(),t.mzMask.value=1,c.render(l,p),t.mzMask.value=0,c.setRenderTarget(_),c.setClearColor(o,w),c.shadowMap.autoUpdate=x,l.background=f,p.layers.mask=h}}}const Rp=new ye;new ye;new ye;new ye;new ye;function Mg(e){const t={mzHead:{value:new ye},mzUp:{value:new ye(0,1,0)},mzFront:{value:new ye(0,0,1)},mzShadows:{value:1},mzHairMap:{value:null},mzHairMatrix:{value:new cn},mzHairReady:{value:0},mzEyes:{value:null},mzEyesSize:{value:new ye},mzMask:{value:0},mzFolds:{value:Ap()}},n=wp(e,t),i=bp(e,t),r=e.humanoid?.getRawBoneNode?.("head"),a=new Eo;r&&(e.scene.updateMatrixWorld(!0),r.getWorldQuaternion(a).invert());const o=new ye,s=new ye,c=new ye,l=new Eo;let p=!1,d=-1,u;function m(v,_,h){if(!r||p||d===v.info.render.frame&&u===h)return;r.getWorldPosition(o),r.getWorldQuaternion(l).multiply(a),s.set(0,1,0).applyQuaternion(l),c.set(0,0,1).applyQuaternion(l),o.addScaledVector(s,.075).addScaledVector(c,.01);let f;if(_.traverseVisible(w=>{!f&&w.isDirectionalLight&&(f=w)}),n.render){p=!0;try{n.render(v,_,h,o,c,f)}finally{p=!1}}const x=h.matrixWorldInverse;if(t.mzHead.value.copy(o).applyMatrix4(x),t.mzUp.value.copy(s).transformDirection(x),t.mzFront.value.copy(c).transformDirection(x),i){p=!0;try{i.render(v,_,h,o,c)}finally{p=!1}}d=v.info.render.frame,u=h}for(const v of e.materials){if(!v.isMToonMaterial)continue;const _=Sa(v.name),h=Tp[_],f=!!h||["face","skin","hair","scalp","cloth"].includes(_);v.map&&(v.map.anisotropy=8),v.map&&v.alphaTest>0&&!v.transparent&&(_==="scalp"||_==="cloth")&&(v.userData.mzSoft=!0);const x=v.onBeforeCompile,w=v.customProgramCacheKey;v.customProgramCacheKey=()=>w.call(v)+"-mazat-cinematic-"+_,v.onBeforeCompile=(S,R)=>{x.call(v,S,R),Object.assign(S.uniforms,t);let T=S.fragmentShader,b=S.vertexShader;if(f){const g=_==="hair"||_==="scalp",E=_==="face"||_==="skin";T=Rt(T,Rn.sum,_p.replace("MZ_KIND",gp[g?"hair":E?"skin":"cloth"])),T=Rt(T,Rn.rim,h??(_==="hair"?vp:_==="cloth"?Mp:"")+Sp+(_==="hair"?Ep:"")),T=(g?`#define MZ_HAIR
varying vec4 vMzHair;
`:E?`#define MZ_SKIN
`:`#define MZ_CLOTH
varying vec3 vMzFold;
uniform sampler2D mzFolds;
`)+`#define MZ_RIM ${g?".42":E?".20":".22"}
#define MZ_RIM_START ${g?".66":E?".70":".68"}
`+T,T=Rt(T,"// == main procedure",Jo+`
// == main procedure`),E&&(T=Rt(T,"#include <alphatest_fragment>",`float mzWoven = ${_==="skin"?"1. - smoothstep( .78, .985, diffuseColor.a )":"0."};
  #include <alphatest_fragment>`))}else _==="iris"||_==="glint"||_==="line"?T=Rt(T,Rn.sum,_==="iris"?"vec3 col = material.diffuseColor * mix( vec3( .74, .70, .80 ), vec3( 1. ), mzBangs( - vViewPosition ) );":"vec3 col = material.diffuseColor;"):_==="lens"||_==="shade"?T=Rt(T,Rn.sum,"vec3 col = material.diffuseColor;"):T=Rt(T,Rn.sum,"vec3 col = material.diffuseColor * mix( vec3( .66, .60, .74 ), vec3( 1. ), mzBangs( - vViewPosition ) );");f||(T=Rt(T,"// == main procedure",Jo+`
// == main procedure`)),T=`#define MZ_TEXEL ${(1/Ci).toFixed(8)}
`+(_==="face"?`#define MZ_FACE
`:"")+(_==="face"||_==="skin"?`varying vec2 vMzSeam;
`:"")+T,_==="white"&&(T=Rt(T,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  if ( mzMask > .5 ) gl_FragColor.a *= .55;`)),_==="face"&&(T=Rt(T,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  if ( mzMask > .5 ) gl_FragColor = vec4( 0. );`)),_==="scalp"&&(T=Rt(T,"#include <alphatest_fragment>",`#if defined( ALPHA_TO_COVERAGE ) && defined( OUTLINE )
    if ( diffuseColor.a < .96 ) discard;
  #elif defined( ALPHA_TO_COVERAGE )
    diffuseColor.a = smoothstep( .03, .93, diffuseColor.a );
    if ( diffuseColor.a == 0. ) discard;
  #else
    #include <alphatest_fragment>
  #endif`)),v.userData.mzSoft&&(T=Rt(T,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  #ifdef ALPHA_TO_COVERAGE
    gl_FragColor.rgb *= gl_FragColor.a;
  #endif`)),T=Rt(T,Rn.line,xp.replace("MZ_INK",_==="face"||_==="skin"?"vec3( .50, .24, .22 )":_==="hair"||_==="scalp"?"vec3( .30, .24, .32 )":"vec3( .22, .19, .27 )")),b=Rt(b,Rn.offset,`vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal * clamp( - mvPosition.z * .46, .40, 1.7 )${_==="hair"||_==="scalp"?" * 1.6":""};`);const y={hair:.012,scalp:.012,face:.006}[_]??(h?5e-4:.0012);b=Rt(b,Rn.bias,`vec4 mzPushed = projectionMatrix * ( modelViewMatrix * vec4( outlineOffset + transformed, 1.0 ) - vec4( 0., 0., ${y.toFixed(4)}, 0. ) );
    gl_Position.z = mzPushed.z / mzPushed.w * gl_Position.w;`),(_==="hair"||_==="scalp")&&(b=Rt(`attribute vec4 _hair;
varying vec4 vMzHair;
`+b,"#include <begin_vertex>",`#include <begin_vertex>
  vMzHair = _hair;
  #ifdef USE_SKINNING
    vMzHair.xyz = ( skinMatrix * vec4( _hair.xyz, 0. ) ).xyz;
  #endif
  vMzHair.xyz = normalMatrix * vMzHair.xyz;`)),(_==="face"||_==="skin")&&(b=Rt(`attribute vec2 _seam;
varying vec2 vMzSeam;
`+b,"#include <begin_vertex>",`#include <begin_vertex>
  vMzSeam = _seam;`)),(_==="cloth"||h)&&(b=Rt(`attribute vec3 _fold;
varying vec3 vMzFold;
`+b,"#include <begin_vertex>",`#include <begin_vertex>
  vMzFold = _fold;`)),S.fragmentShader=T,S.vertexShader=b},v.needsUpdate=!0}return e.scene.traverse(v=>{if(!v.isMesh)return;const _=v.onBeforeRender;v.onBeforeRender=function(h,f,x,...w){m(h,f,x),_?.call(this,h,f,x,...w)}}),t}function Qo(e,t="utf8"){return new TextDecoder(t).decode(e)}const Cp=new TextEncoder;function yp(e){return Cp.encode(e)}const Lp=1024*8,Up=(()=>{const e=new Uint8Array(4),t=new Uint32Array(e.buffer);return!((t[0]=1)&e[0])})(),zr={int8:globalThis.Int8Array,uint8:globalThis.Uint8Array,int16:globalThis.Int16Array,uint16:globalThis.Uint16Array,int32:globalThis.Int32Array,uint32:globalThis.Uint32Array,uint64:globalThis.BigUint64Array,int64:globalThis.BigInt64Array,float32:globalThis.Float32Array,float64:globalThis.Float64Array};class sl{buffer;byteLength;byteOffset;length;offset;lastWrittenByte;littleEndian;_data;_mark;_marks;constructor(t=Lp,n={}){let i=!1;typeof t=="number"?t=new ArrayBuffer(t):(i=!0,this.lastWrittenByte=t.byteLength);const r=n.offset?n.offset>>>0:0,a=t.byteLength-r;let o=r;(ArrayBuffer.isView(t)||t instanceof sl)&&(t.byteLength!==t.buffer.byteLength&&(o=t.byteOffset+r),t=t.buffer),i?this.lastWrittenByte=a:this.lastWrittenByte=0,this.buffer=t,this.length=a,this.byteLength=a,this.byteOffset=o,this.offset=0,this.littleEndian=!0,this._data=new DataView(this.buffer,o,a),this._mark=0,this._marks=[]}available(t=1){return this.offset+t<=this.length}isLittleEndian(){return this.littleEndian}setLittleEndian(){return this.littleEndian=!0,this}isBigEndian(){return!this.littleEndian}setBigEndian(){return this.littleEndian=!1,this}skip(t=1){return this.offset+=t,this}back(t=1){return this.offset-=t,this}seek(t){return this.offset=t,this}mark(){return this._mark=this.offset,this}reset(){return this.offset=this._mark,this}pushMark(){return this._marks.push(this.offset),this}popMark(){const t=this._marks.pop();if(t===void 0)throw new Error("Mark stack empty");return this.seek(t),this}rewind(){return this.offset=0,this}ensureAvailable(t=1){if(!this.available(t)){const i=(this.offset+t)*2,r=new Uint8Array(i);r.set(new Uint8Array(this.buffer,this.byteOffset,this.byteLength)),this.buffer=r.buffer,this.byteOffset=0,this.length=i,this.byteLength=i,this._data=new DataView(this.buffer)}return this}readBoolean(){return this.readUint8()!==0}readInt8(){return this._data.getInt8(this.offset++)}readUint8(){return this._data.getUint8(this.offset++)}readByte(){return this.readUint8()}readBytes(t=1){return this.readArray(t,"uint8")}readArray(t,n){const i=zr[n].BYTES_PER_ELEMENT*t,r=this.byteOffset+this.offset,a=this.buffer.slice(r,r+i);if(this.littleEndian===Up&&n!=="uint8"&&n!=="int8"){const s=new Uint8Array(this.buffer.slice(r,r+i));s.reverse();const c=new zr[n](s.buffer);return this.offset+=i,c.reverse(),c}const o=new zr[n](a);return this.offset+=i,o}readInt16(){const t=this._data.getInt16(this.offset,this.littleEndian);return this.offset+=2,t}readUint16(){const t=this._data.getUint16(this.offset,this.littleEndian);return this.offset+=2,t}readInt32(){const t=this._data.getInt32(this.offset,this.littleEndian);return this.offset+=4,t}readUint32(){const t=this._data.getUint32(this.offset,this.littleEndian);return this.offset+=4,t}readFloat32(){const t=this._data.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t}readFloat64(){const t=this._data.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t}readBigInt64(){const t=this._data.getBigInt64(this.offset,this.littleEndian);return this.offset+=8,t}readBigUint64(){const t=this._data.getBigUint64(this.offset,this.littleEndian);return this.offset+=8,t}readChar(){return String.fromCharCode(this.readInt8())}readChars(t=1){let n="";for(let i=0;i<t;i++)n+=this.readChar();return n}readUtf8(t=1){return Qo(this.readBytes(t))}decodeText(t=1,n="utf8"){return Qo(this.readBytes(t),n)}writeBoolean(t){return this.writeUint8(t?255:0),this}writeInt8(t){return this.ensureAvailable(1),this._data.setInt8(this.offset++,t),this._updateLastWrittenByte(),this}writeUint8(t){return this.ensureAvailable(1),this._data.setUint8(this.offset++,t),this._updateLastWrittenByte(),this}writeByte(t){return this.writeUint8(t)}writeBytes(t){this.ensureAvailable(t.length);for(let n=0;n<t.length;n++)this._data.setUint8(this.offset++,t[n]);return this._updateLastWrittenByte(),this}writeInt16(t){return this.ensureAvailable(2),this._data.setInt16(this.offset,t,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeUint16(t){return this.ensureAvailable(2),this._data.setUint16(this.offset,t,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeInt32(t){return this.ensureAvailable(4),this._data.setInt32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeUint32(t){return this.ensureAvailable(4),this._data.setUint32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat32(t){return this.ensureAvailable(4),this._data.setFloat32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat64(t){return this.ensureAvailable(8),this._data.setFloat64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigInt64(t){return this.ensureAvailable(8),this._data.setBigInt64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigUint64(t){return this.ensureAvailable(8),this._data.setBigUint64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeChar(t){return this.writeUint8(t.charCodeAt(0))}writeChars(t){for(let n=0;n<t.length;n++)this.writeUint8(t.charCodeAt(n));return this}writeUtf8(t){return this.writeBytes(yp(t))}toArray(){return new Uint8Array(this.buffer,this.byteOffset,this.lastWrittenByte)}getWrittenByteLength(){return this.lastWrittenByte-this.byteOffset}_updateLastWrittenByte(){this.offset>this.lastWrittenByte&&(this.lastWrittenByte=this.offset)}}const ll=[];for(let e=0;e<256;e++){let t=e;for(let n=0;n<8;n++)t&1?t=3988292384^t>>>1:t=t>>>1;ll[e]=t}const es=4294967295;function Pp(e,t,n){let i=e;for(let r=0;r<n;r++)i=ll[(i^t[r])&255]^i>>>8;return i}function Dp(e,t){return(Pp(es,e,t)^es)>>>0}function Ip(e,t){e.writeUint32(Dp(new Uint8Array(e.buffer,e.byteOffset+e.offset-t,t),t))}const Np=new Uint16Array([255]),Op=new Uint8Array(Np.buffer);Op[0];const Fp=new Uint16Array([255]),Bp=new Uint8Array(Fp.buffer);Bp[0];const Hp="tEXt",kp=0;new TextDecoder("latin1");function zp(e){if(cl(e),e.length===0||e.length>79)throw new Error("keyword length must be between 1 and 79")}const Gp=/^[\u0000-\u00FF]*$/;function cl(e){if(!Gp.test(e))throw new Error("invalid latin1 text")}function Tg(e,t,n){zp(t),cl(n);const i=t.length+1+n.length;e.writeUint32(i),e.writeChars(Hp),e.writeChars(t),e.writeByte(kp),e.writeChars(n),Ip(e,i+4)}const At=(e,t,n)=>typeof e=="number"?se(e,t,n):e&&e.map((i,r)=>At(i,t[r],n)),Vp=[[[0,.012,.013,.012],[.4,.019,.023,.018],[1,.03,.036,.029],[2,.046,.055,.045],[3,.062,.075,.061],[4,.08,.097,.079],[5,.1,.121,.099],[6,.123,.147,.122],[7,.149,.175,.147],[8,.176,.2,.17],[8.72,.196,.208,.19],[9.36,.196,.2,.196],[9.72,.188,.192,.2],[10.12,.202,.196,.24],[10.82,.258,.212,.34],[11.42,.294,.224,.392],[11.7,.282,.224,.384],[12,.248,.218,.346],[12.35,.206,.198,.276],[12.75,.168,.172,.212],[13.2,.139,.147,.168],[13.7,.12,.13,.14],[14.5,.104,.114,.116],[15.2,.098,.106,.104],[15.65,.104,.112,.106],[16,.124,.13,.124]],[[0,.013,.015,.013],[.4,.022,.027,.021],[1,.036,.046,.035],[2,.058,.073,.056],[3,.082,.102,.079],[4,.11,.135,.106],[5,.142,.17,.137],[6,.18,.208,.172],[7,.222,.246,.208],[8,.26,.276,.24],[8.72,.282,.286,.258],[9.36,.272,.28,.254],[9.72,.262,.274,.262],[10.12,.286,.28,.32],[10.82,.374,.308,.448],[11.42,.43,.324,.52],[11.7,.42,.326,.512],[12,.374,.316,.462],[12.35,.316,.292,.38],[12.75,.262,.26,.3],[13.2,.218,.228,.24],[13.7,.186,.2,.2],[14.5,.156,.172,.164],[15.2,.136,.15,.14],[15.65,.132,.144,.134],[16,.142,.15,.146]]],Wp=e=>al(At(...Vp,e)),Xp=(e,t)=>.11*Tt(e,11.55,1.25)*Tt(t,5.6,2.1)+.07*Tt(e,11.1,1.3)*Tt(t,1.4,1.9)+.08*Tt(e,8.7,1.5)*Tt(t,2.4,2.4)-.09*Tt(e,9.9,.9)*Tt(t,5,3)+.1*Tt(e,12.7,1.5)*Tt(t,2,2.1)+.05*Tt(e,11.6,2)*Tt(t,8,1.1)-.05*Tt(e,11.7,1.4)*Tt(t,7.1,.9),Yp=[[[.12,.158,.106,.222,.218],[.34,.162,.112,.214,.214],[.6,.138,.102,.178,.168],[.83,.102,.086,.136,.106],[1,.082,.076,.118,.074],[1.16,.073,.067,.085,.084],[1.38,.07,.064,.06,.104],[1.64,.053,.049,.048,.072],[1.85,.046,.042,.045,.051],[2,.046,.042,.052,.057],[2.17,.043,.039,.046,.048],[2.48,.043,.039,.042,.045],[2.78,.053,.05,.047,.046]],[[.12,.214,.13,.31,.3],[.34,.232,.146,.318,.312],[.6,.206,.142,.272,.258],[.83,.152,.122,.205,.17],[1,.12,.106,.178,.112],[1.16,.11,.098,.128,.138],[1.38,.112,.098,.088,.178],[1.64,.086,.078,.072,.128],[1.85,.07,.063,.068,.084],[2,.072,.064,.082,.094],[2.17,.068,.06,.074,.076],[2.48,.067,.06,.066,.068],[2.78,.076,.071,.066,.065]]],Kp=e=>At(...Yp,e),$p=[[[.02,.122,.132,.158,.16],[.2,.092,.098,.12,.124],[.45,.068,.071,.087,.091],[.74,.051,.052,.063,.07],[1,.048,.047,.059,.073],[1.14,.05,.049,.064,.067],[1.34,.045,.045,.06,.056],[1.66,.037,.037,.046,.045],[1.86,.042,.042,.054,.045],[2,.05,.05,.071,.048],[2.2,.044,.044,.06,.043],[2.5,.033,.033,.041,.034],[2.95,.021,.021,.026,.026]],[[.02,.165,.18,.22,.226],[.2,.128,.138,.168,.174],[.45,.096,.101,.124,.131],[.74,.074,.075,.092,.103],[1,.07,.068,.086,.108],[1.14,.072,.07,.096,.1],[1.34,.065,.064,.09,.083],[1.66,.052,.052,.066,.065],[1.86,.058,.058,.078,.064],[2,.07,.07,.101,.067],[2.2,.062,.062,.084,.06],[2.5,.045,.045,.056,.047],[2.95,.028,.028,.034,.034]]],Zp=e=>At(...$p,e),jp=[[[.09,[0,.176],[.08,.174],[.15,.144],[.182,.066],[.188,-.006],[.182,-.078],[.164,-.138],[.1,-.186],[0,-.19]],[.18,[0,.21],[.094,.212],[.196,.184],[.198,.082],[.236,.004],[.216,-.066],[.2,-.142],[.146,-.212],[0,-.206]],[.27,[0,.214],[.1,.224],[.226,.216],[.18,.112],[.24,.004],[.204,-.044],[.193,-.074],[.146,-.186],[0,-.186]],[.355,[0,.198],[.094,.212],[.226,.212],null,[.216,-.012],[.178,-.052],[.17,-.068],[.129,-.158],[0,-.164]],[.435,[0,.166],[.078,.182],[.196,.178],null,[.178,-.014],[.149,-.06],[.141,-.074],[.108,-.14],[0,-.148]],[.52,[0,.13],[.06,.142],[.132,.124],[.12,.054],[.134,-.012],[.121,-.06],[.113,-.073],[.088,-.128],[0,-.136]],[.64,[0,.1],[.046,.107],[.084,.084],[.09,.034],[.104,-.01],[.096,-.049],[.089,-.062],[.071,-.114],[0,-.123]],[.77,[0,.081],[.041,.087],[.071,.067],[.08,.026],[.092,-.012],[.085,-.048],[.078,-.06],[.062,-.106],[0,-.115]],[.885,[0,.078],[.041,.091],[.072,.072],[.076,.024],[.078,-.022],[.072,-.066],[.064,-.077],[.052,-.114],[0,-.123]],[.96,[0,.05],[.03,.057],[.05,.043],[.053,.006],[.052,-.04],[.046,-.083],[.038,-.086],[.03,-.108],[0,-.115]]],[[.07,[0,.172],[.08,.17],[.158,.142],[.196,.068],[.208,-.01],[.202,-.092],[.186,-.162],[.114,-.216],[0,-.21]],[.165,[0,.182],[.09,.19],[.196,.166],[.206,.086],[.25,.008],[.228,-.074],[.214,-.16],[.152,-.25],[0,-.22]],[.265,[0,.174],[.09,.188],[.216,.17],[.186,.106],[.236,.028],[.202,-.042],[.192,-.078],[.142,-.206],[0,-.192]],[.335,[0,.162],[.082,.18],[.212,.156],null,[.216,.02],[.18,-.054],[.17,-.074],[.126,-.176],[0,-.172]],[.405,[0,.146],[.07,.165],[.186,.136],null,[.184,.014],[.157,-.062],[.148,-.078],[.112,-.156],[0,-.158]],[.48,[0,.128],[.056,.146],[.136,.112],[.116,.064],[.148,.01],[.134,-.06],[.126,-.074],[.096,-.142],[0,-.148]],[.62,[0,.102],[.044,.12],[.088,.086],[.082,.042],[.118,0],[.108,-.05],[.1,-.063],[.077,-.124],[0,-.133]],[.765,[0,.082],[.039,.099],[.072,.068],[.073,.028],[.098,-.012],[.092,-.054],[.084,-.066],[.066,-.112],[0,-.121]],[.88,[0,.07],[.042,.092],[.071,.068],[.07,.022],[.077,-.028],[.073,-.076],[.064,-.087],[.053,-.126],[0,-.137]],[.955,[0,.028],[.026,.038],[.045,.026],[.048,-.006],[.049,-.05],[.044,-.1],[.036,-.1],[.029,-.128],[0,-.137]]]],fl=e=>At(...jp,e),Ma={cute:{label:"Cute",lids:[[-58,10],[-45,33],[-17,46],[17,40],[44,19],[58,-10],[45,-30],[16,-42],[-17,-40],[-46,-19]],rest:{surprised:.45,happy:.55},eye:1.14,dome:.03,ledge:-.016,jaw:-.006,fangs:.55,gaze:{iris:.82,slit:.27,tall:.5,white:"#fbf5ee",light:1.2},pose:{neck:[-3,-1,1,2],head:-9,tilt:7,look:1.15,raise:0,open:0,tail:1.25,lift:12,breath:1.1}},fierce:{label:"Fierce",lids:[[-61,20],[-46,29],[-17,23],[17,8],[43,-8],[58,-19],[44,-25],[16,-27],[-17,-20],[-46,-2]],rest:{angry:.95},eye:.98,dome:-.036,ledge:.022,jaw:.02,fangs:1.35,gaze:{iris:.64,slit:.085,tall:.56,white:"#f1dfc6",light:.8},pose:{neck:[17,13,-2,-7],head:-23,tilt:0,look:.75,raise:9,open:.05,tail:1.2,lift:4,breath:1.7}},evil:{label:"Evil",lids:[[-63,27],[-47,31],[-17,19],[17,2],[43,-13],[60,-23],[44,-26],[16,-21],[-17,-8],[-47,10]],rest:{angry:.85,happy:.7},eye:.94,dome:-.046,ledge:.018,jaw:-.004,fangs:1.55,gaze:{iris:.6,slit:.05,tall:.6,white:"#251726",light:.45},pose:{neck:[27,12,-12,-17],head:-7,tilt:-5,look:.6,raise:14,open:-.03,tail:.8,lift:-2,breath:.8}},aloof:{label:"Aloof",lids:[[-61,13],[-46,18],[-17,19],[17,12],[43,-1],[58,-15],[44,-23],[16,-29],[-17,-24],[-46,-7]],rest:{surprised:.5,sad:.12},eye:.98,dome:.004,ledge:-.006,jaw:-.013,fangs:.75,gaze:{iris:.7,slit:.1,tall:.6,white:"#f6f3f4",light:.9},pose:{neck:[-13,-7,-1,6],head:-7,tilt:2,turn:9,look:.6,raise:3,open:-.04,tail:.5,lift:0,breath:.7}},bored:{label:"Bored",lids:[[-59,-15],[-46,-4],[-17,6],[17,11],[43,7],[57,-10],[44,-26],[16,-38],[-17,-38],[-46,-27]],rest:{sad:1},eye:1.04,dome:-.008,ledge:.008,jaw:.024,fangs:.85,gaze:{iris:.74,slit:.2,tall:.44,white:"#f0e8dc",light:.55},pose:{neck:[16,15,6,0],head:-31,tilt:3,look:.45,raise:-15,open:.02,tail:.32,lift:-8,breath:.9,yawn:!0}},intense:{label:"Intense",lids:[[-60,17],[-46,32],[-17,33],[17,17],[43,-2],[58,-17],[44,-21],[16,-25],[-17,-19],[-46,-3]],rest:{angry:.5},eye:1.04,dome:-.028,ledge:.016,jaw:.004,fangs:1.05,gaze:{iris:.5,slit:.06,tall:.3,white:"#fbf4e8",light:.75},pose:{neck:[10,14,1,-9],head:-21,tilt:0,look:.14,raise:5,open:0,tail:.42,lift:6,breath:.5}}},qp={lids:[[-60,16],[-46,31],[-17,38],[17,27],[43,5],[58,-14],[44,-24],[16,-32],[-17,-28],[-46,-9]],rest:{},eye:1,dome:0,ledge:0,jaw:0,fangs:1,gaze:Ma.fierce.gaze,pose:{neck:[0,0,0,0],head:0,tilt:0,look:1,raise:0,open:0,tail:1,lift:0,breath:1}},ci=(e,t)=>e<t?e*1048576+t:t*1048576+e;function ts(e){const t=new Int32Array(e.length+1);return e.forEach((n,i)=>t[i+1]=t[i]+n.length),{start:t,index:Int32Array.from(e.flat())}}function ns({size:e,data:t,start:n,index:i,sharp:r=new Map}){const a=t.length/e,o=n.length-1,s=i.length,c=new Map,l=[],p=[],d=new Int32Array(s),u=new Int32Array(s);for(let y=0;y<o;y++)for(let g=n[y];g<n[y+1];g++){const E=g+1<n[y+1]?g+1:n[y];u[E]=g;const L=i[g],I=i[E],H=ci(L,I);let F=c.get(H);if(F===void 0)c.set(H,F=l.length/2),l.push(L,I),p.push(y,-1);else if(p[2*F+1]<0)p[2*F+1]=y;else throw Error("An edge of the cage has more than two faces");d[g]=F}const m=l.length/2,v=new Float32Array((a+m+o)*e),_=new Map;for(let y=0;y<o;y++){const g=(a+m+y)*e,E=n[y+1]-n[y];for(let L=n[y];L<n[y+1];L++)for(let I=0,H=i[L]*e;I<e;I++)v[g+I]+=t[H+I]/E}const h=new Uint8Array(a),f=new Uint8Array(a),x=new Uint8Array(a),w=new Float32Array(a),S=new Float32Array(a*e),R=new Float32Array(a*e);for(let y=0;y<m;y++){const g=l[2*y],E=l[2*y+1],L=p[2*y],I=p[2*y+1],H=I<0?9:r.get(ci(g,E))??0,F=Math.min(1,H),G=(a+y)*e;f[g]++,f[E]++,H>0&&(x[g]++,x[E]++,w[g]+=H,w[E]+=H,H>1&&I>=0&&_.set(ci(g,a+y),H-1).set(ci(E,a+y),H-1));for(let P=0;P<e;P++){const N=t[g*e+P],z=t[E*e+P],J=(N+z)/2,Q=I<0?J:(N+z+v[(a+m+L)*e+P]+v[(a+m+I)*e+P])/4;v[G+P]=Q+(J-Q)*F,R[g*e+P]+=2*J,R[E*e+P]+=2*J,H>0&&(S[g*e+P]+=z,S[E*e+P]+=N)}}for(let y=0;y<o;y++)for(let g=n[y];g<n[y+1];g++){const E=i[g];h[E]++;for(let L=0;L<e;L++)R[E*e+L]+=v[(a+m+y)*e+L]}for(let y=0;y<a;y++){const g=f[y];if(!g)continue;const E=x[y]>2||x[y]===2&&h[y]===1,L=x[y]<2?0:Math.min(1,w[y]/x[y]);for(let I=0;I<e;I++){const H=y*e+I,F=t[H],G=h[y]===g?(R[H]/g+(g-3)*F)/g:F,P=E?F:.75*F+S[H]/8;v[H]=G+(P-G)*L}}const T=new Int32Array(4*s),b=new Int32Array(s+1);for(let y=0;y<o;y++)for(let g=n[y];g<n[y+1];g++)b[g+1]=4*(g+1),T.set([i[g],a+d[g],a+m+y,a+d[u[g]]],4*g);return{size:e,data:v,start:b,index:T,sharp:_}}const la=e=>6/(4+2*Math.cos(2*Math.PI/e)),{sin:is,cos:Jp,PI:Qp}=Math,qt=8,em=la(2*qt);function Xi({k:e,line:t,adult:n}){const i=e.bulk,r=Wp(n),a=c=>{const[l,p,d]=r(c),u=c<8?se(i**.55,i**.9,c/8):c<12?i:se(i,i**.6*e.head**.35,k(c,12,15));return[l*u,p*u,d*u]},o=c=>{const l=t.at(c),p=t.along(c),d=[0,p[2],-p[1]],[u,m,v]=a(c);return(_,h=em)=>{const f=_*Qp/qt,x=Jp(f),w=is(f),S=x>0?x*m*(1+.05*x**8):x*v,R=w*u*(x<0?1+.07*is(2*f)**2:1);return n&&(h*=1+n*Xp(c,_)),Z([R*h,l[1],l[2]],d,S*h)}};return{half:o,thick:a,skin:(c,l,p=0)=>{const d=o(c)(l,1),u=ze(Te(d,t.at(c)));return{at:Z(d,u,-p),out:u,along:t.along(c)}}}}const{sin:xi,cos:Ai,PI:tm}=Math,Sn=e=>e*tm/180,ul={neck:[.62,1.5,.52,1.42],tail:[.6,1.45,.56,1.36],wings:[.66,1.32,.5,1.52],bulk:[.8,1.32,1.2,1],legs:[.76,1.28,.7,1.06],head:[.8,1.45,1.72,1],snout:[.7,1.35,.6,.96],eyes:[.78,1.42,1.26,.62],horns:[.5,1.5,.26,1.08],spikes:[.45,1.8,.4,1.25]},nm=Object.keys(ul),im=[.5,2.2],xg={hatchling:0,young:.5,grown:1},wi=[.17,.6,1.5],rm={wyvern:{size:1.45,wings:1.34,tail:1.95,back:1.42,second:.6}},rs={straight:(e,t,n)=>[e,t,n],hooked(e,t,n,i){const r=k(n,.83,1);return i?[e*(1-.2*r),t+.008*r,n-.045*r]:[e*(1-.26*r),t+.034*Tt(n,.76,.27)*k(t,-.03,.06)-.052*r**1.4,n+.03*r]},broad(e,t,n,i){const r=k(n,.48,.8);return[e*(1+.46*r),i?t-.012*r:t*(1-.14*r*k(t,0,.05)),n-.035*k(n,.9,1)]},upturned(e,t,n){return[e*(1-.05*k(n,.5,.8)),t-.026*Tt(n,.65,.2)*k(t,0,.07)+.04*k(n,.72,.96),n-.01*k(n,.9,1)]}},Ht=8,Yi=4,dl=Ht+1,as=dl+1,oi=dl+2,yi=oi+Yi+1;function am({kind:e="wyvern",shape:t={},parts:n={},character:i,size:r=0,legendary:a=!1}={},o=1){const s=qe(1-2*o),c=qe(2*o-1),l=(U,ie)=>At(U,ie,c),p=Ma[i]??qp,d=p.pose.neck.reduce((U,ie)=>U+ie),u=d>0?l(1,.6):1,m={...p.pose,neck:p.pose.neck.map(U=>U*u),head:p.pose.head+(1-u)*d},v={...p,pose:m,dome:p.dome*l(1,.7)+.03*s,ledge:p.ledge-.05*s},_={},h=(U,[ie,oe])=>(U=qe((U??0)/100,-1,1),U<0?ie**-U:oe**U);for(const[U,ie]of Object.entries(ul))_[U]=h(t[U],ie)**se(.62,1,o)*ie[2]**s*ie[3]**c;_.eyes=qe(_.eyes*v.eye,l(.72,.46),l(1.6,1));const f=a&&rm[e],x=se(.5,1,o);if(f)for(const U of["wings","tail"])_[U]*=f[U]**x;const w=h(r,im)*(f?f.size**x:1)*wi[1]*(wi[0]/wi[1])**s*(wi[2]/wi[1])**c,S=_.bulk,R=S**.75,[T,b,y]=[l(.19,.24),l(.085,.12),_.legs],g={hip:[l(.21,.29)*S,b+l(.955,.98)*y,-.27],knee:[T+l(.17,.23)*S,b+l(.665,.655)*y,-.27+l(.36,.42)*y],heel:[T+l(.15,.19)*S,b+l(.3,.335)*y,-.27+l(.03,0)*y],ball:[T+l(.16,.2)*S,b,-.27+l(.255,.275)*y]},E=se(l(.39,.52),.29,s)*(f?f.back**x:1),L=[0,g.hip[1]+l(.07,.09),l(-.24,-.26)],I=Z(L,[0,l(.075,.13),E]),H=Z(I,[0,l(.105,.16),E]),F=[Z(H,[0,l(.14,.26),l(.27,.3)])];for(const[U,ie]of l([[.17,.2],[.23,.1],[.225,.055],[.14,.14]],[[.2,.2],[.25,.09],[.24,.015],[.16,.09]]))F.push(Z(F.at(-1),[0,U*_.neck,ie*_.neck]));const G=F.pop(),P=[Z(L,[0,l(-.03,-.06),l(-.32,-.42)])];l([[.34,-8],[.34,-10],[.33,-9],[.32,-6],[.31,-2],[.3,3],[.28,8],[.27,12]],[[.34,-15],[.34,-17],[.33,-14],[.32,-8],[.31,-1],[.3,6],[.28,12],[.27,16]]).forEach(([U,ie])=>P.push(Z(P.at(-1),[0,xi(Sn(ie)),-Ai(Sn(ie))],U*_.tail)));const N=Sn(-15),z=[0,xi(N),Ai(N)],J=[0,Ai(N),-xi(N)],Q=.86*_.head,ne=rs[n.snout]??rs.straight,de={at:G,front:z,up:J,size:Q,place(U,ie,oe,xe=!1){return[U,ie,oe]=ne(U,ie,oe,xe),Z(Z(Z(G,[U*Q,0,0]),J,ie*Q),z,(oe>.5?.5+(oe-.5)*_.snout:oe)*Q)},inverse(U,ie,oe){const xe=Te([U,ie,oe],G),Ee=nn(xe,z)/Q;return[U/Q,nn(xe,J)/Q,Ee>.5?.5+(Ee-.5)/_.snout:Ee]}},me=Kt([...P.toReversed(),L,I,H,...F,G,Z(G,z,.3*Q)]),le=1.25*_.wings,V=Z(H,[l(.225,.33)*S,l(.165,.225)*S,.05]),O=V[1]*h(t.wings,[.95,1.1])*(f?1.05:1),B=Z(V,ze([.8,.28,-.55]),se(.56,.32,s)*O),q=Z(B,ze([.75,.22,.52]),se(.98,.54,s)*O),ce=[{length:2.2,way:[.955,.07,-.285],arch:.075,slim:[1,0]},{length:2.05,way:[.79,.02,-.61],arch:.065,slim:[1,0]},{length:1.8,way:[.5,-.03,-.865],arch:.055,slim:[.96,3]},{length:1.5,way:[.13,-.075,-.99],arch:.045,slim:[.88,7]}].map(({length:U,way:ie,arch:oe,slim:[xe,Ee]})=>{const fe=U*le*(f?xe:1),pe=Gi(ze(ie),[0,1,0],f?Sn(-Ee):0),Fe=fn([-pe[2],0,pe[0]],pe);return{length:fe,at:Re=>Z(Z(Z(q,pe,.03+(fe-.03)*Re),Fe,-4*oe*fe*Re*(1-Re)*-1),[0,1,0],.16*fe*Re*(1-Re)),way:pe,ahead:Fe}});ce.forEach((U,ie)=>U.name="Finger"+(ie+1));const ee=ze([.42,.34,.84]),we=[{name:"",bone:"chest",base:Z(H,[.08*S,.13*S,.06]),shoulder:V,elbow:B,wrist:q,thumb:ee,ribs:ce,limb:R,span:le,flank:[[11.35,1.75],[f?9.9:9.75,2.3]]}],{skin:Ue,thick:D}=Xi({k:_,line:me,adult:c});if(f){const U=f.second*x**.5,ie=Ue(8.85,1.25,.06),oe=Ee=>Gi(Ee,[0,1,0],Sn(30)),xe=Ee=>Z(ie.at,oe(Te(Ee,V)),U);we.push({name:"Back",bone:"hips",base:tt(me.at(8.85),ie.at,.45),shoulder:ie.at,elbow:xe(B),wrist:xe(q),thumb:oe(ee),limb:R*U,span:le*U,ribs:ce.map(Ee=>({...Ee,length:Ee.length*U,at:fe=>xe(Ee.at(fe)),way:oe(Ee.way),ahead:oe(Ee.ahead)})),flank:[[8.65,1.25],[6.4,1.7]],put:xe,way:oe})}for(const U of we){const[ie,oe]=U.flank[1],xe=Ue(ie,oe,.02).at,Ee=U.ribs[3].at(.995);U.web={tip:Ee,tail:xe,middle:tt(Ee,xe,.5),bone:Zn(ie).reduce((fe,pe)=>pe[1]>fe[1]?pe:fe)[0]}}const Ne={at:de.place(...l([.092,.092,.382],[.13,.086,.372])),radius:.098*Q*_.eyes,gaze:ze(Z(Z(Qe([1,0,0],xi(Sn(56))),z,Ai(Sn(56))),J,.04))},be=[],ge=(U,ie,oe,xe,Ee=[1,0,0])=>{const fe=ze(Te(xe,oe)),pe=fn(Ee,fe);be.push({name:U,parent:ie,at:oe,tip:xe,axes:[pe,fe,St(pe,fe)]})};ge("root",null,[0,0,0],[0,0,.5]),ge("hips","root",L,I),ge("spine","hips",I,H),ge("chest","spine",H,F[0]),F.forEach((U,ie)=>ge("neck"+(ie+1),ie?"neck"+ie:"chest",U,F[ie+1]??G)),ge("head","neck"+Yi,G,de.place(0,.02,.6));const ae=de.place(0,l(-.05,-.06),l(.15,.13));ge("jaw","head",ae,de.place(0,-.1,.9,!0));for(let U=0;U<3;U++)ge("tongue"+(U+1),U?"tongue"+U:"jaw",de.place(0,-.085,.3+.2*U,!0),de.place(0,-.085,.5+.2*U,!0));for(let U=0;U<Ht;U++)ge("tail"+(U+1),U?"tail"+U:"hips",P[U],P[U+1]);const ve=(U,ie,oe,xe,Ee,fe)=>{ge("left"+U,fe?ie:"left"+ie,oe,xe,Ee);const{axes:pe}=be.at(-1);be.push({name:"right"+U,parent:fe?ie:"right"+ie,at:Jt(oe),tip:Jt(xe),axes:[Qe(Jt(pe[0]),-1),Jt(pe[1]),Jt(pe[2])]})};ve("Eye","head",Ne.at,Z(Ne.at,Ne.gaze,.1),J,!0),ve("UpperLeg","hips",g.hip,g.knee,[1,0,0],!0),ve("LowerLeg","UpperLeg",g.knee,g.heel),ve("Foot","LowerLeg",g.heel,g.ball),ve("Toes","Foot",g.ball,Z(g.ball,[0,-.02,.2]));const ue=(.75+.25*R)*se(l(1,1.42),1.15,s),Le=[{name:"OuterToe",from:[.05,-.012,.055],angle:27,length:.23},{name:"MiddleToe",from:[0,-.008,.075],angle:2,length:.27},{name:"InnerToe",from:[-.05,-.012,.055],angle:-23,length:.225},{name:"BackToe",from:[-.004,0,-.045],angle:184,length:.15}].map(U=>{const ie=[xi(Sn(U.angle)),0,Ai(Sn(U.angle))],oe=Z(g.ball,U.from,ue),xe=U.length*ue,Ee=Z(Z(oe,ie,.46*xe),[0,.012*ue-.02,0]),fe=Z(Z(oe,ie,xe),[0,.028-oe[1],0]),pe=[ie[2],0,-ie[0]];return ve(U.name+"1","Toes",oe,Ee,pe),ve(U.name+"2",U.name+"1",Ee,fe,pe),{...U,at:oe,middle:Ee,tip:fe,way:ie,across:pe}}),Xe=[0,1,0];for(const{name:U,bone:ie,base:oe,shoulder:xe,elbow:Ee,wrist:fe,ribs:pe,thumb:Fe,limb:De,web:Re}of we){ve(U+"Shoulder",ie,oe,xe,Xe,!0),ve(U+"UpperArm",U+"Shoulder",xe,Ee,Xe),ve(U+"LowerArm",U+"UpperArm",Ee,fe,Xe),ve(U+"Web",U+"UpperArm",Ee,Re.middle,Xe),ve(U+"Hand",U+"LowerArm",fe,Z(fe,pe[1].way,.15),Xe),ve(U+"Thumb",U+"Hand",fe,Z(fe,Fe,.3*De),Xe);for(const Ve of pe)[0,.36,.7].forEach((W,_e)=>ve(U+Ve.name+"ABC"[_e],U+(_e?Ve.name+"ABC"[_e-1]:"Hand"),Ve.at(W),Ve.at([.36,.7,1][_e]),Xe))}const Be=Te(B,V),A=Te(q,B),M={shoulder:V,upper:ze(Be),lower:ze(A),back:ze(St(A,Be)),lengths:[rt(Be),rt(A)],high:l(.043,.066)*R*_.wings**.35},[X,$]=({club:[.14,.27],fan:[.3,.32],blade:[.1,.44],spikes:[.1,.22]}[n.tail]??[0,0]).map(U=>U*_.spikes**.8),j={high:U=>Math.max(1.08*D(U)[2],U<.6?X:0)+.015,beyond:$};return{...Kh(L[1]*w),k:_,face:v,grown:o,child:s,adult:c,scale:w,limb:R,line:me,hips:L,spine:I,chest:H,neck:F,skull:G,tail:P,head:de,jaw:ae,eye:Ne,leg:g,toes:Le,foot:ue,wings:we,arm:M,trail:j,joints:be}}const om=[...Array.from({length:Ht},(e,t)=>["tail"+(Ht-t),t,t+1]),["hips",Ht,as],["spine",as,oi],["chest",oi,oi+1],...Array.from({length:Yi},(e,t)=>["neck"+(t+1),oi+1+t,oi+2+t]),["head",yi,1/0]];function Zn(e){const t=[];for(const[n,i,r]of om){const a=(i?k(e,i-.5,i+.5):1)*(r<1/0?1-k(e,r-.5,r+.5):1);a>0&&t.push([n,a])}return t}function di(e){return t=>{const n=[];return e.forEach(([i,r,a],o)=>{const s=e[o+1],c=(o?k(t,i-a,i+a):1)*(s?1-k(t,s[0]-s[2],s[0]+s[2]):1);c>0&&n.push([r,c])}),n}}const Di=(e,t,n)=>{const i=new Map;for(const[r,a]of[[e,1-n],[t,n]])for(const[o,s]of r)s*a>0&&i.set(o,(i.get(o)??0)+s*a);return[...i]},fr=e=>e.replace(/^(left|right)/,t=>t==="left"?"right":"left"),{sin:jn,cos:Wt,PI:Ii,max:hi,min:Ta}=Math,gr=["under","relief","ink","shade","limb","flesh","open","place"],sm={under:.5,relief:1,ink:0,shade:0,limb:0,flesh:0,open:1,place:0};class lm{points=[];spots=[];faces=[];sharp=[];point(t,n,i={},r=null){return this.points.push({at:t,hold:n,paint:{...sm,...i},morph:r})-1}spot(...t){return this.spots.push(t)-1}face(t,n,i){this.faces.push({v:n,t:i,part:t})}strip(t,n,i,r=0,a=n[0].length-1){for(let o=r;o<a;o++)this.face(t,[n[0][o],n[0][o+1],i[0][o+1],i[0][o]],[n[1][o],n[1][o+1],i[1][o+1],i[1][o]])}}const cm={trunk:["body",.006,.006,.878,.372],tail:["body",.006,.384,.994,.566],leg:["body",.006,.578,.6,.994],arm:["body",.612,.578,.994,.848],toes:["body",.612,.86,.994,.994],pads:["body",.89,.006,.994,.372],head:["head",.008,.008,.992,.62],nose:["head",.008,.64,.22,.992],mouth:["head",.24,.64,.992,.992]},An=e=>{const[,t,n,i,r]=cm[e];return(a,o)=>[se(t,i,a),se(n,r,o)]},fi={trunk:32,leg:20,arm:16};function fm(e,t=!1){const n=new lm,{k:i,limb:r,line:a}=e,o=i.bulk,{half:s,thick:c}=Xi(e),l=[0,.4,1,2,3,4,5,6,6.8,7.45,8,8.4,8.72,9.04,9.36,9.72,10.12,10.5,10.82,11.12,11.42,11.7,12,12.35,12.75,13.2,13.7,14.2,14.7,15.2,15.65,16],p=l.indexOf(8.4),d=l.indexOf(10.82),u=(g,E)=>g>=p&&g<p+3&&E>=3&&E<6,m=(g,E)=>g>=d&&g<d+3&&E>=1&&E<4;let v=0,_;const h=l.map((g,E)=>{const L=s(g),[I,H,F]=c(g),G=tn*Math.sqrt((I*I+((H+F)/2)**2)/2),P=a.at(g);_&&(v+=rt(Te(P,_.o))/((G+_.around)/2)*fi.trunk),_={o:P,around:G};const N=Array.from({length:qt+1},(z,J)=>{const Q=(V,O,B)=>{const q=hi(V-E,E-V-3,0),ce=hi(O-J,J-B,0);return Math.hypot(q,ce)},ne=Q(p,3,6),de=Q(d,1,4);let me=Zn(g);ne<1&&(me=Di(me,[["leftUpperLeg",1]],.26*(1-ne))),de<1&&(me=Di(me,[["leftShoulder",1]],.45*(1-de)));const le=L(J);return n.point(J===0||J===qt?[0,le[1],le[2]]:le,me,{under:J/qt,relief:k(g,0,3),open:k(Ta(ne,de),0,1.1),shade:hi(.5*k(ne,1.2,0)*k(J,4,6),.35*k(de,1.2,0)*k(J,2,4)),place:g/yi})});return{s:g,ids:N,along:v,around:G}}),f=l.indexOf(8),x=(g,E,L)=>{const I=An(g);let H=[0];for(let F=E+1;F<=L;F++)H.push(H.at(-1)+rt(Te(a.at(l[F]),a.at(l[F-1]))));return Array.from({length:L-E+1},(F,G)=>Array.from({length:qt+1},(P,N)=>n.spot(...I(H[G]/H.at(-1),N/qt),N/qt*(fi.trunk/2),h[E+G].along)))},w=(g,E,L)=>{const I=x(g,E,L);for(let H=E;H<L;H++)for(let F=0;F<qt;F++){if(u(H,F)||m(H,F))continue;const[G,P,N,z]=[h[H].ids,h[H+1].ids,I[H-E],I[H-E+1]];n.face(g,[G[F],P[F],P[F+1],G[F+1]],[N[F],z[F],z[F+1],N[F+1]])}};w("tail",0,f),w("trunk",f,h.length-1);const S=(g,E,L)=>{const I=(H,F)=>h[g+H].ids[F];return[...[0,1,2].map(H=>I(H,E)),...[0,1,2].map(H=>I(3,E+H)),...[3,2,1].map(H=>I(H,L)),...[0,1,2].map(H=>I(0,L-H))]},R=la(12),T=(g,E,L,[I,H,F,G],P,N)=>{const z=fn(L,E),J=St(E,z);return Array.from({length:12},(Q,ne)=>{const de=(ne*30-45)*Ii/180,me=Wt(de),le=jn(de);return n.point(Z(Z(g,z,me*(me>0?I:H)*R),J,le*(le>0?F:G)*R),P,typeof N=="function"?N(de,ne):N)})},b=g=>[...g,g[0]],y=(g,E,L,I)=>{const H=An(E);let F=0;const G=L.at(-1).reach,P=L.map((N,z)=>(z&&(F+=(N.reach-L[z-1].reach)/((N.around+L[z-1].around)/2)*I),Array.from({length:13},(J,Q)=>n.spot(...H(N.reach/G,Q/12),Q/12*I,F))));for(let N=1;N<L.length;N++)n.strip(g,[b(L[N-1].ids),P[N-1]],[b(L[N].ids),P[N]])};{const{hip:g,knee:E,heel:L,ball:I}=e.leg,H=r,F=[g,E,L,I],G=di([[-1,"hips",0],[.05,"leftUpperLeg",.34],[1,"leftLowerLeg",.24],[2,"leftFoot",.2],[2.95,"leftToes",.2]]),P=os(F,[0,.34,.3,.2]),z=[{ids:S(p,3,6),reach:0,around:1.05*o}];let J=e.leg.hip,Q=.03;for(const[ae,ve,ue,Le,Xe]of Kp(e.adult)){const{at:Be,way:A}=P(ae),M=k(ae,1,0),X=Gi(A,[0,0,1],.62*k(ae,.5,0)),$=Z(Be,[1,0,0],.035*o*k(ae,.7,.1)),j=se(H,o,.6*M)*(1+.17*k(ae,.5,1.5));Q+=rt(Te($,J)),J=$;const U=T($,X,[1,0,0],[ve*j,ue*j,Le*j,Xe*j],G(ae),ie=>({under:se(.46,.68,k(-Wt(ie),.1,.9))-.1*M*k(Wt(ie),0,1),limb:k(ae,.6,2.3),shade:.4*k(-Wt(ie),.3,1)*k(ae,.6,0),open:k(ae,.02,.4),place:h[p+1].s/yi}));z.push({ids:U,reach:Q,around:tn*((ve+ue)/2+(Le+Xe)/2)*j/2})}y("leg","leg",z,fi.leg);const ne=e.foot,de=z.at(-1).ids,me={under:.42,limb:1,relief:.55,open:0,place:h[p+1].s/yi},le=(ae,ve,ue,Le)=>T([I[0],ae,I[2]+.012*ne],[0,-1,0],[1,0,0],[ve*ne,ve*ne,ue*ne,Le*ne],[["leftToes",1]],me),V=le(I[1]+.02*ne,.08,.086,.064),O=le(.006,.082,.088,.066),B=An("pads"),q=ae=>Array.from({length:13},(ve,ue)=>n.spot(...B(ae,ue/12),ue,ae*6)),[ce,ee,we]=[q(0),q(.3),q(.6)];n.strip("pads",[b(de),ce],[b(V),ee]);const Ue=[[1,1],[1,2],[2,1],[2,2]].map(([ae,ve])=>n.point([I[0]+se(.024,-.024,ae-1)*ne,.004,I[2]+se(-.018,.04,ve-1)*ne],[["leftToes",1]],{...me,under:.9,shade:.4})),D=ss(O,Ue),Ne=D.map((ae,ve)=>ae.map((ue,Le)=>n.spot(...B(.7+.1*Le,.02+.24*ve),Le,ve)));for(let ae=0;ae<3;ae++)for(let ve=0;ve<3;ve++)n.face("pads",[D[ae][ve],D[ae][ve+1],D[ae+1][ve+1],D[ae+1][ve]],[Ne[ae][ve],Ne[ae][ve+1],Ne[ae+1][ve+1],Ne[ae+1][ve]]);const be={3:0,4:1,5:2,10:3},ge=An("toes");for(let ae=0;ae<12;ae++){const ve=(ae+1)%12;if(!(ae in be)){n.face("pads",[V[ae],V[ve],O[ve],O[ae]],[ee[ae],ee[ae+1],we[ae+1],we[ae]]);continue}const ue=e.toes[be[ae]],Le=ue.name==="BackToe",Xe=la(4)*.72*ne,Be=Le?[[.2,.034,.08,.012],[.5,.03,.06,.006],[.82,.027,.052,.004],[1,.017,.042,.008]]:[[.12,.041,.1,.008],[.36,.037,.1,.012],[.58,.034,.076,.006],[.82,.035,.072,.001],[1,.022,.056,.006]];let A=[V[ae],V[ve],O[ve],O[ae]];const M=be[ae]/4,X=U=>Array.from({length:5},(ie,oe)=>n.spot(...ge(M+(.012+.226*U),oe/4),oe*2,U*9));let $=X(0);const j=di([[-1,"leftToes",0],[.05,"left"+ue.name+"1",.12],[.5,"left"+ue.name+"2",.16]]);Be.forEach(([U,ie,oe,xe],Ee)=>{const fe=Z([ue.at[0],0,ue.at[2]],ue.way,U*ue.length),pe=ue.across[0]>0?1:-1,Fe=Qe(ue.across,pe*(Le?-1:1)),De=(oe+xe)/2,Re=(oe-xe)/2,Ve=(Me,Ie)=>{const Se=Z([fe[0],(De+Ie*Re*1.33)*ne,fe[2]],Fe,Me*ie*Xe*1.05);return n.point(Se,j(U),{...me,under:Ie>0?.42:.85,shade:Ie>0?0:.3})},W=[Ve(1,1),Ve(-1,1),Ve(-1,-1),Ve(1,-1)],_e=X(U);for(let Me=0;Me<4;Me++)n.face("toes",[A[Me],A[(Me+1)%4],W[(Me+1)%4],W[Me]],[$[Me],$[Me+1],_e[Me+1],_e[Me]]);if(A=W,$=_e,Ee===Be.length-1){const Me=[[0,0],[0,1],[1,1],[1,0]].map(([Ie,Se])=>n.spot(...ge(M+.004+.006*Ie,.4+.1*Se),Ie,Se));n.face("toes",W,Me)}})}}{const[{shoulder:g,elbow:E,wrist:L,ribs:I}]=e.wings,H=Z(L,ze(tt(I[0].way,I[1].way,.4)),.11*i.wings),F=r*i.wings**.35,G=[g,E,L,H],P=di([[-1,"leftShoulder",0],[.04,"leftUpperArm",.3],[1,"leftLowerArm",.22],[2,"leftHand",.16]]),N=os(G,[0,.3,.22,0]),z=[{ids:S(d,1,4),reach:0,around:.95*o}];let J=g,Q=.06;const ne=ee=>we=>({under:se(.3,.72,k(-Wt(we),-.3,.8)),limb:k(ee,.8,1.95),shade:.3*k(-Wt(we),.2,1)*k(ee,.6,0),open:k(ee,0,.4),relief:se(1,.7,k(ee,.5,2)),place:h[d+1].s/yi});for(const[ee,we,Ue,D,Ne]of Zp(e.adult)){const{at:be,way:ge}=N(ee),ae=se(F,o,.5*k(ee,.5,0));Q+=rt(Te(be,J)),J=be,z.push({ids:T(be,ge,[0,1,0],[we*ae,Ue*ae,D*ae,Ne*ae],P(ee),ne(ee)),reach:Q,around:tn*((we+Ue)/2+(D+Ne)/2)*ae/2})}y("arm","arm",z,fi.arm);const de=z.at(-1).ids,me=Z(N(3).at,N(3).way,.012),le=fn([0,1,0],N(3).way),V=St(N(3).way,le),O=[[1,-1],[1,1],[-1,-1],[-1,1]].map(([ee,we])=>n.point(Z(Z(me,le,.01*ee),V,.012*we),[["leftHand",1]],ne(3)(0))),B=ss(de,O),q=An("pads"),ce=B.map((ee,we)=>ee.map((Ue,D)=>n.spot(...q(.7+.1*D,.78+.07*we),D,we)));for(let ee=0;ee<3;ee++)for(let we=0;we<3;we++)n.face("palm",[B[ee][we],B[ee][we+1],B[ee+1][we+1],B[ee+1][we]],[ce[ee][we],ce[ee][we+1],ce[ee+1][we+1],ce[ee+1][we]])}return dm(n,e,h.at(-1),t),n}function os(e,t){const n=e.slice(1).map((i,r)=>({from:e[r],to:i,way:ze(Te(i,e[r]))}));return i=>{const r=qe(Math.floor(i),0,n.length-1);for(const a of[r,r+1]){const o=t[a]??0;if(!o||!n[a])continue;const s=(i-a+o)/(2*o);if(s<0||s>1)continue;const c=tt(e[a],e[a-1],o),l=tt(e[a],e[a+1],o);return{at:tt(tt(c,e[a],s),tt(e[a],l,s),s),way:ze(tt(n[a-1].way,n[a].way,k(s,0,1)))}}return{at:Z(tt(n[r].from,n[r].to,Ta(1,i-r)),n[r].way,0),way:n[r].way}}}const ss=(e,[t,n,i,r])=>[[e[0],e[1],e[2],e[3]],[e[11],t,n,e[4]],[e[10],i,r,e[5]],[e[9],e[8],e[7],e[6]]],um=[[-58,2],[-46,-8],[-17,-21],[17,-27],[43,-23],[57,-15],[44,-19],[17,-20],[-17,-14],[-46,-1]],hl=[[-60,14],[-46,37],[-17,47],[17,38],[43,15],[58,-12],[44,-28],[16,-38],[-17,-36],[-46,-16]];function xa(e){const{gaze:t}=e.eye,n=fn(e.head.front,t),i=St(t,n),r=i[1]>0?i:Qe(i,-1),a=c=>{const l=c.map(d=>{const[u,m]=d.map(v=>v*Ii/180);return[Math.atan2(jn(m),Wt(m)*jn(u)),Math.acos(Wt(m)*Wt(u))]}).sort((d,u)=>d[0]-u[0]),p=d=>(d%tn+tn)%tn;return d=>{const u=Math.atan2(jn(d),Wt(d)),m=l.findIndex(([h])=>h>u),[v,_]=[l.at(m<0?-1:m-1),l[hi(0,m)]];return se(v[1],_[1],p(u-v[0])/p(_[0]-v[0]))}},[o,s]=[e.face.lids,hl].map(a);return{ahead:n,above:r,calm:o,most:c=>hi(o(c),s(c)),polar:c=>[Math.atan2(nn(c,r),nn(c,n)),Math.acos(qe(nn(c,t)/rt(c),-1,1))]}}function dm(e,t,n,i){const{place:r,size:a}=t.head,{at:o,radius:s,gaze:c}=t.eye,{face:l}=t,{lids:p}=l,d=1+(t.k.eyes-1)*se(1,.45,t.adult),u=fl(t.adult),m=(V,O)=>At(V,O,t.adult),v=e.points.length,{ahead:_,above:h}=xa(t),f=(V,O,B)=>{const q=V*Ii/180,ce=O*Ii/180;return Z(o,Z(Z(Qe(c,Wt(ce)*Wt(q)),_,Wt(ce)*jn(q)),h,jn(ce)),s*B)},x=[[0,0,0,0,0,.02,.1,.14,.14],[0,0,0,0,0,.12,.34,.46,.46],[0,0,0,0,.02,.2,.74,.86,.86]],w=V=>V<=0?[["head",1]]:V>=1?[["jaw",1]]:[["head",1-V],["jaw",V]],S=(V,O)=>({under:[.02,.12,.26,.38,.5,.66,.74,.9,1][O],relief:V<3?.85:.5,ink:0,place:1+V/100}),R=(V,O,[B,q])=>{const ce=k(V,1,2.6)*k(V,7,4.4);return O<2&&(q+=l.dome*[1,.9][O]*ce),O===2&&(B+=l.ledge*ce,q+=.35*l.dome*ce),O>6&&(q-=l.jaw*k(V,0,3)*se(1,.55,k(V,6,10)),B+=O<8?.7*l.jaw*k(V,0,3)*k(V,9,6):0),[B,q]},T=(V,O=0,B=0)=>Z(Z([B*a,0,0],t.head.up,V*a),t.head.front,O*a),b=(V,O)=>{const B={},q=O===2?1:O===1?.45:O===3?.35:0;if(q&&V>=2&&V<=6){const ce=k(V,2.6,5.4);B.angry=Qe(T(se(.012,-.036,ce),.012*ce,-.01*ce),q),B.sad=Qe(T(se(-.026,.024,ce)),q),B.surprised=Qe(T(.024),q)}if(O===5&&V>=3&&(B.angry=T(.012*k(V,3,6),0,.004),B.happy=T(.016*(1-k(V,3,6)),-.012*(1-k(V,3,6)))),O===6&&V>=3&&(B.happy=T(.014*(1-k(V,3,6)),-.012*(1-k(V,3,6)))),O===4&&V>=2&&V<=6&&(B.happy=T(.014)),!Object.keys(B).length)return null;if(y(B),i&&O<3)for(const ce in B)ce!=="rest"&&(B[ce]=Qe(B[ce],.25));return B},y=V=>{const O=Object.entries(l.rest).reduce((B,[q,ce])=>V[q]?Z(B,V[q],ce):B,[0,0,0]);for(const B of["angry","happy","sad","surprised"])V[B]=Z(V[B]??[0,0,0],O,-.7);return V.rest=O,V},g=[n.ids];u.forEach(([V,...O],B)=>{const q=B+1;g.push(O.map((ce,ee)=>{if(!ce)return null;const we=b(q,ee);let Ue=r(...R(q,ee,ce),V,ee>5);if(we&&(Ue=Z(Ue,we.rest)),q>=3&&q<=6&&ee>=2&&ee<=4&&(Ue=Z(Ue,Te(Ue,o),(d-1)*.62)),ee===0||ee===qt?Ue[0]=0:Ue=[Ue[0]*1.02,Ue[1],Ue[2]],q>=3&&(ee===5||ee===6)){const Ne=k(q,2.5,4)*.0032*a;Ue=Z(Z(Ue,t.head.up,ee===5?-Ne:Ne),[1,0,0],ee===5?.5*Ne:-.5*Ne)}const D=q<3?x[q-1][ee]:q===3?x[2][ee]:ee>=6?1:0;return e.point(Ue,w(D),S(q,ee),we)}))});const E=g.length-1,L=An("head"),I=[0,.12,.25,.39,.53,.65,.68,.82,1],H=[0,.06,.15,.25,.36,.47,.58,.7,.82,.92,1];let F=n.along;const G=g.map((V,O)=>(O&&(F+=(u[O-1][0]-(O>1?u[O-2][0]:0))*a*fi.trunk/(1.3*a*se(1,.62,k(O,5,9)))),I.map((B,q)=>e.spot(...L(H[O],B),q/qt*(fi.trunk/2),F)))),P="head";for(let V=0;V<E;V++)for(let O=0;O<qt;O++)V>=3&&V<6&&(O===2||O===3)||V>=3&&O===5||e.face(P,[g[V][O],g[V+1][O],g[V+1][O+1],g[V][O+1]],[G[V][O],G[V+1][O],G[V+1][O+1],G[V][O+1]]);const N=(V,O,B,q)=>{for(let ce=O;ce<B;ce++)e.sharp.push([g[ce][V],g[ce+1][V],q])};N(2,1,7,se(m(2,2.6),.7,t.child)),N(4,1,6,m(1.4,2)),N(4,6,E,m(.5,1.5)),N(7,1,E,1.2),N(1,m(6,5)|0,E,m(.7,1.7)),N(5,3,E,1.6),N(6,3,E,1.6);{const V=[[3,3],[3,2],[4,2],[5,2],[6,2],[6,3],[6,4],[5,4],[4,4],[3,4]],O=V.map(([j,U])=>g[j][U]),B=V.map(([j,U])=>[H[j],I[U]]),q=[(H[3]+H[6])/2,I[3]],ce=j=>j>=1&&j<=4,ee=j=>j===0||j===5,we=(j,U)=>({under:ce(j)?.12:.42,relief:0,ink:U,shade:0,place:1.05}),Ue=j=>B.map(([U,ie])=>[se(q[0],U,j),se(q[1],ie,j)]),D=(j,U,ie,oe)=>Te(f(U,ie,oe),j),Ne=(j,U)=>{const[ie,oe]=um[U],[xe,Ee]=p[U],[fe,pe]=hl[U],Fe=De=>D(j,xe,ce(U)?hi(De,oe+5):ee(U)?De:Ta(De,oe-2),1.05);return{blink:D(j,ie,oe,ce(U)?1.105:1.06),angry:Fe(Ee-(ce(U)?[0,2,8,15,11][U]:0)*(1.2-(l.rest.angry??0))),happy:Fe(Ee+(ce(U)?-7:ee(U)?0:12)),sad:Fe(Ee-(ce(U)?[0,16,12,4,0][U]:0)),surprised:D(j,fe,pe,1.05)}},be=j=>{for(const U in j)U!=="blink"&&(j[U]=j[U].map(ie=>Math.abs(ie)<1e-9?0:ie));return j},ge=V.map((j,U)=>{const[ie,oe]=p[U],xe=f(ie,oe,1.04),Ee=e.points[O[U]].at;let fe=tt(xe,Ee,ce(U)?.42:.5);const pe=Te(fe,o);rt(pe)<s*1.13&&(fe=Z(o,ze(pe),s*1.13));const Fe=Ne(xe,U);for(const De in Fe)Fe[De]=Qe(Fe[De],De==="blink"?ce(U)?1.14:1.05:.55);return e.point(fe,w(0),we(U,ce(U)?.3:.05),be(Fe))}),ae=V.map((j,U)=>{const ie=f(p[U][0],p[U][1],1.045),oe=Ne(ie,U);return e.point(ie,w(0),we(U,1),be(oe))}),ve=V.map((j,U)=>{const ie=f(p[U][0]*1.02,p[U][1]*1.02,.9),oe=Ne(f(p[U][0],p[U][1],1.045),U);return e.point(ie,w(0),we(U,1),be(oe))}),ue=[[-22,8],[20,2],[-22,-8],[20,-10]].map(([j,U])=>e.point(f(j,U,.6),w(0),we(0,1))),Le=[O,ge,ae,ve],Xe=[1,.7,.42,.3].map(j=>Ue(j).map(([U,ie])=>e.spot(...L(U,ie),0,0)));for(let j=1;j<Le.length;j++)e.strip(P,[[...Le[j-1],Le[j-1][0]],[...Xe[j-1],Xe[j-1][0]]],[[...Le[j],Le[j][0]],[...Xe[j],Xe[j][0]]]);const[Be,A]=[ve,Xe[3]],M=[[-.33,0],[.33,0]].map(([j])=>e.spot(...L(q[0]+j*.05,q[1]),0,0)),X=ue[0],$=ue[1];e.points[X].at=f(-20,2,.6),e.points[$].at=f(20,-3,.6),e.face(P,[Be[0],Be[1],Be[2],X],[A[0],A[1],A[2],M[0]]),e.face(P,[Be[2],Be[3],$,X],[A[2],A[3],M[1],M[0]]),e.face(P,[Be[3],Be[4],Be[5],$],[A[3],A[4],A[5],M[1]]),e.face(P,[Be[5],Be[6],Be[7],$],[A[5],A[6],A[7],M[1]]),e.face(P,[Be[7],Be[8],X,$],[A[7],A[8],M[0],M[1]]),e.face(P,[Be[8],Be[9],Be[0],X],[A[8],A[9],A[0],M[0]]),e.points.length-=2}const z=An("nose"),J=(V,O,B,q,ce={},ee=0)=>{const we=r(V,O,B,ee>0);return V||(we[0]=0),e.point(we,w(ee),{...S(9,q),relief:.2,...ce},q===5?{angry:T(.012)}:null)},Q={side:[2,3,4,5].map(V=>g[E][V]),a:[g[E][1],J(.026,m(.014,-.008),m(.985,.984),3),J(.025,m(-.038,-.056),m(.995,.998),4),J(.022,m(-.096,-.116),m(.988,.985),5)],c:[g[E][0],J(0,m(.018,-.004),m(.996,.994),3),J(0,m(-.04,-.06),m(1.01,1.016),4),J(0,m(-.112,-.138),m(1,1.002),5)]},ne=(V,O,B)=>{const q=An(V);return O.map((ce,ee)=>ce.map((we,Ue)=>e.spot(...q(se(B[0],B[2],ee/(O.length-1)),se(B[1],B[3],Ue/(ce.length-1))),ee,Ue)))};{const V=[Q.side,Q.a,Q.c],O=ne("nose",V,[0,0,1,.55]);for(let B=0;B<2;B++)for(let q=0;q<3;q++)e.face(P,[V[B][q],V[B+1][q],V[B+1][q+1],V[B][q+1]],[O[B][q],O[B+1][q],O[B+1][q+1],O[B][q+1]])}const de={a:J(.024,m(-.09,-.104),.966,6,{},1),c:J(0,m(-.091,-.106),.972,6,{},1)};{const[V,O,B]=[g[E][6],g[E][7],g[E][8]],q=(Ne,be)=>e.spot(...z(Ne,be),0,0),[ce,ee,we,Ue,D]=[q(0,.62),q(.5,.62),q(1,.62),q(.4,.98),q(1,.98)];e.face(P,[V,de.a,O],[ce,ee,Ue]),e.face(P,[de.a,de.c,B,O],[ee,we,D,Ue])}for(const[V,O,B]of[[g[E][5],Q.a[3],Q.c[3]],[g[E][6],de.a,de.c]])e.sharp.push([V,O,1.6],[O,B,1.6]);{const V=(A,M,X)=>({under:.8,relief:0,ink:A,flesh:M,shade:X,place:1.1}),O=(A,M,X,$,j,U)=>{const ie=r(M,X,u[A-1][0]+$,j>.5);return M||(ie[0]=0),e.point(ie,w(j),U)},B={up:[],low:[]};for(let A=3;A<E;A++){const[M,X]=u[A-1][6],[$,j]=u[A-1][7],U=A===3;B.up.push([O(A,M-.02,X+.012,U?-.02:0,U?.35:0,V(.2,1,.35)),O(A,M*.52,X+.04,U?-.1:0,U?.1:0,V(0,1,U?1:.25)),O(A,0,X+.05,U?-.12:0,U?.1:0,V(0,1,U?1:.2))]),B.low.push([O(A,$-.02,j-.01,U?-.02:0,U?.65:1,V(.2,1,.35)),O(A,$*.52,j-.034,U?-.1:0,U?.6:1,V(0,1,U?1:.25)),O(A,0,j-.038,U?-.12:0,U?.6:1,V(0,1,U?1:.2))])}const q=m(0,-.013);B.up.push([O(E,.042,-.07+q,-.014,0,V(.2,1,.3)),O(E,.022,-.07+q,.006,0,V(0,1,.3)),O(E,0,-.07+q,.01,0,V(0,1,.3))]),B.low.push([O(E,.034,-.098+q,-.016,1,V(.2,1,.3)),O(E,.018,-.102+q,-.01,1,V(0,1,.3)),O(E,0,-.104+q,-.008,1,V(0,1,.3))]);const ce=An("mouth"),ee=B.up.length,we=A=>B.up.map((M,X)=>[0,1,2,3].map($=>e.spot(...ce(A+.47*[0,.22,.62,1][$],X/(ee-1)*.88),$,X))),[Ue,D]=[we(0),we(.52)];for(let A=0;A<ee-1;A++){const M=g[3+A],X=g[4+A];e.face("mouth",[M[5],X[5],B.up[A+1][0],B.up[A][0]],[Ue[A][0],Ue[A+1][0],Ue[A+1][1],Ue[A][1]]),e.face("mouth",[X[6],M[6],B.low[A][0],B.low[A+1][0]],[D[A+1][0],D[A][0],D[A][1],D[A+1][1]]);for(let $=0;$<2;$++)e.face("mouth",[B.up[A][$],B.up[A+1][$],B.up[A+1][$+1],B.up[A][$+1]],[Ue[A][$+1],Ue[A+1][$+1],Ue[A+1][$+2],Ue[A][$+2]]),e.face("mouth",[B.low[A+1][$],B.low[A][$],B.low[A][$+1],B.low[A+1][$+1]],[D[A+1][$+1],D[A][$+1],D[A][$+2],D[A+1][$+2]])}const Ne=(A,M)=>A.map((X,$)=>e.spot(...ce(M+.47*[.22,.62,1][$],.96),$,9)),be=[g[E][5],Q.a[3],Q.c[3]],ge=[g[E][6],de.a,de.c],ae=Ne(be,0),ve=Ne(ge,.52);for(let A=0;A<2;A++)e.face("mouth",[be[A],be[A+1],B.up[ee-1][A+1],B.up[ee-1][A]],[ae[A],ae[A+1],Ue[ee-1][A+2],Ue[ee-1][A+1]]),e.face("mouth",[ge[A+1],ge[A],B.low[ee-1][A],B.low[ee-1][A+1]],[ve[A+1],ve[A],D[ee-1][A+1],D[ee-1][A+2]]);const[ue,Le]=[B.up[0],B.low[0]],Xe=(A,M)=>e.spot(...ce(.02+.3*A,.975+.02*M),0,0),Be=[0,.33,.66,1].map(A=>[Xe(A,0),Xe(A,1)]);e.face("mouth",[g[3][6],g[3][5],ue[0],Le[0]],[Be[0][1],Be[0][0],Be[1][0],Be[1][1]]);for(let A=0;A<2;A++)e.face("mouth",[Le[A],ue[A],ue[A+1],Le[A+1]],[Be[A+1][1],Be[A+1][0],Be[A+2][0],Be[A+2][1]])}const me=t.jaw,le=24*Ii/180;for(let V=v;V<e.points.length;V++){const O=e.points[V],B=O.hold.find(([q])=>q==="jaw")?.[1]??0;B&&(O.morph={...O.morph,aa:Qe(Te(Gi(Te(O.at,me),[1,0,0],le),Te(O.at,me)),B)})}}const Gr=["blinkLeft","blinkRight","angry","happy","sad","surprised","aa"];function Ag(e,t=2,n=!1){const i=fm(e,n),r=[],a=P=>{let N=r.indexOf(P);return N<0&&(N=r.push(P)-1),N};for(const P of i.points)for(const[N]of P.hold)a(N),a(fr(N));const o=gr.length,s=Gr.length*3,c=3+o+s+r.length,l=P=>Math.abs(P.at[0])<1e-7,p=[];let d=i.points.length;i.points.forEach((P,N)=>p[N]=l(P)?N:d++);const u=new Float32Array(d*c),m=(P,N,z)=>{const J=P*c;u.set(z?Jt(N.at):N.at,J),gr.forEach((ne,de)=>u[J+3+de]=N.paint[ne]),Gr.forEach((ne,de)=>{const me=ne.match(/^blink(Left|Right)$/)?.[1];if(me&&l(N)===!1&&me==="Right"!==z)return;const le=N.morph?.[me?"blink":ne];le&&u.set(z?Jt(le):le,J+3+o+3*de)});const Q=N.hold.reduce((ne,[,de])=>ne+de,0);for(const[ne,de]of N.hold)l(N)&&ne.startsWith("left")?(u[J+3+o+s+a(ne)]+=de/Q/2,u[J+3+o+s+a(fr(ne))]+=de/Q/2):u[J+3+o+s+a(z?fr(ne):ne)]+=de/Q};i.points.forEach((P,N)=>{m(N,P,!1),p[N]!==N&&m(p[N],P,!0)});const v=i.spots.length,_=new Float32Array(2*v*4);i.spots.forEach((P,N)=>(_.set(P,4*N),_.set(P,4*(v+N))));const h=[],f=[],x=[];for(const P of i.faces)h.push(P.v,P.v.map(N=>p[N]).reverse()),f.push(P.t,P.t.map(N=>v+N).reverse()),x.push(P.part,P.part);const w=Array.from({length:qt+1},(P,N)=>N),S=[...w,...w.slice(1,-1).reverse().map(P=>p[P])];h.push(S),f.push(S.map((P,N)=>i.spot(.004+.002*Wt(N/16*tn),.39+.002*jn(N/16*tn),0,0)).map((P,N)=>2*v+N)),x.push("tail");const R=new Float32Array(_.length+S.length*4);R.set(_),i.spots.slice(v).forEach((P,N)=>R.set(P,_.length+4*N));const T=new Map;for(const[P,N,z]of i.sharp)T.set(ci(P,N),z).set(ci(p[P],p[N]),z);let b={size:c,data:u,sharp:T,...ts(h)},y={size:4,data:R,...ts(f)},g=x.map((P,N)=>N);for(let P=0;P<t;P++){const N=new Int32Array(b.index.length);for(let z=0;z<b.start.length-1;z++)N.fill(g[z],b.start[z],b.start[z+1]);b=ns(b),y=ns(y),g=N}const{at:E,radius:L}=e.eye,{calm:I,polar:H}=xa(e),F=b.data,G=P=>{const N=Te(P,E),z=rt(N),[J,Q]=H(N),ne=1.035+.045*k(Q-I(J),0,.3);if(z>=(ne+.06)*L)return P;const de=L*(ne+.06*Math.exp((z/L-ne-.06)/.06)),me=Z(E,N,de/z),le=.5*P[0];if(me[0]>=le)return me;const V=Math.sqrt(Math.max(0,de*de-(le-E[0])**2))/Math.hypot(N[1],N[2]);return V<4?[le,E[1]+N[1]*V,E[2]+N[2]*V]:me};for(let P=0;P<F.length;P+=c){const N=F[P]<0?Jt:V=>V,z=V=>N([F[V],F[V+1],F[V+2]]),J=(V,O)=>N(O).forEach((B,q)=>F[V+q]=B),Q=z(P);if(rt(Te(Q,E))>1.6*L)continue;const[ne,de]=H(Te(Q,E)),me=de<1.02*I(ne)+.03;if(me&&rt(Te(Q,E))<.995*L)continue;const le=me?Q:G(Q);Math.abs(Q[0])<1e-7&&(le[0]=0),J(P,le);for(let V=0;V<Gr.length;V++){const O=P+3+o+3*V,B=z(O);(B[0]||B[1]||B[2])&&J(O,Te(G(Z(Q,B)),le))}}return{cage:i,mesh:b,atlas:y,parts:x,owner:g,bones:r,size:c,offset:{paint:3,morph:3+o,bones:3+o+s}}}class Aa{at=[];normal=[];uv=[];hold=[];index=[];morph={};point(t,n,i,r){return this.at.push(t),this.normal.push(n),this.uv.push(i),this.hold.push(r)-1}tube(t,{uv:n,hold:i}){const r=t[0].length,a=t.length-1,o=t.map(u=>Qe(u.reduce((m,v)=>Z(m,v)),1/r));let s=[0];for(let u=1;u<=a;u++)s.push(s[u-1]+rt(Te(o[u],o[u-1])));const c=St(Te(t[1][1],t[1][0]),Te(t[a>1?2:1][0],t[a>1?1:0][0])),l=nn(c,Te(t[1][0],o[1]))>0?1:-1,p=t.map((u,m)=>{const v=s[m]/s[a];return Array.from({length:r+1},(_,h)=>{const f=Te(u[(h+1)%r],u[(h+r-1)%r]),x=Te(t[Math.min(a,m+1)][h%r],t[Math.max(0,m-1)][h%r]);let w=ze(Qe(St(f,x),l));return rt(w)>.5||(w=ze(Te(u[h%r],o[m]))),this.point(u[h%r],w,n(h/r,v,m),i(v,m))})}),d=(u,m,v,_)=>l>0?this.index.push(u,m,v,u,v,_):this.index.push(u,v,m,u,_,v);for(let u=0;u<a;u++)for(let m=0;m<r;m++)d(p[u][m],p[u][m+1],p[u+1][m+1],p[u+1][m]);for(const[u,m]of[[0,1],[a,a-1]]){const v=s[u]/s[a],_=ze(Te(o[u],o[m])),h=this.point(o[u],_,n(.5,v,u),i(v,u));for(let f=0;f<r;f++){const[x,w]=u===0==l>0?[p[u][f+1],p[u][f]]:[p[u][f],p[u][f+1]];this.index.push(h,x,w)}}return p}sheet(t,{uv:n,hold:i,thick:r=.003,edge:a=[]}){const o=t.length-1,s=t[0].length-1,c=(u,m)=>a.includes("end")&&m===s||a.includes("left")&&u===0||a.includes("right")&&u===o,l=(u,m)=>t[Math.min(o,Math.max(0,u))][Math.min(s,Math.max(0,m))],p=t.map((u,m)=>u.map((v,_)=>ze(St(Te(l(m+1,_),l(m-1,_)),Te(l(m,_+1),l(m,_-1))))));for(const u of p)for(let m=s;m>=0;m--)rt(u[m])||(u[m]=u[Math.min(s,m+1)]);for(const[u,m]of[[0,1],[o,o-1]])for(let v=0;v<=s;v++)rt(p[u][v])||(p[u][v]=p[m][v]);const d=[1,-1].map(u=>t.map((m,v)=>m.map((_,h)=>{const f=p[v][h];if(!c(v,h))return this.point(Z(_,f,u*r),Qe(f,u),n(v/o,h/s,v,h),i(v/o,h/s,v,h));let x=[0,0,0];return a.includes("end")&&h===s&&(x=Z(x,ze(Te(_,l(v,s-1))))),a.includes("left")&&v===0&&(x=Z(x,ze(Te(_,l(1,h))))),a.includes("right")&&v===o&&(x=Z(x,ze(Te(_,l(o-1,h))))),this.point(_,ze(Z(fn(x,f),f,u*.25)),n(v/o,h/s,v,h),i(v/o,h/s,v,h))})));for(const[u,m]of[[d[0],1],[d[1],-1]])for(let v=0;v<o;v++)for(let _=0;_<s;_++){const[h,f,x,w]=[u[v][_],u[v+1][_],u[v+1][_+1],u[v][_+1]];m>0?this.index.push(h,f,x,h,x,w):this.index.push(h,x,f,h,w,x)}}mirror(t=0,n=0){const i=this.at.length,r=this.index.length,a=i-t;for(let o=t;o<i;o++)this.point(Jt(this.at[o]),Jt(this.normal[o]),this.uv[o],this.hold[o].map(([s,c])=>[fr(s),c]));for(let o=n;o<r;o+=3)this.index.push(this.index[o]+a,this.index[o+2]+a,this.index[o+1]+a)}get mark(){return[this.at.length,this.index.length]}}function gn(e,t,{sides:n=8,front:i=[0,1,0],shape:r=null}={}){const a=e.length-1;let o=[0];for(let c=1;c<=a;c++)o.push(o[c-1]+rt(Te(e[c],e[c-1])));let s=i;return e.map((c,l)=>{const p=ze(Te(e[Math.min(a,l+1)],e[Math.max(0,l-1)]));s=fn(s,p);const d=St(p,s),u=o[l]/o[a],m=t(u),[v,_]=Array.isArray(m)?m:[m,m];return Array.from({length:n},(h,f)=>{const x=f/n*tn,[w,S]=r?r(Math.sin(x),Math.cos(x)):[Math.sin(x),Math.cos(x)];return Z(Z(c,d,w*v),s,S*_)})})}const _n=(e,t)=>Array.from({length:t},(n,i)=>e.at(i/(t-1)*e.last)),Gt=({from:e,to:t,top:n,low:i,round:r,iris:a})=>{const o=([s,c],[l,p])=>{const d=v=>e[1]+(t[1]-e[1])*v,u=c-d(s),m=[];for(let v=0;v<=16;v++){const _=Math.abs(v-8)/8,h=1-Math.sin(_*Math.PI/2),f=v<8?s*h:1-(1-s)*h,x=v<8?l:p;m.push([e[0]+(t[0]-e[0])*f,d(f)+u*(1-(1-h)**2)**(1/x)])}return m};return{up:o(n,r),low:o(i,r.slice(2)).reverse().slice(1,-1),iris:a}};Gt({from:[17.1,-4],to:[53.5,-.6],top:[.5,9.8],low:[.55,-11],round:[1.42,1.6,1.35,1.5],iris:[33.1,-.3,12.2,13]}),Gt({from:[17.5,-2.2],to:[53.5,-5.4],top:[.44,7.8],low:[.62,-9.8],round:[1.35,1.5,1.2,1.6],iris:[33.1,.2,11.6,12.2]}),Gt({from:[16.9,-4.8],to:[54.1,1.4],top:[.58,8.6],low:[.46,-9],round:[1.2,1.45,1.4,1.25],iris:[33.1,.6,11.4,12]}),Gt({from:[16.5,-4.2],to:[54.9,2.6],top:[.62,6.2],low:[.44,-6.8],round:[1.15,1.35,1.3,1.15],iris:[33.3,.4,10.4,10.6]}),Gt({from:[17.3,-2.8],to:[54.1,-.6],top:[.5,4.6],low:[.54,-9],round:[1.8,2.2,1.3,1.5],iris:[33.1,-.2,11,11.8]}),Gt({from:[16.5,-3.8],to:[54.7,.6],top:[.54,7],low:[.52,-8],round:[1.2,1.35,1.25,1.2],iris:[33.2,.4,11,11.4]}),Gt({from:[16.3,-4.4],to:[54.9,1.8],top:[.57,7.6],low:[.44,-8.2],round:[1.15,1.4,1.3,1.1],iris:[33.2,.6,11,11.6]}),Gt({from:[17.1,-3],to:[53.7,-1],top:[.46,9.6],low:[.52,-9.8],round:[1.4,1.55,1.35,1.5],iris:[33.1,.4,11.8,12.6]}),Gt({from:[17.5,-2.8],to:[53.9,-4.4],top:[.43,3.4],low:[.57,-9.6],round:[1.6,1.75,1.25,1.5],iris:[33.1,-.8,11.4,12.2]}),Gt({from:[17.7,-3.4],to:[53.1,-.2],top:[.5,11],low:[.52,-10.8],round:[1.5,1.7,1.45,1.55],iris:[33.3,.4,12,13.6]}),Gt({from:[18.3,-2.8],to:[52.3,-2],top:[.5,4.6],low:[.54,-8.4],round:[1.4,1.55,1.3,1.4],iris:[33.5,-1,10.2,10.6]}),Gt({from:[16.5,-4.8],to:[54.9,1.4],top:[.6,6.4],low:[.5,-8.4],round:[1.1,1.45,1.35,1.25],iris:[33.1,.6,10.2,10.6]}),Gt({from:[16.5,-4],to:[54.9,-.2],top:[.52,8.6],low:[.54,-9.2],round:[1.3,1.5,1.3,1.35],iris:[33.3,.4,11.6,12]}),Gt({from:[17.3,-4],to:[53.3,-2],top:[.5,8],low:[.52,-10],round:[1.45,1.6,1.4,1.5],iris:[33.3,0,11.6,12.4]});const hm={eyeWidth:"Eye width",eyeHeight:"Eye height",browLength:"Brow length",browThickness:"Brow thickness",browArch:"Brow arch",browGap:"Brow gap",faceWidth:"Face width",cheeks:"Cheeks",cheekbones:"Cheekbones",jawCorners:"Jaw corners",chinWidth:"Chin width",chinDepth:"Chin depth",noseHeight:"Nose height",noseBridge:"Nose bridge",noseTip:"Nose tip",noseWidth:"Nose width",mouthHeight:"Mouth height",catMouth:"Cat mouth"};[...Object.keys(hm)];const Nt=(e,t,{tip:n=.12,bend:i=.25,at:r=.55,end:a=82}={})=>{const c=-10.2-e,l=1/120,p=_=>{const h=Array.from({length:120},(T,b)=>{const y=(b+.5)/120;return _*Math.exp(-((y/(1.14*n))**4))+1+i*Math.exp(-(((y-r)/.2)**2))}),f=a*Math.PI/180/h.reduce((T,b)=>T+b,0);let[x,w,S]=[0,0,0];const R=[[0,0]];for(const T of h)S+=T*f/2,x+=Math.cos(S)*l,w+=Math.sin(S)*l,S+=T*f/2,R.push([x,w]);return R};let[d,u]=[-.9,80];for(let _=0;_<40;_++){const h=(d+u)/2,[f,x]=p(h).at(-1);f/x>t/c?d=h:u=h}const m=p((d+u)/2),v=c/m.at(-1)[1];return m.filter((_,h)=>h%5===0).map(([_,h])=>[_*v,e+h*v])};Nt(-74.5,66.5,{tip:.15,bend:.15,end:85}),Nt(-76.5,65,{tip:.14,bend:.15,at:.6,end:83}),Nt(-75.5,64.5,{tip:.11,bend:.2,end:82}),Nt(-77.5,63,{tip:.11,bend:.15,end:80}),Nt(-78,63.5,{tip:.13,bend:.2,end:81}),Nt(-78.5,63.5,{tip:.125,bend:.2,end:81}),Nt(-79.5,63,{tip:.11,bend:.25,end:81}),Nt(-76.5,65.5,{tip:.15,bend:.25,at:.5,end:83}),Nt(-77,64.5,{tip:.13,bend:.1,end:82}),Nt(-75.5,64.5,{tip:.12,bend:.15,end:82}),Nt(-78,65,{tip:.17,bend:.25,at:.5,end:83}),Nt(-78.5,64,{tip:.14,bend:.35,at:.5,end:82}),Nt(-77.5,64.5,{tip:.13,bend:.2,end:82}),Nt(-76,67.5,{tip:.18,bend:.1,at:.6,end:87}),Nt(-84.5,67,{tip:.24,bend:.45,at:.45,end:85});const pm=Float64Array.from({length:256},(e,t)=>t/255<=.04045?t/255/12.92:((t/255+.055)/1.055)**2.4),ls=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),mm=e=>255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055);function gm(e){const[t,n,i]=e.match(/\w\w/g).map(l=>pm[parseInt(l,16)]),r=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*i),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*i),o=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*i),s=1.9779984951*r-2.428592205*a+.4505937099*o,c=.0259040371*r+.7827717662*a-.808675766*o;return[.2104542553*r+.793617785*a-.0040720468*o,Math.hypot(s,c),(Math.atan2(c,s)*180/Math.PI+360)%360]}function cs(e,t,n){const i=t*Math.cos(n*Math.PI/180),r=t*Math.sin(n*Math.PI/180),a=(e+.3963377774*i+.2158037573*r)**3,o=(e-.1055613458*i-.0638541728*r)**3,s=(e-.0894841775*i-1.291485548*r)**3;return[4.0767416621*a-3.3077115913*o+.2309699292*s,-1.2684380046*a+2.6097574011*o-.3413193965*s,-.0041960863*a-.7034186147*o+1.707614701*s]}function fs(e,t,n){e=ls(e,.02,.995);let i=cs(e,t,n);for(let r=0;r<24&&i.some(a=>a<-5e-4||a>1.0005);r++)i=cs(e,t*=.92,n);return i.map(r=>mm(ls(r)))}const wg=e=>"#"+Array.from(e,t=>Math.round(t).toString(16).padStart(2,"0")).join(""),pl=e=>Math.ceil(e/4)*4;function _m(e,t,n,i){const r=t.reduce((c,l)=>c+l.length,0),a=pl(r);t.push(new Uint8Array(a-r),n);const o=e.bufferViews.push({buffer:0,byteOffset:a,byteLength:n.length})-1,s=e.images.push({mimeType:"image/png",bufferView:o})-1;return e.textures.push(i===void 0?{source:s}:{source:s,sampler:i})-1}function vm(e,t,n,i,r,a){const o=t.reduce((d,u)=>d+u.length,0),s=pl(o);t.push(new Uint8Array(s-o),new Uint8Array(n.buffer,n.byteOffset,n.byteLength));const c=e.bufferViews.push({buffer:0,byteOffset:s,byteLength:n.byteLength})-1,l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[i],p={bufferView:c,componentType:r,type:i,count:n.length/l};if(a){p.min=[1/0,1/0,1/0],p.max=[-1/0,-1/0,-1/0];for(let d=0;d<n.length;d++)p.min[d%3]=Math.min(p.min[d%3],n[d]),p.max[d%3]=Math.max(p.max[d%3],n[d])}return e.accessors.push(p)-1}const{min:Em,max:Sm}=Math,Mm=(e,t=0,n=1)=>Sm(t,Em(n,e)),{abs:Tm,min:xm}=Math,er=160;function Am(e,{cool:t=18,rich:n=.3,deep:i=.72,glow:r=.7}={}){const[a,o,s]=gm(e),c=new Float32Array((2*er+1)*3),l=(275-s+540)%360-180;for(let p=0;p<=2*er;p++){const d=p/er-1;c.set(d<0?fs(a*(1+i*d),o*(1-n*d),s-Math.sign(l)*xm(Tm(l),t)*d):fs(a+(1-a)*r*d,o*(1-.4*d),s),3*p)}return(p,d)=>{const u=3*Math.round((Mm(p,-1,1)+1)*er);return d[0]=c[u],d[1]=c[u+1],d[2]=c[u+2],d}}const{sin:mn,cos:qn,PI:pn,abs:pi,max:_r,min:Ar}=Math,ni={horns:["swept","curled","twin","crown","single","antlers","none"],crest:["spikes","plates","sail","none"],cheeks:["frills","spikes","none"],tail:["blade","fan","club","spikes","none"],snout:["straight","broad","upturned","hooked"],wings:["scalloped","straight","ragged"]},ca=(e,t)=>[.02+.46*e,.02+.96*t],bn=(e,t)=>[.52+.2*e,.02+.96*t],wm=(e,t)=>[.77+.2*e,.02+.96*t];function Lt(e,t,n,i,{sides:r=12,steps:a=16,flat:o=1,uv:s=ca,front:c,power:l=.8,shape:p}={}){const d=_n(Kt(t),a);e.tube(gn(d,u=>{const m=n*_r(0,1-u)**l+.0012;return[m*o,m]},{sides:r,front:c,shape:p}),{uv:(u,m)=>s(u,m),hold:()=>i})}const bm={swept:{first:[[[[.1,.17,.2],[[.05,.12,-.12],[.075,.1,-.24],[.04,.015,-.27],[-.03,.03,-.25],[-.05,.1,-.17]],.066]],[[[.1,.13,.13],[[.05,.12,-.11],[.09,.12,-.21],[.06,.04,-.27],[-.01,0,-.26],[-.06,.07,-.18]],.07]]],later:[[[.165,.09,.08],[[.07,.04,-.11],[.08,.04,-.17],[.03,.04,-.17],[-.02,.06,-.11]],.046]]},twin:{first:[[[[.1,.16,.22],[[.1,.1,-.08],[.13,.12,-.1],[.05,.16,-.02],[-.04,.17,.08]],.064],[[.15,.08,.13],[[.08,.02,-.12],[.07,.01,-.16],[0,.05,-.16]],.042]],[[[.105,.13,.13],[[.1,.09,-.12],[.13,.1,-.15],[.05,.15,-.07],[-.05,.17,.06]],.072],[[.165,.075,.07],[[.09,.01,-.12],[.08,.01,-.16],[.01,.05,-.15]],.046]]],later:[]},crown:{first:[[[[.047,.172,.2],[[.018,.128,-.165],[.021,.102,-.198],[.009,.153,-.165]],.05],[[.112,.146,.2],[[.06,.09,-.165],[.07,.072,-.198],[.03,.108,-.165]],.046],[[.15,.086,.15],[[.102,.022,-.14],[.119,.018,-.168],[.051,.027,-.14]],.038],[[.163,0,.13],[[.102,-.038,-.1],[.119,-.03,-.12],[.051,-.045,-.1]],.03]],[[[.045,.145,.12],[[.02,.13,-.15],[.03,.11,-.22],[.01,.1,-.21]],.052],[[.115,.13,.12],[[.07,.09,-.15],[.09,.07,-.21],[.03,.08,-.2]],.048],[[.165,.075,.07],[[.1,.03,-.13],[.11,.02,-.18],[.04,.05,-.17]],.04],[[.185,0,.06],[[.09,-.03,-.09],[.1,-.04,-.13],[.04,0,-.13]],.032]]],later:[]},single:{later:[[[.12,.13,.1],[[.05,.08,-.13],[.06,.05,-.2],[.02,.03,-.19],[-.02,.05,-.12]],.046]]},curled:{later:[]},antlers:{later:[[[.16,.08,.08],[[.07,.03,-.12],[.06,.02,-.16],[.01,.04,-.13]],.038]]},none:{later:[[[.06,.15,.1],[[.015,.045,-.07],[.01,.03,-.09]],.042],[[.13,.13,.09],[[.04,.03,-.07],[.025,.02,-.08]],.04]]}},Rm=({horns:e},t)=>({swept:t,antlers:t,twin:1,crown:1})[e]??0,Cm=({horns:e,cheeks:t},n)=>e==="curled"?(t==="frills"?.95:.52)*n.horns**.7*Ar(1,1.1/n.spikes**.75):1,ml=e=>{const{size:t,at:n}=e.head;let i=14.3;if(e.adult)for(;i>12&&rt(Te(e.line.at(i),n))<.55*t;)i-=.05;return _r(0,Xi(e).thick(i)[0]/t-se(.12,.142,e.adult))},gl=(e,t=wa(e))=>{const n=(i,r)=>At(i,r,e.adult);return[t.from(e.head.place(0,n(.17,.13),n(.33,.3)),[[0,.17,.09],[0,.22,.06],[0,.22,-.01],[0,.18,-.06]],t.g**n(1,.75)),.06*t.thick]},_l=e=>{const t=(a,o)=>At(a,o,e.adult),n=e.k.spikes**.7,{size:i,place:r}=e.head;return[wa(e).from(r(...vl(e)(t([.178,.17,.26],[.19,.13,.19]),.03*i)),t([[.045,.01,-.055],[.035,.012,-.07],[.012,.022,-.05]],[[.045,.012,-.06],[.035,.012,-.08],[.01,.022,-.06]]),n),t(.032,.03)*i*n**.5]},[bg,Rg]=[gl,_l].map(e=>t=>{const[n,i]=e(t);return{path:_n(Kt(n),49),radius:r=>i*(1-r)**.8+.0012}}),vl=e=>{const{size:t,inverse:n}=e.head,i=n(...e.eye.at);return([r,a,o],s)=>{const c=(1.12*e.eye.radius+s)/t+.02,l=Math.hypot(r-i[0],a-i[1]);return[r,a,l<c?Ar(o,i[2]-Math.sqrt(c*c-l*l)):o]}};function wa(e){const{size:t,front:n,up:i}=e.head,r=.86*e.k.horns;return{g:r,thick:t*r**.4,from(a,o,s){const c=[a];for(const[l,p,d]of o)c.push(Z(c.at(-1),Z(Z([l,0,0],i,p),n,d),s*t));return c}}}function Cg(e,t,n){const{horns:i,cheeks:r}=n,{adult:a}=t,{place:o,size:s}=t.head,{g:c,thick:l,from:p}=wa(t),d=[["head",1]],[u,m]=e.mark,v=vl(t),_=(R,T)=>At(R,T,a),h=bm[i],f=R=>i==="crown"&&r!=="none"?R.slice(0,3):R;for(const[R,T,b]of h.first?f(_(...h.first)):[])Lt(e,p(o(...v(R,b*l)),T,c),b*l,d,{sides:14,steps:7*T.length});if(a)for(const[R,T,b]of h.later)Lt(e,p(o(...v(R,b*l)),T,.85*c*a),b*l*a,d,{sides:10,steps:5*T.length});if(i==="curled"){const R=1.5*ml(t)+.01,T=Array.from({length:10},(b,y)=>{const g=y/9,E=-.35+g*_(5.3,5.9),L=se(_(.24,.22),_(.1,.075),g)*c**_(.8,.7);return o(_(.13,.14)+_(.17,.26)*k(g,0,1)+.05*mn(g*pn)+R*k(g,0,.3),_(.02,-.02)+L*qn(E)+(y?0:-.04),_(.1,.02)-L*mn(E))});Lt(e,T,_(.075,.08)*l,d,{sides:14,steps:40,power:.62})}else if(i==="antlers"){const R=Kt(p(o(...v(_([.095,.17,.2],[.1,.13,.15]),.05*l)),_([[.09,.13,-.1],[.13,.15,-.13],[.08,.2,-.05],[-.01,.2,.05]],[[.1,.12,-.12],[.15,.12,-.17],[.1,.18,-.1],[-.02,.21,.03]]),c)),T=_(.05,.056)*l;Lt(e,[0,1,2,3,4].map(y=>R.at(y)),T,d,{steps:26,power:.6});const b=[[.75,.02,.09,.17,.8],[1.75,.07,.13,.13,.95],[2.7,.13,.12,-.03,.85]];a&&b.push([2.25,-.02,.17,-.09,.8*a],[3.2,.09,.14,.07,.6*a]);for(const[y,g,E,L,I]of b)Lt(e,p(R.at(y),[[g*.6*I,E*.35*I,L*.6*I],[g*.3*I,E*.8*I,L*.3*I]],c),T*.62,d,{sides:9,steps:9})}const x=t.k.spikes**.7,w={sides:8,steps:9,flat:.75};Lt(e,..._l(t),d,w);const S=[[.15,-.21,.13,1],[.138,-.184,.22,.8],[.12,-.157,.3,.6]];if(a)for(const[R,T,b,y]of r==="spikes"||i==="curled"?S.slice(1):S)Lt(e,p(o(R,T,b,!0),[[.03*y,-.02*y,-.045*y],[.012*y,-.02*y,-.07*y]],x*a),.022*y**.6*s*x**.5*a,[["jaw",1]],w);if(e.mirror(u,m),i==="single")Lt(e,...gl(t),d,{sides:14,steps:28});else if(i!=="none"&&(Lt(e,p(o(0,_(.055,.056),_(.83,.8)),_([[0,.055,-.01],[0,.06,-.045]],[[0,.042,-.018],[0,.044,-.05]]),x),.03*s*x**.5,d,{sides:8,steps:8,flat:.62}),a))for(const[R,T,b]of[[.69,.078,.6]])Lt(e,p(o(0,T,R),[[0,.05*b,-.012],[0,.055*b,-.04*b]],x),.028*b**.5*s*x**.5*a,d,{sides:8,steps:8,flat:.62})}function yg(e,t,n,i){const{place:r,size:a}=n.head,o=i.cheeks,s=Rm(i,n.adult),c=n.k.spikes**.75*Cm(i,n.k),l=[["head",.75],["jaw",.25]];if(o==="spikes"){const[p,d]=e.mark;At([[.19,.03,.13,.13,.03,-.17,.034],[.19,-.07,.13,.12,-.05,-.16,.031],[.165,-.145,.12,.085,-.095,-.135,.027]],[[.19,.015,.13,.13,-.015,-.17,.032],[.19,-.075,.13,.12,-.065,-.16,.031],[.165,-.145,.12,.085,-.095,-.135,.027]],s).forEach(([u,m,v,_,h,f,x],w)=>{const S=r(u*.92,m,v),R=T=>Te(r(u*.92+_*T,m+h*T,v+f*T),S);Lt(e,[S,Z(S,R(.5),c),Z(Z(S,R(1),c),n.head.up,.02*a)],x*a*c**.5,w===2?[["jaw",1]]:l,{sides:8,steps:9,flat:.8})}),e.mirror(p,d)}else if(o==="frills"){const[p,d]=e.mark,[u,m]=t.mark,v=[.19,-.03,.12],_=1.4*ml(n),h=[["head",.88],["jaw",.12]],f=At([[.15,.17,-.2],[.2,.05,-.29],[.17,-.09,-.24],[.1,-.17,-.12]],[[.12,.14,-.28],[.16,.045,-.37],[.14,-.06,-.29],[.09,-.15,-.15]],n.adult),x=At([[.17,.01,-.2],[.2,-.05,-.26],[.16,-.13,-.21],[.09,-.18,-.11]],[[.15,0,-.27],[.17,-.055,-.34],[.14,-.12,-.26],[.08,-.17,-.13]],n.adult),w=At([[.12,.045,-.03],[.17,.055,-.05],[.16,.057,-.045],[.1,.06,-.03]],[[.12,.05,-.11],[.16,.015,-.14],[.15,-.025,-.12],[.1,-.06,-.07]],n.adult),S=(i.horns==="curled"?w:At(f,x,s)).map(([R,T,b],y)=>{const g=[v[0]*.95,v[1]+.045-.032*y,v[2]-.004*y];return Kt([r(...g),r(g[0]+R*.55*c+.7*_,g[1]+T*.5*c,g[2]+b*.45*c),r(g[0]+R*.85*c+_,g[1]+T*c,g[2]+b*c)])});S.forEach((R,T)=>e.tube(gn(_n(R,9),b=>.017*a*(1-.8*b)*c**.4,{sides:6}),{uv:bn,hold:()=>T===3?[["head",.6],["jaw",.4]]:h}));for(let R=0;R<3;R++){const T=Array.from({length:7},(b,y)=>{const g=y/6;return Array.from({length:8},(E,L)=>{const I=(L===7?1:L/7*.98)*(.97-.2*mn(pn*g))*2;return tt(S[R].at(I),S[R+1].at(I),g)})});t.sheet(T,{thick:.0025,uv:(b,y)=>[se(.012,.65,y),se(.25,.44,b)],hold:b=>R===2?[["head",se(.88,.6,b)],["jaw",se(.12,.4,b)]]:h,edge:["end"]})}e.mirror(p,d),t.mirror(u,m)}}function Lg(e,t,n,i){if(i==="none")return;const r=Xi(n),{adult:a,line:o}=n,s=n.k.spikes,c=d=>(se(.045,.04,a)+.115*k(d,1,9.5)*k(d,16,11))*s;if(i==="sail"){const v=h=>{const f=se(1.3,15.7,h/64),{at:x,out:w,along:S}=r.skin(f,0,.012),R=.8+.2*pi(qn(h/64*pn*11))**.6,T=n.gear?.clear(x)??1;return{s:f,at:x,out:w,along:S,h:1.45*c(f)*R*k(h,0,7)*k(64-h,-1,7)*k(T,0,1)+.012}},_=Array.from({length:65},(h,f)=>{const{at:x,out:w,along:S,h:R}=v(f);return[0,.3,.6,.96,1].map(T=>Z(Z(x,w,R*T),S,-.5*R*T))});t.sheet(_,{thick:.004,uv:(h,f,x)=>[se(.012,.65,f),se(.02,.21,pi(x/64*11%1))],hold:(h,f,x)=>Zn(v(x).s),edge:["end"]});for(let h=0;h<=11;h++){const{s:f,at:x,out:w,along:S,h:R}=v(qe(Math.round(h/11*64),3,61));if(R<.03)continue;const T=Z(Z(x,w,R*1.14),S,-.6*R);e.tube(gn([x,tt(x,T,.4),tt(x,T,.75),T],b=>.013*s**.4*(1-.8*b),{sides:6}),{uv:bn,hold:()=>Zn(f)})}return}const l=i==="plates",p=l?[[0,0],[.42,-.2],[.78,-.56],[1,-1.02]]:[[0,0],[.45,-.18],[.8,-.5],[1,-.92]];for(let d=15.3;d>1;){const u=(l?1:1.2)*c(d),{at:m,out:v,along:_}=r.skin(d,0,.012+.08*u),h=(l?.5:.17)*u+.007,f=Zn(d),x=n.gear?.clear(m,h)??1,w=x&&gn(_n(Kt(p.map(([R,T])=>Z(Z(m,v,R*u),_,T*u))),11),R=>{const T=h*(1-R)**(l?.78:.85);return[T*(l?.17:.6)+.0012,T+.001]},{sides:l?10:8,front:_,shape:l?(R,T)=>[R*(1-.75*pi(T)),T]:null});x&&e.tube(w,{uv:bn,hold:()=>f});const S=2*h*(l?.86:1.5)+.03;d-=S/(rt(Te(o.at(d+.1),o.at(d-.1)))/.2)}}function Ug(e,t,n,i){if(i==="none")return;const r=n.k.spikes**.8,{line:a}=n,o=a.at(0),s=Qe(a.along(0),-1),c=fn([0,1,0],s),l=[["tail8",1]],p=(d,u,m)=>Z(Z(Z(o,s,d*r),[1,0,0],u*r),c,m*r);if(i==="blade"){const m=_n(Kt([[-.1,.02],[-.02,.032],[.05,.12],[.1,.152],[.17,.135],[.27,.085],[.38,.035],[.46,.003]].map(([v,_])=>[v,_,0])),19).map(([v,_],h)=>{const f=p(v,0,0),x=k(h,5,1);return Array.from({length:16},(w,S)=>{const R=S/16*2*pn,T=b=>b*pi(b)**se(1.5,0,x);return Z(Z(f,[1,0,0],T(mn(R))*_r(.003,_)*r),c,T(qn(R))*_r(.003,_*se(.6,.95,x))*r)})});e.tube(m,{uv:ca,hold:()=>l})}else if(i==="fan"){const d=[-1,-.5,0,.5,1].map(u=>Kt([p(-.12,0,0),p(.12-.02*pi(u),0,.12*u),p(.36-.1*pi(u),0,.3*u)]));for(const u of d)e.tube(gn(_n(u,8),m=>.014*r**.5*(1-.8*m),{sides:6}),{uv:bn,hold:()=>l});for(let u=0;u<4;u++){const m=Array.from({length:6},(v,_)=>Array.from({length:9},(h,f)=>{const x=_/5,w=(f===8?1:f/8*.98)*2*(.97-.14*mn(pn*x));return tt(d[u].at(w),d[u+1].at(w),x)}));t.sheet(m,{thick:.0025,uv:(v,_)=>[se(.012,.65,_),se(.48,.67,v)],hold:()=>l,edge:["end"]})}}else if(i==="club"){const d=_n(Kt([p(-.12,0,0),p(0,0,0),p(.12,0,0),p(.24,0,0)]),13);e.tube(gn(d,u=>r*(.03+.078*mn(pn*qe(u*1.02-.02))**.8),{sides:12,front:c}),{uv:ca,hold:()=>l});for(let u=0;u<8;u++){const m=u/4*pn+(u>3?pn/4:0),v=Z(Qe([1,0,0],mn(m)),c,qn(m)),_=Z(p(u>3?.13:.04,0,0),v,.07*r);Lt(e,[_,Z(Z(_,v,.06*r),s,.014*r),Z(Z(_,v,.1*r),s,.05*r)],.03*r,l,{sides:7,steps:7,uv:bn})}}else if(i==="spikes"){for(const[d,u]of[[.35,.3],[1.25,.24]])for(const m of[1,-1]){const v=a.at(d),_=ze(Z(Z(Qe([m,0,0],.8),c,.5),s,.55));Lt(e,[v,Z(v,_,.5*u*r),Z(Z(v,_,u*r),s,.1*u*r)],.03*r**.6,Zn(d),{sides:8,steps:9,uv:bn})}Lt(e,[p(-.08,0,0),p(.08,0,.01),p(.22,0,.05)],.026*r**.6,l,{sides:8,steps:9,uv:bn})}}function Pg(e,t){const[n,i]=e.mark,r=t.foot;for(const c of t.toes){const l=c.name==="BackToe",p=(l?.1:.135)*r*t.k.spikes**.35,d=Z([c.at[0],.03*r,c.at[2]],c.way,c.length-.035*r),u=[d,Z(Z(d,c.way,.5*p),[0,.016*r,0]),Z([d[0],.004,d[2]],c.way,1.05*p+.02)];Lt(e,u,(l?.022:.028)*r,[["left"+c.name+"2",1]],{sides:8,steps:9,uv:bn,flat:.8,power:.7})}const{heel:a,ball:o}=t.leg,s=ze(Te(a,Z(o,[0,.1,0])));Lt(e,[Z(a,s,-.05),Z(Z(a,s,.035),[0,.012,-.01]),Z(Z(a,s,.09),[0,.06,-.03])],.034*t.limb*t.k.spikes**.4,[["leftFoot",1]],{sides:7,steps:7,uv:bn}),e.mirror(n,i)}function Dg(e,t,n){const{place:i,size:r,up:a,front:o}=n.head,{face:s}=n,c=se(At(1,1.15,n.adult),.55,n.child),[l,p]=e.mark,d=fl(n.adult).slice(2),u=Kt([...d.map(([w,...S],R)=>[S[5][0]-.01,S[5][1]+.005,w+(R?0:.03)]),[.012,At(-.092,-.106,n.adult),.982]]),m=Kt([...d.map(([w,...S],R)=>[S[6][0]-(R?.013:.023),S[6][1]-.01,R?Ar(w,.94):w+.04]),[.01,At(-.1,-.113,n.adult),.955]]),v=(w,S,R,T,b,y)=>{const g=i(...w,b==="jaw"),E=ze(Z(Qe(a,T),o,y)),L=[Z(g,E,-.012*r),Z(g,E,.5*S*r),Z(Z(g,E,S*r),o,-.12*S*r)];Lt(e,L,R*r,[[b,1]],{sides:6,steps:5,uv:wm,power:.75})};for(let w=0;w<15;w++){const S=.35+w/14*7.5,[R,T,b]=u.at(S);[0,0,0,1,0,0,0,1,0,0,1,0,0,0,0][w]||v([R,T,b],se(.026,.034,w%3/2)*c,.0085,-1,"head",.05)}for(let w=0;w<13;w++){const[S,R,T]=m.at(.4+w/12*7.3);v([S,R,T],(w===10?.045:se(.024,.032,w%3/2))*c,w===10?.011:.008,1,"jaw",.05)}const _=s.fangs*se(At(1,1.12,n.adult),.6,n.child),h=_**.35;for(const[w,S,R]of[[5.8,.082,.0145],[3.95,.052,.0115],[2.3,.044,.0105]]){const[T,b,y]=u.at(w);v([T+.007,b+.007,y],S*_,R*h,-1,"head",.01)}e.mirror(l,p);const f=[[-.1,.24],[-.082,.36],[-.083,.52],[-.085,.68],[-.088,.84]].map(([w,S])=>i(0,w,S,!0)),x=di([[-1,"jaw",0],[.12,"tongue1",.12],[.45,"tongue2",.15],[.76,"tongue3",.12]]);t.tube(gn(_n(Kt(f),13),w=>[r*.05*(1-w**3)**.6+.002,r*.013*(1-.5*w)+.001],{sides:10,front:a}),{uv:(w,S)=>[.02+.96*w,.02+.96*S],hold:x});for(const w of[e,t])ym(w,n)}function ym(e,t){const n=24*pn/180;e.morph.aa??=new Map,e.hold.forEach((i,r)=>{const a=i.reduce((o,[s,c])=>o+(/^(jaw|tongue)/.test(s)?c:0),0);a&&e.morph.aa.set(r,Qe(Te(Gi(Te(e.at[r],t.jaw),[1,0,0],n),Te(e.at[r],t.jaw)),a))})}const fa=1.42;function Ig(e,t){const{at:n,radius:i,gaze:r}=t.eye,[a,o]=e.mark,s=28,c=12,{ahead:l,above:p,calm:d,most:u}=xa(t),m=Array.from({length:c+1},(h,f)=>Array.from({length:s+1},(x,w)=>{const S=w/s*2*pn,R=f/c*Ar(fa,u(S)+.2),T=Z(Qe(l,qn(S)),p,mn(S)),b=Z(Qe(r,qn(R)),T,mn(R)),y=.49*(R/fa);return e.point(Z(n,b,i*(1-.1*k(R-d(S),.03,.22))),b,[.5+y*qn(S),.5-y*mn(S)],[["leftEye",1]])})),v=St(l,p)[0]*r[0]>0;for(let h=0;h<c;h++)for(let f=0;f<s;f++){const[x,w,S,R]=[m[h][f],m[h+1][f],m[h+1][f+1],m[h][f+1]];v?e.index.push(x,w,S,x,S,R):e.index.push(x,S,w,x,R,S)}const _=e.at.length;e.mirror(a,o);for(const[h,f,x,w]of[["blinkLeft",a,_,r],["blinkRight",_,e.at.length,Jt(r)]]){const S=e.morph[h]??=new Map;for(let R=f;R<x;R++)S.set(R,Qe(w,-.28*i))}}const{sin:Mn,PI:Tn,min:Vr,max:us}=Math,El={web1:[.006,.01,.655,.22],web2:[.006,.24,.655,.45],web3:[.006,.47,.655,.68],front:[.006,.7,.655,.8],bone:[.006,.82,.655,.99],arm:[.672,.01,.994,.99]},tr=e=>{const[t,n,i,r]=El[e];return(a,o)=>[se(t,i,a),se(n,r,o)]},ds=[0,.36,.7],Lm={scalloped:{deep:1,tear:0},straight:{deep:.4,tear:0},ragged:{deep:1.05,tear:.17}};function Ng(e,t,n,i){for(const r of n.wings)Um(e,t,n,r,i)}function Um(e,t,n,i,r="scalloped"){const{deep:a,tear:o}=Lm[r],s=(F,G,P)=>G===0||G===P?0:o*[.25,1,.1,.7,0,.55][(G*7+F*5)%6]*(.6+.4*pt(G,F)),{k:c}=n,{ribs:l,wrist:p,elbow:d,shoulder:u,limb:m,span:v,thumb:_}=i,h=F=>"left"+i.name+F,[f,x]=e.mark,[w,S]=t.mark,R=F=>di([[-1,h("Hand"),0],...ds.map((G,P)=>[G,h(l[F].name+"ABC"[P]),P?.13:.03])]);l.forEach((F,G)=>{const P=[0,.004,.012,.026,.05,...Array.from({length:17},(le,V)=>(V+2)/18)].map(F.at),N=[.034,.026,.024,.023][G]*m,z=R(G),J=tr("bone");e.tube(gn(P,le=>{const V=ds.reduce((O,B)=>us(O,1-Math.abs(le-B)/.06),0);return N*(se(1,.3,le**.8)+.2*k(V,0,1)+.35*k(le,.12,0))*Math.sqrt(1-(1-Vr(1,le/.022+.02))**2)},{sides:9}),{uv:(le,V)=>J(V,(G+.06+.88*le)/4),hold:le=>z(le)});const Q=F.at(1),ne=ze(Te(Q,F.at(.9))),de=[.15,.11,.09,.08][G]*m**.5,me=_n(Kt([Z(Q,ne,-.02),Z(Q,ne,.45*de),Z(Z(Q,ne,de),F.ahead,G?-.1*de:-.35*de)]),6);t.tube(gn(me,le=>N*.5*(1-le)**.7+.001,{sides:6}),{uv:(le,V)=>[.52+.2*le,.02+.96*V],hold:()=>z(1)})});const b=(F=>[...Array.from({length:F},(G,P)=>(P/F)**.92*.985),1])(16);for(let F=0;F<3;F++){const[G,P]=[l[F],l[F+1]],[N,z]=[R(F),R(F+1)],J=tr("web"+(F+1)),Q=[.2,.19,.18][F]*a,ne=me=>1-Q*(4*me*(1-me))**.75-s(F,Math.round(12*me),12),de=Array.from({length:13},(me,le)=>{const V=le/12;return b.map(O=>{const B=.02+.975*O*ne(V),q=tt(G.at(B),P.at(B),V);return Z(q,[0,1,0],.055*G.length*Mn(Tn*V)*Mn(Tn*Vr(1,O*.82)))})});e.sheet(de,{uv:(me,le,V,O)=>J(b[O],me),hold:(me,le,V,O)=>{const B=.02+.975*b[O]*ne(me);return Di(N(B),z(B),me)},edge:["end"]})}const{skin:y}=Xi(n),g=[ze(Te(d,u)),ze(Te(p,d))].map(F=>ze(St(F,[0,1,0]))),E=.028*m,L=di([[-1,i.bone,0],[.06,h("Shoulder"),.1],[.24,h("UpperArm"),.14],[1,h("LowerArm"),.2],[1.96,h("Hand"),.08]]),I=(F,G)=>{const P=i.name?v/c.wings:1,N=Z(u,[-.05*c.bulk*P,-.015*P,(G>0?-.03:.05)*P]),z=F<1?tt(N,d,F):tt(d,p,F-1),J=tt(z,tt(N,p,F/2),.32*Mn(Tn*qe(F/2))**6);return Z(J,tt(g[0],g[1],k(F,.7,1.3)),G*E)};{const F=tr("arm"),G=l[3],P=R(3),N=16,[[z,J],[Q,ne]]=i.flank,de=ge=>se(z,Q,ge),me=ge=>y(de(ge),se(J,ne,ge),.02).at,le=ge=>I(2-2*ge,1),V=me(1),O=G.at(.995),[B,q,ce,ee]=[le(0),O,le(1),V],we=ge=>{const ae=tt(O,V,ge);return Z(Z(ae,Te(d,ae),.36*se(a,1,.5)*(4*ge*(1-ge))**.8+.7*s(3,Math.round(ge*N),N)),[0,1,0],-.05*Mn(Tn*ge))},Ue=Array.from({length:N+1},(ge,ae)=>{const ve=ae/N;return b.map(ue=>{const Le=Z(Z(tt(G.at(.995*ue),me(ue),ve),le(ve),1-ue),we(ve),ue),Xe=tt(tt(B,q,ue),tt(ce,ee,ue),ve);return Z(Te(Le,Xe),[0,1,0],.07*v*Mn(Tn*ve)*Mn(Tn*Vr(1,ue*.85)))})}),D=ge=>ge.reduce((ae,ve,ue)=>[...ae,ue?ae[ue-1]+rt(Te(ve,ge[ue-1])):0],[]),Ne=b.map((ge,ae)=>D(Ue.map(ve=>ve[ae]))),be=Ue.map(D);e.sheet(Ue,{uv:(ge,ae,ve,ue)=>F(b[ue],ge),hold:(ge,ae,ve,ue)=>{const[Le,Xe,Be]=[ve,N/2,N].map($=>Ne[ue][$]),A=Le<Xe?Le/Xe:(Be-Le)/(Be-Xe),M=[[Le<Xe?P(.995*b[ue]):Zn(de(b[ue])),us(0,1/(A+1e-4)-1)],[L(2-2*ge),Be/2*(1/(be[ve][ue]+1e-4)-.4/be[ve].at(-1))],[[[h("Web"),1]],2.6]],X=new Map;for(const[$,j]of M)for(const[U,ie]of $)X.set(U,(X.get(U)??0)+ie*j);return[...X]},edge:["end"]})}{const F=tr("front"),G=12,P=ne=>se(.36,1.94,ne),[N,z]=[I(P(0),-.4),I(P(1),-.4)],J=ne=>{const de=tt(N,z,ne);return Z(de,Te(d,de),.42*Mn(Tn*ne)**.6)},Q=Array.from({length:G+1},(ne,de)=>{const me=de/G;return[0,.25,.5,.75,.96,1].map(le=>Z(tt(I(P(me),-.4),J(me),le),[0,1,0],.03*Mn(Tn*le)*Mn(Tn*me)))});e.sheet(Q.toReversed(),{uv:(ne,de)=>F(1-ne,de),hold:(ne,de)=>Di(L(P(1-ne)),Di([[h("UpperArm"),1]],[[h("LowerArm"),1]],k(1-ne,.1,.9)),de*.7),edge:["end"]})}const H=(F,G,P,N,z,J)=>{const Q=_n(Kt([Z(F,G,-.03),Z(F,G,.5*N),Z(Z(F,G,N),P,.45*N)]),8);t.tube(gn(Q,ne=>z*(1-ne)**.72+.001,{sides:8}),{uv:(ne,de)=>[.52+.2*ne,.02+.96*de],hold:()=>[[J,1]]})};H(Z(p,_,.045*m),_,[0,-.4,.1],.21*c.spikes**.35*m,.029*m,h("Thumb")),H(Z(tt(u,d,.86),[0,.03*m,0]),ze([-.12,.86,-.5]),[0,-.1,-.5],.15*c.spikes**.7*m,.03*m,h("UpperArm")),e.mirror(f,x),t.mirror(w,S)}const{abs:mt,max:ht,min:Yt,floor:Qt,sin:ln,cos:vr,PI:_i,hypot:mi,atan2:Pm,exp:hs}=Math,jt=Object.fromEntries(gr.map((e,t)=>[e,t])),Ot=gr.length,Dm=["saddle","stripes","spots","bands","plain"];function Ct(e,t){const n=Am(e,t),i=new Uint8Array(768),r=[0,0,0];for(let a=0;a<256;a++){n(a/127.5-1,r);for(let o=0;o<3;o++)i[3*a+o]=qe(r[o],0,255)+.5}return i}const Dn=e=>qe((e+1)*127.5,0,255),Sl=e=>{const t=al(e),n=new Uint8Array(768);for(let i=0;i<256;i++)n.set(t(i/255),3*i);return n},Ml=()=>Sl([[0,"#4a2413"],[.3,"#9a5a1c"],[.5,"#dc9c30"],[.64,"#ffd76a"],[.72,"#fffbe2"],[.8,"#ffe184"],[1,"#fff5cc"]].map(([e,t])=>[e,...Ei(t)]));function Og(e){const t=Ei(e),n=r=>t.map((a,o)=>a*r*[1,.92,.95][o]),i=r=>t.map(a=>se(a,255,r));return Sl([[0,...n(.26)],[.3,...n(.6)],[.5,...t],[.64,...i(.38)],[.72,...i(.9)],[.8,...i(.5)],[1,...i(.75)]])}const Ei=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Im=e=>"#"+e.map(t=>Math.round(qe(t,0,255)).toString(16).padStart(2,"0")).join("");function Nm(e,t){const n=Ei(e).map(u=>se(u,255,.35)),i=n[0]*.3+n[1]*.59+n[2]*.11,r=t*_i/180,[a,o,s]=n.map(u=>u-i),[c,l]=[a-.5*(o+s)+28,.866*(o-s)+10],[p,d]=[c*vr(r)-l*ln(r),c*ln(r)+l*vr(r)];return Im([i+2/3*p,i-p/3+d/1.732,i-p/3-d/1.732])}const ps=1.55,ii={row:0,column:0,edge:0,tip:0,across:0};function ua(e,t){let n=Qt(t+ps);for(;;n--){const i=(n-t)/ps;let r=Math.round(e);r+n&1&&(r+=e>r?1:-1);const a=e-r,o=i<=0?1.01:1-i**1.75;if(mt(a)<=o||i<=0)return ii.row=n,ii.column=r,ii.edge=i<=0?1:(o-mt(a))*se(1,.62,i),ii.tip=ht(0,i),ii.across=a,ii}}const ms={saddle(e,t,n){const i=.17+.13*ln(t*.42)+.06*ln(t*.97+1.3)+.1*(n-.5);return k(e,i+.03,i-.03)},stripes(e,t,n){const i=t/7.2+.1*ln(t*.31),r=Qt(i),a=mt(i-r-.5)*2,o=.34+.16*pt(r,5);return ht(k(e,.1,.05),a<.62*(1-e/o)+.12*(n-.5)?1:0)},spots(e,t,n,i){let r=k(e,.09,.04);const a=Qt(i/4.6),o=Qt(t/5.4);for(let s=-1;s<=1;s++)for(let c=-1;c<=1;c++){const l=pt(a+c,o+s);if(l<.22)continue;const p=mi((a+c+.3+.4*pt(o+s,a+c))*4.6-i,((o+s+.3+.4*pt(a+c+9,o+s))*5.4-t)*.8);p<(1.1+1*l)*k(e,.62,.3)&&(r=ht(r,p>.62*(1.1+l)||l<.5?1:.35))}return r},bands(e,t,n){const i=(t+1.2*n)/8.5;return i-Qt(i)<.42-.2*e?1:k(e,.08,.04)},plain:(e,t,n)=>k(e+.06*(n-.5),.13,.07)},gs=new Set(["pads","toes","palm"]);function Om(e,t,n,i,r,a){const o=.03*ln(n*.55)+.05*(a-.5);return e==="trunk"||e==="tail"?t<.2+o?1:0:e==="head"?t<.2+.5*o?1:0:e==="leg"?mt(i-5)<3.4+30*o&&r<.3?1:0:e==="arm"&&t<.46+o?1:0}const Fm=1.72,Bm=.86;function*Fg(e,t,n,{pattern:i="saddle",head:r,old:a=!1}={}){const o=n*n,s=new Uint8Array(o),c=new Int8Array(o),l=new Uint8Array(o),p=new Uint8Array(o),d=new Uint8Array(o),u=new Uint8Array(o),m=new Uint8Array(o),v=new Uint8Array(o),{mesh:_,atlas:h,parts:f,owner:x,offset:w}=e,S=_.size,R=_.start.length-1,T=ms[i]??ms.saddle,b=new Float64Array(Ot+5),y=Array.from({length:3},()=>new Float64Array(Ot+5)),g=t==="head",E=(L,I)=>{const H=b[jt.under],F=b[jt.place],G=b[Ot+3],P=b[Ot+4],N=b[jt.open],z=b[jt.limb];let J=(a?.26:.1)*(.5-H),Q=0,ne=0,de=0,me=a?Bm:1,le=ua(G*me,P*me),V=0;a&&(V=Om(I,H+(le.column/me-G)/16,le.row/me,le.column/me,z,pt(le.column+31,le.row+7))*N,V<.5&&(le=ua(G*(me=Fm),P*me)));const O=pt(le.column+31,le.row+7),B=le.column/me,q=le.row/me,ce=H+(B-G)/16;I==="trunk"||I==="tail"?Q=T(ht(0,ce),q,O,B)*N:I==="leg"||I==="arm"?Q=ht(i==="plain"?0:T(ht(0,(H-.3)*1.25),q+3,O,B)*k(N,.5,1)*k(z,.9,.3),.85*k(z+.1*(O-.5),.55,.95)):gs.has(I)&&(Q=.85);let ee=b[jt.relief]*se(.45,1,N);if(gs.has(I)&&(ee*=.5),V<.5?ee*=se(a?.3:.55,1,k(xt(G*.13+3,P*.11+8),.35,.65))*se(1,.72,k(H,.2,.55)):ee=ht(ee,.85),I==="trunk"||I==="tail"||g&&I==="head"){const D=(g?2.6:2.3)*(a?.62:1),Ne=(1-H)*16,be=(a?.012:.018)*Ne*Ne,ge=(P+be)/D,ae=Qt(ge),ve=ge-ae,ue=g?.71:.705+.022*vr((ve-.5)*2*_i)+.012*pt(ae,3);if(ne=g?k(H,ue-.012,ue+.012):k(H,ue-.008,ue+.008),ne>0&&(!g||F<1.035)){const Le=k(ve,.1,.02)*se(1,.6,g?1:0);J=se(J,.06+.14*k(ve,.95,.15)-.62*Le+.16*k(ve,.1,.17)*k(ve,.32,.17)-(a?.22*k(H,.8,.7):0),ne),ee*=1-ne}J-=.2*k(mt(H-ue),.035,0)*(1-ne)}else if(I==="leg"||I==="arm"){J+=.12*k(H,.5,.68)*(1-z);const D=I==="leg"&&a?k(mt(G-7.5),3.1,2.8)*k(z,.38,.44):0;if(D){const Ne=P*.95+.05*(G-7.5)**2-Qt(P*.95+.05*(G-7.5)**2);J=se(J,J+.1+.2*k(Ne,.9,.2)-.6*k(Ne,.13,.03)-.4*k(mt(G-7.5),2.5,2.9),D),ee*=1-D}}if(ee>.02){const D=k(le.edge,.17,.03),Ne=k(le.tip,.35,.8)*k(le.edge,.12,.34)*k(mt(le.across),.5,.1);let be=.12*(O-.5)+.2*(le.tip-.45)-.55*D+.34*Ne;V>.5&&(be+=.24*k(le.across,.02,.1)*k(le.across,.34,.12)*le.tip-.2*k(le.across,0,-.05)*k(le.across,-.3,-.05)*k(le.edge,.05,.3)-.25*k(le.edge,.3,.05)),c[L]=127*qe(ee*be,-1,1)}let Ue=I==="trunk"||I==="tail"?Q*k(le.edge,.05,.3)*se(.45,1,O):0;if(m[L]=255*qe(1.25*(xt(G*.1+5,P*.085)-.5)+.4*(O-.5)+.5),J+=.05*(xt(b[Ot]*9+40,b[Ot+1]*9+b[Ot+2]*9)-.5),J-=.75*b[jt.shade]*(b[jt.flesh]>.5?0:1),z>.5&&(J-=.1*k(z,.5,1)),g&&I==="head"){const[D,Ne,be]=r.inverse(b[Ot],b[Ot+1],b[Ot+2]),ge=mt(D),ae=H+(le.column-G)/16+.05*(O-.5),ve=ht(k(H,.27,.255)*k(be,.62,.5),k(ae,.215,.2))*k(be+.05*(O-.5),.9,.87),ue=k(mt(Ne-.09-(.34-be)*.22),.05*k(be,.02,.3)+.012,.004)*k(be,.36,.3)*k(ge,.12,.15),Le=k(mt(Ne-.052+(be-.5)*.1),.018*k(be,.8,.5)+.002,.001)*k(be,.45,.5)*k(be,.82,.76)*k(ge,.05,.08);Q=ht(ve*(i==="plain"?.8:1),ue,Le),Ue=ht(ue,Le);const Xe=mi((ge-.05)/.017,(Ne-.052-(be-.9)*.3)/.012,(be-.905)/.026);de=ht(de,k(Xe,1.15,.85)),J+=.1*k(Xe,1.9,1.25)*k(Ne,.04,.06);const Be=k(mt(H-.7),.05,.012)*k(be,.25,.3);J-=.3*Be,de=ht(de,k(b[jt.ink],.42,.6)),b[jt.relief]<.2&&be<.6&&(Q=ht(Q,k(b[jt.ink],.06,.32)*.9),J-=.35*k(b[jt.ink],.02,.4))}if(I==="mouth"){const D=k(b[jt.flesh],.25,.6);s[L]=Dn(.12-1.15*b[jt.shade]+.1*(xt(G*3,P*3)-.5)),d[L]=D>.5?255:90,D<=.5&&(l[L]=180);return}s[L]=Dn(J),l[L]=255*qe(Q),p[L]=255*qe(ne),u[L]=255*qe(Ue*(1-ne)),d[L]=127*qe(de)};for(let L=0;L<R;L++){L%256===255&&(yield);const I=f[x[L]];if((I==="head"||I==="mouth")!==g)continue;const H=_.start[L];if(!((_.data[_.index[H]*S]+_.data[_.index[H+2]*S])/2<-1e-5))for(const G of[[0,1,2],[0,2,3]]){const[P,N,z]=G.map((le,V)=>{const O=_.index[H+le]*S,B=h.index[H+le]*4,q=y[V];for(let ce=0;ce<Ot;ce++)q[ce]=_.data[O+w.paint+ce];for(let ce=0;ce<3;ce++)q[Ot+ce]=_.data[O+ce];return q[Ot+3]=h.data[B+2],q[Ot+4]=h.data[B+3],[h.data[B]*n,h.data[B+1]*n]}),J=(N[0]-P[0])*(z[1]-P[1])-(N[1]-P[1])*(z[0]-P[0]);if(mt(J)<1e-9)continue;const Q=ht(0,Qt(Yt(P[0],N[0],z[0])-.5)),ne=Yt(n-1,Math.ceil(ht(P[0],N[0],z[0]))),de=ht(0,Qt(Yt(P[1],N[1],z[1])-.5)),me=Yt(n-1,Math.ceil(ht(P[1],N[1],z[1])));for(let le=de;le<=me;le++)for(let V=Q;V<=ne;V++){const O=V+.5,B=le+.5,q=((O-P[0])*(z[1]-P[1])-(B-P[1])*(z[0]-P[0]))/J,ce=((N[0]-P[0])*(B-P[1])-(N[1]-P[1])*(O-P[0]))/J,ee=1-q-ce;if(ee<-1e-6||q<-1e-6||ce<-1e-6)continue;const we=le*n+V;if(!v[we]){for(let Ue=0;Ue<Ot+5;Ue++)b[Ue]=y[0][Ue]*ee+y[1][Ue]*q+y[2][Ue]*ce;E(we,I),v[we]=1}}}}return{size:n,light:s,fine:c,mark:l,pale:p,extra:d,glow:u,play:m,bleed:Hm(v,n,7)}}function Hm(e,t,n){const i=[];let r=[];for(let a=1;a<t-1;a++)for(let o=1;o<t-1;o++){const s=a*t+o;e[s]&&!(e[s-1]&&e[s+1]&&e[s-t]&&e[s+t])&&r.push(s)}for(let a=0;a<n;a++){const o=[];for(const s of r)for(const c of[-1,1,-t,t]){const l=s+c;if(l<0||l>=e.length||e[l])continue;const p=l%t;p===0||p===t-1||(e[l]=1,i.push(l,s),o.push(l))}r=o}return Int32Array.from(i)}function Bg({size:e,light:t,fine:n,mark:i,pale:r,extra:a,glow:o,play:s,bleed:c},l,p=60,d="none"){const u=e*e,m=new Uint8ClampedArray(4*u),v=Ct(l.scales),_=Ct(l.markings),h=d==="gilded"?Ml():Ct(l.belly,{rich:.5}),f=d==="opal"?Array.from({length:24},(T,b)=>Ct(Nm(l.scales,(b/23-.5)*250))):null,x=d==="glow"?Ct(l.eyes,{glow:1}):null,w=Ct(l.mouth??"#c2485a",{cool:30,deep:.86}),S=_.subarray(66,69),R=p/100;for(let T=0,b=0;T<u;T++,b+=4){const y=3*ht(0,Yt(255,Math.round(t[T]+R*n[T])));if(a[T]>128)m[b]=w[y],m[b+1]=w[y+1],m[b+2]=w[y+2];else{const g=i[T]/255,E=r[T]/255,L=Yt(1,a[T]/127),I=f?f[s[T]*24>>8]:v,H=x?o[T]/255:0;for(let F=0;F<3;F++){let G=I[y+F]+(_[y+F]-I[y+F])*g;G+=(h[y+F]-G)*E,H&&(G+=(x[600+F]-G)*.85*H),m[b+F]=G+(S[F]-G)*L}}m[b+3]=255}for(let T=0;T<c.length;T+=2){const[b,y]=[4*c[T],4*c[T+1]];m[b]=m[y],m[b+1]=m[y+1],m[b+2]=m[y+2]}return{width:e,height:e,data:m}}function Hg({size:e,width:t=e,height:n=e,glow:i},r){const a=t/2,o=n/2,s=new Uint8ClampedArray(4*a*o),c=Ei(r);for(let l=0,p=0;l<o;l++)for(let d=0;d<a;d++,p+=4){const u=2*(l*t+d),m=(i[u]+i[u+1]+i[u+t]+i[u+t+1])/1020;for(let v=0;v<3;v++)s[p+v]=.72*c[v]*m;s[p+3]=255}return{width:a,height:o,data:s}}function km(e,t){const n=[];for(let i=0;i<t;i++){const r=i%2?1:0,a=.04+.8*((i+.5*pt(i,e))/t),o=Yt(1.05,a+.32+.3*pt(i,e+1)),s=r?.5+.12*(pt(i,e+2)-.2):.5-.12*(pt(i,e+2)-.2);n.push({from:r,start:a,end:o,stop:s,bow:.55+.25*pt(i,e+3)})}return n}function kg(e,t="saddle",n=!1){const i=e/2,r=new Uint8Array(e*i),a=new Uint8Array(e*i),o=new Uint8Array(e*i),s=new Uint8Array(e*i),c=(l,p,d,u,m,v=0)=>{const _=p*e+l;s[_]=255*qe(v),r[_]=Dn(d),a[_]=255*m+.5,o[_]=u};return Object.entries(El).forEach(([l,[p,d,u,m]],v)=>{const _=ht(0,Qt(p*e)-5),h=Yt(e-1,Math.ceil(u*e)+5),f=ht(0,Qt(d*i)-5),x=Yt(i-1,Math.ceil(m*i)+5),w=km(v*17+3,(l==="arm"?13:9)*(n?2:1)),S=(l==="arm"?.62:1)*(n?.72:1);for(let R=f;R<=x;R++)for(let T=_;T<=h;T++){const b=qe((R/i-d)/(m-d)),y=qe((T/e-p)/(u-p));if(l==="bone"){const F=b*4%1,G=y*26%1,P=mt(F-.5)*2;c(T,R,.05-.25*k(G,.12,.02)+.12*k(P,.5,.9)-.12*k(y,.5,1),1,.75);continue}const g=Yt(b,1-b),E=l==="front"?Yt(1,2*g):g;let L=.05+.2*k(y,.1,.85)-.34*hs(-E/.055)-.12*hs(-E/.2);if(L-=.2*k(y,.22,0),L+=.13*k(xt(y*9+v*5,b*5),.45,.8)*k(g,.05,.25),L+=.05*(xt(y*40,b*26+v)-.5),n){const F=xt(b*34+v*9,y*2.2)-.5;L+=(F>0?.2:.3)*F*k(y,.95,.35)-.16*k(xt(y*7+20,b*4+v*3),.55,.85)-.1*k(y,.55,.05)}let I=0,H=0;if(l!=="front"){for(const P of w){const N=(y-P.start)/(P.end-P.start);if(N<0||N>1)continue;const z=se(P.from,P.stop,N**P.bow)+.012*ln(N*14+P.start*40),J=.0085*S*(1-.72*N),Q=mt(b-z)*se(1,.75,N),ne=k(Q,J*1.5,J*.4)*(1-.45*N);L-=.3*ne,H=ht(H,ne,.35*k(Q,J*6,J)*(1-N)),L+=.08*k(Q,J*3.2,J*1.5)*k(Q,J*.9,J*1.5)}const F=n?.09+.1*mt(ln(b*_i*7))**1.5*(.5+xt(b*9,v))+.05*xt(b*31,v+4):.1+.07*mt(ln(b*_i*5))+.03*xt(b*9,v),G=k(1-y,F,F-.03);t!=="plain"&&(I=G*.75),L-=.16*G,L+=.35*k(y,.985,.995)}else L-=.1*k(y,.8,1);c(T,R,L,0,I,H)}}),{width:e,height:i,light:r,mark:a,bone:o,glow:s}}function zg({width:e,height:t,light:n,mark:i,bone:r,glow:a},o,s="none"){const c=new Uint8ClampedArray(4*e*t),l=s==="glow"?Ei(o.eyes):null,p=Ct(o.wings,{cool:26,rich:.1}),d=Ct(o.scales),u=Ct(o.markings);for(let m=0,v=0;m<n.length;m++,v+=4){const _=3*n[m],h=r[m]?d:p,f=i[m]/255,x=l?a[m]/255:0;for(let w=0;w<3;w++)c[v+w]=h[_+w]+(u[_+w]-h[_+w])*f,x&&(c[v+w]+=(Yt(255,l[w]+40)-c[v+w])*.8*x);c[v+3]=255}return s==="starlit"&&zm({width:e,height:t,data:c,light:n,bone:r},o.wings),{width:e,height:t,data:c}}function zm({width:e,height:t,data:n,light:i,bone:r},a){const o=Ct("#2b2a6b",{cool:10}),s=Ei(a),c=1024/e;for(let l=0,p=0;l<t;l++)for(let d=0;d<e;d++,p++){if(r[p])continue;const[u,m]=[d*c,l*c],v=k(.6*xt(u/74,m/58)+.28*xt(u/27+9,m/25)+.12*xt(u/9,m/9),.42,.78),_=3*i[p];for(let h=0;h<3;h++)n[4*p+h]=o[_+h]*(1-.3*v)+s[h]*(.12+.75*v)*(.35+i[p]/255)}for(let l=0;l<900;l++){const p=pt(l,1)*e,d=pt(l,2)*t,u=(.7+2.4*pt(l,3)**5)/c,m=Math.ceil(4*u);for(let v=ht(0,Qt(d-m));v<Yt(t,d+m);v++)for(let _=ht(0,Qt(p-m));_<Yt(e,p+m);_++){const h=v*e+_;if(r[h])continue;const[f,x]=[mt(_-p)/u,mt(v-d)/u],w=ht(k(mi(f,x),1.1,.5),u*c>1.6?k(f*x*6+ht(f,x)*.3,1.1,.1):0);for(let S=0;S<3;S++)n[4*h+S]+=([255,250,235][S]-n[4*h+S])*w}}}function Gg(e,t,n="none",i=!1){const r=new Uint8ClampedArray(4*t*t),a=n==="gilded",o=a?Ml():Ct(e.horns,{cool:30,rich:.1,deep:.8}),s=Ct("#f4ecd8",{cool:40});for(let c=0,l=0;c<t;c++)for(let p=0;p<t;p++,l+=4){const d=(p+.5)/t,u=(c+.5)/t;let m,v=o;if(d<.5){const h=d/.5,f=u+.012*ln(h*4*_i),x=(i?26*f**.86+.5*xt(f*30,h*3):f*17)%1;m=.12-.62*k(u,.45,1)-.3*k(u,.12,0)+.06*(xt(h*30,u*5)-.5),i&&(m+=.34*(xt(Math.abs(h-.5)*46,u*2.6+7)-.5)-.28*k(u,.3,.02)),m-=(.3*k(x,.2,.04)-.14*k(x,.2,.34)*k(x,.62,.34))*k(u,.88,.5)}else if(d<.75){const h=(d-.52)/.2;m=-.02-.72*k(u,.2,.95)+.3*k(mt((h+.12)%1-.5),.13,.03)*k(u,1,.3)-.25*k(u,.12,0)}else v=s,m=.1-.5*k(u,.32,.02)+.3*k(u,.4,.9);a&&v===o&&(m=qe(.55*m+.12+.42*vr((d<.5?d/.5:(d-.52)/.2)*4*_i+2*ln(u*5)),-1,1));const _=3*(Dn(m)|0);r[l]=v[_],r[l+1]=v[_+1],r[l+2]=v[_+2],r[l+3]=255}return{width:t,height:t,data:r}}function Vg(e,t,{iris:n,slit:i,tall:r,white:a,light:o}){const s=new Uint8ClampedArray(4*t*t),c=Ct(e.eyes,{cool:34,rich:-.1,deep:.9,glow:.85}),l=parseInt(a.slice(1,3),16)<128,p=Ct(a,{cool:60,rich:-.6,deep:.8}),d=[0,0,0],u=(v,_,h,f)=>{d[0]+=(v-d[0])*f,d[1]+=(_-d[1])*f,d[2]+=(h-d[2])*f},m=fa/.49;for(let v=0,_=0;v<t;v++)for(let h=0;h<t;h++,_+=4){const f=((h+.5)/t-.5)*m,x=(.5-(v+.5)/t)*m,w=mi(f,x),S=Pm(x,f),R=m/t*1.2;let T=3*(Dn(.1-.75*k(x,.1,.62))|0);if(d[0]=p[T],d[1]=p[T+1],d[2]=p[T+2],l&&u(c[600],c[601],c[602],.55*k(w,n*1.7,n*.9)),w<n+R){const g=w/n,E=xt(S*22+60,g*3)-.5;let L=se(.5,-.52,k(x/n,-.62,.72))+.26*E*k(g,.3,.6);L+=.3*k(mt(g-.56),.1,0)*k(x,.35,-.2),L-=(l?.2:.75)*k(g,.84,.97),l&&(L+=.35),T=3*(Dn(L)|0),u(c[T],c[T+1],c[T+2],k(w,n+R,n-R));const I=qe(1-(x/r)**2),H=mt(f)-i*I**(i>.15?.55:.8);mt(x)<r+.05&&(T=3*(Dn(.62)|0),u(c[T],c[T+1],c[T+2],.65*k(H,.075,.02)*k(x,.4,-.3)*I),u(20,8,22,k(H,R,-R)*(mt(x)<r?1:0)))}const b=mi((f-.27)/(.15*o),(x-.25)/(.19*o)),y=mi((f+.27)/(.075*o),(x+.3)/(.085*o));u(255,255,255,k(b,1.06,.94)),u(255,250,240,.85*k(y,1.1,.9)),s[_]=d[0],s[_+1]=d[1],s[_+2]=d[2],s[_+3]=255}return{width:t,height:t,data:s}}const{sin:nr,cos:Wr,PI:Li,max:ir}=Math,Gm=2*Li,Xr=[1,0,0],_s=[0,1,0],vs=[0,0,1],Es=(e,t)=>oa([t,e,St(t,e)]),ri=(e,t,n,i)=>ct(Es(n,fn(i,n)),sn(Es(e,fn(t,e)))),Vm=([e,t,n,i])=>[e,-t,-n,i],Wm=ze([.3,.75,.6]),Xm=(e,t)=>{const n=.85*t,i=.145*t;return e>n?n+i*(1-Math.exp((n-e)/i)):e},Ym=[-.6,.3,.2,.1];class Vi{turns={};stretch={};grow={};slide={};shift=[0,0,0];blink=0;constructor(t){this.p=t,this.bind=Object.fromEntries(t.joints.map(n=>[n.name,n]))}set(t,n=0,i=0,r=0){this.turns[t]=ct(Pt(vs,r),ct(Pt(_s,i),Pt(Xr,n)))}pair(t,n=0,i=0,r=0,a){this.set("left"+t,n,i,r);const[o,s,c]=a??[n,i,r];this.set("right"+t,o,-s,-c)}blend(t,n){const i=[0,0,0,1];for(const r of new Set([...Object.keys(this.turns),...Object.keys(t.turns)]))this.turns[r]=ui(this.turns[r]??i,t.turns[r]??i,n(r));for(const r of new Set([...Object.keys(this.stretch),...Object.keys(t.stretch)]))this.stretch[r]=se(this.stretch[r]??1,t.stretch[r]??1,n(r))}world(t){const{parent:n,at:i}=this.bind[t],r=this.turns[t]??[0,0,0,1];if(!n)return{turn:r,at:i};const a=this.world(n),o=Qe(Te(i,this.bind[n].at),this.stretch[t]??1),s=Z(a.at,Ut(a.turn,this.slide[t]?Z(o,this.slide[t]):o));return{turn:ct(a.turn,r),at:t==="hips"?Z(s,this.shift):s}}put(t,n,i){const{parent:r,at:a}=this.bind[t],o=this.world(r),s=sn(o.turn);this.turns[t]=ct(s,i),this.slide[t]=Te(Ut(s,Te(n,o.at)),Te(a,this.bind[r].at))}carry(t){const{at:n,axes:i}=this.bind[t],{at:r,turn:a}=this.world(t),o=this.grow[t];return s=>{let c=Te(s,n);return o&&(c=i.reduce((l,p,d)=>Z(l,p,nn(c,p)*o[d]),[0,0,0])),Z(r,Ut(a,c))}}foot(t,n,{lift:i=0,tilt:r=0,yaw:a=0,splay:o=0}={}){const s=t==="left"?1:-1,c=Q=>[Q[0]*s,Q[1],Q[2]],{hip:l,knee:p,heel:d,ball:u}=this.p.leg,[m,v,_,h]=[l,p,d,u].map(c),f=this.world("hips"),x=Z(f.at,Ut(f.turn,Te(m,this.bind.hips.at))),w=Pt(_s,a*s),S=Ut(w,Ut(Pt(Xr,i),Te(_,h)));let R=Z(n,S);const T=rt(Te(v,m)),b=rt(Te(_,v));let y=Te(R,x),g=rt(y);const E=(T+b)*.992;g>E&&(R=Z(x,ze(y),E),y=Te(R,x),g=E);const L=ze(y),I=(T*T-b*b+g*g)/(2*g),H=Math.sqrt(ir(0,T*T-I*I)),F=Ut(f.turn,Ut(w,[.16*s+o*s,.1,1])),G=ze(Z(F,L,-nn(F,L))),P=Z(Z(x,L,I),G,H);let N=f.turn;const z=(Q,ne,de,me)=>{const le=ct(Ea(Ut(N,ze(Te(de,ne))),ze(me)),N);this.turns[t+Q]=ct(sn(N),le),N=le};z("UpperLeg",m,v,Te(P,x)),z("LowerLeg",v,_,Te(R,P)),z("Foot",_,h,Te(n,R));const J=ct(w,Pt(Xr,r));this.turns[t+"Toes"]=ct(sn(N),J)}hang(t,n){const i=r=>Math.sin(r*Li/180);return ir(0,this.p.foot*(.2*i(t+.5*n)+.33*i(t+1.5*n)))}curl(t,n){const i=(r,a)=>this.set(t+r,a);for(const r of["OuterToe","MiddleToe","InnerToe"])i(r+"1",n*.5),i(r+"2",n);i("BackToe1",-n*.4),i("BackToe2",-n*.6)}prop(t,n,{elbow:i=[.75,.5,-.8],shrug:r=0,fan:a=[28,50],out:o=[20,9],cup:s=0,free:c=0}={}){if(this.rear)return;const l=t==="left"?le=>le:Vm,{arm:p,wings:d}=this.p,{ribs:u,thumb:m}=d[0],{chest:v,leftShoulder:_}=this.bind,h=this.world("chest"),f=l(h.turn),x=Z(t==="left"?h.at:Jt(h.at),Ut(f,Te(_.at,v.at))),w=k(c,0,1),S=(le,V,O)=>{const B=l(O?ct(sn(O),V):V);this.turns[t+le]=w>0?ui(B,this.turns[t+le]??[0,0,0,1],w):B},R=ct(f,Pt(vs,r));S("Shoulder",R,f);const T=Z(x,Ut(R,Te(p.shoulder,_.at))),[b,y]=p.lengths,g=Te(n,T),E=Xm(rt(g),b+y),L=ze(g),I=(b*b-y*y+E*E)/(2*E),H=Z(Z(T,L,I),fn(i,L),Math.sqrt(ir(0,b*b-I*I))),F=ze(Te(H,T)),G=ze(Te(Z(T,L,E),H)),P=ze(St(G,F)),N=ri(p.upper,p.back,F,P),z=ri(p.lower,p.back,G,P);S("UpperArm",N,R),S("LowerArm",z,N);const J=d.length>1,Q=le=>{const[V,O]=[se(...a,le)-(J?se(6,12,le):0),se(...o,le)+(J?8:0)].map(B=>B*Li/180);return[nr(O)*Wr(V),nr(V),-Wr(O)*Wr(V)]},ne=ze(St(u[0].way,u[3].way)),de=ze(St(Q(0),Q(1))),me=ri(ze(Z(u[1].way,u[2].way)),ne,Q(.5),de);S("Hand",me,z),S("Thumb",ri(m,ne,Ut(f,Wm),de),me),u.forEach((le,V)=>{S(le.name+"A",ri(le.way,ne,Q(V/3),de),me);for(const O of["B","C"])S(le.name+O,Pt(le.ahead,-s*.5))})}neck(t,n=0,i=0,{shape:r=[.3,.25,.22,.23],own:a=0,bend:o=[0,0,0,0],long:s=1}={}){const{neck:c}=this.p.face.pose,l=d=>[t*r[d]+a*c[d]+o[d],n*r[d],i*r[d]],p=l(0);for(let d=0;d<Yi;d++)this.set("neck"+(d+1),...l(d).map((u,m)=>u+p[m]*Ym[d])),this.stretch[d?"neck"+(d+1):"head"]=s}tail(t,{nod:n=0,swing:i=0,lift:r=0,side:a=0,lag:o=.35}={}){const s=Math.max(1,this.p.k.tail/1.9);i*=s,n*=s,o*=s;for(let c=0;c<Ht;c++){const l=c/(Ht-1),p=Gm*(t-o*l);this.set("tail"+(c+1),(r*(1-.4*l)+n*nr(p)*(.5+l))/Ht,(a+i*nr(p)*(.5+l))/Ht)}}drag(){const{p:t}=this;for(let n=1;n<=Ht;n++){const i="tail"+n,{at:r,turn:a}=this.world(i),o=Te(this.bind[i].tip,this.bind[i].at),s=Ut(a,n<Ht?o:Qe(o,1+t.trail.beyond/rt(o))),c=rt(s),l=qe((t.trail.high(Ht-n)-r[1])/c,-.9,.9),p=Math.hypot(s[0],s[2]);if(s[1]/c>=l||!p)continue;const d=(Math.asin(l)-Math.asin(s[1]/c))*180/Li,u=this.world(n>1?"tail"+(n-1):"hips").turn;this.turns[i]=ct(sn(u),ct(Pt([-s[2]/p,0,s[0]/p],d),a))}}skim(){for(const t of["left","right"])for(let n=0;n<2;n++){const i=t+"Hand",{at:r,turn:a}=this.world(i);let o=0,s;for(const c of this.p.wings[0].ribs){const l=t+c.name+"C",p=Te(this.carry(l)(this.bind[l].tip),r),d=rt(p),u=Math.hypot(p[0],p[2]),m=Math.asin(qe((.03-r[1])/d,-1,1))-Math.asin(p[1]/d);m>o&&u&&(o=m,s=[-p[2]/u,0,p[0]/u])}if(!o)break;this.turns[i]=ct(sn(this.world(t+"LowerArm").turn),ct(Pt(s,o*180/Li),a))}}wings(t,n=t){const{rear:i}=this,[r,a]=i?.raise??[0,1];for(const[o,s,c]of[["left",1,t],["right",-1,n]]){const{sweep:l=0,drop:p=0,twist:d=0,spread:u=0}=c,m=i?.limp??1,v=r+a*(c.raise??0),_=m*(c.cup??0),h=m*(c.lag??0),f=m*(1-(c.open??1)),x=(S,R,T,b)=>this.set(o+(i?"Back":"")+S,R,T*s,b*s);x("Shoulder",d*.3,l*.25+5*f,v*.3),x("UpperArm",d*.7+p*.25,l*.75+46*f,v*.7-p),x("LowerArm",0,-98*f,h*.6),x("Hand",0,88*f,h*.6-_*.3),[26,5,-16,-36].forEach((S,R)=>{const T=[-1,-.3,.35,.9][R]*u,b=_*[1,.95,.9,.85][R];x(`Finger${R+1}A`,0,S*f+T,-b*.35),x(`Finger${R+1}B`,0,S*f*.12,-b*.4),x(`Finger${R+1}C`,0,S*f*.1,-b*.45)}),x("Thumb",0,-18*f,0)}}webs(){for(const{name:t,elbow:n,web:i}of this.p.wings)for(const r of["left","right"]){const a=r==="left"?d=>d:Jt,o=r+t+"Web",s=this.carry(r+t+"Finger4C")(a(i.tip)),c=this.carry(i.bone)(a(i.tail)),l=Te(tt(s,c,.5),this.world(r+t+"LowerArm").at),p=ri(ze(a(Te(i.middle,n))),a(Te(i.tip,i.tail)),ze(l),Te(s,c));this.turns[o]=ct(sn(this.world(r+t+"UpperArm").turn),p),this.grow[o]=[1,rt(l)/rt(Te(i.middle,n)),rt(Te(s,c))/rt(Te(i.tip,i.tail))]}}follow({pose:t,loop:n,length:i,rear:{late:r,...a}},o){const s=new Vi(this.p);s.rear=a,t(s,(n?(o-r+1)%1:ir(0,o-r))*i);for(const c in s.turns)/^(left|right)Back(?!Toe)/.test(c)&&(this.turns[c]=s.turns[c])}}const{sin:yt,cos:da,PI:Bt,max:Mt,min:Tl}=Math,Ni=30,ot=(e,t=1,n=0)=>yt(tn*(e*t+n)),Yr=(e,t)=>(e%t+t)%t,Ft=(e,t)=>k(e,t-.09,t)*(1-k(e,t+.05,t+.17)),xl=[.12,.3,.34,.24],Cn=({p:e,rear:t})=>t?{open:.95,raise:56,sweep:-4,cup:10,twist:-10,spread:6}:{open:.3,raise:24,sweep:6,drop:10,cup:30,twist:-50,spread:10},Al=({arm:{shoulder:e,high:t}})=>[e[0]+.4*e[1],t,e[2]+.15*e[1]],wl=({child:e,k:t})=>-.2*t.legs*(1-e);function kn(e,{x:t=0,y:n=0,z:i=0,heels:r=[0,0],tilt:a=0,rise:o=0,...s}={}){e.shift=[t,n,i];const{p:c}=e,{ball:l}=c.leg;for(const[p,d,u]of[["left",1,r[0]],["right",-1,r[1]]])e.foot(p,[d*l[0],l[1]+o,l[2]+wl(c)],{lift:u,tilt:a}),c.child||e.prop(p,Al(c),s)}function bl(e,t){e.shift=[0,.75+t,.1]}function Rl(e,t){for(const n of["left","right"]){const i=n==="left"?1:-1;e.set(n+"UpperLeg",24+t(0)*.6,0,5*i),e.set(n+"LowerLeg",40+t(.06)),e.set(n+"Foot",-8+t(.1)),e.set(n+"Toes",42+t(.14)),e.curl(n,26)}}function Ss(e,t,n=1){const{heft:i,wings:r}=e.p,a=.56,o=t<a?da(Bt*t/a):-da(Bt*(t-a)/(1-a)),s=t>a?yt(Bt*(t-a)/(1-a)):0,c=t<a?yt(Bt*t/a):0,l=se(.1,.17,i);bl(e,-l*ot(t,1,.2)),e.set("hips",14+4*ot(t,1,.02)),e.set("spine",3-2.4*ot(t,1,.08)),e.set("chest",4-4*ot(t,1,.12)),e.neck(31+6*ot(t,1,.26),0,0,{shape:xl}),e.set("head",-42-4.5*ot(t,1,.3)),e.set("jaw",-1+2*c),e.tail(t,{nod:34,lift:-10,lag:.45}),e.wings({open:1-(r.length>1?.3:.46)*s**1.3,raise:8+44*n*o,sweep:-9*c+10*s,cup:-20*c+30*s,lag:-10*c+12*s,twist:12*c-16*s,spread:3*c}),Rl(e,p=>8*ot(t-p,1,.1)),e.blink=0}const Ms=e=>/Leg|Foot|Toe/.test(e)?"legs":/Shoulder|UpperArm/.test(e)?"arms":/Arm|Hand|Finger|Thumb/.test(e)?"hands":/^(neck|head|jaw|tongue)/.test(e)?"neck":/^tail/.test(e)?"tail":"body",Yn={Idle:{length:5,loop:!0,rear:{late:.04},pose(e,t){const n=e.p.face.pose,{legs:i}=e.p.k,r=t/5,a=(m=0)=>{const v=Yr(2*r-m,1);return k(v,0,.4)*(1-k(v,.45,1))},o=(m=0)=>Je(Yr(t-m,5),[[0,1],[1.7,1],[2.6,-1],[4.1,-1],[5,1]]),s=(m=0)=>Je(Yr(t-m,5),[[0,-.25],[.55,-.3],[.95,1],[2.05,.9],[2.5,-.95],[4.1,-1],[4.6,-.2],[5,-.25]]),c=n.yawn?Je(t,[[2.6,0],[3.3,1],[3.75,1.05,"even"],[4.2,0]]):0,l=m=>13*n.look*s(m),p=Je(t,[[2.85,0],[3.1,-.35],[3.4,1,"brake"],[4.1,0]])*n.tail;e.set("hips",.5-1.1*a(.1),2*o()+(n.turn??0)*.2,2.1*o()),e.set("spine",-1.2*n.breath*a(),-1.2*o(.1)+.05*l(.2),-1.4*o(.1)),e.set("chest",.8-3*n.breath*a(),-.8*o(.16)+.12*l(.16),-.9*o(.16)),e.neck(3.4-3.4*a(.08)-9*c,.7*l(.08)+.6*(n.turn??0),-.6*o(.2),{own:1}),e.set("head",1+3*a(.14)+n.head-10*c,.55*l()+.2*(n.turn??0),2.6*n.look*s(.1)+n.tilt*s(.05)),e.set("jaw",-1.5+1.6*a(.2)+33*c),e.tail(r,{swing:46*n.tail,nod:8*n.tail,lift:4+n.lift,side:34*p,lag:.42});const d=Cn(e);e.wings({...d,open:d.open+n.open,raise:d.raise+n.raise+3.4*n.breath*(a(.06)-.5),cup:d.cup+5*a(.2),spread:d.spread+3*a()}),kn(e,{x:.03*i*o(),y:-.022+.014*n.breath*a(.03)-.006*(1-o()**2),heels:[9*Mt(0,-o(.12)),9*Mt(0,o(.12))],shrug:1.6*n.breath*a(.04),fan:[29+.4*n.raise+2.4*n.breath*a(.1),48+.4*n.raise+3*n.breath*a(.14)],cup:8+4*a(.25)});const u=6.5*n.look*s(-.12)-3*n.look*s(.1);e.set("leftEye",0,u,0),e.set("rightEye",0,u,0),e.blink=Mt(Ft(t,.72),Ft(t,2.24),n.yawn?Tl(1,c):Ft(t,4.3),Ft(t,n.yawn?4.75:4.55));for(const[m,v]of[[1,-7],[2,5],[3,14]])e.set("tongue"+m,v*c)}},Walk:{length:1.3,loop:!0,rear:{late:.06},stride:e=>1.02*e.k.legs,events:e=>[["step",0,"leftToes"],["step",.5,"rightToes"],...e.child?[]:[["step",.15,"leftHand"],["step",.65,"rightHand"]]],pose(e,t){const n=t/1.3,{p:i}=e,{child:r,heft:a}=i,{ball:o}=i.leg,s=i.face.pose,c=i.k.legs,l=Yn.Walk.stride(i),p=Al(i),d=1-r,u=.62,m=se(.03,.062,a),v=(g=0)=>-m*Wo(2*(n-g)),_=(g=0)=>-m*Wo(2*(n-.15-g)),h=(g=0)=>6.5*ot(n-g,1,-.25),f=(g=0)=>se(3,4.2,a)*ot(n-g,1,-.06),x=(g=0)=>5*ot(n-.15-g,1,-.25)*d,w=(g=0)=>se(2.6,4,a)*ot(n-.15-g,1,-.06)*d,S=Math.atan2(_()-v(),i.chest[2]-i.hips[2])*-180*d/Bt,R=-.034*da(tn*n*2+.5)*r;e.shift=[.042*c*ot(n,1,-.06),(-.022+d*v())*c+(R-.012*r)*c,.012*ot(n,2,.1)],e.set("hips",1.5+.6*S+1.5*r*ot(n,2,.1),h(),f()),e.set("spine",.4*S,.5*(x()-h()),.5*(w()-f())),e.set("chest",.5+1.2*ot(n,2,-.1),.5*(x()-h())-3*r*h(.05)/6.5,.5*(w()-f()));const T=-_(.07)/m;e.neck(5+4.6*T*d+8*r*ot(n,2,.05),-.75*(x(.05)+.7*r*h(.05)),-.6*w(.05),{own:.7,long:1+.03*r*ot(n,2,.1)}),e.set("head",-6.5+.7*s.head-3.6*T*d-6*r*ot(n,2,.08),-.3*x(.08),-.4*w(.1)+2*r*ot(n)),e.set("jaw",-1+1.2*T*a),e.tail(n+.06,{swing:62*se(1,s.tail,.6),nod:4,lift:8+s.lift-.75*S,lag:.4});const b=Cn(e);e.wings({...b,raise:b.raise+(e.rear?5:17)+se(3,7,r)*ot(n,2,.05),cup:b.cup+5*ot(n,2,-.15)});const y=g=>{if(g<u){const L=g/u,I=k(L,.72,1);return{z:se(.5,-.5,L)*l*u,lift:se(-10,26,k(L,.1,1)),tilt:26*I,curl:-17*I,high:0,air:0,load:yt(Bt*L)}}const E=(g-u)/(1-u);return{z:se(-.5,.5,k(E,0,1))*l*u,lift:se(26,-10,k(E,.25,1))+se(34,14,r)*yt(Bt*E)**1.3,tilt:se(26,0,k(E,0,.75))-9*Tt(E,.84,.16),curl:se(-17,0,k(E,0,.5))+22*yt(Bt*E)**1.2,high:yt(Bt*E**se(.9,1.3,a)),air:yt(Bt*E),load:0}};["left","right"].forEach((g,E)=>{const L=E?-1:1,I=y((n+E*.5)%1),H=y((n+E*.5+.85)%1);e.foot(g,[L*se(o[0],.2,.25),o[1]+.13*c*I.high+e.hang(I.tilt,I.curl),o[2]+wl(i)+I.z+.03*c*r],I),e.curl(g,I.curl),r||e.prop(g,[p[0],p[1]+.21*c*H.high,p[2]+H.z],{shrug:7*H.air+se(3,7,a)*H.load,fan:[29+5*H.air,47+3*H.air],cup:8+5*H.air})})}},Fly:{length:1.2,loop:!0,airborne:!0,rear:{late:.03,raise:[24,.76],limp:.3},events:()=>[["beat",.2]],pose:(e,t)=>Ss(e,t/1.2)},TakeOff:{length:2.4,loop:!1,link:!0,rear:{late:.015},events:()=>[["lift",1],["beat",1.42]],pose(e,t){const{p:n}=e,{child:i}=n,r=n.k.legs,a=n.face.pose,o=1.2,s=Cn(e),c=(h=0)=>Je(t-h,[[0,0],[.46,1],[.64,1.07,"even"],[.88,0,"fall"]]),l=(h=0)=>Je(t-h,[[.6,0],[.9,1,"fall"],[1.25,.85],[2,0]]),p=1-qe(Mt(c(),l()));e.set("hips",5*c()-24*l()),e.set("spine",4*c(.03)-8*l(.03)),e.set("chest",7*c(.05)-9*l(.05)),e.neck(2+22*l(.04),0,0,{own:p,bend:[-17,-9,4,8].map(h=>h*c(.07)),long:1-.03*c(.05)+.06*l(.04)}),e.set("head",1+a.head*p+9*c(.12)-16*Je(t,[[.3,0],[.6,1]])-6*l(.04)),e.set("jaw",-1.5+13*l()*(1-k(t,1.1,1.4))),e.tail(t/2.4,{lift:14*c()-26*l(.12),swing:10*yt(Bt*t/2.4),nod:8,lag:.4}),e.wings({...s,raise:s.raise-(e.rear?-4:14)*c(),open:s.open}),kn(e,{y:Je(t,[[0,-.022],[.46,-.17*r],[.64,-.18*r,"even"],[.88,.2*r,"fall"],[1.18,.2*r+.44,"brake"]]),z:-.1*c()+.18*l(),heels:[0,0].map(()=>7*c()+34*l()),fan:[29+5*c(),48+4*c()],shrug:6*c(),cup:8+10*c()});const d=new Vi(n),u={arms:[.66,1.4],hands:[.66,1.4],legs:[.92,1.5],body:[1,1.6],neck:[1.05,1.7],tail:[1.1,1.9]};d.rear=e.rear&&Yn.Fly.rear;const m=.2,v=t-o,_=v>m?v:Mt(0,v+m)**2/(4*m);Ss(d,_/1.2,se(1.12,1,k(t,1.6,2.3))),e.blend(d,h=>k(t,...u[Ms(h)])),e.shift=e.shift.map((h,f)=>se(h,d.shift[f],k(t,.95,o))),e.blink=Mt(.9*Tt(t,.4,.2),.35*l()*(1-k(t,1.1,1.4))),e.mood={angry:.7*k(t,.2,.6)*(1-k(t,1.4,2.1))*(1-.5*i)}}},Glide:{length:4,loop:!0,airborne:!0,rear:{late:.05,raise:[20,1]},pose(e,t){const n=t/4,i=(o=0)=>10*ot(n+o);bl(e,.06*ot(n,2,.25)),e.set("hips",13+1.5*ot(n,2),0,.6*i()),e.set("spine",2,.2*i(.04),.2*i(.02)),e.set("chest",3-ot(n,2,.1),.25*i(.06),.2*i(.03)),e.neck(30+2.5*ot(n,2,.2),.7*i(.1),-.4*i(.05),{shape:xl}),e.set("head",-39,.6*i(.13),-.5*i(.06)),e.set("jaw",-1),e.tail(n,{swing:30,nod:8,lift:-6,side:-1.4*i(-.03),lag:.3});const r=2.2*ot(n,9)+1.4*ot(n,13,.3),a=o=>({open:1,raise:13+3*ot(n,2,.1)+o*.45*i(.03),cup:-15+r,sweep:-2-o*.3*i(.05),lag:-4,twist:2});e.wings(a(-1),a(1)),Rl(e,o=>2.5*ot(n-o,2)),e.blink=Ft(t,1.7)}},Land:{length:2.6,loop:!1,link:!0,rear:{late:.02},events:e=>[["beat",.52],["touch",.86],["impact",.86,"leftToes",.5],["impact",.86,"rightToes",.5],...e.child?[]:[["impact",1.44,"chest",.45]]],pose(e,t){const{p:n}=e,{child:i,heft:r}=n,a=n.k.legs,o=n.face.pose,s=Cn(e),c=(h=0)=>Je(t-h,[[0,0],[.44,1],[.86,1.05,"even"],[1.02,.95],[1.44,0,"fall"]]),l=Je(t,[[0,0],[.5,-1.02],[.88,1],[1.12,.3]]),p=(h=0)=>Je(t-h,[[.84,0],[1.06,1,"brake"],[1.4,.3]])*se(.6,1,r),d=(h=0)=>Je(t-h,[[1.42,0],[1.58,1,"brake"],[1.76,.86],[2.5,0]])*se(.4,1,r)*(1-i),u=k(t,1.4,2.3);e.set("hips",-27*c()+6*p()+4*d()),e.set("spine",-7*c(.03)+3*p(.03)+2*d(.03)),e.set("chest",-7*c(.05)+5*p(.05)+7*d(.05)),e.neck(2+38*c(.03),0,0,{shape:[.4,.3,.18,.12],own:u,bend:[3,5,5,4].map(h=>h*(p(.08)+d(.1))),long:1-.03*p(.08)}),e.set("head",1+o.head*u+2*c(.05)+7*p(.12)+6*d(.14)),e.set("jaw",-1.5+9*Je(t,[[.4,0],[.8,1],[1.2,0]])+5*d(.02)),e.tail(t/2.6,{lift:-4+22*c(.1)-14*p(.05)-12*d(),swing:12*yt(Bt*t/2.6),nod:8,lag:.4});const m=Je(t,[[.9,1],[1.44,0,"ease"]]);e.wings({open:se(s.open,1,e.rear?1:m),raise:se(s.raise,e.rear?60:26,m)-(e.rear?6:24)*l*m,sweep:se(s.sweep,-9-(e.rear?0:13)*l,m),drop:se(s.drop??0,0,m),cup:se(s.cup,e.rear?0:4-18*l,m),twist:se(s.twist,-24,m),spread:7}),kn(e,{y:Je(t,[[0,.81],[.44,.68],[.86,.01,"even"]])+(-.022-.14*p()-.09*d())*a*k(t,.6,.86),z:.1-.16*c()-.1*k(t,1,1.5)+.03*d(),heels:[0,0].map(()=>Je(t,[[.3,-14],[.84,-10],[1,9],[1.5,0]])),tilt:Je(t,[[.2,-34],[.74,-26],[.88,0]]),rise:Je(t,[[0,.62],[.44,.5],[.86,0,"even"]]),free:Je(t,[[.86,1],[1.44,0,"even"]]),fan:[29-9*d(.05),48-11*d(.08)],shrug:8*d(),cup:8+10*d(.06)});for(const h of["left","right"])e.curl(h,30*k(t,.1,.5)*(1-k(t,.74,.9)));const v=new Vi(n),_={arms:[0,.75],hands:[0,.75],legs:[.04,.5],body:[0,.7],neck:[0,.4],tail:[.05,.6]};v.rear=e.rear&&Yn.Glide.rear,Yn.Glide.pose(v,t),e.blend(v,h=>1-k(t,..._[Ms(h)])),e.shift=e.shift.map((h,f)=>se(v.shift[f],h,k(t,0,.3))),e.blink=Mt(k(t,.8,.88)*(1-k(t,1,1.15)),Ft(t,1.56),Ft(t,2.2)),e.mood={}}},Roar:{length:4.4,loop:!1,rear:{late:.02},events:e=>[["roar",.95],...e.child?[]:[["impact",3.42,"chest",.6]]],pose(e,t){const{p:n}=e,{child:i,heft:r}=n,a=n.k.legs,o=n.face.pose,s=Cn(e),c=(x=0)=>Je(t-x,[[0,0],[.5,1],[.62,1.04,"even"],[.95,0]]),l=(x=0)=>Je(t-x,[[.58,0],[1.12,1.07,"ease"],[1.4,1],[2.75,.97,"even"],[2.95,1],[3.42,0,"fall"]])*se(1,.42,i),p=Je(t,[[.85,0],[.92,-.05],[1.22,1.05,"brake"],[1.5,1],[2.5,.92],[2.85,0]]),d=k(t,1.1,1.3)*(1-k(t,2.4,2.8)),u=(x=0)=>Je(t-x,[[3.4,0],[3.56,1,"brake"],[3.75,.85],[4.35,0]])*se(.4,1,r)*(1-i),m=d*(.6*yt(t*47)+.4*yt(t*71+1)),v=d*Je(t,[[1.1,-1],[1.35,-1],[2.35,1]]),_=1-qe(Mt(c(),l()));e.set("hips",5*c()-22*l()+4*u()),e.set("spine",4*c(.03)-8*l(.04)+2*u(.03),2*v),e.set("chest",6*c(.05)-7*l(.07)+.6*m+6*u(.05),4*v);const h=l(.12);e.neck(34*h+.6*m+2,9*v+1.2*m,0,{shape:[.44,.3,.16,.1],own:_,bend:[-16*c(.08),-8*c(.08),4*c(.1),8*c(.1)].map((x,w)=>x+[3,5,4,3][w]*u(.1)),long:1+.04*p*d-.02*c()}),e.set("head",13*c(.12)-20*l(.18)-5*p+1.3*m+1+o.head*_+5*u(.14),5*v+1.6*m,2.2*m+3*v),e.set("jaw",-1.5+2.5*c()+41*p+1.8*m+6*u(.02)),e.set("tongue1",-9*p),e.set("tongue2",7*p+3*m),e.set("tongue3",17*p+6*m),e.tail(t/2,{lift:12*c()+24*l(.1)-16*u(),swing:24*yt(Bt*t/4.4),nod:8*p,lag:.4});const f=l(.08);e.wings({open:se(s.open,.97,f),raise:se(s.raise-(e.rear?0:16*c()),e.rear?62:40,f)+.7*m,sweep:se(s.sweep,-8,f),drop:se(s.drop??0,0,f),cup:se(s.cup,12,f)+4*m,twist:se(s.twist,-20,f),spread:6+4*d}),kn(e,{y:-.02+(-.13*c()-.03*l()-.09*u())*a+.002*m,z:-.08*c()-.03*l()+.03*u(),heels:[0,0].map(()=>6*c()),free:Je(t,[[.6,0],[1.2,1,"even"],[2.85,1],[3.42,0,"even"]]),fan:[29+4*c()-10*u(.05),48+3*c()-12*u(.08)],shrug:8*u(),cup:8+10*u(.06)}),e.blink=Mt(.95*k(t,.22,.42)*(1-k(t,.6,.8)),.25*d,Ft(t,3.5),Ft(t,4)),e.mood={angry:k(t,.4,.85)*(1-k(t,3,3.6))}}},Bite:{length:2,loop:!1,rear:{late:.02},events:()=>[["bite",.64,"head"]],pose(e,t){const{p:n}=e,{child:i}=n,r=n.k.legs,a=n.face.pose,o=Cn(e),s=(u=0)=>Je(t-u,[[0,0],[.4,1],[.5,1.07,"even"],[.61,0,"fall"]]),c=(u=0)=>Je(t-u,[[.47,0],[.62,1,"fall"],[.74,1.1,"brake"],[.92,.94],[1.2,.86],[1.8,0]]),l=(u=0)=>yt(tn*2.7*(t-.74-u))*k(t-u,.74,.84)*(1-k(t-u,1.12,1.42)),p=1-qe(Mt(s(),c()));e.set("hips",-4*s()+6*c(),3*s()+2.5*l(),0),e.set("spine",-4*s(.02)+3*c(.01),2*l(.02),1.5*l()),e.set("chest",-8*s(.03)+7*c(.02),4*l(.03),3*l(.02)),e.neck(2,13*l(.05),9*l(.05),{own:p,bend:[0,1,2,3].map(u=>[-26,-8,13,17][u]*s(.04)+[20,16,11,3][u]*c(.02+.01*u)),long:1-.04*s(.04)+.09*c(.03)}),e.set("head",1+a.head*p+14*s(.05)-73*c(.03),9*l(.08),15*l(.07)),e.set("jaw",-1.5+40*Je(t,[[0,0],[.35,.1],[.48,.22],[.58,1,"brake"],[.64,.02,"fall"],[.69,.07,"brake"],[.76,.02]])),e.tail(t/2,{lift:16*s()-10*c(.05),side:40*s(.05)-30*c(.1),swing:14*yt(Bt*t/2),nod:6,lag:.4});const d=s(.05)*.4+c(.05);e.wings({...o,open:o.open+(e.rear?0:.3*d),raise:o.raise+(e.rear?6:26)*d,cup:o.cup-8*d}),kn(e,{y:(-.02-.07*s()-.05*c())*r,z:(-.13*s()+se(.12,.16,i)*c())*r,heels:[0,0].map(()=>-4*s()+12*c()),fan:[29+8*s(.06)-4*c(.06),48+6*s(.08)-2*c(.08)],shrug:5*s()-2*c(),cup:8+8*c(.06)}),e.blink=Mt(k(t,.56,.63)*(1-k(t,.8,.95)),Ft(t,1.6)),e.mood={angry:k(t,.05,.35)*(1-k(t,1.4,1.85))}}},Slam:{length:4.4,loop:!1,from:.5,rear:{late:.03},events:()=>[["impact",1.94,"chest",1]],pose(e,t){const{p:n}=e,{heft:i}=n,r=n.k.legs,a=n.face.pose,o=Cn(e),s=(v=0)=>Je(t-v,[[0,0],[.55,1],[.7,1.05,"even"],[1.05,0]]),c=(v=0)=>Je(t-v,[[.64,0],[1.34,1],[1.62,1.06,"even"],[1.94,0,"fall"]]),l=(v=0)=>Je(t-v,[[1.92,0],[2.08,1,"brake"],[2.2,.9],[2.55,.94],[3.6,0]])*se(.75,1,i),p=Je(t,[[1.3,0],[1.6,.3],[1.94,.25],[2.14,1,"brake"],[2.65,.9],[3,0]]),d=Math.exp(-7*Mt(0,t-1.94))*(t>1.94)*yt(t*80),u=1-qe(Mt(s(),c(),l()));e.set("hips",6*s()-32*c()+3*l()+.5*d,0,0),e.set("spine",4*s(.03)-9*c(.03)+4*l(.02)),e.set("chest",6*s(.05)-9*c(.05)+11*l(.03)+.8*d),e.neck(2,0,1.2*d,{own:u,bend:[0,1,2,3].map(v=>[-14,-8,6,10][v]*s(.06)+[8,14,14,10][v]*c(.08)+[12,9,5,2][v]*l(.06+.02*v)),long:1+.05*Tt(t,1.98,.12)-.04*l()}),e.set("head",1+a.head*u+12*s(.08)+20*c(.1)-24*l(.12)-4*p),e.set("jaw",-1.5+38*p+2*d);for(const[v,_]of[[1,-9],[2,7],[3,17]])e.set("tongue"+v,_*p);e.tail(t/3,{lift:14*s()-10*c(.1)+34*Je(t,[[1.7,0],[2,1,"brake"],[2.24,-.3,"fall"],[2.6,0]]),swing:16*yt(Bt*t/4.4),nod:6,lag:.4});const m=c(.05);e.wings({open:se(o.open,.88,e.rear?m:Je(t,[[.95,0],[1.42,1],[1.7,1],[1.94,.55]])),raise:se(o.raise-(e.rear?0:12*s()),e.rear?64:58,e.rear?m:c(-.06)),sweep:se(o.sweep,-14,m),drop:se(o.drop??0,0,m),cup:se(o.cup,22,m)+(e.rear?14*l(.08):0),twist:se(o.twist,-14,m),spread:8}),kn(e,{y:(-.02-.15*s()+.03*c()-se(.1,.17,i)*l())*r+.004*d,z:-.08*s()+.02*c()+.05*l(),heels:[0,0].map(()=>8*s()+4*l()),free:Je(t,[[.64,0],[1.3,1,"even"],[1.94,0,"even"]]),fan:[29+4*s()-15*l(.04),48+3*s()-18*l(.07)],shrug:13*l(),cup:8+14*l(.05)}),e.blink=Mt(Ft(t,.3),k(t,1.88,1.96)*(1-k(t,2.1,2.25)),.2*p,Ft(t,3.3),Ft(t,3.9)),e.mood={angry:k(t,.1,.5)*(1-k(t,3.1,3.8))}}},Swipe:{length:2.8,loop:!1,rear:{late:.02},events:()=>[["swing",1,"tail"+Ht]],pose(e,t){const{p:n}=e,i=n.k.legs,r=n.face.pose,a=Cn(e),o=(l=0)=>Je(t-l,[[0,0],[.52,1],[.66,1.08,"even"],[.88,0,"fall"]]),s=(l=0)=>Je(t-l,[[.62,0],[.92,1,"fall"],[1.12,1.12,"brake"],[1.5,.9],[2.45,0]]),c=1-qe(Mt(o(),s()));e.set("hips",2*o()-2*s(),13*o()-24*s(),-4*o()+5*s()),e.set("spine",0,-6*o(.03)+11*s(.02),2*o()-2*s()),e.set("chest",2*o(),-5*o(.05)+10*s(.04),2*o()-3*s()),e.neck(4+6*o()+5*s(),26*o(-.05)+42*s(-.02),3*o()+4*s(),{own:c}),e.set("head",-2+r.head*c-2*s(),16*o(-.1)+24*s(-.06),6*o()+5*s()),e.set("jaw",-1.5+16*Je(t,[[.55,0],[.9,1],[1.3,.8],[1.7,0]]));for(let l=0;l<Ht;l++){const p=.022*l,d=6.5*o(p)-11*s(p);e.set("tail"+(l+1),(l<3?1.6:-.6)*(o(p)+s(p))+.5,d)}e.wings({...a,open:a.open+(e.rear?0:.25*s(.05)),raise:a.raise+(e.rear?12:20)*(.4*o(.05)+s(.05))}),kn(e,{x:(.05*o()-.1*s())*i,y:(-.02-.09*o()-.06*s())*i,z:.03*s(),heels:[8*s(),8*o()],fan:[29+5*o(.05)+17*s(-.04),48+4*o(.08)+9*s()],shrug:4*o()}),e.blink=Mt(Ft(t,.42),Ft(t,1.9)),e.mood={angry:k(t,.05,.4)*(1-k(t,1.7,2.3))}}}},Wg=e=>Object.keys(Yn).filter(t=>(Yn[t].from??0)<=e.grown);function Km(e){const t=Mt(1,e.k.tail/1.4)**.5,n=(i,r)=>Array.from({length:i},(a,o)=>r+(o+1));return[{parent:"neck1",bones:[...n(Yi,"neck").slice(1),"head"],pace:[4.6,3.4],damp:.55,most:12},{parent:"hips",bones:n(Ht,"tail"),pace:[2.6/t,1.25/t],damp:se(.45,.65,e.heft),most:24},...e.wings.flatMap(({name:i,ribs:r})=>["left","right"].flatMap(a=>r.map(o=>({parent:a+i+"Hand",bones:[..."ABC"].map(s=>a+i+o.name+s),pace:[4.4,3],damp:.42,most:12}))))]}function $m(e,t,n=Yn[t]){const i=n.length*e.tempo,r=2*Mt(6,Math.round(i*Ni/2)),a=[];for(let o=0;o<r+!n.loop;o++){const s=new Vi(e);n.pose(s,o/r*n.length),e.wings.length>1&&s.follow(n,o/r),a.push(s)}$h(a,Km(e),{step:n.length/r,loop:n.loop});for(const o of a)n.airborne||(o.drag(),o.skim()),o.webs(),e.gear?.settle(o,t);return n.loop&&a.push(a[0]),{clip:n,length:i,count:r,poses:a}}function Xg(e,t,n){const{clip:i,length:r,count:a,poses:o}=$m(e,t,n),s=Float32Array.from(o,(_,h)=>h/a*r),c={},l={hips:new Float32Array(3*o.length)},p={},d={blinkLeft:new Float32Array(o.length),angry:new Float32Array(o.length)};o.forEach((_,h)=>{l.hips.set(_.shift,3*h);for(const[f,x]of Object.entries(_.stretch)){const{at:w,parent:S}=_.bind[f];(l[f]??=new Float32Array(3*o.length)).set(Qe(Te(w,_.bind[S].at),x-1),3*h)}for(const f in _.slide)(l[f]??=new Float32Array(3*o.length)).set(_.slide[f],3*h);for(const f in _.grow)(p[f]??=new Float32Array(3*o.length)).set(_.grow[f],3*h);d.blinkLeft[h]=qe(_.blink),d.angry[h]=qe(_.mood?.angry??0);for(const f in _.turns)(c[f]??=jm(o.length)).set(_.turns[f],4*h)}),d.blinkRight=d.blinkLeft;const u={loop:i.loop,bounds:Zm(e,o)};i.stride&&(u.metresPerSecond=+(i.stride(e)*e.scale/r).toFixed(3)),i.events&&(u.events=i.events(e).map(([_,h,f,x=.35])=>({event:_,time:+((i.loop?h*i.length:h)*e.tempo).toFixed(3),...f&&{bone:f},force:+(x*e.heft).toFixed(3)})));const{blinkLeft:m,blinkRight:v}=d;return{name:t,times:s,turns:c,shifts:l,grows:p,weights:{Head:d,Eyes:{blinkLeft:m,blinkRight:v}},extras:u}}function Zm(e,t){const n=[1/0,1/0,1/0],i=n.map(a=>-a),r=e.joints.filter(({name:a})=>!/^(root|Leash|Saddle|Stirrup)/.test(a));for(let a=0;a<t.length;a+=3)for(const{name:o,tip:s}of r)t[a].carry(o)(s).forEach((c,l)=>{n[l]=Tl(n[l],c),i[l]=Mt(i[l],c)});return[n,i].map(a=>a.map(o=>+(o*e.scale).toFixed(3)))}const jm=e=>Float32Array.from({length:4*e},(t,n)=>n%4===3?1:0),Kr=5126,Ts=5123,qm=5125;class Jm{chunks=[];textures={};known=new Map;constructor(t,{scale:n=1,images:i={},extras:r={}}={}){this.scale=n,this.doc={asset:{version:"2.0",generator:"wyvern builder",extras:{mazatStyle:"Cinematic",...r}},scene:0,scenes:[{name:t,nodes:[]}],nodes:[],meshes:[],skins:[],materials:[],textures:[],images:[],samplers:[33071,10497].map(a=>({magFilter:9729,minFilter:9987,wrapS:a,wrapT:a})),accessors:[],bufferViews:[],buffers:[{byteLength:0}],animations:[],extensionsUsed:["KHR_materials_unlit","VRMC_materials_mtoon"]};for(const[a,o]of Object.entries(i))this.textures[a]=_m(this.doc,this.chunks,o,/^(gear|armor)/.test(a)?1:0)}array(t,n,i=Kr,r=!1){return vm(this.doc,this.chunks,t,n,i,r)}skeleton(t){const{doc:n,scale:i}=this;this.joints=t,this.index=Object.fromEntries(t.map((a,o)=>[a.name,o]));for(const a of t){n.nodes.push({name:a.name,translation:Qe(this.local(a,Te(a.at,t[this.index[a.parent]]?.at??[0,0,0])),i),rotation:oa(a.axes.map(s=>this.local(a,s)))});const o=n.nodes[this.index[a.parent]];o?(o.children??=[]).push(this.index[a.name]):n.scenes[0].nodes.push(this.index[a.name])}const r=new Float32Array(16*t.length);t.forEach(({at:a,axes:o},s)=>{o.forEach((c,l)=>{for(let p=0;p<3;p++)r[16*s+4*p+l]=c[p];r[16*s+12+l]=-nn(c,a)*i}),r[16*s+15]=1}),n.skins.push({name:n.scenes[0].name,joints:t.map((a,o)=>o),skeleton:0,inverseBindMatrices:this.array(r,"MAT4")}),n.accessors.at(-1).count=t.length}local({parent:t},n){const i=this.joints[this.index[t]]?.axes;return i?i.map(r=>nn(n,r)):n}mesh(t,n,{at:i,normal:r,uv:a,hold:o,index:s,morph:c={}}){if(!s.length)return;const{doc:l,scale:p}=this,d=i.length,u=new Uint16Array(4*d),m=new Float32Array(4*d);o.forEach((x,w)=>{const S=x.reduce((y,[,g])=>y+g,0),R=new Map;for(const[y,g]of x)R.set(y,(R.get(y)??0)+g/S);const T=[...R].filter(([,y])=>y>1e-5).sort((y,g)=>g[1]-y[1]).slice(0,4),b=T.reduce((y,[,g])=>y+g,0);T.forEach(([y,g],E)=>{if(this.index[y]===void 0)throw Error("No bone called "+y);u[4*w+E]=this.index[y],m[4*w+E]=g/b})});const v=d>65535,_={attributes:{POSITION:this.array(Float32Array.from(i.flat(),x=>x*p),"VEC3",Kr,!0),NORMAL:this.array(Float32Array.from(r.flat()),"VEC3"),TEXCOORD_0:this.array(Float32Array.from(a.flat()),"VEC2"),JOINTS_0:this.array(u,"VEC4",Ts),WEIGHTS_0:this.array(m,"VEC4")},indices:this.array(v?Uint32Array.from(s):Uint16Array.from(s),"SCALAR",v?qm:Ts),material:this.known.get(n)??this.known.set(n,l.materials.push(this.material(n))-1).get(n)};for(const x of Object.values(_.attributes))l.bufferViews[l.accessors[x].bufferView].target=34962;l.bufferViews[l.accessors[_.indices].bufferView].target=34963;const h={name:t,primitives:[_]},f=Object.entries(c).filter(([,x])=>x.size);f.length&&(_.targets=f.map(([,x])=>{const w=new Float32Array(3*d);for(const[R,T]of x)w.set(Qe(T,p),3*R);const S=this.array(w,"VEC3",Kr,!0);return l.bufferViews[l.accessors[S].bufferView].target=34962,{POSITION:S}}),h.weights=f.map(()=>0),h.extras={targetNames:f.map(([x])=>x)}),l.scenes[0].nodes.push(l.nodes.push({name:t,mesh:l.meshes.push(h)-1,skin:0})-1)}material({name:t,map:n,light:i,relief:r,line:a=0,shade:o=[.655,.548,.743],color:s=[1,1,1,1],back:c=!1}){const l=v=>v&&this.textures[v]!==void 0?{index:this.textures[v]}:void 0,p=l(n),d=l(i),u=l(r),m={specVersion:"1.0",transparentWithZWrite:!1,renderQueueOffsetNumber:0,shadeColorFactor:a?o:s.slice(0,3).map(v=>v*.8),shadingShiftFactor:-.04,shadingToonyFactor:.95,giEqualizationFactor:.9,parametricRimColorFactor:a?[.035,.035,.05]:[0,0,0],rimLightingMixFactor:1,parametricRimFresnelPowerFactor:5,parametricRimLiftFactor:0,outlineWidthMode:a?"worldCoordinates":"none",outlineWidthFactor:.0026*a*this.scale**.75,outlineColorFactor:[.2,.17,.26],outlineLightingMixFactor:1};return p&&(m.shadeMultiplyTexture={...p}),{name:t,pbrMetallicRoughness:{baseColorFactor:s,metallicFactor:0,roughnessFactor:.9,...p?{baseColorTexture:p}:{}},...d?{emissiveTexture:d,emissiveFactor:[1,1,1]}:{},...u?{normalTexture:u}:{},alphaMode:"OPAQUE",doubleSided:c,extensions:{KHR_materials_unlit:{},VRMC_materials_mtoon:m}}}clip({name:t,times:n,turns:i,shifts:r={},grows:a={},weights:o={},extras:s={}}){const{doc:c,joints:l,index:p,scale:d}=this,u=n.length,m={name:t,samplers:[],channels:[],extras:s},v=this.array(n,"SCALAR");Object.assign(c.accessors[v],{min:[0],max:[n.at(-1)]});let _;const h=(x,w,S,R,T)=>{const b=S.every((g,E)=>Math.abs(g-S[E%T])<1e-6);b&&_===void 0&&(_=this.array(new Float32Array(1),"SCALAR"),Object.assign(c.accessors[_],{min:[0],max:[0]}));const y=this.array(b?S.slice(0,T):S,R);m.channels.push({sampler:m.samplers.push({input:b?_:v,interpolation:"LINEAR",output:y})-1,target:{node:x,path:w}})},f=this.axes??=l.map(x=>oa(x.axes));l.forEach((x,w)=>{const S=p[x.parent],R=S===void 0?[0,0,0,1]:sn(f[S]),T=new Float32Array(4*u);let b;for(let y=0;y<u;y++){const g=i[x.name]?[...i[x.name].subarray(4*y,4*y+4)]:[0,0,0,1];let E=ct(ct(R,g),f[w]);b&&E.reduce((I,H,F)=>I+H*b[F],0)<0&&(E=E.map(I=>-I));const L=Math.hypot(...E);T.set(b=E.map(I=>I/L),4*y)}h(w,"rotation",T,"VEC4",4)});for(const[x,w]of Object.entries(r)){const S=p[x],R=c.nodes[S].translation,T=new Float32Array(3*u);for(let b=0;b<u;b++){const y=this.local(l[S],w.subarray(3*b,3*b+3));for(let g=0;g<3;g++)T[3*b+g]=R[g]+y[g]*d}h(S,"translation",T,"VEC3",3)}for(const[x,w]of Object.entries(a))h(p[x],"scale",w,"VEC3",3);for(const[x,w]of Object.entries(o)){const S=c.nodes.findIndex(b=>b.name===x),R=c.meshes[c.nodes[S].mesh].extras.targetNames,T=new Float32Array(R.length*u);for(const[b,y]of Object.entries(w))for(let g=0;g<u;g++)T[g*R.length+R.indexOf(b)]=y[g];h(S,"weights",T,"SCALAR",R.length)}c.animations.push(m)}pack(){const{doc:t,chunks:n}=this,i=d=>(4-d%4)%4;let r=n.reduce((d,u)=>d+u.length,0);r+=i(r);const a=Object.fromEntries(Object.entries({...t,buffers:[{byteLength:r}]}).filter(([,d])=>!Array.isArray(d)||d.length)),o=new TextEncoder().encode(JSON.stringify(a)),s=o.length+i(o.length),c=new Uint8Array(28+s+r),l=new DataView(c.buffer);[1179937895,2,c.length,s,1313821514].forEach((d,u)=>l.setUint32(4*u,d,!0)),c.fill(32,20,20+s),c.set(o,20),l.setUint32(20+s,r,!0),l.setUint32(24+s,5130562,!0);let p=28+s;for(const d of n)c.set(d,p),p+=d.length;return c}}const{sin:kt,cos:Un,exp:Er,PI:Jn,floor:ur,abs:Cl,max:yl,min:wr}=Math,Oi=.36,xs=.134,Ll=.007,ha=9;function ba(e){const t=Jn*e,n=xs*kt(t)*(1+.17*Un(t)),i=xs*(Un(t)*(1+.17*Un(t))-.17*kt(t)**2),r=Oi/2*kt(t),a=Math.hypot(i,r)||1;return e<=0?{r:0,y:0,out:[0,-1]}:e>=1?{r:0,y:Oi,out:[0,1]}:{r:n,y:Oi/2*(1-Un(t)),out:[r/a,-i/a]}}const Ul=(e,t,n)=>{const i=(e%1+1)%1*2*t,r=ur(i),a=o=>(o&1?1:-1)*(.55+.45*pt(o%(2*t),n));return se(a(r),a(r+1),i-r)},rr=e=>.6+.045*Ul(e,ha,1),As=(e,t,n)=>.024*Ul(e,4,n)*k(t-e,0,.12),Sr=.03,Pl=.92,Dl=(e,t)=>[(e+Sr)/(1+2*Sr),Pl*(1-t)];function Ra(e,t,n){const{r:i,y:r,out:a}=ba(t),o=2*Jn*e,s=[a[0]*kt(o),a[1],a[0]*Un(o)];return{at:Z([i*kt(o),r,i*Un(o)],s,-n),n:s}}function ws(e,t){const n=new Aa,i=[[t,1]],[r,a]=[0,Ll].map((l,p)=>e.map(d=>d.map(([u,m])=>{const{at:v,n:_}=Ra(u,m,l);return n.point(v,p?Qe(_,-1):_,p?[.3+.4*u,.965+.02*m]:Dl(u,m),i)}))),o=e.length-1,s=e[0].length-1;for(let l=0;l<o;l++)for(let p=0;p<s;p++)for(const[d,u]of[[r,!1],[a,!0]]){const[m,v,_,h]=[d[l][p],d[l+1][p],d[l+1][p+1],d[l][p+1]];u?n.index.push(m,_,v,m,h,_):n.index.push(m,v,_,m,_,h)}return{s:n,rim:(l,p)=>{const d=l.map(([m,v])=>[n.at[r[m][v]],n.at[a[m][v]],n.uv[r[m][v]],n.normal[r[m][v]]]),u=d.map(([m,v,_,h],f)=>{const x=ze(St(Te(d[wr(d.length-1,f+1)][0],d[yl(0,f-1)][0]),Te(v,m))),w=(T,b,y)=>n.point(T,y,b,i),S=Qe(x,p),R=Z(tt(m,v,.16),S,.0014);return[w(m,_,h),w(R,_,h),w(R,[.8,.97],S),w(v,[.8,.97],S)]});for(let m=0;m+1<u.length;m++)for(const v of[0,2]){const[_,h,f,x]=[u[m][v],u[m][v+1],u[m+1][v+1],u[m+1][v]];p>0?n.index.push(_,x,f,_,f,h):n.index.push(_,f,x,_,h,f)}},I:o,J:s}}const on=e=>Array.from({length:e+1},(t,n)=>n/e);function Qm(){const e=new Aa,t=on(40).map(n=>on(56).map(i=>{const{at:r,n:a}=Ra(i,n,-.0022);return e.point(r,a,Dl(i,n),[["whole",1]])}));for(let n=0;n+1<t.length;n++)for(let i=0;i+1<t[n].length;i++){const[r,a,o,s]=[t[n][i],t[n][i+1],t[n+1][i+1],t[n+1][i]];n&&e.index.push(r,a,o),n+2<t.length?e.index.push(r,o,s):e.index.push(r,a,s)}return e}function eg(){const e=ws(on(8*ha).map(r=>on(10).map(a=>[r,se(rr(r),1,a)])),"cap");e.rim(on(e.I).map((r,a)=>[a,0]),-1);const t=(r,a,o)=>{const s=ws(on(4*ha).map(c=>on(14).map(l=>{let p=se(r.at,a.at,c),d=0;for(let u=0;u<4;u++)d=rr(p)*l,p=se(r.at+As(d,rr(r.at),r.seed),a.at+As(d,rr(a.at),a.seed),c);return[p,d]})),o);return s.rim(on(s.I).map((c,l)=>[l,s.J]),1),s.rim(on(s.J).map((c,l)=>[0,l]),1),s.rim(on(s.J).map((c,l)=>[s.I,l]),-1),s},n={at:0,seed:3},i={at:.5,seed:5};return[e,t(n,i,"leftShell"),t(i,{...n,at:1},"rightShell"),{s:Qm()}].map(({s:r})=>r)}const Il=[{name:"root",at:[0,0,0]},{name:"egg",parent:"root",at:[0,0,0]},{name:"cap",parent:"egg",at:[0,.72*Oi,0]},{name:"leftShell",parent:"egg",at:[0,0,0]},{name:"rightShell",parent:"egg",at:[0,0,0]},{name:"whole",parent:"egg",at:[0,0,0]}].map(e=>({axes:[[1,0,0],[0,1,0],[0,0,1]],...e}));function tg(e,t,n){const i=e*Jn/180;let r=1/0;for(const a of on(40)){const{r:o,y:s}=ba(se(t,n,a));for(const c of[o,-o])c>0&&(r=wr(r,s*Un(i)-c*kt(i)))}return-r}const ng=(e,t,n)=>{const i=e-t;return n*(i<0?-.24*k(i,-.17,0):kt(30*i)*Er(-5.5*i)-.24*Er(-30*i))},bs=(e,t)=>{const[n,i]=[1,2].map(r=>t.reduce((a,o)=>a+ng(e,o[0],o[r]),0));return ct(Pt(Ca,n),Pt(pa,i))},dr=(e,t,n,i=.14)=>{const r=qe((e-t)/i);return 4*n*r*(1-r)},pa=[1,0,0],Ca=[0,0,1],Nl=e=>({grow:[.01,.01,.01],shift:e}),Rs=Object.fromEntries(["cap","leftShell","rightShell"].map(e=>[e,Nl([0,.05,0])])),bi=.3,ar=.66,$r=512,Ol={Rest:{length:5,loop:!0,pose:e=>({egg:{turn:bs(e,[[.95,5,2],[1.5,-3,3],[3.45,-2,-5]])},...Rs})},Hatch:{length:3.4,loop:!1,pose(e){const t=e-Ls,n=k(e,1.56,1.8),i=(.004*k(e,bi,bi+.06)+.006*k(e,.86,.92))*(1-.9*n),r=t<0?1.5*k(e,1.5,Ls)*kt(70*e):0,a=ys(1,t);return{egg:{turn:ct(bs(e,[[bi,7,-3],[.86,-8,6],[1.26,9,4],[1.42,-10,-3]].map(([o,...s])=>[o,...s.map(c=>c*(1-qe(t/.3)))])),Pt(Ca,r)),shift:[0,dr(e,.86,.01)+dr(e,1.26,.014)+dr(e,1.42,.02),0]},...e<bi-1.5/Ni?Rs:{cap:rg(t,i,k(e,.84,.92)*(1-n)),leftShell:a,rightShell:ys(-1,t)},whole:e<bi?{}:Nl(Z(Ut(a.turn,ig),a.shift))}}}},ig=Ra(.25,.3,.7*Ll).at;function rg(e,t,n){if(e<=0)return{turn:Pt(pa,-2.5*n),shift:[0,t,0]};const i=e-ar,r=wr(1,e/ar),a=i<0?$r*r:$r+17*kt(12*i)*Er(-4.5*i),o=i<0?e*(Cs($r)/ar+4.9*ar)-4.9*e*e:Cs(a)+dr(i,0,.045,.2);return{turn:Pt(pa,-a),shift:[.02*r,o,-.4*r-.03*k(i,0,.2)]}}function Cs(e){const t=e*Jn/180,n=.72*Oi;let i=1/0;for(const r of on(40)){const{r:a,y:o}=ba(se(.6,1,r));for(const s of[a,-a])i=wr(i,(o-n)*Un(t)+s*kt(t))}return-i-n}function ys(e,t){const n=qe((t-.05)/.5)**2.4,i=yl(0,t-.55),r=74*n-15*kt(10*i)*Er(-3.8*i);return{turn:Pt(Ca,-e*r),shift:n?[e*(.012+.05*n),tg(r,0,.6),0]:[0,0,0]}}const Ls=1.85;function ag(e){const{length:t,loop:n,pose:i}=Ol[e],r=Math.round(t*Ni),a=Float32Array.from({length:r+1},(l,p)=>p/Ni),o={},s={},c={};for(const{name:l}of Il.slice(1))l!=="egg"&&(c[l]=new Float32Array(3*(r+1)).fill(1)),l!=="whole"&&(o[l]=Float32Array.from({length:4*(r+1)},(p,d)=>d%4===3?1:0)),s[l]=new Float32Array(3*(r+1));for(let l=0;l<=r;l++)for(const[p,{turn:d,shift:u,grow:m}]of Object.entries(i(n&&l===r?0:l/Ni)))d&&o[p].set(d,4*l),u&&s[p].set(u,3*l),m&&c[p].set(m,3*l);return{name:e,times:a,turns:o,shifts:s,grows:c,extras:{loop:n}}}const og={name:"Wyvern egg _KIN",map:"egg",line:.8};function Yg(e,{images:t={},extras:n={}}={}){const i=new Jm(e.name+" (egg)",{scale:am(e,0).scale/.155,images:t,extras:n});i.skeleton(Il);const r=new Aa;for(const a of eg()){const o=r.at.length;a.at.forEach((s,c)=>r.point(s,a.normal[c],a.uv[c],a.hold[c]));for(const s of a.index)r.index.push(o+s)}i.mesh("Egg",og,r);for(const a of Object.keys(Ol))i.clip(ag(a));return i}const Us={saddle:(e,t)=>t>.6+.07*kt(6*Jn*e)+.045*kt(10*Jn*e+1),stripes:(e,t)=>Cl((e*7+.09*kt(t*9))%1-.5)<.26*k(t,.06,.5),bands:(e,t)=>(t*4.6+.12*kt(4*Jn*e)+.2)%1<.42,plain:(e,t)=>t>.86,spots(e,t,n,i){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const[o,s]=[((ur(n/4)+a)%7+7)%7,ur(i/4)+r],c=pt(o,s+40);if(c>.3&&Math.hypot((ur(n/4)+a+.2+.6*pt(s,o))*4-n,((s+.2+.6*pt(o+5,s))*4-i)*.9)<.8+1.4*c)return!0}return!1}};function Kg({colors:e,parts:t,relief:n,rare:i},r){const a=new Uint8ClampedArray(4*r*r),o=28,s=24,c=Ct(e.scales),l=Ct(i==="glow"?e.eyes:e.markings),p=Ct(e.belly,{rich:.4}),d=Ct("#f6ecda",{cool:30}),u=Us[t.pattern]??Us.saddle,m=.35+n/110;for(let v=0,_=0;v<r;v++)for(let h=0;h<r;h++,_+=4){const f=(v+.5)/r,x=(h+.5)/r*(1+2*Sr)-Sr,w=1-f/Pl;let S,R,T=0,b;if(w<0)S=R=d,b=.05+.1*(xt(x*30,f*40)-.5);else{const g=ua(x*o,(1-w)*s),E=(g.column%o+o)%o,L=1-g.row/s,I=pt(E+3,g.row+11),H=k(g.edge,.2,.04),F=k(g.tip,.3,.75)*k(g.edge,.12,.36)*k(Cl(g.across),.5,.1),G=u(E/o,L+.03*(I-.5),E,g.row);S=G?l:c,R=p,T=G?.12:k(L+.12*(I-.5),.5,.12)*.9,b=.16*(w-.45)+m*(.16*(I-.5)+.2*(g.tip-.45)-.55*H+.36*F),i==="glow"&&G&&(b+=.3)}const y=3*(Dn(b)|0);for(let g=0;g<3;g++)a[_+g]=S[y+g]+(R[y+g]-S[y+g])*T;a[_+3]=255}return{width:r,height:r,data:a}}const sg={horns:{label:"Horns",options:ni.horns},crest:{label:"Back crest",options:ni.crest},cheeks:{label:"Cheeks",options:ni.cheeks},snout:{label:"Snout",options:ni.snout},tail:{label:"Tail tip",options:ni.tail},wings:{label:"Wing edge",options:ni.wings},pattern:{label:"Pattern",options:Dm}},lg={none:"None",glow:"Glowing marks",gilded:"Gilded",starlit:"Starlit wings",opal:"Opal scales"},Kn={version:1,kind:"wyvern",name:"Wyvern",character:"cute",size:0,rare:"none",legendary:!1,shape:Object.fromEntries(nm.map(e=>[e,0])),parts:{horns:"swept",crest:"spikes",cheeks:"frills",snout:"straight",tail:"blade",wings:"scalloped",pattern:"saddle"},relief:60,colors:{scales:"#2f8f95",markings:"#1c3f63",belly:"#f3e4c4",wings:"#d2603a",horns:"#ead9b4",eyes:"#ffb21f"}},yn=(e,{shape:t={},parts:n={},colors:i={},...r})=>({...Kn,...r,name:e,shape:{...Kn.shape,...t},parts:{...Kn.parts,...n},colors:{...Kn.colors,...i}}),$g={tide:yn("Tide",{parts:{snout:"upturned"}}),ember:yn("Ember",{character:"fierce",size:40,shape:{bulk:45,neck:-10,horns:25,spikes:40,head:10},parts:{horns:"twin",crest:"plates",cheeks:"spikes",snout:"broad",tail:"club",pattern:"stripes"},colors:{scales:"#b8322c",markings:"#3a1626",belly:"#f0c384",wings:"#f08a2c",horns:"#5a4448",eyes:"#ffe04a"}}),frost:yn("Frost",{character:"aloof",size:15,shape:{bulk:-40,neck:45,tail:35,wings:30,legs:20,horns:15,spikes:-15,snout:15},parts:{horns:"crown",crest:"sail",cheeks:"frills",tail:"fan",wings:"straight",pattern:"plain"},colors:{scales:"#dfe9f7",markings:"#6d93d6",belly:"#ffffff",wings:"#86b7f0",horns:"#b9d6ea",eyes:"#3fc9ff"}}),thorn:yn("Thorn",{character:"bored",size:85,shape:{bulk:60,neck:15,tail:20,legs:-25,spikes:45,wings:-20},parts:{horns:"curled",crest:"spikes",cheeks:"spikes",snout:"broad",tail:"spikes",pattern:"spots"},colors:{scales:"#6f9a3c",markings:"#2f4a24",belly:"#efe2a4",wings:"#a8552f",horns:"#d8c090",eyes:"#ff8a2c"}}),dusk:yn("Dusk",{character:"evil",size:-10,shape:{bulk:-25,wings:30,legs:15,horns:45,neck:35,tail:25,snout:20,spikes:25},parts:{horns:"swept",crest:"plates",cheeks:"frills",snout:"hooked",tail:"blade",wings:"ragged",pattern:"bands"},colors:{scales:"#3b3358",markings:"#17131f",belly:"#a893c9",wings:"#c33f7d",horns:"#f1dcc0",eyes:"#8dff6a"}}),volt:yn("Volt",{character:"intense",size:-65,rare:"glow",shape:{bulk:-45,wings:45,legs:30,tail:30,snout:-15,spikes:10},parts:{horns:"single",crest:"spikes",cheeks:"none",tail:"spikes",pattern:"stripes"},colors:{scales:"#26304f",markings:"#10142a",belly:"#c9d4ea",wings:"#3d5fc4",horns:"#e6ebf5",eyes:"#49f2ff"}})};yn("Solenn",{character:"intense",size:35,rare:"gilded",legendary:!0,relief:62,shape:{bulk:5,neck:25,tail:10,wings:20,legs:10,horns:25,spikes:15,snout:8},parts:{horns:"crown",crest:"sail",cheeks:"frills",snout:"hooked",tail:"fan"},colors:{scales:"#f3ead6",markings:"#d09a3e",belly:"#fffaf0",wings:"#efb14c",horns:"#e9c46a",eyes:"#ff8f2e"}}),yn("Nyxara",{character:"evil",size:60,rare:"starlit",legendary:!0,relief:58,shape:{bulk:15,neck:15,tail:20,wings:30,horns:35,spikes:35,snout:5},parts:{horns:"antlers",crest:"plates",cheeks:"spikes",tail:"blade",wings:"ragged",pattern:"bands"},colors:{scales:"#2b2c4d",markings:"#121327",belly:"#8d8cc4",wings:"#5146b8",horns:"#cfc8ee",eyes:"#c79bff"}});const Ps=e=>e&&typeof e=="object"&&!Array.isArray(e);function Zg(e={}){if(!Ps(e))throw Error("A wyvern recipe is an object.");for(const r of Object.keys(e))if(!(r in Kn))throw Error("Unknown wyvern field: "+r);if((e.version??1)!==1)throw Error("This wyvern was made with a newer version.");const t=structuredClone(Kn);if(e.name!==void 0){if(typeof e.name!="string"||!e.name.trim()||e.name.length>60)throw Error("A name has 1 to 60 characters.");t.name=e.name.trim()}const n=(r,a,o)=>{if(typeof r!="number"||!(r>=a&&r<=100))throw Error(`${o} must be a number from ${a} to 100.`);return r},i=(r,a)=>{if(e[r]!==void 0){if(!Object.hasOwn(a,e[r]))throw Error(`Unknown ${r}: ${e[r]}`);t[r]=e[r]}};if(i("kind",{wyvern:1}),i("character",Ma),i("rare",lg),e.legendary!==void 0){if(typeof e.legendary!="boolean")throw Error("legendary must be true or false.");t.legendary=e.legendary}e.relief!==void 0&&(t.relief=n(e.relief,0,"relief")),e.size!==void 0&&(t.size=n(e.size,-100,"size"));for(const[r,a]of[["shape",(o,s)=>n(o,-100,s)],["parts",(o,s)=>{if(!sg[s].options.includes(o))throw Error(`Unknown ${s}: ${o}`);return o}],["colors",(o,s)=>{if(typeof o!="string"||!/^#[0-9a-f]{6}$/i.test(o))throw Error(`${s} must be a colour like #2f8f95.`);return o.toLowerCase()}]])if(e[r]!==void 0){if(!Ps(e[r]))throw Error(r+" must be an object.");for(const[o,s]of Object.entries(e[r])){if(!Object.hasOwn(Kn[r],o))throw Error(`Unknown ${r} entry: ${o}`);t[r][o]=a(s,o)}}return t}export{Ig as $,Ut as A,Pt as B,ct as C,sn as D,ui as E,Ea as F,oa as G,Wo as H,ug as I,$h as J,Hg as K,Vg as L,zg as M,Ct as N,xt as O,Vi as P,Dn as Q,gm as R,fs as S,tn as T,pt as U,El as V,al as W,gn as X,_n as Y,Jm as Z,Aa as _,Je as a,wg as a0,dg as a1,vg as a2,_g as a3,mg as a4,Kg as a5,$g as a6,Ce as a7,hg as a8,Jh as a9,xg as aA,am as aB,Wg as aC,Xg as aD,kg as aE,Fg as aF,Ag as aG,Ng as aH,Cg as aI,yg as aJ,Lg as aK,Ug as aL,Pg as aM,Dg as aN,Sg as aO,gg as aa,fg as ab,pg as ac,cp as ad,Mg as ae,Eg as af,sl as ag,Tg as ah,Ip as ai,bg as aj,ym as ak,Rg as al,Xi as am,gr as an,Gr as ao,yi as ap,qt as aq,fl as ar,Og as as,og as at,Gg as au,Ma as av,qp as aw,Bg as ax,Zg as ay,Yg as az,Tt as b,qe as c,fr as d,ci as e,xa as f,ns as g,Jt as h,Te as i,Qe as j,Z as k,rt as l,se as m,St as n,Di as o,ts as p,di as q,qh as r,k as s,Gi as t,ze as u,tt as v,nn as w,fn as x,Kt as y,Kh as z};

import{cX as Ro,aN as nn,A as Co,o as Ve,cY as Oa,M as Dt,l as ie,cZ as Bn,n as bt,c_ as yi,c$ as dr,aS as an,bJ as dt,L as Rn,aU as kn,d0 as En,k as Ft,ac as Lt,ae as Mn,bj as di,d1 as wo,d2 as bo,V as xt,aQ as ti,d3 as Lo,d4 as _i,R as Zt,d5 as oi,d6 as qi,d7 as Hn,aV as zn,aT as Yi,d8 as Po,d9 as Be,cB as An,da as si,db as Uo,dc as yo,dd as yn,de as Do,df as Io,dg as No,dh as Oo,di as Fo,dj as Bo,dk as Ho,dl as zo,dm as Go,dn as Vo,dp as ko,dq as Wo,dr as Xo,ds as qo,dt as Yo,bu as Ko,bv as $o,ab as Zo,br as gi,N as mn,bq as Kn,bs as jo,bt as Fn,du as Qo,dv as Jo,dw as es,dx as ts,dy as Fa,dz as ns,dA as is,dB as rs,dC as as,dD as os,dE as ss,dF as ls,S as on,B as Wn,i as vn,j as jt,dG as Ba,aX as Sn,dH as Kt,dI as li,dJ as Ha,dK as za,dL as Ga,y as Va,dM as cs,dN as fs,dO as ds,dP as us,dQ as ka,dR as _n,dS as ps,dT as hs,dU as Wa,dV as Xa,dW as ms,dX as qa,dY as Ya,dZ as vi,d_ as Si,d$ as Ei,e0 as Mi,e1 as it,e2 as ur,e3 as pr,e4 as hr,e5 as mr,e6 as _r,e7 as gr,e8 as vr,e9 as Sr,ea as Er,eb as Mr,ec as Tr,ed as xr,ee as Ar,ef as Rr,eg as Cr,eh as wr,ei as br,ej as Lr,ek as Pr,el as Ur,em as yr,en as Dr,eo as Ir,ep as Nr,eq as Or,er as Fr,es as Br,et as Hr,eu as Di,ev as Ii,ew as Ni,ex as Oi,ey as Fi,ez as Bi,eA as Hi,eB as _s,eC as zr,eD as gs,eE as ni,eF as vs,eG as Gr,eH as Vr,ad as kr,eI as zi,eJ as Gi,eK as Ss,eL as Ka,af as $a,eM as ui,eN as Za,eO as Es,eP as ja,aa as Qa,eQ as Wr,E as Ki,eR as Xr,eS as Ja,eT as Gn,eU as bn,aW as eo,aM as to,a0 as $i,a1 as Zi,eV as Ms,eW as qr,eX as Ct,eY as Ts,aO as xs,eZ as As,e_ as Rs,e$ as Cs,f0 as ws,f1 as bs,f2 as Ls,f3 as Ps,f4 as Us,f5 as ys,U as Ds,f6 as Is,f7 as Ns,f8 as Os,f9 as Fs,fa as Bs,fb as Hs,bx as zs,F as tn,Q as Vi,t as Gs,b as Vs,J as ks,K as Yr,T as Ws,ag as Kr,$ as $r,G as Zr,ah as $n,W as jr,Z as We,O as Le}from"./bestiary-DnTrjib4.js";function no(){let e=null,n=!1,t=null,i=null;function a(r,l){t(r,l),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Xs(e){const n=new WeakMap;function t(o,c){const f=o.array,m=o.usage,d=f.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,f,m),o.onUploadCallback();let h;if(f instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)h=e.HALF_FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)h=e.SHORT;else if(f instanceof Uint32Array)h=e.UNSIGNED_INT;else if(f instanceof Int32Array)h=e.INT;else if(f instanceof Int8Array)h=e.BYTE;else if(f instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:h,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,f){const m=c.array,d=c.updateRanges;if(e.bindBuffer(f,o),d.length===0)e.bufferSubData(f,0,m);else{d.sort((h,S)=>h.start-S.start);let u=0;for(let h=1;h<d.length;h++){const S=d[u],g=d[h];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++u,d[u]=g)}d.length=u+1;for(let h=0,S=d.length;h<S;h++){const g=d[h];e.bufferSubData(f,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),n.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=n.get(o);c&&(e.deleteBuffer(c.buffer),n.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const m=n.get(o);(!m||m.version<o.version)&&n.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const f=n.get(o);if(f===void 0)n.set(o,t(o,c));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,o,c),f.version=o.version}}return{get:a,remove:r,update:l}}var qs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ys=`#ifdef USE_ALPHAHASH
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
#endif`,Ks=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$s=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,js=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qs=`#ifdef USE_AOMAP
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
#endif`,Js=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,el=`#ifdef USE_BATCHING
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
#endif`,tl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,il=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,al=`#ifdef USE_IRIDESCENCE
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
#endif`,ol=`#ifdef USE_BUMPMAP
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
#endif`,sl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ll=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ul=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ml=`#define PI 3.141592653589793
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
} // validated`,_l=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gl=`vec3 transformedNormal = objectNormal;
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
#endif`,vl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,El=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ml=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tl="gl_FragColor = linearToOutputTexel( gl_FragColor );",xl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Al=`#ifdef USE_ENVMAP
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
#endif`,Rl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cl=`#ifdef USE_ENVMAP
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
#endif`,wl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bl=`#ifdef USE_ENVMAP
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
#endif`,Ll=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ul=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dl=`#ifdef USE_GRADIENTMAP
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
}`,Il=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ol=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fl=`uniform bool receiveShadow;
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
#endif`,Bl=`#ifdef USE_ENVMAP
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
#endif`,Hl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kl=`PhysicalMaterial material;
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
#endif`,Wl=`struct PhysicalMaterial {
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
}`,Xl=`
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
#endif`,ql=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$l=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ql=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ec=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tc=`#if defined( USE_POINTS_UV )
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
#endif`,nc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ic=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ac=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sc=`#ifdef USE_MORPHTARGETS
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
#endif`,lc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hc=`#ifdef USE_NORMALMAP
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
#endif`,mc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_c=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ec=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ac=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pc=`float getShadowMask() {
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
}`,Uc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yc=`#ifdef USE_SKINNING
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
#endif`,Dc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ic=`#ifdef USE_SKINNING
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
#endif`,Nc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hc=`#ifdef USE_TRANSMISSION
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
#endif`,zc=`#ifdef USE_TRANSMISSION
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
#endif`,Gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qc=`uniform sampler2D t2D;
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
}`,Yc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$c=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jc=`#include <common>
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
}`,Qc=`#if DEPTH_PACKING == 3200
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
}`,Jc=`#define DISTANCE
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
}`,ef=`#define DISTANCE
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
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`uniform float scale;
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
}`,af=`uniform vec3 diffuse;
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
}`,of=`#include <common>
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
}`,sf=`uniform vec3 diffuse;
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
}`,lf=`#define LAMBERT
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
}`,cf=`#define LAMBERT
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
}`,ff=`#define MATCAP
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
}`,df=`#define MATCAP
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
}`,uf=`#define NORMAL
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
}`,pf=`#define NORMAL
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
}`,hf=`#define PHONG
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
}`,mf=`#define PHONG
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
}`,_f=`#define STANDARD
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
}`,gf=`#define STANDARD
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
}`,vf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,Ef=`uniform float size;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Tf=`#include <common>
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
}`,xf=`uniform vec3 color;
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
}`,Af=`uniform float rotation;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:qs,alphahash_pars_fragment:Ys,alphamap_fragment:Ks,alphamap_pars_fragment:$s,alphatest_fragment:Zs,alphatest_pars_fragment:js,aomap_fragment:Qs,aomap_pars_fragment:Js,batching_pars_vertex:el,batching_vertex:tl,begin_vertex:nl,beginnormal_vertex:il,bsdfs:rl,iridescence_fragment:al,bumpmap_pars_fragment:ol,clipping_planes_fragment:sl,clipping_planes_pars_fragment:ll,clipping_planes_pars_vertex:cl,clipping_planes_vertex:fl,color_fragment:dl,color_pars_fragment:ul,color_pars_vertex:pl,color_vertex:hl,common:ml,cube_uv_reflection_fragment:_l,defaultnormal_vertex:gl,displacementmap_pars_vertex:vl,displacementmap_vertex:Sl,emissivemap_fragment:El,emissivemap_pars_fragment:Ml,colorspace_fragment:Tl,colorspace_pars_fragment:xl,envmap_fragment:Al,envmap_common_pars_fragment:Rl,envmap_pars_fragment:Cl,envmap_pars_vertex:wl,envmap_physical_pars_fragment:Bl,envmap_vertex:bl,fog_vertex:Ll,fog_pars_vertex:Pl,fog_fragment:Ul,fog_pars_fragment:yl,gradientmap_pars_fragment:Dl,lightmap_pars_fragment:Il,lights_lambert_fragment:Nl,lights_lambert_pars_fragment:Ol,lights_pars_begin:Fl,lights_toon_fragment:Hl,lights_toon_pars_fragment:zl,lights_phong_fragment:Gl,lights_phong_pars_fragment:Vl,lights_physical_fragment:kl,lights_physical_pars_fragment:Wl,lights_fragment_begin:Xl,lights_fragment_maps:ql,lights_fragment_end:Yl,logdepthbuf_fragment:Kl,logdepthbuf_pars_fragment:$l,logdepthbuf_pars_vertex:Zl,logdepthbuf_vertex:jl,map_fragment:Ql,map_pars_fragment:Jl,map_particle_fragment:ec,map_particle_pars_fragment:tc,metalnessmap_fragment:nc,metalnessmap_pars_fragment:ic,morphinstance_vertex:rc,morphcolor_vertex:ac,morphnormal_vertex:oc,morphtarget_pars_vertex:sc,morphtarget_vertex:lc,normal_fragment_begin:cc,normal_fragment_maps:fc,normal_pars_fragment:dc,normal_pars_vertex:uc,normal_vertex:pc,normalmap_pars_fragment:hc,clearcoat_normal_fragment_begin:mc,clearcoat_normal_fragment_maps:_c,clearcoat_pars_fragment:gc,iridescence_pars_fragment:vc,opaque_fragment:Sc,packing:Ec,premultiplied_alpha_fragment:Mc,project_vertex:Tc,dithering_fragment:xc,dithering_pars_fragment:Ac,roughnessmap_fragment:Rc,roughnessmap_pars_fragment:Cc,shadowmap_pars_fragment:wc,shadowmap_pars_vertex:bc,shadowmap_vertex:Lc,shadowmask_pars_fragment:Pc,skinbase_vertex:Uc,skinning_pars_vertex:yc,skinning_vertex:Dc,skinnormal_vertex:Ic,specularmap_fragment:Nc,specularmap_pars_fragment:Oc,tonemapping_fragment:Fc,tonemapping_pars_fragment:Bc,transmission_fragment:Hc,transmission_pars_fragment:zc,uv_pars_fragment:Gc,uv_pars_vertex:Vc,uv_vertex:kc,worldpos_vertex:Wc,background_vert:Xc,background_frag:qc,backgroundCube_vert:Yc,backgroundCube_frag:Kc,cube_vert:$c,cube_frag:Zc,depth_vert:jc,depth_frag:Qc,distanceRGBA_vert:Jc,distanceRGBA_frag:ef,equirect_vert:tf,equirect_frag:nf,linedashed_vert:rf,linedashed_frag:af,meshbasic_vert:of,meshbasic_frag:sf,meshlambert_vert:lf,meshlambert_frag:cf,meshmatcap_vert:ff,meshmatcap_frag:df,meshnormal_vert:uf,meshnormal_frag:pf,meshphong_vert:hf,meshphong_frag:mf,meshphysical_vert:_f,meshphysical_frag:gf,meshtoon_vert:vf,meshtoon_frag:Sf,points_vert:Ef,points_frag:Mf,shadow_vert:Tf,shadow_frag:xf,sprite_vert:Af,sprite_frag:Rf},oe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Vt={basic:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ct([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ct([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ct([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ct([oe.points,oe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ct([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ct([oe.common,oe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ct([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ct([oe.sprite,oe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Ct([oe.common,oe.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Ct([oe.lights,oe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Vt.physical={uniforms:Ct([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Zn={r:0,b:0,g:0},fn=new Ki,Cf=new Dt;function wf(e,n,t,i,a,r,l){const o=new Ve(0);let c=r===!0?0:1,f,m,d=null,u=0,h=null;function S(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?t:n).get(_)),_}function g(T){let _=!1;const C=S(T);C===null?s(o,c):C&&C.isColor&&(s(C,1),_=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,l):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(T,_){const C=S(_);C&&(C.isCubeTexture||C.mapping===ui)?(m===void 0&&(m=new jt(new Qa(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Wr(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(R,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),fn.copy(_.backgroundRotation),fn.x*=-1,fn.y*=-1,fn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(fn.y*=-1,fn.z*=-1),m.material.uniforms.envMap.value=C,m.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(fn)),m.material.toneMapped=dt.getTransfer(C.colorSpace)!==it,(d!==C||u!==C.version||h!==e.toneMapping)&&(m.material.needsUpdate=!0,d=C,u=C.version,h=e.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(f===void 0&&(f=new jt(new Va(2,2),new on({name:"BackgroundMaterial",uniforms:Wr(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f)),f.material.uniforms.t2D.value=C,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.toneMapped=dt.getTransfer(C.colorSpace)!==it,C.matrixAutoUpdate===!0&&C.updateMatrix(),f.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||h!==e.toneMapping)&&(f.material.needsUpdate=!0,d=C,u=C.version,h=e.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null))}function s(T,_){T.getRGB(Zn,ja(e)),i.buffers.color.setClear(Zn.r,Zn.g,Zn.b,_,l)}function A(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),c=_,s(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,s(o,c)},render:g,addToRenderList:p,dispose:A}}function bf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=u(null);let r=a,l=!1;function o(M,w,y,O,B){let k=!1;const V=d(O,y,w);r!==V&&(r=V,f(r.object)),k=h(M,O,y,B),k&&S(M,O,y,B),B!==null&&n.update(B,e.ELEMENT_ARRAY_BUFFER),(k||l)&&(l=!1,_(M,w,y,O),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(B).buffer))}function c(){return e.createVertexArray()}function f(M){return e.bindVertexArray(M)}function m(M){return e.deleteVertexArray(M)}function d(M,w,y){const O=y.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let k=B[w.id];k===void 0&&(k={},B[w.id]=k);let V=k[O];return V===void 0&&(V=u(c()),k[O]=V),V}function u(M){const w=[],y=[],O=[];for(let B=0;B<t;B++)w[B]=0,y[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:y,attributeDivisors:O,object:M,attributes:{},index:null}}function h(M,w,y,O){const B=r.attributes,k=w.attributes;let V=0;const K=y.getAttributes();for(const H in K)if(K[H].location>=0){const _e=B[H];let Ne=k[H];if(Ne===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Ne=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Ne=M.instanceColor)),_e===void 0||_e.attribute!==Ne||Ne&&_e.data!==Ne.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function S(M,w,y,O){const B={},k=w.attributes;let V=0;const K=y.getAttributes();for(const H in K)if(K[H].location>=0){let _e=k[H];_e===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor));const Ne={};Ne.attribute=_e,_e&&_e.data&&(Ne.data=_e.data),B[H]=Ne,V++}r.attributes=B,r.attributesNum=V,r.index=O}function g(){const M=r.newAttributes;for(let w=0,y=M.length;w<y;w++)M[w]=0}function p(M){s(M,0)}function s(M,w){const y=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;y[M]=1,O[M]===0&&(e.enableVertexAttribArray(M),O[M]=1),B[M]!==w&&(e.vertexAttribDivisor(M,w),B[M]=w)}function A(){const M=r.newAttributes,w=r.enabledAttributes;for(let y=0,O=w.length;y<O;y++)w[y]!==M[y]&&(e.disableVertexAttribArray(y),w[y]=0)}function T(M,w,y,O,B,k,V){V===!0?e.vertexAttribIPointer(M,w,y,B,k):e.vertexAttribPointer(M,w,y,O,B,k)}function _(M,w,y,O){g();const B=O.attributes,k=y.getAttributes(),V=w.defaultAttributeValues;for(const K in k){const H=k[K];if(H.location>=0){let re=B[K];if(re===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const _e=re.normalized,Ne=re.itemSize,Ye=n.get(re);if(Ye===void 0)continue;const tt=Ye.buffer,rt=Ye.type,$e=Ye.bytesPerElement,q=rt===e.INT||rt===e.UNSIGNED_INT||re.gpuType===ka;if(re.isInterleavedBufferAttribute){const Q=re.data,he=Q.stride,Ie=re.offset;if(Q.isInstancedInterleavedBuffer){for(let Ae=0;Ae<H.locationSize;Ae++)s(H.location+Ae,Q.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)p(H.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let Ae=0;Ae<H.locationSize;Ae++)T(H.location+Ae,Ne/H.locationSize,rt,_e,he*$e,(Ie+Ne/H.locationSize*Ae)*$e,q)}else{if(re.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)s(H.location+Q,re.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let Q=0;Q<H.locationSize;Q++)T(H.location+Q,Ne/H.locationSize,rt,_e,Ne*$e,Ne/H.locationSize*Q*$e,q)}}else if(V!==void 0){const _e=V[K];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(H.location,_e);break;case 3:e.vertexAttrib3fv(H.location,_e);break;case 4:e.vertexAttrib4fv(H.location,_e);break;default:e.vertexAttrib1fv(H.location,_e)}}}}A()}function C(){U();for(const M in i){const w=i[M];for(const y in w){const O=w[y];for(const B in O)m(O[B].object),delete O[B];delete w[y]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;const w=i[M.id];for(const y in w){const O=w[y];for(const B in O)m(O[B].object),delete O[B];delete w[y]}delete i[M.id]}function L(M){for(const w in i){const y=i[w];if(y[M.id]===void 0)continue;const O=y[M.id];for(const B in O)m(O[B].object),delete O[B];delete y[M.id]}}function U(){E(),l=!0,r!==a&&(r=a,f(r.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:p,disableUnusedAttributes:A}}function Lf(e,n,t){let i;function a(f){i=f}function r(f,m){e.drawArrays(i,f,m),t.update(m,i,1)}function l(f,m,d){d!==0&&(e.drawArraysInstanced(i,f,m,d),t.update(m,i,d))}function o(f,m,d){if(d===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,m,0,d);let h=0;for(let S=0;S<d;S++)h+=m[S];t.update(h,i,1)}function c(f,m,d,u){if(d===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let S=0;S<f.length;S++)l(f[S],m[S],u[S]);else{h.multiDrawArraysInstancedWEBGL(i,f,0,m,0,u,0,d);let S=0;for(let g=0;g<d;g++)S+=m[g]*u[g];t.update(S,i,1)}}this.setMode=a,this.render=r,this.renderInstances=l,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Pf(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function l(L){return!(L!==Zt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const U=L===kn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==En&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==_n&&!U)}function c(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const m=c(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),s=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=S>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:l,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:S,maxTextureSize:g,maxCubemapSize:p,maxAttributes:s,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:C,maxSamples:R}}function Uf(e){const n=this;let t=null,i=0,a=!1,r=!1;const l=new as,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const h=d.length!==0||u||i!==0||a;return a=u,i=d.length,h},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=m(d,u,0)},this.setState=function(d,u,h){const S=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,s=e.get(d);if(!a||S===null||S.length===0||r&&!p)r?m(null):f();else{const A=r?0:i,T=A*4;let _=s.clippingState||null;c.value=_,_=m(S,u,T,h);for(let C=0;C!==T;++C)_[C]=t[C];s.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(d,u,h,S){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=c.value,S!==!0||p===null){const s=h+g*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(p===null||p.length<s)&&(p=new Float32Array(s));for(let T=0,_=h;T!==g;++T,_+=4)l.copy(d[T]).applyMatrix4(A,o),l.normal.toArray(p,_),p[_+3]=l.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=g,n.numIntersection=0,p}}function yf(e){let n=new WeakMap;function t(l,o){return o===zi?l.mapping=Gn:o===Gi&&(l.mapping=bn),l}function i(l){if(l&&l.isTexture){const o=l.mapping;if(o===zi||o===Gi)if(n.has(l)){const c=n.get(l).texture;return t(c,l.mapping)}else{const c=l.image;if(c&&c.height>0){const f=new Ss(c.height);return f.fromEquirectangularTexture(e,l),n.set(l,f),l.addEventListener("dispose",a),t(f.texture,l.mapping)}else return null}}return l}function a(l){const o=l.target;o.removeEventListener("dispose",a);const c=n.get(o);c!==void 0&&(n.delete(o),c.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const Cn=4,Qr=[.125,.215,.35,.446,.526,.582],hn=20,Ti=new eo,Jr=new Ve;let xi=null,Ai=0,Ri=0,Ci=!1;const un=(1+Math.sqrt(5))/2,xn=1/un,ea=[new ie(-un,xn,0),new ie(un,xn,0),new ie(-xn,0,un),new ie(xn,0,un),new ie(0,un,-xn),new ie(0,un,xn),new ie(-1,1,-1),new ie(1,1,-1),new ie(-1,1,1),new ie(1,1,1)],Df=new ie;class ta{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,a=100,r={}){const{size:l=256,position:o=Df}=r;xi=this._renderer.getRenderTarget(),Ai=this._renderer.getActiveCubeFace(),Ri=this._renderer.getActiveMipmapLevel(),Ci=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ra(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ia(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(xi,Ai,Ri),this._renderer.xr.enabled=Ci,n.scissorTest=!1,jn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Gn||n.mapping===bn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),xi=this._renderer.getRenderTarget(),Ai=this._renderer.getActiveCubeFace(),Ri=this._renderer.getActiveMipmapLevel(),Ci=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:kn,format:Zt,colorSpace:di,depthBuffer:!1},a=na(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=na(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=If(r)),this._blurMaterial=Nf(r,n,t)}return a}_compileMaterial(n){const t=new jt(this._lodPlanes[0],n);this._renderer.compile(t,Ti)}_sceneToCubeUV(n,t,i,a,r){const c=new ti(90,1,t,i),f=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(Jr),d.toneMapping=nn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null));const g=new to({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),p=new jt(new Qa,g);let s=!1;const A=n.background;A?A.isColor&&(g.color.copy(A),n.background=null,s=!0):(g.color.copy(Jr),s=!0);for(let T=0;T<6;T++){const _=T%3;_===0?(c.up.set(0,f[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+m[T],r.y,r.z)):_===1?(c.up.set(0,0,f[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+m[T],r.z)):(c.up.set(0,f[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+m[T]));const C=this._cubeSize;jn(a,_*C,T>2?C:0,C,C),d.setRenderTarget(a),s&&d.render(p,c),d.render(n,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=h,d.autoClear=u,n.background=A}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===Gn||n.mapping===bn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=ra()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ia());const r=a?this._cubemapMaterial:this._equirectMaterial,l=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=n;const c=this._cubeSize;jn(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(l,Ti)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const l=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ea[(a-r-1)%ea.length];this._blur(n,r-1,r,l,o)}t.autoClear=i}_blur(n,t,i,a,r){const l=this._pingPongRenderTarget;this._halfBlur(n,l,t,i,a,"latitudinal",r),this._halfBlur(l,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,l,o){const c=this._renderer,f=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,d=new jt(this._lodPlanes[a],f),u=f.uniforms,h=this._sizeLods[i]-1,S=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*hn-1),g=r/S,p=isFinite(r)?1+Math.floor(m*g):hn;p>hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hn}`);const s=[];let A=0;for(let L=0;L<hn;++L){const U=L/g,E=Math.exp(-U*U/2);s.push(E),L===0?A+=E:L<p&&(A+=2*E)}for(let L=0;L<s.length;L++)s[L]=s[L]/A;u.envMap.value=n.texture,u.samples.value=p,u.weights.value=s,u.latitudinal.value=l==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:T}=this;u.dTheta.value=S,u.mipInt.value=T-i;const _=this._sizeLods[a],C=3*_*(a>T-Cn?a-T+Cn:0),R=4*(this._cubeSize-_);jn(t,C,R,3*_,2*_),c.setRenderTarget(t),c.render(d,Ti)}}function If(e){const n=[],t=[],i=[];let a=e;const r=e-Cn+1+Qr.length;for(let l=0;l<r;l++){const o=Math.pow(2,a);t.push(o);let c=1/o;l>e-Cn?c=Qr[l-e+Cn-1]:l===0&&(c=0),i.push(c);const f=1/(o-2),m=-f,d=1+f,u=[m,m,d,m,d,d,m,m,d,d,m,d],h=6,S=6,g=3,p=2,s=1,A=new Float32Array(g*S*h),T=new Float32Array(p*S*h),_=new Float32Array(s*S*h);for(let R=0;R<h;R++){const L=R%3*2/3-1,U=R>2?0:-1,E=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];A.set(E,g*S*R),T.set(u,p*S*R);const M=[R,R,R,R,R,R];_.set(M,s*S*R)}const C=new Wn;C.setAttribute("position",new vn(A,g)),C.setAttribute("uv",new vn(T,p)),C.setAttribute("faceIndex",new vn(_,s)),n.push(C),a>Cn&&a--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function na(e,n,t){const i=new an(e,n,t);return i.texture.mapping=ui,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jn(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function Nf(e,n,t){const i=new Float32Array(hn),a=new ie(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:hn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:ji(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function ia(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ji(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function ra(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ji(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function ji(){return`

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
	`}function Of(e){let n=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,f=c===zi||c===Gi,m=c===Gn||c===bn;if(f||m){let d=n.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new ta(e)),d=f?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,n.set(o,d),d.texture;if(d!==void 0)return d.texture;{const h=o.image;return f&&h&&h.height>0||m&&h&&a(h)?(t===null&&(t=new ta(e)),d=f?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,n.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function a(o){let c=0;const f=6;for(let m=0;m<f;m++)o[m]!==void 0&&c++;return c===f}function r(o){const c=o.target;c.removeEventListener("dispose",r);const f=n.get(c);f!==void 0&&(n.delete(c),f.dispose())}function l(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:l}}function Ff(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&yi("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Bf(e,n,t,i){const a={},r=new WeakMap;function l(d){const u=d.target;u.index!==null&&n.remove(u.index);for(const S in u.attributes)n.remove(u.attributes[S]);u.removeEventListener("dispose",l),delete a[u.id];const h=r.get(u);h&&(n.remove(h),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",l),a[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const h in u)n.update(u[h],e.ARRAY_BUFFER)}function f(d){const u=[],h=d.index,S=d.attributes.position;let g=0;if(h!==null){const A=h.array;g=h.version;for(let T=0,_=A.length;T<_;T+=3){const C=A[T+0],R=A[T+1],L=A[T+2];u.push(C,R,R,L,L,C)}}else if(S!==void 0){const A=S.array;g=S.version;for(let T=0,_=A.length/3-1;T<_;T+=3){const C=T+0,R=T+1,L=T+2;u.push(C,R,R,L,L,C)}}else return;const p=new(Ms(u)?$i:Zi)(u,1);p.version=g;const s=r.get(d);s&&n.remove(s),r.set(d,p)}function m(d){const u=r.get(d);if(u){const h=d.index;h!==null&&u.version<h.version&&f(d)}else f(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:m}}function Hf(e,n,t){let i;function a(u){i=u}let r,l;function o(u){r=u.type,l=u.bytesPerElement}function c(u,h){e.drawElements(i,h,r,u*l),t.update(h,i,1)}function f(u,h,S){S!==0&&(e.drawElementsInstanced(i,h,r,u*l,S),t.update(h,i,S))}function m(u,h,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,S);let p=0;for(let s=0;s<S;s++)p+=h[s];t.update(p,i,1)}function d(u,h,S,g){if(S===0)return;const p=n.get("WEBGL_multi_draw");if(p===null)for(let s=0;s<u.length;s++)f(u[s]/l,h[s],g[s]);else{p.multiDrawElementsInstancedWEBGL(i,h,0,r,u,0,g,0,S);let s=0;for(let A=0;A<S;A++)s+=h[A]*g[A];t.update(s,i,1)}}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=d}function zf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,l,o){switch(t.calls++,l){case e.TRIANGLES:t.triangles+=o*(r/3);break;case e.LINES:t.lines+=o*(r/2);break;case e.LINE_STRIP:t.lines+=o*(r-1);break;case e.LINE_LOOP:t.lines+=o*r;break;case e.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Gf(e,n,t){const i=new WeakMap,a=new bt;function r(l,o,c){const f=l.morphTargetInfluences,m=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=m!==void 0?m.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let E=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const h=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],s=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let T=0;h===!0&&(T=1),S===!0&&(T=2),g===!0&&(T=3);let _=o.attributes.position.count*T,C=1;_>n.maxTextureSize&&(C=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);const R=new Float32Array(_*C*4*d),L=new Ka(R,_,C,d);L.type=_n,L.needsUpdate=!0;const U=T*4;for(let M=0;M<d;M++){const w=p[M],y=s[M],O=A[M],B=_*C*4*M;for(let k=0;k<w.count;k++){const V=k*U;h===!0&&(a.fromBufferAttribute(w,k),R[B+V+0]=a.x,R[B+V+1]=a.y,R[B+V+2]=a.z,R[B+V+3]=0),S===!0&&(a.fromBufferAttribute(y,k),R[B+V+4]=a.x,R[B+V+5]=a.y,R[B+V+6]=a.z,R[B+V+7]=0),g===!0&&(a.fromBufferAttribute(O,k),R[B+V+8]=a.x,R[B+V+9]=a.y,R[B+V+10]=a.z,R[B+V+11]=O.itemSize===4?a.w:1)}}u={count:d,texture:L,size:new xt(_,C)},i.set(o,u),o.addEventListener("dispose",E)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",l.morphTexture,t);else{let h=0;for(let g=0;g<f.length;g++)h+=f[g];const S=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(e,"morphTargetBaseInfluence",S),c.getUniforms().setValue(e,"morphTargetInfluences",f)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Vf(e,n,t,i){let a=new WeakMap;function r(c){const f=i.render.frame,m=c.geometry,d=n.get(c,m);if(a.get(d)!==f&&(n.update(d),a.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;a.get(u)!==f&&(u.update(),a.set(u,f))}return d}function l(){a=new WeakMap}function o(c){const f=c.target;f.removeEventListener("dispose",o),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:l}}const io=new Ds,aa=new Yi(1,1),ro=new Ka,ao=new ys,oo=new Us,oa=[],sa=[],la=new Float32Array(16),ca=new Float32Array(9),fa=new Float32Array(4);function Pn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=oa[a];if(r===void 0&&(r=new Float32Array(a),oa[a]=r),n!==0){i.toArray(r,0);for(let l=1,o=0;l!==n;++l)o+=t,e[l].toArray(r,o)}return r}function ht(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function mt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function pi(e,n){let t=sa[n];t===void 0&&(t=new Int32Array(n),sa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function kf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ht(t,n))return;e.uniform2fv(this.addr,n),mt(t,n)}}function Xf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ht(t,n))return;e.uniform3fv(this.addr,n),mt(t,n)}}function qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ht(t,n))return;e.uniform4fv(this.addr,n),mt(t,n)}}function Yf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ht(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),mt(t,n)}else{if(ht(t,i))return;fa.set(i),e.uniformMatrix2fv(this.addr,!1,fa),mt(t,i)}}function Kf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ht(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),mt(t,n)}else{if(ht(t,i))return;ca.set(i),e.uniformMatrix3fv(this.addr,!1,ca),mt(t,i)}}function $f(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ht(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),mt(t,n)}else{if(ht(t,i))return;la.set(i),e.uniformMatrix4fv(this.addr,!1,la),mt(t,i)}}function Zf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ht(t,n))return;e.uniform2iv(this.addr,n),mt(t,n)}}function Qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ht(t,n))return;e.uniform3iv(this.addr,n),mt(t,n)}}function Jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ht(t,n))return;e.uniform4iv(this.addr,n),mt(t,n)}}function ed(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ht(t,n))return;e.uniform2uiv(this.addr,n),mt(t,n)}}function nd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ht(t,n))return;e.uniform3uiv(this.addr,n),mt(t,n)}}function id(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ht(t,n))return;e.uniform4uiv(this.addr,n),mt(t,n)}}function rd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(aa.compareFunction=Fa,r=aa):r=io,t.setTexture2D(n||r,a)}function ad(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||ao,a)}function od(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||oo,a)}function sd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||ro,a)}function ld(e){switch(e){case 5126:return kf;case 35664:return Wf;case 35665:return Xf;case 35666:return qf;case 35674:return Yf;case 35675:return Kf;case 35676:return $f;case 5124:case 35670:return Zf;case 35667:case 35671:return jf;case 35668:case 35672:return Qf;case 35669:case 35673:return Jf;case 5125:return ed;case 36294:return td;case 36295:return nd;case 36296:return id;case 35678:case 36198:case 36298:case 36306:case 35682:return rd;case 35679:case 36299:case 36307:return ad;case 35680:case 36300:case 36308:case 36293:return od;case 36289:case 36303:case 36311:case 36292:return sd}}function cd(e,n){e.uniform1fv(this.addr,n)}function fd(e,n){const t=Pn(n,this.size,2);e.uniform2fv(this.addr,t)}function dd(e,n){const t=Pn(n,this.size,3);e.uniform3fv(this.addr,t)}function ud(e,n){const t=Pn(n,this.size,4);e.uniform4fv(this.addr,t)}function pd(e,n){const t=Pn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function hd(e,n){const t=Pn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function md(e,n){const t=Pn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function _d(e,n){e.uniform1iv(this.addr,n)}function gd(e,n){e.uniform2iv(this.addr,n)}function vd(e,n){e.uniform3iv(this.addr,n)}function Sd(e,n){e.uniform4iv(this.addr,n)}function Ed(e,n){e.uniform1uiv(this.addr,n)}function Md(e,n){e.uniform2uiv(this.addr,n)}function Td(e,n){e.uniform3uiv(this.addr,n)}function xd(e,n){e.uniform4uiv(this.addr,n)}function Ad(e,n,t){const i=this.cache,a=n.length,r=pi(t,a);ht(i,r)||(e.uniform1iv(this.addr,r),mt(i,r));for(let l=0;l!==a;++l)t.setTexture2D(n[l]||io,r[l])}function Rd(e,n,t){const i=this.cache,a=n.length,r=pi(t,a);ht(i,r)||(e.uniform1iv(this.addr,r),mt(i,r));for(let l=0;l!==a;++l)t.setTexture3D(n[l]||ao,r[l])}function Cd(e,n,t){const i=this.cache,a=n.length,r=pi(t,a);ht(i,r)||(e.uniform1iv(this.addr,r),mt(i,r));for(let l=0;l!==a;++l)t.setTextureCube(n[l]||oo,r[l])}function wd(e,n,t){const i=this.cache,a=n.length,r=pi(t,a);ht(i,r)||(e.uniform1iv(this.addr,r),mt(i,r));for(let l=0;l!==a;++l)t.setTexture2DArray(n[l]||ro,r[l])}function bd(e){switch(e){case 5126:return cd;case 35664:return fd;case 35665:return dd;case 35666:return ud;case 35674:return pd;case 35675:return hd;case 35676:return md;case 5124:case 35670:return _d;case 35667:case 35671:return gd;case 35668:case 35672:return vd;case 35669:case 35673:return Sd;case 5125:return Ed;case 36294:return Md;case 36295:return Td;case 36296:return xd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ad;case 35679:case 36299:case 36307:return Rd;case 35680:case 36300:case 36308:case 36293:return Cd;case 36289:case 36303:case 36311:case 36292:return wd}}class Ld{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ld(t.type)}}class Pd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bd(t.type)}}class Ud{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,l=a.length;r!==l;++r){const o=a[r];o.setValue(n,t[o.id],i)}}}const wi=/(\w+)(\])?(\[|\.)?/g;function da(e,n){e.seq.push(n),e.map[n.id]=n}function yd(e,n,t){const i=e.name,a=i.length;for(wi.lastIndex=0;;){const r=wi.exec(i),l=wi.lastIndex;let o=r[1];const c=r[2]==="]",f=r[3];if(c&&(o=o|0),f===void 0||f==="["&&l+2===a){da(t,f===void 0?new Ld(o,e,n):new Pd(o,e,n));break}else{let d=t.map[o];d===void 0&&(d=new Ud(o),da(t,d)),t=d}}}class ii{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=n.getActiveUniform(t,a),l=n.getUniformLocation(t,r.name);yd(r,l,this)}}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,l=t.length;r!==l;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(n,c.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const l=n[a];l.id in t&&i.push(l)}return i}}function ua(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Dd=37297;let Id=0;function Nd(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let l=a;l<r;l++){const o=l+1;i.push(`${o===n?">":" "} ${o}: ${t[l]}`)}return i.join(`
`)}const pa=new Be;function Od(e){dt._getMatrix(pa,dt.workingColorSpace,e);const n=`mat3( ${pa.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(e)){case Ja:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ha(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const l=/ERROR: 0:(\d+)/.exec(r);if(l){const o=parseInt(l[1]);return t.toUpperCase()+`

`+r+`

`+Nd(e.getShaderSource(n),o)}else return r}function Fd(e,n){const t=Od(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bd(e,n){let t;switch(n){case Ps:t="Linear";break;case Ls:t="Reinhard";break;case bs:t="Cineon";break;case ws:t="ACESFilmic";break;case Cs:t="AgX";break;case Rs:t="Neutral";break;case As:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qn=new ie;function Hd(){dt.getLuminanceCoefficients(Qn);const e=Qn.x.toFixed(4),n=Qn.y.toFixed(4),t=Qn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(In).join(`
`)}function Gd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Vd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),l=r.name;let o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),t[l]={type:r.type,location:e.getAttribLocation(n,l),locationSize:o}}return t}function In(e){return e!==""}function ma(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function _a(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const kd=/^[ \t]*#include +<([\w\d./]+)>/gm;function ki(e){return e.replace(kd,Xd)}const Wd=new Map;function Xd(e,n){let t=Ge[n];if(t===void 0){const i=Wd.get(n);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ki(t)}const qd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ga(e){return e.replace(qd,Yd)}function Yd(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function va(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Kd(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ba?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===xs?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Kt&&(n="SHADOWMAP_TYPE_VSM"),n}function $d(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Gn:case bn:n="ENVMAP_TYPE_CUBE";break;case ui:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Zd(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===bn&&(n="ENVMAP_MODE_REFRACTION"),n}function jd(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Fs:n="ENVMAP_BLENDING_MULTIPLY";break;case Os:n="ENVMAP_BLENDING_MIX";break;case Ns:n="ENVMAP_BLENDING_ADD";break}return n}function Qd(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Jd(e,n,t,i){const a=e.getContext(),r=t.defines;let l=t.vertexShader,o=t.fragmentShader;const c=Kd(t),f=$d(t),m=Zd(t),d=jd(t),u=Qd(t),h=zd(t),S=Gd(r),g=a.createProgram();let p,s,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(In).join(`
`),p.length>0&&(p+=`
`),s=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(In).join(`
`),s.length>0&&(s+=`
`)):(p=[va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(In).join(`
`),s=[va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nn?"#define TONE_MAPPING":"",t.toneMapping!==nn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==nn?Bd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Fd("linearToOutputTexel",t.outputColorSpace),Hd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(In).join(`
`)),l=ki(l),l=ma(l,t),l=_a(l,t),o=ki(o),o=ma(o,t),o=_a(o,t),l=ga(l),o=ga(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,s=["#define varying in",t.glslVersion===qr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+s);const T=A+p+l,_=A+s+o,C=ua(a,a.VERTEX_SHADER,T),R=ua(a,a.FRAGMENT_SHADER,_);a.attachShader(g,C),a.attachShader(g,R),t.index0AttributeName!==void 0?a.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function L(w){if(e.debug.checkShaderErrors){const y=a.getProgramInfoLog(g)||"",O=a.getShaderInfoLog(C)||"",B=a.getShaderInfoLog(R)||"",k=y.trim(),V=O.trim(),K=B.trim();let H=!0,re=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,C,R);else{const _e=ha(a,C,"vertex"),Ne=ha(a,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+_e+`
`+Ne)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(V===""||K==="")&&(re=!1);re&&(w.diagnostics={runnable:H,programLog:k,vertexShader:{log:V,prefix:p},fragmentShader:{log:K,prefix:s}})}a.deleteShader(C),a.deleteShader(R),U=new ii(a,g),E=Vd(a,g)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(g,Dd)),M},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Id++,this.cacheKey=n,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=R,this}let eu=0;class tu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),l=this._getShaderCacheForMaterial(n);return l.has(a)===!1&&(l.add(a),a.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new nu(n),t.set(n,i)),i}}class nu{constructor(n){this.id=eu++,this.code=n,this.usedTimes=0}}function iu(e,n,t,i,a,r,l){const o=new Ts,c=new tu,f=new Set,m=[],d=a.logarithmicDepthBuffer,u=a.vertexTextures;let h=a.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return f.add(E),E===0?"uv":`uv${E}`}function p(E,M,w,y,O){const B=y.fog,k=O.geometry,V=E.isMeshStandardMaterial?y.environment:null,K=(E.isMeshStandardMaterial?t:n).get(E.envMap||V),H=K&&K.mapping===ui?K.image.height:null,re=S[E.type];E.precision!==null&&(h=a.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));const _e=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ne=_e!==void 0?_e.length:0;let Ye=0;k.morphAttributes.position!==void 0&&(Ye=1),k.morphAttributes.normal!==void 0&&(Ye=2),k.morphAttributes.color!==void 0&&(Ye=3);let tt,rt,$e,q;if(re){const Ze=Vt[re];tt=Ze.vertexShader,rt=Ze.fragmentShader}else tt=E.vertexShader,rt=E.fragmentShader,c.update(E),$e=c.getVertexShaderID(E),q=c.getFragmentShaderID(E);const Q=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,Ae=O.isBatchedMesh===!0,qe=!!E.map,Tt=!!E.matcap,P=!!K,at=!!E.aoMap,Fe=!!E.lightMap,ye=!!E.bumpMap,ve=!!E.normalMap,ot=!!E.displacementMap,Se=!!E.emissiveMap,ze=!!E.metalnessMap,_t=!!E.roughnessMap,ft=E.anisotropy>0,b=E.clearcoat>0,v=E.dispersion>0,F=E.iridescence>0,X=E.sheen>0,$=E.transmission>0,W=ft&&!!E.anisotropyMap,xe=b&&!!E.clearcoatMap,ae=b&&!!E.clearcoatNormalMap,Ee=b&&!!E.clearcoatRoughnessMap,Me=F&&!!E.iridescenceMap,te=F&&!!E.iridescenceThicknessMap,de=X&&!!E.sheenColorMap,Ue=X&&!!E.sheenRoughnessMap,Te=!!E.specularMap,ce=!!E.specularColorMap,He=!!E.specularIntensityMap,D=$&&!!E.transmissionMap,ne=$&&!!E.thicknessMap,se=!!E.gradientMap,pe=!!E.alphaMap,J=E.alphaTest>0,Y=!!E.alphaHash,ge=!!E.extensions;let Oe=nn;E.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Oe=e.toneMapping);const et={shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:tt,fragmentShader:rt,defines:E.defines,customVertexShaderID:$e,customFragmentShaderID:q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:Ae,batchingColor:Ae&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:di,alphaToCoverage:!!E.alphaToCoverage,map:qe,matcap:Tt,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:H,aoMap:at,lightMap:Fe,bumpMap:ye,normalMap:ve,displacementMap:u&&ot,emissiveMap:Se,normalMapObjectSpace:ve&&E.normalMapType===Es,normalMapTangentSpace:ve&&E.normalMapType===Za,metalnessMap:ze,roughnessMap:_t,anisotropy:ft,anisotropyMap:W,clearcoat:b,clearcoatMap:xe,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ee,dispersion:v,iridescence:F,iridescenceMap:Me,iridescenceThicknessMap:te,sheen:X,sheenColorMap:de,sheenRoughnessMap:Ue,specularMap:Te,specularColorMap:ce,specularIntensityMap:He,transmission:$,transmissionMap:D,thicknessMap:ne,gradientMap:se,opaque:E.transparent===!1&&E.blending===ni&&E.alphaToCoverage===!1,alphaMap:pe,alphaTest:J,alphaHash:Y,combine:E.combine,mapUv:qe&&g(E.map.channel),aoMapUv:at&&g(E.aoMap.channel),lightMapUv:Fe&&g(E.lightMap.channel),bumpMapUv:ye&&g(E.bumpMap.channel),normalMapUv:ve&&g(E.normalMap.channel),displacementMapUv:ot&&g(E.displacementMap.channel),emissiveMapUv:Se&&g(E.emissiveMap.channel),metalnessMapUv:ze&&g(E.metalnessMap.channel),roughnessMapUv:_t&&g(E.roughnessMap.channel),anisotropyMapUv:W&&g(E.anisotropyMap.channel),clearcoatMapUv:xe&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:te&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:de&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&g(E.sheenRoughnessMap.channel),specularMapUv:Te&&g(E.specularMap.channel),specularColorMapUv:ce&&g(E.specularColorMap.channel),specularIntensityMapUv:He&&g(E.specularIntensityMap.channel),transmissionMapUv:D&&g(E.transmissionMap.channel),thicknessMapUv:ne&&g(E.thicknessMap.channel),alphaMapUv:pe&&g(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||ft),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(qe||pe),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ye,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:qe&&E.map.isVideoTexture===!0&&dt.getTransfer(E.map.colorSpace)===it,decodeVideoTextureEmissive:Se&&E.emissiveMap.isVideoTexture===!0&&dt.getTransfer(E.emissiveMap.colorSpace)===it,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ft,flipSided:E.side===Lt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ge&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&E.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return et.vertexUv1s=f.has(1),et.vertexUv2s=f.has(2),et.vertexUv3s=f.has(3),f.clear(),et}function s(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)M.push(w),M.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(A(M,E),T(M,E),M.push(e.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function A(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function T(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){const M=S[E.type];let w;if(M){const y=Vt[M];w=$a.clone(y.uniforms)}else w=E.uniforms;return w}function C(E,M){let w;for(let y=0,O=m.length;y<O;y++){const B=m[y];if(B.cacheKey===M){w=B,++w.usedTimes;break}}return w===void 0&&(w=new Jd(e,M,E,r),m.push(w)),w}function R(E){if(--E.usedTimes===0){const M=m.indexOf(E);m[M]=m[m.length-1],m.pop(),E.destroy()}}function L(E){c.remove(E)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:s,getUniforms:_,acquireProgram:C,releaseProgram:R,releaseShaderCache:L,programs:m,dispose:U}}function ru(){let e=new WeakMap;function n(l){return e.has(l)}function t(l){let o=e.get(l);return o===void 0&&(o={},e.set(l,o)),o}function i(l){e.delete(l)}function a(l,o,c){e.get(l)[o]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function au(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Sa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ea(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function l(d,u,h,S,g,p){let s=e[n];return s===void 0?(s={id:d.id,object:d,geometry:u,material:h,groupOrder:S,renderOrder:d.renderOrder,z:g,group:p},e[n]=s):(s.id=d.id,s.object=d,s.geometry=u,s.material=h,s.groupOrder=S,s.renderOrder=d.renderOrder,s.z=g,s.group=p),n++,s}function o(d,u,h,S,g,p){const s=l(d,u,h,S,g,p);h.transmission>0?i.push(s):h.transparent===!0?a.push(s):t.push(s)}function c(d,u,h,S,g,p){const s=l(d,u,h,S,g,p);h.transmission>0?i.unshift(s):h.transparent===!0?a.unshift(s):t.unshift(s)}function f(d,u){t.length>1&&t.sort(d||au),i.length>1&&i.sort(u||Sa),a.length>1&&a.sort(u||Sa)}function m(){for(let d=n,u=e.length;d<u;d++){const h=e[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:o,unshift:c,finish:m,sort:f}}function ou(){let e=new WeakMap;function n(i,a){const r=e.get(i);let l;return r===void 0?(l=new Ea,e.set(i,[l])):a>=r.length?(l=new Ea,r.push(l)):l=r[a],l}function t(){e=new WeakMap}return{get:n,dispose:t}}function su(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ie,color:new Ve};break;case"SpotLight":t={position:new ie,direction:new ie,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return e[n.id]=t,t}}}function lu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let cu=0;function fu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function du(e){const n=new su,t=lu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new ie);const a=new ie,r=new Dt,l=new Dt;function o(f){let m=0,d=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let h=0,S=0,g=0,p=0,s=0,A=0,T=0,_=0,C=0,R=0,L=0;f.sort(fu);for(let E=0,M=f.length;E<M;E++){const w=f[E],y=w.color,O=w.intensity,B=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)m+=y.r*O,d+=y.g*O,u+=y.b*O;else if(w.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(w.sh.coefficients[V],O);L++}else if(w.isDirectionalLight){const V=n.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const K=w.shadow,H=t.get(w);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=k,i.directionalShadowMatrix[h]=w.shadow.matrix,A++}i.directional[h]=V,h++}else if(w.isSpotLight){const V=n.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(y).multiplyScalar(O),V.distance=B,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,i.spot[g]=V;const K=w.shadow;if(w.map&&(i.spotLightMap[C]=w.map,C++,K.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[g]=K.matrix,w.castShadow){const H=t.get(w);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=k,_++}g++}else if(w.isRectAreaLight){const V=n.get(w);V.color.copy(y).multiplyScalar(O),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=V,p++}else if(w.isPointLight){const V=n.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){const K=w.shadow,H=t.get(w);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[S]=H,i.pointShadowMap[S]=k,i.pointShadowMatrix[S]=w.shadow.matrix,T++}i.point[S]=V,S++}else if(w.isHemisphereLight){const V=n.get(w);V.skyColor.copy(w.color).multiplyScalar(O),V.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[s]=V,s++}}p>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=d,i.ambient[2]=u;const U=i.hash;(U.directionalLength!==h||U.pointLength!==S||U.spotLength!==g||U.rectAreaLength!==p||U.hemiLength!==s||U.numDirectionalShadows!==A||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==C||U.numLightProbes!==L)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=p,i.point.length=S,i.hemi.length=s,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=_+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,U.directionalLength=h,U.pointLength=S,U.spotLength=g,U.rectAreaLength=p,U.hemiLength=s,U.numDirectionalShadows=A,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=C,U.numLightProbes=L,i.version=cu++)}function c(f,m){let d=0,u=0,h=0,S=0,g=0;const p=m.matrixWorldInverse;for(let s=0,A=f.length;s<A;s++){const T=f[s];if(T.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(p),d++}else if(T.isSpotLight){const _=i.spot[h];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(p),h++}else if(T.isRectAreaLight){const _=i.rectArea[S];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),l.identity(),r.copy(T.matrixWorld),r.premultiply(p),l.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(l),_.halfHeight.applyMatrix4(l),S++}else if(T.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),u++}else if(T.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function Ma(e){const n=new du(e),t=[],i=[];function a(m){f.camera=m,t.length=0,i.length=0}function r(m){t.push(m)}function l(m){i.push(m)}function o(){n.setup(t)}function c(m){n.setupView(t,m)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:f,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function uu(e){let n=new WeakMap;function t(a,r=0){const l=n.get(a);let o;return l===void 0?(o=new Ma(e),n.set(a,[o])):r>=l.length?(o=new Ma(e),l.push(o)):o=l[r],o}function i(){n=new WeakMap}return{get:t,dispose:i}}const pu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hu=`uniform sampler2D shadow_pass;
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
}`;function mu(e,n,t){let i=new Oa;const a=new xt,r=new xt,l=new bt,o=new os({depthPacking:ss}),c=new ls,f={},m=t.maxTextureSize,d={[Mn]:Lt,[Lt]:Mn,[Ft]:Ft},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:pu,fragmentShader:hu}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const S=new Wn;S.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new jt(S,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let s=this.type;this.render=function(R,L,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const E=e.getRenderTarget(),M=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),y=e.state;y.setBlending(Sn),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);const O=s!==Kt&&this.type===Kt,B=s===Kt&&this.type!==Kt;for(let k=0,V=R.length;k<V;k++){const K=R[k],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const re=H.getFrameExtents();if(a.multiply(re),r.copy(H.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/re.x),a.x=r.x*re.x,H.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/re.y),a.y=r.y*re.y,H.mapSize.y=r.y)),H.map===null||O===!0||B===!0){const Ne=this.type!==Kt?{minFilter:Fn,magFilter:Fn}:{};H.map!==null&&H.map.dispose(),H.map=new an(a.x,a.y,Ne),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const _e=H.getViewportCount();for(let Ne=0;Ne<_e;Ne++){const Ye=H.getViewport(Ne);l.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),y.viewport(l),H.updateMatrices(K,Ne),i=H.getFrustum(),_(L,U,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Kt&&A(H,U),H.needsUpdate=!1}s=this.type,p.needsUpdate=!1,e.setRenderTarget(E,M,w)};function A(R,L){const U=n.update(g);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new an(a.x,a.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(L,null,U,u,g,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(L,null,U,h,g,null)}function T(R,L,U,E){let M=null;const w=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)M=w;else if(M=U.isPointLight===!0?c:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const y=M.uuid,O=L.uuid;let B=f[y];B===void 0&&(B={},f[y]=B);let k=B[O];k===void 0&&(k=M.clone(),B[O]=k,L.addEventListener("dispose",C)),M=k}if(M.visible=L.visible,M.wireframe=L.wireframe,E===Kt?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:d[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const y=e.properties.get(M);y.light=U}return M}function _(R,L,U,E,M){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Kt)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const O=n.update(R),B=R.material;if(Array.isArray(B)){const k=O.groups;for(let V=0,K=k.length;V<K;V++){const H=k[V],re=B[H.materialIndex];if(re&&re.visible){const _e=T(R,re,E,M);R.onBeforeShadow(e,R,L,U,O,_e,H),e.renderBufferDirect(U,null,O,_e,R,H),R.onAfterShadow(e,R,L,U,O,_e,H)}}}else if(B.visible){const k=T(R,B,E,M);R.onBeforeShadow(e,R,L,U,O,k,null),e.renderBufferDirect(U,null,O,k,R,null),R.onAfterShadow(e,R,L,U,O,k,null)}}const y=R.children;for(let O=0,B=y.length;O<B;O++)_(y[O],L,U,E,M)}function C(R){R.target.removeEventListener("dispose",C);for(const U in f){const E=f[U],M=R.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const _u={[Hi]:Bi,[Fi]:Ii,[Oi]:Di,[si]:Ni,[Bi]:Hi,[Ii]:Fi,[Di]:Oi,[Ni]:si};function gu(e,n){function t(){let D=!1;const ne=new bt;let se=null;const pe=new bt(0,0,0,0);return{setMask:function(J){se!==J&&!D&&(e.colorMask(J,J,J,J),se=J)},setLocked:function(J){D=J},setClear:function(J,Y,ge,Oe,et){et===!0&&(J*=Oe,Y*=Oe,ge*=Oe),ne.set(J,Y,ge,Oe),pe.equals(ne)===!1&&(e.clearColor(J,Y,ge,Oe),pe.copy(ne))},reset:function(){D=!1,se=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,se=null,pe=null,J=null;return{setReversed:function(Y){if(ne!==Y){const ge=n.get("EXT_clip_control");Y?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ne=Y;const Oe=J;J=null,this.setClear(Oe)}},getReversed:function(){return ne},setTest:function(Y){Y?Q(e.DEPTH_TEST):he(e.DEPTH_TEST)},setMask:function(Y){se!==Y&&!D&&(e.depthMask(Y),se=Y)},setFunc:function(Y){if(ne&&(Y=_u[Y]),pe!==Y){switch(Y){case Hi:e.depthFunc(e.NEVER);break;case Bi:e.depthFunc(e.ALWAYS);break;case Fi:e.depthFunc(e.LESS);break;case si:e.depthFunc(e.LEQUAL);break;case Oi:e.depthFunc(e.EQUAL);break;case Ni:e.depthFunc(e.GEQUAL);break;case Ii:e.depthFunc(e.GREATER);break;case Di:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Y}},setLocked:function(Y){D=Y},setClear:function(Y){J!==Y&&(ne&&(Y=1-Y),e.clearDepth(Y),J=Y)},reset:function(){D=!1,se=null,pe=null,J=null,ne=!1}}}function a(){let D=!1,ne=null,se=null,pe=null,J=null,Y=null,ge=null,Oe=null,et=null;return{setTest:function(Ze){D||(Ze?Q(e.STENCIL_TEST):he(e.STENCIL_TEST))},setMask:function(Ze){ne!==Ze&&!D&&(e.stencilMask(Ze),ne=Ze)},setFunc:function(Ze,Xt,Gt){(se!==Ze||pe!==Xt||J!==Gt)&&(e.stencilFunc(Ze,Xt,Gt),se=Ze,pe=Xt,J=Gt)},setOp:function(Ze,Xt,Gt){(Y!==Ze||ge!==Xt||Oe!==Gt)&&(e.stencilOp(Ze,Xt,Gt),Y=Ze,ge=Xt,Oe=Gt)},setLocked:function(Ze){D=Ze},setClear:function(Ze){et!==Ze&&(e.clearStencil(Ze),et=Ze)},reset:function(){D=!1,ne=null,se=null,pe=null,J=null,Y=null,ge=null,Oe=null,et=null}}}const r=new t,l=new i,o=new a,c=new WeakMap,f=new WeakMap;let m={},d={},u=new WeakMap,h=[],S=null,g=!1,p=null,s=null,A=null,T=null,_=null,C=null,R=null,L=new Ve(0,0,0),U=0,E=!1,M=null,w=null,y=null,O=null,B=null;const k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=K>=2);let re=null,_e={};const Ne=e.getParameter(e.SCISSOR_BOX),Ye=e.getParameter(e.VIEWPORT),tt=new bt().fromArray(Ne),rt=new bt().fromArray(Ye);function $e(D,ne,se,pe){const J=new Uint8Array(4),Y=e.createTexture();e.bindTexture(D,Y),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ge=0;ge<se;ge++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,J):e.texImage2D(ne+ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,J);return Y}const q={};q[e.TEXTURE_2D]=$e(e.TEXTURE_2D,e.TEXTURE_2D,1),q[e.TEXTURE_CUBE_MAP]=$e(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[e.TEXTURE_2D_ARRAY]=$e(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),q[e.TEXTURE_3D]=$e(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),l.setClear(1),o.setClear(0),Q(e.DEPTH_TEST),l.setFunc(si),ye(!1),ve(zr),Q(e.CULL_FACE),at(Sn);function Q(D){m[D]!==!0&&(e.enable(D),m[D]=!0)}function he(D){m[D]!==!1&&(e.disable(D),m[D]=!1)}function Ie(D,ne){return d[D]!==ne?(e.bindFramebuffer(D,ne),d[D]=ne,D===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=ne),D===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ae(D,ne){let se=h,pe=!1;if(D){se=u.get(ne),se===void 0&&(se=[],u.set(ne,se));const J=D.textures;if(se.length!==J.length||se[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,ge=J.length;Y<ge;Y++)se[Y]=e.COLOR_ATTACHMENT0+Y;se.length=J.length,pe=!0}}else se[0]!==e.BACK&&(se[0]=e.BACK,pe=!0);pe&&e.drawBuffers(se)}function qe(D){return S!==D?(e.useProgram(D),S=D,!0):!1}const Tt={[yn]:e.FUNC_ADD,[yo]:e.FUNC_SUBTRACT,[Uo]:e.FUNC_REVERSE_SUBTRACT};Tt[Bs]=e.MIN,Tt[Hs]=e.MAX;const P={[Yo]:e.ZERO,[qo]:e.ONE,[Xo]:e.SRC_COLOR,[Wo]:e.SRC_ALPHA,[ko]:e.SRC_ALPHA_SATURATE,[Vo]:e.DST_COLOR,[Go]:e.DST_ALPHA,[zo]:e.ONE_MINUS_SRC_COLOR,[Ho]:e.ONE_MINUS_SRC_ALPHA,[Bo]:e.ONE_MINUS_DST_COLOR,[Fo]:e.ONE_MINUS_DST_ALPHA,[Oo]:e.CONSTANT_COLOR,[No]:e.ONE_MINUS_CONSTANT_COLOR,[Io]:e.CONSTANT_ALPHA,[Do]:e.ONE_MINUS_CONSTANT_ALPHA};function at(D,ne,se,pe,J,Y,ge,Oe,et,Ze){if(D===Sn){g===!0&&(he(e.BLEND),g=!1);return}if(g===!1&&(Q(e.BLEND),g=!0),D!==vs){if(D!==p||Ze!==E){if((s!==yn||_!==yn)&&(e.blendEquation(e.FUNC_ADD),s=yn,_=yn),Ze)switch(D){case ni:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kr:e.blendFunc(e.ONE,e.ONE);break;case Vr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Gr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ni:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Vr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,T=null,C=null,R=null,L.set(0,0,0),U=0,p=D,E=Ze}return}J=J||ne,Y=Y||se,ge=ge||pe,(ne!==s||J!==_)&&(e.blendEquationSeparate(Tt[ne],Tt[J]),s=ne,_=J),(se!==A||pe!==T||Y!==C||ge!==R)&&(e.blendFuncSeparate(P[se],P[pe],P[Y],P[ge]),A=se,T=pe,C=Y,R=ge),(Oe.equals(L)===!1||et!==U)&&(e.blendColor(Oe.r,Oe.g,Oe.b,et),L.copy(Oe),U=et),p=D,E=!1}function Fe(D,ne){D.side===Ft?he(e.CULL_FACE):Q(e.CULL_FACE);let se=D.side===Lt;ne&&(se=!se),ye(se),D.blending===ni&&D.transparent===!1?at(Sn):at(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),r.setMask(D.colorWrite);const pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):he(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(D){M!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),M=D)}function ve(D){D!==_s?(Q(e.CULL_FACE),D!==w&&(D===zr?e.cullFace(e.BACK):D===gs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):he(e.CULL_FACE),w=D}function ot(D){D!==y&&(V&&e.lineWidth(D),y=D)}function Se(D,ne,se){D?(Q(e.POLYGON_OFFSET_FILL),(O!==ne||B!==se)&&(e.polygonOffset(ne,se),O=ne,B=se)):he(e.POLYGON_OFFSET_FILL)}function ze(D){D?Q(e.SCISSOR_TEST):he(e.SCISSOR_TEST)}function _t(D){D===void 0&&(D=e.TEXTURE0+k-1),re!==D&&(e.activeTexture(D),re=D)}function ft(D,ne,se){se===void 0&&(re===null?se=e.TEXTURE0+k-1:se=re);let pe=_e[se];pe===void 0&&(pe={type:void 0,texture:void 0},_e[se]=pe),(pe.type!==D||pe.texture!==ne)&&(re!==se&&(e.activeTexture(se),re=se),e.bindTexture(D,ne||q[D]),pe.type=D,pe.texture=ne)}function b(){const D=_e[re];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{e.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{e.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{e.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{e.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{e.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{e.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{e.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{e.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(D){tt.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function Ue(D){rt.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),rt.copy(D))}function Te(D,ne){let se=f.get(ne);se===void 0&&(se=new WeakMap,f.set(ne,se));let pe=se.get(D);pe===void 0&&(pe=e.getUniformBlockIndex(ne,D.name),se.set(D,pe))}function ce(D,ne){const pe=f.get(ne).get(D);c.get(ne)!==pe&&(e.uniformBlockBinding(ne,pe,D.__bindingPointIndex),c.set(ne,pe))}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),l.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},re=null,_e={},d={},u=new WeakMap,h=[],S=null,g=!1,p=null,s=null,A=null,T=null,_=null,C=null,R=null,L=new Ve(0,0,0),U=0,E=!1,M=null,w=null,y=null,O=null,B=null,tt.set(0,0,e.canvas.width,e.canvas.height),rt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),l.reset(),o.reset()}return{buffers:{color:r,depth:l,stencil:o},enable:Q,disable:he,bindFramebuffer:Ie,drawBuffers:Ae,useProgram:qe,setBlending:at,setMaterial:Fe,setFlipSided:ye,setCullFace:ve,setLineWidth:ot,setPolygonOffset:Se,setScissorTest:ze,activeTexture:_t,bindTexture:ft,unbindTexture:b,compressedTexImage2D:v,compressedTexImage3D:F,texImage2D:Me,texImage3D:te,updateUBOMapping:Te,uniformBlockBinding:ce,texStorage2D:ae,texStorage3D:Ee,texSubImage2D:X,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:xe,scissor:de,viewport:Ue,reset:He}}function vu(e,n,t,i,a,r,l){const o=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new xt,m=new WeakMap;let d;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(b,v){return h?new OffscreenCanvas(b,v):Is("canvas")}function g(b,v,F){let X=1;const $=ft(b);if(($.width>F||$.height>F)&&(X=F/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const W=Math.floor(X*$.width),xe=Math.floor(X*$.height);d===void 0&&(d=S(W,xe));const ae=v?S(W,xe):d;return ae.width=W,ae.height=xe,ae.getContext("2d").drawImage(b,0,0,W,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+xe+")."),ae}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function p(b){return b.generateMipmaps}function s(b){e.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(b,v,F,X,$=!1){if(b!==null){if(e[b]!==void 0)return e[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let W=v;if(v===e.RED&&(F===e.FLOAT&&(W=e.R32F),F===e.HALF_FLOAT&&(W=e.R16F),F===e.UNSIGNED_BYTE&&(W=e.R8)),v===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.R8UI),F===e.UNSIGNED_SHORT&&(W=e.R16UI),F===e.UNSIGNED_INT&&(W=e.R32UI),F===e.BYTE&&(W=e.R8I),F===e.SHORT&&(W=e.R16I),F===e.INT&&(W=e.R32I)),v===e.RG&&(F===e.FLOAT&&(W=e.RG32F),F===e.HALF_FLOAT&&(W=e.RG16F),F===e.UNSIGNED_BYTE&&(W=e.RG8)),v===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.RG8UI),F===e.UNSIGNED_SHORT&&(W=e.RG16UI),F===e.UNSIGNED_INT&&(W=e.RG32UI),F===e.BYTE&&(W=e.RG8I),F===e.SHORT&&(W=e.RG16I),F===e.INT&&(W=e.RG32I)),v===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.RGB8UI),F===e.UNSIGNED_SHORT&&(W=e.RGB16UI),F===e.UNSIGNED_INT&&(W=e.RGB32UI),F===e.BYTE&&(W=e.RGB8I),F===e.SHORT&&(W=e.RGB16I),F===e.INT&&(W=e.RGB32I)),v===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),F===e.UNSIGNED_INT&&(W=e.RGBA32UI),F===e.BYTE&&(W=e.RGBA8I),F===e.SHORT&&(W=e.RGBA16I),F===e.INT&&(W=e.RGBA32I)),v===e.RGB&&(F===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(W=e.R11F_G11F_B10F)),v===e.RGBA){const xe=$?Ja:dt.getTransfer(X);F===e.FLOAT&&(W=e.RGBA32F),F===e.HALF_FLOAT&&(W=e.RGBA16F),F===e.UNSIGNED_BYTE&&(W=xe===it?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&n.get("EXT_color_buffer_float"),W}function _(b,v){let F;return b?v===null||v===zn||v===Hn?F=e.DEPTH24_STENCIL8:v===_n?F=e.DEPTH32F_STENCIL8:v===li&&(F=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zn||v===Hn?F=e.DEPTH_COMPONENT24:v===_n?F=e.DEPTH_COMPONENT32F:v===li&&(F=e.DEPTH_COMPONENT16),F}function C(b,v){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==Fn&&b.minFilter!==mn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function R(b){const v=b.target;v.removeEventListener("dispose",R),U(v),v.isVideoTexture&&m.delete(v)}function L(b){const v=b.target;v.removeEventListener("dispose",L),M(v)}function U(b){const v=i.get(b);if(v.__webglInit===void 0)return;const F=b.source,X=u.get(F);if(X){const $=X[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(b),Object.keys(X).length===0&&u.delete(F)}i.remove(b)}function E(b){const v=i.get(b);e.deleteTexture(v.__webglTexture);const F=b.source,X=u.get(F);delete X[v.__cacheKey],l.memory.textures--}function M(b){const v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let $=0;$<v.__webglFramebuffer[X].length;$++)e.deleteFramebuffer(v.__webglFramebuffer[X][$]);else e.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)e.deleteFramebuffer(v.__webglFramebuffer[X]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=b.textures;for(let X=0,$=F.length;X<$;X++){const W=i.get(F[X]);W.__webglTexture&&(e.deleteTexture(W.__webglTexture),l.memory.textures--),i.remove(F[X])}i.remove(b)}let w=0;function y(){w=0}function O(){const b=w;return b>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+a.maxTextures),w+=1,b}function B(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function k(b,v){const F=i.get(b);if(b.isVideoTexture&&ze(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){const X=b.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,b,v);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+v)}function V(b,v){const F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){q(F,b,v);return}t.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+v)}function K(b,v){const F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){q(F,b,v);return}t.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+v)}function H(b,v){const F=i.get(b);if(b.version>0&&F.__version!==b.version){Q(F,b,v);return}t.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+v)}const re={[Zo]:e.REPEAT,[$o]:e.CLAMP_TO_EDGE,[Ko]:e.MIRRORED_REPEAT},_e={[Fn]:e.NEAREST,[jo]:e.NEAREST_MIPMAP_NEAREST,[Kn]:e.NEAREST_MIPMAP_LINEAR,[mn]:e.LINEAR,[gi]:e.LINEAR_MIPMAP_NEAREST,[Rn]:e.LINEAR_MIPMAP_LINEAR},Ne={[rs]:e.NEVER,[is]:e.ALWAYS,[ns]:e.LESS,[Fa]:e.LEQUAL,[ts]:e.EQUAL,[es]:e.GEQUAL,[Jo]:e.GREATER,[Qo]:e.NOTEQUAL};function Ye(b,v){if(v.type===_n&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===mn||v.magFilter===gi||v.magFilter===Kn||v.magFilter===Rn||v.minFilter===mn||v.minFilter===gi||v.minFilter===Kn||v.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,re[v.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,re[v.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,re[v.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,_e[v.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,_e[v.minFilter]),v.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Ne[v.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Fn||v.minFilter!==Kn&&v.minFilter!==Rn||v.type===_n&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const F=n.get("EXT_texture_filter_anisotropic");e.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function tt(b,v){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",R));const X=v.source;let $=u.get(X);$===void 0&&($={},u.set(X,$));const W=B(v);if(W!==b.__cacheKey){$[W]===void 0&&($[W]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,F=!0),$[W].usedTimes++;const xe=$[b.__cacheKey];xe!==void 0&&($[b.__cacheKey].usedTimes--,xe.usedTimes===0&&E(v)),b.__cacheKey=W,b.__webglTexture=$[W].texture}return F}function rt(b,v,F){return Math.floor(Math.floor(b/F)/v)}function $e(b,v,F,X){const W=b.updateRanges;if(W.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,F,X,v.data);else{W.sort((te,de)=>te.start-de.start);let xe=0;for(let te=1;te<W.length;te++){const de=W[xe],Ue=W[te],Te=de.start+de.count,ce=rt(Ue.start,v.width,4),He=rt(de.start,v.width,4);Ue.start<=Te+1&&ce===He&&rt(Ue.start+Ue.count-1,v.width,4)===ce?de.count=Math.max(de.count,Ue.start+Ue.count-de.start):(++xe,W[xe]=Ue)}W.length=xe+1;const ae=e.getParameter(e.UNPACK_ROW_LENGTH),Ee=e.getParameter(e.UNPACK_SKIP_PIXELS),Me=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let te=0,de=W.length;te<de;te++){const Ue=W[te],Te=Math.floor(Ue.start/4),ce=Math.ceil(Ue.count/4),He=Te%v.width,D=Math.floor(Te/v.width),ne=ce,se=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,He),e.pixelStorei(e.UNPACK_SKIP_ROWS,D),t.texSubImage2D(e.TEXTURE_2D,0,He,D,ne,se,F,X,v.data)}b.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ae),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),e.pixelStorei(e.UNPACK_SKIP_ROWS,Me)}}function q(b,v,F){let X=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=e.TEXTURE_3D);const $=tt(b,v),W=v.source;t.bindTexture(X,b.__webglTexture,e.TEXTURE0+F);const xe=i.get(W);if(W.version!==xe.__version||$===!0){t.activeTexture(e.TEXTURE0+F);const ae=dt.getPrimaries(dt.workingColorSpace),Ee=v.colorSpace===An?null:dt.getPrimaries(v.colorSpace),Me=v.colorSpace===An||ae===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let te=g(v.image,!1,a.maxTextureSize);te=_t(v,te);const de=r.convert(v.format,v.colorSpace),Ue=r.convert(v.type);let Te=T(v.internalFormat,de,Ue,v.colorSpace,v.isVideoTexture);Ye(X,v);let ce;const He=v.mipmaps,D=v.isVideoTexture!==!0,ne=xe.__version===void 0||$===!0,se=W.dataReady,pe=C(v,te);if(v.isDepthTexture)Te=_(v.format===oi,v.type),ne&&(D?t.texStorage2D(e.TEXTURE_2D,1,Te,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,Te,te.width,te.height,0,de,Ue,null));else if(v.isDataTexture)if(He.length>0){D&&ne&&t.texStorage2D(e.TEXTURE_2D,pe,Te,He[0].width,He[0].height);for(let J=0,Y=He.length;J<Y;J++)ce=He[J],D?se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ce.width,ce.height,de,Ue,ce.data):t.texImage2D(e.TEXTURE_2D,J,Te,ce.width,ce.height,0,de,Ue,ce.data);v.generateMipmaps=!1}else D?(ne&&t.texStorage2D(e.TEXTURE_2D,pe,Te,te.width,te.height),se&&$e(v,te,de,Ue)):t.texImage2D(e.TEXTURE_2D,0,Te,te.width,te.height,0,de,Ue,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Te,He[0].width,He[0].height,te.depth);for(let J=0,Y=He.length;J<Y;J++)if(ce=He[J],v.format!==Zt)if(de!==null)if(D){if(se)if(v.layerUpdates.size>0){const ge=Xr(ce.width,ce.height,v.format,v.type);for(const Oe of v.layerUpdates){const et=ce.data.subarray(Oe*ge/ce.data.BYTES_PER_ELEMENT,(Oe+1)*ge/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,Oe,ce.width,ce.height,1,de,et)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ce.width,ce.height,te.depth,de,ce.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,Te,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?se&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ce.width,ce.height,te.depth,de,Ue,ce.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,Te,ce.width,ce.height,te.depth,0,de,Ue,ce.data)}else{D&&ne&&t.texStorage2D(e.TEXTURE_2D,pe,Te,He[0].width,He[0].height);for(let J=0,Y=He.length;J<Y;J++)ce=He[J],v.format!==Zt?de!==null?D?se&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,ce.width,ce.height,de,ce.data):t.compressedTexImage2D(e.TEXTURE_2D,J,Te,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ce.width,ce.height,de,Ue,ce.data):t.texImage2D(e.TEXTURE_2D,J,Te,ce.width,ce.height,0,de,Ue,ce.data)}else if(v.isDataArrayTexture)if(D){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Te,te.width,te.height,te.depth),se)if(v.layerUpdates.size>0){const J=Xr(te.width,te.height,v.format,v.type);for(const Y of v.layerUpdates){const ge=te.data.subarray(Y*J/te.data.BYTES_PER_ELEMENT,(Y+1)*J/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,de,Ue,ge)}v.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,Ue,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Te,te.width,te.height,te.depth,0,de,Ue,te.data);else if(v.isData3DTexture)D?(ne&&t.texStorage3D(e.TEXTURE_3D,pe,Te,te.width,te.height,te.depth),se&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,Ue,te.data)):t.texImage3D(e.TEXTURE_3D,0,Te,te.width,te.height,te.depth,0,de,Ue,te.data);else if(v.isFramebufferTexture){if(ne)if(D)t.texStorage2D(e.TEXTURE_2D,pe,Te,te.width,te.height);else{let J=te.width,Y=te.height;for(let ge=0;ge<pe;ge++)t.texImage2D(e.TEXTURE_2D,ge,Te,J,Y,0,de,Ue,null),J>>=1,Y>>=1}}else if(He.length>0){if(D&&ne){const J=ft(He[0]);t.texStorage2D(e.TEXTURE_2D,pe,Te,J.width,J.height)}for(let J=0,Y=He.length;J<Y;J++)ce=He[J],D?se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,de,Ue,ce):t.texImage2D(e.TEXTURE_2D,J,Te,de,Ue,ce);v.generateMipmaps=!1}else if(D){if(ne){const J=ft(te);t.texStorage2D(e.TEXTURE_2D,pe,Te,J.width,J.height)}se&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Ue,te)}else t.texImage2D(e.TEXTURE_2D,0,Te,de,Ue,te);p(v)&&s(X),xe.__version=W.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Q(b,v,F){if(v.image.length!==6)return;const X=tt(b,v),$=v.source;t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+F);const W=i.get($);if($.version!==W.__version||X===!0){t.activeTexture(e.TEXTURE0+F);const xe=dt.getPrimaries(dt.workingColorSpace),ae=v.colorSpace===An?null:dt.getPrimaries(v.colorSpace),Ee=v.colorSpace===An||xe===ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Me=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,de=[];for(let Y=0;Y<6;Y++)!Me&&!te?de[Y]=g(v.image[Y],!0,a.maxCubemapSize):de[Y]=te?v.image[Y].image:v.image[Y],de[Y]=_t(v,de[Y]);const Ue=de[0],Te=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),He=T(v.internalFormat,Te,ce,v.colorSpace),D=v.isVideoTexture!==!0,ne=W.__version===void 0||X===!0,se=$.dataReady;let pe=C(v,Ue);Ye(e.TEXTURE_CUBE_MAP,v);let J;if(Me){D&&ne&&t.texStorage2D(e.TEXTURE_CUBE_MAP,pe,He,Ue.width,Ue.height);for(let Y=0;Y<6;Y++){J=de[Y].mipmaps;for(let ge=0;ge<J.length;ge++){const Oe=J[ge];v.format!==Zt?Te!==null?D?se&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,0,0,Oe.width,Oe.height,Te,Oe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,He,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,0,0,Oe.width,Oe.height,Te,ce,Oe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,He,Oe.width,Oe.height,0,Te,ce,Oe.data)}}}else{if(J=v.mipmaps,D&&ne){J.length>0&&pe++;const Y=ft(de[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,pe,He,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){D?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,de[Y].width,de[Y].height,Te,ce,de[Y].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,He,de[Y].width,de[Y].height,0,Te,ce,de[Y].data);for(let ge=0;ge<J.length;ge++){const et=J[ge].image[Y].image;D?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,0,0,et.width,et.height,Te,ce,et.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,He,et.width,et.height,0,Te,ce,et.data)}}else{D?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Te,ce,de[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,He,Te,ce,de[Y]);for(let ge=0;ge<J.length;ge++){const Oe=J[ge];D?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,0,0,Te,ce,Oe.image[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,He,Te,ce,Oe.image[Y])}}}p(v)&&s(e.TEXTURE_CUBE_MAP),W.__version=$.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function he(b,v,F,X,$,W){const xe=r.convert(F.format,F.colorSpace),ae=r.convert(F.type),Ee=T(F.internalFormat,xe,ae,F.colorSpace),Me=i.get(v),te=i.get(F);if(te.__renderTarget=v,!Me.__hasExternalTextures){const de=Math.max(1,v.width>>W),Ue=Math.max(1,v.height>>W);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,W,Ee,de,Ue,v.depth,0,xe,ae,null):t.texImage2D($,W,Ee,de,Ue,0,xe,ae,null)}t.bindFramebuffer(e.FRAMEBUFFER,b),Se(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,$,te.__webglTexture,0,ot(v)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,$,te.__webglTexture,W),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(b,v,F){if(e.bindRenderbuffer(e.RENDERBUFFER,b),v.depthBuffer){const X=v.depthTexture,$=X&&X.isDepthTexture?X.type:null,W=_(v.stencilBuffer,$),xe=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=ot(v);Se(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae,W,v.width,v.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,W,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,W,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,b)}else{const X=v.textures;for(let $=0;$<X.length;$++){const W=X[$],xe=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),Ee=T(W.internalFormat,xe,ae,W.colorSpace),Me=ot(v);F&&Se(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,Ee,v.width,v.height):Se(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,Ee,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,Ee,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ae(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(v.depthTexture);X.__renderTarget=v,(!X.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k(v.depthTexture,0);const $=X.__webglTexture,W=ot(v);if(v.depthTexture.format===qi)Se(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(v.depthTexture.format===oi)Se(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function qe(b){const v=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const X=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){const $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=X}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const X=b.texture.mipmaps;X&&X.length>0?Ae(v.__webglFramebuffer[0],b):Ae(v.__webglFramebuffer,b)}else if(F){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=e.createRenderbuffer(),Ie(v.__webglDepthbuffer[X],b,!1);else{const $=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}else{const X=b.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Ie(v.__webglDepthbuffer,b,!1);else{const $=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Tt(b,v,F){const X=i.get(b);v!==void 0&&he(X.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&qe(b)}function P(b){const v=b.texture,F=i.get(b),X=i.get(v);b.addEventListener("dispose",L);const $=b.textures,W=b.isWebGLCubeRenderTarget===!0,xe=$.length>1;if(xe||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=v.version,l.memory.textures++),W){F.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ae]=[];for(let Ee=0;Ee<v.mipmaps.length;Ee++)F.__webglFramebuffer[ae][Ee]=e.createFramebuffer()}else F.__webglFramebuffer[ae]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ae=0;ae<v.mipmaps.length;ae++)F.__webglFramebuffer[ae]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(xe)for(let ae=0,Ee=$.length;ae<Ee;ae++){const Me=i.get($[ae]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),l.memory.textures++)}if(b.samples>0&&Se(b)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ae=0;ae<$.length;ae++){const Ee=$[ae];F.__webglColorRenderbuffer[ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[ae]);const Me=r.convert(Ee.format,Ee.colorSpace),te=r.convert(Ee.type),de=T(Ee.internalFormat,Me,te,Ee.colorSpace,b.isXRRenderTarget===!0),Ue=ot(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,de,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,F.__webglColorRenderbuffer[ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),Ie(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,v);for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ee=0;Ee<v.mipmaps.length;Ee++)he(F.__webglFramebuffer[ae][Ee],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee);else he(F.__webglFramebuffer[ae],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(v)&&s(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ae=0,Ee=$.length;ae<Ee;ae++){const Me=$[ae],te=i.get(Me);let de=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(de=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),Ye(de,Me),he(F.__webglFramebuffer,b,Me,e.COLOR_ATTACHMENT0+ae,de,0),p(Me)&&s(de)}t.unbindTexture()}else{let ae=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ae=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ae,X.__webglTexture),Ye(ae,v),v.mipmaps&&v.mipmaps.length>0)for(let Ee=0;Ee<v.mipmaps.length;Ee++)he(F.__webglFramebuffer[Ee],b,v,e.COLOR_ATTACHMENT0,ae,Ee);else he(F.__webglFramebuffer,b,v,e.COLOR_ATTACHMENT0,ae,0);p(v)&&s(ae),t.unbindTexture()}b.depthBuffer&&qe(b)}function at(b){const v=b.textures;for(let F=0,X=v.length;F<X;F++){const $=v[F];if(p($)){const W=A(b),xe=i.get($).__webglTexture;t.bindTexture(W,xe),s(W),t.unbindTexture()}}}const Fe=[],ye=[];function ve(b){if(b.samples>0){if(Se(b)===!1){const v=b.textures,F=b.width,X=b.height;let $=e.COLOR_BUFFER_BIT;const W=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(b),ae=v.length>1;if(ae)for(let Me=0;Me<v.length;Me++)t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const Ee=b.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const te=i.get(v[Me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,F,X,0,0,F,X,$,e.NEAREST),c===!0&&(Fe.length=0,ye.length=0,Fe.push(e.COLOR_ATTACHMENT0+Me),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Fe.push(W),ye.push(W),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ye)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ae)for(let Me=0;Me<v.length;Me++){t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const te=i.get(v[Me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,te,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const v=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ot(b){return Math.min(a.maxSamples,b.samples)}function Se(b){const v=i.get(b);return b.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ze(b){const v=l.render.frame;m.get(b)!==v&&(m.set(b,v),b.update())}function _t(b,v){const F=b.colorSpace,X=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==di&&F!==An&&(dt.getTransfer(F)===it?(X!==Zt||$!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function ft(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(f.width=b.naturalWidth||b.width,f.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(f.width=b.displayWidth,f.height=b.displayHeight):(f.width=b.width,f.height=b.height),f}this.allocateTextureUnit=O,this.resetTextureUnits=y,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Tt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Se}function Su(e,n){function t(i,a=An){let r;const l=dt.getTransfer(a);if(i===En)return e.UNSIGNED_BYTE;if(i===Ha)return e.UNSIGNED_SHORT_4_4_4_4;if(i===za)return e.UNSIGNED_SHORT_5_5_5_1;if(i===cs)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ds)return e.BYTE;if(i===us)return e.SHORT;if(i===li)return e.UNSIGNED_SHORT;if(i===ka)return e.INT;if(i===zn)return e.UNSIGNED_INT;if(i===_n)return e.FLOAT;if(i===kn)return e.HALF_FLOAT;if(i===ps)return e.ALPHA;if(i===hs)return e.RGB;if(i===Zt)return e.RGBA;if(i===qi)return e.DEPTH_COMPONENT;if(i===oi)return e.DEPTH_STENCIL;if(i===Wa)return e.RED;if(i===Xa)return e.RED_INTEGER;if(i===ms)return e.RG;if(i===qa)return e.RG_INTEGER;if(i===Ya)return e.RGBA_INTEGER;if(i===vi||i===Si||i===Ei||i===Mi)if(l===it)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Si)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ei)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Si)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ei)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ur||i===pr||i===hr||i===mr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ur)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_r||i===gr||i===vr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_r||i===gr)return l===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sr||i===Er||i===Mr||i===Tr||i===xr||i===Ar||i===Rr||i===Cr||i===wr||i===br||i===Lr||i===Pr||i===Ur||i===yr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Er)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ar)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===br)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ur)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yr)return l===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dr||i===Ir||i===Nr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Dr)return l===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ir)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Or||i===Fr||i===Br||i===Hr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Eu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mu=`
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

}`;class Tu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ga(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new on({vertexShader:Eu,fragmentShader:Mu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xu extends bo{constructor(n,t){super();const i=this;let a=null,r=1,l=null,o="local-floor",c=1,f=null,m=null,d=null,u=null,h=null,S=null;const g=typeof XRWebGLBinding<"u",p=new Tu,s={},A=t.getContextAttributes();let T=null,_=null;const C=[],R=[],L=new xt;let U=null;const E=new ti;E.viewport=new bt;const M=new ti;M.viewport=new bt;const w=[E,M],y=new Lo;let O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=C[q];return Q===void 0&&(Q=new _i,C[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=C[q];return Q===void 0&&(Q=new _i,C[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=C[q];return Q===void 0&&(Q=new _i,C[q]=Q),Q.getHandSpace()};function k(q){const Q=R.indexOf(q.inputSource);if(Q===-1)return;const he=C[Q];he!==void 0&&(he.update(q.inputSource,q.frame,f||l),he.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){a.removeEventListener("select",k),a.removeEventListener("selectstart",k),a.removeEventListener("selectend",k),a.removeEventListener("squeeze",k),a.removeEventListener("squeezestart",k),a.removeEventListener("squeezeend",k),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",K);for(let q=0;q<C.length;q++){const Q=R[q];Q!==null&&(R[q]=null,C[q].disconnect(Q))}O=null,B=null,p.reset();for(const q in s)delete s[q];n.setRenderTarget(T),h=null,u=null,d=null,a=null,_=null,$e.stop(),i.isPresenting=!1,n.setPixelRatio(U),n.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(q){f=q},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return S},this.getSession=function(){return a},this.setSession=async function(q){if(a=q,a!==null){if(T=n.getRenderTarget(),a.addEventListener("select",k),a.addEventListener("selectstart",k),a.addEventListener("selectend",k),a.addEventListener("squeeze",k),a.addEventListener("squeezestart",k),a.addEventListener("squeezeend",k),a.addEventListener("end",V),a.addEventListener("inputsourceschange",K),A.xrCompatible!==!0&&await t.makeXRCompatible(),U=n.getPixelRatio(),n.getSize(L),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ie=null,Ae=null;A.depth&&(Ae=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=A.stencil?oi:qi,Ie=A.stencil?Hn:zn);const qe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qe),a.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),_=new an(u.textureWidth,u.textureHeight,{format:Zt,type:En,depthTexture:new Yi(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:A.stencil,colorSpace:n.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const he={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(a,t,he),a.updateRenderState({baseLayer:h}),n.setPixelRatio(1),n.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new an(h.framebufferWidth,h.framebufferHeight,{format:Zt,type:En,colorSpace:n.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),f=null,l=await a.requestReferenceSpace(o),$e.setContext(a),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(q){for(let Q=0;Q<q.removed.length;Q++){const he=q.removed[Q],Ie=R.indexOf(he);Ie>=0&&(R[Ie]=null,C[Ie].disconnect(he))}for(let Q=0;Q<q.added.length;Q++){const he=q.added[Q];let Ie=R.indexOf(he);if(Ie===-1){for(let qe=0;qe<C.length;qe++)if(qe>=R.length){R.push(he),Ie=qe;break}else if(R[qe]===null){R[qe]=he,Ie=qe;break}if(Ie===-1)break}const Ae=C[Ie];Ae&&Ae.connect(he)}}const H=new ie,re=new ie;function _e(q,Q,he){H.setFromMatrixPosition(Q.matrixWorld),re.setFromMatrixPosition(he.matrixWorld);const Ie=H.distanceTo(re),Ae=Q.projectionMatrix.elements,qe=he.projectionMatrix.elements,Tt=Ae[14]/(Ae[10]-1),P=Ae[14]/(Ae[10]+1),at=(Ae[9]+1)/Ae[5],Fe=(Ae[9]-1)/Ae[5],ye=(Ae[8]-1)/Ae[0],ve=(qe[8]+1)/qe[0],ot=Tt*ye,Se=Tt*ve,ze=Ie/(-ye+ve),_t=ze*-ye;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_t),q.translateZ(ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ae[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ft=Tt+ze,b=P+ze,v=ot-_t,F=Se+(Ie-_t),X=at*P/b*ft,$=Fe*P/b*ft;q.projectionMatrix.makePerspective(v,F,X,$,ft,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Ne(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(a===null)return;let Q=q.near,he=q.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(he=p.depthFar)),y.near=M.near=E.near=Q,y.far=M.far=E.far=he,(O!==y.near||B!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),O=y.near,B=y.far),y.layers.mask=q.layers.mask|6,E.layers.mask=y.layers.mask&3,M.layers.mask=y.layers.mask&5;const Ie=q.parent,Ae=y.cameras;Ne(y,Ie);for(let qe=0;qe<Ae.length;qe++)Ne(Ae[qe],Ie);Ae.length===2?_e(y,E,M):y.projectionMatrix.copy(E.projectionMatrix),Ye(q,y,Ie)};function Ye(q,Q,he){he===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Po*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(y)},this.getCameraTexture=function(q){return s[q]};let tt=null;function rt(q,Q){if(m=Q.getViewerPose(f||l),S=Q,m!==null){const he=m.views;h!==null&&(n.setRenderTargetFramebuffer(_,h.framebuffer),n.setRenderTarget(_));let Ie=!1;he.length!==y.cameras.length&&(y.cameras.length=0,Ie=!0);for(let P=0;P<he.length;P++){const at=he[P];let Fe=null;if(h!==null)Fe=h.getViewport(at);else{const ve=d.getViewSubImage(u,at);Fe=ve.viewport,P===0&&(n.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),n.setRenderTarget(_))}let ye=w[P];ye===void 0&&(ye=new ti,ye.layers.enable(P),ye.viewport=new bt,w[P]=ye),ye.matrix.fromArray(at.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(at.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),P===0&&(y.matrix.copy(ye.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Ie===!0&&y.cameras.push(ye)}const Ae=a.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const P=d.getDepthInformation(he[0]);P&&P.isValid&&P.texture&&p.init(P,a.renderState)}if(Ae&&Ae.includes("camera-access")&&g){n.state.unbindTexture(),d=i.getBinding();for(let P=0;P<he.length;P++){const at=he[P].camera;if(at){let Fe=s[at];Fe||(Fe=new Ga,s[at]=Fe);const ye=d.getCameraImage(at);Fe.sourceTexture=ye}}}}for(let he=0;he<C.length;he++){const Ie=R[he],Ae=C[he];Ie!==null&&Ae!==void 0&&Ae.update(Ie,Q,f||l)}tt&&tt(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),S=null}const $e=new no;$e.setAnimationLoop(rt),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}}const dn=new Ki,Au=new Dt;function Ru(e,n){function t(p,s){p.matrixAutoUpdate===!0&&p.updateMatrix(),s.value.copy(p.matrix)}function i(p,s){s.color.getRGB(p.fogColor.value,ja(e)),s.isFog?(p.fogNear.value=s.near,p.fogFar.value=s.far):s.isFogExp2&&(p.fogDensity.value=s.density)}function a(p,s,A,T,_){s.isMeshBasicMaterial||s.isMeshLambertMaterial?r(p,s):s.isMeshToonMaterial?(r(p,s),d(p,s)):s.isMeshPhongMaterial?(r(p,s),m(p,s)):s.isMeshStandardMaterial?(r(p,s),u(p,s),s.isMeshPhysicalMaterial&&h(p,s,_)):s.isMeshMatcapMaterial?(r(p,s),S(p,s)):s.isMeshDepthMaterial?r(p,s):s.isMeshDistanceMaterial?(r(p,s),g(p,s)):s.isMeshNormalMaterial?r(p,s):s.isLineBasicMaterial?(l(p,s),s.isLineDashedMaterial&&o(p,s)):s.isPointsMaterial?c(p,s,A,T):s.isSpriteMaterial?f(p,s):s.isShadowMaterial?(p.color.value.copy(s.color),p.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}function r(p,s){p.opacity.value=s.opacity,s.color&&p.diffuse.value.copy(s.color),s.emissive&&p.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(p.map.value=s.map,t(s.map,p.mapTransform)),s.alphaMap&&(p.alphaMap.value=s.alphaMap,t(s.alphaMap,p.alphaMapTransform)),s.bumpMap&&(p.bumpMap.value=s.bumpMap,t(s.bumpMap,p.bumpMapTransform),p.bumpScale.value=s.bumpScale,s.side===Lt&&(p.bumpScale.value*=-1)),s.normalMap&&(p.normalMap.value=s.normalMap,t(s.normalMap,p.normalMapTransform),p.normalScale.value.copy(s.normalScale),s.side===Lt&&p.normalScale.value.negate()),s.displacementMap&&(p.displacementMap.value=s.displacementMap,t(s.displacementMap,p.displacementMapTransform),p.displacementScale.value=s.displacementScale,p.displacementBias.value=s.displacementBias),s.emissiveMap&&(p.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,p.emissiveMapTransform)),s.specularMap&&(p.specularMap.value=s.specularMap,t(s.specularMap,p.specularMapTransform)),s.alphaTest>0&&(p.alphaTest.value=s.alphaTest);const A=n.get(s),T=A.envMap,_=A.envMapRotation;T&&(p.envMap.value=T,dn.copy(_),dn.x*=-1,dn.y*=-1,dn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),p.envMapRotation.value.setFromMatrix4(Au.makeRotationFromEuler(dn)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=s.reflectivity,p.ior.value=s.ior,p.refractionRatio.value=s.refractionRatio),s.lightMap&&(p.lightMap.value=s.lightMap,p.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,p.lightMapTransform)),s.aoMap&&(p.aoMap.value=s.aoMap,p.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,p.aoMapTransform))}function l(p,s){p.diffuse.value.copy(s.color),p.opacity.value=s.opacity,s.map&&(p.map.value=s.map,t(s.map,p.mapTransform))}function o(p,s){p.dashSize.value=s.dashSize,p.totalSize.value=s.dashSize+s.gapSize,p.scale.value=s.scale}function c(p,s,A,T){p.diffuse.value.copy(s.color),p.opacity.value=s.opacity,p.size.value=s.size*A,p.scale.value=T*.5,s.map&&(p.map.value=s.map,t(s.map,p.uvTransform)),s.alphaMap&&(p.alphaMap.value=s.alphaMap,t(s.alphaMap,p.alphaMapTransform)),s.alphaTest>0&&(p.alphaTest.value=s.alphaTest)}function f(p,s){p.diffuse.value.copy(s.color),p.opacity.value=s.opacity,p.rotation.value=s.rotation,s.map&&(p.map.value=s.map,t(s.map,p.mapTransform)),s.alphaMap&&(p.alphaMap.value=s.alphaMap,t(s.alphaMap,p.alphaMapTransform)),s.alphaTest>0&&(p.alphaTest.value=s.alphaTest)}function m(p,s){p.specular.value.copy(s.specular),p.shininess.value=Math.max(s.shininess,1e-4)}function d(p,s){s.gradientMap&&(p.gradientMap.value=s.gradientMap)}function u(p,s){p.metalness.value=s.metalness,s.metalnessMap&&(p.metalnessMap.value=s.metalnessMap,t(s.metalnessMap,p.metalnessMapTransform)),p.roughness.value=s.roughness,s.roughnessMap&&(p.roughnessMap.value=s.roughnessMap,t(s.roughnessMap,p.roughnessMapTransform)),s.envMap&&(p.envMapIntensity.value=s.envMapIntensity)}function h(p,s,A){p.ior.value=s.ior,s.sheen>0&&(p.sheenColor.value.copy(s.sheenColor).multiplyScalar(s.sheen),p.sheenRoughness.value=s.sheenRoughness,s.sheenColorMap&&(p.sheenColorMap.value=s.sheenColorMap,t(s.sheenColorMap,p.sheenColorMapTransform)),s.sheenRoughnessMap&&(p.sheenRoughnessMap.value=s.sheenRoughnessMap,t(s.sheenRoughnessMap,p.sheenRoughnessMapTransform))),s.clearcoat>0&&(p.clearcoat.value=s.clearcoat,p.clearcoatRoughness.value=s.clearcoatRoughness,s.clearcoatMap&&(p.clearcoatMap.value=s.clearcoatMap,t(s.clearcoatMap,p.clearcoatMapTransform)),s.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=s.clearcoatRoughnessMap,t(s.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),s.clearcoatNormalMap&&(p.clearcoatNormalMap.value=s.clearcoatNormalMap,t(s.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(s.clearcoatNormalScale),s.side===Lt&&p.clearcoatNormalScale.value.negate())),s.dispersion>0&&(p.dispersion.value=s.dispersion),s.iridescence>0&&(p.iridescence.value=s.iridescence,p.iridescenceIOR.value=s.iridescenceIOR,p.iridescenceThicknessMinimum.value=s.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=s.iridescenceThicknessRange[1],s.iridescenceMap&&(p.iridescenceMap.value=s.iridescenceMap,t(s.iridescenceMap,p.iridescenceMapTransform)),s.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=s.iridescenceThicknessMap,t(s.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),s.transmission>0&&(p.transmission.value=s.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),s.transmissionMap&&(p.transmissionMap.value=s.transmissionMap,t(s.transmissionMap,p.transmissionMapTransform)),p.thickness.value=s.thickness,s.thicknessMap&&(p.thicknessMap.value=s.thicknessMap,t(s.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=s.attenuationDistance,p.attenuationColor.value.copy(s.attenuationColor)),s.anisotropy>0&&(p.anisotropyVector.value.set(s.anisotropy*Math.cos(s.anisotropyRotation),s.anisotropy*Math.sin(s.anisotropyRotation)),s.anisotropyMap&&(p.anisotropyMap.value=s.anisotropyMap,t(s.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=s.specularIntensity,p.specularColor.value.copy(s.specularColor),s.specularColorMap&&(p.specularColorMap.value=s.specularColorMap,t(s.specularColorMap,p.specularColorMapTransform)),s.specularIntensityMap&&(p.specularIntensityMap.value=s.specularIntensityMap,t(s.specularIntensityMap,p.specularIntensityMapTransform))}function S(p,s){s.matcap&&(p.matcap.value=s.matcap)}function g(p,s){const A=n.get(s).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Cu(e,n,t,i){let a={},r={},l=[];const o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,T){const _=T.program;i.uniformBlockBinding(A,_)}function f(A,T){let _=a[A.id];_===void 0&&(S(A),_=m(A),a[A.id]=_,A.addEventListener("dispose",p));const C=T.program;i.updateUBOMapping(A,C);const R=n.render.frame;r[A.id]!==R&&(u(A),r[A.id]=R)}function m(A){const T=d();A.__bindingPointIndex=T;const _=e.createBuffer(),C=A.__size,R=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,C,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,_),_}function d(){for(let A=0;A<o;A++)if(l.indexOf(A)===-1)return l.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){const T=a[A.id],_=A.uniforms,C=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let R=0,L=_.length;R<L;R++){const U=Array.isArray(_[R])?_[R]:[_[R]];for(let E=0,M=U.length;E<M;E++){const w=U[E];if(h(w,R,E,C)===!0){const y=w.__offset,O=Array.isArray(w.value)?w.value:[w.value];let B=0;for(let k=0;k<O.length;k++){const V=O[k],K=g(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,y+B,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):(V.toArray(w.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,y,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(A,T,_,C){const R=A.value,L=T+"_"+_;if(C[L]===void 0)return typeof R=="number"||typeof R=="boolean"?C[L]=R:C[L]=R.clone(),!0;{const U=C[L];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return C[L]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function S(A){const T=A.uniforms;let _=0;const C=16;for(let L=0,U=T.length;L<U;L++){const E=Array.isArray(T[L])?T[L]:[T[L]];for(let M=0,w=E.length;M<w;M++){const y=E[M],O=Array.isArray(y.value)?y.value:[y.value];for(let B=0,k=O.length;B<k;B++){const V=O[B],K=g(V),H=_%C,re=H%K.boundary,_e=H+re;_+=re,_e!==0&&C-_e<K.storage&&(_+=C-_e),y.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=_,_+=K.storage}}}const R=_%C;return R>0&&(_+=C-R),A.__size=_,A.__cache={},this}function g(A){const T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function p(A){const T=A.target;T.removeEventListener("dispose",p);const _=l.indexOf(T.__bindingPointIndex);l.splice(_,1),e.deleteBuffer(a[T.id]),delete a[T.id],delete r[T.id]}function s(){for(const A in a)e.deleteBuffer(a[A]);l=[],a={},r={}}return{bind:c,update:f,dispose:s}}class yp{constructor(n={}){const{canvas:t=Ro(),context:i=null,depth:a=!0,stencil:r=!1,alpha:l=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=n;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=l;const S=new Uint32Array(4),g=new Int32Array(4);let p=null,s=null;const A=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let C=!1;this._outputColorSpace=Co;let R=0,L=0,U=null,E=-1,M=null;const w=new bt,y=new bt;let O=null;const B=new Ve(0);let k=0,V=t.width,K=t.height,H=1,re=null,_e=null;const Ne=new bt(0,0,V,K),Ye=new bt(0,0,V,K);let tt=!1;const rt=new Oa;let $e=!1,q=!1;const Q=new Dt,he=new ie,Ie=new bt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Tt(){return U===null?H:1}let P=i;function at(x,I){return t.getContext(x,I)}try{const x={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bn}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",J,!1),P===null){const I="webgl2";if(P=at(I,x),P===null)throw at(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Fe,ye,ve,ot,Se,ze,_t,ft,b,v,F,X,$,W,xe,ae,Ee,Me,te,de,Ue,Te,ce,He;function D(){Fe=new Ff(P),Fe.init(),Te=new Su(P,Fe),ye=new Pf(P,Fe,n,Te),ve=new gu(P,Fe),ye.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),ot=new zf(P),Se=new ru,ze=new vu(P,Fe,ve,Se,ye,Te,ot),_t=new yf(_),ft=new Of(_),b=new Xs(P),ce=new bf(P,b),v=new Bf(P,b,ot,ce),F=new Vf(P,v,b,ot),te=new Gf(P,ye,ze),ae=new Uf(Se),X=new iu(_,_t,ft,Fe,ye,ce,ae),$=new Ru(_,Se),W=new ou,xe=new uu(Fe),Me=new wf(_,_t,ft,ve,F,h,c),Ee=new mu(_,F,ye),He=new Cu(P,ot,ye,ve),de=new Lf(P,Fe,ot),Ue=new Hf(P,Fe,ot),ot.programs=X.programs,_.capabilities=ye,_.extensions=Fe,_.properties=Se,_.renderLists=W,_.shadowMap=Ee,_.state=ve,_.info=ot}D();const ne=new xu(_,P);this.xr=ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const x=Fe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Fe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(x){x!==void 0&&(H=x,this.setSize(V,K,!1))},this.getSize=function(x){return x.set(V,K)},this.setSize=function(x,I,z=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=x,K=I,t.width=Math.floor(x*H),t.height=Math.floor(I*H),z===!0&&(t.style.width=x+"px",t.style.height=I+"px"),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(V*H,K*H).floor()},this.setDrawingBufferSize=function(x,I,z){V=x,K=I,H=z,t.width=Math.floor(x*z),t.height=Math.floor(I*z),this.setViewport(0,0,x,I)},this.getCurrentViewport=function(x){return x.copy(w)},this.getViewport=function(x){return x.copy(Ne)},this.setViewport=function(x,I,z,G){x.isVector4?Ne.set(x.x,x.y,x.z,x.w):Ne.set(x,I,z,G),ve.viewport(w.copy(Ne).multiplyScalar(H).round())},this.getScissor=function(x){return x.copy(Ye)},this.setScissor=function(x,I,z,G){x.isVector4?Ye.set(x.x,x.y,x.z,x.w):Ye.set(x,I,z,G),ve.scissor(y.copy(Ye).multiplyScalar(H).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(x){ve.setScissorTest(tt=x)},this.setOpaqueSort=function(x){re=x},this.setTransparentSort=function(x){_e=x},this.getClearColor=function(x){return x.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(x=!0,I=!0,z=!0){let G=0;if(x){let N=!1;if(U!==null){const ee=U.texture.format;N=ee===Ya||ee===qa||ee===Xa}if(N){const ee=U.texture.type,fe=ee===En||ee===zn||ee===li||ee===Hn||ee===Ha||ee===za,me=Me.getClearColor(),ue=Me.getClearAlpha(),Pe=me.r,De=me.g,Re=me.b;fe?(S[0]=Pe,S[1]=De,S[2]=Re,S[3]=ue,P.clearBufferuiv(P.COLOR,0,S)):(g[0]=Pe,g[1]=De,g[2]=Re,g[3]=ue,P.clearBufferiv(P.COLOR,0,g))}else G|=P.COLOR_BUFFER_BIT}I&&(G|=P.DEPTH_BUFFER_BIT),z&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Me.dispose(),W.dispose(),xe.dispose(),Se.dispose(),_t.dispose(),ft.dispose(),F.dispose(),ce.dispose(),He.dispose(),X.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Gt),ne.removeEventListener("sessionend",ar),ln.stop()};function se(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const x=ot.autoReset,I=Ee.enabled,z=Ee.autoUpdate,G=Ee.needsUpdate,N=Ee.type;D(),ot.autoReset=x,Ee.enabled=I,Ee.autoUpdate=z,Ee.needsUpdate=G,Ee.type=N}function J(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Y(x){const I=x.target;I.removeEventListener("dispose",Y),ge(I)}function ge(x){Oe(x),Se.remove(x)}function Oe(x){const I=Se.get(x).programs;I!==void 0&&(I.forEach(function(z){X.releaseProgram(z)}),x.isShaderMaterial&&X.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,z,G,N,ee){I===null&&(I=Ae);const fe=N.isMesh&&N.matrixWorld.determinant()<0,me=So(x,I,z,G,N);ve.setMaterial(G,fe);let ue=z.index,Pe=1;if(G.wireframe===!0){if(ue=v.getWireframeAttribute(z),ue===void 0)return;Pe=2}const De=z.drawRange,Re=z.attributes.position;let ke=De.start*Pe,je=(De.start+De.count)*Pe;ee!==null&&(ke=Math.max(ke,ee.start*Pe),je=Math.min(je,(ee.start+ee.count)*Pe)),ue!==null?(ke=Math.max(ke,0),je=Math.min(je,ue.count)):Re!=null&&(ke=Math.max(ke,0),je=Math.min(je,Re.count));const ct=je-ke;if(ct<0||ct===1/0)return;ce.setup(N,G,me,z,ue);let nt,Je=de;if(ue!==null&&(nt=b.get(ue),Je=Ue,Je.setIndex(nt)),N.isMesh)G.wireframe===!0?(ve.setLineWidth(G.wireframeLinewidth*Tt()),Je.setMode(P.LINES)):Je.setMode(P.TRIANGLES);else if(N.isLine){let we=G.linewidth;we===void 0&&(we=1),ve.setLineWidth(we*Tt()),N.isLineSegments?Je.setMode(P.LINES):N.isLineLoop?Je.setMode(P.LINE_LOOP):Je.setMode(P.LINE_STRIP)}else N.isPoints?Je.setMode(P.POINTS):N.isSprite&&Je.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)yi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))Je.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const we=N._multiDrawStarts,st=N._multiDrawCounts,Ke=N._multiDrawCount,Ut=ue?b.get(ue).bytesPerElement:1,Tn=Se.get(G).currentProgram.getUniforms();for(let yt=0;yt<Ke;yt++)Tn.setValue(P,"_gl_DrawID",yt),Je.render(we[yt]/Ut,st[yt])}else if(N.isInstancedMesh)Je.renderInstances(ke,ct,N.count);else if(z.isInstancedBufferGeometry){const we=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,st=Math.min(z.instanceCount,we);Je.renderInstances(ke,ct,st)}else Je.render(ke,ct)};function et(x,I,z){x.transparent===!0&&x.side===Ft&&x.forceSinglePass===!1?(x.side=Lt,x.needsUpdate=!0,Yn(x,I,z),x.side=Mn,x.needsUpdate=!0,Yn(x,I,z),x.side=Ft):Yn(x,I,z)}this.compile=function(x,I,z=null){z===null&&(z=x),s=xe.get(z),s.init(I),T.push(s),z.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(s.pushLight(N),N.castShadow&&s.pushShadow(N))}),x!==z&&x.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(s.pushLight(N),N.castShadow&&s.pushShadow(N))}),s.setupLights();const G=new Set;return x.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ee=N.material;if(ee)if(Array.isArray(ee))for(let fe=0;fe<ee.length;fe++){const me=ee[fe];et(me,z,N),G.add(me)}else et(ee,z,N),G.add(ee)}),s=T.pop(),G},this.compileAsync=function(x,I,z=null){const G=this.compile(x,I,z);return new Promise(N=>{function ee(){if(G.forEach(function(fe){Se.get(fe).currentProgram.isReady()&&G.delete(fe)}),G.size===0){N(x);return}setTimeout(ee,10)}Fe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ze=null;function Xt(x){Ze&&Ze(x)}function Gt(){ln.stop()}function ar(){ln.start()}const ln=new no;ln.setAnimationLoop(Xt),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(x){Ze=x,ne.setAnimationLoop(x),x===null?ln.stop():ln.start()},ne.addEventListener("sessionstart",Gt),ne.addEventListener("sessionend",ar),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,I,U),s=xe.get(x,T.length),s.init(I),T.push(s),Q.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),rt.setFromProjectionMatrix(Q,dr,I.reversedDepth),q=this.localClippingEnabled,$e=ae.init(this.clippingPlanes,q),p=W.get(x,A.length),p.init(),A.push(p),ne.enabled===!0&&ne.isPresenting===!0){const ee=_.xr.getDepthSensingMesh();ee!==null&&hi(ee,I,-1/0,_.sortObjects)}hi(x,I,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(re,_e),qe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,qe&&Me.addToRenderList(p,x),this.info.render.frame++,$e===!0&&ae.beginShadows();const z=s.state.shadowsArray;Ee.render(z,x,I),$e===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=p.opaque,N=p.transmissive;if(s.setupLights(),I.isArrayCamera){const ee=I.cameras;if(N.length>0)for(let fe=0,me=ee.length;fe<me;fe++){const ue=ee[fe];sr(G,N,x,ue)}qe&&Me.render(x);for(let fe=0,me=ee.length;fe<me;fe++){const ue=ee[fe];or(p,x,ue,ue.viewport)}}else N.length>0&&sr(G,N,x,I),qe&&Me.render(x),or(p,x,I);U!==null&&L===0&&(ze.updateMultisampleRenderTarget(U),ze.updateRenderTargetMipmap(U)),x.isScene===!0&&x.onAfterRender(_,x,I),ce.resetDefaultState(),E=-1,M=null,T.pop(),T.length>0?(s=T[T.length-1],$e===!0&&ae.setGlobalState(_.clippingPlanes,s.state.camera)):s=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function hi(x,I,z,G){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)s.pushLight(x),x.castShadow&&s.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||rt.intersectsSprite(x)){G&&Ie.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Q);const fe=F.update(x),me=x.material;me.visible&&p.push(x,fe,me,z,Ie.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||rt.intersectsObject(x))){const fe=F.update(x),me=x.material;if(G&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ie.copy(x.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ie.copy(fe.boundingSphere.center)),Ie.applyMatrix4(x.matrixWorld).applyMatrix4(Q)),Array.isArray(me)){const ue=fe.groups;for(let Pe=0,De=ue.length;Pe<De;Pe++){const Re=ue[Pe],ke=me[Re.materialIndex];ke&&ke.visible&&p.push(x,fe,ke,z,Ie.z,Re)}}else me.visible&&p.push(x,fe,me,z,Ie.z,null)}}const ee=x.children;for(let fe=0,me=ee.length;fe<me;fe++)hi(ee[fe],I,z,G)}function or(x,I,z,G){const N=x.opaque,ee=x.transmissive,fe=x.transparent;s.setupLightsView(z),$e===!0&&ae.setGlobalState(_.clippingPlanes,z),G&&ve.viewport(w.copy(G)),N.length>0&&qn(N,I,z),ee.length>0&&qn(ee,I,z),fe.length>0&&qn(fe,I,z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function sr(x,I,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;s.state.transmissionRenderTarget[G.id]===void 0&&(s.state.transmissionRenderTarget[G.id]=new an(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?kn:En,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ee=s.state.transmissionRenderTarget[G.id],fe=G.viewport||w;ee.setSize(fe.z*_.transmissionResolutionScale,fe.w*_.transmissionResolutionScale);const me=_.getRenderTarget(),ue=_.getActiveCubeFace(),Pe=_.getActiveMipmapLevel();_.setRenderTarget(ee),_.getClearColor(B),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),qe&&Me.render(z);const De=_.toneMapping;_.toneMapping=nn;const Re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),s.setupLightsView(G),$e===!0&&ae.setGlobalState(_.clippingPlanes,G),qn(x,z,G),ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let je=0,ct=I.length;je<ct;je++){const nt=I[je],Je=nt.object,we=nt.geometry,st=nt.material,Ke=nt.group;if(st.side===Ft&&Je.layers.test(G.layers)){const Ut=st.side;st.side=Lt,st.needsUpdate=!0,lr(Je,z,G,we,st,Ke),st.side=Ut,st.needsUpdate=!0,ke=!0}}ke===!0&&(ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee))}_.setRenderTarget(me,ue,Pe),_.setClearColor(B,k),Re!==void 0&&(G.viewport=Re),_.toneMapping=De}function qn(x,I,z){const G=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ee=x.length;N<ee;N++){const fe=x[N],me=fe.object,ue=fe.geometry,Pe=fe.group;let De=fe.material;De.allowOverride===!0&&G!==null&&(De=G),me.layers.test(z.layers)&&lr(me,I,z,ue,De,Pe)}}function lr(x,I,z,G,N,ee){x.onBeforeRender(_,I,z,G,N,ee),x.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),N.onBeforeRender(_,I,z,G,x,ee),N.transparent===!0&&N.side===Ft&&N.forceSinglePass===!1?(N.side=Lt,N.needsUpdate=!0,_.renderBufferDirect(z,I,G,N,x,ee),N.side=Mn,N.needsUpdate=!0,_.renderBufferDirect(z,I,G,N,x,ee),N.side=Ft):_.renderBufferDirect(z,I,G,N,x,ee),x.onAfterRender(_,I,z,G,N,ee)}function Yn(x,I,z){I.isScene!==!0&&(I=Ae);const G=Se.get(x),N=s.state.lights,ee=s.state.shadowsArray,fe=N.state.version,me=X.getParameters(x,N.state,ee,I,z),ue=X.getProgramCacheKey(me);let Pe=G.programs;G.environment=x.isMeshStandardMaterial?I.environment:null,G.fog=I.fog,G.envMap=(x.isMeshStandardMaterial?ft:_t).get(x.envMap||G.environment),G.envMapRotation=G.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,Pe===void 0&&(x.addEventListener("dispose",Y),Pe=new Map,G.programs=Pe);let De=Pe.get(ue);if(De!==void 0){if(G.currentProgram===De&&G.lightsStateVersion===fe)return fr(x,me),De}else me.uniforms=X.getUniforms(x),x.onBeforeCompile(me,_),De=X.acquireProgram(me,ue),Pe.set(ue,De),G.uniforms=me.uniforms;const Re=G.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Re.clippingPlanes=ae.uniform),fr(x,me),G.needsLights=Mo(x),G.lightsStateVersion=fe,G.needsLights&&(Re.ambientLightColor.value=N.state.ambient,Re.lightProbe.value=N.state.probe,Re.directionalLights.value=N.state.directional,Re.directionalLightShadows.value=N.state.directionalShadow,Re.spotLights.value=N.state.spot,Re.spotLightShadows.value=N.state.spotShadow,Re.rectAreaLights.value=N.state.rectArea,Re.ltc_1.value=N.state.rectAreaLTC1,Re.ltc_2.value=N.state.rectAreaLTC2,Re.pointLights.value=N.state.point,Re.pointLightShadows.value=N.state.pointShadow,Re.hemisphereLights.value=N.state.hemi,Re.directionalShadowMap.value=N.state.directionalShadowMap,Re.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Re.spotShadowMap.value=N.state.spotShadowMap,Re.spotLightMatrix.value=N.state.spotLightMatrix,Re.spotLightMap.value=N.state.spotLightMap,Re.pointShadowMap.value=N.state.pointShadowMap,Re.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=De,G.uniformsList=null,De}function cr(x){if(x.uniformsList===null){const I=x.currentProgram.getUniforms();x.uniformsList=ii.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function fr(x,I){const z=Se.get(x);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function So(x,I,z,G,N){I.isScene!==!0&&(I=Ae),ze.resetTextureUnits();const ee=I.fog,fe=G.isMeshStandardMaterial?I.environment:null,me=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:di,ue=(G.isMeshStandardMaterial?ft:_t).get(G.envMap||fe),Pe=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,De=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!z.morphAttributes.position,ke=!!z.morphAttributes.normal,je=!!z.morphAttributes.color;let ct=nn;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ct=_.toneMapping);const nt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Je=nt!==void 0?nt.length:0,we=Se.get(G),st=s.state.lights;if($e===!0&&(q===!0||x!==M)){const At=x===M&&G.id===E;ae.setState(G,x,At)}let Ke=!1;G.version===we.__version?(we.needsLights&&we.lightsStateVersion!==st.state.version||we.outputColorSpace!==me||N.isBatchedMesh&&we.batching===!1||!N.isBatchedMesh&&we.batching===!0||N.isBatchedMesh&&we.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&we.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&we.instancing===!1||!N.isInstancedMesh&&we.instancing===!0||N.isSkinnedMesh&&we.skinning===!1||!N.isSkinnedMesh&&we.skinning===!0||N.isInstancedMesh&&we.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&we.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&we.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&we.instancingMorph===!1&&N.morphTexture!==null||we.envMap!==ue||G.fog===!0&&we.fog!==ee||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ae.numPlanes||we.numIntersection!==ae.numIntersection)||we.vertexAlphas!==Pe||we.vertexTangents!==De||we.morphTargets!==Re||we.morphNormals!==ke||we.morphColors!==je||we.toneMapping!==ct||we.morphTargetsCount!==Je)&&(Ke=!0):(Ke=!0,we.__version=G.version);let Ut=we.currentProgram;Ke===!0&&(Ut=Yn(G,I,N));let Tn=!1,yt=!1,Un=!1;const lt=Ut.getUniforms(),Nt=we.uniforms;if(ve.useProgram(Ut.program)&&(Tn=!0,yt=!0,Un=!0),G.id!==E&&(E=G.id,yt=!0),Tn||M!==x){ve.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),lt.setValue(P,"projectionMatrix",x.projectionMatrix),lt.setValue(P,"viewMatrix",x.matrixWorldInverse);const Rt=lt.map.cameraPosition;Rt!==void 0&&Rt.setValue(P,he.setFromMatrixPosition(x.matrixWorld)),ye.logarithmicDepthBuffer&&lt.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&lt.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,yt=!0,Un=!0)}if(N.isSkinnedMesh){lt.setOptional(P,N,"bindMatrix"),lt.setOptional(P,N,"bindMatrixInverse");const At=N.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),lt.setValue(P,"boneTexture",At.boneTexture,ze))}N.isBatchedMesh&&(lt.setOptional(P,N,"batchingTexture"),lt.setValue(P,"batchingTexture",N._matricesTexture,ze),lt.setOptional(P,N,"batchingIdTexture"),lt.setValue(P,"batchingIdTexture",N._indirectTexture,ze),lt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&lt.setValue(P,"batchingColorTexture",N._colorsTexture,ze));const Ot=z.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&te.update(N,z,Ut),(yt||we.receiveShadow!==N.receiveShadow)&&(we.receiveShadow=N.receiveShadow,lt.setValue(P,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Nt.envMap.value=ue,Nt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&I.environment!==null&&(Nt.envMapIntensity.value=I.environmentIntensity),yt&&(lt.setValue(P,"toneMappingExposure",_.toneMappingExposure),we.needsLights&&Eo(Nt,Un),ee&&G.fog===!0&&$.refreshFogUniforms(Nt,ee),$.refreshMaterialUniforms(Nt,G,H,K,s.state.transmissionRenderTarget[x.id]),ii.upload(P,cr(we),Nt,ze)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ii.upload(P,cr(we),Nt,ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&lt.setValue(P,"center",N.center),lt.setValue(P,"modelViewMatrix",N.modelViewMatrix),lt.setValue(P,"normalMatrix",N.normalMatrix),lt.setValue(P,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const At=G.uniformsGroups;for(let Rt=0,mi=At.length;Rt<mi;Rt++){const cn=At[Rt];He.update(cn,Ut),He.bind(cn,Ut)}}return Ut}function Eo(x,I){x.ambientLightColor.needsUpdate=I,x.lightProbe.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function Mo(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(x,I,z){const G=Se.get(x);G.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Se.get(x.texture).__webglTexture=I,Se.get(x.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,I){const z=Se.get(x);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0};const To=P.createFramebuffer();this.setRenderTarget=function(x,I=0,z=0){U=x,R=I,L=z;let G=!0,N=null,ee=!1,fe=!1;if(x){const ue=Se.get(x);if(ue.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(ue.__webglFramebuffer===void 0)ze.setupRenderTarget(x);else if(ue.__hasExternalTextures)ze.rebindTextures(x,Se.get(x.texture).__webglTexture,Se.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Re=x.depthTexture;if(ue.__boundDepthTexture!==Re){if(Re!==null&&Se.has(Re)&&(x.width!==Re.image.width||x.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(x)}}const Pe=x.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(fe=!0);const De=Se.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(De[I])?N=De[I][z]:N=De[I],ee=!0):x.samples>0&&ze.useMultisampledRTT(x)===!1?N=Se.get(x).__webglMultisampledFramebuffer:Array.isArray(De)?N=De[z]:N=De,w.copy(x.viewport),y.copy(x.scissor),O=x.scissorTest}else w.copy(Ne).multiplyScalar(H).floor(),y.copy(Ye).multiplyScalar(H).floor(),O=tt;if(z!==0&&(N=To),ve.bindFramebuffer(P.FRAMEBUFFER,N)&&G&&ve.drawBuffers(x,N),ve.viewport(w),ve.scissor(y),ve.setScissorTest(O),ee){const ue=Se.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,ue.__webglTexture,z)}else if(fe){const ue=I;for(let Pe=0;Pe<x.textures.length;Pe++){const De=Se.get(x.textures[Pe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pe,De.__webglTexture,z,ue)}}else if(x!==null&&z!==0){const ue=Se.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ue.__webglTexture,z)}E=-1},this.readRenderTargetPixels=function(x,I,z,G,N,ee,fe,me=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&fe!==void 0&&(ue=ue[fe]),ue){ve.bindFramebuffer(P.FRAMEBUFFER,ue);try{const Pe=x.textures[me],De=Pe.format,Re=Pe.type;if(!ye.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-G&&z>=0&&z<=x.height-N&&(x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+me),P.readPixels(I,z,G,N,Te.convert(De),Te.convert(Re),ee))}finally{const Pe=U!==null?Se.get(U).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(x,I,z,G,N,ee,fe,me=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&fe!==void 0&&(ue=ue[fe]),ue)if(I>=0&&I<=x.width-G&&z>=0&&z<=x.height-N){ve.bindFramebuffer(P.FRAMEBUFFER,ue);const Pe=x.textures[me],De=Pe.format,Re=Pe.type;if(!ye.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.bufferData(P.PIXEL_PACK_BUFFER,ee.byteLength,P.STREAM_READ),x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+me),P.readPixels(I,z,G,N,Te.convert(De),Te.convert(Re),0);const je=U!==null?Se.get(U).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,je);const ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await wo(P,ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ee),P.deleteBuffer(ke),P.deleteSync(ct),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,I=null,z=0){const G=Math.pow(2,-z),N=Math.floor(x.image.width*G),ee=Math.floor(x.image.height*G),fe=I!==null?I.x:0,me=I!==null?I.y:0;ze.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,fe,me,N,ee),ve.unbindTexture()};const xo=P.createFramebuffer(),Ao=P.createFramebuffer();this.copyTextureToTexture=function(x,I,z=null,G=null,N=0,ee=null){ee===null&&(N!==0?(yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let fe,me,ue,Pe,De,Re,ke,je,ct;const nt=x.isCompressedTexture?x.mipmaps[ee]:x.image;if(z!==null)fe=z.max.x-z.min.x,me=z.max.y-z.min.y,ue=z.isBox3?z.max.z-z.min.z:1,Pe=z.min.x,De=z.min.y,Re=z.isBox3?z.min.z:0;else{const Ot=Math.pow(2,-N);fe=Math.floor(nt.width*Ot),me=Math.floor(nt.height*Ot),x.isDataArrayTexture?ue=nt.depth:x.isData3DTexture?ue=Math.floor(nt.depth*Ot):ue=1,Pe=0,De=0,Re=0}G!==null?(ke=G.x,je=G.y,ct=G.z):(ke=0,je=0,ct=0);const Je=Te.convert(I.format),we=Te.convert(I.type);let st;I.isData3DTexture?(ze.setTexture3D(I,0),st=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ze.setTexture2DArray(I,0),st=P.TEXTURE_2D_ARRAY):(ze.setTexture2D(I,0),st=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);const Ke=P.getParameter(P.UNPACK_ROW_LENGTH),Ut=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Tn=P.getParameter(P.UNPACK_SKIP_PIXELS),yt=P.getParameter(P.UNPACK_SKIP_ROWS),Un=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pe),P.pixelStorei(P.UNPACK_SKIP_ROWS,De),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Re);const lt=x.isDataArrayTexture||x.isData3DTexture,Nt=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){const Ot=Se.get(x),At=Se.get(I),Rt=Se.get(Ot.__renderTarget),mi=Se.get(At.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Rt.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let cn=0;cn<ue;cn++)lt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(x).__webglTexture,N,Re+cn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,ee,ct+cn)),P.blitFramebuffer(Pe,De,fe,me,ke,je,fe,me,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||x.isRenderTargetTexture||Se.has(x)){const Ot=Se.get(x),At=Se.get(I);ve.bindFramebuffer(P.READ_FRAMEBUFFER,xo),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ao);for(let Rt=0;Rt<ue;Rt++)lt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,N,Re+Rt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ot.__webglTexture,N),Nt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.__webglTexture,ee,ct+Rt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,At.__webglTexture,ee),N!==0?P.blitFramebuffer(Pe,De,fe,me,ke,je,fe,me,P.COLOR_BUFFER_BIT,P.NEAREST):Nt?P.copyTexSubImage3D(st,ee,ke,je,ct+Rt,Pe,De,fe,me):P.copyTexSubImage2D(st,ee,ke,je,Pe,De,fe,me);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Nt?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(st,ee,ke,je,ct,fe,me,ue,Je,we,nt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(st,ee,ke,je,ct,fe,me,ue,Je,nt.data):P.texSubImage3D(st,ee,ke,je,ct,fe,me,ue,Je,we,nt):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ee,ke,je,fe,me,Je,we,nt.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ee,ke,je,nt.width,nt.height,Je,nt.data):P.texSubImage2D(P.TEXTURE_2D,ee,ke,je,fe,me,Je,we,nt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ke),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Tn),P.pixelStorei(P.UNPACK_SKIP_ROWS,yt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Un),ee===0&&I.generateMipmaps&&P.generateMipmap(st),ve.unbindTexture()},this.initRenderTarget=function(x){Se.get(x).__webglFramebuffer===void 0&&ze.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ze.setTextureCube(x,0):x.isData3DTexture?ze.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ze.setTexture2DArray(x,0):ze.setTexture2D(x,0),ve.unbindTexture()},this.resetState=function(){R=0,L=0,U=null,ve.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(n),t.unpackColorSpace=dt._getUnpackColorSpace()}}const wu=[[12.8,118.6,9.6,118.2,5.6,115.4,.46,.06],[12.9,116.2,10.8,114.6,9.4,111.2,.36,.08],[12.2,121,10.2,122,7.8,121.9,.26,.1],[9.9,107.4,10,101.8,7.7,95.2,.6,.3],[4,106.2,4.9,102.2,4.3,98.2,.38,.3],[14.2,99.2,10.2,97.2,5.4,98,.46,.08],[14.2,95.4,11.4,93.8,8,93.9,.36,.08],[8.9,74,8.6,85,6.4,93,.95,.02],[-12.8,118.2,-9.4,117.2,-6.4,113.2,.48,.06],[-12.9,115.4,-11.4,113.2,-10.6,109.4,.34,.08],[-8.6,106.8,-10,100.8,-8.6,93.6,.62,.32],[-2.8,105.6,-2.2,101.6,-3.2,96.4,.4,.3],[-14.2,98,-10.8,96.4,-7,97.4,.44,.08],[-5.2,74,-5.9,84,-5.2,91.2,.86,.02],[-12,74,-12.3,81,-11.4,87,.7,.02],[21,118.4,25,117.2,29.6,112.6,.5,.06],[21,115.4,23.8,113.6,26,109.6,.36,.08],[20,101.4,25,99.2,31.8,100.2,.52,.1],[20,97.6,24.2,95.8,28.8,96.2,.4,.1],[26.4,74,26.2,84,27.8,91.6,.86,.02],[-21,117.6,-24.4,116.4,-28,111.2,.5,.06],[-20,100,-25.6,98,-31,99.4,.5,.1],[-20,96,-23.4,94.4,-27.6,95,.38,.1],[-23.6,74,-24,83,-25.6,89,.78,.02],[-30.4,74,-30.6,81,-30,86.6,.64,.02]],bu=[[12.8,118.6,9.8,118.2,6.6,115.8,.36,.06],[12.9,116,11.2,114.4,10.2,111.8,.28,.08],[-12.8,118,-9.8,117,-7.2,113.8,.38,.06],[9.6,106.8,10.2,103.4,9.4,100,.4,.3],[4.6,105.6,5.2,103,4.6,100.2,.28,.3],[-8.8,106.4,-10,103,-9.6,99.6,.42,.3],[-3.4,105.2,-3,102.6,-3.4,100,.28,.3],[21,118,25,116.8,28.6,112.8,.4,.06],[-21,117.4,-24.4,116.2,-27.4,111.8,.4,.06],[-13.2,97.4,-13.6,93.4,-14.4,88.6,.4,.04],[-8.8,97.4,-9,92,-9.8,85.4,.44,.04],[-4.4,97.4,-4.4,94,-4.9,90.2,.34,.04],[-.6,97.4,-.4,93,-.5,87.4,.38,.04],[3.6,97.4,3.8,94.4,4.2,91,.32,.04],[7.4,97.4,7.7,92.4,8.6,86.2,.44,.04],[12.2,97.4,12.5,93.8,13.2,89.8,.36,.04],[18,97.4,18.2,93,18.8,87.6,.42,.04],[24,97.4,24.2,94,24.6,90,.36,.04],[29.6,97.4,29.6,92.4,29.8,86.4,.44,.04],[-19,97.4,-19.2,93.6,-19.8,89.4,.38,.04],[-25,97.4,-25.2,92.6,-25.8,86.8,.44,.04],[-31,97.4,-31,94,-31.2,90.2,.34,.04],[-15.6,-30,-14.9,30,-14,82,1,0],[-10.4,-30,-9.8,24,-9.2,68,.7,0],[-6,-30,-5.6,30,-4.8,78,1.1,0],[-.8,-30,-1,20,-1.1,61,.66,0],[4.4,-30,4.2,32,3.8,80,1.05,0],[9.6,-30,9.2,24,8.4,70,.76,0],[15.4,-30,14.9,32,13.4,83,1.05,0],[20.6,-30,20.4,24,20,71,.8,0],[26.4,-30,26.2,30,25.8,80,1.05,0],[31.8,-30,31.6,24,31.4,67,.7,0],[-21.4,-30,-21,26,-20.4,72,.8,0],[-27.2,-30,-27,32,-26.4,81,1.1,0],[-32.4,-30,-32.2,22,-32,64,.62,0]],Ta=e=>[[.6,.8,4.4,1.9,9.2-e,3.8,.42,.06],[.6,24.6,4,23.8,7.6+e,21.8,.36,.06],[.2,8.4,2.6,9.4,5.4+e,9.6,.28,.1],[14.2+e,4.2,16.4+e,7,16.2,10.2,.32,.45],[17.4,2.8,19.2,6.6,18.2+e,11,.44,.45],[20.6,2.2+e,21.8,6.2,20.6,10,.46,.45],[23.4,3.4,24.2,6.4,22.8+e,9,.32,.45],[20.2,16.4,21,19,19.8,21.6,.26,.5],[33.8+e,2.8,34.8,6,33.6,9.4,.34,.45],[36.2,5,37,8.6,35.8+e,12,.32,.45],[32.8,15.6,33.8,18.8,32.6+e,22.2,.3,.45],[36.4,17.8,37,20.6,36.2,23.4,.26,.45]],xa=e=>[[79.4,41.6,80.6,36.4,83.6+e,31.2,.42,.05],[76.8,42,76.6,37.2,78.2,31.8-e,.4,.05],[73.8,42,72.8,38.6,72.8-e,34.8,.32,.05],[76,3,75.4,7.6,76.8,12.6+e,.38,.06],[47.4,26.6,46.2,30.6,47+e,34.6,.32,.4],[43.2-e,38.6,42,34.6,42.8,30.6,.34,.4],[46.6,5.8,45.2,11,46.4+e,16,.46,.5],[43.8,5.2,42.6,11.4,43.6,17.2-e,.42,.5],[49,8.6,48.4,12,49,15.2,.28,.5],[10.4,27,9.2,32.4,10.2+e,38,.36,.45],[13.8,26,12.8,30.6,13.4,35.8-e,.32,.45],[11.8,5.2,10.4,10.6,11.2+e,16.4,.36,.45]],Jn=34.56,Lu={tops:{x:0,y:0,w:1024,h:1024,u:[-Jn,Jn],v:[130,-30]},dress:{x:1024,y:0,w:1024,h:1024,u:[-Jn,Jn],v:[130,-30]},armL:{x:2048,y:0,w:512,h:256,u:[-2,42],v:[0,26]},armR:{x:2048,y:256,w:512,h:256,u:[-2,42],v:[0,26]},legL:{x:2048,y:512,w:512,h:256,u:[0,88],v:[0,44]},legR:{x:2048,y:768,w:512,h:256,u:[0,88],v:[0,44]}},Pu={width:2560,height:1024,range:1.2};function Uu(){const{width:e,height:n,range:t}=Pu,i=new Uint8Array(e*n),a={tops:wu,dress:bu,armL:Ta(0),armR:Ta(1.1),legL:xa(0),legR:xa(1.3)};for(const[r,l]of Object.entries(Lu)){const o=l.w/(l.u[1]-l.u[0]),c=l.h/(l.v[1]-l.v[0]);for(const[f,m,d,u,h,S,g,p]of a[r]){const s=[];let T=0;for(let _=0;_<=24;_++){const C=_/24,R=(1-C)*(1-C),L=2*C*(1-C),U=C*C,E=R*f+L*d+U*h,M=R*m+L*u+U*S,w=s[_-1];w&&(T+=Math.hypot(E-w[0],M-w[1])),s.push([E,M,T])}for(let _=0;_<24;_++){const[C,R,L]=s[_],[U,E,M]=s[_+1],w=g+t,y=[Math.min(C,U)-w,Math.max(C,U)+w].map(K=>(K-l.u[0])*o).sort((K,H)=>K-H),O=[Math.min(R,E)-w,Math.max(R,E)+w].map(K=>(K-l.v[0])*c).sort((K,H)=>K-H),B=U-C,k=E-R,V=B*B+k*k||1e-9;for(let K=Math.max(0,Math.floor(O[0]));K<Math.min(l.h,O[1]);K++)for(let H=Math.max(0,Math.floor(y[0]));H<Math.min(l.w,y[1]);H++){const re=l.u[0]+(H+.5)/o,_e=l.v[0]+(K+.5)/c,Ne=Math.min(1,Math.max(0,((re-C)*B+(_e-R)*k)/V)),Ye=Math.hypot(re-C-B*Ne,_e-R-k*Ne),tt=(L+(M-L)*Ne)/T,rt=g*(tt<p?Math.sqrt(Math.max(0,tt/p)):Math.max(0,1-(tt-p)/(1-p))**.85),$e=Math.round(255*Math.min(1,Math.max(0,.5+(rt-Ye-.03)/(2*t)))),q=(l.y+K)*e+l.x+H;$e>i[q]&&(i[q]=$e)}}}}return{data:i,width:e,height:n}}const yu=.5*(Math.sqrt(3)-1),Dn=(3-Math.sqrt(3))/6,Du=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];function so(e){let n=e>>>0;return()=>{n=n+1831565813>>>0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Dp(e){const n=so(e),t=new Uint8Array(512),i=Array.from({length:256},(a,r)=>r);for(let a=255;a>0;a--){const r=Math.floor(n()*(a+1));[i[a],i[r]]=[i[r],i[a]]}for(let a=0;a<512;a++)t[a]=i[a&255];return(a,r)=>{const l=(a+r)*yu,o=Math.floor(a+l),c=Math.floor(r+l),f=(o+c)*Dn,m=a-(o-f),d=r-(c-f),u=m>d?1:0,h=1-u,S=m-u+Dn,g=d-h+Dn,p=m-1+2*Dn,s=d-1+2*Dn,A=o&255,T=c&255;let _=0;for(const[C,R,L,U]of[[m,d,0,0],[S,g,u,h],[p,s,1,1]]){const E=.5-C*C-R*R;if(E>0){const M=Du[t[A+L+t[T+U]]&7];_+=E*E*E*E*(M[0]*C+M[1]*R)}}return 70*_}}function Ip(e,n,t,i=5,a=2,r=.5){let l=0,o=1,c=0;for(let f=0;f<i;f++)l+=o*e(n,t),c+=o,o*=r,n*=a,t*=a;return l/c}function Np(e,n,t,i=5){let a=0,r=.5,l=1;for(let o=0;o<i;o++){let c=1-Math.abs(e(n,t));c*=c*l,l=Math.min(1,c*2),a+=c*r,r*=.5,n*=2.03,t*=2.03}return a}const Iu=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),Op=(e,n,t)=>{const i=Iu((t-e)/(n-e));return i*i*(3-2*i)},Fp=(e,n,t)=>e+(n-e)*t;new Ve;new xt;new ie;new ie;new ie;new ie;new ie;new ie;new ie;new ie(0,1,0);new ie;new ie;new ie(0,0,1);new ie;new ie;new ie;new ie(0,0,1);var Nu=Object.defineProperty,Aa=Object.getOwnPropertySymbols,Ou=Object.prototype.hasOwnProperty,Fu=Object.prototype.propertyIsEnumerable,Ra=(e,n,t)=>n in e?Nu(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t,Ca=(e,n)=>{for(var t in n||(n={}))Ou.call(n,t)&&Ra(e,t,n[t]);if(Aa)for(var t of Aa(n))Fu.call(n,t)&&Ra(e,t,n[t]);return e},gn=(e,n,t)=>new Promise((i,a)=>{var r=c=>{try{o(t.next(c))}catch(f){a(f)}},l=c=>{try{o(t.throw(c))}catch(f){a(f)}},o=c=>c.done?i(c.value):Promise.resolve(c.value).then(r,l);o((t=t.apply(e,n)).next())}),Bu={"":3e3,srgb:3001};function Hu(e,n){parseInt(Bn,10)>=152?e.colorSpace=n:e.encoding=Bu[n]}var zu=class{get pending(){return Promise.all(this._pendings)}constructor(e,n){this._parser=e,this._materialParams=n,this._pendings=[]}assignPrimitive(e,n){n!=null&&(this._materialParams[e]=n)}assignColor(e,n,t){if(n!=null){const i=new Ve().fromArray(n);t&&i.convertSRGBToLinear(),this._materialParams[e]=i}}assignTexture(e,n,t){return gn(this,null,function*(){const i=gn(this,null,function*(){if(n!=null){const a=yield this._parser.assignTexture(this._materialParams,e,n);if(a==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&Hu(a,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(e,n,t){return gn(this,null,function*(){return this.assignTexture(e,n!=null?{index:n}:void 0,t)})}},Gu=`// #define PHONG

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

}`,Vu=`// #define PHONG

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
`,ku={None:"none"},wa={None:"none",ScreenCoordinates:"screenCoordinates"},Wu={3e3:"",3001:"srgb"};function bi(e){return parseInt(Bn,10)>=152?e.colorSpace:Wu[e.encoding]}var lo=class extends on{constructor(e={}){var n;super({vertexShader:Gu,fragmentShader:Vu}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=Za,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=ku.None,this._outlineWidthMode=wa.None,this._isOutline=!1,e.transparentWithZWrite&&(e.depthWrite=!0),delete e.transparentWithZWrite,e.fog=!0,e.lights=!0,e.clipping=!0,this.uniforms=$a.merge([oe.common,oe.normalmap,oe.emissivemap,oe.fog,oe.lights,{litFactor:{value:new Ve(1,1,1)},mapUvTransform:{value:new Be},colorAlpha:{value:1},normalMapUvTransform:{value:new Be},shadeColorFactor:{value:new Ve(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Be},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Be},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new Ve(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Be},parametricRimColorFactor:{value:new Ve(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Be},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new Ve(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Be},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Be},outlineWidthFactor:{value:0},outlineColorFactor:{value:new Ve(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Be},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(n=e.uniforms)!=null?n:{}]),this.setValues(e),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${bi(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${bi(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${bi(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{const i=parseInt(Bn,10),a=Object.entries(Ca(Ca({},this._generateDefines()),this.defines)).filter(([r,l])=>!!l).map(([r,l])=>`#define ${r} ${l}`).join(`
`)+`
`;t.vertexShader=a+t.vertexShader,t.fragmentShader=a+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(e){this.uniforms.litFactor.value=e}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get normalMap(){return this.uniforms.normalMap.value}set normalMap(e){this.uniforms.normalMap.value=e}get normalScale(){return this.uniforms.normalScale.value}set normalScale(e){this.uniforms.normalScale.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=e}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(e){this.uniforms.emissiveIntensity.value=e}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(e){this.uniforms.emissiveMap.value=e}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(e){this.uniforms.shadeColorFactor.value=e}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(e){this.uniforms.shadeMultiplyTexture.value=e}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(e){this.uniforms.shadingShiftFactor.value=e}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(e){this.uniforms.shadingShiftTexture.value=e}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(e){this.uniforms.shadingShiftTextureScale.value=e}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(e){this.uniforms.shadingToonyFactor.value=e}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(e){this.uniforms.giEqualizationFactor.value=e}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(e){this.uniforms.matcapFactor.value=e}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(e){this.uniforms.matcapTexture.value=e}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(e){this.uniforms.parametricRimColorFactor.value=e}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(e){this.uniforms.rimMultiplyTexture.value=e}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(e){this.uniforms.rimLightingMixFactor.value=e}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(e){this.uniforms.parametricRimFresnelPowerFactor.value=e}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(e){this.uniforms.parametricRimLiftFactor.value=e}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(e){this.uniforms.outlineWidthMultiplyTexture.value=e}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(e){this.uniforms.outlineWidthFactor.value=e}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(e){this.uniforms.outlineColorFactor.value=e}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(e){this.uniforms.outlineLightingMixFactor.value=e}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(e){this.uniforms.uvAnimationMaskTexture.value=e}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(e){this.uniforms.uvAnimationScrollXOffset.value=e}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(e){this.uniforms.uvAnimationScrollYOffset.value=e}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(e){this.uniforms.uvAnimationRotationPhase.value=e}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(e){this._ignoreVertexColor=e,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(e){this._v0CompatShade=e,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(e){this._debugMode=e,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(e){this._outlineWidthMode=e,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(e){this._isOutline=e,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(e){this._uploadUniformsWorkaround(),this._updateUVAnimation(e)}copy(e){return super.copy(e),this.map=e.map,this.normalMap=e.normalMap,this.emissiveMap=e.emissiveMap,this.shadeMultiplyTexture=e.shadeMultiplyTexture,this.shadingShiftTexture=e.shadingShiftTexture,this.matcapTexture=e.matcapTexture,this.rimMultiplyTexture=e.rimMultiplyTexture,this.outlineWidthMultiplyTexture=e.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=e.uvAnimationMaskTexture,this.normalMapType=e.normalMapType,this.uvAnimationScrollXSpeedFactor=e.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=e.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=e.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=e.ignoreVertexColor,this.v0CompatShade=e.v0CompatShade,this.debugMode=e.debugMode,this.outlineWidthMode=e.outlineWidthMode,this.isOutline=e.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(e){this.uniforms.uvAnimationScrollXOffset.value+=e*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=e*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=e*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){const e=parseInt(Bn,10),n=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:e,OUTLINE:this._isOutline,MTOON_USE_UV:n||t,MTOON_UVS_VERTEX_ONLY:n&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===wa.ScreenCoordinates}}_updateTextureMatrix(e,n){e.value&&(e.value.matrixAutoUpdate&&e.value.updateMatrix(),n.value.copy(e.value.matrix))}},Xu=new Set(["1.0","1.0-beta"]),co=class ri{get name(){return ri.EXTENSION_NAME}constructor(n,t={}){var i,a,r,l;this.parser=n,this.materialType=(i=t.materialType)!=null?i:lo,this.renderOrderOffset=(a=t.renderOrderOffset)!=null?a:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(l=t.debugMode)!=null?l:"none",this._mToonMaterialSet=new Set}beforeRoot(){return gn(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(n){return gn(this,null,function*(){n.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(n){return this._getMToonExtension(n)?this.materialType:null}extendMaterialParams(n,t){const i=this._getMToonExtension(n);return i?this._extendMaterialParams(i,t):null}loadMesh(n){return gn(this,null,function*(){var t;const i=this.parser,r=(t=i.json.meshes)==null?void 0:t[n];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${n}] of glTF but the mesh doesn't exist`);const l=r.primitives,o=yield i.loadMesh(n);if(l.length===1){const c=o,f=l[0].material;f!=null&&this._setupPrimitive(c,f)}else{const c=o;for(let f=0;f<l.length;f++){const m=c.children[f],d=l[f].material;d!=null&&this._setupPrimitive(m,d)}}return o})}_removeUnlitExtensionIfMToonExists(){const i=this.parser.json.materials;i?.map((a,r)=>{var l;this._getMToonExtension(r)&&((l=a.extensions)!=null&&l.KHR_materials_unlit)&&delete a.extensions.KHR_materials_unlit})}_getMToonExtension(n){var t,i;const l=(t=this.parser.json.materials)==null?void 0:t[n];if(l==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${n}] of glTF but the material doesn't exist`);return}const o=(i=l.extensions)==null?void 0:i[ri.EXTENSION_NAME];if(o==null)return;const c=o.specVersion;if(!Xu.has(c)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${ri.EXTENSION_NAME} specVersion "${c}"`);return}return o}_extendMaterialParams(n,t){return gn(this,null,function*(){var i;delete t.metalness,delete t.roughness;const a=new zu(this.parser,t);a.assignPrimitive("transparentWithZWrite",n.transparentWithZWrite),a.assignColor("shadeColorFactor",n.shadeColorFactor),a.assignTexture("shadeMultiplyTexture",n.shadeMultiplyTexture,!0),a.assignPrimitive("shadingShiftFactor",n.shadingShiftFactor),a.assignTexture("shadingShiftTexture",n.shadingShiftTexture,!0),a.assignPrimitive("shadingShiftTextureScale",(i=n.shadingShiftTexture)==null?void 0:i.scale),a.assignPrimitive("shadingToonyFactor",n.shadingToonyFactor),a.assignPrimitive("giEqualizationFactor",n.giEqualizationFactor),a.assignColor("matcapFactor",n.matcapFactor),a.assignTexture("matcapTexture",n.matcapTexture,!0),a.assignColor("parametricRimColorFactor",n.parametricRimColorFactor),a.assignTexture("rimMultiplyTexture",n.rimMultiplyTexture,!0),a.assignPrimitive("rimLightingMixFactor",n.rimLightingMixFactor),a.assignPrimitive("parametricRimFresnelPowerFactor",n.parametricRimFresnelPowerFactor),a.assignPrimitive("parametricRimLiftFactor",n.parametricRimLiftFactor),a.assignPrimitive("outlineWidthMode",n.outlineWidthMode),a.assignPrimitive("outlineWidthFactor",n.outlineWidthFactor),a.assignTexture("outlineWidthMultiplyTexture",n.outlineWidthMultiplyTexture,!1),a.assignColor("outlineColorFactor",n.outlineColorFactor),a.assignPrimitive("outlineLightingMixFactor",n.outlineLightingMixFactor),a.assignTexture("uvAnimationMaskTexture",n.uvAnimationMaskTexture,!1),a.assignPrimitive("uvAnimationScrollXSpeedFactor",n.uvAnimationScrollXSpeedFactor),a.assignPrimitive("uvAnimationScrollYSpeedFactor",n.uvAnimationScrollYSpeedFactor),a.assignPrimitive("uvAnimationRotationSpeedFactor",n.uvAnimationRotationSpeedFactor),a.assignPrimitive("v0CompatShade",this.v0CompatShade),a.assignPrimitive("debugMode",this.debugMode),yield a.pending})}_setupPrimitive(n,t){const i=this._getMToonExtension(t);if(i){const a=this._parseRenderOrder(i);n.renderOrder=a+this.renderOrderOffset,this._generateOutline(n),this._addToMaterialSet(n);return}}_shouldGenerateOutline(n){return typeof n.outlineWidthMode=="string"&&n.outlineWidthMode!=="none"&&typeof n.outlineWidthFactor=="number"&&n.outlineWidthFactor>0}_generateOutline(n){const t=n.material;if(!(t instanceof zs)||!this._shouldGenerateOutline(t))return;n.material=[t];const i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=Lt,n.material.push(i);const a=n.geometry,r=a.index?a.index.count:a.attributes.position.count/3;a.addGroup(0,r,0),a.addGroup(0,r,1)}_addToMaterialSet(n){const t=n.material,i=new Set;Array.isArray(t)?t.forEach(a=>i.add(a)):i.add(t);for(const a of i)this._mToonMaterialSet.add(a)}_parseRenderOrder(n){var t;return(n.transparentWithZWrite?0:19)+((t=n.renderQueueOffsetNumber)!=null?t:0)}};co.EXTENSION_NAME="VRMC_materials_mtoon";var Bp=co;new ie;new ie;new ie;new ie;new ie;new ie;new ie;new ie;new ie;new ie;new Be;new ie;new ie;new ie;new ie;new Dt;new ie;new ie;new Dt;new ie;new ie;new Dt;new Dt;new ie;new ie;const Nn=(e,n)=>e<n?e*1048576+n:n*1048576+e;function ba(e){const n=new Int32Array(e.length+1);return e.forEach((t,i)=>n[i+1]=n[i]+t.length),{start:n,index:Int32Array.from(e.flat())}}function La({size:e,data:n,start:t,index:i,sharp:a=new Map}){const r=n.length/e,l=t.length-1,o=i.length,c=new Map,f=[],m=[],d=new Int32Array(o),u=new Int32Array(o);for(let U=0;U<l;U++)for(let E=t[U];E<t[U+1];E++){const M=E+1<t[U+1]?E+1:t[U];u[M]=E;const w=i[E],y=i[M],O=Nn(w,y);let B=c.get(O);if(B===void 0)c.set(O,B=f.length/2),f.push(w,y),m.push(U,-1);else if(m[2*B+1]<0)m[2*B+1]=U;else throw Error("An edge of the cage has more than two faces");d[E]=B}const h=f.length/2,S=new Float32Array((r+h+l)*e),g=new Map;for(let U=0;U<l;U++){const E=(r+h+U)*e,M=t[U+1]-t[U];for(let w=t[U];w<t[U+1];w++)for(let y=0,O=i[w]*e;y<e;y++)S[E+y]+=n[O+y]/M}const p=new Uint8Array(r),s=new Uint8Array(r),A=new Uint8Array(r),T=new Float32Array(r),_=new Float32Array(r*e),C=new Float32Array(r*e);for(let U=0;U<h;U++){const E=f[2*U],M=f[2*U+1],w=m[2*U],y=m[2*U+1],O=y<0?9:a.get(Nn(E,M))??0,B=Math.min(1,O),k=(r+U)*e;s[E]++,s[M]++,O>0&&(A[E]++,A[M]++,T[E]+=O,T[M]+=O,O>1&&y>=0&&g.set(Nn(E,r+U),O-1).set(Nn(M,r+U),O-1));for(let V=0;V<e;V++){const K=n[E*e+V],H=n[M*e+V],re=(K+H)/2,_e=y<0?re:(K+H+S[(r+h+w)*e+V]+S[(r+h+y)*e+V])/4;S[k+V]=_e+(re-_e)*B,C[E*e+V]+=2*re,C[M*e+V]+=2*re,O>0&&(_[E*e+V]+=H,_[M*e+V]+=K)}}for(let U=0;U<l;U++)for(let E=t[U];E<t[U+1];E++){const M=i[E];p[M]++;for(let w=0;w<e;w++)C[M*e+w]+=S[(r+h+U)*e+w]}for(let U=0;U<r;U++){const E=s[U];if(!E)continue;const M=A[U]>2||A[U]===2&&p[U]===1,w=A[U]<2?0:Math.min(1,T[U]/A[U]);for(let y=0;y<e;y++){const O=U*e+y,B=n[O],k=p[U]===E?(C[O]/E+(E-3)*B)/E:B,V=M?B:.75*B+_[O]/8;S[O]=k+(V-k)*w}}const R=new Int32Array(4*o),L=new Int32Array(o+1);for(let U=0;U<l;U++)for(let E=t[U];E<t[U+1];E++)L[E+1]=4*(E+1),R.set([i[E],r+d[E],r+h+U,r+d[u[E]]],4*E);return{size:e,data:S,start:L,index:R,sharp:g}}const qu=e=>6/(4+2*Math.cos(2*Math.PI/e));class Li{constructor(n=[]){this.names=n,this.pts=[],this.uvs=[],this.faces=[],this.sharp=new Map}get size(){return 3+this.names.length}point([n,t,i],a={}){return this.pts.push(n,t,i,...this.names.map(r=>a[r]??0)),this.pts.length/this.size-1}uv(n,t){return this.uvs.push(n,t),this.uvs.length/2-1}face(n,t){this.faces.push({v:n,t})}crease(n,t,i=1){this.sharp.set(Nn(n,t),i)}}const Pi=e=>new ie(...e);function Pa(e,n,{segs:t=8,chart:i=[0,0,1,1],start:a=null,end:r=null,crease:l=[],seams:o=[],swollen:c=!0,upright:f=!1}={}){const m=n.length,d=c?qu(t):1,u=n.map(w=>Pi(w.at)),h=u.map((w,y)=>f?new ie(0,1,0):u[Math.min(m-1,y+1)].clone().sub(u[Math.max(0,y-1)]).normalize());let S=n[0].up?Pi(n[0].up):Math.abs(h[0].y)>.9?new ie(1,0,0):new ie(0,1,0);S.addScaledVector(h[0],-S.dot(h[0])).normalize();const g=[];for(let w=0;w<m;w++)w&&S.addScaledVector(h[w],-S.dot(h[w])).normalize(),g.push([S.clone(),h[w].clone().cross(S).normalize()]);const p=n.map((w,y)=>{const[O,B]=g[y];return Array.from({length:t},(k,V)=>{const K=V/t*2*Math.PI;let H;if(w.points){const[re,_e]=w.points[V];H=u[y].clone().addScaledVector(O,re).addScaledVector(B,_e)}else{const re=(typeof w.r=="function"?w.r(K):w.r)*d;H=u[y].clone().addScaledVector(O,Math.cos(K)*re).addScaledVector(B,Math.sin(K)*re)}return w.shift&&H.add(Pi(w.shift(K,H))),H})});let s=0;const A=p.map((w,y)=>s+=y?w.reduce((O,B,k)=>O+B.distanceTo(p[y-1][k]),0)/t:0),[T,_,C,R]=i,L=[],U=[];for(let w=0;w<m;w++){const y=p[w].map(k=>e.point([k.x,k.y,k.z],n[w].ex)),O=_+(R-_)*(s?A[w]/s:0),B=[];for(let k=0;k<=t;k++)B.push(e.uv(T+(C-T)*k/t,O));L.push(y),U.push(B)}for(let w=0;w<m-1;w++)for(let y=0;y<t;y++){const O=(y+1)%t;e.face([L[w][y],L[w][O],L[w+1][O],L[w+1][y]],[U[w][y],U[w][y+1],U[w+1][y+1],U[w+1][y]])}for(const[w,y]of l)for(let O=0;O<t;O++)e.crease(L[w][O],L[w][(O+1)%t],y);for(const[w,y]of o)for(let O=0;O<m-1;O++)e.crease(L[O][w],L[O+1][w],y);const E=(w,y,O)=>{const[B,k,V,K]=y,H=w.map((re,_e)=>[re,e.uv(B+(V-B)*(.5+.5*Math.cos(_e/t*2*Math.PI)),k+(K-k)*(.5+.5*Math.sin(_e/t*2*Math.PI)))]);O&&H.reverse(),e.face(H.map(re=>re[0]),H.map(re=>re[1]))};a&&E(L[0],a,!0),r&&E(L[m-1],r,!1);const M=p.reduce((w,y)=>w+y.reduce((O,B,k)=>O+B.distanceTo(y[(k+1)%t]),0),0)/m;return{ids:L,frames:g,length:s,around:M,places:p}}function Yu(e,n=2){const t=e.size,i=n?A=>[A]:A=>A.length===4?[A]:Array.from({length:Math.ceil((A.length-2)/2)},(T,_)=>[A[_],A[_+1],A[A.length-2-_],A[A.length-1-_]]);let a={size:t,data:Float32Array.from(e.pts),...ba(e.faces.flatMap(A=>i(A.v))),sharp:e.sharp},r={size:2,data:Float32Array.from(e.uvs),...ba(e.faces.flatMap(A=>i(A.t)))};for(let A=0;A<n;A++)a=La(a),r=La(r);const l=a.data.length/t,o=a.index.length/4,c=new Float32Array(l*3),f=(A,T)=>a.data[A*t+T];for(let A=0;A<o;A++){const[T,_,C,R]=a.index.subarray(4*A,4*A+4),L=f(C,0)-f(T,0),U=f(C,1)-f(T,1),E=f(C,2)-f(T,2),M=f(R,0)-f(_,0),w=f(R,1)-f(_,1),y=f(R,2)-f(_,2),O=U*y-E*w,B=E*M-L*y,k=L*w-U*M;for(const V of[T,_,C,R])c[3*V]+=O,c[3*V+1]+=B,c[3*V+2]+=k}for(let A=0;A<l;A++){const T=Math.hypot(c[3*A],c[3*A+1],c[3*A+2])||1;for(let _=0;_<3;_++)c[3*A+_]/=T}const m=new Map,d=[],u=[],h=[],S=e.names.map(()=>[]),g=[],p=A=>{const T=a.index[A],_=r.index[A],C=T*4194304+_;let R=m.get(C);return R!==void 0||(R=d.length/3,m.set(C,R),d.push(f(T,0),f(T,1),f(T,2)),u.push(c[3*T],c[3*T+1],c[3*T+2]),h.push(r.data[2*_],r.data[2*_+1]),e.names.forEach((L,U)=>S[U].push(f(T,3+U)))),R};for(let A=0;A<o;A++){const[T,_,C,R]=[0,1,2,3].map(L=>p(4*A+L));_!==C&&g.push(T,_,C),T!==R&&g.push(T,C,R)}const s=new Wn;return s.setAttribute("position",new tn(d,3)),s.setAttribute("normal",new tn(u,3)),s.setAttribute("uv",new tn(h,2)),e.names.forEach((A,T)=>s.setAttribute(A,new tn(S[T],1))),s.setIndex(d.length/3>65535?new $i(g,1):new Zi(g,1)),s}function Qi(e=""){const n=/^Adorn (metal|gem|pearl|gloss|leather|glow|lens|shade) _KIN/.exec(e);return n?n[1]:/EyeHighlight/i.test(e)?"glint":/EyeIris|\biris|\bpupil/i.test(e)?"iris":/EyeWhite|sclera|\beye(ball|white)?s?\b/i.test(e)?"white":/FaceEyeline|FaceEyelash|FaceBrow|lash|brow/i.test(e)?"line":/FaceMouth|\bmouth|teeth|tongue/i.test(e)?"mouth":/_CLOTH/.test(e)?"cloth":/_Face_\d+_SKIN|^face\b|\bface\b.*skin|skin.*\bface\b/i.test(e)?"face":/_SKIN|^body$|\bskin\b/i.test(e)?"skin":/hairback|scalp/i.test(e)?"scalp":/hair/i.test(e)?"hair":"cloth"}const Ua=`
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
`,Ku={skin:`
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
  `},$u=`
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
`,Zu=`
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
`,ju=`
  if ( mzEyesSize.z > 0. ) {
    vec4 eyes = texture2D( mzEyes, gl_FragCoord.xy / mzEyesSize.xy );
    col = mix( col, eyes.rgb / max( eyes.a, 1e-3 ), smoothstep( .3, .9, eyes.a ) * mzEyesSize.z );
  }
`,Qu=`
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
`,Ju=`
  {
    vec3 H = normalize( mzL + mzV );
    float s = max( 0., dot( mzN, H ) );
    col += mzBase * ( smoothstep( .90, .985, s ) * .035 + pow( s, 9. ) * .035 ) * mzLit * mzPower * mzAmount;
  }
`,ep={metal:`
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
  `,glow:"col = mzBase * 1.10 + .06;"},tp=`
  {
    vec3 base = material.diffuseColor;
    vec3 deep = pow( max( base, vec3( 1e-4 ) ), vec3( 1.55 ) ) * MZ_INK;
    col = deep;
  }
`,en={sum:"vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;",rim:"col += rimMix * rim;",line:"col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );",offset:"vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;",bias:"gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic"};let qt;function np(){if(qt)return qt;const{data:e,width:n,height:t}=Uu();return qt=new Gs(e,n,t,Wa),qt.magFilter=mn,qt.minFilter=Rn,qt.generateMipmaps=!0,qt.anisotropy=4,qt.needsUpdate=!0,qt}function gt(e,n,t){if(!e.includes(n))throw Error("Cinematic shading is not compatible with this MToon version.");return e.replace(n,()=>t)}const On=2048;function ip(e,n){const i=[];if(e.scene.traverse(d=>{if(!d.isMesh)return;const u=Qi([d.material].flat()[0]?.name);u!=="hair"&&u!=="cloth"||(d.layers.enable(29),i.push(d))}),!i.length)return()=>{};const a=new an(On,On,{depthTexture:new Yi(On,On)});a.texture.generateMipmaps=!1;const r=new eo(-.21,.21,.21,-.21,.01,1);r.layers.set(29);const l=new Map,o=new Map;for(const d of i){const u=[d.material].flat()[0];l.has(u)||l.set(u,new to({colorWrite:!1,side:Ft,map:u.map??null,alphaTest:u.map?u.alphaTest||.5:0}))}const c=new Dt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f=new ie,m=new ie;return n.mzHairMap.value=a.depthTexture,{dispose(){a.dispose();for(const d of l.values())d.dispose()},render(d,u,h,S,g,p){f.set(.39,.656,.647),p&&(p.getWorldPosition(f),f.sub(p.target.getWorldPosition(m)).normalize()),f.addScaledVector(g,1.15).normalize(),r.position.copy(S).addScaledVector(f,.5),r.up.set(0,1,0),r.lookAt(S),r.updateMatrixWorld();const s=d.getRenderTarget(),A=u.background,T=d.shadowMap.autoUpdate,_=d.xr.enabled;for(const C of i)o.set(C,C.material),C.material=l.get([C.material].flat()[0])??C.material;u.background=null,d.shadowMap.autoUpdate=!1,d.xr.enabled=!1,d.setRenderTarget(a),d.clear(),d.render(u,r),d.setRenderTarget(s);for(const[C,R]of o)C.material=R;d.xr.enabled=_,d.shadowMap.autoUpdate=T,u.background=A,n.mzHairMatrix.value.multiplyMatrices(c,r.projectionMatrix).multiply(r.matrixWorldInverse).multiply(h.matrixWorld),n.mzHairReady.value=1}}}function rp(e,n){let i=0,a=!1;if(e.scene.traverse(c=>{if(!c.isMesh)return;const f=Qi([c.material].flat()[0]?.name);["iris","glint","white","line","face"].includes(f)&&c.layers.enable(30),(f==="iris"||f==="line")&&i++,f==="shade"&&(a=!0)}),!i||a)return;const r=new an(4,4,{type:kn,samples:2}),l=new Ve,o=new xt;return n.mzEyes.value=r.texture,{dispose:()=>r.dispose(),render(c,f,m,d,u){const h=u.dot(ap.copy(m.position).setFromMatrixPosition(m.matrixWorld).sub(d).normalize()),S=.28*Vs.smoothstep(h,.3,.72);if(n.mzEyesSize.value.z=S,!S)return;const g=c.getRenderTarget();g?o.set(g.width,g.height):c.getDrawingBufferSize(o),(r.width!==o.x||r.height!==o.y)&&r.setSize(o.x,o.y),n.mzEyesSize.value.set(o.x,o.y,S);const p=m.layers.mask,s=f.background,A=c.shadowMap.autoUpdate,T=c.getClearAlpha();c.getClearColor(l),m.layers.set(30),f.background=null,c.shadowMap.autoUpdate=!1,c.setClearColor(0,0),c.setRenderTarget(r),c.clear(),n.mzMask.value=1,c.render(f,m),n.mzMask.value=0,c.setRenderTarget(g),c.setClearColor(l,T),c.shadowMap.autoUpdate=A,f.background=s,m.layers.mask=p}}}const ap=new ie;new ie;new ie;new ie;new ie;function op(e){const n={mzHead:{value:new ie},mzUp:{value:new ie(0,1,0)},mzFront:{value:new ie(0,0,1)},mzShadows:{value:1},mzHairMap:{value:null},mzHairMatrix:{value:new Dt},mzHairReady:{value:0},mzEyes:{value:null},mzEyesSize:{value:new ie},mzMask:{value:0},mzFolds:{value:np()}},t=ip(e,n),i=rp(e,n),a=e.humanoid?.getRawBoneNode?.("head"),r=new Vi;a&&(e.scene.updateMatrixWorld(!0),a.getWorldQuaternion(r).invert());const l=new ie,o=new ie,c=new ie,f=new Vi;let m=!1,d=-1,u;function h(S,g,p){if(!a||m||d===S.info.render.frame&&u===p)return;a.getWorldPosition(l),a.getWorldQuaternion(f).multiply(r),o.set(0,1,0).applyQuaternion(f),c.set(0,0,1).applyQuaternion(f),l.addScaledVector(o,.075).addScaledVector(c,.01);let s;if(g.traverseVisible(T=>{!s&&T.isDirectionalLight&&(s=T)}),t.render){m=!0;try{t.render(S,g,p,l,c,s)}finally{m=!1}}const A=p.matrixWorldInverse;if(n.mzHead.value.copy(l).applyMatrix4(A),n.mzUp.value.copy(o).transformDirection(A),n.mzFront.value.copy(c).transformDirection(A),i){m=!0;try{i.render(S,g,p,l,c)}finally{m=!1}}d=S.info.render.frame,u=p}for(const S of e.materials){if(!S.isMToonMaterial)continue;const g=Qi(S.name),p=ep[g],s=!!p||["face","skin","hair","scalp","cloth"].includes(g);S.map&&(S.map.anisotropy=8),S.map&&S.alphaTest>0&&!S.transparent&&(g==="scalp"||g==="cloth")&&(S.userData.mzSoft=!0);const A=S.onBeforeCompile,T=S.customProgramCacheKey;S.customProgramCacheKey=()=>T.call(S)+"-mazat-cinematic-"+g,S.onBeforeCompile=(_,C)=>{A.call(S,_,C),Object.assign(_.uniforms,n);let R=_.fragmentShader,L=_.vertexShader;if(s){const E=g==="hair"||g==="scalp",M=g==="face"||g==="skin";R=gt(R,en.sum,$u.replace("MZ_KIND",Ku[E?"hair":M?"skin":"cloth"])),R=gt(R,en.rim,p??(g==="hair"?Zu:g==="cloth"?Ju:"")+Qu+(g==="hair"?ju:"")),R=(E?`#define MZ_HAIR
varying vec4 vMzHair;
`:M?`#define MZ_SKIN
`:`#define MZ_CLOTH
varying vec3 vMzFold;
uniform sampler2D mzFolds;
`)+`#define MZ_RIM ${E?".42":M?".20":".22"}
#define MZ_RIM_START ${E?".66":M?".70":".68"}
`+R,R=gt(R,"// == main procedure",Ua+`
// == main procedure`),M&&(R=gt(R,"#include <alphatest_fragment>",`float mzWoven = ${g==="skin"?"1. - smoothstep( .78, .985, diffuseColor.a )":"0."};
  #include <alphatest_fragment>`))}else g==="iris"||g==="glint"||g==="line"?R=gt(R,en.sum,g==="iris"?"vec3 col = material.diffuseColor * mix( vec3( .74, .70, .80 ), vec3( 1. ), mzBangs( - vViewPosition ) );":"vec3 col = material.diffuseColor;"):g==="lens"||g==="shade"?R=gt(R,en.sum,"vec3 col = material.diffuseColor;"):R=gt(R,en.sum,"vec3 col = material.diffuseColor * mix( vec3( .66, .60, .74 ), vec3( 1. ), mzBangs( - vViewPosition ) );");s||(R=gt(R,"// == main procedure",Ua+`
// == main procedure`)),R=`#define MZ_TEXEL ${(1/On).toFixed(8)}
`+(g==="face"?`#define MZ_FACE
`:"")+(g==="face"||g==="skin"?`varying vec2 vMzSeam;
`:"")+R,g==="white"&&(R=gt(R,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  if ( mzMask > .5 ) gl_FragColor.a *= .55;`)),g==="face"&&(R=gt(R,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  if ( mzMask > .5 ) gl_FragColor = vec4( 0. );`)),g==="scalp"&&(R=gt(R,"#include <alphatest_fragment>",`#if defined( ALPHA_TO_COVERAGE ) && defined( OUTLINE )
    if ( diffuseColor.a < .96 ) discard;
  #elif defined( ALPHA_TO_COVERAGE )
    diffuseColor.a = smoothstep( .03, .93, diffuseColor.a );
    if ( diffuseColor.a == 0. ) discard;
  #else
    #include <alphatest_fragment>
  #endif`)),S.userData.mzSoft&&(R=gt(R,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();`,`gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
  #ifdef ALPHA_TO_COVERAGE
    gl_FragColor.rgb *= gl_FragColor.a;
  #endif`)),R=gt(R,en.line,tp.replace("MZ_INK",g==="face"||g==="skin"?"vec3( .50, .24, .22 )":g==="hair"||g==="scalp"?"vec3( .30, .24, .32 )":"vec3( .22, .19, .27 )")),L=gt(L,en.offset,`vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal * clamp( - mvPosition.z * .46, .40, 1.7 )${g==="hair"||g==="scalp"?" * 1.6":""};`);const U={hair:.012,scalp:.012,face:.006}[g]??(p?5e-4:.0012);L=gt(L,en.bias,`vec4 mzPushed = projectionMatrix * ( modelViewMatrix * vec4( outlineOffset + transformed, 1.0 ) - vec4( 0., 0., ${U.toFixed(4)}, 0. ) );
    gl_Position.z = mzPushed.z / mzPushed.w * gl_Position.w;`),(g==="hair"||g==="scalp")&&(L=gt(`attribute vec4 _hair;
varying vec4 vMzHair;
`+L,"#include <begin_vertex>",`#include <begin_vertex>
  vMzHair = _hair;
  #ifdef USE_SKINNING
    vMzHair.xyz = ( skinMatrix * vec4( _hair.xyz, 0. ) ).xyz;
  #endif
  vMzHair.xyz = normalMatrix * vMzHair.xyz;`)),(g==="face"||g==="skin")&&(L=gt(`attribute vec2 _seam;
varying vec2 vMzSeam;
`+L,"#include <begin_vertex>",`#include <begin_vertex>
  vMzSeam = _seam;`)),(g==="cloth"||p)&&(L=gt(`attribute vec3 _fold;
varying vec3 vMzFold;
`+L,"#include <begin_vertex>",`#include <begin_vertex>
  vMzFold = _fold;`)),_.fragmentShader=R,_.vertexShader=L},S.needsUpdate=!0}return e.scene.traverse(S=>{if(!S.isMesh)return;const g=S.onBeforeRender;S.onBeforeRender=function(p,s,A,...T){h(p,s,A),g?.call(this,p,s,A,...T)}}),n}const{floor:Qt,imul:$t,min:fo,max:sp,abs:lp,sign:cp}=Math;function Ji(e){const n=$t(e|0,2654435761);return(t,i,a)=>{let r=$t(t,374761393)+$t(i,668265263)+$t(a,1440662683)+n|0;return r=$t(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}}function er(e,n=0){let t=$t(e*64|0,374761393)+$t(n*64|0,668265263)+144066|0;return t=$t(t^t>>>13,1274126177),t=$t(t^t>>>15,1440662683),((t^t>>>16)>>>0)/4294967296}function tr(e=1){const n=Ji(e),t=new Float32Array(32768);for(let i=0;i<t.length;i++)t[i]=n(i&31,i>>5&31,i>>10)*2-1;return(i,a,r)=>{const l=Qt(i),o=Qt(a),c=Qt(r);let f=i-l,m=a-o,d=r-c;f=f*f*(3-2*f),m=m*m*(3-2*m),d=d*d*(3-2*d);const u=l&31,h=l+1&31,S=(o&31)<<5,g=(o+1&31)<<5,p=(c&31)<<10,s=(c+1&31)<<10,A=t[u|S|p]+(t[h|S|p]-t[u|S|p])*f,T=t[u|g|p]+(t[h|g|p]-t[u|g|p])*f,_=t[u|S|s]+(t[h|S|s]-t[u|S|s])*f,C=t[u|g|s]+(t[h|g|s]-t[u|g|s])*f,R=A+(T-A)*m;return R+(_+(C-_)*m-R)*d}}const Ui=[0,-1,1];function Wt(e=1){const n=Ji(e),t=new Float32Array(4*32768),i={f1:0,f2:0,id:0,cx:0,cy:0,cz:0};for(let a=0;a<32768;a++)for(let r=0;r<4;r++)t[4*a+r]=n(a&31,a>>5&31,(a>>10)+57*r);return(a,r,l)=>{const o=Qt(a),c=Qt(r),f=Qt(l),m=a-o,d=r-c,u=l-f;let h=9,S=9;for(let g=0;g<3;g++){const p=Ui[g],s=p===0?0:p<0?u*u:(1-u)*(1-u);if(s>=S)continue;const A=(f+p&31)<<10;for(let T=0;T<3;T++){const _=Ui[T],C=s+(_===0?0:_<0?d*d:(1-d)*(1-d));if(C>=S)continue;const R=(c+_&31)<<5|A;for(let L=0;L<3;L++){const U=Ui[L];if(C+(U===0?0:U<0?m*m:(1-m)*(1-m))>=S)continue;const E=4*(o+U&31|R),M=U+t[E]-m,w=_+t[E+1]-d,y=p+t[E+2]-u,O=M*M+w*w+y*y;O<h?(S=h,h=O,i.id=t[E+3],i.cx=o+U+t[E],i.cy=c+_+t[E+1],i.cz=f+p+t[E+2]):O<S&&(S=O)}}}return i.f1=Math.sqrt(h),i.f2=Math.sqrt(S),i}}function nr(e=1){const n=Ji(e),t={f:9,id:0,dx:0,dy:0,dz:0};return(i,a,r,l)=>{const o=Qt(i),c=Qt(a),f=Qt(r);return t.f=9,t.id=n(o,c,f),t.id>l||(t.id/=l,t.dx=i-o-.38-.24*n(c,f,o),t.dy=a-c-.38-.24*n(f,o,c),t.dz=r-f-.38-.24*n(o,f,c),t.f=Math.sqrt(t.dx**2+t.dy**2+t.dz**2)),t}}function le(e,{cool:n=18,rich:t=.3,deep:i=.72,glow:a=.7}={}){const[l,o,c]=ks(e),f=new Float32Array(579),m=(275-c+540)%360-180;for(let d=0;d<=192;d++){const u=d/96-1,h=u<0?Yr(l*(1+i*u),o*(1-t*u),c-cp(m)*fo(lp(m),n)*u):Yr(l+(1-l)*a*u,o*(1-.4*u),c);f.set(h.map(S=>S/255),3*d)}return(d,u=[0,0,0,1])=>{const h=3*Math.round((Math.min(1,Math.max(-1,d))+1)*96);return u[0]=f[h],u[1]=f[h+1],u[2]=f[h+2],u}}const Z=(e,n,t)=>(e[0]+=(n[0]-e[0])*t,e[1]+=(n[1]-e[1])*t,e[2]+=(n[2]-e[2])*t,e);function fp(e,n,{line:t=1,width:i=.012,shade:a=[.655,.548,.743],cutout:r=0,side:l=Mn,glow:o=null,glass:c=!1}={}){const f=new lo({map:n,shadeMultiplyTexture:n,color:new Ve(1,1,1),shadeColorFactor:new Ve(...t?a:[.8,.8,.8]),shadingShiftFactor:-.04,shadingToonyFactor:.95,giEqualizationFactor:.9,parametricRimColorFactor:new Ve(...t?[.035,.035,.05]:[0,0,0]),rimLightingMixFactor:1,parametricRimFresnelPowerFactor:5,parametricRimLiftFactor:0,outlineWidthMode:t?"worldCoordinates":"none",outlineWidthFactor:t?i*t:0,outlineColorFactor:new Ve(.2,.17,.26),outlineLightingMixFactor:1,side:l,alphaTest:r});return f.uniforms.alphaTest.value=r,o&&(f.emissiveMap=o,f.emissive=new Ve(1,1,1)),c&&Object.assign(f,{transparent:!0,depthWrite:!1,userData:{...f.userData,glass:!0}}),f.name=e,f}function dp(e,n,{cast:t=!0}={}){const i=new jt(e,n);if(i.castShadow=t,i.receiveShadow=!0,n.outlineWidthMode!=="none"&&n.outlineWidthFactor>0){const a=n.clone();a.name+=" (Outline)",a.isOutline=!0,a.side=Lt,a.uniforms.alphaTest.value=n.alphaTest,i.material=[n,a];const r=e.index?e.index.count:e.attributes.position.count;e.clearGroups(),e.addGroup(0,r,0),e.addGroup(0,r,1)}return i.userData.sculpt=!0,i}function Hp(e){const n=new Set;if(e.traverse(t=>{if(t.isMesh&&t.userData.sculpt)for(const i of[t.material].flat())n.add(i)}),!!n.size){Ws.take||op({scene:e,materials:[...n]});for(const t of n)delete t.userData.mzSoft}}function up(e,n=.012){const t=e.map((l,o)=>o).sort((l,o)=>e[o][1]-e[l][1]||e[o][0]-e[l][0]),i=l=>{const o=[];let c=[[n,n]];for(const f of t){const m=e[f][0]*l+n,d=e[f][1]*l+n;let u=null;for(let s=0;s<c.length;s++){const A=c[s][0];if(A+m>1)break;let T=0;for(let _=s;_<c.length&&c[_][0]<A+m;_++)T=sp(T,c[_][1]);(!u||T<u.y)&&(u={a:s,x:A,y:T})}if(!u||u.y+d>1)return null;const{x:h,y:S}=u;o[f]=[h,S,h+m-n,S+d-n];const g=[];let p=n;for(const[s,A]of c)s<h&&g.push([s,A]),s<=h+m&&(p=A);g.push([h,S+d]),h+m<1&&!c.some(([s])=>s===h+m)&&g.push([h+m,p]);for(const[s,A]of c)s>=h+m&&g.push([s,A]);c=g}return o};let a=0,r=fo(1/Math.max(...e.flat()),1.02/Math.sqrt(e.reduce((l,[o,c])=>l+o*c,0)));for(let l=0;l<20;l++){const o=(a+r)/2;i(o)?a=o:r=o}return i(a)}const{PI:Wi,sin:Jt,cos:rn,abs:pn,max:ut,min:wt,hypot:wn,floor:ei,round:Xi,ceil:ya}=Math,pp=2*Wi,Yt=e=>e.isVector3?e.clone():new ie(...e);class zp{constructor({seed:n=7,hung:t=!1,fine:i=1}={}){this.seed=n,this.hung=t,this.fine=i,this.r=so(n*31+7),this.n=tr(n+90),this.parts=[],this.M=new Dt,this.nodes=[{name:null}],this.here=0}put({at:n=[0,0,0],turn:t=0,tilt:i=0,roll:a=0,size:r=1,q:l=null},o){const c=this.M;l??=new Vi().setFromEuler(new Ki(i,t,a,"YXZ")),this.M=c.clone().multiply(new Dt().compose(Yt(n),l,new ie().setScalar(r)));const f=o(this);return this.M=c,f}node(n,t,i){const a=this.here;this.here=this.nodes.push({name:n,at:Yt(t).applyMatrix4(this.M)})-1;const r=i(this);return this.here=a,r}spot(n){return Yt(n).applyMatrix4(this.M)}add(n,t,{ends:i=[!0,!0],crease:a=[],seams:r=[],corners:l=null,dense:o=1,...c}={}){if(jr.coarse&&c.fair)return null;const f=this.M.getMaxScaleOnAxis();return this.parts.push({rows:n.map(m=>m.map(d=>d.clone().applyMatrix4(this.M))),mat:t,ends:i,crease:a,seams:r,corners:l,dense:o,size:f,node:this.here,id:this.r(),...c}),this.parts.at(-1)}pole(n,t,i,{segs:a=8,wave:r=0,chamfer:l=!0,tip:o=!1,ends:c=[!0,!0],...f}={}){const m=typeof t=="function"?t:Array.isArray(t)?T=>t[0]+(t[1]-t[0])*T:()=>t;let d=Kr(n).map(Yt);a=$n(a);const u=d.reduce((T,_,C)=>T+(C?_.distanceTo(d[C-1]):0),0);let h=0,S=d.map((T,_)=>(h+=_?T.distanceTo(d[_-1]):0)/u);const g=d.map(()=>1);if(l){const T=wt(.25*d[0].distanceTo(d[1]),m(0,0)*.35),_=wt(.25*d.at(-1).distanceTo(d.at(-2)),ut(m(1,0)*.35,1e-4)),C=d[0].clone().lerp(d[1],T/d[0].distanceTo(d[1])),R=d.at(-1).clone().lerp(d.at(-2),_/d.at(-1).distanceTo(d.at(-2)));d=[d[0],C,...d.slice(1,-1),R,d.at(-1)],S=[0,T/u,...S.slice(1,-1),1-_/u,1],g.splice(0,g.length,.8,...d.slice(1,-1).map(()=>1),o?1:.8)}const p=this.r()*90,s=d.map((T,_)=>({at:T.toArray(),r:C=>ut(4e-4,m(S[_],C)*g[_]*(1+(r?r*this.n(rn(C)*.9+p,S[_]*u*2.2/ut(.02,m(.5,0)*6),Jt(C)*.9):0))),ex:{}})),{places:A}=Pa(new Li([]),s,{segs:a});return this.add(A,i,{ends:c,...f})}board(n,t,i,a,r,{up:l=[0,1,0],bow:o=0,taper:c=1,steps:f=o?5:2,chip:m=0,cut:d=.22,...u}={}){const h=Yt(n),S=Yt(t),g=S.clone().sub(h),p=g.length();g.normalize();const s=Yt(l);s.addScaledVector(g,-s.dot(g)).normalize();const A=new ie().crossVectors(g,s),T=wt(i,a)*d,_=wt(T,p*.2),C=[0,_/p,...Array.from({length:ut(0,f-2)},(L,U)=>(U+1)/(f-1)),1-_/p,1],R=C.map((L,U)=>{const E=U===0||U===C.length-1,M=i/2*(1+(c-1)*L)*(1+m*(this.r()-.5))-(E?T*.7:0),w=a/2-(E?T*.7:0),y=wt(T,M*.6,w*.8),O=h.clone().addScaledVector(g,L*p).addScaledVector(s,o*4*L*(1-L));return[[-M+y,w],[M-y,w],[M,w-y],[M,-w+y],[M-y,-w],[-M+y,-w],[-M,-w+y],[-M,w-y]].map(([B,k])=>O.clone().addScaledVector(A,B).addScaledVector(s,k))});return this.add(R,r,{corners:[0,1,2,3,4,5,6,7],box:!0,...u})}lathe(n,t,{segs:i=14,at:a=[0,0,0],shape:r=null,squash:l=1,ends:o=[!0,!0],round:c=0,...f}={}){c&&(n=hp(n,c)),i=$n(i);const m=n.map(([u,h])=>({at:[a[0],a[1]+h,a[2]],r:S=>ut(4e-4,u*(r?r(S,h,u):1)),ex:{}})),{places:d}=Pa(new Li([]),m,{segs:i,upright:!0});if(l!==1)for(const u of d)for(const h of u)h.z=a[2]+(h.z-a[2])*l;return this.add(d,t,{ends:o,...f})}blob(n,[t,i,a],r,{segs:l=10,rings:o=7,lump:c=0,foot:f=-1,...m}={}){const d=this.r()*90,u=Yt(n);l=$n(l),o=$n(o);const h=Array.from({length:o},(S,g)=>{const p=f+(1-f)*(g+.18)/(o-.64),s=Jt(p*Wi/2),A=rn(p*Wi/2);return Array.from({length:l},(T,_)=>{const C=_/l*pp,R=new ie(Jt(C)*A,s,rn(C)*A),L=1+c*this.n(R.x*1.3+d,R.y*1.3,R.z*1.3);return new ie(u.x+R.x*t*L,u.y+R.y*i*L,u.z+R.z*a*L)})});return this.add(h,r,{ends:[!0,!0],...m})}sheet(n,t,{thick:i=.012,...a}={}){n=Kr(n);const r=n[0].length,l=n.length,o=n.map(f=>f.map(Yt)),c=o.map((f,m)=>{const d=f.map((u,h)=>{const S=o[wt(l-1,m+1)][h].clone().sub(o[ut(0,m-1)][h]),g=f[wt(r-1,h+1)].clone().sub(f[ut(0,h-1)]);return S.cross(g).normalize()});return[...f.map((u,h)=>u.clone().addScaledVector(d[h],-i/2)),...f.map((u,h)=>u.clone().addScaledVector(d[h],i/2)).reverse()]});return this.add(c,t,{corners:[0,r-1,r,2*r-1],sheet:r,...a})}lay(){const n=[];for(const o of this.parts){const{rows:c}=o,f=c[0].length,m=new Float64Array(f+1);for(const u of c)for(let h=0;h<f;h++)m[h+1]+=u[h].distanceTo(u[(h+1)%f])/c.length*(o.weigh?o.weigh[h]:1);for(let u=0;u<f;u++)m[u+1]+=m[u];const d=[0];for(let u=1;u<c.length;u++)d.push(d[u-1]+c[u].reduce((h,S,g)=>h+S.distanceTo(c[u-1][g]),0)/f);Object.assign(o,{A:m[f],L:d.at(-1),across:m,down:d,marks:o.corners?.map(u=>m[u])}),o.caps=[0,1].map(u=>{if(!o.ends[u])return null;const h=u?c.at(-1):c[0],S=h.reduce((C,R)=>C.add(R),new ie).divideScalar(f),g=h[1].clone().sub(h[0]).normalize(),p=new ie;for(let C=0;C<f;C++)p.add(h[C].clone().sub(S).cross(h[(C+1)%f].clone().sub(S)));const s=p.normalize().cross(g),A=h.map(C=>[C.clone().sub(S).dot(g),C.clone().sub(S).dot(s)]),T=[0,1].map(C=>ut(...A.map(R=>pn(R[C])),1e-4)),_={flat:A,ext:T,slot:-1};return ut(...T)>.006*o.size&&(_.slot=n.push([2*T[0]*o.dense,2*T[1]*o.dense])-1),_})}const t=this.parts.reduce((o,c)=>o+c.A*c.L*c.dense**2,0),i=.4*Math.sqrt(t+n.reduce((o,[c,f])=>o+c*f,0)),a=(o,c,f)=>{const m=Math.ceil(c*f/i),d=[0];for(let u=1;u<m;u++){const h=c*u/m;let S=d.at(-1)+1;for(;S<o.length-2&&pn(o[S+1]-h)<pn(o[S]-h);)S++;S<o.length-1&&S>d.at(-1)&&d.push(S)}return[...d,o.length-1]};for(const o of this.parts){const c=a(o.across,o.A,o.dense),f=a(o.down,o.L,o.dense);o.pieces=[];for(let m=0;m<f.length-1;m++)for(let d=0;d<c.length-1;d++){const[u,h,S,g]=[o.across[c[d]],o.across[c[d+1]],o.down[f[m]],o.down[f[m+1]]];o.pieces.push({j0:c[d],j1:c[d+1],i0:f[m],i1:f[m+1],a0:u,a1:h,d0:S,d1:g,slot:n.push([ut(h-u,.001)*o.dense,ut(g-S,.001)*o.dense])-1})}}const r=n.push([.001,.001])-1,l=up(n,n.length>160?.0028:.004);for(const o of this.parts){for(const c of o.pieces)c.box=l[c.slot];for(const c of o.caps)c&&(c.box=c.slot<0?null:l[c.slot])}this.dot=l[r]}cage(){const n=new Li(["part"]);return this.parts.forEach((t,i)=>{const{rows:a,across:r,down:l}=t,o=a[0].length,c=a.length,f=a.map(m=>m.map(d=>n.point([d.x,d.y,d.z],{part:i})));for(const{box:m,i0:d,i1:u,j0:h,j1:S,a0:g,a1:p,d0:s,d1:A}of t.pieces){const T=[];for(let _=d;_<=u;_++)T[_]=Array.from({length:S+1},(C,R)=>R<h?-1:n.uv(m[0]+(m[2]-m[0])*(r[R]-g)/(p-g||1),m[1]+(m[3]-m[1])*(l[_]-s)/(A-s||1)));for(let _=d;_<u;_++)for(let C=h;C<S;C++){if(t.bare?.[C])continue;const R=(C+1)%o;n.face([f[_][C],f[_][R],f[_+1][R],f[_+1][C]],[T[_][C],T[_][C+1],T[_+1][C+1],T[_+1][C]])}}for(const[m,d]of t.crease)for(let u=0;u<o;u++)n.crease(f.at(m)[u],f.at(m)[(u+1)%o],d);for(const[m,d]of t.seams)for(let u=0;u<c-1;u++)n.crease(f[u][m],f[u+1][m],d);for(const[m,d,u,h]of t.edges??[])n.crease(f[m][d],f[m][u],h);t.caps.forEach((m,d)=>{if(!m)return;const u=m.box??this.dot,h=(d?f[c-1]:f[0]).map((S,g)=>[S,n.uv(u[0]+(u[2]-u[0])*(.5+.5*m.flat[g][0]/m.ext[0]),u[1]+(u[3]-u[1])*(.5+.5*m.flat[g][1]/m.ext[1]))]);if(t.sheet){for(let S=0,g=h.length;S<t.sheet-1;S++){const p=[h[S],h[S+1],h[g-2-S],h[g-1-S]];d||p.reverse(),n.face(p.map(s=>s[0]),p.map(s=>s[1]))}return}d||h.reverse(),n.face(h.map(S=>S[0]),h.map(S=>S[1]))})}),n}painter(){const t=(i,a)=>i&&a.u>=i[0]-.0015&&a.u<=i[2]+.0015&&a.v>=i[1]-.0015&&a.v<=i[3]+.0015;return(i,a)=>{const r=this.parts[Xi(i.part)],l=r.pieces.length===1?t(r.pieces[0].box,i)?r.pieces[0]:null:r.pieces.find(c=>t(c.box,i)),o=1/r.size;if(i.p=r,i.id=r.id,i.k=o,i.back=0,i.ca=i.cl=0,i.wide=(r.sheet?r.across[r.sheet-1]:r.A)*o,l){const c=l.box;if(i.cap=0,i.turn=(l.a0+(l.a1-l.a0)*Da((i.u-c[0])/(c[2]-c[0])))/r.A,i.run=r.L?(l.d0+(l.d1-l.d0)*Da((i.v-c[1])/(c[3]-c[1])))/r.L:0,i.a=i.turn*r.A*o,i.l=i.run*r.L*o,i.edge=r.ends[0]||r.ends[1]?wt(i.l,r.L*o-i.l):9,r.marks)for(const f of r.marks)i.edge=wt(i.edge,pn(i.a-f*o),r.A*o-i.a+f*o);if(r.sheet){const f=r.across[r.sheet-1];i.back=i.turn*r.A>(f+r.across[r.sheet])/2?1:0,i.a=i.back?ut(0,r.A-i.turn*r.A)*o:i.a}}else{const c=t(r.caps[1]?.box,i)?1:0,f=r.caps[c];i.cap=c?1:-1,i.run=c,i.l=c*r.L*o,i.turn=0,i.a=0,f?.box?(i.ca=((i.u-f.box[0])/(f.box[2]-f.box[0])*2-1)*f.ext[0]*o,i.cl=((i.v-f.box[1])/(f.box[3]-f.box[1])*2-1)*f.ext[1]*o,i.edge=r.box2||r.marks?wt(f.ext[0]*o-pn(i.ca),f.ext[1]*o-pn(i.cl)):wt(...f.ext)*o-wn(i.ca,i.cl)):i.ca=i.cl=i.edge=0}i.edge=ut(0,i.edge),i.pm=i.px*o,a[3]=1,r.mat(i,a)}}geometry(n){this.dot||this.lay();const t=Yu(this.cage(),jr.on?ut(0,n-1):n);return t.setAttribute("occ",new tn(vp(t,!this.hung,this.fine),1)),t}build({name:n="Made thing",size:t=1024,levels:i=1,line:a=null,cast:r=!0,glow:l=!1,soon:o=!0,side:c=Mn,cutout:f=0,glass:m=!1,heat:d=!1}={}){this.dot||this.parts.sort((A,T)=>!!A.fair-!!T.fair);const u=this.geometry(i);a===null&&(u.computeBoundingBox(),a=mp(u.boundingBox.max.y-u.boundingBox.min.y)),m&&(a=0);const h=$r(u,t,this.painter(),{names:["part","occ"],soon:o,alpha:f>0||m,heat:d}),S=fp(n,h,{line:a?1:0,width:a,glow:l?h:h.userData.heat??null,side:m?Ft:c,cutout:f,glass:m}),g=new Zr,p={};let s=null;return this.nodes.forEach((A,T)=>{const _=this.nodes.length>1?gp(u,U=>this.parts[U].node===T):u;if(!_.index.count)return;let C=_.index.count;for(;C&&this.parts[Xi(_.attributes.part.getX(_.index.getX(C-1)))].fair;)C-=3;for(const U of["part","occ"])(_!==u||this.nodes.length===1)&&_.deleteAttribute(U);const R=dp(_,S,{cast:r});if(C<_.index.count&&_.groups[1]&&(_.groups[1].count=C),s?R.material=s:s=R.material,!T)return void g.add(R);const L=new Zr;L.name=A.name,L.position.copy(A.at),R.position.copy(A.at).negate(),L.add(R),g.add(L),p[A.name]=L}),{group:g,nodes:p,map:h,mesh:g.children[0]}}far({size:n=512,levels:t=0,ink:i="#7a3a34"}={}){const a=this.geometry(t),r=$r(a,n,this.painter(),{names:["part","occ"],soon:!0});return _p(a,r,i)}}const Da=e=>wt(1,ut(0,e));function hp(e,n){const t=[];for(let i=0;i<e.length-1;i++){const[a,r,l,o]=[e[ut(0,i-1)],e[i],e[i+1],e[wt(e.length-1,i+2)]];for(let c=0;c<=n;c++){const f=c/(n+1),m=wn(l[0]-r[0],l[1]-r[1]),d=(p,s)=>{const A=wn(s[0]-p[0],s[1]-p[1])||1;return[(s[0]-p[0])/A*m,(s[1]-p[1])/A*m]},u=d(a,l),h=d(r,o),S=f*f,g=S*f;t.push([0,1].map(p=>(2*g-3*S+1)*r[p]+(g-2*S+f)*u[p]+(3*S-2*g)*l[p]+(g-S)*h[p]))}}return t.push(e.at(-1)),t}const mp=e=>.005*ut(.05,e/2.3)**.75;function _p(e,n,t){const i=e.attributes.position.count,a=new Ve(t).toArray(),r=new Wn;for(const l of["position","normal","uv"])r.setAttribute(l,e.attributes[l]);return r.setIndex(e.index),r.setAttribute("color",new tn(Float32Array.from({length:3*i},(l,o)=>a[o%3]),3)),r.setAttribute("shade",new tn(new Float32Array(3*i),3)),r.setAttribute("glow",new tn(new Float32Array(i),1)),r.userData.map=n,n.userData.keep=!0,r}function gp(e,n){const t=e.attributes.part.array,i=e.index.array,a=new Map,r=[],l=[];for(let c=0;c<i.length;c+=3)if(n(Xi(t[i[c]])))for(let f=0;f<3;f++){const m=i[c+f];a.has(m)||a.set(m,r.push(m)-1),l.push(a.get(m))}const o=new Wn;for(const[c,f]of Object.entries(e.attributes)){const m=f.itemSize,d=new Float32Array(r.length*m);r.forEach((u,h)=>{for(let S=0;S<m;S++)d[h*m+S]=f.array[u*m+S]}),o.setAttribute(c,new vn(d,m))}return o.setIndex(r.length>65535?new $i(l,1):new Zi(l,1)),o}function vp(e,n=!0,t=1){e.computeBoundingBox();const{min:i,max:a}=e.boundingBox,r=a.clone().sub(i),l=ut(r.x,r.y,r.z,.05)/(64*t),o=[r.x,r.y,r.z].map(p=>ya(p/l)+3),c=new Uint8Array(o[0]*o[1]*o[2]),f=e.attributes.position.array,m=e.attributes.normal.array,d=e.index.array,u=(p,s,A)=>{if(n&&s<0&&i.y<l*4)return 1;const T=ei((p-i.x)/l)+1,_=ei((s-i.y)/l)+1,C=ei((A-i.z)/l)+1;return T<0||_<0||C<0||T>=o[0]||_>=o[1]||C>=o[2]?0:c[T+o[0]*(_+o[1]*C)]};for(let p=0;p<d.length;p+=3){const[s,A,T]=[3*d[p],3*d[p+1],3*d[p+2]],_=ut(wn(f[A]-f[s],f[A+1]-f[s+1],f[A+2]-f[s+2]),wn(f[T]-f[s],f[T+1]-f[s+1],f[T+2]-f[s+2])),C=wt(40,ya(_/(l*.8)));for(let R=0;R<=C;R++)for(let L=0;L<=C-R;L++){const U=R/C,E=L/C,M=[0,1,2].map(w=>ei((f[s+w]+(f[A+w]-f[s+w])*U+(f[T+w]-f[s+w])*E-[i.x,i.y,i.z][w])/l)+1);c[M[0]+o[0]*(M[1]+o[1]*M[2])]=1}}const h=[2,3.2,5,8],S=[1,.8,.5,.25],g=new Float32Array(f.length/3);for(let p=0;p<g.length;p++){const[s,A,T]=[m[3*p],m[3*p+1],m[3*p+2]],_=wn(T,s)||1,[C,R,L]=pn(A)>.95?[1,0,0]:[T/_,0,-s/_],[U,E,M]=[A*L-T*R,T*C-s*L,s*R-A*C];let w=0;for(let y=0;y<7;y++){const O=y?.5:1,B=y?.866:0,k=y*1.0472,V=s*O+(C*rn(k)+U*Jt(k))*B,K=A*O+(R*rn(k)+E*Jt(k))*B,H=T*O+(L*rn(k)+M*Jt(k))*B;for(let re=0;re<4;re++)if(u(f[3*p]+V*h[re]*l,f[3*p+1]+K*h[re]*l,f[3*p+2]+H*h[re]*l)){w+=S[re];break}}g[p]=w/7}return g}function Gp(e,n,t=4,i=0){const a=e.geometry,r=a.attributes.position,l=new Float32Array(r.count*3),o=new Float32Array(r.count*3);for(let c=0;c<r.count;c++){const[f,m,d]=n(r.getX(c),r.getY(c),r.getZ(c));for(let u=0;u<3;u++)l[3*c+u]=d[u]*f*rn(m),o[3*c+u]=-d[u]*f*Jt(m),i&&(r.array[3*c+u]+=i*d[u]*f)}return i&&(a.computeBoundingBox(),a.computeBoundingSphere()),a.morphAttributes.position=[new vn(l,3),new vn(o,3)],a.morphTargetsRelative=!0,e.updateMorphTargets(),c=>{const f=.75+.25*Jt(c*.9+1);e.morphTargetInfluences[0]=f*Jt(c*t),e.morphTargetInfluences[1]=f*rn(c*t)}}const{PI:Sp,sin:Ln,cos:ci,abs:Et,max:sn,min:Bt,floor:zt,round:uo,hypot:fi,atan2:Ep}=Math,po=2*Sp,Ce=(e,n,t,i)=>Le(e-t*i*.75,e+t*i*.75,n),Xe=e=>e-zt(e),ho=tr(21),mo=tr(77),be=(e,n,t)=>.68*ho(e,n,t)+.42*mo(1.7*e+1.1*t+.6*n,1.8*n-.7*e,1.7*t-1.1*e),pt=(e,n,t)=>.68*mo(e,n,t)+.42*ho(1.6*e-1.2*t-.5*n,1.8*n+.8*e,1.6*t+1.2*e),Ia=le("#5a2436",{deep:.6}),Mp=le("#e6c88e"),It=e=>.16*e.ny-.62*Le(.16,.85,e.occ)+.07*be(e.x*2.1,e.y*2.1,e.z*2.1),j=[0,0,0,1];function Pt(e,n,{foot:t=.35,much:i=.75}={}){const a=.35*pt(e.x*7,e.y*7,e.z*7);Z(n,Ia(.1+.25*e.ny,j),i*Le(.5,.86,e.occ+.3*a)*.8),t&&Z(n,Ia(.18,j),i*(1-Le(0,t,e.y+t*a))*.62)}function Xn(e,n,t=1){if(!t)return;const i=e.ny+.5*pt(e.x*3.1,3,e.z*3.1)-.5*(1-t);Z(n,Mp(.05+.1*be(e.x*9,0,e.z*9),j),.85*Ce(.98,i,e.px,6)*(e.ny>.6?1:0))}function ai(e,{grain:n=46,worn:t=.5,foot:i=.35,sand:a=0,knots:r=.3,dark:l=null,rough:o=1}={}){const c=le(e,{rich:.35}),f=le(e,{glow:.9}),m=le(l??"#3f1f2c",{deep:.4}),d=nr(5);return(u,h)=>{const S=It(u)+.16*(u.id-.5),g=u.pm;if(u.cap){const L=fi(u.ca,u.cl),U=Ep(u.cl,u.ca);c(S+.12,h);const E=L*85+.9*be(u.ca*30,u.cl*30,u.id*40);Z(h,c(S-.22,j),We(Xe(E)-.5,.17,g*85)*.9);const M=Et(Ln(U*1.5+u.id*9))*L;return Z(h,m(0,j),We(M,.0022*(1+L*30),g)*Le(.1,.4,L*30)*.8),Z(h,f(S+.42,j),1-Ce(.0045,u.edge,g,1)),Pt(u,h,{foot:i})}const p=u.id*57,s=u.a*n+.55*be(u.l*1.7,u.a*5,p)+.18*be(u.l*9,u.a*30,p),A=zt(s),T=Xe(s),_=er(A,u.id*9);c(S+.15*(_>.7?1:_>.3?0:-1)*o,h),Z(h,f(S+.34,j),Ce(.34,be(u.l*3.1,A,p),g,3)*We(T-.45,.24,g*n)*.65),Z(h,m(.15,j),We(Bt(T,1-T),.085,g*n)*Le(-.15,.2,be(u.l*4.3,A*1.7,p+4))*.75);const C=r&&d(u.a*5,u.l*3.1,p,r*.4);if(C&&C.f<.3){const L=fi(C.dx*1.6,C.dy*.8);Z(h,m(.25,j),We(L-.1,.02,g*5)*.8),Z(h,m(.05,j),(1-Ce(.05,L,g,5))*.85)}const R=.006*pt(u.l*21,u.a*21,p)+.003*be(u.l*60,0,p);Z(h,f(S+.4,j),(1-Ce(.0085*t*2,u.edge+R,g,1))*(t?.9:0)),Z(h,m(.1,j),Ce(.6,pt(u.l*26,u.a*14,p+9),g,26)*(1-Ce(.014,u.edge,g,1))*.7),Pt(u,h,{foot:i}),Xn(u,h,a)}}function Vp(e="#f3dfb4",{foot:n=.3,scale:t=1,sand:i=.6,old:a=.4}={}){const r=le(e,{cool:30,rich:.5,deep:.62}),l=le("#d99a4e"),o=le("#5a2c38",{deep:.4}),c=le("#fff6dc"),f=Wt(9),m=Wt(12);return(d,u)=>{const h=d.px*(1/t),[S,g,p]=[d.x/t,d.y/t,d.z/t],s=It(d)+.06,A=be(S*4,g*4,p*4)+.4*pt(S*13,g*13,p*13);if(r(s+.1*Ce(.1,A,h,6)-.05,u),Z(u,l(s+.15,j),Ce(.42-.2*a,A*.8-.35*d.ny+.6*d.occ,h,5)*.55),d.cap){const U=m(S*60,g*60,p*60);l(s-.1,u),Z(u,o(.1,j),(1-Ce(.42,U.f1,h,60))*.8),Z(u,c(.3,j),1-Ce(.006*t,d.edge,d.pm,1));return}const T=26/t,_=d.a*T+.8*be(d.l*3/t,d.a*4,d.id*31),C=Xe(_),R=Le(.12,.3,pt(d.l*2.6/t,zt(_)*1.3,d.id*17));Z(u,o(.12,j),We(Bt(C,1-C),.05*R+.004,d.pm*T)*R*.8),Z(u,c(.4,j),We(Bt(C,1-C)-.1,.035,d.pm*T)*R*.5);const L=f(S*34,g*34,p*34);Z(u,o(.25,j),(1-Ce(.2,L.f1,h,34))*(L.id<.3?.7:0)*Le(0,.3,.4*A+.3*d.occ)),Z(u,c(.45,j),Ce(.86,d.ny+.25*be(S*9,g*9,p*9),h,9)*.75),Pt(d,u,{foot:n,much:.6}),Xn(d,u,i)}}function kp(e="#dc9a5c",{foot:n=.7,bricks:t=.35,band:i=null,sand:a=.5,straw:r=1}={}){const l=le(e,{rich:.4}),o=le("#a85a3a"),c=le("#e0b27c"),f=le("#5a2832",{deep:.4}),m=le("#f2cf7e"),d=Wt(14),u=nr(31);return(h,S)=>{const{x:g,y:p,z:s,px:A}=h,T=h.cap?g+s:h.a,_=h.cap?s:h.l,C=It(h)+.05*Le(0,2.5,p),R=d(T*3.4,_*5.2,h.id*60),L=.5*(R.id-.5)+.6*(_*5.2-R.cy);if(l(C+.09*L,S),Z(S,l(C-.2,j),We(R.f2-R.f1,.035,A*4.5)*Le(-.1,.25,be(T*3,_*3,2))*.6),Z(S,l(C+.24,j),We(R.f2-R.f1-.1,.035,A*4.5)*Le(0,.35,be(T*3,_*3,2))*.6),Z(S,l(C+.16,j),Ce(.3,pt(T*.9,_*.9,h.id*9)+.2*be(T*6,_*6,4),A,2)*.5),i&&!h.cap){const w=i(h,T,_);w&&w[0]>0&&Z(S,w[1](C+(w[2]??0),j),w[0]*(1-.75*Ce(.44,be(T*8,_*8,7),A,14)))}if(r){const w=u(T*11,_*11,h.id*20,.2);if(w.f<.6){const y=w.id*po,O=w.dx*ci(y)+w.dy*Ln(y),B=-w.dx*Ln(y)+w.dy*ci(y);Z(S,m(.1,j),We(B,.022,A*11)*We(O,.2,A*11)*.8)}}const U=pt(T*1.25+7,_*1.25,h.id*44)+.28*be(T*5,_*5,8)+.09*be(T*17,_*17,8)+.3*(1-Le(0,.8,p)),E=1.02-t;if(t&&!h.cap&&U>E-.06){const w=_/.14,y=zt(w),O=T/.31+y%2*.5,B=zt(O),k=Bt(Bt(Xe(w),1-Xe(w))*.14,Bt(Xe(O),1-Xe(O))*.31),V=Ce(E,U,A,3);Z(S,f(.1,j),Ce(E-.035,U,A,3)*.8),Z(S,o(C-.05+.25*(er(y,B)-.5)-.25*Le(.02,0,Xe(w)*.14),j),V),Z(S,c(C-.45,j),V*(1-Ce(.012,k+.004*be(T*40,_*40,1),A,1)))}const M=d(T*1.1+5,_*1.1,60+h.id*20);Z(S,f(.1,j),We(M.f2-M.f1+.05*be(T*14,_*14,0),.008,A*1.2)*Le(.2,.45,pt(T*1.7,_*1.7,3))*.75),Z(S,l(C+.4,j),(1-Ce(.02,h.edge+.012*be(T*12,_*12,2),A,1))*.7),Pt(h,S,{foot:n,much:.85}),Xn(h,S,a)}}function Tp(e="#c8623a",{trim:n="#f3d9a4",dark:t="#4a2030",bands:i=[[.55,.6,"line"],[.62,.76,"teeth"],[.78,.83,"line"]]}={}){const a=le(e,{rich:.35}),r=le(n),l=le(t,{deep:.4});return(o,c)=>{const f=o.pm,m=It(o)+.05*be(o.x*9,o.y*9,o.z*9),d=o.l*70+.6*be(o.turn*6,o.l*5,o.id*9);a(m+.05*(Xe(d)-.5),c),Z(c,a(m+.28,j),We(Xe(d)-.7,.1,f*70)*Le(0,.3,be(o.turn*5,zt(d),o.id*5))*.5);for(const[u,h,S]of i){if(o.cap||o.run<u||o.run>h)continue;const g=(o.run-u)/(h-u),p=uo(o.p.A*o.k/sn(.03,(h-u)*o.p.L*o.k*.9)),s=Xe(o.turn*p),A=f*p/(o.p.A*o.k),T=S==="line"?1:S==="teeth"?Ce(0,1-2*Et(s-.5)-g,A,2):S==="dots"?1-Ce(.3,fi(s-.5,g-.5),A,1):We(g-.5-.3*Ln(s*po),.16,A);Z(c,r(m+.05,j),T*(1-.8*Ce(.4,pt(o.x*21,o.y*21,o.z*21),o.px,21))*.95)}Z(c,l(.05,j),Ce(.52,pt(o.x*6,o.y*6,o.z*6)+.4*be(o.x*2,o.y*2,o.z*2),o.px,7)*.5),Z(c,a(m+.5,j),Ce(.78,o.ny+.2*be(o.x*14,o.y*14,o.z*14),o.px,14)*.5),Pt(o,c,{foot:.06,much:.7})}}function _o(e="#f2e2bf",{trim:n="#d2603a",thread:t="#fff1cf",hem:i=.03,seam:a=0,pattern:r=null,patches:l=0,foot:o=.5,weave:c=150,sand:f=0,stain:m=.5}={}){const d=le(e,{cool:26,rich:.5,deep:.62}),u=n&&le(n,{rich:.3}),h=le(t),S=le("#5a2c3a",{deep:.4}),g=le("#c98a4a"),p=Wt(41);return(s,A)=>{const{a:T,l:_}=s,C=s.pm,R=It(s)-.1*s.back+.05*be(T*3,_*3,s.id*8);if(d(R,A),C*c<1.2){const L=T*c,U=_*c,E=(zt(L)+zt(U))%2;Z(A,d(R-.1,j),We(Xe(E?L:U)-.5,.14,C*c)*.45)}if(Z(A,d(R+.22,j),Ce(.36,be(T*2.1,_*6,s.id*20)+.3*pt(T*9,_*24,2),C,8)*.45),Z(A,g(R+.1,j),m*Ce(.4,pt(T*1.6,_*1.6,s.id*30)+.3*be(T*7,_*7,1)-.25*Le(0,1.2,s.y),C,5)*.4),r){const L=r(s);L&&L[0]>0&&Z(A,L[1](R+(L[2]??.05),j),L[0]*(1-.55*Ce(.5,be(s.x*9,s.y*13,s.z*9),s.px,16)))}if(l){const L=p(T*1.3,_*1.3,s.id*9);if(L.id<l){const U=(T*1.3-L.cx)*ci(L.id*40)+(_*1.3-L.cy)*Ln(L.id*40),E=-(T*1.3-L.cx)*Ln(L.id*40)+(_*1.3-L.cy)*ci(L.id*40),M=.19-sn(Et(U),Et(E)*1.25);Z(A,S(.2,j),Ce(-.012,M,C,1.3)*.8),Z(A,g(R+.25,j),Ce(0,M,C,1.3)),Z(A,h(.2,j),We(M-.03,.007,C)*(Xe((Et(U)>Et(E)*1.25?E:U)*16)<.6?1:0))}}if(a){const L=Et(T-uo(T/a)*a);Z(A,S(.2,j),We(L,.0025,C)*.75),Z(A,d(R+.3,j),We(L-.008,.003,C)*.8),Z(A,h(.1,j),We(L-.02,.003,C)*(Xe(_*24)<.55?.9:0))}if(u&&i){const L=s.edge;Z(A,u(R+.02*be(T*9,_*9,3),j),1-Ce(i,L,C,1)),Z(A,S(.15,j),We(L-i,.0024,C)*.8),Z(A,h(.1,j),We(L-i*.72,.0026,C)*(Xe((T+_)*26)<.55?.9:0))}Pt(s,A,{foot:o,much:.6}),Xn(s,A,f)}}function xp(e="#a4532f",{stitch:n="#f2cf8e",inset:t=.014,worn:i=1,foot:a=0,tooled:r=null}={}){const l=le(e,{rich:.35}),o=le("#3a1826",{deep:.4}),c=n&&le(n),f=Wt(8);return(m,d)=>{const u=m.pm,{a:h,l:S}=m,g=It(m)+.05,p=f(h*95,S*95,m.id*40);if(l(g+.09*(p.id-.5)+.08*be(h*6,S*6,m.id*8),d),u*95<.9&&Z(d,o(.15,j),(1-Ce(.07,p.f2-p.f1,u,95))*.4),Z(d,l(g+.36,j),Ce(.45,pt(h*9,S*9,m.id*10)+.35*m.ny,u,9)*.45*i),r){const s=r(m);s>0&&Z(d,o(.1,j),s*.7)}Z(d,l(g+.5,j),(1-Ce(.0035,m.edge+.002*be(h*40,S*40,0),u,1))*.85),Z(d,o(.1,j),We(m.edge-.0065,.0016,u)*.6),c&&m.edge<1&&Z(d,c(.1,j),We(m.edge-t,.0019,u)*(Xe((h+S)*60)<.6?1:0)),Pt(m,d,{foot:a,much:.6})}}function Na(e="#77718a",{rust:n=.35,dents:t=38}={}){const i=le(e,{rich:.4,deep:.8,glow:.95}),a=le("#a8502e"),r=le("#241a30",{deep:.4}),l=Wt(3);return(o,c)=>{const f=o.px,{x:m,y:d,z:u}=o,h=l(m*t,d*t,u*t),S=o.ny+.35*(h.id-.5)+.2*(d*t-h.cy);i(-.1-.5*Le(.2,.8,o.occ),c),Z(c,i(-.5,j),1-Ce(-.25,S,f,t*.5)),Z(c,i(.55,j),Ce(.5,S,f,t*.5)*.9),Z(c,i(.95,j),Ce(.86,S,f,t*.5)),Z(c,i(.8,j),(1-Ce(.0035,o.edge,o.pm,1))*.9),Z(c,r(.2,j),We(be(m*19+d*8,d*19,u*19),.02,f*19)*.3),Z(c,a(.05+.2*be(m*30,d*30,u*30),j),n*Ce(.62-.4*n,pt(m*8,d*8,u*8)+.5*o.occ+.25*be(m*26,d*26,u*26),f,14)),Z(c,r(0,j),Le(.6,.9,o.occ)*.6)}}function Ap(e="#e0b878",{lay:n=34}={}){const t=le(e,{rich:.4}),i=le("#5a2c30",{deep:.4});return(a,r)=>{const l=It(a),o=a.l*n+a.turn*2,c=Xe(o);t(l+.35*(.5-Et(c-.45))-.05,r),Z(r,t(l+.35,j),We(Xe(o*4)-.5,.16,a.pm*n*4)*.25),Z(r,i(.1,j),We(Bt(c,1-c),.09,a.pm*n)*.85),Pt(a,r,{foot:.1,much:.5})}}function Rp(e="#e4b652",{course:n=.42,foot:t=0,sand:i=0}={}){const a=le(e,{rich:.4,deep:.66}),r=le("#6e3626",{deep:.45}),l=le("#9aa044"),o=le("#c9703a");return(c,f)=>{const m=c.pm,d=c.cap?c.ca*3:c.a,u=c.cap?c.cl:c.l,h=.06*be(d*9,0,3)+.035*be(d*41,0,5),S=(u+h)/n,g=zt(S),p=Xe(S),s=d*85+1.4*be(u*2.5,d*3,g*7),A=zt(s),T=er(A,g*3+c.id*9),_=It(c)+.02;a(_+.2*(T-.5)+.22*Le(.35,.02,p)-.42*Le(.72,1,p),f),T>.93?Z(f,l(_,j),.7):T<.08&&Z(f,o(_,j),.7),Z(f,r(.15,j),We(Bt(Xe(s),1-Xe(s)),.11,m*85)*Le(-.2,.25,pt(u*5,A,g))*.6),Z(f,a(_+.5,j),We(Xe(s)-.5,.16,m*85)*(T>.75?.7:0)*Le(.5,.1,p)),Z(f,r(.05,j),Le(.955,.985,p)*.85),Pt(c,f,{foot:t,much:.7}),Xn(c,f,i)}}function Wp(e="#4fa07c",{tip:n="#e2453a",foot:t="#c9d68a",spots:i="#cdeec6",many:a=.5,lines:r=0,edge:l=null,dark:o="#1c4a44"}={}){const c=le(e,{cool:34,rich:.2,deep:.62}),f=le(n,{rich:.3}),m=le(t),d=le(i),u=le(o,{deep:.4}),h=l&&le(l),S=Wt(17);return(g,p)=>{const s=g.pm,A=g.run,T=.07*be(g.a*40,g.l*12,g.id*30),_=It(g)+.14*g.ny+.06;if(c(_,p),Z(p,c(_+.24,j),Ce(.45,be(g.l*7,zt(g.turn*14),g.id*20),s,5)*.45),r){const C=g.turn*r;Z(p,u(.2,j),We(Bt(Xe(C),1-Xe(C)),.05,s*r/(g.p.A*g.k))*.5)}if(Z(p,m(_+.1,j),.85*(1-Le(.02,.24,A+T))),a){const C=S(g.a*32,g.l*24,g.id*50);C.id<a&&Z(p,d(_+.2,j),(1-Ce(.12+.16*C.id,C.f1,s,28))*Le(.95,.6,A)*.9)}Z(p,f(_+.1,j),Ce(.8,A+T,s,1/sn(.05,g.p.L*g.k))),h&&Z(p,h(_+.1,j),1-Ce(.006,g.edge,s,1)),Pt(g,p,{foot:.12,much:.65})}}function Xp(e,{gloss:n=.7,gleam:t=.9,blush:i=null,foot:a=0,freckles:r=0,freckle:l="#fff0c0",more:o=null}={}){const c=le(e,{rich:.3,deep:.62}),f=i&&le(i),m=le("#fff4da"),d=le(l),u=Wt(29);return(h,S)=>{const g=It(h)+.12*h.ny+.05;if(c(g,S),f&&Z(S,f(g,j),Le(-.1,.35,h.nx*.5+h.ny*.4+.5*be(h.x*9,h.y*9,h.z*9))*.85),o&&o(h,g,S),r){const p=u(h.x*r,h.y*r,h.z*r);Z(S,d(.1,j),(1-Ce(.16,p.f1,h.px,r))*(p.id<.6?.85:0))}n&&Z(S,m(.6,j),Ce(t,h.ny*.78-h.nx*.45+h.nz*.42+.04*pt(h.x*40,h.y*40,h.z*40),h.px,12)*n),Pt(h,S,{foot:a,much:.6})}}function qp(e,{lift:n=0,much:t=.5,...i}={}){const a=le(e,i);return(r,l)=>{a(It(r)+n+.05*be(r.x*23,r.y*23,r.z*23),l),t&&Pt(r,l,{foot:0,much:t})}}function Yp(e="#5fa53c",{veins:n=8,dry:t=.35,scorch:i="#d8883a",back:a="#a9c768",foot:r=.05,rim:l=null,line:o="#1d4a34"}={}){const c=le(e,{cool:32,rich:.15,deep:.6,glow:.62}),f=le(a),m=le(i),d=le(o,{deep:.4}),u=l&&le(l);return(h,S)=>{const g=h.a/(h.wide||1)*2-1,p=h.run,s=h.pm/sn(.01,h.wide),A=.04+.2*h.ny-.34*Le(.3,.95,h.occ)+.14*(h.id-.5);c(A+.16*(p-.4)+(g>0?-.13:.05),S),h.back&&Z(S,f(A-.14,j),.6);const T=p*n-Et(g)*2.1+h.id*3,_=Xe(T);Z(S,c(A+.34,j),We(_-.62,.17,s*n*.6)*Le(.95,.5,Et(g))*Le(.02,.16,Et(g))*.55),Z(S,d(.2,j),We(Bt(_,1-_),.04,s*n*.6)*Le(.92,.7,Et(g))*.55),Z(S,f(A+.25,j),We(g,.075*(1-.7*p),s*2)),Z(S,d(.15,j),We(Et(g)-.1*(1-.7*p),.03,s*2)*.7);const C=.35*be(h.x*26,h.y*26,h.z*26);t&&Z(S,m(A+.1,j),Ce(1.02-.3*t,sn(Et(g),p*1.02)+C*.6+.2*(h.id-.6),s,2)*.9),u&&Z(S,u(A+.1,j),Le(.8,.9,Et(g))),Z(S,d(.05,j),Le(.93,.97,Et(g))*.8),Pt(h,S,{foot:r,much:.55})}}function Kp(e,{tip:n=null,size:t=70,husk:i="#7a2a30"}={}){const a=le(e,{rich:.3}),r=n&&le(n),l=le(i,{deep:.5}),o=Wt(47);return(c,f)=>{const m=o(c.x*t,c.y*t*.8,c.z*t),d=m.cy-c.y*t*.8,u=It(c)+.1*c.ny+.22*(m.id-.5)-.3*d;a(u,f),r&&Z(f,r(u+.05,j),Le(.45,.8,c.run+.5*(m.id-.5))),Z(f,a(u+.6,j),(1-Ce(.2,fi(m.f1,0)+.5*(d+.18),c.px,t))*.7),Z(f,l(.05,j),(1-Ce(.09,m.f2-m.f1,c.px,t))*.8)}}function $p(e="#8a4a34",{crumbs:n=11,cracked:t=0}={}){const i=le(e,{rich:.4,deep:.65}),a=le("#dcae72"),r=le("#4a2230",{deep:.4}),l=Wt(19),o=nr(7);return(c,f)=>{const{x:m,y:d,z:u,px:h}=c,S=.12*c.ny-.12+.08*be(m*2.3,1,u*2.3);i(S,f);const g=l(m*n,d*n,u*n);Z(f,i(S+.2*(g.id-.3),j),.8),Z(f,r(.1,j),(1-Ce(t?.12:.07,g.f2-g.f1+.08*pt(m*40,d*40,u*40),h,n))*(t?.95:.7)),Z(f,a(S+.15,j),Ce(.55,9*(d-.045)+.7*be(m*5,0,u*5)+.3*pt(m*17,0,u*17),h,12)*.75),Z(f,r(0,j),Le(.035,0,d+.02*be(m*9,0,u*9))*.55);const p=o(m*14,d*14,u*14,.2);p.f<.5&&Z(f,a(.3,j),(1-Ce(.16,p.f,h,14))*.8)}}function Zp(e,{foot:n="#e8602a",line:t="#8a3a2a"}={}){const i=le(e,{rich:.3,glow:.7}),a=le(n,{rich:.3}),r=le(t);return(l,o)=>{const c=Et(l.a/(l.wide||1)*2-1),f=.2+.05*l.ny+.08*(l.id-.5);i(f+.18*(l.run-.5),o),Z(o,a(f,j),Le(.42,.05,l.run+.12*c)*.85),Z(o,a(f,j),We(Xe(c*2.5)-.5,.07,l.pm*5/sn(.004,l.wide))*Le(.85,.4,l.run)*.45),Z(o,r(.1,j),Le(.93,1,sn(c,l.run))*.45)}}function jp(e="#5a4448",{foot:n="#c9a884",rings:t=14,gleam:i=.8}={}){const a=le(e,{rich:.3,deep:.6}),r=le(n),l=le("#2f1a28",{deep:.4}),o=le("#fff0d8");return(c,f)=>{const{x:m,y:d,z:u,px:h}=c,S=It(c)+.08*c.ny,g=c.run*t+.25*be(c.turn*6,c.run*9,c.id*20),p=Xe(g);a(S+.16*(p-.4),f),Z(f,r(S+.14*(p-.4),j),Le(.62,.05,c.run+.12*be(m*6,d*6,u*6))),Z(f,l(.12,j),We(Bt(p,1-p),.06,h*t/sn(.05,c.p.L))*Le(.9,.6,c.run)*.8),Z(f,o(.4,j),Ce(.7,c.ny+.2*be(m*9,d*9,u*9),h,9)*.45*i),Pt(c,f,{foot:.15,much:.6})}}function Qp(e="#dfbf76"){const n=le(e,{rich:.2}),t=le("#c9a45a");return(i,a)=>{const{x:r,y:l,z:o,px:c}=i;n(.1*i.ny-.08,a);const f=Xe(o*2.2+.35*r+.8*be(r*.7,l,o*.7));Z(a,t(.02,j),We(f-.5,.05,c*2.2)*Le(-.2,.25,be(r*.9+4,0,o*1.4))*.6)}}const{PI:Ht,sin:Qe,cos:Mt,abs:kt,max:go,min:ir,floor:Vn,hypot:Cp,sqrt:vo}=Math,vt=2*Ht,St={wood:ai("#b8733f"),light:ai("#d49a58",{grain:40}),dark:ai("#7d4433"),iron:Na("#77718a"),gold:Na("#e2a93c",{rust:.05,dents:26}),rope:Ap(),hide:xp("#a4532f"),straw:Rp("#e8bd5a",{course:.16}),sack:wp()};function wp(){const e=_o("#dcb172",{trim:null,hem:0,weave:90,foot:.12,patches:.22,stain:.8}),n=le("#dcb172",{rich:.4}),t=le("#b8442f"),i=le("#5a2c30",{deep:.4}),a=[0,0,0,1],r=(l,o)=>{for(let c=0;c<3;c++)l[c]+=(a[c]-l[c])*o};return(l,o)=>{if(e(l,o),l.cap)return;const c=Qe(l.turn*vt*7+l.id*9+2.5*Qe(l.l*9))*Le(.45,.78,l.run)+.7*Qe(l.turn*vt*4+l.l*14)*Le(.3,.05,l.run);n(-.3,a),r(o,Ce(.45,-c,l.pm,12)*.6),n(.45,a),r(o,Ce(.62,c,l.pm,12)*.5),t(.05+.15*l.ny,a);for(const m of[.34,.385])r(o,1-Le(.011-l.pm,.011+l.pm,kt(l.run-m)*l.p.L*l.k));const f=kt(l.turn-.31)*l.p.A*l.k;i(.1,a),r(o,(1-Le(.002,.002+l.pm,f))*.8),r(o,(1-Le(.012,.012+l.pm,f))*(1-Le(.1,.14+l.pm*30,kt(Xe(l.l*32)-.5)))*.8)}}function Jp(e,{s:n=.9,open:t=!1,planks:i=4}={}){const{wood:a,light:r,iron:l}=St,o=n/2,c=n/i,f=.045*vo(n);if((d=>{for(const u of[0,1,2,3])e.put({turn:u*Ht/2},()=>{for(let h=0;h<i;h++){const S=d+c*(h+.5),g=.012*(.5+e.r());e.board([-o+.02,S,o-f/2],[o-.02,S+(e.r()-.5)*.012,o-f/2+(e.r()-.5)*.012],c-g,f,e.r()<.3?r:a,{up:[0,0,1]})}u%2===0&&e.board([-o+.1,d+.1,o+.012],[o-.1,d+n-.1,o+.012],c*.55,f*.8,r,{up:[0,0,1]}),e.board([o-.03,d-.01,o-.03],[o-.03,d+n+.015,o-.03],.085,.085,r,{up:[0,0,1]});for(const h of[.13,n-.13])e.board([o-.2,d+h,o+.018],[o+.016,d+h,o+.018],.05,.012,l,{up:[0,0,1]}),e.board([o+.018,d+h,o+.016],[o+.018,d+h,o-.2],.05,.012,l,{up:[1,0,0]})})})(0),t)e.board([-o+.05,n*.5,0],[o-.05,n*.5,0],n-.1,f,a);else for(let d=0;d<i;d++)e.board([-o,n+.004,-o+c*(d+.5)],[o,n+.004+(e.r()-.5)*.01,-o+c*(d+.5)],c-.014,f,e.r()<.35?r:a,{up:[0,1,0]})}const bp=(()=>{const e=ai("#b06a3c",{grain:60}),n=le("#3f1f2c",{deep:.4}),t=[0,0,0,1];return(i,a)=>{const r=i.cap;r&&(i.cap=0,i.a=i.ca+1,i.l=i.cl+1,i.edge=1,i.id+=.31*Vn(i.ca*9)),e(i,a),i.cap=r;const l=i.cap?0:14,o=i.cap?Xe(i.ca*9):Xe(i.turn*l),c=(i.cap?1/9:i.p.A*i.k/l)*ir(o,1-o),f=Vn(i.cap?i.ca*9:i.turn*l)*.618;for(let d=0;d<3;d++)a[d]*=.9+.2*Xe(f);n(.1,t);const m=1-Le(.003-i.pm,.003+i.pm,c);for(let d=0;d<3;d++)a[d]+=(t[d]-a[d])*m*.85}})();function eh(e,{h:n=1,r:t=.42}={}){const i=r=>t*(.84+.16*Qe(Ht*ir(1,go(0,r)))),a=[0,.03,.25,.5,.75,.97,1].map(r=>[i(r),r*n]);e.lathe([[i(0)*.9,.045*n],[i(0)*.93,0],...a,[i(1)*.92,n],[i(1)*.9,n*.955]],bp,{segs:16});for(const r of[.13,.3,.7,.87])e.lathe([[i(r-.03)+.002,(r-.034)*n],[i(r-.03)+.014,(r-.03)*n],[i(r+.03)+.014,(r+.03)*n],[i(r+.03)+.002,(r+.034)*n]],St.iron,{segs:16,ends:[!1,!1]})}function th(e,{h:n=.62,r:t=.24,tied:i=!0,lean:a=.05}={}){const r=e.r()*9,l=[[.55,0],[.93,.05],[1.06,.2],[1,.45],[.8,.68],[.42,.82],...i?[[.24,.87],[.36,.94],[.44,1.02]]:[[.62,.86],[.7,.92],[.6,.9],[.5,.8]]],o=e.lathe(l.map(([c,f])=>[c*t,f*n]),St.sack,{segs:14,round:1,shape:(c,f)=>1+.07*Qe(3*c+r+f*5)+(f>.72*n?.14*Qe(7*c+r):.03*Qe(7*c))});for(const c of o.rows)for(const f of c)f.x+=a*(f.y/n)**2;return i&&e.pole(rr([a*.75,.87*n,0],.27*t,8),.011,St.rope,{segs:5,chamfer:!1}),[a,n]}const rr=(e,n,t=10,i=0,a=1)=>Array.from({length:t*a+1},(r,l)=>[e[0]+Mt(l/t*vt)*n,e[1]+i*Mt(l/t*vt)*n+.004*l*(a>1?1:0),e[2]+Qe(l/t*vt)*n]),Lp=(e="#dca452",{band:n="#b8442f",strands:t=22,posts:i=22}={})=>{const a=le(e,{rich:.4}),r=n&&le(n),l=le("#54262c",{deep:.45}),o=[0,0,0,1];return(c,f)=>{const m=Pp(c.p.A*c.k*i),d=c.turn*m,u=c.cap?c.cl*60:c.l*t*1.9,h=Vn(d),S=Vn(u),g=(h+S)%2,p=Xe(d),s=Xe(u),A=.16*c.ny-.55*Le(.2,.85,c.occ)+.12*(Xe((S*7+h)*.618)-.5),T=g?Qe(p*Ht):1-.75*Qe(p*Ht);(n&&!c.cap&&c.run>.3&&c.run<.42?r:a)(A-.3+.5*T+.12*(.5-kt(s-.55)),f),l(.1,o);const C=1-Le(.05,.05+c.pm*t*3,ir(s,1-s));for(let R=0;R<3;R++)f[R]+=(o[R]-f[R])*C*.8}},Pp=e=>go(4,2*Math.round(e/2));function nh(e,{h:n=.34,foot:t=.2,mouth:i=.28,handle:a=!1,dye:r=Lp()}={}){e.lathe([[t,0],[t*1.06,n*.06],[(t+i)/2+.02,n*.45],[i,n*.94],[i-.016,n*.94],[(t+i)/2+.02-.016,n*.45],[t*1.02-.016,n*.1],[t*.4,n*.09]],r,{segs:18,round:1}),e.pole(rr([0,n*.95,0],i-.016/2,16),.021,St.rope,{segs:6,chamfer:!1,ends:[!1,!1]}),a&&e.pole(Array.from({length:11},(o,c)=>[Mt(c/10*Ht)*(i-.016/2),n*.9+Qe(c/10*Ht)*i*1.05,0]),.018,St.rope,{segs:6})}function ih(e,{h:n=.6,r:t=.22,hex:i="#c8623a",trim:a,bands:r,lid:l=!1,plain:o=!1}={}){const c=[[.42,0],[.5,.02],[.86,.2],[1,.42],[.92,.62],[.6,.8],[.46,.87],[.52,.95],[.6,1],[.5,1],[.4,.92],[.42,.84],[.5,.78]];e.lathe(c.map(([f,m])=>[f*t,m*n]),Tp(i,{...a&&{trim:a},bands:r??[[.3,.33,"line"],[.34,.46,"teeth"],[.47,.5,"line"]]}),o?{segs:11}:{segs:18,round:1}),l&&e.lathe([[.62*t,n],[.64*t,n+.02],[.3*t,n+.05],[.14*t,n+.06],[.17*t,n+.09],[.1*t,n+.11]],St.light,{segs:12})}function rh(e,{L:n=1.05,r:t=.16,hex:i="#efe0bd",trim:a="#d2603a"}={}){const r=_o(i,{trim:null,hem:0,foot:.05,seam:0}),l=le(a,{rich:.3}),o=le("#5a2c3a"),c=[0,0,0,1],f=(m,d)=>{if(r(m,d),m.cap){const u=Cp(m.ca,m.cl)*42-Math.atan2(m.cl,m.ca)/vt;o(.1,c);const h=1-Le(.08,.08+m.pm*42,kt(Xe(u)-.5)-.02);for(let S=0;S<3;S++)d[S]+=(c[S]-d[S])*h*.85}else if(kt(m.run-.5)>.4){l(.05+.15*m.ny-.4*m.occ,c);for(let u=0;u<3;u++)d[u]=c[u]}};e.pole([[-n/2,t,0],[-n/6,t,0],[n/6,t,0],[n/2,t,0]],(m,d)=>t*(1+.035*Qe(5*d+m*9))*(kt(kt(m-.5)-.26)<.05?.94:1),f,{segs:14});for(const m of[-.26,.26])e.pole(Array.from({length:11},(d,u)=>[m*n,t+Mt(u/10*vt)*(t+.004),Qe(u/10*vt)*(t+.004)]),.017,St.hide,{segs:5,chamfer:!1}),e.board([m*n-.025,t*1.75,t*.72],[m*n+.025,t*1.75,t*.72],.05,.014,St.gold,{up:[0,.7,.7]})}function ah(e,n,{h:t=.3}={}){const i=t*.3;e.lathe([[i*1.25,0],[i*1.3,t*.03],[i*1.05,t*.09]],St.iron,{segs:6}),e.lathe([[i*1.3,t*.72],[i*1.34,t*.75],[i*.55,t*.95],[i*.3,t]],St.iron,{segs:6});for(let a=0;a<6;a++){const r=a/6*vt+Ht/6;e.pole([[Mt(r)*i*1.08,t*.06,Qe(r)*i*1.08],[Mt(r)*i*1.14,t*.75,Qe(r)*i*1.14]],t*.026,St.iron,{segs:4})}e.pole(Array.from({length:9},(a,r)=>[Mt(r/8*vt)*t*.13,t*1.12+Qe(r/8*vt)*t*.13,0]),t*.022,St.iron,{segs:4,chamfer:!1})}const oh=(e,n)=>{const t=le(e,{rich:.3}),i=le(n),a=[0,0,0,1];return(r,l)=>{t(.1,l),i(.3,a);const o=Le(.9,.35,kt(r.run-.45)*2);for(let c=0;c<3;c++)l[c]+=(a[c]-l[c])*o}};function sh(e,{r:n=.2,turns:t=3}={}){for(let i=0;i<t;i++)e.pole(rr([.01*Qe(i*2),.024+.036*i,.012*Mt(i*3)],n*(1-.06*i),14),.021,St.rope,{segs:6,chamfer:!1,ends:[!1,!1]})}function lh(e,{L:n=.9,n:t=11,r:i=.13}={}){for(let a=0;a<t;a++){const r=a*2.39996,l=i*vo((a+.4)/t),o=(e.r()-.5)*.12*n;e.pole([[-n/2+o,i+Mt(r)*l,Qe(r)*l],[0,i+Mt(r)*l*.86,Qe(r)*l*.86+(e.r()-.5)*.02],[n/2+o,i+Mt(r+.2)*l,Qe(r+.2)*l]],[.022+e.r()*.012,.014+e.r()*.008],a%3?St.dark:St.wood,{segs:6,wave:.12})}for(const a of[-.22,.24])e.pole(Array.from({length:9},(r,l)=>[a*n,i+Mt(l/8*vt)*i*1.02,Qe(l/8*vt)*i*1.02]),.013,St.rope,{segs:5,chamfer:!1})}function ch(e,{r:n=.6,spokes:t=10,w:i=.09,broken:a=[]}={}){const{wood:r,light:l,iron:o}=St,c=(m,d,u=24)=>Array.from({length:u+1},(h,S)=>[Mt(S/u*vt)*m,Qe(S/u*vt)*m,d]),f=6;for(let m=0;m<f;m++){if(a.includes(m))continue;const d=m/f*vt+.02,u=(m+1)/f*vt-.02,h=Array.from({length:6},(S,g)=>{const p=d+(u-d)*g/5;return[[-i/2,n*.84],[-i/2,n*.97],[i/2,n*.97],[i/2,n*.84]].map(([s,A])=>new ie(Mt(p)*A,Qe(p)*A,s))});e.add(h,m%2?r:l,{corners:[0,1,2,3],seams:[[0,2],[1,2],[2,2],[3,2]]}),e.pole(c(n*.985,0,24).slice(m*4,m*4+5),(S,g)=>kt(Qe(g))>.7?.02:i*.56,o,{segs:8,chamfer:!1})}for(let m=0;m<t;m++){const d=(m+.5)/t*vt,u=a.includes(Vn((m+.5)/t*f))?.55:.88;e.pole([[Mt(d)*n*.12,Qe(d)*n*.12,0],[Mt(d)*n*.5,Qe(d)*n*.5,0],[Mt(d)*n*u,Qe(d)*n*u,0]],h=>n*(.05-.016*Qe(h*Ht)),l,{segs:6})}e.put({tilt:Ht/2},()=>e.lathe([[n*.1,-i*.95],[n*.13,-i*.9],[n*.18,-i*.4],[n*.18,i*.4],[n*.13,i*.9],[n*.08,i*.95]],r,{segs:12}));for(const m of[-.7,.7])e.put({tilt:Ht/2,at:[0,0,0]},()=>e.lathe([[n*.15,m*i-.014],[n*.165,m*i-.012],[n*.165,m*i+.012],[n*.15,m*i+.014]],o,{segs:12,ends:[!1,!1]}))}export{lh as $,eh as A,th as B,Li as C,rh as D,sh as E,zp as F,ah as G,oh as H,ih as I,_o as J,qp as K,Gp as L,It as M,Kp as N,Yp as O,Zp as P,$p as Q,Xp as R,Wp as S,nh as T,oe as U,Yt as V,Qp as W,kp as X,Rp as Y,Pt as Z,mp as _,le as a,Lp as a0,ch as a1,Ip as a2,Iu as a3,Fp as a4,yp as a5,Np as a6,Bp as a7,op as a8,dp as b,Hp as c,fp as d,up as e,Yu as f,er as g,jp as h,Wt as i,nr as j,Dp as k,xp as l,Na as m,tr as n,Z as o,Tp as p,Op as q,so as r,St as s,Pa as t,Ce as u,Xe as v,ai as w,rr as x,Vp as y,Jp as z};

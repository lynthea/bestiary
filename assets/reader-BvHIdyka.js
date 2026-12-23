import{r as W}from"./recipe-CPw0SC7l.js";import"./resin-DbtodYvs.js";import{I as ke,F as qe,b as P,S as ne,c as re,G as J,P as Ae,D as Me,Q as z,E as ee,a as te,d as Fe,V as D,e as pe,g as Pe,s as T,h as Be,M as C}from"./bestiary-BfQfKjP6.js";import{n as Ce,d as Te,f as Ee,g as Ve,i as ve,p as $}from"./spirit-CAIBfV6H.js";import{l as he,F as je,c as Le,h as ze,m as de,w as Oe,p as We,a as Re,r as we,f as Ge}from"./goods-CkCMgHIt.js";const{sin:le,cos:N,PI:Se,max:ce,min:X}=Math,L=(...e)=>new D(...e);function pt(e,{dust:a="#e8cf94",shade:t="#b98a5c",glow:o="#ffb21f",glow2:r="#ffe9a8"}={}){const l=e.length,c=new ke;c.setAttribute("position",new qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]);const f=(n,p,m)=>{const b=new Float32Array(l*p);e.forEach((q,d)=>b.set(m(q),d*p)),c.setAttribute(n,new Fe(b,p))},g=W(l*7+3);f("from",3,n=>n.at),f("way",3,n=>n.way??[0,0,0]),f("when",4,n=>[n.t,n.life??1,n.size??.1,n.kind??0]),f("seed",1,()=>[g()]),c.instanceCount=l;const h={time:{value:0},goal:{value:L()},dust:{value:new P(a)},shade:{value:new P(t)},glow:{value:new P(o)},glow2:{value:new P(r)},back:{value:0},sun:{value:L(.4,.7,.5)}},i=new ne({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 from; attribute vec3 way; attribute vec4 when; attribute float seed;
      uniform float time; uniform vec3 goal;
      varying vec2 q; varying float age; varying float kind; varying float id;
      void main() {
        q = position.xy; kind = when.w; id = seed;
        float t = ( time - when.x ) / when.y;
        age = t;
        float on = step( 0., t ) * step( t, 1. );
        vec3 p; float s = when.z;
        if ( kind < .5 ) {
          // Dust shoots out, stops in the air and swells.
          p = from + way * ( 1. - pow( 1. - clamp( t, 0., 1. ), 2.6 ) );
          s *= ( .45 + .75 * pow( clamp( t, 0., 1. ), .45 ) );
        } else if ( kind < 1.5 ) {
          float a = t * when.y;
          p = from + way * a + vec3( 0., - 4.2 * a * a, 0. );
          p.y = max( p.y, .02 );
          s *= 1. - t;
        } else {
          // Sucked in: slow at first, on a curl, ever faster.
          float k = pow( clamp( t, 0., 1. ), 2.2 );
          vec3 d = goal - from;
          vec3 side = normalize( cross( d, vec3( .1, 1., .2 ) ) );
          vec3 high = normalize( cross( side, d ) );
          float w = sin( k * 3.1416 ) * ( .5 + .9 * seed ) * min( 1.4, length( d ) * .3 );
          float a = seed * 6.28 + k * 7.;
          p = from + d * k + way * ( 1. - k ) * t + ( side * cos( a ) + high * sin( a ) ) * w * .55;
          s *= mix( 1., .35, k );
        }
        vec4 v = viewMatrix * vec4( p, 1. );
        if ( kind > 1.5 ) {
          // Drawn out along its way
          vec3 d = mat3( viewMatrix ) * ( goal - from );
          vec2 l = normalize( d.xy + 1e-4 );
          float long_ = 1. + 3.5 * t * t;
          v.xy += ( l * q.x * long_ + vec2( - l.y, l.x ) * q.y ) * s * on;
        } else v.xy += q * s * on;
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      varying vec2 q; varying float age; varying float kind; varying float id;
      uniform vec3 dust; uniform vec3 shade; uniform vec3 glow; uniform vec3 glow2;
      void main() {
        float r = length( q ), px = fwidth( r );
        if ( kind < .5 ) {
          // A ball of dust with a lit and a shaded side that breaks up from behind
          float a = atan( q.y, q.x );
          float edge = .84 + .08 * sin( a * 5. + id * 20. ) + .05 * sin( a * 9. + id * 47. );
          float hole = length( q - vec2( .5 * sin( id * 30. ), -.5 + id ) );
          float on = ( 1. - smoothstep( edge - px, edge, r ) ) * smoothstep( 0., px * 2., hole - 1.7 * max( 0., age - .42 ) );
          vec3 c = mix( shade, dust, smoothstep( -.05, .05, q.y + .35 * q.x + .25 - .3 * ( 1. - r ) ) );
          gl_FragColor = vec4( c, on * .92 );
        } else {
          float on = 1. - smoothstep( 1. - px * 1.5, 1., r );
          vec3 c = mix( glow * 1.35, glow2 * 1.6, step( r, .55 ) );
          gl_FragColor = vec4( c, on );
        }
        if ( gl_FragColor.a < .01 ) discard;
        #include <colorspace_fragment>
      }`}),s=new re(c,i);return s.frustumCulled=!1,s.renderOrder=30,{mesh:s,uniforms:h,tick:n=>h.time.value=n}}const vt=(e,[a,t,o],r,l=8,c=1)=>{const f=W(c*31+l);return Array.from({length:l},(g,h)=>{const i=(h+f())/l*2*Se,s=r*(1.2+1.6*f());return{t:e+.05*f(),at:[a+N(i)*r*.3,t+r*.25,o+le(i)*r*.3],way:[N(i)*s,r*(.25+.7*f()),le(i)*s],life:.7+.6*f(),size:r*(.45+.4*f()),kind:0}})};function wt(e="#ffb02e",a="#fff3cc"){const t={color:{value:new P(e)},core:{value:new P(a)},left:{value:1},size:{value:1},turn:{value:0}},o=new re(new Ae(2,2),new ne({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q; uniform float size; void main() { q = position.xy; vec4 v = modelViewMatrix * vec4( 0., 0., 0., 1. ); v.z += size * .4; v.xy += position.xy * size; gl_Position = projectionMatrix * v; }",fragmentShader:`
        varying vec2 q; uniform vec3 color; uniform vec3 core; uniform float left; uniform float turn;
        // Long thin rays, every second one shorter
        float rays( vec2 p, float k ) {
          float a = atan( p.y, p.x ) + turn, r = length( p );
          float f = abs( fract( a / 6.2832 * 8. ) - .5 ) * 2., odd = mod( floor( a / 6.2832 * 8. ), 2. );
          float reach = mix( .16, mix( .95, .55, odd ), pow( f, 5. ) ) * k;
          return smoothstep( 0., fwidth( r ) * 1.5, reach - r );
        }
        void main() {
          float a = rays( q, .35 + .65 * left ), b = rays( q * 1.7, .35 + .65 * left );
          float on = a * smoothstep( 0., .25, left );
          if ( on < .01 ) discard;
          gl_FragColor = vec4( mix( color * 1.3, core * 1.6, b ), on );
          #include <colorspace_fragment>
        }`}));return o.renderOrder=32,o.frustumCulled=!1,o.visible=!1,{mesh:o,dye:(r,l)=>(t.color.value.set(r),t.core.value.set(l)),draw(r,l,c=0){o.visible=r>0&&l>0,t.size.value=ce(.001,r),t.left.value=X(1,l),t.turn.value=c}}}function gt(e,a=5){const t=W(a),o=new J,r=new Ae(.15,.235,6,3).rotateX(-Se/2),l={sun:{value:L(.4,.7,.5)}},c=r.attributes.position;for(let s=0;s<c.count;s++)c.setY(s,.9*(c.getX(s)**2+.25*c.getX(s)*c.getZ(s)));r.computeVertexNormals();const f=new ne({uniforms:l,side:Me,vertexShader:"varying vec2 q; varying vec3 n; void main() { q = uv; n = normalize( mat3( modelMatrix ) * normal ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`
      varying vec2 q; varying vec3 n; uniform vec3 sun;
      float hash( vec2 p ) { return fract( sin( dot( p, vec2( 12.9, 78.2 ) ) ) * 43758.5 ); }
      void main() {
        float l = dot( normalize( n ) * ( gl_FrontFacing ? 1. : -1. ), sun );
        vec3 c = mix( vec3( .74, .58, .48 ), vec3( .97, .89, .71 ), smoothstep( -.04, .04, l ) );
        float row = q.y * 13., w = fwidth( row );
        float on = ( 1. - smoothstep( .1, .1 + w, abs( fract( row ) - .5 ) ) ) * step( .14, q.x ) * step( q.x, .86 ) * step( 1., row ) * step( row, 12. ) * step( .2, hash( floor( vec2( q.x * 17., row ) ) ) );
        c = mix( c, vec3( .3, .16, .2 ), on * .75 );
        vec2 e = min( q, 1. - q ) * vec2( .15, .235 );
        float d = min( e.x, e.y ), px = fwidth( d );
        c = mix( vec3( .16, .07, .1 ), c, smoothstep( .0012, .0012 + px, d ) );
        gl_FragColor = vec4( c, 1. );
        #include <colorspace_fragment>
      }`}),g=e.map(({at:s,way:n,t:p},m)=>{const b=new re(r,f);b.castShadow=!0,o.add(b);const q=t()*6.28,d=.75+.4*t(),u=2.6,y=.16+.14*t(),v=2.6+t(),w=(A,V)=>{const Q=(1-Math.exp(-u*A))/u,me=ce(0,A-.25);return V.set(s[0]+n[0]*Q+y*le(q+v*A)*X(1,me),s[1]+n[1]*Q-d*(A-Q),s[2]+n[2]*Q+.5*y*N(q+v*A)*X(1,me))},x=L();let k=0;for(;k<12&&w(k,x).y>.006;)k+=1/60;const S=new z().setFromAxisAngle(L(0,1,0),t()*6.28),E=L(t()-.5,t()-.5,t()-.5).normalize();return{mesh:b,path:w,land:k,t:p,flat:S,spin:E,rate:v,phase:q,wild:9+8*t(),low:.005+.0012*m}}),h=new z,i=new z;return{group:o,sun:l.sun,draw(s){for(const n of g){const p=s-n.t;n.mesh.visible=p>0,!(p<=0)&&(n.path(X(p,n.land),n.mesh.position),n.mesh.position.y=ce(n.low,n.mesh.position.y),h.setFromAxisAngle(n.spin,n.wild*(1-Math.exp(-2.2*p))/2.2),i.setFromEuler(new ee(.35*N(n.phase+n.rate*p),0,.7*N(n.phase+n.rate*p))).premultiply(n.flat),h.slerp(i,te.smoothstep(p,.35,1.1)),n.mesh.quaternion.copy(h).slerp(n.flat,te.smoothstep(p,n.land-.3,n.land+.05)))}}}}const[_e,yt,He]=[0,1,2],Z=8.4,Ne=1.9,Ue=()=>({time:{value:0},goal:{value:new D},heart:{value:new D},lift:{value:.5},twist:{value:2.2},ground:{value:0}}),De=`
  attribute vec3 from; attribute vec3 way; attribute vec4 when; attribute vec2 more; attribute vec3 tintA; attribute vec3 tintB;
  uniform float time; uniform vec3 goal; uniform vec3 heart; uniform float lift; uniform float twist; uniform float ground;
  varying vec3 inkA; varying vec3 inkB; varying float id;
  // \`k\` is 0 on the skin and 1 in the book.
  vec3 drain( float k ) {
    vec3 axis = normalize( goal - heart ), o = from - heart;
    float a = twist * ( .75 + .5 * more.x ) * k * ( 2. - k ), c = cos( a ), s = sin( a );
    o = o * c + cross( axis, o ) * s + axis * dot( axis, o ) * ( 1. - c );
    vec3 p = mix( heart, goal, k ) + o * pow( 1. - k, 2.1 );
    float free = k * ( 1. - k );
    p += way * free * ( 1. - k ) * 4.;
    p.y += lift * sin( 3.1416 * k ) * ( 1. - .5 * k );
    p += vec3( sin( k * 11. + more.x * 40. ), cos( k * 9. + more.x * 70. ), sin( k * 10. + more.x * 90. ) ) * when.z * 2.4 * free * 2.;
    // It glides over the ground and does not break there.
    float h = p.y - ground - when.z * .7;
    p.y += .5 * ( sqrt( h * h + .06 * free ) - h );
    return p;
  }
  // Where it is when \`u\` of its time is over
  vec3 place( float u ) {
    if ( when.w > 1.5 ) {
      float a = u * when.y;
      vec3 p = from + way * a;
      p.y -= ${(Z/2).toFixed(2)} * a * a;
      return p;
    }
    float v = clamp( u, 0., 1. );
    return drain( when.w < .5 ? pow( max( 0., v - .1 ) / .9, 1.9 ) : pow( 1. - v, 2. ) );
  }
`,Qe=`
  varying vec3 inkA; varying vec3 inkB; varying float id;
  ${Ce}
  // Two colours that have not mixed yet
  vec3 marbled( vec2 p ) {
    float n = noise( p + id * 57. ), px = fwidth( n );
    return mix( inkA, inkB, smoothstep( .5 - px, .5 + px, n ) );
  }
  // Shade is cooler and richer, light is the same colour lifted towards white, and the line is
  // that of the hide.
  vec3 shaded( vec3 c ) { return c * vec3( .62, .53, .7 ); }
  vec3 lifted( vec3 c ) { return mix( c, vec3( 1., .97, .92 ), .2 ); }
  vec3 lined( vec3 c ) { return c * vec3( .22, .19, .27 ); }
`;function Ye(e){const a=new ke,t=Ue(),o=W(e.length*7+3),r=new P,l=(i,s,n)=>(Array.isArray(i)?r.fromArray(i):r.set(i)).toArray(s,n);a.setAttribute("position",new qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);const c=(i,s,n)=>{const p=new Float32Array(e.length*s);e.forEach((m,b)=>n(m,p,b*s)),a.setAttribute(i,new Fe(p,s))};c("from",3,(i,s,n)=>s.set(i.at,n)),c("way",3,(i,s,n)=>s.set(i.way??[0,0,0],n)),c("when",4,(i,s,n)=>s.set([i.t,i.life??1,i.size,i.mode??_e],n)),c("more",2,(i,s,n)=>s.set([i.own??o(),o()],n)),c("tintA",3,(i,s,n)=>l(i.color,s,n)),c("tintB",3,(i,s,n)=>l(i.color2??i.color,s,n)),a.instanceCount=e.length;const f=`
      ${De}
      varying vec2 q; varying vec2 up; varying float thin; varying float flat_; varying float left;
      void main() {
        q = position.xy; inkA = tintA; inkB = tintB; id = more.y; flat_ = 0.; left = 1.;
        float a = time - when.x, t = a / when.y, s = when.z;
        bool thrown = when.w > 1.5;
        float down = 1e3;
        if ( thrown ) down = ( way.y + sqrt( way.y * way.y + 2. * ${Z.toFixed(2)} * max( 0., from.y - ground ) ) ) / ${Z.toFixed(2)};
        vec3 p = place( thrown ? min( a, down ) / when.y : t );
        // The small ones dry at once.
        float stay = ${Ne.toFixed(1)} * clamp( s * 14., .1, 1. );
        if ( a < 0. || ( ! thrown && t > 1. ) || a > down + stay ) { gl_Position = vec4( 2., 2., 2., 1. ); return; }
        if ( a > down ) {
          // Bursts on the ground, further in the way it came
          float b = a - down, wide = s * ( 1.2 + 1.5 * ( 1. - exp( - 16. * b ) ) );
          vec2 h = normalize( way.xz + 1e-4 );
          float run = 1. + min( .9, .16 * length( way.xz ) );
          vec2 o = h * q.x * run + vec2( - h.y, h.x ) * q.y;
          p = vec3( p.x + o.x * wide, ground + .006 + .01 * id, p.z + o.y * wide );
          flat_ = 1.; left = 1. - smoothstep( .45, 1., b / stay );
          gl_Position = projectionMatrix * viewMatrix * vec4( p, 1. );
          return;
        }
        float e = .012;
        vec3 v0 = ( viewMatrix * vec4( p, 1. ) ).xyz;
        vec3 d = ( viewMatrix * vec4( thrown ? p + ( way - vec3( 0., ${Z.toFixed(2)} * a, 0. ) ) * .02 : place( min( 1., t + e ) ), 1. ) ).xyz - v0;
        if ( ! thrown ) {
          d *= .02 / ( e * when.y );
          // It swells on the skin and gets smaller where the page takes it, or the other way.
          float k = when.w < .5 ? t : 1. - t;
          s *= ( 1. + .3 * sin( 3.1416 * smoothstep( 0., .24, k ) ) ) * smoothstep( 0., .1, k ) * mix( 1., .42, k * k );
        }
        float speed = length( d.xy ) / .02;
        vec2 l = normalize( d.xy + vec2( 1e-5, 0. ) ), n = vec2( - l.y, l.x );
        // It is drawn out a little when it is fast, and gives a little when it is slow.
        thin = clamp( speed / ( 3. + 60. * s ), 0., 1. );
        float jelly = .07 * ( 1. - thin ) * sin( time * 19. + more.y * 40. );
        vec2 size = s * vec2( 1. + .75 * thin + jelly, 1. - .14 * thin - jelly );
        // The light comes from above, a little from the left.
        vec2 sky = vec2( -.5, .866 );
        up = vec2( dot( l, sky ), dot( n, sky ) );
        v0.xy += l * q.x * size.x + n * q.y * size.y;
        gl_Position = projectionMatrix * vec4( v0, 1. );
      }`,g=`
      ${Qe}
      varying vec2 q; varying vec2 up; varying float thin; varying float flat_; varying float left;
      uniform float time;
      void main() {
        float edge;
        if ( flat_ > .5 ) {
          // A puddle with a few round arms, and small ones round it
          float a = atan( q.y, q.x ), r = length( q );
          float rim = .54 + .08 * sin( a * 3. + id * 40. ) + .07 * sin( a * 5. + id * 90. ) + .035 * sin( a * 9. + id * 20. );
          edge = rim - r;
          for ( int i = 0; i < 3; i ++ ) {
            float f = float( i ), b = f * 2.2 + id * 31.;
            edge = max( edge, .05 + .06 * fract( id * 13. + f * .37 ) - length( q - vec2( cos( b ), sin( b ) ) * ( .76 + .1 * fract( id * 7. + f * .61 ) ) ) );
          }
          // It dries from the rim inwards.
          edge -= ( 1. - left ) * ( .4 + .35 * noise( q * 2. + id * 20. ) );
        } else {
          // An uneven dab, as a full brush leaves it, that turns over. When it is fast it is a drop.
          vec2 p = q - vec2( .16 * thin, 0. );
          float w = mix( .88, .82, thin ), turn = atan( p.y, p.x ) + id * 6.28 + time * ( 3. * fract( id * 17. ) - 1.5 );
          float uneven = .09 * sin( turn * 2. + id * 40. ) + .07 * sin( turn * 3. + id * 80. ) + .035 * sin( turn * 5. + id * 130. );
          float ball = w * ( .9 + uneven * ( 1. - .5 * thin ) ) - length( p );
          float tail = w * pow( clamp( ( q.x + .98 ) / 1.14, 0., 1. ), .9 ) - abs( q.y );
          edge = p.x < 0. ? mix( ball, tail, thin * .8 ) : ball;
        }
        float px = fwidth( edge ) + 1e-4, on = smoothstep( 0., px, edge );
        if ( on < .02 ) discard;
        vec3 c = marbled( q * 1.3 );
        float line = min( px * 1.8, .17 );
        // The hairs of the brush, along the way it goes
        float hair = noise( vec2( q.x * 2.2 + id * 37., q.y * 9. + id * 71. ) );
        if ( flat_ > .5 ) {
          // Thick and dark at the rim, thinner in the middle
          vec3 o = mix( shaded( c ), c, smoothstep( .1, .1 + px, edge + .06 * ( hair - .5 ) ) );
          gl_FragColor = vec4( o, on * .94 );
        } else {
          vec2 p = ( q - vec2( .16 * thin, 0. ) ) / .85;
          float lit = dot( p, up ) + .22 * dot( p, p ) + .5 * ( noise( p * 1.7 + id * 23. ) - .5 ) + .16 * ( hair - .5 ), lx = fwidth( lit ) + 1e-4;
          vec3 o = mix( shaded( c ), c, smoothstep( - lx, lx, lit + .02 ) );
          o = mix( o, lifted( c ), smoothstep( - lx, lx, lit - .58 ) );
          o *= 1. - .1 * smoothstep( .6, .6 + 9. * px, hair );
          // The smaller, the lighter its line: colour is what one should see.
          float small = smoothstep( .07, .22, px );
          o = mix( mix( lined( c ), c * .5, small ), o, smoothstep( line * .5, line, edge ) );
          // A fleck is too small for all that. It has light or shade on it as it turns over.
          o = mix( o, mix( shaded( c ), lifted( c ), step( -.3, sin( time * 11. + id * 90. ) ) ), smoothstep( .2, .34, px ) );
          gl_FragColor = vec4( o, on );
        }
        #include <colorspace_fragment>
      }`,h=new re(a,new ne({uniforms:t,transparent:!0,depthWrite:!1,side:Me,vertexShader:f,fragmentShader:g}));return h.frustumCulled=!1,h.renderOrder=30,{mesh:h,uniforms:t,tick:i=>t.time.value=i}}function xt(e,a,t,o,r,l,c=1,{up:f=.7,way:g=[0,0,0]}={}){const h=W(c*53+o);return Array.from({length:o},()=>{const i=h()*2*Math.PI,s=h()*1.5-.35,n=t*(.4+.9*h()),[p,m]=l[Math.floor(h()*l.length)];return{mode:He,t:e+.03*h(),at:a,way:[Math.cos(i)*Math.cos(s)*n+g[0],Math.sin(s)*n+f+g[1],Math.sin(i)*Math.cos(s)*n+g[2]],size:r*(.35+1.5*h()**2.6),color:p,color2:m}})}const bt=[["#2a1420","#4b2740"],["#34182c","#251327"],["#2a1420","#5a2b3c"]],Y={},ge=new P;function Ke(e,a,t){const o=f=>ge.fromArray(f).getHSL(Y,pe).l,r=(f,g)=>(o(f),ge.setHSL(Y.h,Y.s,Math.min(.88,Math.max(.27,Y.l)*g),pe).toArray()),[l,c]=o(e.color)<.22?[a.color,e.color]:[e.color,a.color];return t()<.35?[r(l,1.08),r(c,1.08)]:[r(l,1.12),r(l,.84)]}function kt(e,{mode:a=_e,heart:t,goal:o,when:r,size:l=.09,life:c=1.2,train:f=3.5,flecks:g=4,wild:h=.8,lift:i=.5,twist:s=1.5,inks:n,seed:p=1}){const m=W(p*17+e.length),b=[];return e.forEach((q,d)=>{const u=r(q);if(u===null)return;const[y,v]=n?n[Math.floor(m()*n.length)]:Ke(q,e[(d+7)%e.length],m),w=()=>[h*(m()-.5),h*(.7*m()-.1),h*(m()-.5)],x=A=>q.map(V=>V+A*(m()-.5)),k=m(),S={mode:a,at:q,way:w(),t:u+.1*m(),life:c*(.8+.45*m()),size:l*(.34+.95*m()**2),color:y,color2:v,own:k};b.push(S);let E=S.t;for(let A=1,V=Math.round(f*2*m());A<=V;A++)E+=(.018+.03*m())*c,b.push({...S,at:x(l*2.4),t:E,size:S.size*(.78-.5*A/V)*(.75+.5*m())});for(let A=0;A<g;A++)b.push({...S,at:x(l*7),way:w(),t:u+.4*c*m(),life:S.life*(.75+.6*m()),size:l*(.1+.16*m()),own:m()})}),Je(b,{heart:t,goal:o,lift:i,twist:s})}function Je(e,{heart:a,goal:t,lift:o=.5,twist:r=1.5,ground:l=0}={}){const c=Ye(e),f=c.uniforms;return t&&f.goal.value.copy(t),a&&f.heart.value.copy(a),f.lift.value=o,f.twist.value=r,f.ground.value=l,c}const{sin:F,PI:U,max:Ie,min:se,abs:qt,exp:At}=Math,M=(...e)=>new D(...e),I=(e,a,t)=>te.smoothstep(e,a,t),Mt=(e,a,t)=>I(e,a-t,a)*(1-I(e,a,a+t));M(0,1,0);const Xe={ease:e=>e*e*(3-2*e),fall:e=>e**2.2,brake:e=>1-(1-e)**2.4,even:e=>e};function Ft(e,a){const t=f=>typeof a[f][1]=="function"?a[f][1](e):a[f][1];let o=0;for(;o<a.length&&a[o][0]<=e;)o++;if(!o)return t(0);if(o===a.length)return t(o-1);const[r]=a[o-1],[l,,c="ease"]=a[o];return Te(t(o-1),t(o),Xe[c]((e-r)/(l-r)))}const{PI:oe,sin:B,cos:Ze,abs:fe,max:et,min:$e}=Math,tt=(...e)=>new D(...e),ie=de("#c98a3a",{rust:.12,dents:60}),ye=de("#e8b244",{rust:.03,dents:70});de("#6d6886",{rust:.2,dents:60});ze("#3d2a38",{foot:"#d9b48a",rings:7});const xe=ze("#efe0bd",{foot:"#b98a5c",rings:8,gleam:.5}),ot=he("#8c3f2a",{inset:.005,worn:.8});he("#4a2430",{inset:.005,stitch:null});Oe("#9a5c36",{grain:120,foot:0,knots:.15});We("#7a3428",{much:.2});const at=.0012,nt=(e,a,t=1024,o={})=>{const r=e.build({name:a,size:t,line:at,levels:1,soon:!1,...o});return Le(r.group),r},j=.165,_=.25,ae=(e,a)=>{const t=.03+.016*B(oe*$e(1,e*1.25))-.01*e-.012*(1-T(0,.12,e));return[a*(.004+e*(j-.012)),t]},O=20,rt=Array.from({length:O},(e,a)=>{const[t,o]=[a,a+1].map(r=>ae(r/O,1));return[Math.hypot(o[0]-t[0],o[1]-t[1]),Math.atan2(o[1]-t[1],o[0]-t[0])]});function st(e){const a=T(.2,.75,e),t=[[.004*(1-2*e),ae(0,1)[1]+.0074]];return rt.forEach(([o,r],l)=>{const c=(l+.5)/O,f=T(0,1,1.4*e-.4*(a*c+(1-a)*(1-c))),g=r+(oe-2*r)*f,[h,i]=t[l];t.push([h+o*Ze(g),i+o*B(g)])}),o=>{const r=$e(O-1,Math.floor(o*O)),l=o*O-r;return[0,1].map(c=>t[r][c]*(1-l)+t[r+1][c]*l)}}const be=.046;function it({seed:e=11}={}){const a=new J,t=he("#6e2436",{inset:.007,stitch:"#e8b244"}),o=(d,u,y,v=a)=>{const w=new je({seed:e+u+d.length,hung:!0,fine:1.3}),x=new J;return y(w),x.add(nt(w,d,u).group),v.add(x),x},r=d=>o(d>0?"Bestiary, right":"Bestiary, left",1024,u=>{u.board([d*.006,.006,0],[d*(j+.006),.011,0],_+.016,.0085,t,{up:[0,1,0],steps:3});const y=lt();u.sheet(Array.from({length:7},(v,w)=>Array.from({length:5},(x,k)=>{const[S,E]=ae(w/6,d);return[S,E-.007,d*(k/4-.5)*-_*.97]})),y,{thick:.02}),u.sheet([.006,j-.007].map(v=>[-.5,.5].map(w=>[d*v,.0185,-d*w*_*.97])),y,{thick:.012});for(const v of[-1,1]){const w=[d*(j+.007),.0125,v*(_/2+.0085)];u.sheet([0,1].map(x=>[0,1].map(k=>[w[0]-d*.038*x,w[1]+.0035,w[2]-v*.038*k*(1-.92*x)])),ie,{thick:.0036}),u.sheet([0,1].map(x=>[0,1].map(k=>[w[0]-d*.05*x,.0052-.0014*x,w[2]-v*.05*k*(1-.92*x)])),ie,{thick:.0036}),u.blob([w[0]-d*.012,w[1]+.006,w[2]-v*.012],[.0042,.0032,.0042],ie,{segs:7,rings:5}),u.blob([w[0]-d*.014,.002,w[2]-v*.014],[.005,.0034,.005],ye,{segs:7,rings:5})}u.put({at:[d*(j/2+.008),.0035,0],tilt:oe},()=>{u.lathe([[.034,-.003],[.034,.0015],[.03,.004],[.0265,.0025],[.001,.0022]],ye,{segs:22});for(const v of[-1,0,1])u.pole([[v*.013-.004,.003,.03-.004*fe(v)],[v*.0145,.0085,.004],[v*.012+.004,.004,-.031+.004*fe(v)]],[.0062,8e-4],xe,{segs:7,tip:!0})}),d>0&&u.sheet(Array.from({length:6},(v,w)=>{const x=w/5;return[-1,0,1].map(k=>[.006+k*.0055+.014*B(x*4),.036-.034*T(.5,.9,x)+.004*B(x*7),_*.3+.105*x])}),Re("#d2492f",{trim:null,hem:0,stain:0}),{thick:.0016})}),l=r(1),c=r(-1),f=o("Bestiary, spine",256,d=>d.pole([[0,.004,-_/2-.006],[0,0,0],[0,.004,_/2+.006]],.0105,t,{segs:10})),g=o("Bestiary, clasps",256,d=>{for(const u of[-.065,.065])d.sheet([0,1,2].map(y=>[-1,0,1].map(v=>[.018*y,.003*y*(2-y),u+v*.0095])),ot,{thick:.003}),d.pole([[.032,.001,u],[.054,.0055,u],[.068,-.005,u]],[.0065,.001],xe,{segs:7,tip:!0})},l);g.position.set(j+.004,.012,0);const h=(d,u)=>Ve((y,v)=>{const[w,x]=ae(d>0?y:1-y,d);return[w,x+.0062,(v-.5)*_*.95]},u),i=h(1),s=h(-1,{text:!0});l.add(i.mesh),c.add(s.mesh);const n=tt(.0866,.0465,-.012),p=Ee(n);p.peel(0),l.add(p.mesh);const m=h(1),b=h(-1,{text:!0}),q=new J().add(m.mesh,b.mesh);for(const{mesh:d}of[m,b])d.material.side=Pe,d.frustumCulled=!1;return q.visible=!1,a.add(q),{group:a,page:i,text:s,front:m,back:b,right:l,spot:n,fill:i.fill,tick:d=>i.tick(d),open(d,u=0){const y=(1-d)*(oe/2);l.rotation.z=y,c.rotation.z=-y,l.position.x=be*B(y),c.position.x=-be*B(y),f.scale.x=1+3.4*et(0,B(y)),g.rotation.z=1.72*u},turn(d){const u=d%1;if(q.visible=u>0&&u<1,!q.visible)return;const y=st(u);m.bend((v,w)=>[...y(v),(w-.5)*_*.95]),b.bend((v,w)=>[...y(1-v),(w-.5)*_*.95]),m.light(1-.2*T(0,.5,u)),b.light(.8+.2*T(.5,1,u))},tear(d){i.set({hole:d}),p.peel(d)}}}function lt(){const e=we("#f1ddb0",{rich:.4}),a=we("#7a4a3a"),t=[0,0,0,1];return(o,r)=>{if(e(.12*o.ny-.12-.4*T(.3,.9,o.occ),r),fe(o.ny)>.7)return;a(.2,t);const l=Be(Ge(o.y*520)-.5,.2,.2)*.45;for(let c=0;c<3;c++)r[c]+=(t[c]-r[c])*l}}const zt=.0142,ct=new z().setFromRotationMatrix(new C().makeBasis(M(0,1,0),M(0,0,-1),M(-1,0,0))),ue=(e,a)=>new z().setFromRotationMatrix(new C().makeBasis(M(1,0,0),M(0,e,a).normalize(),M(0,-a,e).normalize())),St=ue(.88,.475),_t=ue(.18,-.984),It=ue(.985,-.17),R=[[.8,-.6,0],[-.8,-.6,0]],G=(e,a,t=.195)=>[[t,e,a],[-t,e,a]],K=.085,$t=(e,a)=>({low:t=>$({at:[e,a],crouch:.06+.008*F(t*3),lean:.05,nod:-.1,feet:[[.15,.2],[-.18,-.2]],hands:G(1.12,.3,K),elbows:R}),wind:$({at:[e,a+.03],crouch:.13,lean:.2,nod:0,feet:[[.15,.2],[-.18,-.2]],hands:G(.98,.26,K),elbows:R}),read:t=>$({at:[e,a],crouch:.015+.005*F(t*2),lean:.02,nod:.24,feet:[[.12,.08],[-.14,-.1]],hands:G(1.12,.48),elbows:R}),clap:$({at:[e,a],crouch:.07,lean:.08,nod:.16,feet:[[.13,.1],[-.15,-.12]],hands:G(1.17,.4,K),elbows:R}),proud:(t,o)=>$({at:[e,a],crouch:.012+.005*F(t*2),lean:-.04,nod:.02+.12*(1-I(o,1,1.8)),turn:.08,feet:[[.13,.08],[-.15,-.08]],hands:G(1.2,.34,K),elbows:R}),thrown:$({at:[e+.02,a+.55],y:.1,crouch:.2,lean:-.62,nod:.3,feet:[[.18,.62,.22,.5],[-.2,.42,.1,.3]],hands:[[.5,1.32,.2],[-.52,1.2,.12]]}),seat:$({at:[e+.03,a+.98],crouch:.79,lean:-.62,nod:.36,feet:[[.2,.66,.02,.35],[-.18,.5]],hands:[[.34,.09,-.42],[-.36,.09,-.4]],elbows:[[.7,.2,-.7],[-.7,.2,-.7]],along:[[.3,-.6,-.8],[-.3,-.6,-.8]]}),sitting:(t,o)=>{const r=I(o,.4,.9)*(1-.5*I(o,4.2,5));return $({at:[e+.03,a+1+.03*I(o,0,1.2)],crouch:.785+.004*F(t*5),lean:-.55-.08*r,nod:.06+.1*r,feet:[[.2,.62,0,0],[-.18,.46]],hands:[[.36-.1*r,.09+.72*r,-.4+.62*r],[-.36,.09,-.4]],elbows:[[.7,.2-.6*r,-.7+.5*r],[-.7,.2,-.7]],along:[[.3-.4*r,-.6+1.5*r,-.8+1.1*r],[-.3,-.6,-.8]]})}}),H=.78;function Pt({rest:e,turned:a=.42}){const t=it(),{group:o}=t,r=new z,l=new ee,c=new z().setFromEuler(new ee(0,a,0)),f=M(),g=new z;return t.page.show(null),Object.assign(t,{AIR:H,start:f,startTurn:g,hold(h,i,s,n,p){const m=M(...ve(h,"left")),b=M(...ve(h,"right"));o.quaternion.copy(i).multiply(r.setFromEuler(l.set(...s))),o.position.copy(m).add(b).multiplyScalar(.5).add(M(0,-.03*(1-se(1,n)),-.062*se(1,n)).applyQuaternion(o.quaternion)),t.open(n,p)},letGo(){f.copy(o.position),g.copy(o.quaternion)},fly(h){const i=se(1,h/H),s=Ie(0,F(U*te.clamp((h-H)/.24,0,1))),n=I(h,H,H+.4);o.position.lerpVectors(f,e,.86*i+.14*n),o.position.y=f.y+(e.y-f.y)*i+4*.62*i*(1-i)+.05*s,r.setFromAxisAngle(M(.8,.1,-.6).normalize(),-2*U*i),o.quaternion.copy(g).slerp(c,I(i,.1,1)).multiply(r),s&&o.quaternion.multiply(r.setFromEuler(l.set(.1*s,0,.16*s))),t.open(1-.18*F(U*i)-.05*s)},spotNow:h=>(o.updateMatrixWorld(!0),t.right.localToWorld(h.copy(t.spot))),lies:h=>h.setFromRotationMatrix(new C().extractRotation(t.right.matrixWorld)).multiply(ct)})}function Bt(...e){const a=[e];return{over:(o,...r)=>{if(!(o<=0)){for(const l of a)l[2]*=1-o;for(const[l,c,f=1]of r){const g=a.find(h=>h[0]===l);g&&(g[1]===c||g[2]<.001)?(g[1]=c,g[2]+=f*o):a.push([l,c,f*o])}}},list:()=>a.filter(o=>o[2]>.001)}}function Ct(e){const a=new C,t=new C,o=new C,r=new C,l=new z,c=new z,f=new z,g=new ee,h={rest(){e.scene.matrixAutoUpdate=!0,e.scene.position.set(0,0,0),e.scene.rotation.set(0,0,0),e.scene.scale.setScalar(1),e.scene.updateMatrixWorld(!0)},set(i,s,n,p,m=0,b=0){a.makeRotationFromQuaternion(s).setPosition(i),t.makeScale(n*Ie(.012,1-m),n,n),o.makeRotationY(b),r.makeTranslation(-p.x,-p.y,-p.z),e.scene.matrixAutoUpdate=!1,e.scene.matrix.copy(a).multiply(t).multiply(o).multiply(r),e.scene.updateMatrixWorld(!0)},sail({t:i,fly:s,from:n,page:p,lies:m,up:b,c:q,flat:d,k:u,more:y=0,twist:v=0,stood:w=f}){const x=M().lerpVectors(n,p,s**1.35),k=F(U*s)*(1-s);x.y+=1.1*F(U*s**.8)*(1-s),l.copy(w).slerp(m,I(s,.05,.96)),l.multiply(c.setFromEuler(g.set(.5*k*F(i*9),.7*k*F(i*11),.5*k*F(i*7)))),s>=1&&x.addScaledVector(b,.0022),h.set(x,l,u*(1+y),q,d,v)}};return h}export{bt as I,yt as O,U as P,zt as S,M as V,Ke as a,Pt as b,xt as c,vt as d,wt as e,I as f,se as g,Ie as h,F as i,Mt as j,At as k,gt as l,pt as m,qt as n,Ft as o,Ct as p,_t as q,$t as r,kt as s,St as t,It as u,G as v,Je as w,R as x,Bt as y};

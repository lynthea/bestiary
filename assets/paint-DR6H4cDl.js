import{r as A}from"./goods-DdFL-N3x.js";import"./resin-FxXqODhy.js";import{I as X,F as Q,o as y,S as O,j as $,G as J,y as R,k as U,Q as E,E as ee,b as N,z as Y,l as W,A as D}from"./bestiary-DnTrjib4.js";import{n as te}from"./book-Cu3MJAa5.js";const{sin:G,cos:F,PI:K,max:L,min:P}=Math,q=(...l)=>new W(...l);function me(l,{dust:h="#e8cf94",shade:a="#b98a5c",glow:c="#ffb21f",glow2:r="#ffe9a8"}={}){const i=l.length,n=new X;n.setAttribute("position",new Q([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const s=(e,v,f)=>{const p=new Float32Array(i*v);l.forEach((w,M)=>p.set(f(w),M*v)),n.setAttribute(e,new Y(p,v))},m=A(i*7+3);s("from",3,e=>e.at),s("way",3,e=>e.way??[0,0,0]),s("when",4,e=>[e.t,e.life??1,e.size??.1,e.kind??0]),s("seed",1,()=>[m()]),n.instanceCount=i;const d={time:{value:0},goal:{value:q()},dust:{value:new y(h)},shade:{value:new y(a)},glow:{value:new y(c)},glow2:{value:new y(r)},back:{value:0},sun:{value:q(.4,.7,.5)}},o=new O({uniforms:d,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),t=new $(n,o);return t.frustumCulled=!1,t.renderOrder=30,{mesh:t,uniforms:d,tick:e=>d.time.value=e}}const ue=(l,[h,a,c],r,i=8,n=1)=>{const s=A(n*31+i);return Array.from({length:i},(m,d)=>{const o=(d+s())/i*2*K,t=r*(1.2+1.6*s());return{t:l+.05*s(),at:[h+F(o)*r*.3,a+r*.25,c+G(o)*r*.3],way:[F(o)*t,r*(.25+.7*s()),G(o)*t],life:.7+.6*s(),size:r*(.45+.4*s()),kind:0}})};function pe(l="#ffb02e",h="#fff3cc"){const a={color:{value:new y(l)},core:{value:new y(h)},left:{value:1},size:{value:1},turn:{value:0}},c=new $(new R(2,2),new O({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q; uniform float size; void main() { q = position.xy; vec4 v = modelViewMatrix * vec4( 0., 0., 0., 1. ); v.z += size * .4; v.xy += position.xy * size; gl_Position = projectionMatrix * v; }",fragmentShader:`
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
        }`}));return c.renderOrder=32,c.frustumCulled=!1,c.visible=!1,{mesh:c,dye:(r,i)=>(a.color.value.set(r),a.core.value.set(i)),draw(r,i,n=0){c.visible=r>0&&i>0,a.size.value=L(.001,r),a.left.value=P(1,i),a.turn.value=n}}}function we(l,h=5){const a=A(h),c=new J,r=new R(.15,.235,6,3).rotateX(-K/2),i={sun:{value:q(.4,.7,.5)}},n=r.attributes.position;for(let t=0;t<n.count;t++)n.setY(t,.9*(n.getX(t)**2+.25*n.getX(t)*n.getZ(t)));r.computeVertexNormals();const s=new O({uniforms:i,side:U,vertexShader:"varying vec2 q; varying vec3 n; void main() { q = uv; n = normalize( mat3( modelMatrix ) * normal ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`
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
      }`}),m=l.map(({at:t,way:e,t:v},f)=>{const p=new $(r,s);p.castShadow=!0,c.add(p);const w=a()*6.28,M=.75+.4*a(),x=2.6,S=.16+.14*a(),_=2.6+a(),z=(u,b)=>{const B=(1-Math.exp(-x*u))/x,V=L(0,u-.25);return b.set(t[0]+e[0]*B+S*G(w+_*u)*P(1,V),t[1]+e[1]*B-M*(u-B),t[2]+e[2]*B+.5*S*F(w+_*u)*P(1,V))},I=q();let k=0;for(;k<12&&z(k,I).y>.006;)k+=1/60;const g=new E().setFromAxisAngle(q(0,1,0),a()*6.28),C=q(a()-.5,a()-.5,a()-.5).normalize();return{mesh:p,path:z,land:k,t:v,flat:g,spin:C,rate:_,phase:w,wild:9+8*a(),low:.005+.0012*f}}),d=new E,o=new E;return{group:c,sun:i.sun,draw(t){for(const e of m){const v=t-e.t;e.mesh.visible=v>0,!(v<=0)&&(e.path(P(v,e.land),e.mesh.position),e.mesh.position.y=L(e.low,e.mesh.position.y),d.setFromAxisAngle(e.spin,e.wild*(1-Math.exp(-2.2*v))/2.2),o.setFromEuler(new ee(.35*F(e.phase+e.rate*v),0,.7*F(e.phase+e.rate*v))).premultiply(e.flat),d.slerp(o,N.smoothstep(v,.35,1.1)),e.mesh.quaternion.copy(d).slerp(e.flat,N.smoothstep(v,e.land-.3,e.land+.05)))}}}}const[Z,ge,oe]=[0,1,2],T=8.4,ae=1.9,ne=()=>({time:{value:0},goal:{value:new W},heart:{value:new W},lift:{value:.5},twist:{value:2.2},ground:{value:0}}),ie=`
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
      p.y -= ${(T/2).toFixed(2)} * a * a;
      return p;
    }
    float v = clamp( u, 0., 1. );
    return drain( when.w < .5 ? pow( max( 0., v - .1 ) / .9, 1.9 ) : pow( 1. - v, 2. ) );
  }
`,re=`
  varying vec3 inkA; varying vec3 inkB; varying float id;
  ${te}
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
`;function se(l){const h=new X,a=ne(),c=A(l.length*7+3),r=new y,i=(o,t,e)=>(Array.isArray(o)?r.fromArray(o):r.set(o)).toArray(t,e);h.setAttribute("position",new Q([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]);const n=(o,t,e)=>{const v=new Float32Array(l.length*t);l.forEach((f,p)=>e(f,v,p*t)),h.setAttribute(o,new Y(v,t))};n("from",3,(o,t,e)=>t.set(o.at,e)),n("way",3,(o,t,e)=>t.set(o.way??[0,0,0],e)),n("when",4,(o,t,e)=>t.set([o.t,o.life??1,o.size,o.mode??Z],e)),n("more",2,(o,t,e)=>t.set([o.own??c(),c()],e)),n("tintA",3,(o,t,e)=>i(o.color,t,e)),n("tintB",3,(o,t,e)=>i(o.color2??o.color,t,e)),h.instanceCount=l.length;const s=`
      ${ie}
      varying vec2 q; varying vec2 up; varying float thin; varying float flat_; varying float left;
      void main() {
        q = position.xy; inkA = tintA; inkB = tintB; id = more.y; flat_ = 0.; left = 1.;
        float a = time - when.x, t = a / when.y, s = when.z;
        bool thrown = when.w > 1.5;
        float down = 1e3;
        if ( thrown ) down = ( way.y + sqrt( way.y * way.y + 2. * ${T.toFixed(2)} * max( 0., from.y - ground ) ) ) / ${T.toFixed(2)};
        vec3 p = place( thrown ? min( a, down ) / when.y : t );
        // The small ones dry at once.
        float stay = ${ae.toFixed(1)} * clamp( s * 14., .1, 1. );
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
        vec3 d = ( viewMatrix * vec4( thrown ? p + ( way - vec3( 0., ${T.toFixed(2)} * a, 0. ) ) * .02 : place( min( 1., t + e ) ), 1. ) ).xyz - v0;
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
      }`,m=`
      ${re}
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
      }`,d=new $(h,new O({uniforms:a,transparent:!0,depthWrite:!1,side:U,vertexShader:s,fragmentShader:m}));return d.frustumCulled=!1,d.renderOrder=30,{mesh:d,uniforms:a,tick:o=>a.time.value=o}}function ye(l,h,a,c,r,i,n=1,{up:s=.7,way:m=[0,0,0]}={}){const d=A(n*53+c);return Array.from({length:c},()=>{const o=d()*2*Math.PI,t=d()*1.5-.35,e=a*(.4+.9*d()),[v,f]=i[Math.floor(d()*i.length)];return{mode:oe,t:l+.03*d(),at:h,way:[Math.cos(o)*Math.cos(t)*e+m[0],Math.sin(t)*e+s+m[1],Math.sin(o)*Math.cos(t)*e+m[2]],size:r*(.35+1.5*d()**2.6),color:v,color2:f}})}const xe=[["#2a1420","#4b2740"],["#34182c","#251327"],["#2a1420","#5a2b3c"]],j={},H=new y;function le(l,h,a){const c=s=>H.fromArray(s).getHSL(j,D).l,r=(s,m)=>(c(s),H.setHSL(j.h,j.s,Math.min(.88,Math.max(.27,j.l)*m),D).toArray()),[i,n]=c(l.color)<.22?[h.color,l.color]:[l.color,h.color];return a()<.35?[r(i,1.08),r(n,1.08)]:[r(i,1.12),r(i,.84)]}function ke(l,{mode:h=Z,heart:a,goal:c,when:r,size:i=.09,life:n=1.2,train:s=3.5,flecks:m=4,wild:d=.8,lift:o=.5,twist:t=1.5,inks:e,seed:v=1}){const f=A(v*17+l.length),p=[];return l.forEach((w,M)=>{const x=r(w);if(x===null)return;const[S,_]=e?e[Math.floor(f()*e.length)]:le(w,l[(M+7)%l.length],f),z=()=>[d*(f()-.5),d*(.7*f()-.1),d*(f()-.5)],I=u=>w.map(b=>b+u*(f()-.5)),k=f(),g={mode:h,at:w,way:z(),t:x+.1*f(),life:n*(.8+.45*f()),size:i*(.34+.95*f()**2),color:S,color2:_,own:k};p.push(g);let C=g.t;for(let u=1,b=Math.round(s*2*f());u<=b;u++)C+=(.018+.03*f())*n,p.push({...g,at:I(i*2.4),t:C,size:g.size*(.78-.5*u/b)*(.75+.5*f())});for(let u=0;u<m;u++)p.push({...g,at:I(i*7),way:z(),t:x+.4*n*f(),life:g.life*(.75+.6*f()),size:i*(.1+.16*f()),own:f()})}),ce(p,{heart:a,goal:c,lift:o,twist:t})}function ce(l,{heart:h,goal:a,lift:c=.5,twist:r=1.5,ground:i=0}={}){const n=se(l),s=n.uniforms;return a&&s.goal.value.copy(a),h&&s.heart.value.copy(h),s.lift.value=c,s.twist.value=r,s.ground.value=i,n}export{xe as I,ge as O,ye as a,pe as b,we as l,me as m,ue as p,ke as s,ce as w};

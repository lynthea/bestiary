import{s as d0,l as D,h as n0,m as Z,a as B,n as v0,i as w0,M as g0,o as N,u as P,v as Y,Z as b0,F as x0,c as y0,J as q0,K as i0}from"./goods-DdFL-N3x.js";import{B as r0,F as W,j as l0,S as c0,k as f0,l as G,o as k0,G as V,O as S,ae as M0,Z as $,M as A0}from"./bestiary-DnTrjib4.js";const j0=`
float hash21( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * .1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float noise( vec2 p ) {
  vec2 i = floor( p ), f = fract( p );
  f = f * f * ( 3. - 2. * f );
  return mix( mix( hash21( i ), hash21( i + vec2( 1, 0 ) ), f.x ), mix( hash21( i + vec2( 0, 1 ) ), hash21( i + 1. ), f.x ), f.y );
}
`,V0=r=>[r.colors.wings,r.colors.scales,r.colors.eyes];function z0(r,{text:o=!1}={}){const n=[],l=[],a=[];for(let e=0;e<=20;e++)for(let t=0;t<=2;t++)n.push(...r(e/20,t/2)),l.push(e/20,1-t/2);for(let e=0;e<20;e++)for(let t=0;t<2;t++){const c=e*3+t,x=c+2+1;a.push(c,c+1,x,x,c+1,x+1)}const d=new r0;d.setAttribute("position",new W(n,3)),d.setAttribute("uv",new W(l,2)),d.setIndex(a);const f={picture:{value:null},there:{value:0},full:{value:0},time:{value:0},writing:{value:o?1:0},light:{value:1},soak:{value:0},stain:{value:0},rip:{value:0},hole:{value:0},lift:{value:0},away:{value:0},wrote:{value:1},words:{value:null},lettered:{value:0},wetA:{value:new G(.16,.62,.66)},wetB:{value:new G(.95,.36,.2)},wetC:{value:new G(.12,.3,.5)}};return{mesh:new l0(d,new c0({uniforms:f,side:f0,vertexShader:"varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`
        varying vec2 q; uniform sampler2D picture; uniform float there; uniform float full; uniform float time; uniform float writing; uniform float light; uniform float soak; uniform float stain; uniform float rip; uniform float hole; uniform float lift; uniform float away; uniform float wrote; uniform sampler2D words; uniform float lettered; uniform vec3 wetA; uniform vec3 wetB; uniform vec3 wetC;
        ${j0}
        float box( vec2 p, vec2 a, vec2 b ) { vec2 w = fwidth( p ); vec2 s = smoothstep( a - w, a + w, p ) * ( 1. - smoothstep( b - w, b + w, p ) ); return s.x * s.y; }
        void main() {
          vec3 paper = mix( vec3( .93, .83, .62 ), vec3( .985, .925, .77 ), smoothstep( .2, .75, noise( q * vec2( 5., 7. ) ) * .5 + noise( q * 17. ) * .25 + .25 ) );
          vec3 ink = vec3( .27, .13, .17 );
          float rim = min( min( q.x, 1. - q.x ), min( q.y, 1. - q.y ) );
          paper *= mix( vec3( .8, .66, .55 ), vec3( 1. ), smoothstep( 0., .07, rim + .03 * noise( q * 21. ) ) );
          paper *= mix( .62, 1., smoothstep( 0., .14, writing > .5 ? 1. - q.x : q.x ) );
          float a = 0.;
          // What somebody has written there, in ink and in red
          vec2 pen = lettered > .5 ? smoothstep( .06, .62, texture2D( words, q ).rg ) : vec2( 0. );
          // It writes itself from the top down.
          pen *= smoothstep( 0., .05, wrote * 1.1 - 1. + q.y + .04 * noise( q * 30. ) );
          if ( writing > .5 && lettered < .5 ) {
            // A title, lines of writing, and three claw marks in the margin.
            a = max( a, box( q, vec2( .14, .86 ), vec2( .62, .885 ) ) );
            float row = ( .8 - q.y ) * 15., i = floor( row ), f = fract( row );
            float end = .86 - .3 * step( .8, hash21( vec2( i, 3. ) ) );
            float word = step( .24, noise( vec2( q.x * 26., i * 7.3 ) ) );
            float hand = .5 + .16 * ( noise( vec2( q.x * 95., i * 3.1 ) ) - .5 ) * 2.;
            float w = fwidth( row );
            if ( row > 0. && i < 10. ) a = max( a, ( 1. - smoothstep( .085, .085 + w, abs( f - hand ) ) ) * word * step( .14, q.x ) * step( q.x, end ) * .85 );
          } else if ( writing < .5 ) {
            // A frame that waits for its picture.
            float d = abs( max( abs( q.x - .54 ) / .4, abs( q.y - .55 ) / .37 ) - 1. );
            a = max( a, ( 1. - smoothstep( .008, .008 + fwidth( d ), d ) ) * .6 );
            float line = box( q, vec2( .2, .085 ), vec2( .2 + .62 * max( .001, full ), .1 ) );
            if ( lettered < .5 ) a = max( a, line * step( .4, full ) * step( .25, noise( vec2( q.x * 30., 2. ) ) ) );
            if ( there > .5 ) {
              vec2 p = ( q - vec2( .54, .55 ) ) / vec2( .8, .74 ) + .5;
              if ( p.x > 0. && p.x < 1. && p.y > 0. && p.y < 1. ) {
                vec4 c = texture2D( picture, p );
                // The ink runs in from below.
                float on = smoothstep( 0., .06, full * 1.25 - p.y - .14 * noise( p * 11. ) );
                // Where somebody is out of the book, the page only has a print of them.
                paper = mix( paper, c.rgb, c.a * on * ( 1. - away ) );
                paper *= 1. - .13 * c.a * on * away;
              }
            }
          }
          if ( writing < .5 ) {
            // In metres from the middle of the picture
            vec2 p = ( q - vec2( .54, .55 ) ) * vec2( .153, .2375 );
            float r = length( p ), way = atan( p.y, p.x );
            // The colours that ran out of it stand on the page like water.
            float wet = length( p / vec2( .068, .096 ) ) + .5 * ( noise( q * 7. + 2. ) - .5 ) + .16 * ( noise( q * 23. ) - .5 );
            float in_ = soak * 1.5 - .35 - wet;
            vec3 dye = mix( wetA, wetB, smoothstep( .47, .53, noise( q * 5. + vec2( .25 * sin( time * .9 ), .2 * time ) ) ) );
            dye = mix( dye, wetC, .6 * smoothstep( .6, .66, noise( q * 8. - .15 * time ) ) );
            paper = mix( paper, paper * mix( vec3( 1. ), dye * 1.25, .88 ), smoothstep( 0., .03, in_ ) );
            paper *= 1. - .22 * ( 1. - smoothstep( 0., .05, abs( in_ - .03 ) ) ) * step( .02, soak );
            // Under what rises from it
            paper *= 1. - .5 * lift * ( 1. - smoothstep( .35, 1.05, length( ( p - vec2( .008, -.012 ) ) / vec2( .062, .088 ) ) ) );
            // Splashes of ink, more each time
            for ( int i = 0; i < 2; i++ ) {
              float f = float( i ), many = i == 0 ? 62. : 135.;
              vec2 s = p * many + 40., cell = floor( s ), o = vec2( hash21( cell + 3. ), hash21( cell + 17. ) );
              float when = hash21( cell + 31. ), big = ( .07 + .27 * pow( hash21( cell + 5. ), 2.5 ) ) * smoothstep( when, when + .12, stain * .3 );
              float d = length( s - cell - .3 - .4 * o ) + .05 * sin( way * 9. + 6. * o.x );
              float px = fwidth( s.x ) + 1e-4;
              a = max( a, ( 1. - smoothstep( big - px, big, d ) ) * step( .02, big ) );
            }
            // Rips that run out from the middle
            for ( int i = 0; i < 8; i++ ) {
              float f = float( i ), dir = f * .785 + .5 * sin( f * 2.4 ), len = ( .05 + .035 * fract( f * .618 ) ) * rip;
              vec2 e = vec2( cos( dir ), sin( dir ) );
              float along = dot( p, e ), off = dot( p, vec2( - e.y, e.x ) ) + .0055 * ( noise( vec2( along * 130., f * 9. ) ) - .5 );
              float wide = .0021 * rip * ( 1. - along / max( len, 1e-4 ) ), px = fwidth( off );
              float on = step( .012, along ) * step( along, len );
              paper = mix( paper, vec3( 1., .97, .9 ), on * ( 1. - smoothstep( wide + .0008, wide + .0008 + px, abs( off - .0006 ) ) ) );
              a = max( a, on * ( 1. - smoothstep( wide, wide + px, abs( off ) ) ) );
            }
            if ( hole > 0. ) {
              // Torn open: a ragged edge, and the pages under it, each torn a little less
              float jag = ( .047 + .013 * ( noise( vec2( way * 2.3, 1. ) ) - .5 ) * 2. + .005 * ( noise( vec2( way * 11., 4. ) ) - .5 ) * 2. ) * hole;
              float fibre = jag + .003 + .002 * noise( vec2( way * 23., 9. ) );
              float px = fwidth( r );
              float rim = 1. - smoothstep( fibre, fibre + px, r ), in2 = 1. - smoothstep( jag, jag + px, r );
              vec3 deep = vec3( .72, .56, .43 );
              deep = mix( deep, vec3( .52, .36, .3 ), 1. - smoothstep( jag * .72, jag * .72 + px, r + .004 * sin( way * 7. ) ) );
              deep = mix( deep, vec3( .3, .15, .17 ), 1. - smoothstep( jag * .45, jag * .45 + px, r + .003 * sin( way * 5. + 1. ) ) );
              deep *= mix( .55, 1., smoothstep( .0, .012, jag - r + p.y * .35 ) );
              paper = mix( paper, vec3( 1., .97, .9 ), rim );
              paper = mix( paper, deep, in2 );
              a *= 1. - rim;
            }
          }
          vec3 c = mix( mix( paper, vec3( .62, .13, .12 ), pen.g ), ink, max( a, pen.r ) );
          gl_FragColor = vec4( c * light, 1. );
          #include <colorspace_fragment>
        }`})),fill:e=>f.full.value=e,light:e=>f.light.value=e,set(e){for(const[t,c]of Object.entries(e))f[t].value=c},show(e){f.picture.value=e,f.there.value=e?1:0},letter(e){f.words.value=e,f.lettered.value=e?1:0},dye(...e){[f.wetA,f.wetB,f.wetC].forEach((t,c)=>t.value.fromArray(new k0(e[c]).toArray()))},bend(e){const{position:t}=d.attributes;for(let c=0;c<=20;c++)for(let x=0;x<=2;x++)t.setXYZ(c*3+x,...e(c/20,x/2));t.needsUpdate=!0},tick:e=>f.time.value=e}}function _0(r,o=.048,w=9){const n=[],l=[],a=[],d=[];for(let t=0;t<w;t++){const c=(t+.22*Math.sin(t*5.1))/w*2*Math.PI,x=Math.PI/w*1.02,k=o*(.62+.34*Math.sin(t*2.7+1));for(let q=0;q<=6;q++)for(const i of[-1,1]){const s=q/6,p=c+i*x*(1-s)**.8;if(n.push(r.x+Math.cos(p)*o,r.y,r.z+Math.sin(p)*o),l.push(-Math.cos(c)*k,s,-Math.sin(c)*k),a.push(i*(1-s)**.8,s),q<6){const v=n.length/3-1;i>0&&d.push(v-1,v,v+1,v,v+2,v+1)}}}const f=new r0;f.setAttribute("position",new W(n,3)),f.setAttribute("way",new W(l,3)),f.setAttribute("uv",new W(a,2)),f.setIndex(d);const b={peel:{value:0}},e=new l0(f,new c0({uniforms:b,side:f0,vertexShader:`
        attribute vec3 way; varying vec2 q; uniform float peel;
        void main() {
          q = uv;
          // Rolled up along its length
          float a = max( 1e-3, peel * 2.7 * uv.y ), l = length( way.xz ) * uv.y;
          vec3 p = position + vec3( way.x, 0., way.z ) / length( way.xz ) * l * sin( a ) / a + vec3( 0., l * ( 1. - cos( a ) ) / a, 0. );
          gl_Position = projectionMatrix * modelViewMatrix * vec4( p, 1. );
        }`,fragmentShader:`
        varying vec2 q;
        void main() {
          float side = 1. - q.y, e = max( abs( q.x ) / max( .02, pow( side, .8 ) ), q.y );
          vec3 c = gl_FrontFacing ? vec3( .95, .86, .68 ) : vec3( .8, .64, .5 );
          c *= mix( .78, 1.06, smoothstep( .1, .7, q.y ) );
          float px = fwidth( e );
          c = mix( c, vec3( .2, .09, .12 ), smoothstep( .9 - px, .9, e ) );
          gl_FragColor = vec4( c, 1. );
          #include <colorspace_fragment>
        }`}));return e.frustumCulled=!1,{mesh:e,peel(t){e.visible=t>0,b.peel.value=t}}}const{PI:C,sin:M,cos:B0,abs:T,max:e0,min:E,floor:Q}=Math,H=(...r)=>new G(...r),O=.165,j=.25,S0=j*.475,F=[0,0,0,1];function o0(r,{many:o=52,rim:w="#f0c070",stitch:m=null}={}){const n=B(r,{rich:.4}),l=B("#2a1426",{deep:.4}),a=B(w),d=m&&B(m),f=v0(12),b=w0(5);return(e,t)=>{const c=e.pm,x=g0(e)+.04,k=e.l*o,q=e.a*o*.86;let i=Q(k)-1,s=0,p=0,v=0;for(let h=0;h<2&&(s=Y(q+(i%2?.5:0))-.5,p=k-i,v=1+.42*Math.sqrt(e0(0,1-4*s*s))-.42*.25,!(p<v));h++,i++);const g=b(Q(q+(i%2?.5:0))+.5,i+.5,.5).id-.5,u=v-p;n(x+.2*g-.42*(1-S(.1,.75,p))+.1*f(e.a*40,e.l*40,1),t),N(t,a(x,F),(1-P(.13,u,c,o))*.55*(.5+g)),N(t,l(.12,F),(1-P(.05,u,c,o))*.85),N(t,n(x+.5,F),(1-P(.0032,e.edge,c,1))*.8),N(t,l(.1,F),$(e.edge-.006,.0016,c)*.6),d&&N(t,d(.1,F),$(e.edge-.0085,.0019,c)*(Y((e.a+e.l)*60)<.6?1:0)),b0(e,t,{foot:0,much:.6})}}function N0(r="#f1ddb0"){const o=B(r,{rich:.4}),w=B("#7a4a3a"),m=[0,0,0,1];return(n,l)=>{if(o(.12*n.ny-.12-.4*S(.3,.9,n.occ),l),T(n.ny)>.7)return;w(.2,m);const a=$(Y(n.y*520)-.5,.2,.2)*.45;for(let d=0;d<3;d++)l[d]+=(m[d]-l[d])*a}}function C0(r){const o=B("#f2a52c",{deep:.8}),w=B("#c8401c"),m=B("#22101c",{deep:.4});return(n,l)=>{const a=T(n.x)-r,d=Math.hypot(a,n.z)/.0225,f=Math.atan2(n.z,a),b=45;o(.1-.3*S(.55,1,d),l),N(l,w(.1,F),P(.62+.1*M(f*9)+.06*M(f*17),d,n.px,b)),N(l,m(.1,F),1-P(.0042*Math.sqrt(e0(0,1-(n.z/.017)**2)),T(a),n.px,1)),N(l,m(.1,F),P(.93,d,n.px,b))}}const A=r=>(o,w)=>{const{ny:m}=o;o.ny=.55*T(m),r(o,w),o.ny=m},F0=Z("#c98a3a",{rust:.12,dents:60}),L=Z("#e8b244",{rust:.03,dents:70}),p0=Z("#6d6886",{rust:.2,dents:60}),h0=Z("#c3c9e2",{rust:0,dents:64}),U=n0("#efe0bd",{foot:"#b98a5c",rings:8,gleam:.5}),a0=n0("#33233a",{foot:"#c9a47c",rings:9,gleam:.4}),s0=D("#8c3f2a",{inset:.005,worn:.8}),R=D("#4a2430",{inset:.005,stitch:null}),O0=i0("#4a2620",{much:.2}),I0=i0("#74cfe0",{lift:.08,much:.25,rich:.5}),K={common:{thick:-.004,board:D("#b98350",{inset:.007,stitch:"#5a2f26",worn:.9}),fit:null,emblem:"burnt",claw:U,strap:d0.rope,clasps:[0],ribbon:"#8c3f2a"},uncommon:{thick:-.001,board:D("#2f6f66",{inset:.007,stitch:"#e8d3a0"}),fit:p0,emblem:"iron",claw:U,strap:s0,clasps:[-.065,.065],ribbon:"#d99a4e"},rare:{thick:0,board:D("#6e2436",{inset:.007,stitch:"#e8b244"}),fit:F0,stud:L,emblem:"gold",claw:U,strap:s0,clasps:[-.065,.065],ribbon:"#d2492f"},epic:{thick:.008,board:o0("#40407e",{rim:"#b9b4f0",stitch:null}),fit:h0,emblem:"crystal",claw:a0,strap:R,clasps:[-.075,0,.075],ribbon:"#74cfe0"},legendary:{thick:.017,board:o0("#7c2130",{many:44,rim:"#ffb35c"}),fit:L,emblem:"eye",claw:a0,strap:R,clasps:[-.075,0,.075],horns:!0,edge:"#eec05e",ribbon:"#ffb21f"}},P0=r=>.046+K[r].thick,m0=r=>(o,w)=>{const m=.03+r+.016*M(C*E(1,o*1.25))-.01*o-.012*(1-S(0,.12,o));return[w*(.004+o*(O-.012)),m]},I=20;function T0(r){const o=Array.from({length:I},(w,m)=>{const[n,l]=[m,m+1].map(a=>r(a/I,1));return[Math.hypot(l[0]-n[0],l[1]-n[1]),Math.atan2(l[1]-n[1],l[0]-n[0])]});return w=>{const m=S(.2,.75,w),n=[[.004*(1-2*w),r(0,1)[1]+.0074]];return o.forEach(([l,a],d)=>{const f=(d+.5)/I,b=S(0,1,1.4*w-.4*(m*f+(1-m)*(1-f))),e=a+(C-2*a)*b,[t,c]=n[d];n.push([t+l*B0(e),c+l*M(e)])}),l=>{const a=E(I-1,Q(l*I)),d=l*I-a;return[0,1].map(f=>n[a][f]*(1-d)+n[a+1][f]*d)}}}const J={};function D0(r){if(J[r])return J[r];const o=K[r],{thick:w,claw:m,strap:n}=o,l=A(o.board),a=o.fit&&A(o.fit),d=o.stud?A(o.stud):a,f=m0(w),b=11,e=N0(o.edge),t=(i,s,p)=>{const v=new x0({seed:b+s+i.length,hung:!0,fine:1.3});p(v);const{group:g}=v.build({name:i,size:s,line:.0012,levels:1,soon:!1});return y0(g),g},c=i=>t(i>0?"Bestiary, right":"Bestiary, left",1024,s=>{s.sheet(Array.from({length:6},(g,u)=>Array.from({length:8},(h,y)=>[i*(.006+O*u/5),.006+.001*u,i*(.5-y/7)*(j+.016)])),l,{thick:.0085});const p=(.0355+w)/3+.001;for(const g of[.5,1.5,2.5])s.sheet(Array.from({length:7},(u,h)=>Array.from({length:5},(y,z)=>{const[_,u0]=f(h/6,i),t0=u0+.003;return[_,E(.0135+(t0-.0135)*(g/3),t0-p/2),i*(z/4-.5)*-j*(.962+.004*g)]})),e,{thick:p});if(a)for(const g of[-1,1]){const u=[i*(O+.007),.0125,g*(j/2+.0085)];s.sheet([0,1].map(h=>[0,1].map(y=>[u[0]-i*.038*h,u[1]+.0035,u[2]-g*.038*y*(1-.92*h)])),a,{thick:.0036}),s.sheet([0,1].map(h=>[0,1].map(y=>[u[0]-i*.05*h,.0052-.0014*h,u[2]-g*.05*y*(1-.92*h)])),a,{thick:.0036}),s.blob([u[0]-i*.012,u[1]+.006,u[2]-g*.012],[.0042,.0032,.0042],a,{segs:7,rings:5}),s.blob([u[0]-i*.014,.002,u[2]-g*.014],[.005,.0034,.005],d,{segs:7,rings:5}),o.horns&&s.pole([[u[0]-i*.026,.001,u[2]-g*.026],[u[0]-i*.008,-.0105,u[2]-g*.008],[u[0]+i*.007,-.0085,u[2]+g*.01]],[.0068,8e-4],A(m),{segs:8,tip:!0})}else for(const g of[-1,1]){const u=[i*(O+.0065),.0052,g*(j/2+.008)];s.sheet([0,1].map(h=>[0,1].map(y=>[u[0]-i*.045*h,u[1]-.0014*h,u[2]-g*.045*y*(1-.9*h)])),R,{thick:.0034})}const v=O/2+.008;s.put({at:[i*v,.0035,0],tilt:C},()=>{const g=(h,y=.0062,z=0)=>{for(const _ of[-1,0,1])s.pole([[_*.013-.004,.003+z,.03-.004*T(_)],[_*.0145,.0085+z,.004],[_*.012+.004,.004+z,-.031+.004*T(_)]],[y,8e-4],h,{segs:7,tip:!0})},u=(h,y=1)=>s.lathe([[.034,-.003],[.034,.0015],[.03,.004],[.0265,.0025],[4e-4,.0022]].map(([z,_])=>[z*y,_]),h,{segs:22,ends:[!0,!1]});if(o.emblem==="burnt")for(const h of[-1,0,1])s.sheet([0,.3,.65,1].map(y=>[-1,1].map(z=>[h*.0145+.004*(y-.5)+z*.0052*M(C*E(1,.2+y))*(1-.7*y),.0022,.031-.064*y])),O0,{thick:.0016});if((o.emblem==="iron"||o.emblem==="gold")&&(u(A(o.emblem==="gold"?L:p0)),g(A(m))),o.emblem==="crystal"){u(A(h0)),s.lathe([[.0175,.001],[.0185,.0045],[.011,.0095],[4e-4,.0105]],A(I0),{segs:6,ends:[!0,!1]});for(let h=0;h<4;h++)s.put({turn:(h+.5)*(C/2)},()=>s.pole([[0,.002,.029],[0,.0095,.0225],[0,.0098,.013]],[.0042,8e-4],A(m),{segs:7,tip:!0}))}if(o.emblem==="eye"){u(A(L),1.12),s.blob([0,.0015,0],[.0225,.008,.0225],C0(v),{segs:20,rings:9,ends:[!0,!1]});for(const h of[-1,1])s.pole([[-.0335,.002,h*.004],[-.018,.0085,h*.018],[0,.0095,h*.0228],[.018,.0085,h*.018],[.0335,.002,h*.004]],y=>.0014+.0042*M(C*y),A(m),{segs:7})}})}),x=t("Bestiary, ribbon",256,i=>i.sheet(Array.from({length:6},(s,p)=>{const v=p/5;return[-1,0,1].map(g=>[.006+g*.0055+.014*M(v*4),.036+w-(.034+w)*S(.5,.9,v)+.004*M(v*7),j*.3+.105*v])}),q0(o.ribbon,{trim:null,hem:0,stain:0}),{thick:.0016})),k=t("Bestiary, spine",256,i=>{i.pole([[0,.004,-j/2-.006],[0,0,0],[0,.004,j/2+.006]],.0105,l,{segs:10});for(const s of[-.088,-.032,.032,.088])i.pole([[0,.0012,s-.0042],[0,4e-4,s],[0,.0012,s+.0042]],p=>.0116+.0014*M(C*p),a??R,{segs:10})}),q=t("Bestiary, clasps",256,i=>{const s=w*1.2;for(const p of o.clasps)i.sheet([0,1,2].map(v=>[-1,0,1].map(g=>[(.018+s/2)*v,.003*v*(2-v),p+g*.0095])),n,{thick:.003}),i.pole([[.032+s,.001,p],[.054+s,.0055,p],[.068+s,-.005,p]],[.0065,.001],m,{segs:7,tip:!0})});return J[r]={right:c(1),left:c(-1),spine:k,clasps:q,tail:x}}function W0(r="rare",{tail:o=!0}={}){const{thick:w}=K[r],m=D0(r),n=new V,[l,a]=[new V,new V],d=m.spine.clone(),f=m.clasps.clone(),b=P0(r);return l.add(m.right.clone(),f),o&&l.add(m.tail.clone()),a.add(m.left.clone()),n.add(l,a,d),f.position.set(O+.004,.012,0),{tier:r,group:n,right:l,left:a,thick:b,leafAt:m0(w),open(e,t=0){const c=(1-e)*(C/2);l.rotation.z=c,a.rotation.z=-c,l.position.x=b*M(c),a.position.x=-b*M(c),d.scale.x=1+b/.0105*e0(0,M(c)),f.rotation.z=1.72*t}}}function H0({tier:r="rare",tail:o}={}){const w=W0(r,{tail:o}),{group:m,right:n,left:l,leafAt:a}=w,d=T0(a),{thick:f}=K[r],b=(p,v)=>z0((g,u)=>{const[h,y]=a(p>0?g:1-g,p);return[h,y+.0062,(u-.5)*j*.95]},v),e=b(1),t=b(-1,{text:!0});n.add(e.mesh),l.add(t.mesh);const c=H(.0866,.0465+f,-.012),x=_0(c);x.peel(0),n.add(x.mesh);const k=b(1),q=b(-1,{text:!0}),i=new V().add(k.mesh,q.mesh);for(const{mesh:p}of[k,q])p.material.side=M0,p.frustumCulled=!1;i.visible=!1,m.add(i);let s=null;return Object.defineProperty(w,"air",{get:()=>s}),Object.assign(w,{page:e,text:t,front:k,back:q,spot:c,fill:e.fill,tick:p=>e.tick(p),turn(p){const v=p%1;if(i.visible=v>0&&v<1,s=null,!i.visible)return;const g=s=d(v);k.bend((u,h)=>[...g(u),(h-.5)*j*.95]),q.bend((u,h)=>[...g(1-u),(h-.5)*j*.95]),k.light(1-.2*S(0,.5,v)),q.light(.8+.2*S(.5,1,v))},tear(p){e.set({hole:p}),x.peel(p)}})}const X=new A0;function L0({group:r,right:o,left:w,leafAt:m},n,l,a,d=0,f=-1){const b=(l-.004)/(O-.012),e=a||!n?v=>m(v,a||1):n,[t,c]=[e(b),e(E(1,b+.06))],x=a>0||!a&&!n?o:a<0?w:r,k=Math.hypot(c[0]-t[0],c[1]-t[1])||1,[q,i]=[(c[0]-t[0])/k,(c[1]-t[1])/k],s=a||!n?.0074-d:.0012,p=a<0?-1:1;return r.updateWorldMatrix(!0,!1),x.updateWorldMatrix(!1,!1),X.extractRotation(x.matrixWorld),{at:x.localToWorld(H(t[0]-p*i*s,t[1]+p*q*s,f*S0)),out:H(0,0,f).applyMatrix4(X),across:H(p*q,p*i,0).applyMatrix4(X)}}export{O as H,j as T,L0 as a,H0 as b,K as c,W0 as d,V0 as e,j0 as n,o0 as s,P0 as t};

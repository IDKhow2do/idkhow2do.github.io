import{n as e}from"./rolldown-runtime.DRW34idl.js";import{$ as t,Bt as n,Ct as r,Dt as i,Et as a,H as o,O as s,Q as c,Y as l,Z as u,a as d,dt as f,f as p,g as m,h,i as g,j as _,k as v,s as y,st as b,u as x,v as S,w as C,x as w,zt as T}from"./three.module.XEUgaahT.js";import{a as ee,i as E,n as te,o as ne,r as re,s as D,t as O}from"./mesh.C_HgI4pB.js";var ie=.93,k={rock:0,settle:1,grow:2,light:3,wall:4};function A(e,t,n){return l.smoothstep(n,e,t)}function j(e,t,n,r){return{pivot:e,birth:t,span:n,style:r}}function ae(e,t){let n=new Map,r=[];e.traverse(e=>{if(!(e instanceof u)||Array.isArray(e.material)||!e.geometry.hasAttribute(`buildPivot`))return;let i=e.material,a=n.get(i);a||(a=i.clone(),a.onBeforeCompile=e=>{e.uniforms.uBuild=t,e.vertexShader=`
          uniform float uBuild;
          attribute vec4 buildPivot;
          attribute vec2 buildMotion;
          varying float buildLight;
        `+e.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          float q = clamp((uBuild - buildPivot.w) / buildMotion.x, 0., 1.);
          float easeOut = 1. - pow(1. - q, 3.);
          float spring = easeOut + .15 * sin(q * 6.2831853) * sin(q * 3.14159265) * -1.;
          float style = buildMotion.y;
          buildLight = 1.;
          vec3 pivot = buildPivot.xyz;
          if (style == ${k.light}.) {
            buildLight = smoothstep(.05, .85, q) * (1. + .18 * sin(q * 3.14159265));
          } else if (style == ${k.wall}.) {
            float rows = mix(5., 17., clamp(abs(position.y - pivot.y) * .35, 0., 1.));
            float climb = (floor(easeOut * rows) + smoothstep(0., .8, fract(easeOut * rows))) / rows;
            transformed = pivot + (position - pivot) * vec3(step(.0001, q), climb, step(.0001, q));
          } else {
            transformed = pivot + (position - pivot) * spring;
            if (style == ${k.rock}.) {
              float drift = sin(dot(pivot, vec3(12.7, 33.9, 71.2)));
              transformed += vec3(drift * .62, -1.95, -drift * .49) * (1. - easeOut);
            }
            if (style == ${k.settle}.) transformed.y += .72 * (1. - easeOut);
          }
          if (q <= 0.) transformed = pivot;
          if (q >= 1.) transformed = position;
        `),e.fragmentShader=`varying float buildLight;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight *= buildLight;
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>`world-build`,n.set(i,a)),r.push({mesh:e,original:i,variant:a,birth:e.geometry.userData.buildBirth})});let i=!1;return{useMaterials(e){if(i!==e){i=e;for(let{mesh:t,original:n,variant:i}of r)t.material=e?i:n}},pose(e){for(let{mesh:t,birth:n}of r)t.visible=e>n},dispose(){n.forEach(e=>e.dispose())}}}function oe(e,t){let n=D(55207),r=[],a=[];for(let e=0;e<116;e++){let e=n()*Math.PI*2,t=1+n()**1.6*8.8;r.push(Math.cos(e)*t,-4.4+(n()-.5)*3.1,Math.sin(e)*t*.79),a.push(.019+n()*.049,n(),n())}let o=new v;o.setAttribute(`position`,new w([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute(`origin`,new s(new Float32Array(r),3)),o.setAttribute(`shape`,new s(new Float32Array(a),3)),o.instanceCount=a.length/3;let c=new i({uniforms:{uBuild:t},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float uBuild;
      attribute vec3 origin;
      attribute vec3 shape;
      varying vec2 uvDust;
      varying float glint;
      void main() {
        float gather = smoothstep(.02, .28, uBuild);
        float spin = (1. - gather) * shape.y * 1.6;
        vec2 swirl = mat2(cos(spin), -sin(spin), sin(spin), cos(spin)) * origin.xz;
        vec3 p = vec3(swirl.x, origin.y - (1. - gather), swirl.y);
        p.xz *= mix(1.36, .66, gather);
        p.y += gather * (.6 + shape.z * 2.4);
        vec4 center = modelViewMatrix * vec4(p, 1.);
        uvDust = position.xy;
        glint = smoothstep(.008 + shape.y * .045, .10, uBuild)
          * (1. - smoothstep(.15 + shape.z * .08, .36, uBuild))
          * (.42 + .58 * pow(.5 + .5 * sin(shape.y * 62.8 + uBuild * 48.), 2.));
        gl_Position = projectionMatrix * (center + vec4(position.xy * shape.x, 0., 0.) * length(modelMatrix[0].xyz));
      }
    `,fragmentShader:`
      varying vec2 uvDust;
      varying float glint;
      void main() {
        float core = 1. - smoothstep(0., 1., length(uvDust));
        gl_FragColor = vec4(1., .66, .39, core * core * glint * .77);
      }
    `}),l=new u(o,c);return l.frustumCulled=!1,l.visible=!1,e.add(l),e=>{l.visible=e>0&&e<.36}}function se(e,n,r,i){let a=new d(r-.006,1,r-.006),o=new v;o.setAttribute(`position`,a.getAttribute(`position`)),o.setAttribute(`normal`,a.getAttribute(`normal`)),o.setIndex(a.index),o.setAttribute(`coreColumn`,new s(new Float32Array(n),4)),o.instanceCount=n.length/4;let c=new t({color:6841717});c.onBeforeCompile=e=>{e.uniforms.uBuild=i,e.vertexShader=`
      uniform float uBuild;
      attribute vec4 coreColumn;
      varying float coreShade;
    `+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float seed = fract(sin(dot(coreColumn.xy, vec2(12.9898, 78.233))) * 43758.5453);
      float rising = ((uBuild - .085 - seed * .017) / .0075 - 28.) * ${r};
      float layers = floor(rising / ${r}) * ${r};
      float ceiling = min(coreColumn.w, layers + .018);
      float floorY = coreColumn.z;
      coreShade = .88 + seed * .25;
      if (ceiling <= floorY) transformed = vec3(coreColumn.x, floorY, coreColumn.y);
      else transformed = vec3(coreColumn.x + position.x,
        mix(floorY, ceiling, position.y + .5), coreColumn.y + position.z);
    `),e.fragmentShader=`varying float coreShade;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight *= coreShade;
#include <opaque_fragment>`)};let l=new u(o,c);return l.visible=!1,l.frustumCulled=!1,e.add(l),e=>{l.visible=e>.107&&e<.438}}var M={about:[.35,-1.45,1.85,1.49],posts:[-6.15,2.21,1.38,1.04],photos:[-6.63,-1.65,1.3,1.14],records:[.64,4.23,1.38,1.01],showcase:[5.61,3.31,1.44,1.25],guestbook:[4.82,-.26,1.13,.88],portal:[4.83,-4.34,1,.88]},N=3423054,P=2303542,ce=9987661,F=9988681,le=0xc2a786,ue=0xbeb3a3,de=0xffad61,I=0xffd2a0,fe=0xad7655,L=4680806,pe={A:[`.#.`,`#.#`,`###`,`#.#`,`#.#`],B:[`##.`,`#.#`,`##.`,`#.#`,`##.`],C:[`.##`,`#..`,`#..`,`#..`,`.##`],E:[`###`,`#..`,`##.`,`#..`,`###`],F:[`###`,`#..`,`##.`,`#..`,`#..`],I:[`###`,`.#.`,`.#.`,`.#.`,`###`],K:[`#.#`,`#.#`,`##.`,`#.#`,`#.#`],L:[`#..`,`#..`,`#..`,`#..`,`###`],M:[`#...#`,`##.##`,`#.#.#`,`#...#`,`#...#`],O:[`.#.`,`#.#`,`#.#`,`#.#`,`.#.`],P:[`##.`,`#.#`,`##.`,`#..`,`#..`],R:[`##.`,`#.#`,`##.`,`#.#`,`#.#`],D:[`##.`,`#.#`,`#.#`,`#.#`,`##.`],S:[`.##`,`#..`,`.#.`,`..#`,`##.`],T:[`###`,`.#.`,`.#.`,`.#.`,`.#.`],U:[`#.#`,`#.#`,`#.#`,`#.#`,`.#.`],V:[`#.#`,`#.#`,`#.#`,`#.#`,`.#.`],W:[`#...#`,`#...#`,`#.#.#`,`##.##`,`.#.#.`],书:[`..#...`,`.####.`,`..#.#.`,`######`,`..#..#`,`..#.#.`,`..#...`],茶:[`.#.#.`,`#####`,`..#..`,`.#.#.`,`..#..`,`#####`,`.###.`]};function me(e,t,n,r,i,a,o=I,s=1.7){let c=[...t].map(e=>pe[e]??[`...`]),l=n-c.reduce((e,t)=>e+t[0].length+1,-1)*a/2;for(let t of c){for(let n=0;n<t.length;n++)for(let c=0;c<t[n].length;c++){if(t[n][c]!==`#`)continue;let u=c;for(;t[n][c+1]===`#`;)c++;let d=c-u+1;e.box(l+(u+d/2)*a,r+((t.length-1)/2-n)*a,i,d*a*.98,a*.91,.013,o,s)}l+=(t[0].length+1)*a}}function R(e,t,n,r=ue,i=.06){e.box(0,i,0,t,.15,n,r),e.box(0,i-.14,0,t-.1,.15,n-.05,7432550)}function he(e,t,n,r,i=N,a=.44){for(let o=0;o<8;o++){let s=(o+.5)*t/16,c=r+(o+.5)*a/8;for(let r of[-1,1]){let a=r*(t/2-s);e.box(a,c,0,t/16+.015,.105,n,i,o%3==0?1.13:1);for(let r=-n/2+.15;r<n/2;r+=.25)e.box(a,c+.062,r,t/16+.014,.027,.033,i,1.24)}}e.box(0,r+a+.04,0,.15,.095,n+.14,N)}function ge(e,t,n,r,i,a,o=N){for(let s of[-1,1])e.box(t+s*i/2,n,r,.072,a+.08,.107,o),e.box(t,n+s*a/2,r,i,.072,.107,o)}function z(e,t,n,r,i,a,o,s=de){ge(e,n,r,i,a,o),t.box(n,r,i-.022,a-.06,o-.06,.051,s,2.3),e.box(n,r,i+.024,.043,o,.045,N),e.box(n,r-o/2-.02,i+.06,a+.1,.06,.16,le)}function B(e,t,n,r,i,a,o){t.box(n,r,i,.04,o-.055,a-.055,de,2.1);for(let t of[-1,0,1])e.box(n+.021,r,i+t*a/2,.06,o+.04,.045,N);for(let t of[-1,1])e.box(n+.02,r+t*o/2,i,.06,.052,a,N)}function _e(e,t,n,r,i,a,o){let s=D(o),c=[0xb65c51,0xdca671,6850954,0xe1c590,9988971,0xb69967,7901564];for(let o=0;o<i;o++){let i=n+o*.245;e.box(t+a/2,i,r,a,.032,.15,F);for(let n=0;n<a/.068-1;n++){let a=.095+s()*.107;e.box(t+.047+n*.068,i+a/2+.015,r+.017,.04+s()*.024,a,.101,c[Math.floor(s()*c.length)])}}}function ve(e,t,n,r,i){e.box(n,r+.18,i,.05,.2,.05,N),e.box(n,r+.087,i,.16,.035,.16,9914423),t.box(n,r,i,.144,.15,.142,0xff8152,3),e.box(n,r-.087,i,.15,.035,.15,0xb44a36),e.box(n,r-.14,i,.024,.08,.024,0xe18345)}function ye(e,t,n,r){let i=0xc77747;e.box(t,n+.07,r,.32,.14,.18,i),e.box(t+.16,n+.13,r+.015,.16,.16,.17,0xe39859),e.box(t+.14,n+.23,r+.078,.057,.071,.055,i),e.box(t+.15,n+.23,r-.045,.057,.071,.055,i),e.box(t+.231,n+.139,r+.073,.011,.028,.025,P),e.box(t-.17,n+.032,r+.12,.15,.063,.055,i),e.box(t-.23,n+.077,r+.115,.045,.092,.055,i)}function be(e,t){let n=0xc2b0a1;R(e,3.7,2.89),e.box(0,1.36,-1.31,3.5,2.62,.22,n);for(let t of[-1.65,1.65])e.box(t,1.43,-.2,.22,2.52,1.9,n),e.box(t,.23,.92,.22,.3,.45,n),e.box(t,1.6,.89,.22,.14,.52,n),e.box(t,2.52,.97,.22,.26,.53,n);e.box(0,1.52,0,3.54,.146,2.77,F),e.box(0,2.71,.26,3.58,.18,2.16,n),e.box(-1.12,1.44,.94,.91,2.53,.74,0xa99383),t.box(.6,1.433,.565,2,2.37,.028,0xf2b375,1.21),t.box(.61,.174,.959,2,.036,.77,0xd89c66,1.08),t.box(.61,1.6,.946,2,.039,.77,0xc69162,1.15);for(let e=0;e<13;e++){let n=-.36+.154*e;t.box(n,.194,.9,.014,.008,.68,9790278,.89),t.box(n,1.625,.9,.014,.008,.68,0x9b684a,.85)}t.box(.598,2.525,.652,1.87,.028,.094,I,3.3),e.box(-.45,1.5,1.29,.16,2.66,.18,N),e.box(1.58,1.49,1.28,.15,2.67,.18,N);for(let t of[.27,1.55,2.6])e.box(.57,t,1.32,2.06,.095,.15,N);for(let t of[.93,2.07])e.box(.76,t,1.33,.046,1.06,.091,N);for(let t of[.94,2.06])e.box(1.65,t,1.18,.095,1.08,.062,N);e.box(-1.16,.76,1.328,.48,1.16,.12,L),ge(e,-1.16,.76,1.41,.49,1.17,7827822),z(e,t,-1.13,2.16,1.325,.52,.64,0xffc584),B(e,t,1.78,2.02,-.48,.5,.5),B(e,t,1.78,.9,-.31,.59,.61);for(let t of[-.92,.91])e.box(t,2.82,.49,1.66,.095,2.43,N),e.box(t,2.88,.52,1.64,.046,2.39,6184813);he(e,3.83,2.29,2.93,5396068,.58),e.box(-1.08,3.41,-.35,.3,.59,.34,9397077);for(let t of[3.29,3.47,3.68])e.box(-1.08,t,-.35,.324,.046,.365,6903907);ye(e,.38,3.51,1.1),_e(t,-.25,1.72,.797,4,1.69,741);for(let e of[-.27,1.46])t.box(e,2.063,.839,.054,.75,.23,fe,1.1);t.box(.67,.67,.896,1.24,.096,.49,0xad7452,1.16);for(let t of[.14,1.17])e.box(t,.43,.897,.064,.43,.41,N);e.box(1.08,.733,.97,.126,.034,.117,6768715),e.box(1.08,.865,.97,.032,.282,.034,N),t.box(1.08,1.055,.97,.233,.099,.207,0xe6ac58,1.32),t.box(1.08,.999,.97,.195,.034,.175,0xffcf86,4),t.box(.43,.734,.993,.3,.034,.197,0xe1c7a4,1.25),e.box(.41,.755,.995,.014,.013,.176,8874850),e.box(.36,.53,1.025,.33,.063,.29,L),e.box(.36,.65,1.15,.33,.29,.044,L);for(let t=0;t<3;t++)e.box(-.94,.045-t*.071,1.47+t*.15,1.17,.092,.17,ue);e.box(-.68,1.71,1.45,.17,.21,.16,ce),t.box(-.68,1.72,1.54,.09,.13,.028,I,4),e.box(1.02,.066,1.62,1.06,.13,.52,F);for(let t=0;t<6;t++)e.box(.61+.17*t,.168,1.62,.14,.15+t%3*.045,.24,t%2?8294229:0x9c894e)}function V(e,t,n,r,i,a,o){R(e,n+.14,r+.14),e.box(0,.99,-r/2+.06,n,1.94,.12,i);for(let t of[-n/2+.07,n/2-.07])e.box(t,.99,0,.14,1.94,r,i);e.box(0,1.73,r/2-.02,n,.49,.19,i),e.box(0,.25,r/2-.06,n,.28,.16,i),e.box(0,1.95,0,n+.23,.12,r+.24,a),e.box(0,2.04,0,n+.13,.075,r+.09,a,1.19);for(let t of[-n/2+.12,n/2-.12])e.box(t,.97,r/2+.016,.16,1.51,.16,a);e.box(0,1.74,r/2+.09,n*.79,.28,.06,a),me(t,o,0,1.74,r/2+.128,.042),t.box(0,1.53,r/2+.063,n*.72,.027,.055,I,2.8),e.box(n*.3,.82,r/2-.05,.48,1.13,.13,a),z(e,t,n*.3,.94,r/2+.028,.32,.77),e.box(n*.3,.206,r/2+.162,.62,.095,.31,ue)}function xe(e,t){V(e,t,2.62,1.95,0xb69465,5729620,`BOOKS`),e.box(-.37,.93,.54,1.51,1.16,.029,0xc89963),t.box(-.37,.94,.538,1.48,1.15,.076,de,1.22),_e(e,-1.08,.43,.7,4,1.4,644),ge(e,-.37,.94,.979,1.51,1.16,4872522),B(e,t,1.321,.99,-.27,.62,.65);for(let t=0;t<13;t++)e.box(-1.2+.2*t,1.54,1.18,.194,.055,.44,t%2?0xc1a989:7295310);let n=5191981;e.beam([-1.03,.06,1.42],[-1.03,.67,1.29],.045,n),e.beam([-.61,.06,1.42],[-.61,.67,1.29],.045,n),e.beam([-1.03,.06,1.06],[-1.03,.67,1.29],.045,n),e.beam([-.61,.06,1.06],[-.61,.67,1.29],.045,n),e.beam([-.82,.2,1.42],[-.82,.64,1.325],.39,3160885,.045);for(let t=0;t<3;t++)e.box(-.82,.35+.09*t,1.427-t*.018,.22-.021*t,.016,.013,le);he(e,2.85,2.13,2.06,4544590,.29)}function H(e,n,i,a,o,s=0){let l=s?new u(new r(s,n,32),new c({color:a,side:2})):new u(new h(n,n,i,32).rotateX(Math.PI/2),new t({color:a}));return l.position.z=o,e.add(l),l}function Se(e,t,n){V(e,t,2.49,2.07,0xa47266,5783372,`CAMERA`),z(e,t,-.4,.98,1.055,1.1,.93),B(e,t,1.257,.99,.11,.62,.69),ve(e,t,-1.001,1.48,1.164);for(let t of[-.77,-.43,-.12])e.box(t,.97,1.088,.192,.23,.033,0xe3cfb0),e.box(t,.99,1.11,.14,.14,.016,t===-.43?L:ce);let r=new C;r.position.set(0,2.62,.15),n.add(r),e.box(0,2.52,.09,1.91,.79,.79,P);for(let t of[2.16,2.88])e.box(0,t,.09,1.95,.16,.83,0xb4a9a0);e.box(-.09,3,.01,.57,.16,.62,0xb9aca4),e.box(-.57,2.98,.04,.25,.094,.26,N),e.box(.66,2.775,.503,.31,.19,.047,0xb2bbc4),e.box(.66,2.775,.53,.21,.105,.021,5137792),H(r,.432,.22,3159626,.49),H(r,.395,.15,8420232,.64),H(r,.322,.13,2108743,.72),H(r,.23,.016,3430524,.794);let i=new O;i.box(-.094,.079,.811,.108,.107,.015,0xa0c7c7,1.1),i.box(.094,-.088,.812,.069,.048,.014,9406908,1),i.mesh(new c({vertexColors:!0}),r,!1)}function Ce(e,t,n){V(e,t,2.71,1.92,9794684,4799840,`RECORDS`),z(e,t,-.45,.99,.985,1.21,.91,0xe6a67d),B(e,t,1.372,1.05,-.21,.65,.75),e.box(-.41,.7,1.026,1.1,.07,.115,F);for(let t=0;t<5;t++){let n=-.87+t*.185;e.box(n,.81,1.065,.162,.158,.027,[6764377,4153442,8419396][t%3]),e.box(n+.034,.834,1.084,.058,.057,.01,[0xf3c078,0xb77586,0xacbdb2][t%3])}e.box(0,2.32,.34,1.91,.67,.2,5653590);let r=new C;r.position.set(0,2.57,.57),r.rotation.z=-.24,n.add(r),H(r,.718,.108,2236984,0);for(let e=0;e<9;e++){let t=.68-e*.052;H(r,t,0,e%2?3158346:4473434,.057,t-.013)}let i=new u(new x(.247,32),new c({color:0xde9360}));i.position.z=.062,r.add(i);let a=new O;a.box(-.08,.105,.068,.13,.036,.016,I,.8),a.box(.065,-.091,.068,.2,.029,.016,9983332);let o=a.mesh(new c({vertexColors:!0}),r,!1);H(r,.028,.016,2565433,.075);let s=[];for(let t of[-1.29,1.29]){e.box(t,.32,1.16,.4,.56,.34,4274501),e.box(t,.32,1.34,.32,.45,.035,6706533);let r=new C;r.position.set(t,.36,1.36),n.add(r),s.push(r),H(r,.115,.045,2631990,0),H(r,.05,.032,8548737,.026)}return{vinyl:r,label:i,labelPrint:o,speakers:s}}function we(e,t,n){let r=1.04,i=1.34,a=1.48,o=2.14,s=7505030;R(e,2.82,2.3,0xa8a099);for(let t=0;t<5;t++){let n=(t-2)*i/2;for(let i of[-1.04,r])e.box(n,.79,i,.053,1.39,.059,s),(t===0||t===4)&&e.box(n,a,0,.067,.068,2.18,s)}for(let t of[-1.04,0,r]){for(let n of[-1.34,i])e.beam([n,a,t],[0,o,t],.063,s),e.box(n,.79,t,.055,1.39,.062,s);t&&e.box(0,a,t,2.69,.058,.065,s)}e.box(0,o,0,.06,.06,2.2,s),e.box(0,.18,r,2.71,.127,.073,0x9b9c8d),e.box(0,.18,-1.04,2.71,.13,.081,0x9b9c8d);let c=0xc7e9ea;n.face([[-1.34,.24,r],[i,.24,r],[i,a,r],[-1.34,a,r]],[0,0,1],c),n.face([[-1.34,.24,-1.04],[-1.34,a,-1.04],[i,a,-1.04],[i,.24,-1.04]],[0,0,-1],c);for(let e of[-1.34,i])n.face([[e,.24,-1.04],[e,.24,r],[e,a,r],[e,a,-1.04]],[1,0,0],c),n.face([[e,a,-1.04],[e,a,r],[0,o,r],[0,o,-1.04]],[0,1,0],c);for(let e of[-1.04,r])n.face([[-1.34,a,e],[i,a,e],[0,o,e],[0,o,e]],[0,0,1],c);for(let r=0;r<3;r++){let i=(r-1)*.74,a=r===1?-.4:.2;e.box(i,.28,a,.56,.38,.49,9600370),e.box(i,.49,a,.57,.062,.49,le),t.box(i,.527,a,.49,.026,.41,I,2.8),e.box(i,.62,a,.31,.17,.27,[0x9e5f50,7638381,6651281][r]),e.box(i+.075,.77,a,.11,.18,.12,0xbc9875);for(let e of[-1,1])n.face([[i+e*.267,.51,a-.24],[i+e*.267,.51,a+.24],[i+e*.267,.88,a+.24],[i+e*.267,.88,a-.24]],[1,0,0],c)}t.box(0,1.43,.38,1.68,.029,.085,I,2.8),e.box(0,1.39,1.075,.69,.155,.059,L),me(t,`LAB`,0,1.39,1.114,.024,I,2)}function Te(e,t){V(e,t,2.1,1.63,0xb6a18a,5008726,`POST`),z(e,t,-.31,.98,.831,1.02,.91),B(e,t,1.064,.98,.06,.56,.59),he(e,2.34,1.82,2.05,5466714,.26),e.box(1.02,.27,1.12,.3,.46,.29,4421986),e.box(1.02,.48,1.12,.39,.3,.37,4884843),e.box(1.02,.65,1.12,.34,.084,.32,7051896),e.box(1.02,.53,1.312,.22,.047,.022,P),e.box(1.02,.415,1.313,.126,.077,.017,0xddca9b)}function Ee(e,n,r){R(e,2.06,1.83,0xa69d95),e.box(0,.62,0,1.77,1.04,1.58,8620442),e.box(0,1.09,0,1.91,.168,1.71,N),e.box(0,1.23,0,1.64,.145,1.48,9606562),z(e,n,-.36,.67,.798,.64,.44,0x9ec0ba),B(e,n,.902,.67,0,.55,.39),e.box(.43,.54,.81,.36,.8,.077,N),n.box(.43,.79,.861,.15,.055,.024,7529888,4.6),e.box(0,1.4,0,.71,.23,.69,6908024);let i=new C;i.position.set(0,1.51,0),r.add(i);let a=new O;a.box(0,.17,0,.18,.44,.18,N),a.beam([-.11,.28,-.02],[.19,.61,-.04],.105,0x9a94a3);for(let e=-4;e<=4;e++)for(let t=-5;t<=5;t++){let n=(t/5.35)**2+(e/4.35)**2;if(n>1||n<.81&&t%2!=0&&e%2!=0)continue;let r=.71+e*.117;a.box(t*.132,r,-.13+n*.285-e*.054,.129,.113,.068,n>.79?0xc7bac1:e%2?9804206:8093848)}a.beam([0,.68,-.08],[0,1.02,.5],.065,P),a.box(0,1.026,.49,.132,.115,.115,8426652);let o=new O;return o.box(0,1.075,.542,.061,.046,.058,7733184,4),a.mesh(new t({vertexColors:!0}),i,!1),o.mesh(new c({vertexColors:!0}),i,!1),i}function De(e,t,r){let i={about:be,posts:xe,photos:Se,records:Ce,showcase:we,guestbook:Te,portal:Ee},a=[],o={posts:.447,guestbook:.475,photos:.505,portal:.535,showcase:.566,records:.597,about:.665},s={about:2.77,posts:1.88,photos:1.89,records:1.89,showcase:1.51,guestbook:1.89,portal:1.06},c=[],u,d;for(let f of Object.keys(M)){let[p,m]=M[f],h=new C;h.name=f,h.position.set(p,Math.max(.24,t.ground(p,m)),m),e.add(h);let _=o[f],v=s[f],y=new O((e,t,n,r)=>{let i=t-r/2,a=i>=v,o=a?.123+Math.min(.041,(i-v)*.035):Math.max(0,i)/v*.105,s=a?.08:.041+Math.min(.093,r/v*.088);return j([e,a?t:i,n],_+o,s,a?k.settle:k.wall)}),b=new O((e,t,n)=>j([e,t,n],.807+(_-o.posts)*.44+.032*l.euclideanModulo(e*.31+t*.19+n*.23,1),.043,k.light));if(f===`showcase`){let e=new O;we(y,b,e);let t=e.mesh(r.glass,h,!1);t.renderOrder=2,t.layers.set(1)}else f===`records`?u=Ce(y,b,h):f===`portal`?d=Ee(y,b,h):i[f](y,b,h);for(let e of h.children){let t=u?.speakers.includes(e);c.push({part:e,y:e.position.y,birth:_+(t?.04:.155),span:t?.05:.07})}let x=y.mesh(r.solid,h),S=b.mesh(r.light,h,!1),w=new g().setFromObject(h);f===`portal`&&w.expandByVector(new n(.18,0,.56)),a.push({id:f,group:h,solid:x,lamps:S,bounds:w})}return{items:a,...u,radar:d,assemble(e){for(let{part:t,birth:n,y:r,span:i}of c){let a=A(n,n+i,e);t.visible=e>n,t.position.y=r+.48*(1-a),t.scale.setScalar(a)}for(let{id:t,group:n}of a)n.visible=e>o[t]}}}var Oe=new T(M.records[0],M.records[1]+1.28),ke=5,Ae=1.12,je=`
  uniform vec2 rhythmOrigin;
  uniform vec2 rhythmPulses[${ke}];
  float rhythmWave(vec2 point) {
    float distanceFromShop = length(point - rhythmOrigin);
    float light = 0.;
    for (int i = 0; i < ${ke}; ++i) {
      vec2 pulse = rhythmPulses[i];
      float radius = pulse.x * 7.6;
      float offset = abs(distanceFromShop - radius);
      light = max(light, (1. - smoothstep(.10, .77, offset)) * pulse.y
        * (1. - smoothstep(8., 20., radius)));
    }
    return light;
  }
`,Me=`
    uniform float rhythmSwing;
    uniform vec3 rhythmTea;
    vec3 swingLantern(vec3 p) {
      float side = sign(p.x - rhythmTea.x);
      vec3 hook = rhythmTea + vec3(side * .69, 0., 0.);
      vec3 offset = p - hook;
      if (abs(offset.x) < .081 && abs(offset.z) < .077 &&
          offset.y > -.36 && offset.y <= .01) {
        float angle = rhythmSwing * (side > 0. ? 1. : .84);
        offset.xy = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * offset.xy;
        return hook + offset;
      }
      return p;
    }
`;function Ne(e,r){let i=new O,a=new n(M.records[0]+1.8,0,M.records[1]+.06),o=new n(M.records[0]+2.43,0,M.records[1]+.46);a.y=r.ground(a.x,a.z)+.045,o.y=r.ground(o.x,o.z)+.045;function s(e,t,n,r,a,o){let{x:s,y:c,z:l}=e;for(let e of[-.075,.075])i.box(s+e,c+.047,l+.038,.114,.094,.173,3354435),i.box(s+e,c+.153,l,.104,.16,.108,5591914),i.box(s+e*2.35,c+.374,l+.025,.085,.225,.111,t),i.box(s+e*2.37,c+.245,l+.039,.073,.067,.084,a);i.box(s,c+.372,l,.264,.3,.193,t),i.box(s,c+.494,l+.038,.253,.065,.161,r),i.box(s+.077,c+.422,l+.116,.062,.119,.025,r),i.box(s,c+.612,l,.212,.219,.192,a);for(let e of[-.048,.048])i.box(s+e,c+.626,l+.098,.024,.023,.012,4340296);i.box(s,c+.706,l,.24,.09,.219,n),i.box(s,c+.755,l-.014,.214,o,.194,n)}s(a,4094841,2575700,0xe3ab64,0xdb9f79,.092),s(o,0xaf694d,0xd7a34b,0xedd0a0,0xb78165,.055);let c=new t({vertexColors:!0}),u={value:new n},d={value:1};c.onBeforeCompile=e=>{Object.assign(e.uniforms,{dancePose:u,danceEntrance:d,danceLeft:{value:a},danceRight:{value:o}}),e.vertexShader=`
      uniform vec3 dancePose;
      uniform vec3 danceLeft;
      uniform vec3 danceRight;
    `+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      bool first = position.x < .5 * (danceLeft.x + danceRight.x);
      vec3 pivot = first ? danceLeft : danceRight;
      vec3 local = position - pivot;
      float nod = first ? dancePose.x : dancePose.y;
      if (local.y > .52) {
        local.y -= .53;
        local.yz = mat2(cos(nod), sin(nod), -sin(nod), cos(nod)) * local.yz;
        local.y += .53;
      }
      local.y += first ? dancePose.z * .155 : dancePose.z * .062 * step(0., local.x);
      local.x += nod * max(local.y - .15, 0.) * (first ? -.38 : .58);
      transformed = pivot + local;
    `),e.fragmentShader=`uniform float danceEntrance;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        if (danceEntrance < 1.) {
          float pixel = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (pixel > danceEntrance) discard;
        }
        #include <opaque_fragment>
      `)};let f=i.mesh(c,e,!1);return f.visible=!1,{present(e,t=0,n=0,r=.625,i=1){f.visible=e&&i>0;let a=l.clamp(t/Math.min(.52,r*.9),0,1),o=Math.sin(a*Math.PI);u.value.set(.31*o*n,-.26*Math.sin(a**.72*Math.PI)*n,o*n),d.value=i}}}function U(e){return Number.isFinite(e)?l.clamp(e,0,1):0}function Pe(e,t,n,r){let i=Array.from({length:ke},()=>({at:-1/0,strength:0})),a={value:i.map(()=>new T)},o={value:0},s=Ne(e,t),c=[];function u(t,r,i,s=!1){if(Array.isArray(t.material))return;let l=t.material,u=l.clone(),d=new T;t.parent&&t.parent!==e&&d.set(t.parent.position.x,t.parent.position.z),u.customProgramCacheKey=()=>`world-rhythm-${+r}${+i}${+s}`,u.onBeforeCompile=e=>{Object.assign(e.uniforms,{rhythmOffset:{value:d},rhythmOrigin:{value:Oe},rhythmPulses:a,rhythmSwing:o,rhythmTea:{value:n.tea}}),e.vertexShader=`uniform vec2 rhythmOffset;
`+je+(i?Me:``)+`varying float rhythmGlow;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          ${i?`transformed = swingLantern(transformed);`:``}
          rhythmGlow = 0.;
          vec2 worldPoint = position.xz + rhythmOffset;
          ${r?`
            if (normal.y > .6 && position.y > .13 && position.y < 1.25)
              rhythmGlow = rhythmWave(worldPoint);
          `:`rhythmGlow = rhythmWave(worldPoint);`}
          ${s?`
            if (position.y > 1.49 && position.y < 1.95 && position.z > 1.0 && abs(position.x) < 1.05)
              rhythmGlow = max(rhythmGlow, rhythmPulses[0].y * (1. - smoothstep(.035, .29, rhythmPulses[0].x)) * 1.38);
          `:``}
        `),e.fragmentShader=`varying float rhythmGlow;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`${r?`outgoingLight += vec3(.18, .081, .036) * rhythmGlow;`:`outgoingLight *= 1. + .56 * rhythmGlow;`}\n#include <opaque_fragment>`)},c.push({mesh:t,base:l,active:u})}u(t.terrain,!0,!1),u(n.street,!0,!0),u(n.lamps,!1,!0),u(n.pools,!1,!1);for(let{id:e,lamps:t}of r.items)u(t,!1,!1,e===`records`);let d=!1,f=!1,p=-1/0,m=-1/0,h=-1/0,g=0,_=-1/0,v=0,y=.625,b=0,x=0,S=0,C=0;function w(e){if(e!==f){f=e;for(let t of c)t.mesh.material=e?t.active:t.base}}return{materials:w,set(e){b=U(e.bass),x=U(e.mid),S=U(e.high),C=U(e.energy),p=performance.now()},silence(){p=Math.min(p,performance.now()-120)},beat(e,t){let n=U(e);if(!n)return;_=performance.now(),p=_,v=n,Number.isFinite(t)&&t>0&&(y=60/l.clamp(t,35,240));let r=i.pop();r.at=_,r.strength=n,i.unshift(r),n>=.72&&_-h>Ae*1e3&&(h=_,g=n),n>=.78&&_-m>3650.0000000000005&&(d=Number.isFinite(m),m=_)},tick(e,t,n){let c=1-A(.12,1,(e-p)/1e3);if(!c&&!f){s.present(!0,0,0,y,n);return}let l=Math.max(0,(e-_)/1e3),u=v*(1-A(.01,.24,l)),T=(b*.83+u*.17)*c,ee=((x*.19+C*.035)*Math.sin(t*2.8)+S*.014*Math.sin(t*8.8))*c;o.value=ee;for(let t=0;t<i.length;t++)a.value[t].set(Math.min(3,Math.max(0,(e-i[t].at)/1e3)),i[t].strength*c);if(w(c>0),!c){m=h=_=-1/0,v=g=0;for(let e of i)e.at=-1/0}for(let e of r.speakers)e.scale.set(1+T*.16,1+T*.16,1+T*.49);return s.present(!0,l,v*c,y,n),{active:f,bass:T,leafAge:Math.max(0,(e-h)/1e3),leafStrength:g*c,flightAge:Number.isFinite(m)?Math.max(0,(e-m)/1e3):-1,gain:c,fromRoof:d}},neutral(){w(!1);for(let e of r.speakers)e.scale.setScalar(1);s.present(!1)},dispose(){w(!1);for(let{active:e}of c)e.dispose()}}}var W=.24,Fe=.105,G=-49,K=49,Ie=-39,Le=39,Re=98,ze=[5461353,4540758,5724005,6315114,5132897,6445418],Be=[7829645,6515072,9340565,7172489,8421523],Ve=[9268068,9531234,7624538,7888742,0x9a7b70],He=[6902862,7362115,8479555,6904394,7889482],Ue=[6449991,6580553,7106640,5858122,7763539,6844493],We=[8418662,7828853,6710899,9733493];function q(e){return-2.75+.72*Math.sin(e*.47+.55)-.062*e}function J(e){return 1.25+.22*Math.sin(e*.65+2)+.37*Math.exp(-((e+4)**2)/7)+.13*Math.max(0,e-4)}function Ge(e,t){let n=Math.atan2(t/8.3,e/10.5);return Math.hypot(e/10.5,t/8.3)-(.997+.047*Math.sin(3*n+.62)+.026*Math.sin(7*n-1.1)+.014*Math.cos(13*n)+.008*Math.sin(23*n))}function Ke(e,t,n,r=1){let i=7644,a=new Int8Array(i).fill(-120),o=new Int8Array(i),s=new Float32Array(i),c=new Float32Array(i),l=new Uint8Array(i),u=(e,t)=>(t-Ie)*Re+e-G,d=(e,t)=>e>=G&&e<K&&t>=Ie&&t<Le,f=[];for(let e=Ie;e<Le;e++)for(let t=G;t<K;t++){let n=(t+.5)*W,i=(e+.5)*W,d=Ge(n,i);if(d>.014*E(t,e))continue;let f=u(t,e),p=Math.abs(n-q(i)),m=p<J(i)/2+.11*E(t,e,81),h=p<J(i)/2+.39;l[f]=m?2:+!!h;let g=Math.max(0,1-Math.hypot((n-6.9)/3.05,(i+4.3)/2.6)),_=Math.max(0,1-Math.hypot((n+6)/2.9,(i+5.7)/2.3)),v=d>-.035&&!h&&E(t>>2,e>>2,91)>.61;a[f]=m?-2:v?-1:Math.floor(g*4.6+_*2.7),s[f]=d+.016*Math.sin(t*.21+e*.73);let y=Math.max(0,-d)**.57,b=3.2*E(t>>2,e>>2,9)+2.1*E(t>>1,e>>1,28),x=Math.max(0,Math.sin(n*1.44+i*.62))**3;c[f]=-.071+.064*x-s[f];let S=8.9+y*12+b+3.9*Math.sin(n*.48+i*.67)+6*x;o[f]=-Math.max(2,Math.round((S-(d>-.068?4:d>-.133?2:0))*r))}function p(e,t,n){if(!d(e,n))return!1;let r=u(e,n);return!(t<o[r]||t>a[r]||t<=a[r]-2&&t>-7&&s[r]>-.014&&e+n&3||t<-10&&c[r]+.009*Math.cos(t)<0)}let m=new O,h=new O((e,t,n,r)=>j([e,t+r/2,n],.34+Math.hypot(e,n)*.006,.075,k.grow)),g=[],_=[];for(let e=Ie;e<Le;e++)for(let t=G;t<K;t++){let n=u(t,e);if(l[n]===2&&g.push([t,e]),a[n]>-100&&s[n]<-.068){let r=Math.max(o[n]+2,c[n]>.009?o[n]:-9);_.push((t+.5)*W,(e+.5)*W,r*W,(a[n]+1)*W-.031)}for(let r=o[n];r<=a[n];r++){if(!p(t,r,e))continue;let i=r+Math.round(1.35*Math.sin(t*.12+e*.085)+.85*Math.sin(e*.29)),o=r>=a[n]-1&&!l[n]?He:i===-5||i===-6||i===-13?Ve:i===-7||i===-8||i===-15?Be:ze,s=E(t,r,e),c=E(t>>2,r>>1,e>>2);m.cue=void 0;let u=(.83+s*.26)*(.83+c*.3);for(let{n:i,u:d,v:f}of re){let g=t+i[0],_=r+i[1],v=e+i[2];if(p(g,_,v))continue;if(!m.cue){let i=[(t+.5)*W,(r+.5)*W,(e+.5)*W],o=r===a[n]&&!l[n]&&r>=-1||r>-1;m.cue=j(i,o?.265+Math.hypot(i[0]/10.5,i[2]/8.3)*.1+s*.024:.063+Math.max(0,Math.min(27,r+28))*.0075+s*.032,o?.073:.094,o?k.settle:k.rock)}let y=i[1]===1&&r===a[n]?l[n]||r<0?We:Ue:o,b=[],x=te.map(([n,a])=>{let o=n*d[0],s=n*d[1],c=n*d[2],l=a*f[0],m=a*f[1],h=a*f[2],y=+p(g+o,_+s,v+c),x=+p(g+l,_+m,v+h),S=+p(g+o+l,_+s+m,v+c+h),C=y&&x?3:y+x+S;return b.push(u*(1-.17*C)*(i[1]===-1?.73:1)),[(t+.5+(i[0]+o+l)/2)*W,(r+.5+(i[1]+s+m)/2)*W,(e+.5+(i[2]+c+h)/2)*W]});if(m.face(x,i,y[Math.floor(s*y.length)],b),r===a[n]&&i[1]===0&&r>=0&&!l[n]&&s>.86){let n=(t+.5+i[0]*.6)*W,a=(e+.5+i[2]*.6)*W,o=ne(.22,1.17,c);h.box(n,r*W-o/2,a,.035,o,.037,6572087),h.box(n+.038,r*W-o*.54,a+.037,.032,o*.56,.027,8020300)}}}}let v=(e,t)=>{let n=Math.floor(e/W),r=Math.floor(t/W);return d(n,r)?(a[u(n,r)]+1)*W:-30};for(let e=G;e<K;e++)for(let t=38;t>=0;t--){let n=u(e,t);if(a[n]!==-120){l[n]===2&&f.push({x:(e+.5)*W,z:(t+1)*W,width:W,height:Fe,length:4.35+.85*E(e,9),angle:0});break}}for(let[e,t,n]of[[4.5,0,2],[.1,1,3],[-.95,1,1]]){let r=Math.floor(e/W);for(let e=0;e<n;e++){let n=r+e;for(let e=(t?K:Le)-1;e>0;e--){let r=t?e:n,i=t?n:e,o=u(r,i);if(a[o]!==-120){f.push({x:(r+(t?1:.5))*W,z:(i+(t?.5:1))*W,width:W*.91,height:(a[o]+1)*W+.018,length:2.85+.95*E(r,i),angle:t?Math.PI/2:0});break}}}}let y=m.mesh(t,e);return h.mesh(t,e,!1),{terrain:y,ground:v,waterTiles:g,falls:f,assemble:se(e,_,W,n)}}var qe=`
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise21(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1., 0.)), f.x),
             mix(hash21(i + vec2(0., 1.)), hash21(i + vec2(1., 1.)), f.x), f.y);
}
`,Je=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.999999, 1.);
}
`,Ye=`
varying vec2 vUv;
uniform float aspect;
${qe}
float field(vec2 p) {
  return noise21(p) * .55 + noise21(p * 2.05 + 12.7) * .27 + noise21(p * 4.08 + 4.2) * .12;
}
void main() {
  vec2 uv = vUv;
  vec2 p = vec2((uv.x - .5) * aspect, uv.y);
  float horizon = .635 + .02 * p.x + .028 * p.x * p.x;
  float above = uv.y - horizon;
  vec3 dusk = vec3(.138,.166,.331);
  vec3 zenith = vec3(.103,.160,.333);
  vec3 upper = mix(vec3(.45,.345,.48), zenith, smoothstep(.025,.32,above));
  vec3 col = mix(dusk, vec3(.298,.224,.353), smoothstep(.03,.62,uv.y));
  col = mix(col, upper, smoothstep(-.08,.09,above));
  float horizonGlow = exp(-abs(above) * (above > 0. ? 14. : 11.));
  col = mix(col, vec3(.87,.576,.456), horizonGlow * (.82 + .15 * cos(p.x * 1.7 + .64)));
  col += vec3(.13,.11,.073) * exp(-pow((above + .003) / .039, 2.)) * exp(-pow((p.x + .38) / 1.0, 2.));
  float cloud = field(vec2(p.x * 3.8 + 1.9, above * 58. + p.x * 1.42));
  float wisps = smoothstep(.47,.68,cloud) * exp(-pow((above - .12) / .105, 2.));
  col = mix(col, mix(vec3(.27,.238,.399), vec3(.53,.358,.45), smoothstep(.44,.68,cloud)), wisps * .78);
  float lowerFade = (1. - smoothstep(.21,.59,uv.y)) * smoothstep(.032,.23,uv.y);
  float bank = field(vec2(p.x * 3.15 - 12., uv.y * 24. + .65 * sin(p.x * 3.)));
  col = mix(col, vec3(.368,.361,.52), lowerFade * smoothstep(.37,.73,bank) * .48);
  float haze = field(vec2(p.x * 8. + p.y * 2.0, p.y * 37. + 19.));
  col = mix(col, vec3(.23,.24,.40), smoothstep(.48,.72,haze) * lowerFade * .18);
  float vignette = smoothstep(.16,1.03,length(vec2(p.x*.62,(uv.y-.50)*1.07)));
  col *= 1. - .22 * vignette;

  vec2 sp = vec2(p.x,p.y) * 104.;
  vec2 starCell = floor(sp);
  float r = hash21(starCell + 36.);
  vec2 offset = vec2(hash21(starCell + 7.),hash21(starCell + 63.)) * .58 + .21;
  float rad = .025 + .045 * hash21(starCell + 20.);
  float star = (1. - smoothstep(0.,rad + .048,length(fract(sp)-offset))) * step(.986,r)
    * smoothstep(.09,.27,above) * (.62 + .38 * sin(r*731.));
  col += vec3(.53,.66,.82) * star;

  vec2 mp = p - vec2(min(aspect*.33,.53), .85);
  float mr = length(mp);
  float crescent = (1.-smoothstep(.0148,.0162,mr)) * smoothstep(.0143,.0159,length(mp-vec2(.006,.0055)));
  col = mix(col,vec3(.91,.83,.77),crescent * .80);
  col += vec3(.12,.093,.074) * exp(-mr*44.) * .21;
  col += (hash21(gl_FragCoord.xy) - .5) * .005;
  gl_FragColor = vec4(pow(max(col,0.),vec3(2.08)), 1.);
}
`;function Xe(e,t){let n=new i({vertexShader:Je,fragmentShader:Ye,depthWrite:!1,depthTest:!1,uniforms:{aspect:{value:1}}}),r=new f(2,2),o=new u(r,n);o.frustumCulled=!1;let s=new a;return s.add(o),t&&e.add(Ze(r,t)),{source:s,resize(e){n.uniforms.aspect.value=e},dispose(){n.dispose()}}}function Ze(e,t){let n=new u(e,new i({vertexShader:Je,fragmentShader:`
      uniform sampler2D image;
      varying vec2 vUv;
      void main() { gl_FragColor = texture2D(image, vUv); }
    `,uniforms:{image:{value:t}},depthWrite:!1,depthTest:!1}));return n.frustumCulled=!1,n.renderOrder=-10,n}var Qe=`
#include <clipping_planes_pars_vertex>
attribute vec2 stream;
varying vec3 p;
varying vec2 vStream;
void main() {
  p = position;
  vStream = stream;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
}
`,$e=`
#include <clipping_planes_pars_fragment>
uniform float time;
varying vec3 p;
varying vec2 vStream;
${qe}
void main() {
  #include <clipping_planes_fragment>
  float t = time;
  float shimmer = .5+.5*sin(p.z*44. + sin(p.x*28.+p.z*4.) * 1.8 - t*5.7);
  float chop = pow(shimmer, 6.) * noise21(vec2(p.x*19.,p.z*10.-t*.76));
  vec2 pixel = floor(vec2(p.x,p.z)*25.);
  float tile = noise21(pixel * vec2(.30,.37) - vec2(0.,t*.28));
  float rip = sin(p.z*26. - .83*p.x + sin(p.x*15.+p.z*3.)*1.5 - t*4.);
  vec3 col = mix(vec3(.040,.093,.143),vec3(.090,.198,.261),tile*.83);
  col += vec3(.14,.19,.218) * chop * .28;
  float nearBank = smoothstep(.66,1.04,abs(vStream.x)+.057*sin(p.z*31.+t*1.4));
  col = mix(col,vec3(.133,.224,.270),nearBank*.33);
  col += vec3(.23,.31,.33) * nearBank * chop * .56;
  float pools = .89 * exp(-pow((p.z-1.61)/.69,2.)) + .38 * exp(-pow((p.z-4.79)/1.25,2.))
    + .51 * exp(-pow((p.z+1.83)/.88,2.));
  float reflection = smoothstep(.46,.92,rip) * noise21(vec2(p.x*15.+ .35*sin(t+p.z*6.),p.z*17. - t)) * pools;
  col += vec3(.66,.291,.113) * reflection * .57;
  float lip = smoothstep(.65,1.,vStream.y);
  col += vec3(.16,.28,.31)*lip*(.50+.50*chop);
  gl_FragColor = vec4(col,1.);
}
`,et=`
#include <clipping_planes_pars_fragment>
uniform float time;
varying vec3 p;
varying vec2 vStream;
${qe}
void main() {
  #include <clipping_planes_fragment>
  float t = time;
  float u = p.x + .73 * p.z;
  float depth = vStream.y;
  float flow = depth - t * 2.45;
  float ribbons = noise21(vec2(floor(u*47.)*.73,flow*1.55));
  float foam = noise21(vec2(floor(u*89.)*.58,flow*4.8));
  float wav = sin(u*49. + .57*sin(flow*2.5));
  float clear = smoothstep(.18,.86,ribbons*.69+foam*.49);
  float veil = smoothstep(.12,.81,ribbons);
  float endFade = 1. - smoothstep(.65,1.,vStream.x);
  float crest = (1. - smoothstep(.03,.32,depth))*.21;
  vec3 col = mix(vec3(.105,.242,.329),vec3(.53,.73,.81),pow(clear,.76) * .79 + crest);
  col += vec3(.24,.31,.36) * max(0.,wav) * smoothstep(.68,.93,foam)*.44;
  gl_FragColor = vec4(col, endFade*(.28+veil*.57+crest));
}
`;function tt(e,t,n,r,a,o,s){let c=new y;c.setAttribute(`position`,new w(t,3)),c.setAttribute(`stream`,new w(n,2)),c.setIndex(r);let l=new i({uniforms:{time:o},vertexShader:Qe,fragmentShader:a,clipping:!0,transparent:s,depthWrite:!s,side:2,forceSinglePass:!0}),d=new u(c,l);return d.renderOrder=s?3:0,e.add(d),d}function nt(e,t,n){let r=[],i=[],a=[],o=new Set(t.waterTiles.map(([e,t])=>e+t*128));for(let[e,n]of t.waterTiles){let t=r.length/3,s=!o.has(e+(n+1)*128)&&n>26;for(let[t,a]of[[0,0],[0,1],[1,1],[1,0]]){let o=(e+t)*W,c=(n+a)*W;r.push(o,Fe,c+(s&&a?.095:0)),i.push((o-q(c))/(J(c)*.5),s?a:0)}a.push(t,t+1,t+2,t,t+2,t+3)}return tt(e,r,i,a,$e,n,!1)}function rt(e,t,n){let r=[],i=[],a=[];for(let{x:e,z:n,width:o,height:s,length:c,angle:l}of t.falls){let t=Math.cos(l),u=-Math.sin(l),d=Math.sin(l),f=Math.cos(l),p=l===0&&e<0,m=r.length/3;for(let l=0;l<=9;l++){let h=l/9,g=l<2?l*.048:((l-1)/8)**1.53*c+.049,_=.027+.3*(1-Math.exp(-g*4.6))+h*.17;for(let a of[-1,1]){let c=a*o*(.504+(p?.09:.14)*h);r.push(e+t*c+d*_,s-g,n+u*c+f*_),i.push(h,g)}if(l<9){let e=m+l*2;a.push(e,e+2,e+3,e,e+3,e+1)}}}return tt(e,r,i,a,et,n,!0)}var it=`
attribute vec3 origin;
attribute vec4 shape;
uniform float time;
varying vec2 puff;
varying float seed;
varying float density;
void main() {
  seed = shape.z;
  float a = time * (.21 + seed*.15) + seed*39.;
  vec4 center = modelViewMatrix * vec4(origin + vec3(.27*sin(a),.12*cos(a*1.17),.21*sin(a*1.48)),1.);
  puff = position.xy;
  density = shape.w * (.82+.18*sin(a));
  float unit = length(modelMatrix[0].xyz);
  gl_Position = projectionMatrix * (center + vec4(position.x * shape.x,position.y * shape.y,0.,0.) * unit);
}
`,at=`
varying vec2 puff;
varying float seed;
varying float density;
uniform float time;
${qe}
void main() {
  vec2 p = puff;
  float r = length(p + vec2(.08*sin(p.y*6. + seed*13.),.07*cos(p.x*5. - seed*17.)));
  float turbulence = noise21(p*3.5+seed*19. + vec2(time*.056,-time*.038));
  float alpha = density * (1. - smoothstep(.07,.99,r)) * (.38+.62*turbulence);
  gl_FragColor = vec4(mix(vec3(.16,.208,.311),vec3(.40,.54,.63),turbulence),alpha);
}
`;function ot(e,t,n){let r=D(589311),a=[],o=[],c=(e,t,n,i,s,c)=>{a.push(e,t,n),o.push(i,s,r(),c)};t.falls.forEach(({x:e,z:t,height:n,length:i,angle:a},o)=>{let s=a===0&&e<0;for(let o=0;o<(s?3:2);o++){let o=(r()-.5)*(s?1.6:.91),l=s?.3+r()*.62:.15+r()*.35;c(e+Math.cos(a)*o+Math.sin(a)*l,n-i+.24+r()*.53,t+Math.cos(a)*l-Math.sin(a)*o,.4+r()*(s?.64:.42),.24+r()*.36,s?.108:.105)}s&&o%2==0&&c(e+(r()-.5)*1.55,n-i-.6,t+.54,1.41,.4,.083)});for(let e=0;e<23;e++){let e=r()*Math.PI*2,t=.45+r()*.4;c(Math.cos(e)*11*t,-4.48-r()*.68,Math.sin(e)*8.2*t,.8+r()*1.62,.28+r()*.37,.055+r()*.041)}let l=new v;l.setAttribute(`position`,new w([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute(`origin`,new s(new Float32Array(a),3)),l.setAttribute(`shape`,new s(new Float32Array(o),4)),l.instanceCount=a.length/3;let d=new i({vertexShader:it,fragmentShader:at,uniforms:{time:n},transparent:!0,depthWrite:!1}),f=new u(l,d);return f.frustumCulled=!1,f.renderOrder=4,e.add(f),f}function st(e,t,n,r){let i={value:0},a=Xe(e,n),o=nt(e,t,i),s=rt(e,t,i),c=ot(e,t,i),l={value:0},u=o.material,d=s.material,f=c.material,p=u.clone();p.uniforms={time:i,uBuild:r},p.fragmentShader=`uniform float uBuild;
`+$e.replace(`float t = time;`,`float waterline = mix(-8.5, 8.6, smoothstep(.38, .515, uBuild)); if (p.z > waterline + .034 * sin(p.x * 37.)) discard; float t = time;`);let m=d.clone();m.uniforms={time:i,uBuild:r},m.fragmentShader=`uniform float uBuild;
`+et.replace(`float depth = vStream.y;`,`float depth = vStream.y; float fallLength = 6.2 * smoothstep(.877, .976, uBuild);`).replace(`endFade*(.28+veil*.57+crest)`,`endFade*(.28+veil*.57+crest)*(1. - smoothstep(fallLength - .68, fallLength, depth))`);let h=f.clone();h.uniforms={time:i,uBuild:r},h.vertexShader=`uniform float uBuild;
`+it.replace(`void main() {`,`void main() { float mistLift = smoothstep(.906, .995, uBuild);`).replace(`origin + vec3`,`origin - vec3(0., (1. - mistLift) * .65, 0.) + vec3`).replace(`density = shape.w`,`density = mistLift * shape.w`);let g=u.clone();return g.uniforms={time:i,bass:l},g.fragmentShader=`uniform float bass;
`+$e.replace(`reflection * .57`,`reflection * (.57 + bass * .52)`),{sky:a,mist:c,animate(e){i.value=e},assemble(e){let t=e<1;o.visible=e>.381,s.visible=e>.877,c.visible=e>.907,o.material=t?p:u,s.material=t?m:d,c.material=t?h:f},rhythm(e,t){l.value=e,o.material=t?g:u},dispose(){o.material=u,s.material=d,c.material=f;for(let e of[p,m,h,g])e.dispose()}}}var Y=1.13,ct=[{line:[[-8.26,3.8],[-6.35,3.85],[-4.02,Y],[-1.22,Y],[1.78,1.28],[3.14,1.62],[7.55,1.56],[8.17,.68]],width:1.04},{line:[[-5.58,3.52],[-4.83,1.51],[-4.78,-.29],[-5.82,-.27],[-7.89,-.26],[-8.3,-2.26]],width:.69},{line:[[2.92,1.58],[2.86,3.25],[3.35,5.04],[2.11,5.85],[-.97,5.74],[-1.87,4.91]],width:.77},{line:[[3.16,4.83],[4.38,4.74],[6.65,4.83],[7.58,3.71],[7.58,1.56]],width:.64},{line:[[3.13,1.54],[3.24,.09],[2.97,-2.69],[3.76,-3.26],[4.99,-3.17],[6.87,-2.75],[8.22,-.44]],width:.64},{line:[[-1.57,1.15],[-1.42,-.45],[-.85,.11],[.76,.39],[2.21,.4],[2.66,1.31]],width:.64}];function lt(e,t){let n=1/0;for(let{line:r,width:i}of ct)for(let a=1;a<r.length;a++){let[o,s]=r[a-1],[c,u]=r[a],d=c-o,f=u-s,p=l.clamp(((e-o)*d+(t-s)*f)/(d*d+f*f),0,1);n=Math.min(n,Math.hypot(e-o-d*p,t-s-f*p)-i/2)}return n}function ut(e,t,n){return Object.values(M).some(([r,i,a,o])=>Math.abs(e-r)<a+n&&Math.abs(t-i)<o+n)}function dt(e,t){let n=.24,r=[0xaca394,9670023,0xa1a099,0xa7a29d,9014155,0xb0a79d,0xa2998f];for(let i=-31;i<31;i++)for(let a=-39;a<39;a++){let o=(a+.5)*n,s=(i+.5)*n,c=lt(o,s);if(c>.145)continue;let l=t.ground(o,s);if(l<.2)continue;let u=E(a,i,58),d=c>-.04?7829114:r[Math.floor(u*r.length)],f=.039+u*.015;e.box(o,l+f/2-.006,s,.23099999999999998,f,.23099999999999998,d)}}function ft(e){let t=q(Y),n=1.51,r=[0x9c9390,0xa69c91,9275280,0xb0a696,0x9d999b];for(let i=0;i<17;i++){let a=t+(i-8)*(n*2/17),o=(a-t)/n;e.cue=j([a,.27,Y],.378+(1-Math.abs(o))*.056,.078,k.settle);let s=.27+.52*(1-o*o),c=.06+.53*(1-o*o),l=n*2/17-.007;for(let t=-2;t<=2;t++)e.box(a,(s+c)/2,Y+t*.209,l,s-c,.2,r[(i*11+(t+2)*3)%r.length]);for(let t of[-1,1]){let n=Y+t*.583;e.box(a,s+.102,n,l,.201,.114,r[i*3%r.length]),e.box(a,s+.231,n,.1766470588235294,.071,.183,0xa8a09d),i%4==0&&e.box(a,s+.161,n,.092,.306,.169,0xa4a1a0)}}e.cue=void 0}function pt(e,t,n,r,i,a=1){let o=4933971;e.box(n,r+.07,i,.16,.14,.16,8551544),e.box(n,r+.61,i,.061,1.23,.061,o),e.beam([n,r+1.15,i],[n+.24*a,r+1.32,i],.046,o),e.box(n+.25*a,r+1.32,i,.25,.064,.17,o),t.box(n+.25*a,r+1.274,i,.158,.041,.107,0xffc98a,4.2)}function mt(e,t,n,r){let i=0xa77750,a=4802642;for(let i of[-1,1])e.box(t+i*.33,n+.14,r,.052,.28,.33,a),e.box(t+i*.33,n+.32,r-.14,.05,.27,.047,a);for(let a=0;a<4;a++)e.box(t,n+.272,r+(a-1.5)*.084,.89,.045,.073,i);for(let a=0;a<2;a++)e.box(t,n+.361+a*.08,r-.146,.87,.062,.045,i)}function ht(e,t,n,r,i){let a=0xa28655;e.box(n,r+.042,i,1.78,.084,1.4,9339255);for(let t=0;t<6;t++)e.box(n-.73+t*.29,r+.092,i,.277,.049,1.34,0x9c8269);for(let t of[-.78,.78]){for(let a of[-.59,.57])e.box(n+t,r+.78,i+a,.076,1.5,.076,7495756);e.box(n+t,r+1.46,i,.08,.095,1.37,a)}for(let t=0;t<8;t++)e.box(n-.81+t*.23,r+1.53,i,.075,.07,1.43,a);for(let t=0;t<5;t++)e.box(n,r+1.586+t*.026,i-.51+t*.249,1.82,.041,.248,9721424,1+t%2*.07);e.box(n,r+1.27,i+.615,.36,.29,.041,6572361),me(t,`茶`,n,r+1.27,i+.643,.031,0xffd095),e.box(n,r+.35,i+.06,.53,.05,.47,9332810),e.box(n,r+.21,i+.06,.067,.24,.07,a),e.box(n+.125,r+.401,i+.09,.1,.067,.09,0xb78668),e.box(n-.064,r+.395,i+.089,.072,.049,.075,0xabb3a3);for(let t of[-.54,.54]){for(let o of[-.13,.13])for(let s of[-.15,.14])e.box(n+t+o,r+.16,i+s,.035,.225,.034,a);for(let a=0;a<4;a++)e.box(n+t,r+.251,i-.12+a*.076,.3,.032,.06,0xc1a170);for(let o=-1;o<=1;o++)e.box(n+t+o*.115,r+.381,i-.156,.041,.225,.039,a);e.box(n+t,r+.506,i-.156,.31,.039,.047,a)}for(let a of[-.69,.69])e.box(n+a,r+1.31,i+.57,.032,.2,.033,8279105),t.box(n+a,r+1.171,i+.57,.147,.143,.146,0xff7747,3.5),e.box(n+a,r+1.078,i+.57,.149,.035,.147,0xad503f)}var X=[0xc6903c,0xc9a449,0xdfb454,0xc77b38,0xe6bc64,0xaf773c,0xe0a344],Z=[0xad5f49,0xba6d4a,9982278,0xc5804f,0xcc935e,0xa55c52],Q=[5138775,6321492,6586983,7043410,5533009];function gt(e,t,n,r,i){let[a,o,s]=n,c=.168+Math.min(a,.95)*.076,l=Math.ceil(a/c),u=Math.ceil(o/c),d=Math.ceil(s/c),f=(e,t,n)=>(e*c/a)**2+(t*c/o)**2+(n*c/s)**2<.83+.35*E(e,t+i,n)+.22*E(e>>1,t+i,n>>1);for(let n=-d;n<=d;n++)for(let a=-u;a<=u;a++)for(let o=-l;o<=l;o++){if(!f(o,a,n))continue;let s=r[Math.floor(E(o,a,n+i)*r.length)],l=.82+.18*E(o>>1,a,(n>>1)+i)+.19*(a+u)/(2*u);for(let{n:r,u:i,v:u}of re){let d=o+r[0],p=a+r[1],m=n+r[2];if(f(d,p,m))continue;let h=[],g=te.map(([e,s])=>{let g=e*i[0],_=e*i[1],v=e*i[2],y=s*u[0],b=s*u[1],x=s*u[2];return h.push(l*(1-.15*(+f(d+g,p+_,m+v)+ +f(d+y,p+b,m+x)))),[t[0]+(o+(r[0]+g+y)/2)*c,t[1]+(a+(r[1]+_+b)/2)*c,t[2]+(n+(r[2]+v+x)/2)*c]});e.face(g,r,s,h)}}}function _t(e,t,n,r,i,a,o,s){let c=D(s),l=7755846;e.box(t,n+i*.29,r,.16*i,i*.58,.14*i,l),e.box(t+.05,n+i*.12,r+.03,.14*i,i*.23,.139*i,8480335),e.beam([t,n+i*.47,r],[t-.08,n+i*.88,r+.1],i*.092,l);for(let u=0;u<3;u++){let d=(u/3+s*.071)*Math.PI*2,f=t+Math.cos(d)*a*.65,p=r+Math.sin(d)*a*.65,m=n+i*(.65+c()*.22);e.beam([t,n+i*(.38+c()*.14),r],[f,m,p],i*.068,l),gt(e,[f,m+i*.09,p],[a*.6,i*.23,a*.58],o,s+u*118)}gt(e,[t-.07,n+i*.99,r+.06],[a*.63,i*.3,a*.65],o,s+498)}function vt(e,t,n,r,i){let a=D(i);for(let i=0;i<8;i++){let o=t+(a()-.5)*.74,s=r+(a()-.5)*.72,c=1.19+a()*1.37,l=(a()-.5)*.39,u=i%2?7571288:5599057;e.beam([o,n,s],[o+l,n+c,s+.17],.043,u);for(let t=1;t<=6;t++){let r=t/7;if(e.box(o+l*r,n+c*r,s+.17*r,.057,.021,.055,9016417),t<3)continue;let i=t%2?1:-1,a=[o+l*r+.29*i,n+c*r+.15,s+.17*r+.14];e.beam([o+l*r,n+c*r,s+.17*r],a,.022,u),e.beam(a,[a[0]+.2*i,a[1]+.087,a[2]+.074],.034,7573340,.078),e.beam(a,[a[0]+.134*i,a[1]-.055,a[2]-.145],.038,8032352,.064)}}}function yt(e,t){let n=[[-8.26,-.87,2.11,.91,X],[-8.74,-2.66,2,.86,Z],[-8.04,-3.72,2.36,.95,X],[-7.13,-5.29,2.51,1.06,X],[-5.95,-5.44,2.93,1.14,X],[-4.78,-6.55,2.22,.82,Z],[-6.03,-3.9,1.97,.83,Z],[-4.31,-4.7,2.28,.96,X],[-1.58,-5.53,2.32,.94,X],[-.38,-6.21,2.66,.95,Z],[1.19,-5.96,2.19,.91,X],[2.43,-5.88,2.49,.96,X],[6.69,-4.37,2.09,.82,Z],[7.83,-3.1,1.95,.83,X],[8.86,-1.7,2.2,.83,X],[9.17,1.54,2.07,.83,Z],[7.32,4.57,1.52,.68,X],[5.68,5.69,1.28,.57,Z],[3.27,6.88,1.53,.68,X],[1.13,7.15,1.33,.62,Z],[-.82,6.72,1.1,.46,X],[-7.45,4.47,1.61,.68,X],[-5.04,5.74,1.46,.59,Z],[-7.87,2.63,1.76,.63,Z]];n.forEach(([n,r,i,a,o],s)=>{let c=t.ground(n,r);e.cue=j([n,c,r],.742+E(s,87)*.101,.098,k.grow),_t(e,n,c,r,i,a,o,157+s*179)}),[[-7.8,-1.9],[-4.89,-5.88],[-1.11,-7.11],[1.2,-7.2],[6.43,-5.38],[7.64,-.25],[8.81,.53],[7.66,2.34],[-6.08,4.67]].forEach(([n,r],i)=>{let a=t.ground(n,r);e.cue=j([n,a,r],.785+E(i,32)*.059,.092,k.grow),vt(e,n,a,r,873+167*i)});let r=D(409132),i=[8486007,9668219,7500923,0xa0988d];for(let a=0;a<2100;a++){let o=(r()*2-1)*10.31,s=(r()*2-1)*8.3,c=t.ground(o,s),l=lt(o,s);if(c<.21||l<-.06||ut(o,s,.14))continue;let u=r();if(e.cue=j([o,c,s],.735+u*.112,.078,k.grow),Math.abs(o-q(s))<J(s)/2+.28||l<.22)e.box(o,c+.035,s,.07+r()*.14,.035+r()*.092,.09+r()*.12,i[Math.floor(u*i.length)]);else if(a%14==0){let t=.11+r()*.17;gt(e,[o,c+t,s],[.2+r()*.18,t,.19+r()*.15],u>.32?Q:Z,a)}else if(n.some(([e,t])=>Math.hypot(o-e,s-t)<1.28))e.box(o,c+.013,s,.039+r()*.043,.018,.044+r()*.052,X[Math.floor(u*X.length)]);else if(u<.63){let t=.055+r()*.1;e.box(o,c+t/2,s,.025,t,.035,Q[a%Q.length]),e.box(o+.04,c+t*.3,s+.04,.023,t*.63,.035,Q[(a+2)%Q.length]),u<.13&&e.box(o,c+t,s,.053,.041,.05,Z[a%Z.length])}}}var $=-4.24,bt=4.25,xt=[[-7.8,3.87,1],[-4.39,1.55,-1],[-1.05,1.41,1],[2.6,1.88,1],[7.79,1.9,-1],[6.53,4.89,-1],[-.88,5.7,1],[-5.17,-.35,1],[3.63,-3.28,1],[7.09,-2.48,-1]];function St(e,t,n){for(let[r,i,a]of xt)pt(e,t,r,n.ground(r,i),i,a);for(let[t,r]of[[-1.35,4.23],[-7.02,-.41],[2.83,5.1],[6.8,2.15],[-.1,-3.27]])mt(e,t,n.ground(t,r),r);ht(e,t,$,n.ground($,bt),bt);let r=5.04,i=q(r)-J(r)/2;for(let t=0;t<8;t++)e.box(i-.06+t*.114,.245,r,.108,.091,.69,9663574,1+t%3*.09);for(let t of[-.29,.29])e.box(i+.71,.157,r+t,.086,.487,.086,7428168);for(let[t,r]of[[-4.6,6.6],[4.19,6.05],[7.88,2.82],[7.8,-2.07]]){let i=n.ground(t,r);for(let n=0;n<5;n++){let a=t+n*.18;e.box(a,i+.19,r,.068,.38,.072,8152915),n<4&&e.box(a+.086,i+.25,r,.2,.052,.05,9729880)}}}function Ct(e,t){let n=new Uint8Array(4096);for(let e=0;e<32;e++)for(let t=0;t<32;t++){let r=(e*32+t)*4,i=Math.hypot((t+.5)*2/32-1,(e+.5)*2/32-1),a=Math.max(0,1-i**2)**3;n.set([255,255,255,Math.round(a*255)],r)}let r=new m(n,32,32);r.magFilter=r.minFilter=o,r.needsUpdate=!0;let i=[],a=[],s=[],l=[...xt.map(([e,t,n])=>[e+.26*n,t,.76,.65]),[$,4.96,.91,.67],[M.about[0]+.73,M.about[1]+1.48,1.3,.78],[M.records[0],M.records[1]+1.25,1.08,.61]];for(let[e,n,r,o]of l){let c=t.ground(e,n)+.053,l=i.length/3;i.push(e-r,c,n-o,e-r,c,n+o,e+r,c,n+o,e+r,c,n-o),a.push(0,0,0,1,1,1,1,0),s.push(l,l+1,l+2,l,l+2,l+3)}let d=new y;d.setAttribute(`position`,new w(i,3)),d.setAttribute(`uv`,new w(a,2)),d.setIndex(s);let f=new c({color:0xffac61,map:r,transparent:!0,opacity:.27,blending:2,depthWrite:!1}),p=new u(d,f);return p.renderOrder=1,e.add(p),{patch:p,assemble(e){p.visible=e>.89,f.opacity=.27*A(.89,.98,e)},dispose(){r.dispose()}}}function wt(e,t){let n=new C;e.add(n);let r=new O,i=new O;r.box(0,.025,0,.34,.101,.76,7096639),r.box(0,.066,.423,.25,.134,.18,0xa7714f),r.box(0,.071,.527,.13,.13,.042,0xad7951),r.box(0,.1,-.02,.27,.034,.73,0x9d754f);for(let e of[-.17,.17])r.box(e,.11,0,.046,.065,.764,0xb6895c);for(let e of[-.12,.12])for(let t of[-.21,.12])r.box(e,.245,t,.029,.27,.028,8807242);return r.box(0,.371,-.05,.39,.075,.46,8539975),r.box(0,.425,-.052,.28,.056,.439,0xb07356),i.box(0,.19,.38,.063,.074,.074,0xffbf72,3.7),r.mesh(t.solid,n,!1),i.mesh(t.light,n,!1),n}function Tt(e,t){let n=new C;e.add(n);let r=new O;for(let e of[-.17,.17]){for(let t=0;t<12;t++){let n=t*Math.PI/6,i=n+Math.PI/6;r.beam([e+.114*Math.cos(n),.114+.114*Math.sin(n),0],[e+.114*Math.cos(i),.114+.114*Math.sin(i),0],.022,3750209)}r.beam([e,.11,0],[e*.45,.28,0],.026,0xa99473)}r.beam([.17,.11,0],[-.16,.11,0],.023,0xc69965),r.box(-.08,.296,0,.11,.039,.095,6112068),r.beam([.17,.11,0],[.14,.34,0],.025,7760486),r.box(.14,.34,0,.043,.027,.136,6840938),r.box(-.039,.382,0,.109,.19,.12,0xbd7b42),r.box(.007,.52,0,.097,.096,.098,0xd7aa85),r.box(.004,.576,0,.116,.042,.112,0xbd9f6b);for(let e of[-.054,.054])r.beam([-.045,.411,e],[.139,.34,e],.046,0xb5834d),r.beam([-.074,.3,e],[0,.195,e],.042,5595497);return r.mesh(t.solid,n,!1),n}function Et(e,t){let n=[],r=new O,i=new O;r.box(.1,0,0,.21,.033,.084,0xa7a2ac),r.box(.244,.005,.034,.075,.025,.055,8946840),i.box(0,0,0,.073,.056,.167,0xcec3ba);for(let a=0;a<4;a++){let a=new C,o=[];i.mesh(t.solid,a,!1);for(let e of[-1,1]){let n=new C,i=r.mesh(t.solid,n,!1);i.rotation.y=e===-1?Math.PI:0,o.push(n),a.add(n)}n.push({root:a,wings:o}),e.add(a)}return n}function Dt(e){let n=D(94932),r=new _(new d(.077,.024,.054),new t,35);r.frustumCulled=!1,r.instanceMatrix.setUsage(S);let i=Array.from({length:r.count},(e,t)=>(r.setColorAt(t,new p(X[t%X.length])),[n(),n(),n(),n()])),a=new b;e.add(r);function o(e,t,n){i.forEach(([i,o,s,c],u)=>{let d=l.euclideanModulo(e*(.1+.045*s)+i,1),f=u%2?-6.2:3.9,p=u%2?-4.9:5.45;if(a.position.set(f+(o-.5)*2.52+d*1.64,.27+(1-d)*(1.6+c),p+(c-.5)*1.66+.3*Math.sin(e+u)),t>0&&t<1.25&&u<14){let e=t/1.25,r=Math.sin(e*Math.PI)*n,i=o*Math.PI*2;a.position.x+=Math.cos(i)*r*(.55+s),a.position.y+=r*(1+c),a.position.z+=Math.sin(i)*r*(.55+s)}a.rotation.set(e*2.1+u,e+u,e*1.5+u),a.scale.setScalar(Math.min(1,d*14,(1-d)*16)),a.updateMatrix(),r.setMatrixAt(u,a.matrix)}),r.instanceMatrix.needsUpdate=!0}return{leaf:r,animate:o}}function Ot(e,t,r){let i=!1,a=new O((e,t,n)=>j([e,t,n],i?.776+Math.hypot(e,n)*.005+E(Math.floor(e),Math.floor(n),98)*.042:.326+Math.hypot(e,n)*.01+E(Math.floor(e*4),Math.floor(n*4))*.019,i?.067:.06,k.settle)),o=new O((e,t,n)=>j([e,t,n],.889+.072*E(Math.floor(e*3),Math.floor(n*3),106),.037,k.light));dt(a,t),ft(a),i=!0,St(a,o,t);let s=a.mesh(r.solid,e),c=Ct(e,t),u=o.mesh(r.light,e,!1),d=new O;yt(d,t);let f=d.mesh(r.solid,e),p=wt(e,r),m=Tt(e,r),h=Et(e,r),g=Dt(e),_=new n;return{street:s,plants:f,lamps:u,pools:c.patch,tea:new n($,t.ground($,bt)+1.41,4.82),dispose:c.dispose,assemble(e){p.visible=e>.934,m.visible=e>.958;for(let{root:t}of h)t.visible=e>.883;g.leaf.visible=e>.895,c.assemble(e)},animate(e,n,r){let i=r?.flightAge??-1,a=r?.gain??0,o=e*.2+.55,s=5.58+1.36*Math.sin(o)-1.42*(1-A(.93,1,n));p.position.set(q(s)+.22*Math.cos(o),Fe+.012*Math.sin(e*3),s),p.rotation.set(.018*Math.cos(e*2),Math.atan2(q(s+.02)-q(s),.02)+Math.PI*(.5-.5*Math.tanh(Math.cos(o)*8)),0);let c=.53*e+.75;m.position.set(4.42+2.58*Math.sin(c),.267,1.58+.18*Math.cos(c)),m.scale.setScalar(A(.958,1,n)),m.rotation.y=Math.atan2(.18*Math.sin(c),2.58*Math.cos(c));for(let o=0;o<h.length;o++){let{root:s,wings:c}=h[o],u=e*.23+.19*o+1.03;s.position.set(-4.7+4.55*Math.cos(u),3.51+.25*Math.sin(u*2+o)+o*.14,-5.59+2.07*Math.sin(u));let d=1-A(.88,1,n);s.position.x-=5.9*d,s.position.z-=5.7*d,s.position.y+=2*d,s.rotation.y=Math.atan2(-4.55*Math.sin(u),2.07*Math.cos(u)),s.rotation.z=.14*Math.cos(u);let f=.12+.57*Math.sin(e*8.1+.75*o);if(i>=0&&a>0){let n=r?.fromRoof?1:A(0,.45,i),c=A(.08,2.85,i),u=Math.sin(c*Math.PI),d=c*Math.PI*2,p=M.about[0]+(o%2?.04:-.04),m=M.about[1]-.88+.46*o,h=Math.max(.24,t.ground(M.about[0],M.about[1]))+3.629;s.position.lerp(_.set(p+1.42*Math.sin(d),h+1.43*u+o*.12*u,m+1.15*(1-Math.cos(d))),n*a),s.rotation.y=l.lerp(s.rotation.y,d-Math.PI*.5,n*a),s.rotation.z+=Math.sin(d)*.25*u*a,f=l.lerp(f,(.14+.58*Math.sin(e*17+o))*Math.min(1,u*4),n*a)}for(let e=0;e<2;e++)c[e].rotation.z=(e?1:-1)*f}g.animate(e,r?.leafAge??0,r?.leafStrength??0)}}}var kt=e({buildIsland:()=>At});function At(e,t=1){let n=new C,r=ee(),i={value:1},a=Ke(n,r.solid,i,t),o=De(n,a,r),s=Ot(n,a,r),c=st(n,a,e,i),l=ae(n,i),d=oe(n,i),f=Pe(n,a,s,o);function p(e){(e!==1||i.value!==1)&&(i.value=e,l.useMaterials(e<1),l.pose(e),a.assemble(e),o.assemble(e),s.assemble(e),c.assemble(e),d(e))}function m(e,t,n){let r=n===void 0?void 0:f.tick(n,e,A(0,.36,e));return i.value===1&&c.rhythm(r?.bass??0,r?.active??!1),i.value>.88&&s.animate(e,i.value,r),c.animate(e),o.radar.rotation.y=-.27+e*.62,o.vinyl.rotation.z=-.24+t,r}function h(){p(1),l.dispose(),f.dispose(),c.dispose();let e=new Set,t=new Set([r.solid,r.light,r.glass]);n.traverse(n=>{if(n instanceof u){e.add(n.geometry);for(let e of[n.material].flat())t.add(e);n instanceof _&&n.dispose()}}),e.forEach(e=>e.dispose()),t.forEach(e=>e.dispose()),c.sky.dispose(),s.dispose()}return{group:n,mat:r,uBuild:i,terrain:a,landmarks:o,district:s,environment:c,rhythm:f,pose:p,animate:m,dispose:h}}export{A as i,kt as n,ie as r,At as t};
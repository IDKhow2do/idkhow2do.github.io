import{Bt as e,Dt as t,Et as n,Q as r,Ut as i,Vt as a,Z as o,dt as s,f as c,l,lt as u,s as d,x as f}from"./three.module.XEUgaahT.js";var p={build:5,reducedBuild:.32,reduced:.12,turn:.61,screenDive:1.5,screenReduced:.4,daylight:2,dragThreshold:6,open:{finder:.59,calendar:.6,browser:.66,todo:.61,dig:.57,flip:.62,computer:1.2,posts:.64,photos:.59,guestbook:.72,showcase:.69,portal:.64,about:.64,records:.26,lamp:.3,camera:.9,resident:.55,cup:.3},lead:.34,settle:.45,linger:{lamp:.9,camera:1,resident:1.6},actionReturn:.27,parallax:.28,revPerSecond:100/180,metronome:96,beatPattern:[1,.42,.73,.49],labelRefresh:350},m=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),h=(e,t,n)=>e+(t-e)*n,g=e=>{let t=m(e);return t*t*(3-2*t)},_=(e,t,n)=>g((e-t)/(n-t)),v=(e,t,n,r)=>h(e,t,1-Math.exp(-n/r));function y(){return{pane:{value:Array.from({length:4},()=>new a)},roundness:{value:new a},viewportCss:{value:new e},glint:{value:new e(-500,-500,-10)}}}var b=`
  uniform vec4 pane[4],roundness;
  uniform vec3 viewportCss,glint;
  varying vec2 screenUv;
  // 以圆角矩形的有符号距离求法线。弯折集中在内沿，中心只做轻微放大。
  vec3 glassLight=vec3(0.);
  float glassShade=1.;
  void bendGlass(inout vec2 p){
    vec2 pixel=screenUv*viewportCss.xy;
    for(int i=0;i<4;i++){
      vec4 box=pane[i];
      vec2 local=pixel-box.xy;
      if(box.z<1.||any(greaterThan(abs(local),box.zw+vec2(10.))))continue;
      float r=roundness[i];
      vec2 q=abs(local)-box.zw+r;
      vec2 corner=max(q,0.);
      float inset=r-length(corner)-min(0.,max(q.x,q.y));
      if(inset<0.){
        glassShade*=1.-.16*exp(.32*inset);
        continue;
      }
      vec2 normal=sign(local)*normalize(corner+vec2(.0001));
      float depth=min(20.,min(box.w*.65,r*.85));
      float f=clamp(1.-inset/depth,0.,1.);
      float curve=1.-sqrt(max(0.,1.-f*f));
      float pressure=exp(-max(0.,t-glint.z)*4.-length(pixel-glint.xy)*.012);
      float bend=(1.45+pressure*.55)*depth*curve;
      vec2 ray=normal*bend+local*(.026+.04*pressure);
      p-=vec2(ray.x,-ray.y)*viewportCss.z;
      float incidence=dot(normal,normalize(vec2(-.57,-.82)));
      float highlight=pow(abs(incidence),3.)*(incidence>0.?1.:.71);
      float band=(inset-.74)/.63;
      float edge=exp(-band*band);
      float inner=exp(-inset*.21);
      float glimmer=highlight*(.94*edge+.18*inner)+pressure*.24;
      glassShade*=.83-.24*f+.07*pressure;
      glassLight+=vec3(.049,.063,.087)+vec3(.91,.97,1.)*(glimmer+.025*f);
      if(box.w>68.)glassShade*=.73;
      break;
    }
  }
`,x=-.106,S=.31;function C(e){return e=Math.imul(e^e>>>16,0x7feb352d),e=Math.imul(e^e>>>15,0x846ca68b),((e^e>>>16)>>>0)/4294967296}function w(e){let t=Math.floor(e),n=e-t;return h(C(t),C(t+1),n*n*(3-2*n))-.5}function T(){let e=new d,n=[],r=[],i=[];for(let e=0;e<=116;e++){let t=e/116,a=.034+.66*t;for(let o=0;o<=420;o++){let s=Math.PI*(o/420-.5),c=s+.046*Math.sin(t*23+s*4)+.066*w(16*s+t*14)+.029*w(s*32-t*36),l=w(c*7+75)+.52*w(c*20+126)+.26*w(c*46+t*16+57)+.19*w(c*85-t*60),u=Math.abs(w(c*21+31)+.31*w(c*49+t*2)),d=l*.009+u*.005+.0015*w(o*7+e*19),f=.262*(1-t)**2.36+.0034*w(s*6)+d*(.14+.86*_(t,0,.19)),p=a*Math.sin(s),m=a*Math.cos(s);if(n.push(x+p,f,m),i.push(u,l,t),o&&e){let t=e*421+o;r.push(t-420-2,t-420-1,t,t-420-2,t,t-1)}}}e.setAttribute(`position`,new f(n,3)),e.setAttribute(`relief`,new f(i,3)),e.setIndex(r),e.computeVertexNormals();let a=new t({side:2,uniforms:{day:{value:0}},vertexShader:`
      attribute vec3 relief;
      varying vec3 p,n,rock;
      void main(){
        p=position;n=normal;rock=relief;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 p,n,rock;
      uniform float day;
      void main(){
        vec3 normal=normalize(n);
        if(normal.y<0.)normal=-normal;
        float light=smoothstep(-.14,.74,dot(normal,normalize(vec3(.89,.38,.13))));
        float facet=clamp(.42+.9*normal.x+.2*normal.y,0.,1.);
        float side=smoothstep(-.13,.09,p.x+0.106+rock.y*.055-.018);
        float detail=mix(light,facet,.51);
        float sun=mix(.08,.88,side)+.48*(detail-.5)*smoothstep(.00,.22,rock.z+.055);
        float grain=fract(sin(dot(floor(p.xy*940.),vec2(18.95,7.21)))*3834.2);
        float frost=p.y+.047*rock.x-.053*rock.y+.014*grain-.012*side;
        frost+=.006*sin(p.x*412.+p.y*170.)+.007*sin(p.x*234.+sin(p.y*100.));
        float snow=smoothstep(.155,.174,frost);
        snow*=.58+.42*smoothstep(.13,.67,normal.y+grain*.26+smoothstep(.185,.245,p.y));
        vec3 base=mix(vec3(.105,.16,.315),vec3(.29,.365,.53),day);
        vec3 ice=mix(vec3(.33,.44,.67),vec3(.578,.674,.836),day);
        vec3 peak=mix(vec3(.735,.824,.98),vec3(1.05,.944,.80),day);
        vec3 color=mix(base+sun*mix(vec3(.09,.08,.12),vec3(.235,.17,.178),day),
          mix(ice,peak,sun),snow);
        float haze=(1.-smoothstep(.035,.204,p.y))*.73;
        color=mix(color,mix(vec3(.44,.415,.584),vec3(.885,.744,.708),day),haze);
        gl_FragColor=vec4(color,1.);
      }`});return new o(e,a)}function E(e,t,n){let i=document.createElement(`canvas`),a=e/(2*t);i.width=e,i.height=Math.ceil(.16*a);let c=i.getContext(`2d`);c.setTransform(a,0,0,-a,e/2,i.height);let u=523,d=()=>C(u++);function f(e,...t){c.fillStyle=e,c.beginPath();for(let e=0;e<t.length;e+=2)c.lineTo(t[e],t[e+1]);c.closePath(),c.fill()}let p=n?[`#a59696`,`#8a8491`,`#67758a`,`#48616b`,`#344e54`]:[`#57516f`,`#404563`,`#283656`,`#1d2f49`,`#142539`];function m(e,t){return .073-t*.013+.026*w(e*8+t*19)+.012*w(e*26+t*121)+.006*w(e*68+45*t)+.002*w(e*235+t*87)+.042*_(Math.abs(e+.024*Math.sin(t)),.044,.38)*(.44+h(t))}function h(e){return C(e*74+421)*.68}for(let[n,r]of p.entries()){c.fillStyle=r,c.beginPath(),c.moveTo(-t,0);for(let r=0;r<=e;r++){let e=r/a-t;c.lineTo(e,m(e,n)+d()*(55e-5+n*33e-5))}if(c.lineTo(t,0),c.fill(),n>=2)for(let e=0;e<t*1110;e++){let e=(d()*2-1)*t,i=m(e,n)-.002,a=(.003+d()**3*.01)*n*.29;f(r,e-a*.22,i,e,i+a,e+a*.22,i)}}let g=n?[`#e7b182`,`#d6986d`,`#bc8271`,`#937267`,`#f2c9a4`]:[`#35344b`,`#25283c`,`#34364f`,`#21253e`,`#45374a`],v=n?`#443a43`:`#111831`,y=e=>.012+.031*(.52+w(e*14+15))+.005*w(e*56+142);c.fillStyle=n?`#344951`:`#142339`,c.beginPath(),c.moveTo(-t,0);for(let n=0;n<=e;n++){let e=n/a-t;c.lineTo(e,y(e)+d()*.002)}c.lineTo(t,0),c.fill();for(let e=0;e<3;e++)for(let r=-114;r<=114;r++){let i=r*.009+d()*.008,a=(y(i)-.004)*(.24+e*.37)+.002*d(),o=.002+d()*.005,s=.002+d()**3*.009;if(!(Math.abs(i)>t||d()<.22)){c.fillStyle=g[Math.floor(d()*g.length)],c.fillRect(i,a,o,s),f(v,i-7e-4,a+s,i+o*.24,a+s+.0023,i+o*.82,a+s+.0023,i+o+8e-4,a+s);for(let e=0;e<3;e++)for(let t=0;t<Math.floor(s/.0022);t++){let r=d();c.fillStyle=n?`#67555b`:r>.68?`#ffde94`:r>.4?`#e68348`:`#171f36`,c.fillRect(i+5e-4+o*e*.29,a+7e-4+t*.0022,o*.15,.0011)}}}for(let e=0;e<1e3;e++){let e=d()*1.84-.92,r=.001+d()**2*.013;if(Math.abs(e)>t)continue;let i=.002+.015*d()**3;f(n?`#233f43`:`#0e1b31`,e-i*.17,r-.002,e,r+i,e+i*.17,r-.002)}let b=.119;c.fillStyle=v,c.fillRect(.1185,.015,.001,.05);for(let e=0;e<5;e++){let t=.012+e*.0086,r=.015-e*.00165;c.fillStyle=n?`#923f2c`:`#693129`,c.fillRect(b-r*.56,t,r*1.12,.0075),c.fillStyle=n?`#f8bd75`:`#ffb45c`;for(let e=-2;e<=2;e++)c.fillRect(b+e*.19*r-5e-4,t+.002,.001,.0033);f(v,b-r,t+.008,b-r*.73,t+.007,b-r*.25,t+.011,b+r*.25,t+.011,b+r*.73,t+.007,b+r,t+.008,b+r*.85,t+.005,b-r*.85,t+.005)}c.fillStyle=n?`#243741`:`#101932`,c.fillRect(-t,0,t*2,.003);for(let e=0;e<310;e++){let e=d()*1.8-.9,r=.002+d()**3*.022;if(Math.abs(e)>t||n)continue;let i=c.createRadialGradient(e,r,0,e,r,.0015+.0035*d());i.addColorStop(0,`#fff6bb`),i.addColorStop(.11,`#ffc268`),i.addColorStop(.32,`#ff863a55`),i.addColorStop(1,`#ff853000`),c.fillStyle=i,c.fillRect(e-.005,r-.005,.01,.01)}let S=new l(i),T=new o(new s(t*2,i.height/a),new r({map:S,transparent:!0,depthWrite:!1}));return T.position.set(x,i.height/a/2,1),T}function D(e,t){let r=t?.45:1.04,o=t?2048:3584,s=new n,l=new u(x-r,x+r,S,0,.1,5);l.position.z=3;let d=T();s.add(d);let f=e.getClearColor(new c),p=e.getClearAlpha(),m=e.getRenderTarget(),h=e.getViewport(new a);function g(t){let n=E(o,r,t);s.add(n),d.material.uniforms.day.value=Number(t);let a=new i(o,Math.ceil(o*S/(2*r)));return e.setRenderTarget(a),e.setClearColor(0,0),e.render(s,l),s.remove(n),n.geometry.dispose(),n.material.map?.dispose(),n.material.dispose(),a}try{let e=g(!1),t=g(!0);return{span:r,height:S,night:e.texture,day:t.texture,dispose(){e.dispose(),t.dispose()}}}finally{e.setRenderTarget(m),e.setViewport(h),e.setClearColor(f,p),d.geometry.dispose(),d.material.dispose()}}function O(e,t){return e?6.5+t*.84:10.7+t*.25}var k=`
  varying vec2 horizon;
  uniform sampler2D nightLand,dayLand;
  uniform float t,day,light,span,altitude,portrait,shift;
  uniform vec3 drop;
  #ifdef LAKE_GLASS
  ${b}
  #endif
  float hash(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float fBm(vec2 p){
    return noise(p)*.52+noise(p*2.13+2.1)*.26+noise(p*4.24-4.)*.14+noise(p*8.36+3.)*.08;
  }
  float stars(vec2 p,float scale){
    vec2 s=p*scale,id=floor(s);
    float size=hash(id+56.);
    vec2 point=fract(s)-.17-.66*vec2(hash(id),hash(id+16.));
    float d=length(point)*18./(.35+size);
    return step(.72,size)*(.48+.27*sin(t*(.44+size)+hash(id)*32.))*
      (exp(-d*d*2.2)+.084*exp(-d*d*.13));
  }
  vec3 skyAt(vec2 p,vec2 orb){
    float h=max(p.y,0.);
    float dist=length(p-orb);
    float glow=exp(-dist*5.);
    vec3 blue=mix(vec3(.86,.49,.41),vec3(.215,.335,.577),smoothstep(-.025,.162,h));
    blue=mix(blue,vec3(.024,.067,.176),smoothstep(.08,.45,h));
    vec3 dawn=mix(vec3(1.,.71,.51),vec3(.97,.815,.74),smoothstep(.04,.16,h));
    dawn=mix(dawn,vec3(.18,.55,.803),smoothstep(.11,.438,h));
    vec3 col=mix(blue,dawn,day);
    col+=mix(vec3(.155,.15,.172),vec3(.27,.14,.034),day)*glow;
    float galaxy=fBm(p*vec2(7.,11.)+8.)- .4;
    col+=max(0.,galaxy)*vec3(.28,.20,.325)*(1.-day)*smoothstep(.10,.42,h);
    col+=(stars(p,41.)+.58*stars(p+1.9,83.))*vec3(.93,.94,1.)*(1.-day)*smoothstep(.12,.35,h);
    float radius=mix(.016,.023,day);
    float lunar=fBm(p*423.)*.115;
    col+=vec3(1.,.812,.53)*(.21+.45*day)*exp(-abs(dist-radius)*71.);
    col=mix(col,vec3(1.06,1.012,.87)-lunar*(1.-day),1.-smoothstep(radius-.0007,radius+.0007,dist));
    // 长云底部吸收冷色，边缘保留低角度日光。
    vec2 wind=p*vec2(5.4,32.)+vec2(-t*.018,1.7);
    float roll=fBm(wind+vec2(0.,noise(wind*.53)*1.6));
    float cloud=smoothstep(.50,.76,roll)*(.14+.86*exp(-42.*(h-.225)*(h-.225)));
    vec3 cloudColor=mix(vec3(.53,.492,.665),vec3(1.,.926,.843),day);
    cloudColor+=vec3(.22,.117,.015)*smoothstep(.53,.62,roll)*(1.-smoothstep(.63,.73,roll));
    col=mix(col,cloudColor,cloud*(.28+.57*day));
    float age=mod(t+26.5,37.5);
    vec2 tail=p-vec2(-.14+age*.285,.36-age*.077);
    float streak=exp(-abs(tail.y+tail.x*.27)*1830.)*smoothstep(-.14,0.,tail.x)*step(tail.x,0.);
    col+=streak*(1.-day)*smoothstep(0.,.23,age)*(1.-smoothstep(1.16,1.7,age));
    return col;
  }
  vec3 viewAt(vec2 p,vec2 orb){
    vec3 col=skyAt(p,orb);
    vec2 uv=vec2(.5+p.x/(2.*span),p.y/altitude);
    // 近看窗边相机时视线会超出原图集，沿边界折回山脊，避免露出竖直切口。
    uv.x=1.-abs(mod(uv.x,2.)-1.);
    if(uv.y<1.){
      vec4 land=mix(texture2D(nightLand,uv),texture2D(dayLand,uv),day);
      col=col*(1.-land.a)+land.rgb;
    }
    float mist=exp(-abs(p.y-.067)*44.)*smoothstep(.23,.81,fBm(p*vec2(8.,98.)+vec2(t*.031,0.)));
    return mix(col,mix(vec3(.52,.568,.765),vec3(1.,.866,.743),day),mist*.48);
  }
  // 小渡船沿湖岸航行。船灯的倒影随同一组波纹散开。
  float box(vec2 p,vec2 radius,float aa){
    vec2 edge=abs(p)-radius;
    return 1.-smoothstep(-aa,aa,max(edge.x,edge.y));
  }
  vec3 ferry(vec3 lake,vec2 p,float wave){
    float x=mod(t*.0052+.54,1.28)-.64;
    vec2 v=(p-vec2(x,-.055+.0006*sin(2.3*t)))*42.;
    if(abs(v.x)>6.||abs(v.y)>3.)return lake;
    float aa=.027;
    if(v.x<0.){
      float wake=abs(v.y+.018)-abs(v.x)*.048;
      lake+=vec3(.17,.205,.21)*(1.-smoothstep(.012,.068,abs(wake+wave*.056)))*(1.-smoothstep(.5,4.2,-v.x));
    }
    bool mirror=v.y<0.;
    vec2 q=vec2(v.x,abs(v.y));
    if(mirror)q+=vec2(.23,.10)*wave;
    float hull=box(q-vec2(0.,.076),vec2(.72+q.y*1.1,.075),aa);
    float cabin=box(q-vec2(-.04,.238),vec2(.495,.085),aa);
    float roof=box(q-vec2(-.04,.337),vec2(.56,.024),aa);
    float mast=box(q-vec2(.174,.446),vec2(.019,.126),aa);
    float windows=box(q-vec2(-.044,.239),vec2(.439,.048),aa)*smoothstep(.04,.18,abs(fract(q.x*7.)-.5));
    vec3 wood=mix(vec3(.04,.069,.125),vec3(.20,.155,.168),day);
    vec3 skin=mix(wood,mix(vec3(.29,.156,.135),vec3(.892,.773,.584),day),cabin);
    skin=mix(skin,mix(vec3(1.,.72,.295),vec3(.135,.283,.327),day),windows);
    skin+=vec3(1.,.55,.235)*exp(-length(q-vec2(.174,.57))*13.)*(1.-day);
    float solid=max(max(hull,cabin),max(roof,mast));
    solid=max(solid,1.-smoothstep(.012,.068,length(q-vec2(.174,.57))));
    vec3 result=mix(lake,skin,solid*(mirror?.43:1.));
    if(mirror)result+=vec3(.6,.33,.076)*exp(-abs(q.x-.17)*9.-q.y*1.5)*max(0.,wave+.2)*(1.-day);
    return result;
  }
  void main(){
    vec2 p=horizon;
    #ifdef LAKE_GLASS
    bendGlass(p);
    #endif
    p.x+=shift;
    vec2 orb=mix(vec2(.394,.329),vec2(.118,.316),portrait);
    vec3 col;
    if(p.y>=0.){
      col=viewAt(p,orb);
      float flight=mod(t+24.,30.);
      if(flight<13.&&day>.01){
        for(int i=0;i<6;i++){
          float k=float(i);
          vec2 delta=p-vec2(-.375+flight*.083-k*.019,.219+.013*sin(k*.91+t*.36)-k*.004);
          float wing=abs(delta.x)/.007;
          float dy=delta.y-wing*(.003*sin(t*5.2+k*2.)+.002)+wing*wing*.001;
          float bird=(1.-smoothstep(.0003,.0013,abs(dy)))*(1.-smoothstep(.55,1.,wing));
          col=mix(col,vec3(.115,.147,.208),bird*day);
        }
      }
    }else{
      // 湖水越近，波纹间隔越大。倒影复用上方的景物和天光。
      float z=-p.y;
      float stretch=.042+z;
      vec2 surface=vec2(p.x*2.8/stretch,4.1/stretch);
      float wave=noise(surface+vec2(t*.33,t*.8))-.5;
      float chop=noise(surface*vec2(2.4,3.1)+vec2(-t*.22,t*1.16))-.5;
      float swell=wave+.48*chop+.16*(noise(surface*vec2(3.5,9.)+t*.85)-.5);
      float age=t-drop.z;
      vec2 offset=(p-drop.xy)*vec2(1.,1.78);
      float front=length(offset)-age*.142;
      float rings=exp(-abs(front)*44.)*sin(247.*front)*smoothstep(0.,.10,age)*(1.-smoothstep(.45,1.9,age));
      swell+=rings*.72;
      vec2 mirror=vec2(p.x+swell*(.0018+z*.046),abs(z+swell*(.007+.19*z)));
      vec3 reflected=viewAt(mirror,orb);
      vec3 deep=mix(vec3(.025,.085,.181),vec3(.066,.282,.38),day);
      col=mix(reflected*vec3(.88,.96,1.),deep,.19+.58*smoothstep(.0,.37,z));
      float path=exp(-abs(p.x-orb.x)*2./(.012+.38*z));
      col+=vec3(1.,.771,.464)*path*(.07+.74*smoothstep(.14,.49,swell));
      col+=vec3(.67,.79,.92)*smoothstep(.47,.62,swell)*.42;
      col+=vec3(.026,.041,.057)*swell+vec3(.26,.34,.44)*max(0.,rings);
      col=ferry(col,p,swell);
    }
    #ifdef LAKE_GLASS
    col=col*glassShade+glassLight;
    #endif
    col+=vec3((hash(gl_FragCoord.xy)-.5)*.012);
    // 颜色按显示色域调制。笔电使用线性离屏缓冲，交给输出变换统一编码。
    gl_FragColor=sRGBTransferEOTF(vec4(max(col*light,vec3(0.)),1.));
    #include <colorspace_fragment>
  }
`;function A(n,r,i=!1){let a=D(r,i&&r.domElement.clientWidth<r.domElement.clientHeight),c=y(),l={...c,drop:{value:new e(0,0,-10)},t:{value:0},day:{value:0},light:{value:1},portrait:{value:Number(i)},shift:{value:0},span:{value:a.span},altitude:{value:a.height},nightLand:{value:a.night},dayLand:{value:a.day}},u=new t({uniforms:l,toneMapped:!1,defines:i?{LAKE_GLASS:1}:{},vertexShader:`varying vec2 horizon,screenUv;
      void main(){
        horizon=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        screenUv=gl_Position.xy*vec2(.5,-.5)+.5;
      }`,fragmentShader:k}),d=new o(new s(i?3:5,2),u);return d.name=`富士山与湖畔`,i||(d.scale.setScalar(54),d.position.set(x*54,1.32,-53.6)),d.renderOrder=3,n.add(d),{span:a.span,lenses(e,t,n,r){c.viewportCss.value.set(t,n,r),c.pane.value.forEach((t,n)=>{let r=e[n];r?(t.set(r.x+r.width/2,r.y+r.height/2,r.width/2,r.height/2),c.roundness.value.setComponent(n,r.radius)):t.set(0,0,0,0)})},press(e,t){c.glint.value.set(e,t,l.t.value)},update(e,t,n,r=0){l.t.value=e,l.day.value=t,l.light.value=n,l.shift.value=r},ripple(e,t){t<0&&l.drop.value.set(e+l.shift.value,t,l.t.value)},dispose(){d.removeFromParent(),d.geometry.dispose(),u.dispose(),a.dispose()}}}export{h as a,p as c,v as i,O as n,_ as o,m as r,g as s,A as t};
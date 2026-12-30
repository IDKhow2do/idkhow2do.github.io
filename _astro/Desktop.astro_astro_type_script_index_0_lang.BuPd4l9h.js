const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/slim.nXnP830H.js","_astro/rolldown-runtime.DRW34idl.js","_astro/waline.B1X4rGi7.css","_astro/phone-vista.C-iO2ASK.js","_astro/three.module.XEUgaahT.js","_astro/window-life.ClPUUKmN.js","_astro/desk.BdsCvgXb.js","_astro/mesh.C_HgI4pB.js","_astro/preload-helper.SiO9Hxsa.js","_astro/Settings.CNztUeeV.js","_astro/index-client.BvCEBNoi.js","_astro/Weather.DHPGi3bb.js","_astro/Weather.6a65U_Li.css","_astro/Calendar.VZyNaoq5.js","_astro/Todo.DfgQ4C1g.js","_astro/owner.DfOKbmvd.js","_astro/Browser.DXWzWpkv.js","_astro/Finder.DibLh9Nd.js","_astro/Finder.B1NfR0Ap.css","_astro/Calculator.coyA45Ng.js","_astro/Terminal.uaiPx7RP.js","_astro/Dig.ufh7ePi-.js","_astro/Flip.CxiH6jbl.js"])))=>i.map(i=>d[i]);
import{$ as e,B as t,D as n,E as r,G as i,I as a,J as o,K as s,L as c,M as l,N as u,O as d,P as f,Q as p,R as m,S as h,T as g,U as _,V as v,W as y,X as b,Y as x,Z as S,a as C,at as w,b as T,c as E,et as D,g as O,h as k,i as A,j,k as M,l as ee,n as te,nt as N,o as ne,q as P,r as re,rt as F,s as ie,t as ae,tt as oe,u as I,v as se,w as L,x as ce,y as le,z as R}from"./index-client.BvCEBNoi.js";import{n as ue,t as z}from"./preload-helper.SiO9Hxsa.js";var B=e=>`var(--${e})`,de=[`red`,`orange`,`yellow`,`green`,`blue`,`purple`,`gray`].map(B),fe=e=>[...e].reduce((e,t)=>e+t.charCodeAt(0),0),pe=e=>de[fe(e)%de.length],me={周报:`blue`,周记:`orange`,记录:`green`,闲谈:`purple`},he=e=>e?me[e]?B(me[e]):pe(e):B(`gray`),ge=e=>e>0?`var(--dig-${e})`:``,_e=(e,t)=>getComputedStyle(e).getPropertyValue(t).trim(),ve={blue:{name:`蓝色`,color:B(`blue`)},purple:{name:`紫色`,color:B(`purple`)},pink:{name:`粉色`,color:B(`pink`)},red:{name:`红色`,color:B(`red`)},orange:{name:`橙色`,color:B(`orange`)},yellow:{name:`黄色`,color:B(`yellow`)},green:{name:`绿色`,color:B(`green`)},graphite:{name:`石墨色`,color:B(`gray`)}},ye=[{name:`成都`,lat:30.66,lon:104.07},{name:`武汉`,lat:30.59,lon:114.31},{name:`北京`,lat:39.9,lon:116.4},{name:`上海`,lat:31.23,lon:121.47},{name:`深圳`,lat:22.54,lon:114.06},{name:`杭州`,lat:30.27,lon:120.16},{name:`旧金山`,lat:37.77,lon:-122.42},{name:`纽约`,lat:40.71,lon:-74.01}],be=`kui.settings`,xe={appearance:`auto`,accent:`blue`,dockSize:54,magnify:!0,widgets:!0,clock24:!0,city:ye[0],world:`auto`};function Se(){try{return{...xe,...JSON.parse(localStorage.getItem(be)||`{}`),accent:xe.accent}}catch{return xe}}var Ce=matchMedia(`(prefers-color-scheme: dark)`),we=e=>e===`auto`?Ce.matches?`dark`:`light`:e,V=m(Se());function Te(e){let t=document.documentElement;t.dataset.theme=we(e.appearance),t.style.setProperty(`--accent`,ve[e.accent]?.color??ve.blue.color),t.style.setProperty(`--dock-size`,`${e.dockSize}px`),t.toggleAttribute(`data-no-widgets`,!e.widgets),t.toggleAttribute(`data-no-magnify`,!e.magnify)}V.subscribe(e=>{Te(e),localStorage.setItem(be,JSON.stringify(e))}),Ce.addEventListener(`change`,()=>Te(c(V)));var Ee=(e,t)=>V.update(n=>({...n,[e]:t})),De={_note:`提醒事项应用与桌面小组件的数据。访客只读；本地 astro dev 时可在应用里直接勾选、增删（写回本文件）。done 为完成日期或 null`,lists:[{id:`now`,name:`在做`,color:`#0a84ff`,items:[{id:`n1`,text:`把小窝搬到新桌面`,note:`旧 Hugo 站下线前，旧链接全部要有落点`,done:null},{id:`n3`,text:`给照片墙补几张新照片`,note:null,done:null}]},{id:`later`,name:`想做`,color:`#ff9f0a`,items:[{id:`l1`,text:`写一篇小窝的搬家记`,note:null,done:null},{id:`l2`,text:`整理课程笔记`,note:null,done:null}]},{id:`done`,name:`做完了`,color:`#28c840`,items:[{id:`d1`,text:`迁移旧文章`,note:null,done:`2026-11-20`}]}]},H=JSON.parse(document.getElementById(`kui-catalog`)?.textContent||`[]`),Oe=De.lists,ke=ue,Ae=[{id:`finder`,name:`访达`,href:`/finder/`,icon:`finder`,size:[900,580],landmark:`书架`,hint:`按文件夹逛小窝：文稿、图片、音乐、应用`,system:!0},{id:`apps`,name:`应用程序`,href:`/`,icon:`apps`,size:[0,0],hint:`小窝里的全部应用`,run:`apps`},{id:`posts`,name:`文章`,href:`/posts/`,icon:`posts`,size:[980,660],landmark:`书和本子`,hint:`周记、笔记和碎碎念`},{id:`photos`,name:`照片`,href:`/photowall/`,icon:`photos`,size:[1080,720],landmark:`照片绳`,hint:`随手拍下的瞬间`},{id:`records`,name:`唱片`,href:`/records/`,icon:`music`,size:[960,660],landmark:`唱片机`,hint:`最近在听的歌。把唱片拖到唱盘上就能放`},{id:`showcase`,name:`橱窗`,href:`/showcase/`,icon:`showcase`,size:[1e3,700],landmark:`玻璃罩`,hint:`喜欢的东西，摆出来看看`},{id:`guestbook`,name:`留言簿`,href:`/guestbook/`,icon:`guestbook`,size:[680,680],landmark:`信`,hint:`不用登录，留个昵称就能说话`},{id:`calendar`,name:`日历`,href:`/calendar/`,icon:`calendar`,size:[880,640],landmark:`挂历`,hint:`每篇文章落在哪一天`,system:!0},{id:`weather`,name:`天气`,href:`/weather/`,icon:`weather`,size:[1e3,680],hint:`我在的城市，今天和这周的天气`,system:!0},{id:`todo`,name:`提醒事项`,href:`/todo/`,icon:`todo`,size:[760,600],landmark:`软木板`,hint:`我在做和想做的事`,system:!0},{id:`browser`,name:`浏览器`,href:`/browser/`,icon:`browser`,size:[1100,720],landmark:`明信片`,hint:`在小窝里逛逛我常去的网站`,system:!0},{id:`calculator`,name:`计算器`,href:`/calculator/`,icon:`calculator`,size:[244,430],hint:`加减乘除`,system:!0},{id:`terminal`,name:`终端`,href:`/terminal/`,icon:`terminal`,size:[720,460],hint:`用命令行逛小窝：help 看看能做什么`,system:!0},{id:`dig`,name:`挖宝`,href:`/games/dig/`,icon:`dig`,size:[420,520],landmark:`游戏机`,hint:`小游戏：看数字推理，避开马蜂窝，把草地挖完`,system:!0,game:!0},{id:`flip`,name:`翻唱片`,href:`/games/flip/`,icon:`flip`,size:[560,620],landmark:`卡牌盒`,hint:`小游戏：翻开唱片封面，两两配对`,system:!0,game:!0},{id:`settings`,name:`系统设置`,href:`/settings/`,icon:`settings`,size:[780,600],hint:`外观、Dock、壁纸、天气城市`,system:!0},{id:`reader`,name:`阅读器`,href:`/posts/`,icon:`reader`,size:[1240,820],hint:`读文章`,hidden:!0}],je=[{name:`文章`,href:`/posts/`,icon:`folder`},{name:`周报`,href:`/categories/周报/`,icon:`folder`},{name:`照片`,href:`/photowall/`,icon:`folder`}],Me=e=>e.run??`open:${e.href}`,Ne=Object.fromEntries(Ae.map(e=>[e.id,e])),Pe=Ae.filter(e=>!e.hidden&&!e.run).sort((e,t)=>t.href.length-e.href.length);function Fe(e){return/^\/posts\/[^/]+\/$/.test(e)?Ne.reader:/^\/(tags|categories)\//.test(e)?Ne.posts:Pe.find(t=>e.startsWith(t.href))}var Ie={title:`一夔的小窝`,author:`龙山`,description:`龙山的个人博客：周记、课程笔记、照片和喜欢的歌。`,url:`https://blog.maequeen.top`,ogImage:`https://blog.maequeen.top/nest.jpg`},Le=[`finder`,`apps`,`posts`,`reader`,`photos`,`music`,`showcase`,`guestbook`,`about`,`calendar`,`weather`,`todo`,`browser`,`settings`,`calculator`,`terminal`,`dig`,`flip`,`trash`,`trash-full`,`folder`,`doc-md`,`doc-pdf`],Re={md:`doc-md`,pdf:`doc-pdf`},ze=e=>e===`showcase`?`/icons/cabinet.svg`:`/icons/${Re[e]??e}.webp`,Be=e=>`<img class="app-icon" src="${ze(e)}" alt="" width="256" height="256" decoding="async" draggable="false">`,Ve=`日一二三四五六`,He=new Date,Ue=`<span class="cal-icon">${Be(`calendar`)}<b class="cal-week">周${Ve[He.getDay()]}</b><i class="cal-day">${He.getDate()}</i></span>`,We=Object.fromEntries([...Le.map(e=>[e,e===`calendar`?Ue:Be(e)]),...Object.keys(Re).map(e=>[e,Be(e)])]),Ge=`<img src="/nest.jpg" alt="equeen’s Nest" width="700" height="700" draggable="false">`,Ke=matchMedia(`(prefers-reduced-motion: reduce)`),qe=getComputedStyle(document.documentElement),Je=e=>qe.getPropertyValue(e).trim(),Ye=e=>{let t=Je(e);return t.endsWith(`ms`)?parseFloat(t):parseFloat(t)*1e3||0},Xe={get mac(){return Je(`--ease-mac`)},get out(){return Je(`--ease-out`)},get in(){return Je(`--ease-in`)},get spring(){return Je(`--ease-spring`)}},U={get tick(){return Ye(`--t-tick`)},get fast(){return Ye(`--t-fast`)},get mid(){return Ye(`--t-mid`)},get zoom(){return Ye(`--t-zoom`)},get genie(){return Ye(`--t-genie`)},get slow(){return Ye(`--t-slow`)},get reveal(){return Ye(`--t-reveal`)}},Ze=class{x;v=0;target;k;c;constructor(e,t=520,n=1){this.x=this.target=e,this.k=t,this.c=2*n*Math.sqrt(t)}step(e){for(let t=e;t>0;t-=.004){let e=Math.min(.004,t);this.v+=(this.k*(this.target-this.x)-this.c*this.v)*e,this.x+=this.v*e}}get settled(){return Math.abs(this.target-this.x)<5e-4&&Math.abs(this.v)<.005}snap(){this.x=this.target,this.v=0}};function Qe(e,t,n,r={}){let i=r.base??e.getBoundingClientRect(),a=e=>{let t=e.width/i.width,n=e.height/i.height;return`translate(${e.left-i.left}px, ${e.top-i.top}px) scale(${t}, ${n})`},[o,s]=r.fade??[1,1],c=(e,r,i,o)=>{let s=t.width+(n.width-t.width)*i,c=t.height+(n.height-t.height)*o,l=t.left+t.width/2+(n.left+n.width/2-t.left-t.width/2)*e,u=t.top+t.height/2+(n.top+n.height/2-t.top-t.height/2)*r;return a(new DOMRect(l-s/2,u-c/2,s,c))};return e.animate([{transformOrigin:`0 0`,transform:a(t),opacity:o,offset:0},{transformOrigin:`0 0`,transform:c(.23,.12,.32,.21),opacity:o,offset:.27},{transformOrigin:`0 0`,transform:c(.74,.56,.82,.64),opacity:o,offset:.68},{transformOrigin:`0 0`,transform:c(.96,.89,.97,.92),opacity:o*.86,offset:.91},{transformOrigin:`0 0`,transform:a(n),opacity:s,offset:1}],{duration:r.duration??U.genie,easing:r.easing??Xe.mac,fill:`both`})}var $e=document.documentElement,et=.62,tt=2.9,nt=44,rt=12;function it(e){return[...document.querySelectorAll(`[data-dock-app="${e}"] :is(.dock__icon, .phone-dock__icon)`)].map(e=>e.getBoundingClientRect()).find(e=>e.width>0)??null}function at(){let e=document.querySelector(`[data-dock]`);if(!e)return;let t=matchMedia(`(min-width: 761px)`),n=[...e.querySelectorAll(`.dock__app`)],r=n.map(()=>new Ze(1,620,1)),i=document.querySelector(`[data-deck]`),a=()=>(i?.getBoundingClientRect().right??0)+rt,o=()=>{if($e.style.removeProperty(`--dock-icon`),$e.removeAttribute(`data-deck-up`),!t.matches)return;let r=n[0]?.offsetHeight||54,i=e.getBoundingClientRect().width,o=i-n.length*r,s=a(),c=innerWidth-2*s;if(i<=c)return;let l=Math.floor((c-o)/n.length);if(l>=nt)$e.style.setProperty(`--dock-icon`,`${l}px`);else{$e.setAttribute(`data-deck-up`,``);let e=Math.floor((innerWidth-24-o)/n.length);e<r&&$e.style.setProperty(`--dock-icon`,`${Math.max(30,e)}px`)}},s=[],c=0,l=54,u=0,d=()=>{let e=r.reduce((e,t)=>e+Math.max(0,t.x-1)*l,0),t=e>u?u/e:1;n.forEach((e,n)=>e.style.setProperty(`--s`,(1+(r[n].x-1)*t).toFixed(4)))},f=()=>{if(!t.matches){o();return}n.forEach(e=>e.style.setProperty(`--s`,`1`)),o(),c=e.getBoundingClientRect().width,l=n[0]?.offsetHeight||54,s=n.map(e=>e.offsetLeft+e.offsetWidth/2);let r=$e.hasAttribute(`data-deck-up`)?rt:a();u=Math.max(0,innerWidth-2*r-c),d()};f(),addEventListener(`resize`,f),V.subscribe(()=>requestAnimationFrame(f));let p=null,m=()=>{let e=$e.hasAttribute(`data-no-magnify`)||Ke.matches,t=innerWidth/2-c/2,n=l*tt;r.forEach((r,i)=>{if(p===null||e)return void(r.target=1);let a=Math.abs(p-(t+s[i]));r.target=a<n?1+et*(Math.cos(a/n*Math.PI)+1)/2:1})},h=0,g=0,_=e=>{let t=Math.min(.05,(e-g)/1e3||.016);g=e;let n=!1;r.forEach(e=>{e.step(t),e.settled?e.snap():n=!0}),d(),h=n?requestAnimationFrame(_):0},v=()=>{m(),h||=(g=performance.now(),requestAnimationFrame(_))};e.addEventListener(`pointermove`,e=>{t.matches&&e.pointerType===`mouse`&&(p=e.clientX,v())}),e.addEventListener(`pointerleave`,()=>{p=null,v()}),t.addEventListener(`change`,()=>{p=null,f(),v()})}var ot=m(null),st=m([]);function ct(){return[...document.querySelectorAll(`[data-windows] .win:not(.is-closing)`)].map(e=>({key:e.dataset.winKey,title:e.dataset.title??``,app:e.dataset.app,front:e.classList.contains(`is-front`),min:e.classList.contains(`is-min`)}))}addEventListener(`wm:focus`,e=>{let t=e.detail;ot.set(Ae.find(e=>e.id===t?.dataset.app)??null),st.set(ct())});var lt=m(null),ut=e=>lt.set(c(lt)===e?null:e),W=()=>lt.set(null),dt=m(null);function ft(e,t){e.preventDefault(),W(),dt.set({x:e.clientX,y:e.clientY,items:t})}var pt=document.documentElement;lt.subscribe(e=>e?pt.setAttribute(`data-panel`,e):pt.removeAttribute(`data-panel`)),ot.subscribe(e=>pt.toggleAttribute(`data-app-front`,!!e));var mt=m(null),ht=m({record:null,playing:!1});addEventListener(`player:change`,e=>ht.set(e.detail));var gt=document.querySelector(`[data-windows]`),_t=matchMedia(`(max-width: 760px)`),vt=30,yt=344,bt=112,xt=30,St=10,Ct=null,wt=()=>[...gt.querySelectorAll(`.win:not(.is-closing)`)],Tt=e=>wt().find(t=>t.dataset.winKey===e),Et=()=>wt().filter(e=>!e.classList.contains(`is-min`)),Dt=()=>Et().sort((e,t)=>Number(t.style.zIndex||0)-Number(e.style.zIndex||0))[0]??null;function Ot(e){return!!(e.origin!==location.origin||/\.[a-z0-9]+$/i.test(e.pathname))}function kt(e,t=Et().length-1){if(_t.matches){e.dataset.placed=``;return}let n=getComputedStyle(e),r=innerWidth,i=gt.clientHeight,a=document.documentElement.hasAttribute(`data-no-widgets`)?0:yt,[o,s]=r>=1280&&!e.classList.contains(`reader-win`)?[a,r-bt]:[0,r],c=Math.min(parseFloat(n.getPropertyValue(`--w`))||900,s-o-24,r-40),l=Math.min(parseFloat(n.getPropertyValue(`--h`))||640,i-20),u=Math.max(0,t)%6*xt,d=Math.max(10,Math.min(r-c-10,Math.round(o+(s-o-c)/2+u))),f=Math.max(10,Math.min(i-l-10,Math.round((i-l)/2+u)));Object.assign(e.style,{left:`${d}px`,top:`${f}px`,width:`${c}px`,height:`${l}px`}),e.dataset.placed=``}function At(e,t={}){for(let t of wt())t.classList.toggle(`is-front`,t===e);let n=t.history??`replace`;if(e){e.style.zIndex=String(++St);let t=e.dataset.winKey;n!==`none`&&location.pathname!==t&&history[n===`push`?`pushState`:`replaceState`](null,``,t),document.title=`${e.dataset.title} · ${Ie.title}`}else n!==`none`&&location.pathname!==`/`&&history.replaceState(null,``,`/`),document.title=Ie.title;jt(),window.dispatchEvent(new CustomEvent(`wm:focus`,{detail:e}))}function jt(){let e=new Set(wt().map(e=>e.dataset.app));document.querySelectorAll(`[data-dock-app]`).forEach(t=>t.classList.toggle(`is-running`,e.has(t.dataset.dockApp)))}var Mt=e=>e.querySelector(`script[type="module"][src*="/_astro/"]`)?.getAttribute(`src`)??``,Nt=Mt(document);async function Pt(e,t){let n=await fetch(e,{signal:t,headers:{Accept:`text/html`}});if(!n.ok)throw Error(`窗口请求失败 ${n.status}`);let r=new DOMParser().parseFromString(await n.text(),`text/html`);if(Mt(r)!==Nt)return null;let i=r.querySelector(`[data-windows] .win`);return i?document.importNode(i,!0):null}var Ft=new Map,It=document.querySelector(`[data-reading-load]`),Lt,Rt;function zt(){let e=navigator.connection;!_t.matches||Dt()||e?.saveData||e?.effectiveType?.includes(`2g`)||(Lt=Pt(`/posts/`,AbortSignal.timeout(8e3)).catch(()=>null))}function Bt(){Rt?.abort(),Rt=void 0,It.close()}function Vt(e,t){Bt();let n=Rt=new AbortController;It.querySelector(`h2`).textContent=H.find(t=>e===`/posts/${t.slug}/`)?.title??`文章`,It.querySelector(`p`).textContent=`正在载入…`;let r=It.querySelector(`[data-retry]`);return r.hidden=!0,r.onclick=t,It.showModal(),n}It.querySelector(`[data-cancel]`).addEventListener(`click`,Bt),It.addEventListener(`cancel`,Bt);async function Ht(e,t={}){let n=new URL(e,location.href),r=n.pathname,i=Fe(r);if(i?.browse&&r===i.href)return mt.set(i.browse),Ht(`/browser/`,t);let a=Tt(r);if(a){a.classList.contains(`is-min`)&&Xt(a),At(a,{history:t.history??`push`}),Wt(a,n.hash);return}if(Ft.has(r)&&!(_t.matches&&r.startsWith(`/posts/`)))return Ft.get(r);It.open&&Bt(),Gt(Fe(r)?.id);let o=(async()=>{let i=null,a=Dt(),o=document.createElement(`div`);o.className=`win__loading`;let s=_t.matches&&r.startsWith(`/posts/`),c=s?Vt(r,()=>void Ht(e,t)):void 0,l=c&&window.setTimeout(()=>c.abort(`timeout`),12e3);c||a?.append(o);try{if(r===`/posts/`&&Lt){let e=Lt;Lt=void 0,i=await e}if(c?.signal.aborted)return;i??=await Pt(r,c?.signal)}catch{if(c){if(c!==Rt)return;It.querySelector(`p`).textContent=`暂时无法载入，请检查网络后重试。`,It.querySelector(`[data-retry]`).hidden=!1;return}}finally{window.clearTimeout(l),o.remove()}if(c?.signal.aborted)return;if(c&&Bt(),!i){location.href=n.href;return}i.classList.remove(`is-front`),rn(i);let u=t.replace;u&&u.isConnected&&!_t.matches?Ut(u,i):(gt.append(i),kt(i),s||Zt(i)),At(i,{history:t.history??`push`}),Wt(i,n.hash)})();Ft.set(r,o);try{await o}finally{Ft.get(r)===o&&Ft.delete(r)}}function Ut(e,t){let{left:n,top:r,width:i,height:a,zIndex:o}=e.style;Object.assign(t.style,{left:n,top:r,width:i,height:a,zIndex:o}),t.classList.toggle(`is-max`,e.classList.contains(`is-max`)),t.dataset.placed=``,t.dataset.winReplaced=``,e.replaceWith(t),t.querySelector(`.win__body`)?.animate([{opacity:0,transform:`translateY(10px)`},{opacity:1,transform:`none`}],{duration:U.mid,easing:Xe.out})}function Wt(e,t){t&&e.querySelector(decodeURIComponent(t))?.scrollIntoView({behavior:`smooth`,block:`start`})}function Gt(e){if(!e)return;let t=document.querySelector(`[data-dock-app="${e}"]`);t&&(t.classList.remove(`is-bouncing`),t.offsetWidth,t.classList.add(`is-bouncing`))}var Kt=new WeakMap;function qt(e,t=!1){let n=Kt.get(e);if(n){n.playbackRate<0!==t&&n.reverse();return}if(!U.genie)return;let r=e.getBoundingClientRect(),i=it(e.dataset.app??``)??new DOMRect(innerWidth/2-20,innerHeight-50,40,40);if(!r.width||!r.height)return;e.style.visibility=`visible`;let a=Qe(e,r,i,{base:r,fade:[1,0]});Kt.set(e,a),t&&(a.currentTime=U.genie,a.reverse());function o(){Kt.get(e)===a&&(Kt.delete(e),e.style.visibility=``,a.cancel())}a.onfinish=o,a.oncancel=o}function Jt(e,t={}){e.classList.contains(`is-closing`)||(e.classList.add(`is-closing`),Kt.get(e)?.cancel(),(_t.matches?en(e,t.home||Et().length===0):e.animate([{opacity:1,transform:`scale(1)`},{opacity:.86,transform:`translateY(3px) scale(.97)`,offset:.33},{opacity:0,transform:`translateY(15px) scale(.86)`}],{duration:U.mid,easing:Xe.in,fill:`forwards`})).finished.then(()=>e.remove(),()=>e.remove()),At(Dt(),{history:t.history??`replace`}))}function Yt(e){e.classList.contains(`is-min`)||e.classList.contains(`is-closing`)||(qt(e),e.classList.add(`is-min`),e.classList.remove(`is-front`),e.inert=!0,At(Dt()))}function Xt(e){e.classList.remove(`is-min`),e.inert=!1,qt(e,!0)}function Zt(e){if(_t.matches)return $t(e);e.animate([{opacity:0,transform:`scale(0.94)`},{opacity:1,transform:`scale(1)`}],{duration:U.mid,easing:Xe.out})}var Qt=(e,t)=>Number(t.style.zIndex||0)-Number(e.style.zIndex||0);function $t(e){let t=Et().filter(t=>t!==e).sort(Qt)[0];if(t){t.classList.add(`is-under`),e.animate([{transform:`translateX(100%)`},{transform:`none`}],{duration:U.slow,easing:Xe.out}).finished.finally(()=>t.classList.remove(`is-under`));return}let{x:n,y:r}=Ct??{x:innerWidth/2,y:innerHeight/2};e.dataset.origin=`${n},${r}`;let i=`${n}px ${r}px`;e.animate([{transformOrigin:i,transform:`scale(0.14)`,opacity:0,borderRadius:`48px`},{transformOrigin:i,opacity:1,offset:.3},{transformOrigin:i,transform:`none`,opacity:1,borderRadius:`0`}],{duration:U.slow,easing:Xe.out})}function en(e,t){if(!t)return e.animate([{transform:`none`},{transform:`translateX(100%)`}],{duration:U.mid,easing:Xe.in,fill:`forwards`});let[n,r]=(e.dataset.origin??`${innerWidth/2},${innerHeight/2}`).split(`,`).map(Number),i=`${n}px ${r}px`;return e.animate([{transformOrigin:i,transform:`none`,opacity:1,borderRadius:`0`},{transformOrigin:i,opacity:1,offset:.6},{transformOrigin:i,transform:`scale(0.14)`,opacity:0,borderRadius:`48px`}],{duration:U.mid,easing:Xe.in,fill:`forwards`})}function tn(e){_t.matches||(e.classList.add(`is-zooming`),e.classList.toggle(`is-max`),clearTimeout(Number(e.dataset.zoomTimer)),e.dataset.zoomTimer=String(setTimeout(()=>e.classList.remove(`is-zooming`),U.zoom+40)))}var nn=[`n`,`s`,`e`,`w`,`ne`,`nw`,`se`,`sw`];function rn(e){if(!e.querySelector(`.win__edge`)){e.querySelector(`.win__resize`)?.remove();for(let t of nn){let n=document.createElement(`div`);n.className=`win__edge`,n.dataset.resize=t,n.setAttribute(`aria-hidden`,`true`),e.append(n)}}}function an(e={}){for(let e of wt())Jt(e,{history:`none`,home:!0});At(null,{history:e.history??`replace`})}function on(){Et().sort((e,t)=>Number(e.style.zIndex)-Number(t.style.zIndex)).forEach((e,t)=>{e.classList.remove(`is-max`),kt(e,t)})}var sn=380,cn=260;function ln(e,t,n){if(_t.matches||e.button!==0||!e.isPrimary)return;let r={x:e.clientX,y:e.clientY,l:t.offsetLeft,t:t.offsetTop,w:t.offsetWidth,h:t.offsetHeight},i=t,a=!1;function o(){if(a=!0,i.hasPointerCapture(e.pointerId)===!1&&i.setPointerCapture(e.pointerId),t.classList.add(`is-dragging`),n===`move`&&t.classList.contains(`is-max`)){let n=(e.clientX-t.getBoundingClientRect().left)/r.w;t.classList.remove(`is-max`,`is-zooming`),r.w=t.offsetWidth,r.h=t.offsetHeight,r.l=e.clientX-r.w*n,r.t=0}}let s=0,c=null,l=()=>{if(s=0,!c)return;let e=c.clientX-r.x,i=c.clientY-r.y,a=t.style;if(n===`move`)a.left=`${Math.min(innerWidth-90,Math.max(90-r.w,r.l+e))}px`,a.top=`${Math.min(innerHeight-vt-50,Math.max(0,r.t+i))}px`;else{if(n.includes(`e`)&&(a.width=`${Math.max(sn,r.w+e)}px`),n.includes(`s`)&&(a.height=`${Math.max(cn,r.h+i)}px`),n.includes(`w`)){let t=Math.max(sn,r.w-e);a.width=`${t}px`,a.left=`${r.l+r.w-t}px`}if(n.includes(`n`)){let e=Math.max(cn,r.h-i),t=Math.max(0,r.t+r.h-e);a.height=`${r.t+r.h-t}px`,a.top=`${t}px`}}},u=new AbortController,d=t=>{if(t.pointerId===e.pointerId){if(!a){if(Math.hypot(t.clientX-r.x,t.clientY-r.y)<4)return;o()}c=t,s||=requestAnimationFrame(l)}},f=n=>{n.pointerId===e.pointerId&&(s&&(cancelAnimationFrame(s),l()),t.classList.remove(`is-dragging`),u.abort())},p={signal:u.signal};window.addEventListener(`pointermove`,d,p),window.addEventListener(`pointerup`,f,p),window.addEventListener(`pointercancel`,f,p)}function un(e){let t=e.target,n=t.closest(`[data-win-action]`);if(n){e.preventDefault();let t=n.closest(`.win`),r=n.dataset.winAction;r===`close`&&t?Jt(t):r===`min`&&t?Yt(t):r===`max`&&t?tn(t):r===`close-all`?an():r===`tile`&&on();return}let r=t.closest(`a[href]`);if(!r||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||r.target===`_blank`||r.hasAttribute(`download`)||r.closest(`iframe`))return;let i=new URL(r.href,location.href);Ot(i)||i.pathname===location.pathname&&i.hash&&r.closest(`.win`)||(e.preventDefault(),i.pathname===`/`?an():Ht(i.href,{replace:r.hasAttribute(`data-win-replace`)?r.closest(`.win`):null}))}function dn(){document.addEventListener(`click`,un),gt.addEventListener(`pointerdown`,e=>{let t=e.target,n=t.closest(`.win`);if(!n)return;n.classList.contains(`is-front`)||At(n);let r=t.closest(`[data-resize]`);r?ln(e,n,r.dataset.resize||`se`):t.closest(`[data-drag]`)&&!t.closest(`button, a, input`)&&ln(e,n,`move`)}),gt.addEventListener(`dblclick`,e=>{let t=e.target.closest(`[data-drag]`)?.closest(`.win`);t&&!e.target.closest(`button, a, input, select, textarea, [contenteditable]`)&&tn(t)}),document.addEventListener(`pointerdown`,e=>Ct={x:e.clientX,y:e.clientY},{capture:!0,passive:!0}),addEventListener(`popstate`,()=>{if(It.open&&Bt(),location.pathname===`/`)an({history:`none`});else if(_t.matches&&Tt(location.pathname)&&Dt()!==Tt(location.pathname)){let e=Tt(location.pathname);for(let t of Et().filter(t=>Qt(t,e)<0))Jt(t,{history:`none`});At(e,{history:`none`})}else{let e=Dt();Ht(location.href,{history:`none`,replace:e&&`winReplaced`in e.dataset?e:null})}}),new ResizeObserver(()=>{_t.matches||wt().forEach((e,t)=>{e.classList.contains(`is-max`)||(!e.style.width||e.offsetTop+e.offsetHeight>gt.clientHeight||e.offsetLeft+e.offsetWidth>gt.clientWidth)&&kt(e,t)})}).observe(gt);let e=wt();e.forEach((e,t)=>{rn(e),kt(e,t)}),At(e.at(-1)??null,{history:`none`})}var G={open:Ht,close:Jt,focus:At,minimize:Yt,restore:Xt,toggleMax:tn,tile:on,closeAll:an,front:Dt,prepare:rn},fn=[`顺序播放`,`随机播放`,`单曲循环`];function pn(e,t=Math.random){let n=e.slice(),r=n.slice(),i=fn[0],a=new Set(e);function o(e,a){if(i=e,r=n.slice(),i===`随机播放`){for(let e=r.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[r[e],r[n]]=[r[n],r[e]]}let e=a?r.indexOf(a):-1;e>0&&([r[0],r[e]]=[r[e],r[0]])}}function s(e,t,i){let s=[...new Set(e.filter(e=>a.has(e)))];if(s.length)return n=s,o(t,i),i&&n.includes(i)?i:r[0]}function c(e,t,n=!1){if(!e||!r.includes(e))return t===1?r[0]:r.at(-1);if(n&&i===`单曲循环`)return e;let a=r.indexOf(e)+t;if(a===r.length){if(n&&i===`顺序播放`)return;i===`随机播放`&&r.length>1&&(o(i),r[0]===e&&([r[0],r[1]]=[r[1],r[0]]))}return r[(a+r.length)%r.length]}return{step:c,select:s,arrange:o,includes:e=>n.includes(e),get mode(){return i},snapshot:()=>({scope:n,order:r,mode:i}),restore(e,t){if(!e||!fn.includes(e.mode)||!Array.isArray(e.scope)||!Array.isArray(e.order))return;let o=e.scope.filter(e=>a.has(e)),s=e.order.filter(e=>o.includes(e));s.includes(t)&&new Set(s).size===o.length&&s.length===o.length&&(n=o,r=s,i=e.mode)}}}var mn=e=>[...e.querySelectorAll(`[data-track]`)],hn=e=>e?.dataset.ids?.split(` `).filter(Boolean)??[],gn=e=>e.normalize(`NFKC`).trim().toLowerCase().replaceAll(`專輯`,`专辑`).replaceAll(`樂`,`乐`).replaceAll(`愛`,`爱`).replaceAll(`夢`,`梦`).replaceAll(`與`,`与`).replace(/[’‘]/g,`'`),_n=(e,t,n)=>{let r=e.querySelector(t);r&&r.textContent!==n&&(r.textContent=n)};function vn(e){let t=e.closest(`[data-library]`);if(!t)return;let n=t.querySelector(`[data-group][aria-current=true]`),r=t.querySelector(`[data-grid]:not([hidden])`),i=n?hn(n):r?[...r.querySelectorAll(`[data-group]`)].flatMap(hn):mn(t).map(e=>e.dataset.track),a=new Set(mn(t).filter(e=>!e.hidden).map(e=>e.dataset.track));return i.filter(e=>a.has(e))}function yn(e,t,n,r=!0){let i=e.querySelector(`[data-library-search]`);r&&(i.value=``);let a=gn(i.value),o=!!n||t===`songs`||!!a;e.dataset.view=t;let s=hn(n),c=t===`albums`?n:void 0;e.toggleAttribute(`data-album`,!!c);let l=e.querySelector(`[data-album-art]`),u=e.querySelector(`[data-artist]`);l.hidden=u.hidden=!c,c&&(l.src=c.querySelector(`img`).dataset.local,u.textContent=c.querySelector(`small`).textContent);let d=[];for(let t of mn(e)){let e=t.dataset.track,r=(!n||s.includes(e))&&gn(t.dataset.words??``).includes(a);t.hidden=!r,r&&d.push(e),c&&r&&_n(t,`.track-number`,String(s.indexOf(e)+1))}e.querySelectorAll(`[data-group]`).forEach(e=>e.setAttribute(`aria-current`,String(e===n))),e.querySelectorAll(`[data-tab]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.tab===t))),e.querySelectorAll(`[data-grid]`).forEach(e=>e.hidden=o||e.dataset.grid!==t),e.querySelector(`[data-tracks]`).hidden=!o,e.querySelector(`[data-empty]`).hidden=!!d.length,e.querySelectorAll(`[data-start]`).forEach(e=>e.disabled=!d.length),e.querySelector(`[data-library-back]`).hidden=!n,_n(e,`[data-lib-title]`,n?.dataset.name??(a?`搜索结果`:e.querySelector(`[data-tab][aria-pressed=true]`)?.textContent??``));let f=e.querySelectorAll(`[data-grid="`+t+`"] [data-group]`).length;_n(e,`[data-count]`,o?d.length+` 首`:t===`artists`?f+` 位`:t===`lists`?f+` 个`:f+` 张`),e.querySelector(`[data-library-scroll]`).scrollTop=0}function bn(e,t,n){document.querySelectorAll(`[data-library]`).forEach(r=>{let i=r.querySelector(`[data-now]`);if(i.hidden=!e,!e)return;let a=i.querySelector(`img`);a.getAttribute(`src`)!==e.cover&&(a.src=e.cover),_n(i,`b`,e.title),_n(i,`small`,e.artist);let o=i.querySelector(`[data-mode]`);o.textContent!==n&&(o.textContent=n),o.title=`切换到`+fn[(fn.indexOf(n)+1)%fn.length];let s=i.querySelector(`[data-transport="toggle"]`);s.setAttribute(`aria-label`,t?`暂停`:`播放`),s.classList.toggle(`is-playing`,t);for(let n of mn(r)){let r=n.dataset.track===e.id;n.classList.toggle(`is-current`,r),n.querySelector(`button`)?.classList.toggle(`is-playing`,r&&t)}r.querySelectorAll(`[data-group]`).forEach(n=>n.classList.toggle(`is-live`,t&&hn(n).includes(e.id)))})}function xn(e){document.addEventListener(`click`,t=>{let n=t.target.closest(`button`),r=n?.closest(`[data-library]`);if(!n||!r)return;let i=r.dataset.view??`albums`;if(n.dataset.tab)yn(r,n.dataset.tab);else if(n.hasAttribute(`data-group`))yn(r,i,n),r.querySelector(`[data-library-back]`)?.focus({preventScroll:!0});else if(n.hasAttribute(`data-library-back`)){let e=r.querySelector(`[data-group][aria-current=true]`);yn(r,i),e?.focus({preventScroll:!0}),e?.scrollIntoView({block:`nearest`})}else n.dataset.start?e.start(vn(n)??[],n.dataset.start===`shuffle`?`随机播放`:`顺序播放`):n.hasAttribute(`data-mode`)?e.cycle():n.dataset.transport&&e.transport(n.dataset.transport)}),document.addEventListener(`input`,e=>{let t=e.target;if(!t.matches(`[data-library-search]`))return;let n=t.closest(`[data-library]`);yn(n,n.dataset.view,n.querySelector(`[data-group][aria-current=true]`)??void 0,!1)}),addEventListener(`wm:focus`,e.refresh)}var Sn=null;function Cn(e,t=5200){Sn?.remove();let n=document.createElement(`div`);n.className=`toast`,n.setAttribute(`role`,`status`),n.innerHTML=e,document.body.append(n),Sn=n,setTimeout(()=>n.remove(),t)}function wn(e,t){if(!t)return;let n=String(t);return e.find(e=>e.id===n||e.netease?.includes(n))}function Tn(e,t){return e?e.replace(/\/\d+x\d+bb\./,`/${t}x${t}bb.`):``}var En=JSON.parse(document.getElementById(`kui-records`)?.textContent||`[]`),K=new Audio;K.preload=`none`,K.crossOrigin=`anonymous`;var Dn=e=>document.querySelector(e),On=Dn(`[data-deck]`),q={toggle:Dn(`[data-deck-toggle]`),cover:Dn(`[data-deck-cover]`),art:Dn(`[data-deck-art]`),title:Dn(`[data-deck-title]`),artist:Dn(`[data-deck-artist]`),bar:Dn(`[data-deck-bar]`),seek:Dn(`[data-deck-seek]`),time:Dn(`[data-deck-time]`),full:Dn(`[data-deck-full]`),hint:Dn(`[data-deck-hint]`),eq:[...document.querySelectorAll(`[data-deck-eq] i`)],play:Dn(`[data-icon-play]`),pause:Dn(`[data-icon-pause]`)},kn=-1,An=En.map(e=>e.id),jn=pn(An),Mn=()=>bn(J(),qn(),jn.mode),Nn=`kui.deck`,Pn=`kui.volume`;K.volume=Number(localStorage.getItem(Pn)??.8);var Fn=null,In=null,Ln=null;function Rn(){if(In)return void In.resume();try{In=new AudioContext,Fn=In.createAnalyser(),Fn.fftSize=1024,Fn.smoothingTimeConstant=.6,Ln=new Uint8Array(Fn.frequencyBinCount),In.createMediaElementSource(K).connect(Fn),Fn.connect(In.destination)}catch{Fn=null}}var zn={bass:0,mid:0,high:0,energy:0},Bn=zn,Vn=-1;function Hn(e,t){let n=0;for(let r=e;r<t;r++)n+=Ln[r];return n/((t-e)*255)}function Un(){if(!Fn||!Ln||K.paused)return zn;let e=performance.now();if(e-Vn<8)return Bn;Fn.getByteFrequencyData(Ln);let t=In.sampleRate/Fn.fftSize,n=e=>Math.max(1,Math.round(e/t)),r=Hn(n(20),n(150)),i=Hn(n(150),n(2e3)),a=Hn(n(2e3),n(8e3));return Bn={bass:r,mid:i,high:a,energy:r*.5+i*.35+a*.15},Vn=e,Bn}var Wn=()=>{let e=Un();return Math.min(1,e.bass*.7+e.mid*.3)},Gn=0;function Kn(){if(!Fn||!Ln||K.paused){q.eq.forEach(e=>e.style.transform=``),Gn=0;return}let e=Un(),t=[e.bass,(e.bass+e.mid)/2,e.mid,e.high*1.6];q.eq.forEach((e,n)=>e.style.transform=`scaleY(${.18+Math.min(1,t[n])*.82})`),Gn=requestAnimationFrame(Kn)}var J=()=>En[kn]??null,qn=()=>!K.paused&&!K.ended,Jn=()=>K.duration?K.currentTime/K.duration:0,Yn=!1;function Xn(e){Yn=!1,kn=(e+En.length)%En.length,K.src=En[kn].preview,or()}async function Zn(e){if(e){let t=wn(En,e),n=t?En.indexOf(t):-1;if(n<0)return;jn.includes(En[n].id)||jn.select(An,jn.mode,En[n].id),n!==kn&&Xn(n)}else kn<0&&Xn(Math.max(0,An.indexOf(jn.snapshot().order[0])));Rn(),Yn=!0;let t=K.src;try{await K.play()}catch(e){if(e.name===`AbortError`||K.src!==t)return;e.name!==`NotAllowedError`&&Qn()||ir()}}function Qn(){let e=J();if(!e?.fallback||K.src!==e.preview)return!1;let t=K.currentTime;return K.src=e.fallback,t>0&&(K.currentTime=t),Yn&&Zn(),!0}function $n(){Yn=!1,K.pause()}function er(e){let t=e?wn(En,e):void 0;return t&&J()?.id!==t.id?Zn(t.id):qn()?$n():Zn()}function tr(e,t=!1){let n=jn.step(J()?.id,e,t);n?(n===J()?.id?K.currentTime=0:Xn(An.indexOf(n)),Zn()):(Yn=!1,or())}var nr=()=>tr(1),rr=()=>tr(-1);function ir(){let e=J();e&&($n(),Cn(`《${e.title}》暂时放不了。${e.link?`<a href="${e.link}" target="_blank" rel="noopener">去听完整版 ↗</a>`:``}`),or())}var ar=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;function or(){let e=J(),t=qn();On.classList.toggle(`is-playing`,t),q.play.toggleAttribute(`hidden`,t),q.pause.toggleAttribute(`hidden`,!t),e&&(q.title.textContent=e.title,q.artist.textContent=e.album?`${e.artist} · ${e.album}`:e.artist,q.cover.src=Tn(e.cover,100),q.cover.hidden=!1,q.art&&(q.art.src=Tn(e.cover,300),q.art.hidden=!1),q.full&&(q.full.hidden=!e.link,q.full.textContent=e.full?`来源 ↗`:`完整版 ↗`,e.link&&(q.full.href=e.link))),document.querySelectorAll(`[data-play-record]`).forEach(n=>{n.classList.toggle(`is-playing`,t&&!!e&&wn([e],n.dataset.playRecord)===e)}),lr(),Mn(),window.dispatchEvent(new CustomEvent(`player:change`,{detail:{record:e,playing:t}})),e&&`mediaSession`in navigator&&(navigator.mediaSession.metadata=new MediaMetadata({title:e.title,artist:e.artist,album:e.album,artwork:[{src:Tn(e.cover,512),sizes:`512x512`}]}))}function sr(){let e=J(),t=K.duration||(e?.full?e.duration:cr);q.bar.style.width=`${K.currentTime/t*100}%`,q.time.textContent=`${e?.full?``:`试听 `}${ar(K.currentTime)} / ${ar(t)}`,dr()}var cr=30;function lr(){let e=J(),t=qn();document.querySelectorAll(`[data-music]`).forEach(n=>{let r=!!e&&n.dataset.music===e.id;!r&&n.classList.contains(`is-current`)&&ur(n,0,Number(n.dataset.length)||cr,!1),n.classList.toggle(`is-current`,r),n.classList.toggle(`is-playing`,r&&t)}),dr()}function ur(e,t,n,r){e.querySelector(`[data-music-bar]`)?.style.setProperty(`transform`,`scaleX(${n?t/n:0})`);let i=e.querySelector(`[data-music-time]`);i&&(i.textContent=r?`${ar(t)} / ${ar(n)}`:`${n>cr?`整曲`:`试听`} ${ar(n)}`),e.querySelector(`[data-music-seek]`)?.setAttribute(`aria-valuemax`,String(Math.ceil(n))),e.querySelector(`[data-music-seek]`)?.setAttribute(`aria-valuenow`,String(Math.floor(t)))}function dr(){let e=J();e&&document.querySelectorAll(`[data-music="${CSS.escape(e.id)}"]`).forEach(t=>ur(t,K.currentTime,K.duration||(e.full?e.duration:cr),!0))}async function fr(e,t){J()?.id===e&&qn()||await Zn(e),K.duration&&(K.currentTime=Math.min(Math.max(t,0),.999)*K.duration)}function pr(){let e=(e,t)=>{let n=e.getBoundingClientRect();return(t-n.left)/n.width},t=e=>e.closest(`[data-music]`)?.dataset.music;document.addEventListener(`pointerdown`,n=>{let r=n.target.closest(`[data-music-seek]`),i=r&&t(r);if(!r||!i)return;n.preventDefault(),r.setPointerCapture(n.pointerId),fr(i,e(r,n.clientX));let a=t=>{K.duration&&J()?.id===i&&(K.currentTime=Math.min(Math.max(e(r,t.clientX),0),.999)*K.duration)},o=()=>{r.removeEventListener(`pointermove`,a),r.removeEventListener(`pointerup`,o),r.removeEventListener(`pointercancel`,o)};r.addEventListener(`pointermove`,a),r.addEventListener(`pointerup`,o),r.addEventListener(`pointercancel`,o)}),document.addEventListener(`keydown`,e=>{let n=e.target.closest?.(`[data-music-seek]`),r=n&&t(n);if(!r||e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let i=J()?.id===r,a=(i?K.duration:0)||Number(n?.closest(`[data-length]`)?.dataset.length)||cr;fr(r,((i?K.currentTime:0)+(e.key===`ArrowRight`?5:-5))/a)})}function mr(){let e=J();e&&localStorage.setItem(Nn,JSON.stringify({id:e.id,t:K.ended?0:Math.floor(K.currentTime),queue:jn.snapshot()}))}function hr(e){let t=wn(En,e?.dataset.bgm),n=!!t&&!qn()&&J()?.id!==t.id;q.hint.hidden=!n,On.classList.toggle(`has-hint`,n),n&&t&&(q.hint.innerHTML=`这篇的 BGM：<a href="#" data-play-record="${t.id}">《${t.title}》▶</a>`)}function gr(){let e=On.querySelector(`.deck__panel`),t=matchMedia(`(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`),n=()=>{for(let t of[`--tilt-x`,`--tilt-y`,`--lift`])e.style.removeProperty(t)};e.addEventListener(`pointermove`,r=>{if(!t.matches||r.buttons)return n();let i=On.getBoundingClientRect(),a=(r.clientX-i.left)/i.width-.5,o=(r.clientY-i.top-e.offsetTop)/e.offsetHeight-.5;e.style.setProperty(`--tilt-x`,-o*11+`deg`),e.style.setProperty(`--tilt-y`,a*13+`deg`),e.style.setProperty(`--lift`,`-4px`)}),e.addEventListener(`pointerleave`,n),e.addEventListener(`pointerdown`,n),t.addEventListener(`change`,n);let r=e=>{e.src.startsWith(`https://`)&&new URL(e.src).hostname.endsWith(`.mzstatic.com`)&&(e.src=ze(`music`))};document.addEventListener(`error`,({target:e})=>{e instanceof HTMLImageElement&&r(e)},!0);for(let e of document.images)e.complete&&!e.naturalWidth&&r(e);K.addEventListener(`play`,()=>{or(),Gn||=requestAnimationFrame(Kn)}),K.addEventListener(`pause`,()=>{or(),mr()}),K.addEventListener(`ended`,()=>tr(1,!0)),K.addEventListener(`error`,()=>{K.error&&K.src&&!Qn()&&Yn&&ir()}),K.addEventListener(`timeupdate`,sr),K.addEventListener(`durationchange`,sr),q.toggle.addEventListener(`click`,()=>{let e=On.classList.toggle(`is-open`);q.toggle.setAttribute(`aria-expanded`,String(e))}),On.addEventListener(`click`,e=>{let t=e.target.closest(`[data-deck]`);t&&{toggle:()=>er(),next:nr,prev:rr}[t.dataset.deck]?.()}),q.seek.addEventListener(`click`,e=>{let t=q.seek.getBoundingClientRect(),n=K.duration;n&&(K.currentTime=(e.clientX-t.left)/t.width*n)}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-play-record]`);if(!t)return;e.preventDefault();let n=t.dataset.playRecord;if(n&&n!==J()?.id){let e=vn(t);if(e)jn.select(e,jn.mode,n);else if(t.closest(`[data-music], [data-deck-hint]`)){let e=En.filter(e=>e.posts.length).map(e=>e.id);jn.select(e.includes(n)?e:An,jn.mode,n)}}er(n),q.hint.hidden=!0,On.classList.remove(`has-hint`)}),addEventListener(`wm:focus`,e=>{hr(e.detail),lr()}),xn({start(e,t){let n=jn.select(e,t);n&&(J()?.id===n&&(K.currentTime=0),Zn(n),Mn(),mr())},cycle(){jn.arrange(fn[(fn.indexOf(jn.mode)+1)%fn.length],J()?.id),Mn(),mr()},transport(e){e===`prev`?rr():e===`next`?nr():er()},refresh:Mn}),pr(),addEventListener(`pagehide`,mr),`mediaSession`in navigator&&(navigator.mediaSession.setActionHandler(`play`,()=>Zn()),navigator.mediaSession.setActionHandler(`pause`,$n),navigator.mediaSession.setActionHandler(`nexttrack`,nr),navigator.mediaSession.setActionHandler(`previoustrack`,rr));try{let e=JSON.parse(localStorage.getItem(Nn)||`null`),t=e?wn(En,e.id):void 0;t&&(jn.restore(e.queue,t.id),Xn(En.indexOf(t)),K.currentTime=e.t||0)}catch{}}var _r=()=>K.volume;function vr(e){K.volume=Math.min(1,Math.max(0,e)),localStorage.setItem(Pn,String(K.volume))}function yr(){On.classList.add(`is-open`),q.toggle.setAttribute(`aria-expanded`,`true`)}var br=()=>void Rn();(window.requestIdleCallback??(e=>setTimeout(e,1500)))(()=>{In||Rn()},{timeout:4e3});var Y={play:Zn,toggle:er,next:nr,prev:rr,current:J,isPlaying:qn,progress:Jn,level:Wn,bands:Un,records:En,volume:_r,setVolume:vr,reveal:yr,prepare:br},xr={open:()=>{},close:()=>{},toggle:()=>{},isOpen:()=>!1};function Sr(){let e=document.querySelector(`[data-spotlight]`),t=document.querySelector(`[data-spotlight-input]`),n=document.querySelector(`[data-spotlight-list]`),r=e.querySelector(`[data-spotlight-status]`),i,a=!1,o=[],s=0,c=async()=>{let e=Ae.filter(e=>!e.hidden).map(e=>({kind:`app`,title:e.name,sub:e.hint,href:e.href,text:`${e.name} ${e.hint}`,icon:e.icon}));try{let t=await fetch(`/search.json`);if(!t.ok)throw Error(`搜索索引不可用`);let n=await t.json();return[...e,...n]}catch{return a=!0,e}},l=()=>{r.textContent=a?`文章索引暂时无法加载，当前仅搜索应用。`:o.length?``:`没有匹配的文章、标签或应用`,r.hidden=!r.textContent,n.innerHTML=o.map((e,t)=>`<li><a href="${e.href}" role="option" aria-selected="${t===s}"><span class="ico">${We[e.icon]??``}</span><span><b>${e.title}</b><small>${e.sub}</small></span></a></li>`).join(``),n.querySelector(`[aria-selected="true"]`)?.scrollIntoView({block:`nearest`})},u=async()=>{let n=await(i??=c());if(e.hidden)return;let r=t.value.trim().toLowerCase();if(!r)return o=n.filter(e=>e.kind===`app`),s=0,l();let a=r.split(/\s+/);o=n.map(e=>{let t=e.title.toLowerCase(),n=e.text.toLowerCase();return a.every(e=>n.includes(e)||t.includes(e))?{e,score:(t.includes(r)?10:0)+(t.startsWith(r)?5:0)+(e.kind===`app`?3:e.kind===`tag`?1:2)}:null}).filter(Boolean).sort((e,t)=>t.score-e.score).slice(0,12).map(e=>e.e),s=0,l()},d=()=>{a&&(i=void 0,a=!1,o=[],n.replaceChildren(),r.hidden=!0),e.hidden=!1,t.value=``,u(),t.focus()},f=()=>{e.hidden=!0};Object.assign(xr,{open:d,close:f,toggle:()=>e.hidden?d():f(),isOpen:()=>!e.hidden}),e.addEventListener(`click`,t=>{t.target===e&&f()}),n.addEventListener(`click`,e=>{e.target.closest(`a`)&&f()}),t.addEventListener(`input`,u),t.addEventListener(`keydown`,e=>{e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),s=(s+(e.key===`ArrowDown`?1:-1)+o.length)%Math.max(1,o.length),l()):e.key===`Enter`&&o[s]&&(e.preventDefault(),f(),G.open(o[s].href))}),addEventListener(`keydown`,t=>t.key===`Escape`&&!e.hidden&&f())}function Cr(){let e=document.querySelector(`[data-lightbox]`),t=document.querySelector(`[data-lightbox-img]`),n=document.querySelector(`[data-lightbox-cap]`),r=e=>{let t=e.dataset.local;t&&/^\/(?:photos|artwork)\//.test(t)&&e.getAttribute(`src`)!==t&&(e.src=t)};document.addEventListener(`error`,({target:e})=>{e instanceof HTMLImageElement&&e.dataset.local&&r(e)},!0),document.querySelectorAll(`img[data-local]`).forEach(e=>{e.complete&&!e.naturalWidth&&r(e)});let i=0,a=null;function o(e){i+=e,t.style.rotate=i*90+`deg`,t.classList.toggle(`is-sideways`,i%2!=0)}let s=(r,s=``,c=``)=>{a=document.activeElement,i=0,o(0),t.alt=s,t.dataset.local=c,t.src=r,n.textContent=s,e.hidden=!1,e.querySelector(`[data-photo-close]`)?.focus({preventScroll:!0})},c=()=>{e.hidden=!0,t.removeAttribute(`src`),a?.focus({preventScroll:!0}),a=null};document.addEventListener(`click`,e=>{let t=e.target,r=t.closest(`[data-photo]`);if(r){e.preventDefault(),s(r.href,r.dataset.photoTitle,r.dataset.local);let t=document.createElement(`small`);t.textContent=r.dataset.photoNote??``,n.append(t)}else t instanceof HTMLImageElement&&t.closest(`.prose`)&&!t.closest(`a, .music-card`)&&s(t.dataset.full||t.currentSrc||t.src,t.alt)}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-photo-turn]`);t?o(Number(t.dataset.photoTurn)):c()}),document.addEventListener(`keydown`,t=>{if(!(e.hidden||t.altKey||t.metaKey||t.ctrlKey)){if(t.key===`Escape`)c();else if(t.key===`ArrowLeft`||t.key===`ArrowRight`)o(t.key===`ArrowLeft`?-1:1);else return;t.preventDefault(),t.stopPropagation()}},!0)}function wr(){let e=e=>`kui.view.${e}`,t=matchMedia(`(max-width: 760px)`),n=n=>{n.querySelectorAll(`[data-views]`).forEach(n=>{let r=t.matches&&n.dataset.phoneView?n.dataset.phoneView:n.dataset.defaultView??n.dataset.view,i=localStorage.getItem(e(n.dataset.views))??r;n.dataset.view=i,n.closest(`.win`)?.querySelectorAll(`button[data-view]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.view===i)))})};document.addEventListener(`click`,t=>{let r=t.target.closest(`button[data-view]`),i=r?.closest(`.win`)?.querySelector(`[data-views]`);r&&i&&(localStorage.setItem(e(i.dataset.views),r.dataset.view),n(r.closest(`.win`)))}),n(document),t.addEventListener(`change`,()=>n(document)),addEventListener(`wm:focus`,e=>{let t=e.detail;t&&n(t)}),document.addEventListener(`input`,e=>{let t=e.target;if(!t.matches(`[data-filter]`))return;let n=t.closest(`.win`);if(!n)return;let r=t.value.toLowerCase().split(/\s+/).filter(Boolean),i=0;n.querySelectorAll(`[data-filter-text]`).forEach(e=>{let t=e.dataset.filterText.toLowerCase();e.hidden=!r.every(e=>t.includes(e)),e.hidden||i++}),n.querySelectorAll(`[data-filter-group]`).forEach(e=>{e.hidden=!e.querySelector(`[data-filter-text]:not([hidden])`)});let a=n.querySelector(`.win__title small`);a&&(a.textContent=`${i} 篇`);let o=n.querySelector(`[data-filter-empty]`);o&&(o.hidden=i>0),n.querySelector(`.win__body`)?.scrollTo({top:0,behavior:`instant`})}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-filter-clear]`)?.closest(`.win`)?.querySelector(`[data-filter]`);t&&(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0})),t.focus())})}var Tr=`http://www.w3.org/2000/svg`,Er=`--glisse-filter`,Dr=.3,Or=36,kr=1.65,Ar=(e,t)=>{let n=document.createElementNS(Tr,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,String(r));return n},jr=Float32Array.from({length:256},(e,t)=>{let n=1-Math.max(.004,t/255),r=(1-n**4)**.25,i=Math.atan((n/r)**3),a=Math.asin(Math.sin(i)/1.5);return Math.tan(i-a)*(.6+r)}),Mr=Math.max(...jr);function Nr(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=i.getContext(`2d`);if(!a)return null;let o=a.createImageData(e,t),s=o.data,c=e/2,l=t/2;for(let i=0;i<t;i++){let t=i+.5-l,a=Math.abs(t)-l+n;for(let o=0;o<e;o++){let l=o+.5-c,u=Math.abs(l)-c+n,d=Math.hypot(Math.max(u,0),Math.max(a,0)),f=n-d-Math.min(Math.max(u,a),0),p=(i*e+o)*4;if(s[p+3]=255,f<=0||f>=r){s[p]=s[p+1]=128;continue}let m=u>0&&a>0,h=Math.sign(l)*(m?u/d:Number(u>a)),g=Math.sign(t)*(m?a/d:Number(u<=a)),_=jr[Math.round(f/r*255)]/Mr*Math.min(1,f);s[p]=128-127*_*h,s[p+1]=128-127*_*g}}return a.putImageData(o,0,0),i.toDataURL(`image/png`)}function Pr(e,t,n,r){let i=Math.min(t*Dr,n*Dr,Or),a=Nr(t,n,r,i);if(!a)return null;let o={x:0,y:0,width:t,height:n},s=Ar(`filter`,{...o,id:e,filterUnits:`userSpaceOnUse`,"color-interpolation-filters":`sRGB`});return s.append(Ar(`feImage`,{...o,href:a,preserveAspectRatio:`none`,result:`offsets`}),Ar(`feDisplacementMap`,{in:`SourceGraphic`,in2:`offsets`,scale:i*kr*2,xChannelSelector:`R`,yChannelSelector:`G`})),s}function Fr(){let e=matchMedia(`(min-width: 761px)`),t=matchMedia(`(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)`);if(!/(?:Chrome|Chromium)\/\d/.test(navigator.userAgent)||!CSS.supports(`backdrop-filter`,`url("#glisse")`))return;let n=Array.from(document.querySelectorAll(`[data-glisse]`));if(!n.length)return;let r=Ar(`svg`,{width:0,height:0,"aria-hidden":`true`,"data-glisse-definitions":``});r.classList.add(`sr-only`),document.body.append(r);let i=new Map,a=0,o=0,s=()=>e.matches&&!t.matches&&!Ke.matches;function c(e,t){e.style.setProperty(Er,`url("#${t.id}") var(--liquid-glisse-frost)`),e.setAttribute(`data-glisse-active`,``)}function l(){if(!document.hidden)for(let e of n){let t=i.get(e),n=e.offsetWidth,o=e.offsetHeight;if(!n||!o)continue;let s=Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius)||0,n/2,o/2),l=[n,o,s].join(`/`);if(t?.key===l){c(e,t.filter);continue}let u=Pr(`glisse-surface-${++a}`,n,o,s);u&&(r.append(u),c(e,u),t?.filter.remove(),i.set(e,{key:l,width:n,height:o,filter:u}))}}function u(){clearTimeout(o),o=window.setTimeout(l,U.fast)}let d=new ResizeObserver(e=>{for(let{target:t}of e){let e=t,n=i.get(e);n&&(n.width!==e.offsetWidth||n.height!==e.offsetHeight)&&e.style.setProperty(Er,`var(--liquid-glisse-frost)`)}u()});function f(){if(d.disconnect(),clearTimeout(o),s())n.forEach(e=>d.observe(e)),l();else{for(let[e,{filter:t}]of i)e.style.removeProperty(Er),e.removeAttribute(`data-glisse-active`),t.remove();i.clear()}}[e,t,Ke].forEach(e=>e.addEventListener(`change`,f)),document.addEventListener(`visibilitychange`,()=>{s()&&u()}),f()}var Ir=()=>Promise.all([z(()=>import(`./slim.nXnP830H.js`),__vite__mapDeps([0,1])),z(()=>Promise.resolve({}),__vite__mapDeps([2]))]).then(([e])=>e);async function Lr(){let e=document.querySelectorAll(`[data-waline-server]:not([data-mounted])`);if(!e.length)return;let{init:t}=await Ir();e.forEach(e=>{e.dataset.mounted=``,t({el:e,serverURL:e.dataset.walineServer,path:e.dataset.walinePath??location.pathname,lang:`zh-CN`,login:`disable`,meta:[`nick`,`mail`,`link`],requiredMeta:[`nick`],emoji:!1,search:!1,imageUploader:!1,locale:{placeholder:`说点什么吧。写个昵称就能发，不用登录。`}})})}function Rr(){Lr(),window.addEventListener(`wm:focus`,()=>Lr())}async function zr(e,t){return[]}var Br=`kui.reader.v2`,Vr={size:18,theme:`auto`,font:`hand`,...JSON.parse(localStorage.getItem(Br)||`{}`)};function Hr(e=document){e.querySelectorAll(`[data-reader]`).forEach(e=>{let t=e.closest(`.win__body`);t&&requestAnimationFrame(()=>Wr(t)),e.dataset.theme=Vr.theme,e.dataset.font=Vr.font,e.style.setProperty(`--read-size`,`${Vr.size}px`),e.closest(`.win`)?.setAttribute(`data-paper`,Vr.theme)}),e.querySelectorAll(`[data-reader-size-label]`).forEach(e=>e.textContent=String(Vr.size)),e.querySelectorAll(`[data-reader-theme]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.readerTheme===Vr.theme))),e.querySelectorAll(`[data-reader-font]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.readerFont===Vr.font)))}function Ur(){localStorage.setItem(Br,JSON.stringify(Vr)),Hr()}function Wr(e){let t=e.querySelector(`[data-reader-progress]`);if(!t)return;let n=e.scrollHeight-e.clientHeight;t.style.transform=`scaleX(${n>0?e.scrollTop/n:0})`;let r=e.closest(`.win`)?.querySelectorAll(`[data-toc-link]`);if(!r?.length)return;let i=e.getBoundingClientRect().top+90,a=r[0].dataset.tocLink;for(let t of r){let n=e.querySelector(`#${CSS.escape(t.dataset.tocLink)}`);n&&n.getBoundingClientRect().top<=i&&(a=t.dataset.tocLink)}n>0&&e.scrollTop>=n-2&&(a=r[r.length-1].dataset.tocLink);for(let e of r){let t=e.dataset.tocLink===a;if(t!==e.classList.contains(`is-on`)){if(e.classList.toggle(`is-on`,t),t){e.setAttribute(`aria-current`,`location`);let t=e.parentElement;(e.offsetTop<t.scrollTop||e.offsetTop+e.offsetHeight>t.scrollTop+t.clientHeight)&&(t.scrollTop=e.offsetTop-t.clientHeight/3)}else e.removeAttribute(`aria-current`)}}}function Gr(e,t,n=e){return(navigator.clipboard?.writeText(e)??Promise.reject()).then(()=>(Cn(t),!0),()=>(Cn(n),!1))}function Kr(e){let t=[...e.childNodes].find(e=>e.nodeType===Node.TEXT_NODE);t&&(t.textContent=`已复制`,e.classList.add(`is-done`),setTimeout(()=>{t.textContent=`复制`,e.classList.remove(`is-done`)},U.reveal*2))}function qr(e){e.naturalHeight&&e.closest(`.figure-row > *`)?.style.setProperty(`--ar`,(e.naturalWidth/e.naturalHeight).toFixed(3))}function Jr(e){if(!e.closest(`.prose`)||e.closest(`a, button, .music-card`)||e.hasAttribute(`data-local`))return;let t=document.createElement(`button`);t.type=`button`,t.className=`image-retry`,t.textContent=e.alt&&!e.closest(`figure`)?e.alt+` · 点按重试`:`图片未载入，点按重试`,t.onclick=()=>{let n=e.src;t.replaceWith(e),e.src=n},e.replaceWith(t)}function Yr(){Hr(),addEventListener(`wm:focus`,e=>{let t=e.detail;t&&Hr(t)});let e=e=>{document.querySelectorAll(`.reader-win [aria-expanded=true]`).forEach(t=>{if(t===e||!t.matches(`[data-reader-panel],[data-reader-toc]`))return;t.setAttribute(`aria-expanded`,`false`);let n=t.closest(`.win`)?.querySelector(`[data-reader-pop]`);t.matches(`[data-reader-panel]`)&&n&&(n.hidden=!0)})};document.addEventListener(`keydown`,t=>{if(t.key!==`Escape`)return;let n=document.querySelector(`.reader-win.is-front :is([data-reader-panel],[data-reader-toc])[aria-expanded=true]`);n&&(e(),n.focus(),t.stopPropagation())},!0),document.addEventListener(`click`,t=>{let n=t.target,r=n.closest(`.win`)?.querySelector(`[data-reader-pop]`),i=n.closest(`[data-reader-toc],[data-reader-panel]`);if(n.closest(`[data-reader-pop]`)||e(i),i?.matches(`[data-reader-toc]`)){i.setAttribute(`aria-expanded`,String(i.getAttribute(`aria-expanded`)!==`true`));return}if(n.closest(`[data-reader-panel]`)&&r){r.hidden=!r.hidden,n.closest(`[data-reader-panel]`).setAttribute(`aria-expanded`,String(!r.hidden));return}let a=n.closest(`[data-reader-size]`);if(a)return Vr.size=Math.min(23,Math.max(15,Vr.size+Number(a.dataset.readerSize))),Ur();let o=n.closest(`[data-reader-theme]`);if(o)return Vr.theme=o.dataset.readerTheme,Ur();let s=n.closest(`[data-reader-font]`);if(s)return Vr.font=s.dataset.readerFont,Ur();if(n.closest(`[data-copy-link]`)){Gr(location.href,`链接已复制`);return}let c=n.closest(`[data-copy-code]`);if(c){Gr(c.closest(`figure`)?.querySelector(`pre`)?.innerText??``,`代码已复制`,`浏览器没给剪贴板权限，请手动选中复制`).then(e=>e&&Kr(c));return}let l=n.closest(`[data-copy-anchor]`);if(l){let e=l.parentElement,t=e.closest(`.win`)?.dataset.winKey??location.pathname;Gr(new URL(`${t}#${e.id}`,location.origin).href,`本节链接已复制`),e.scrollIntoView({behavior:`smooth`,block:`start`});return}let u=n.closest(`[data-toc-link]`);u&&(t.preventDefault(),u.closest(`.win`)?.querySelector(`#${CSS.escape(u.dataset.tocLink)}`)?.scrollIntoView({behavior:`smooth`,block:`start`}))},!0),document.addEventListener(`error`,({target:e})=>{e instanceof HTMLImageElement&&Jr(e)},!0),document.querySelectorAll(`.prose img`).forEach(e=>{e.complete&&!e.naturalWidth&&Jr(e)}),document.addEventListener(`load`,e=>e.target instanceof HTMLImageElement&&qr(e.target),!0),document.querySelectorAll(`.figure-row img`).forEach(e=>e.complete&&qr(e)),document.addEventListener(`scroll`,e=>{let t=e.target;t instanceof HTMLElement&&t.classList.contains(`win__body`)&&Wr(t)},{capture:!0,passive:!0})}var Xr=matchMedia(`(max-width: 760px)`),Zr=36,Qr=48;function $r(e,t,n){let r=null;e.addEventListener(`touchstart`,e=>{let n=e.touches[0];r=Xr.matches&&e.touches.length===1&&n&&t(n)?n:null},{passive:!0}),e.addEventListener(`touchmove`,e=>{let t=e.touches[0];r&&t&&n(t.clientY-r.clientY,r)&&(r=null)},{passive:!0}),e.addEventListener(`touchend`,()=>r=null,{passive:!0})}function ei(){let e=document.querySelector(`[data-home-pages]`),t=document.querySelector(`[data-home]`),n=document.querySelector(`[data-home-bar]`),r=()=>{Xr.matches&&e&&t&&e.scrollTo({left:t.offsetLeft,behavior:`instant`})};r(),Xr.addEventListener(`change`,r),$r(document,e=>e.clientY<Qr,(e,t)=>e<Zr?!1:(lt.set(t.clientX<innerWidth/2?`notification-center`:`control-center`),!0)),n&&$r(n,()=>!0,e=>e>-36?!1:(G.closeAll(),!0))}var ti=`kui.world.slow`,ni=()=>c(V).world,ri=()=>sessionStorage.setItem(ti,`1`),ii=()=>sessionStorage.removeItem(ti),ai;function oi(){if(ai!==void 0)return ai;try{let e=document.createElement(`canvas`).getContext(`webgl2`);return ai=!!e,e?.getExtension(`WEBGL_lose_context`)?.loseContext(),ai}catch{return!1}}function si(e=`desk`){let t=ni();if(t===`off`||e===`lake`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches||!oi())return!1;if(t===`on`)return!0;let n=navigator;return!(e===`desk`&&sessionStorage.getItem(ti)||matchMedia(`(prefers-reduced-motion: reduce)`).matches||e===`desk`&&matchMedia(`(max-width: 760px)`).matches||n.connection?.saveData||(n.hardwareConcurrency??4)<4||(n.deviceMemory??8)<4)}function ci(e){let t=document.documentElement,n=document.querySelector(`[data-lake]`),r=n.parentElement,i=document.querySelector(`[data-vista-dialog]`),a=document.querySelector(`[data-vista-open]`),o=i.querySelector(`[data-vista-light]`),s=document.querySelector(`[data-home-pages]`),c=document.querySelector(`[data-home]`),l,u=!1,d=!1,f,p=()=>f??t.dataset.daylight===`day`,m=()=>!e.matches&&!document.hidden&&!t.matches(`.booting,.locked`)&&(i.open||!G.front()),h=0,g=`.phone-dock__apps,.phone-dock__search,.home__feature .wg`;function _(){if(!l||!m())return;let e=document.querySelectorAll(i.open?`.lake-view__bar button`:g),t=Array.from(e,e=>{let{x:t,y:n,width:r,height:i}=e.getBoundingClientRect();return{x:t,y:n,width:r,height:i,radius:Math.min(i/2,parseFloat(getComputedStyle(e).borderTopLeftRadius))}});l.lenses(t)}function v(){l&&!h&&(h=requestAnimationFrame(()=>{h=0,_()}))}function y(){cancelAnimationFrame(h),h=0,n.classList.remove(`is-moving`),l?.dispose(),l=void 0,n.querySelector(`canvas`)?.remove()}function b(){if(v(),!l||i.open)return;let e=(s.scrollLeft-c.offsetLeft)/Math.max(1,innerWidth);l.pan(e*.035)}function x(){if(e.matches){i.open&&i.close(),y();return}if(!m()){l?.pause();return}let t=p();o.textContent=t?`看夜景`:`看日出`;let r=t?`day`:`night`,a=n.querySelector(`[data-when="${r}"]`);a.hasAttribute(`src`)||(a.src=a.dataset.wallSrc),a.naturalWidth||!n.dataset.light?n.dataset.light=r:n.dataset.light!==r&&a.decode().then(()=>{p()===t&&(n.dataset.light=r)}).catch(()=>{}),d||!si(`lake`)?y():l?(l.setDaylight(t),l.resize(),b(),l.run()):u||(u=!0,z(async()=>{let{createPhoneVista:e}=await import(`./phone-vista.C-iO2ASK.js`).then(e=>e.n);return{createPhoneVista:e}},__vite__mapDeps([3,1,4,5])).then(({createPhoneVista:e})=>{if(!m()||!si(`lake`))return;let t=document.createElement(`canvas`);t.setAttribute(`aria-hidden`,`true`),n.append(t),t.addEventListener(`webglcontextlost`,()=>{d=!0,y()},{once:!0}),l=e(t,p()),l.bindGestures(()=>i.open),b(),l.run(),n.classList.add(`is-moving`)}).catch(()=>{d=!0,y()}).finally(()=>{u=!1}))}a.addEventListener(`click`,()=>{e.matches||i.open||(i.prepend(n),i.showModal(),l?.pan(0),x())}),i.addEventListener(`close`,()=>{r.prepend(n),f=void 0,x(),!e.matches&&!G.front()&&a.focus({preventScroll:!0})}),o.addEventListener(`click`,()=>{f=!p(),x()}),s.addEventListener(`scroll`,b,{passive:!0}),window.addEventListener(`resize`,()=>{l?.resize(),v()}),c.addEventListener(`scroll`,v,{passive:!0});let S=new ResizeObserver(v);for(let e of document.querySelectorAll(`.home__feature,.phone-dock,.lake-view__bar`))S.observe(e);return document.addEventListener(`pointerdown`,e=>{l&&e.target instanceof Element&&e.target.closest(g+`,.lake-view__bar button`)&&l.press(e.clientX,e.clientY)},{passive:!0}),window.addEventListener(`wm:focus`,x),window.addEventListener(`pageshow`,x),matchMedia(`(prefers-reduced-motion: reduce)`).addEventListener(`change`,x),document.addEventListener(`visibilitychange`,x),new MutationObserver(x).observe(t,{attributes:!0,attributeFilter:[`class`]}),x}var li=42,ui=250;function di(){let e=[],t=[],n=0,r=0,i=0,a=0;function o(){if(t.length<3)return 0;let e=[...t].sort((e,t)=>e-t),n=6e4/e[e.length>>1];for(;n<70;)n*=2;for(;n>180;)n/=2;return Math.round(n)}return{push(s,c=performance.now()){let l=e=>Math.max(0,e),u=l(s.bass-n)*.55+l(s.mid-r)*.85+l(s.high-i)*.48;if(n=s.bass,r=s.mid,i=s.high,e.push(u),e.length>li&&e.shift(),e.length<6)return null;let d=e.reduce((e,t)=>e+t,0)/e.length,f=Math.sqrt(e.reduce((e,t)=>e+(t-d)**2,0)/e.length);return s.energy<.012||u<d+Math.max(.006,f*1.18)||c-a<ui?null:(a&&(t.push(c-a),t.length>8&&t.shift()),a=c,{strength:Math.min(1,(u-d)/Math.max(.023,f*3)+.35),bpm:o()})},reset(){e.length=t.length=0,n=r=i=a=0}}}var fi=new Map(Ae.map(e=>[e.id,e])),pi=document.querySelector(`[data-wallpaper]`),mi=document.querySelector(`[data-world-canvas]`),hi=document.querySelector(`[data-world-labels]`),gi=document.documentElement,_i=8,vi=4,yi=[...ue];for(let e=0;e<Math.min(vi,yi.length);e++){let t=e+Math.floor(Math.random()*(yi.length-e));[yi[e],yi[t]]=[yi[t],yi[e]]}var bi={bass:0,mid:0,high:0,energy:0},X=null,xi=null,Si=!1,Ci=!1,wi=null,Ti={computer:{name:`笔记本电脑`,hint:`屏幕里还是这张桌子，点进去看看`},camera:{name:`相机`,hint:`调个皮，想给作者看看你的自拍（仅作者可见）`}},Ei=[{name:`阿团`,hint:`点我，我们跳给你看`},{name:`小墩`,hint:`放首歌，我就会摇`},{name:`豆豆`,hint:`别碰我的信封`},{name:`米粒`,hint:`我在等那杯茶凉`}],Di=e=>{let t=fi.get(e);return t?{name:t.landmark??t.name,hint:t.hint}:Ti[e]},Oi=e=>`/posts/${e}/`,ki=e=>e.replaceAll(`-`,`.`),Ai=matchMedia(`(min-width: 761px)`),ji,Mi=Array.from(pi.querySelectorAll(`[data-wall-src]`));function Ni(){if(ji?.(),!Ai.matches||gi.classList.contains(`locked`)||Ai.matches&&X)return;let e=Mi.find(e=>e.dataset.wallWide===(Ai.matches?`1`:`0`)&&e.dataset.when===gi.dataset.daylight);e&&!e.hasAttribute(`src`)&&(e.src=e.dataset.wallSrc)}var Pi=gi.dataset.daylight===`day`,Fi=e=>({id:e.id,title:e.title,artist:e.artist,cover:Tn(e.cover,600)});function Ii(){let e=new Set,t=t=>!e.has(t.cover)&&!!e.add(t.cover),n=Y.records.filter(e=>e.shelf===`now`&&t(e)),r=Y.records.filter(e=>e.shelf!==`now`&&t(e));return[...n,...r].slice(0,_i).map(Fi)}async function Li(){let e=await zr(`/guestbook/`,3);return e.length?{title:`留言簿`,notes:e.map(e=>({text:e.text,who:e.who,when:Number.isFinite(e.at)?ki(new Date(e.at).toISOString().slice(0,10)):void 0})),footer:`点信纸，也写一句 →`}:{title:`见字如面`,notes:[{text:`信箱还在装修，很快就能直接在这里留言。路过的朋友，先谢谢你拆开这封信。`,who:`一夔`},{text:`等不及的话，先写信到 my_ddup@163.com，我都会看。`,who:`一夔`}],footer:`点信纸，去留言簿 →`}}function Ri(e,t){let{asset:n,slot:r}=e;if(n===`deck`&&(e.part===`prev`||e.part===`toggle`||e.part===`next`))return{name:e.part===`prev`?`上一首`:e.part===`next`?`下一首`:Y.isPlaying()?`暂停`:`播放`,hint:Y.current()?.title??`唱片机`};if(n===`deck`)return{name:`黑胶唱机`,hint:t.detail()===`deck`?`按键切歌 · 点唱片暂停 · 点空白返回`:e.part===`vinyl`?`点唱片暂停或继续 · 点机身靠近`:`点机身靠近查看`};if(n===`camera`)return{name:`Nikon Z 6II`,hint:t.detail()===`camera`?`点相机拍照 · 点空白返回`:`点一下靠近看 · 再点拍照`};if(n===`island`)return e.part===`about`||e.part===`portal`?{name:`小窝`,hint:`点一下回到书桌`}:e.part===`town`?{name:`唱片上的小镇`,hint:`点一下靠近 · 拖动旋转`}:e.part===`street`?{name:`小镇街道`,hint:`拖动旋转 · 点建筑进入 · Esc 返回`}:{name:Di(e.id)?.name??`小镇`,hint:`点一下进入 · 拖动旋转`};if(n===`books`&&H[r])return{name:H[r].title,hint:`${ki(H[r].date)} · ${H[r].category} · 点一下抽出来读`};if(n===`notebook`&&H[0])return{name:`最近的文章 · ${H[0].title}`,hint:`${ki(H[0].date)} · 点一下直接打开`};if(n===`sleeves`){let e=Ii()[r];if(e)return{name:e.title,hint:`${e.artist} · 点一下放上唱机，也能拖到转盘上`}}if(n===`photos`){let t=yi[r];if(t)return e.held?{name:t.title,hint:`${[t.place,t.note].filter(Boolean).join(` · `)}${t.place||t.note?` · `:``}点照片或按 ← → 旋转 · 点空白挂回`}:{name:t.title,hint:`点一下取下来看`}}if(n===`lamp`)return{name:`台灯`,hint:t.lamp()?`点一下关灯`:`点一下开灯`};if(n===`resident`)return Ei[r]??Ei[0];if(n===`tea`){let e=t.cupLeft();return e?{name:`一杯咖啡`,hint:`还剩 ${e} 口 · 点一下喝一口`}:{name:`空杯子`,hint:`喝完了，明天再续一杯`}}return n===`mail`?e.held?{name:`留言簿`,hint:`点信纸写一句 · 点别处折回信封`}:{name:`一封信`,hint:`点一下拆开，看看大家的留言`}:Di(e.id)}function zi(e,t){if(e===`computer`||e===`portal`)return;if(e===`camera`)return void lt.set(`selfie`);if(t?.asset===`books`&&H[t.slot])return void G.open(Oi(H[t.slot].slug));if(t?.asset===`notebook`&&H[0])return void G.open(Oi(H[0].slug));let n=fi.get(e);n&&G.open(n.href)}async function Bi(e={}){if(X)return!0;if(Si)return!1;if(!Ai.matches||!si())return Ni(),!1;Si=!0;try{let{createDesk:t}=await z(async()=>{let{createDesk:e}=await import(`./desk.BdsCvgXb.js`).then(e=>e.n);return{createDesk:e}},__vite__mapDeps([6,1,4,5,7,8]));mi.style.width=`100%`,mi.style.height=`100%`;let n=!!e.intro,r=await t({canvas:mi,pixelRatio:Math.min(devicePixelRatio,1.5),mode:`live`,intro:n,onOpen:zi,onPlay:e=>void Y.play(e),onToggle:()=>void Y.toggle(),onSkip:e=>Y[e]()});if(!Ai.matches||ni()===`off`)return r.dispose(),Ni(),!1;X=r,xi=Ui(X),X.setDaylight(Pi),X.start(),Ci=n,n&&wi!==null&&(X.skipBuild(),Ci=!1),Ci||Gi(),pi.classList.add(`is-live`)}catch{Hi()}finally{Si=!1}return!!X}function Vi(e){return wi=e,!X||!Ci?(Ni(),null):(Ci=!1,X.build({speed:e}).then(Gi))}function Hi(){Ci=!1,clearTimeout(Wi),xi?.(),xi=null,X?.dispose(),X=null,pi.classList.remove(`is-live`),Ni()}function Ui(e){let t=[],n=(e,n,r,i)=>{e.addEventListener(n,r,i),t.push(()=>e.removeEventListener(n,r,i))},r=()=>e.resize(innerWidth,innerHeight);r(),n(window,`resize`,r),e.setRecords(Ii()),e.setPhotos(yi.slice(0,vi).map(e=>e.thumb),yi.slice(0,vi).map(e=>e.large)),Li().then(t=>e.setLetter(t));let i=document.createElement(`div`);i.className=`world-tag`,hi.append(i),t.push(()=>i.remove());let a=``,o=()=>{let t=e.focus();mi.dataset.cursor=e.cursor();let n=t?Ri(t.target,e):void 0,r=n?n.name+`
`+n.hint:``;r!==a&&(a=r,i.classList.toggle(`is-on`,!!n),n&&i.replaceChildren(Object.assign(document.createElement(`b`),{textContent:n.name}),n.hint)),t&&(i.style.translate=`${t.anchor.x}px ${t.anchor.y}px`)},s=e=>[e.clientX,e.clientY];n(mi,`pointermove`,t=>{t.isPrimary&&(e.pointerMove(...s(t)),o())}),n(mi,`pointerdown`,t=>{t.isPrimary&&t.button===0&&(Y.prepare(),e.pointerDown(...s(t)),mi.setPointerCapture(t.pointerId),o())}),n(mi,`pointerup`,t=>{t.isPrimary&&(e.pointerUp(...s(t)),o())});let c=0,l=()=>{o(),c=requestAnimationFrame(l)};n(mi,`pointerenter`,()=>{cancelAnimationFrame(c),l()}),n(mi,`pointerleave`,()=>{cancelAnimationFrame(c)}),t.push(()=>cancelAnimationFrame(c));let u=()=>{e.pointerLeave(),o()};n(mi,`pointerleave`,u),n(mi,`pointercancel`,u);let d=0,f=di(),p=()=>{let t=Y.bands();e.setProgress(Y.progress()),e.setRhythm(t);let n=f.push(t);n&&e.beat(n.strength,n.bpm),d=requestAnimationFrame(p)},m=t=>{let{record:n,playing:r}=t.detail;e.setNowPlaying(n?Fi(n):null,r),cancelAnimationFrame(d),d=0,r?p():(f.reset(),e.setRhythm(bi))};n(window,`player:change`,m),t.push(()=>cancelAnimationFrame(d));let h=Y.current();h&&m(new CustomEvent(`player:change`,{detail:{record:h,playing:Y.isPlaying()}}));let g=()=>e.setBusy(!!G.front());return g(),n(window,`wm:focus`,g),n(document,`visibilitychange`,()=>document.hidden?e.stop():e.start()),n(pi,`click`,t=>{let n=t.target.closest(`[data-desk-turn]`);n&&e.turn(Number(n.dataset.deskTurn))}),n(window,`keydown`,t=>{t.key===`Escape`&&!G.front()&&e.escape()?o():gi.matches(`.locked, .building`)||t.key!==`ArrowLeft`&&t.key!==`ArrowRight`||t.metaKey||t.ctrlKey||t.altKey||G.front()||t.target.closest(`input, textarea, [contenteditable]`)||(t.preventDefault(),e.turn(t.key===`ArrowLeft`?-1:1))}),()=>t.forEach(e=>e())}var Wi=0;function Gi(){clearTimeout(Wi),Wi=window.setTimeout(()=>{X&&!document.hidden&&ni()===`auto`&&X.stats().fps<26&&(ri(),Hi())},3e3)}var Ki=()=>{let e=new Date().getHours();return e>=6&&e<18},qi=3e5;function Ji(){let e=Ki();e!==Pi&&(Pi=e,gi.dataset.daylight=e?`day`:`night`,X?.setDaylight(e),Ni())}function Yi(){ji=ci(Ai);let e=ni();return V.subscribe(t=>{t.world!==e&&(e=t.world,t.world===`on`&&ii(),Hi(),Bi())}),Ai.addEventListener(`change`,()=>{ji?.(),Ai.matches?Bi():Hi()}),setInterval(Ji,qi),{start:Bi,reveal:Vi}}async function Xi(){if(X)return clearTimeout(Wi),X.build({speed:1}).then(Gi);Hi(),await Bi()&&await X.build({speed:1})}var Zi=document.documentElement,Qi=document.querySelector(`[data-desktop-session]`),$i=document.querySelector(`[data-lock]`),ea=$i.querySelector(`.lock__enter`),ta=$i.querySelector(`.lock__swipe`),na=$i.querySelector(`[data-lock-date]`),ra=$i.querySelector(`[data-lock-clock]`),ia=document.querySelector(`[data-desktop]`),aa=new Intl.DateTimeFormat(`zh-CN`,{month:`long`,day:`numeric`,weekday:`long`}),oa=new Intl.DateTimeFormat(`zh-CN`,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`}),sa=0;function ca(){return Zi.matches(`.booting, .locked, .building`)}function la(){let e=new Date;na.textContent=aa.format(e),ra.textContent=oa.format(e)}async function ua(e){Qi.inert=!0;let t=document.querySelector(`[data-boot-progress]`);t.value=28;let n=new Promise(e=>requestAnimationFrame(()=>e())),r=new Promise(e=>setTimeout(e,U.reveal)),i=AbortSignal.timeout(U.reveal*3),a=new Promise(e=>i.addEventListener(`abort`,()=>e(),{once:!0}));await Promise.all([n,r,Promise.race([e,a])]),t.value=100,await new Promise(e=>setTimeout(e,U.mid)),la(),Zi.classList.remove(`booting`)}function da(){Zi.classList.remove(`building`),ca()||(Qi.inert=!1,ia.focus({preventScroll:!0}))}function fa(){la(),sa=window.setInterval(la,1e4);let e=ea.getClientRects().length?ea:ta;return e.focus({preventScroll:!0}),new Promise(t=>{let n,r=new AbortController,{signal:i}=r,a=()=>{r.abort(),window.clearInterval(sa),e.blur(),Zi.classList.remove(`locked`),t()};$i.querySelectorAll(`[data-lock-enter]`).forEach(e=>e.addEventListener(`click`,a,{signal:i})),$i.addEventListener(`touchstart`,e=>{n=e.touches[0]?.clientY},{signal:i,passive:!0}),$i.addEventListener(`touchend`,e=>{let t=e.changedTouches[0]?.clientY;n!==void 0&&t!==void 0&&n-t>40&&a(),n=void 0},{signal:i,passive:!0}),$i.addEventListener(`touchcancel`,()=>{n=void 0},{signal:i})})}async function pa(){ca()||(Qi.inert=!0,Zi.classList.add(`locked`),await fa(),da())}var ma=()=>G.front(),ha={apps:()=>ut(`apps`),selfie:()=>ut(`selfie`),settings:()=>G.open(`/settings/`),spotlight:()=>xr.toggle(),"control-center":()=>ut(`control-center`),"notification-center":()=>ut(`notification-center`),"system.lock":()=>pa(),"system.restart":()=>location.assign(`/`),desktop:()=>G.closeAll(),"theme.toggle":()=>Ee(`appearance`,we(c(V).appearance)===`dark`?`light`:`dark`),"world.rebuild":()=>Xi(),"world.auto":()=>Ee(`world`,`auto`),"world.on":()=>Ee(`world`,`on`),"world.off":()=>Ee(`world`,`off`),"widgets.toggle":()=>Ee(`widgets`,!c(V).widgets),"win.close":()=>{let e=ma();e&&G.close(e)},"win.min":()=>{let e=ma();e&&G.minimize(e)},"win.max":()=>{let e=ma();e&&G.toggleMax(e)},"win.tile":()=>G.tile(),"win.close-all":()=>G.closeAll(),"nav.back":()=>history.back(),"nav.forward":()=>history.forward(),reload:()=>location.reload(),"link.copy":async()=>{await navigator.clipboard.writeText(location.href),Cn(`链接已复制`)},print:()=>print(),"edit.copy":()=>document.execCommand(`copy`),"edit.all":()=>{let e=ma()?.querySelector(`.win__body`);e&&getSelection()?.selectAllChildren(e)},"music.toggle":()=>Y.toggle(),"music.next":()=>Y.next(),"music.prev":()=>Y.prev(),"music.show":()=>Y.reveal()};function ga(e){if(e){if(W(),dt.set(null),e.startsWith(`open:`))return G.open(e.slice(5));if(e.startsWith(`url:`))return void window.open(e.slice(4),`_blank`,`noopener`);if(e.startsWith(`quit:`)){let t=document.querySelector(`[data-windows] .win[data-win-key="${CSS.escape(e.slice(5))}"]`);return t&&G.close(t)}if(e.startsWith(`click:`))return ma()?.querySelector(e.slice(6))?.click();ha[e]?.()}}var _a={spotlight:{keys:`⌘K`,meta:!0,key:`k`},settings:{keys:`⌘,`,meta:!0,key:`,`},"win.close":{keys:`⌃W`,ctrl:!0,key:`w`},"win.min":{keys:`⌃M`,ctrl:!0,key:`m`},"win.tile":{keys:`⌃T`,ctrl:!0,key:`t`},"theme.toggle":{keys:`⌃⇧D`,ctrl:!0,shift:!0,key:`d`},"music.toggle":{keys:`⌃P`,ctrl:!0,key:`p`},desktop:{keys:`⌃D`,ctrl:!0,key:`d`},"nav.back":{keys:`⌘[`,meta:!0,key:`[`},"nav.forward":{keys:`⌘]`,meta:!0,key:`]`}},va=Object.fromEntries(Object.entries(_a).map(([e,t])=>[e,t.keys])),ya=e=>e instanceof HTMLElement&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName));function ba(){let e=/Mac|iPhone|iPad/.test(navigator.platform);addEventListener(`keydown`,t=>{if(!ca()){if(t.key===`Escape`)W(),dt.set(null);else for(let[n,r]of Object.entries(_a)){let i=e?t.metaKey:t.ctrlKey,a=e?t.ctrlKey:!1;if(!(t.key.toLowerCase()!==r.key||!!r.meta!==i||!!r.ctrl!==a||!!r.shift!==t.shiftKey||t.altKey)){if(n.startsWith(`nav.`)||ya(t.target)&&n!==`spotlight`)return;t.preventDefault(),ga(n);return}}}})}var Z={sep:!0},Q=(e,t,n={})=>({label:e,run:t,keys:va[t],...n}),xa=e=>({label:e.name,run:Me(e),appIcon:e.icon}),Sa=e=>document.querySelector(`.win.is-front ${e}`)?.getAttribute(`aria-pressed`)===`true`,Ca=e=>!!document.querySelector(`.win.is-front ${e}`);function wa(e){let t=[],n=(e,t,n)=>({label:e,icon:n,run:`click:button[data-view="${t}"]`,checked:Sa(`button[data-view="${t}"]`)});return Ca(`button[data-view="grid"]`)&&t.push(n(`图标`,`grid`,`grid`),n(`列表`,`list`,`list`),Z),Ca(`button[data-view="polaroid"]`)&&t.push(n(`拍立得`,`polaroid`,`image`),n(`胶片`,`film`,`camera`),Z),e?.id===`reader`&&t.push({label:`放大字号`,icon:`plus`,run:`click:[data-reader-size="1"]`},{label:`缩小字号`,icon:`minus`,run:`click:[data-reader-size="-1"]`},{label:`纸张`,icon:`palette`,submenu:[{label:`跟随外观`,run:`click:[data-reader-theme="auto"]`,checked:Sa(`[data-reader-theme="auto"]`)},{label:`米色`,run:`click:[data-reader-theme="paper"]`,checked:Sa(`[data-reader-theme="paper"]`)},{label:`夜间`,run:`click:[data-reader-theme="night"]`,checked:Sa(`[data-reader-theme="night"]`)}]},Z),t}function Ta(e){return{label:`动态壁纸`,icon:`sparkles`,submenu:[{label:`自动`,run:`world.auto`,checked:e.world===`auto`},{label:`开`,run:`world.on`,checked:e.world===`on`},{label:`关（只用海报）`,run:`world.off`,checked:e.world===`off`},Z,{label:`重新布置书桌`,icon:`lamp`,run:`world.rebuild`}]}}function Ea(e,t,n){let r=e?.name??`访达`,i=we(n.appearance)===`dark`,a=Ae.filter(e=>!e.hidden);return[{id:`kui`,title:``,items:[Q(`系统设置…`,`settings`,{icon:`settings`}),Z,Q(i?`切换到浅色外观`:`切换到深色外观`,`theme.toggle`,{icon:i?`sun`:`moon`}),Q(`回到桌面`,`desktop`,{icon:`home`}),Z,{label:`RSS 订阅`,icon:`rss`,run:`url:/index.xml`},{label:`GitHub`,icon:`github`,run:`url:https://github.com/IDKhow2do`},Z,Q(`锁定屏幕`,`system.lock`),Q(`重新启动`,`system.restart`)]},{id:`app`,title:r,bold:!0,items:e?[{label:`显示「${e.name}」`,icon:`info`,run:`open:${e.href}`,hint:e.hint},Z,Q(`系统设置…`,`settings`,{icon:`settings`}),Z,Q(`隐藏「${e.name}」`,`win.min`),Q(`退出「${e.name}」`,`win.close`)]:[Q(`系统设置…`,`settings`,{icon:`settings`}),Z,Q(`关闭全部窗口`,`win.close-all`,{disabled:!t.length})]},{id:`file`,title:`文件`,items:[Q(`打开…`,`spotlight`,{icon:`search`}),{label:`在新标签页中打开`,icon:`arrowUpRight`,run:`url:${location.pathname}`,disabled:!e},Z,Q(`拷贝链接`,`link.copy`,{icon:`link`}),Q(`打印…`,`print`,{icon:`printer`,disabled:!e}),Z,Q(`关闭窗口`,`win.close`,{disabled:!e})]},{id:`edit`,title:`编辑`,items:[{label:`拷贝`,run:`edit.copy`,keys:`⌘C`,icon:`copy`},{label:`全选`,run:`edit.all`,keys:`⌘A`,disabled:!e},Z,Q(`查找…`,`spotlight`,{icon:`search`})]},{id:`view`,title:`显示`,items:[...wa(e),Ta(n),Q(`桌面小组件`,`widgets.toggle`,{checked:n.widgets}),Q(`深色外观`,`theme.toggle`,{checked:i})]},{id:`go`,title:`前往`,items:[Q(`返回`,`nav.back`,{icon:`chevronLeft`}),Q(`前进`,`nav.forward`,{icon:`chevronRight`}),Z,...a.filter(e=>!e.system&&!e.run).map(xa),Z,...a.filter(e=>e.system&&!e.game).map(xa),{label:`小游戏`,icon:`sparkles`,submenu:a.filter(e=>e.game).map(xa)},Q(`应用程序`,`apps`,{icon:`grid`}),Z,{label:`周报`,icon:`folder`,run:`open:/categories/周报/`},{label:`全部标签`,icon:`tag`,run:`open:/tags/`},Q(`回到桌面`,`desktop`,{icon:`home`})]},{id:`window`,title:`窗口`,items:[Q(`最小化`,`win.min`,{disabled:!e}),Q(`缩放`,`win.max`,{disabled:!e}),Q(`整理窗口`,`win.tile`,{icon:`columns`,disabled:t.length<2}),...t.length?[Z,...t.map(e=>({label:e.title,run:`open:${e.key}`,checked:e.front,dim:e.min}))]:[],Z,Q(`全部关闭`,`win.close-all`,{disabled:!t.length})]},{id:`help`,title:`帮助`,items:[Q(`搜索`,`spotlight`,{icon:`search`}),Z,{label:`键盘快捷键`,icon:`type`,submenu:Da()},Z,{label:`给我留言`,icon:`message`,run:`open:/guestbook/`},{label:`订阅 RSS`,icon:`rss`,run:`url:/index.xml`},{label:`${Ie.title} 的源码`,icon:`github`,run:`url:https://github.com/IDKhow2do`}]}]}function Da(){return Object.entries({spotlight:`搜索`,settings:`系统设置`,"win.close":`关闭窗口`,"win.min":`最小化`,"win.tile":`整理窗口`,desktop:`回到桌面`,"theme.toggle":`切换外观`,"music.toggle":`播放 / 暂停`}).map(([e,t])=>({label:t,keys:va[e],run:e}))}function Oa(e){return[Q(`系统设置…`,`settings`,{icon:`settings`}),Q(`更换外观`,`theme.toggle`,{icon:`palette`}),Z,Q(`整理窗口`,`win.tile`,{icon:`columns`}),Q(`显示桌面小组件`,`widgets.toggle`,{checked:e.widgets}),Ta(e),Z,Q(`搜索…`,`spotlight`,{icon:`search`})]}function ka(e,t){return[{label:t?`显示窗口`:`打开`,run:Me(e)},{label:`在新标签页中打开`,icon:`arrowUpRight`,run:`url:${e.href}`},...t?[Z,{label:`退出`,run:`quit:${e.href}`}]:[]]}var Aa=matchMedia(`(hover: hover) and (pointer: fine)`),ja=()=>[...document.querySelectorAll(`[data-desktop-icon]`)],Ma=e=>ja().forEach(t=>t.classList.toggle(`is-selected`,e.has(t)));function Na(e){e.addEventListener(`click`,e=>{if(!Aa.matches)return;let t=e.target.closest(`[data-desktop-icon]`);t&&(e.preventDefault(),e.stopPropagation(),e.detail>=2?(Ma(new Set),G.open(t.href)):(Ma(new Set([t])),t.focus({preventScroll:!0})))},!0),addEventListener(`pointerdown`,e=>{e.target.closest(`[data-desktop-icon]`)||Ma(new Set)}),e.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-desktop-icon]`);t&&e.key===`Enter`&&(e.preventDefault(),G.open(t.href))})}function Pa(){document.addEventListener(`contextmenu`,e=>{let t=e.target,n=t.closest(`[data-desktop-icon]`);if(n||t.closest(`[data-wallpaper]`)){if(n)return Ma(new Set([n])),ft(e,[{label:`打开`,run:`open:${new URL(n.href).pathname}`},{label:`在新标签页中打开`,icon:`arrowUpRight`,run:`url:${n.href}`},{sep:!0},{label:`拷贝链接`,icon:`link`,run:`link.copy`}]);ft(e,Oa(c(V)))}});let e=new Map(Ae.map(e=>[e.id,e]));document.querySelector(`[data-dock]`)?.addEventListener(`contextmenu`,t=>{let n=t.target.closest(`[data-dock-app]`),r=n&&e.get(n.dataset.dockApp);r&&ft(t,ka(r,n.classList.contains(`is-running`)))}),document.querySelector(`[data-dock-trash]`)?.addEventListener(`click`,()=>Cn(`废纸篓是空的。写坏的草稿都留在本地了。`)),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-run]`);t&&ga(t.dataset.run)})}function Fa(){let e=new Date;document.querySelectorAll(`.cal-day`).forEach(t=>t.textContent=String(e.getDate())),document.querySelectorAll(`.cal-week`).forEach(t=>t.textContent=`周${`日一二三四五六`[e.getDay()]}`)}function Ia(){Na(document.querySelector(`[data-desktop]`)),Pa(),Fa()}var La=`kui.fresh`,Ra=3e4;async function za(){try{if(Date.now()-Number(sessionStorage.getItem(La)||0)<Ra||!(await fetch(location.pathname,{method:`HEAD`,cache:`no-store`})).ok)return!1;sessionStorage.setItem(La,String(Date.now()))}catch{return!1}return location.reload(),!0}var Ba={settings:()=>z(()=>import(`./Settings.CNztUeeV.js`),__vite__mapDeps([9,10])),weather:()=>z(()=>import(`./Weather.DHPGi3bb.js`),__vite__mapDeps([11,10,12])),calendar:()=>z(()=>import(`./Calendar.VZyNaoq5.js`),__vite__mapDeps([13,10])),todo:()=>z(()=>import(`./Todo.DfgQ4C1g.js`),__vite__mapDeps([14,10,15])),browser:()=>z(()=>import(`./Browser.DXWzWpkv.js`),__vite__mapDeps([16,10,15])),finder:()=>z(()=>import(`./Finder.DibLh9Nd.js`),__vite__mapDeps([17,10,18])),calculator:()=>z(()=>import(`./Calculator.coyA45Ng.js`),__vite__mapDeps([19,10])),terminal:()=>z(()=>import(`./Terminal.uaiPx7RP.js`),__vite__mapDeps([20,10])),dig:()=>z(()=>import(`./Dig.ufh7ePi-.js`),__vite__mapDeps([21,10])),flip:()=>z(()=>import(`./Flip.CxiH6jbl.js`),__vite__mapDeps([22,10]))},Va=new Map;function Ha(e){e.querySelectorAll(`[data-native]:not([data-mounted])`).forEach(Ua)}async function Ua(e){let t=Ba[e.dataset.native];if(t){e.dataset.mounted=``;try{let{default:n}=await t();e.replaceChildren(),Va.set(e,L(n,{target:e,props:e.dataset.part?{part:e.dataset.part}:{}}))}catch(t){console.error(`[native] ${e.dataset.native} 没挂上`,t),await za()||Wa(e)}}}function Wa(e){if(delete e.dataset.mounted,e.replaceChildren(),!e.classList.contains(`native`))return;let t=document.createElement(`div`);t.className=`empty`,t.innerHTML=`<p>没能打开，可能是网络断了。</p><button type="button" class="ui-btn">重试</button>`,t.querySelector(`button`).addEventListener(`click`,()=>Ha(e.closest(`.win`)??document)),e.append(t)}function Ga(){Ha(document),addEventListener(`wm:focus`,e=>{let t=e.detail;t&&Ha(t)});let e=document.querySelector(`[data-windows]`);e&&new MutationObserver(()=>{for(let[e,t]of Va)e.isConnected||(r(t),Va.delete(e))}).observe(e,{childList:!0})}p(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var Ka=`
<svg
  class="lucide lucide-arrow-up-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 7h10v10" />
  <path d="M7 17 17 7" />
</svg>
`,qa=`
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,Ja=`
<svg
  class="lucide lucide-book-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v16" />
  <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
</svg>
`,Ya=`
<svg
  class="lucide lucide-calendar"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
</svg>
`,Xa=`
<svg
  class="lucide lucide-camera"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`,Za=`
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,Qa=`
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,$a=`
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,eo=`
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,to=`
<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`,no=`
<svg
  class="lucide lucide-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
</svg>
`,ro=`
<svg
  class="lucide lucide-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6l4 2" />
</svg>
`,io=`
<svg
  class="lucide lucide-cloud-drizzle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="M8 19v1" />
  <path d="M8 14v1" />
  <path d="M16 19v1" />
  <path d="M16 14v1" />
  <path d="M12 21v1" />
  <path d="M12 16v1" />
</svg>
`,ao=`
<svg
  class="lucide lucide-cloud-fog"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="M16 17H7" />
  <path d="M17 21H9" />
</svg>
`,oo=`
<svg
  class="lucide lucide-cloud-lightning"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
  <path d="m13 12-3 5h4l-3 5" />
</svg>
`,so=`
<svg
  class="lucide lucide-cloud-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z" />
  <path d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36" />
</svg>
`,co=`
<svg
  class="lucide lucide-cloud-rain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="M16 14v6" />
  <path d="M8 14v6" />
  <path d="M12 16v6" />
</svg>
`,lo=`
<svg
  class="lucide lucide-cloud-snow"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="M8 15h.01" />
  <path d="M8 19h.01" />
  <path d="M12 17h.01" />
  <path d="M12 21h.01" />
  <path d="M16 15h.01" />
  <path d="M16 19h.01" />
</svg>
`,uo=`
<svg
  class="lucide lucide-cloud-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="M20 12h2" />
  <path d="m19.07 4.93-1.41 1.41" />
  <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
  <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
</svg>
`,fo=`
<svg
  class="lucide lucide-cloud"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
</svg>
`,po=`
<svg
  class="lucide lucide-code-xml"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 16 4-4-4-4" />
  <path d="m6 8-4 4 4 4" />
  <path d="m14.5 4-5 16" />
</svg>
`,mo=`
<svg
  class="lucide lucide-columns-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M12 3v18" />
</svg>
`,ho=`
<svg
  class="lucide lucide-compass"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
</svg>
`,go=`
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,_o=`
<svg
  class="lucide lucide-droplets"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
  <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
</svg>
`,vo=`
<svg
  class="lucide lucide-eighth-notes"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
  <circle cx="18" cy="16" r="3" />
  <circle cx="6" cy="19" r="3" />
</svg>
`,yo=`
<svg
  class="lucide lucide-ellipsis"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />
</svg>
`,bo=`
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,xo=`
<svg
  class="lucide lucide-folder"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>
`,So=`
<svg
  class="lucide lucide-gem"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
  <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
  <path d="M2 9h20" />
</svg>
`,Co=`
<svg
  class="lucide lucide-globe"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>
`,wo=`
<svg
  class="lucide lucide-hash"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="4" x2="20" y1="9" y2="9" />
  <line x1="4" x2="20" y1="15" y2="15" />
  <line x1="10" x2="8" y1="3" y2="21" />
  <line x1="16" x2="14" y1="3" y2="21" />
</svg>
`,To=`
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,Eo=`
<svg
  class="lucide lucide-image"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  <circle cx="9" cy="9" r="2" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
</svg>
`,Do=`
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,Oo=`
<svg
  class="lucide lucide-lamp-desk"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z" />
  <path d="m14.207 4.793-3.414 3.414" />
  <path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
  <path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18" />
</svg>
`,ko=`
<svg
  class="lucide lucide-layout-grid"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="7" x="3" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="14" rx="1" />
  <rect width="7" height="7" x="3" y="14" rx="1" />
</svg>
`,Ao=`
<svg
  class="lucide lucide-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
</svg>
`,jo=`
<svg
  class="lucide lucide-list-todo"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 5h8" />
  <path d="M13 12h8" />
  <path d="M13 19h8" />
  <path d="m3 17 2 2 4-4" />
  <rect x="3" y="4" width="6" height="6" rx="1" />
</svg>
`,Mo=`
<svg
  class="lucide lucide-list"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 5h.01" />
  <path d="M3 12h.01" />
  <path d="M3 19h.01" />
  <path d="M8 5h13" />
  <path d="M8 12h13" />
  <path d="M8 19h13" />
</svg>
`,No=`
<svg
  class="lucide lucide-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>
`,Po=`
<svg
  class="lucide lucide-mail"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
  <rect x="2" y="4" width="20" height="16" rx="2" />
</svg>
`,Fo=`
<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`,Io=`
<svg
  class="lucide lucide-maximize-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="m21 3-7 7" />
  <path d="m3 21 7-7" />
  <path d="M9 21H3v-6" />
</svg>
`,Lo=`
<svg
  class="lucide lucide-message-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
</svg>
`,Ro=`
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`,zo=`
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`,Bo=`
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,Vo=`
<svg
  class="lucide lucide-palette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,Ho=`
<svg
  class="lucide lucide-panel-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M9 3v18" />
</svg>
`,Uo=`
<svg
  class="lucide lucide-pause"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="3" width="5" height="18" rx="1" />
  <rect x="5" y="3" width="5" height="18" rx="1" />
</svg>
`,Wo=`
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,Go=`
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,Ko=`
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,qo=`
<svg
  class="lucide lucide-printer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
  <rect x="6" y="14" width="12" height="8" rx="1" />
</svg>
`,Jo=`
<svg
  class="lucide lucide-radar"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />
  <path d="M4 6h.01" />
  <path d="M2.29 9.62A10 10 0 1 0 21.31 8.35" />
  <path d="M16.24 7.76A6 6 0 1 0 8.23 16.67" />
  <path d="M12 18h.01" />
  <path d="M17.99 11.66A6 6 0 0 1 15.77 16.67" />
  <circle cx="12" cy="12" r="2" />
  <path d="m13.41 10.59 5.66-5.66" />
</svg>
`,Yo=`
<svg
  class="lucide lucide-refresh-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>
`,Xo=`
<svg
  class="lucide lucide-rotate-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
</svg>
`,Zo=`
<svg
  class="lucide lucide-rss"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 11a9 9 0 0 1 9 9" />
  <path d="M4 4a16 16 0 0 1 16 16" />
  <circle cx="5" cy="19" r="1" />
</svg>
`,Qo=`
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,$o=`
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,es=`
<svg
  class="lucide lucide-share"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v13" />
  <path d="m16 6-4-4-4 4" />
  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
</svg>
`,ts=`
<svg
  class="lucide lucide-skip-back"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
  <path d="M3 20V4" />
</svg>
`,ns=`
<svg
  class="lucide lucide-skip-forward"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 4v16" />
  <path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
</svg>
`,rs=`
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,is=`
<svg
  class="lucide lucide-square-stack"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" />
  <path d="M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" />
  <rect width="8" height="8" x="14" y="14" rx="2" />
</svg>
`,as=`
<svg
  class="lucide lucide-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
</svg>
`,os=`
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,ss=`
<svg
  class="lucide lucide-sunrise"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v6" />
  <path d="M16 17a4 4 0 00-8 0" />
  <path d="m19.07 9.93-1.41 1.41" />
  <path d="M2 17h2" />
  <path d="M20 17h2" />
  <path d="M22 21H2" />
  <path d="m4.93 9.93 1.41 1.41" />
  <path d="m9 6 3-3 3 3" />
</svg>
`,cs=`
<svg
  class="lucide lucide-sunset"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 9V3" />
  <path d="m15 6-3 3-3-3" />
  <path d="M16 17a4 4 0 00-8 0" />
  <path d="m19.07 9.93-1.41 1.41" />
  <path d="M2 17h2" />
  <path d="M20 17h2" />
  <path d="M22 21H2" />
  <path d="m4.93 9.93 1.41 1.41" />
</svg>
`,ls=`
<svg
  class="lucide lucide-tag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
  <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,us=`
<svg
  class="lucide lucide-trash"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,ds=`
<svg
  class="lucide lucide-type"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 4v16" />
  <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
  <path d="M9 20h6" />
</svg>
`,fs=`
<svg
  class="lucide lucide-user"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
  <circle cx="12" cy="7" r="4" />
</svg>
`,ps=`
<svg
  class="lucide lucide-volume-1"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
</svg>
`,ms=`
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,hs=`
<svg
  class="lucide lucide-volume-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
  <path d="m16.5 14.5 5-5" />
  <path d="m16.5 9.5 5 5" />
</svg>
`,gs=`
<svg
  class="lucide lucide-wind"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
  <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
  <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
</svg>
`,_s=`
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`;function vs(e){return e.replace(/\s*class="[^"]*"/,``).replace(/\s*width="24"/,` width="1em"`).replace(/\s*height="24"/,` height="1em"`).replace(/stroke-width="2"/,`stroke-width="1.75"`).replace(`<svg`,`<svg aria-hidden="true" focusable="false"`).replace(/\n\s*/g,` `)}var ys=Object.fromEntries(Object.entries({arrowUpRight:Ka,bell:qa,book:Ja,calendar:Ya,camera:Xa,check:Za,chevronDown:Qa,chevronLeft:$a,chevronRight:eo,circle:no,circleCheck:to,cloud:fo,drizzle:io,fog:ao,thunder:oo,cloudMoon:so,rain:co,snow:lo,cloudSun:uo,compass:ho,copy:go,more:yo,file:bo,folder:xo,gem:So,github:po,globe:Co,lamp:Oo,image:Eo,info:Do,grid:ko,link:Ao,list:Mo,todo:jo,lock:No,mail:Po,maximize:Io,message:Lo,minus:Ro,monitor:zo,moon:Bo,music:vo,palette:Vo,pause:Uo,pencil:Wo,play:Go,plus:Ko,printer:qo,radar:Jo,refresh:Yo,rotate:Xo,rss:Zo,search:Qo,settings:$o,share:es,prev:ts,next:ns,stack:is,star:as,sun:os,tag:ls,trash:us,type:ds,user:fs,volumeLow:ps,volume:ms,mute:hs,wind:gs,x:_s,droplets:_o,sunrise:ss,sunset:cs,pin:Fo,home:To,clock:ro,columns:mo,sidebar:Ho,hash:wo,sparkles:rs,controls:`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="4" width="19" height="7" rx="3.5"/><circle cx="17.5" cy="7.5" r="2"/><rect x="2.5" y="13" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="16.5" r="2"/></svg>`,cellular:`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" stroke-width="2"><rect x="2" y="15" width="4" height="5" rx="1"/><rect x="7.5" y="12" width="4" height="8" rx="1"/><rect x="13" y="8.5" width="4" height="11.5" rx="1"/><rect x="18.5" y="5" width="4" height="15" rx="1"/></svg>`,wifi:`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" stroke-width="2"><path d="M12 19.5 8.6 15.9a4.8 4.8 0 0 1 6.8 0Z"/><path d="M5.9 13.2a8.6 8.6 0 0 1 12.2 0l-1.6 1.7a6.3 6.3 0 0 0-9 0Z"/><path d="M3.2 10.4a12.4 12.4 0 0 1 17.6 0l-1.6 1.7a10.1 10.1 0 0 0-14.4 0Z"/></svg>`,battery:`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1.5" y="7" width="19" height="10" rx="3" stroke-opacity=".45"/><rect x="3.5" y="9" width="15" height="6" rx="1.5" fill="currentColor" stroke="none"/><path d="M22.5 10.5v3" stroke-opacity=".45"/></svg>`}).map(([e,t])=>[e,vs(t)])),bs=M(`<span class="glyph svelte-1q2n4nf" aria-hidden="true"></span>`);function $(e,t){o(t,!0);var r=bs();let i;se(r,()=>ys[t.name],!0),F(r),R(()=>{I(r,`data-g`,t.name),i=k(r,``,i,{"font-size":t.size?`${t.size}px`:void 0})}),n(e,r),P()}var xs=M(`<div class="sep svelte-1xxyf44" role="separator"></div>`),Ss=M(`<div class="head svelte-1xxyf44"> </div>`),Cs=M(`<span class="check svelte-1xxyf44"><!></span>`),ws=M(`<span class="ico app svelte-1xxyf44"></span>`),Ts=M(`<span class="ico svelte-1xxyf44"><!></span>`),Es=M(`<span class="ico svelte-1xxyf44"></span>`),Ds=M(`<small class="svelte-1xxyf44"> </small>`),Os=M(`<kbd class="svelte-1xxyf44"> </kbd>`),ks=M(`<span class="chev svelte-1xxyf44"><!></span>`),As=M(`<div class="row svelte-1xxyf44" role="none"><button type="button" role="menuitem"><!> <!> <span class="label svelte-1xxyf44"> <!></span> <!> <!></button> <!></div>`),js=M(`<div role="menu" tabindex="-1"></div>`);function Ms(r,a){o(a,!0);let s=re(a,`sub`,3,!1),c=i(null),l=i(!1),p,m=_(()=>a.items.some(e=>e.checked!==void 0)),x=_(()=>a.items.some(e=>e.icon||e.appIcon));t(()=>{s()&&p&&y(l,p.getBoundingClientRect().right>innerWidth-4)});function C(e){let t=[...p.querySelectorAll(`:scope > .row > .item:not(:disabled)`)],n=t.indexOf(document.activeElement);(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),t[(n+(e.key===`ArrowDown`?1:-1)+t.length)%t.length]?.focus())}function w(e,t){e.submenu?y(c,t,!0):ga(e.run)}var E=js();let k;le(E,21,()=>a.items,T,(t,r,i)=>{var a=d(),o=S(a),s=e=>{var t=xs();n(e,t)},l=t=>{var i=Ss(),a=e(i,!0);R(()=>g(a,v(r).label)),n(t,i)},p=t=>{var a=As(),o=b(a);let s;var l=b(o),d=e=>{var t=Cs(),i=b(t),a=e=>{$(e,{name:`check`})};h(i,e=>{v(r).checked&&e(a)}),F(t),n(e,t)};h(l,e=>{v(m)&&e(d)});var p=D(l,2),_=e=>{var t=ws();se(t,()=>We[v(r).appIcon],!0),F(t),n(e,t)},S=e=>{var t=Ts();$(b(t),{get name(){return v(r).icon}}),F(t),n(e,t)},C=e=>{var t=Es();n(e,t)};h(p,e=>{v(r).appIcon?e(_):v(r).icon?e(S,1):v(x)&&e(C,2)});var T=D(p,2),E=b(T,!0),k=D(E),A=t=>{var i=Ds(),a=e(i,!0);R(()=>g(a,v(r).hint)),n(t,i)};h(k,e=>{v(r).hint&&e(A)}),F(T);var j=D(T,2),M=t=>{var i=Os(),a=e(i,!0);R(()=>g(a,v(r).keys)),n(t,i)};h(j,e=>{v(r).keys&&e(M)});var ee=D(j,2),te=e=>{var t=ks();$(b(t),{name:`chevronRight`}),F(t),n(e,t)};h(ee,e=>{v(r).submenu&&e(te)}),F(o);var N=D(o,2),ne=e=>{Ms(e,{get items(){return v(r).submenu},sub:!0})};h(N,e=>{v(r).submenu&&v(c)===i&&e(ne)}),F(a),R(()=>{s=O(o,1,`item svelte-1xxyf44`,null,s,{dim:v(r).dim,open:v(c)===i}),o.disabled=v(r).disabled,I(o,`aria-haspopup`,v(r).submenu?`menu`:void 0),g(E,v(r).label)}),f(`pointerenter`,a,()=>y(c,v(r).submenu?i:null,!0)),u(`click`,o,()=>w(v(r),i)),n(t,a)};h(o,e=>{v(r).sep?e(s):v(r).header?e(l,1):e(p,-1)}),n(t,a)}),F(E),ie(E,e=>p=e,()=>p),R(()=>k=O(E,1,`menu svelte-1xxyf44`,null,k,{sub:s(),flip:v(l)})),u(`keydown`,E,C),n(r,E),P()}l([`keydown`,`click`]);var Ns=M(`<img alt="" class="svelte-4tq96q"/>`),Ps=M(`<span class="cover svelte-4tq96q"><!></span> <span class="eq svelte-4tq96q" aria-hidden="true"><i class="svelte-4tq96q"></i><i class="svelte-4tq96q"></i><i class="svelte-4tq96q"></i><i class="svelte-4tq96q"></i></span>`,1),Fs=M(`<button type="button"><!></button>`);function Is(e,t){o(t,!0);let r=()=>C(ht,`$nowPlaying`,a),i=()=>C(lt,`$panel`,a),[a,s]=A(),c=_(()=>r().record),l=_(()=>v(c)?Tn(v(c).cover,60):``);var d=Fs();let f;var p=b(d),m=e=>{var t=Ps(),r=S(t),i=b(r),a=e=>{var t=Ns();R(()=>I(t,`src`,v(l))),n(e,t)};h(i,e=>{v(l)&&e(a)}),F(r),N(2),n(e,t)};h(p,e=>{v(c)&&e(m)}),F(d),R(()=>{f=O(d,1,`island svelte-4tq96q`,null,f,{live:!!v(c),playing:r().playing,open:i()===`island`}),I(d,`aria-label`,v(c)?`正在播放：${v(c).title}`:`灵动岛`),I(d,`aria-expanded`,i()===`island`),I(d,`tabindex`,v(c)?0:-1)}),u(`click`,d,()=>v(c)&&ut(`island`)),n(e,d),P(),s()}l([`click`]);function Ls(e,t=!0){return e===0?{text:`晴`,glyph:t?`sun`:`moon`}:e<=2?{text:e===1?`大部晴朗`:`多云`,glyph:t?`cloudSun`:`cloudMoon`}:e===3?{text:`阴`,glyph:`cloud`}:e<=48?{text:`雾`,glyph:`fog`}:e<=57?{text:`毛毛雨`,glyph:`drizzle`}:e<=67||e>=80&&e<=82?{text:e>=65||e===82?`大雨`:`雨`,glyph:`rain`}:e<=77||e===85||e===86?{text:`雪`,glyph:`snow`}:{text:`雷阵雨`,glyph:`thunder`}}function Rs(e){let t=(e,t)=>({condition:e,intensity:t});return e===0?t(`clear`,0):e===1?t(`partly`,.3):e===2?t(`partly`,.55):e===3?t(`overcast`,1):e===45||e===48?t(`fog`,e===48?.9:.7):e>=51&&e<=57?t(`drizzle`,e===51||e===56?.35:e===53?.55:.8):e===65||e===82?t(`heavy`,1):e>=61&&e<=67||e>=80&&e<=81?t(`rain`,e===61||e===80||e===66?.45:.7):e>=71&&e<=77||e===85||e===86?t(`snow`,e===75||e===86?.95:e===73||e===85?.65:.4):t(`thunder`,e===95?.8:1)}var zs=e=>Date.parse(e+`Z`)/6e4;function Bs(e,t,n){let r=zs(e),i=zs(t),a=zs(n);return r>=i-35&&r<i+45?`dawn`:r>=a-70&&r<a-10?`golden`:r>=a-10&&r<a+35?`dusk`:r<i||r>=a?`night`:`day`}function Vs(e,t,n=0){let{condition:r,intensity:i}=Rs(e),a=t===`night`||t===`dusk`;return{condition:r,phase:t,intensity:i,wind:n,key:r===`clear`||r===`partly`?t:r===`thunder`?`storm`:(e=>a?`${e}-night`:e)(r===`fog`?`fog`:r===`snow`?`snow`:r===`overcast`?`overcast`:`rain`)}}var Hs=e=>Vs(e.code,Bs(e.time,e.sunrise,e.sunset),e.wind),Us=18e5,Ws=e=>`kui.weather.v2.${e.lat},${e.lon}`,Gs=`https://api.open-meteo.com/v1/forecast`;async function Ks(e){let t=new URLSearchParams({latitude:String(e.lat),longitude:String(e.lon),current:`temperature_2m,apparent_temperature,weather_code,is_day,relative_humidity_2m,wind_speed_10m,wind_gusts_10m,wind_direction_10m,uv_index,precipitation`,hourly:`temperature_2m,weather_code,is_day,precipitation_probability`,daily:`weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max`,timezone:`auto`,forecast_days:`7`}),n=await(await fetch(`${Gs}?${t}`)).json(),r=n.current,i=Math.max(0,n.hourly.time.findIndex(e=>e>=r.time.slice(0,13))),a=e=>typeof e==`number`?e:0;return{city:e.name,now:{time:r.time,temp:Math.round(r.temperature_2m),feels:Math.round(r.apparent_temperature),code:r.weather_code,day:!!r.is_day,humidity:r.relative_humidity_2m,wind:Math.round(r.wind_speed_10m),gust:Math.round(a(r.wind_gusts_10m)),windDir:a(r.wind_direction_10m),uv:Math.round(a(r.uv_index)),precip:a(r.precipitation)},hours:n.hourly.time.slice(i,i+24).map((e,t)=>({time:e,temp:Math.round(n.hourly.temperature_2m[i+t]),code:n.hourly.weather_code[i+t],day:!!n.hourly.is_day[i+t],pop:a(n.hourly.precipitation_probability?.[i+t])})),days:n.daily.time.map((e,t)=>({date:e,code:n.daily.weather_code[t],max:Math.round(n.daily.temperature_2m_max[t]),min:Math.round(n.daily.temperature_2m_min[t]),sunrise:n.daily.sunrise[t],sunset:n.daily.sunset[t],uv:Math.round(a(n.daily.uv_index_max?.[t])),rain:Math.round(a(n.daily.precipitation_sum?.[t])*10)/10,pop:a(n.daily.precipitation_probability_max?.[t])}))}}var qs=m(null),Js=a(qs,e=>e?Hs({code:e.now.code,time:e.now.time,sunrise:e.days[0].sunrise,sunset:e.days[0].sunset,wind:e.now.wind}):null),Ys=``;async function Xs(e){let t=Ws(e);try{let n=JSON.parse(sessionStorage.getItem(t)||`null`);if(n&&Date.now()-n.at<Us)return qs.set(n.data);let r=await Ks(e);sessionStorage.setItem(t,JSON.stringify({at:Date.now(),data:r})),e.name===Ys&&qs.set(r)}catch{qs.set(null)}}V.subscribe(e=>{e.city.name!==Ys&&(Ys=e.city.name,Xs(e.city))}),setInterval(()=>Xs(c(V).city),Us);var Zs=[`drizzle`,`rain`,`heavy`,`thunder`,`snow`],Qs=e=>Zs.includes(Rs(e).condition),$s=e=>{let t=Rs(e).condition;return t===`snow`?`雪`:t===`thunder`?`雷阵雨`:t===`drizzle`?`毛毛雨`:`雨`},ec=e=>{let t=Rs(e).condition;return t===`clear`||t===`partly`?t===`clear`?`晴`:`少云`:t===`fog`?`雾`:`阴`},tc=e=>`${Number(e.slice(11,13))} 时`;function nc(e){let t=e.hours,n=Bs(e.now.time,e.days[0].sunrise,e.days[0].sunset)===`night`,r;if(Qs(e.now.code)){let n=$s(e.now.code),i=t.findIndex((e,t)=>t>0&&!Qs(e.code)&&e.pop<40);r=i<0?`${n}会持续一整天`:i<=1?`${n}快停了`:`${n}预计在 ${tc(t[i].time)}前后停`}else{let i=t.findIndex((e,t)=>t>0&&t<=12&&(Qs(e.code)||e.pop>=50));if(i>0){let e=$s(Qs(t[i].code)?t[i].code:61);r=i<=2?`接下来两小时有${e}`:`预计 ${tc(t[i].time)}前后有${e}`}else{let i=ec(e.now.code),a=t.findIndex((e,t)=>t>0&&t<=12&&ec(e.code)!==i);if(a>0){let e=ec(t[a].code);r=`预计 ${tc(t[a].time)}前后${e===`雾`?`起雾`:e===`少云`?`转多云`:`转${e}`}`}else r=i===`晴`?n?`晴朗的夜空会持续到明早`:`今天全天晴朗`:i===`少云`?`接下来半天晴间多云`:i===`雾`?`雾会持续一段时间，出行留意能见度`:`云层会持续一整天`}}let i=n?`明天最高 ${e.days[1]?.max??e.days[0].max}°`:`今晚最低 ${Math.min(...t.slice(0,18).map(e=>e.temp))}°`,a=e.now.gust>=50?`，阵风可达 ${e.now.gust} 公里/时`:``;return`${r}${a}，${i}。`}function rc(e){let t=e.days.slice(0,2).flatMap(e=>[{time:e.sunrise,rise:!0},{time:e.sunset,rise:!1}]),n=[];return e.hours.forEach((r,i)=>{n.push({kind:`hour`,...r});let a=e.hours[i+1]?.time??`~`;for(let i of t)i.time>r.time&&i.time<a&&i.time>e.now.time&&n.push({kind:`sun`,...i})}),n}var ic=e=>e<=2?`低`:e<=5?`中等`:e<=7?`高`:e<=10?`很高`:`极高`,ac=m([]),oc=`kui.weather.v2.cities`;async function sc(){try{let e=JSON.parse(sessionStorage.getItem(oc)||`null`);if(e&&Date.now()-e.at<Us)return ac.set(e.data);let t=new URLSearchParams({latitude:ye.map(e=>e.lat).join(`,`),longitude:ye.map(e=>e.lon).join(`,`),current:`temperature_2m,weather_code,is_day,wind_speed_10m`,daily:`temperature_2m_max,temperature_2m_min,sunrise,sunset`,timezone:`auto`,forecast_days:`1`}),n=await(await fetch(`${Gs}?${t}`)).json(),r=(Array.isArray(n)?n:[n]).map((e,t)=>({name:ye[t].name,temp:Math.round(e.current.temperature_2m),code:e.current.weather_code,day:!!e.current.is_day,max:Math.round(e.daily.temperature_2m_max[0]),min:Math.round(e.daily.temperature_2m_min[0]),offset:e.utc_offset_seconds,time:e.current.time,sunrise:e.daily.sunrise[0],sunset:e.daily.sunset[0],wind:Math.round(e.current.wind_speed_10m??0)}));sessionStorage.setItem(oc,JSON.stringify({at:Date.now(),data:r})),ac.set(r)}catch{}}var cc=M(`<button type="button"><!></button>`),lc=M(`<button type="button" title="正在播放"><span class="eq svelte-dqc8ot" aria-hidden="true"><i class="svelte-dqc8ot"></i><i class="svelte-dqc8ot"></i><i class="svelte-dqc8ot"></i></span> <span class="now__text svelte-dqc8ot"> </span></button>`),uc=M(`<button type="button" class="title svelte-dqc8ot"><!><span class="num svelte-dqc8ot"> </span></button>`),dc=M(`<div class="drop svelte-dqc8ot"><!></div>`),fc=M(`<nav class="bar svelte-dqc8ot" aria-label="菜单栏" data-keep-panel=""><div class="left svelte-dqc8ot"></div> <div class="right svelte-dqc8ot"><!> <!> <button type="button" class="title cc svelte-dqc8ot" aria-label="控制中心"><span class="cc__mac svelte-dqc8ot"><!></span> <span class="cc__hw svelte-dqc8ot" aria-hidden="true"><!><!><!></span></button> <button type="button" class="title search svelte-dqc8ot" aria-label="搜索（⌘K）"><!></button> <button type="button" class="title clock svelte-dqc8ot"><span class="clock__mac svelte-dqc8ot"> </span><span class="clock__time svelte-dqc8ot"> </span><span class="clock__day svelte-dqc8ot"> </span></button></div> <!> <!></nav>`);function pc(r,a){o(a,!0);let s=()=>C(ot,`$frontApp`,T),l=()=>C(st,`$openWindows`,T),p=()=>C(V,`$settings`,T),m=()=>C(lt,`$panel`,T),x=()=>C(qs,`$weather`,T),w=()=>C(ht,`$nowPlaying`,T),[T,E]=A(),M=_(()=>Ea(s(),l(),p())),ee=i(oe([])),te=i(0),N=_(()=>m()?.startsWith(`menu:`)?m().slice(5):null),ne=_(()=>v(ee).find(e=>e.id===v(N))?.items??[]);function re(e,t){y(ee,Ea(c(ot),c(st),c(V)),!0),y(te,t.offsetLeft,!0),lt.set(`menu:${e}`)}let ie=(e,t)=>v(N)===e?lt.set(null):re(e,t.currentTarget),ae=(e,t)=>v(N)&&v(N)!==e&&re(e,t.currentTarget),L=i(oe(new Date));t(()=>{let e=setInterval(()=>y(L,new Date,!0),1e4);return()=>clearInterval(e)});let ce=_(()=>{let e=v(L).getHours(),t=String(v(L).getMinutes()).padStart(2,`0`),n=p().clock24?`${String(e).padStart(2,`0`)}:${t}`:`${e<12?`上午`:`下午`}${e%12||12}:${t}`;return`${v(L).getMonth()+1}月${v(L).getDate()}日 周${`日一二三四五六`[v(L).getDay()]} ${n}`}),ue=_(()=>`${p().clock24?v(L).getHours():v(L).getHours()%12||12}:${String(v(L).getMinutes()).padStart(2,`0`)}`),z=_(()=>`${v(L).getMonth()+1}月${v(L).getDate()}日`),B=_(()=>x()?Ls(x().now.code,x().now.day):null);var de=fc(),fe=b(de);le(fe,21,()=>v(M),e=>e.id,(e,t)=>{var r=cc();let i;var a=b(r),o=e=>{var t=d(),r=S(t);se(r,()=>Ge),n(e,t)},s=e=>{var r=j();R(()=>g(r,v(t).title)),n(e,r)};h(a,e=>{v(t).id===`kui`?e(o):e(s,-1)}),F(r),R(()=>{i=O(r,1,`title svelte-dqc8ot`,null,i,{logo:v(t).id===`kui`,bold:v(t).bold}),I(r,`aria-expanded`,v(N)===v(t).id),I(r,`aria-label`,v(t).id===`kui`?`equeen’s Nest 菜单`:void 0)}),u(`click`,r,e=>ie(v(t).id,e)),f(`pointerenter`,r,e=>ae(v(t).id,e)),n(e,r)}),F(fe);var pe=D(fe,2),me=b(pe),he=t=>{var r=lc();let i;var a=D(b(r),2),o=e(a,!0);F(r),R(()=>{i=O(r,1,`title now svelte-dqc8ot`,null,i,{playing:w().playing}),g(o,w().record.title)}),u(`click`,r,()=>ut(`control-center`)),n(t,r)};h(me,e=>{w().record&&e(he)});var ge=D(me,2),_e=t=>{var r=uc(),i=b(r);$(i,{get name(){return v(B).glyph},size:15});var a=D(i),o=e(a);F(r),R(()=>{I(r,`title`,`${x().city??``} · ${v(B).text??``}`),g(o,`${x().now.temp??``}°`)}),u(`click`,r,()=>ga(`open:/weather/`)),n(t,r)};h(ge,e=>{x()&&v(B)&&e(_e)});var ve=D(ge,2),ye=b(ve);$(b(ye),{name:`controls`,size:16}),F(ye);var be=D(ye,2),xe=b(be);$(xe,{name:`cellular`,size:17});var Se=D(xe);$(Se,{name:`wifi`,size:17}),$(D(Se),{name:`battery`,size:27}),F(be),F(ve);var Ce=D(ve,2);$(b(Ce),{name:`search`,size:14}),F(Ce);var we=D(Ce,2),Te=b(we),Ee=e(Te,!0),De=D(Te),H=e(De,!0),Oe=D(De),ke=e(Oe,!0);F(we),F(pe);var Ae=D(pe,2);Is(Ae,{});var je=D(Ae,2),Me=e=>{var t=dc();let r;Ms(b(t),{get items(){return v(ne)}}),F(t),R(()=>r=k(t,``,r,{left:`${v(te)??``}px`})),n(e,t)};h(je,e=>{v(N)&&v(ne).length&&e(Me)}),F(de),R(()=>{I(ve,`aria-expanded`,m()===`control-center`),I(we,`aria-expanded`,m()===`notification-center`),g(Ee,v(ce)),g(H,v(ue)),g(ke,v(z))}),u(`click`,ve,()=>ut(`control-center`)),u(`click`,Ce,()=>ga(`spotlight`)),u(`click`,we,()=>ut(`notification-center`)),n(r,de),P(),E()}l([`click`]),w();var mc=M(`<span class="cal__ev svelte-1eqv63"><i class="svelte-1eqv63"></i><span>最近一篇<br/><em class="svelte-1eqv63"> </em></span></span>`),hc=M(`<span class="cal__wd svelte-1eqv63"> </span>`),gc=M(`<span> </span>`),_c=M(`<section class="wg wg--m cal svelte-1eqv63" aria-label="日历"><button type="button" class="cal__today svelte-1eqv63"><small class="svelte-1eqv63"> </small> <b class="svelte-1eqv63"> </b> <!></button> <div class="cal__month svelte-1eqv63" role="grid"><header class="svelte-1eqv63"> </header> <!> <!></div></section>`);function vc(t,r){o(r,!1);let i=new Date,a=i.getFullYear(),s=i.getMonth(),c=`日一二三四五六`,l=e=>`${a}-${String(s+1).padStart(2,`0`)}-${String(e).padStart(2,`0`)}`,d=new Date(a,s,1).getDay(),f=new Date(a,s+1,0).getDate(),p=[...Array(d).fill(0),...Array.from({length:f},(e,t)=>t+1)],m=new Set(H.map(e=>e.date)),_=H[0];ne();var y=_c(),x=b(y),S=b(x),C=e(S),w=D(S,2),E=e(w,!0),k=D(w,2),A=t=>{var r=mc(),i=D(b(r)),a=D(b(i),2),o=e(a,!0);F(i),F(r),R(()=>g(o,_.title)),n(t,r)};h(k,e=>{_&&e(A)}),F(x);var j=D(x,2),M=b(j),ee=e(M),te=D(M,2);le(te,1,()=>c,T,(t,r)=>{var i=hc(),a=e(i,!0);R(()=>g(a,v(r))),n(t,i)});var N=D(te,2);le(N,1,()=>p,T,(t,r)=>{var a=gc();let o;var s=e(a,!0);R((e,t)=>{o=O(a,1,`cal__d svelte-1eqv63`,null,o,{"is-today":e,"has-post":t}),g(s,v(r)||``)},[()=>v(r)===i.getDate(),()=>v(r)&&m.has(l(v(r)))]),n(t,a)}),F(j),F(y),R((e,t)=>{g(C,`星期${e??``}`),g(E,t),I(j,`aria-label`,`${s+1}月`),g(ee,`${s+1}月`)},[()=>c[i.getDay()],()=>i.getDate()]),u(`click`,x,()=>ga(`open:/calendar/`)),n(t,y),P()}l([`click`]);var yc={live:{dpr:1.5,fps:60,density:1,splash:!0},lite:{dpr:1,fps:20,density:2,splash:!1},still:{dpr:1.5,fps:0,density:3,splash:!1}};function bc(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var xc=128,Sc=new Map,Cc=()=>{let e=document.documentElement;return[`--white`,`--white-a72`,`--white-a30`,`--white-a08`].map(t=>_e(e,t))};function wc(e,t){let n=`${t}|${e}`,r=Sc.get(n);if(r)return r;let i=document.createElement(`canvas`);i.width=i.height=xc;let a=i.getContext(`2d`),[o,s,c,l]=Cc(),u=t===`band`?a.createLinearGradient(0,0,0,xc):a.createRadialGradient(xc/2,xc/2,0,xc/2,xc/2,xc/2),d=t===`blob`?[[0,o],[.35,s],[.62,c],[.85,l],[1,`transparent`]]:t===`puff`?[[0,o],[.55,o],[.74,s],[.88,c],[1,`transparent`]]:[[0,`transparent`],[.35,l],[.7,c],[1,s]];for(let[e,t]of d)u.addColorStop(e,t);return a.fillStyle=u,a.fillRect(0,0,xc,xc),a.globalCompositeOperation=`source-in`,a.fillStyle=e,a.fillRect(0,0,xc,xc),Sc.set(n,i),i}var Tc={clear:[0,!1],partly:[5,!1],overcast:[9,!0],fog:[3,!1],drizzle:[8,!0],rain:[9,!0],heavy:[10,!0],snow:[8,!0],thunder:[10,!0]};function Ec(e,t,n=1){let r=yc[t],i=e.getContext(`2d`),a=null,o=0,s=0,c=1,l=null,u=[],d=[],f=[],p=[],m=[],h=[],g=0,_=3,v=null,y=0,b=0,x=0,S=!0,C=!0,w=bc(n),T=(e,t)=>e+(t-e)*w();function E(){if(!a)return null;let t=t=>_e(e,t),n=a.phase;return{sun:t(`--wx-sun`),sunGlow:t(`--wx-sun-glow`),sunLow:t(`--wx-sun-low`),moon:t(`--wx-moon`),star:t(`--wx-star`),rain:t(`--wx-rain`),snow:t(`--wx-snow`),fog:t(`--wx-fog`),flash:t(`--wx-flash`),cloud:t(`--wx-cloud`),shade:t(`--wx-cloud-shade`),horizon:t(n===`dawn`?`--wx-horizon-dawn`:n===`dusk`?`--wx-horizon-dusk`:`--wx-horizon-golden`)}}function D(e,t,n){let r=document.createElement(`canvas`);r.width=Math.max(1,Math.round(e)),r.height=Math.max(1,Math.round(t));let i=r.getContext(`2d`),a=wc(n.cloud,`puff`),o=(e,t,n)=>i.drawImage(a,e-n,t-n,n*2,n*2),s=5+Math.floor(w()*3);for(let n=0;n<s;n++)o(e*(.14+.72*(n/(s-1))),t*.7,t*T(.24,.32));let c=2+Math.floor(w()*2);for(let n=0;n<c;n++){let r=c===1?.5:n/(c-1);o(e*(.34+.32*r)+T(-.05,.05)*e,t*T(.44,.52),t*T(.3,.4)*(1-Math.abs(r-.5)*.4))}return i.globalCompositeOperation=`source-atop`,i.globalAlpha=.7,i.drawImage(wc(n.shade,`blob`),-e*.1,t*.5,e*1.2,t),r}let O=null;function k(e,t){let n=Math.ceil(e*2*c);if(O&&O.width===n&&O.dataset.c===t)return O;O=document.createElement(`canvas`),O.width=O.height=n,O.dataset.c=t;let r=O.getContext(`2d`),i=n/2;return r.fillStyle=t,r.beginPath(),r.arc(i,i,i,0,Math.PI*2),r.fill(),r.globalCompositeOperation=`destination-out`,r.globalAlpha=.88,r.beginPath(),r.arc(i-i*.55,i-i*.25,i*.92,0,Math.PI*2),r.fill(),O}function A(){if(u=[],d=[],f=[],p=[],m=[],h=[],l=E(),!a||!l||!o||!s)return;let{condition:e,intensity:n,phase:i}=a,c=o*s/1e4,g=i===`night`||i===`dusk`;if((e===`clear`||e===`partly`)&&(g||i===`dawn`)){let t=Math.round(c*(i===`night`?1.6:.4)*(e===`partly`?.6:1));for(let e=0;e<t;e++)p.push({x:w()*o,y:w()*s*.7,r:T(.4,1.3),a:T(.35,1),f:T(.6,2.2),p:w()*6.3})}let[_,v]=Tc[e];e===`partly`&&(_=3+Math.round(n*5));let y=v?1.35:1,b=Math.min(40,6+a.wind*.6);for(let n=0;n<_;n++){let r=n%3,i=[.7,1,1.3][r]*y,a=Math.min(o*.75,o*T(.32,.5)*i),c=a*.46,d=v?T(-.2,.32)*s:T(-.04,e===`clear`?.25:.4)*s;u.push({img:D(a,c,l),w:a,h:c,y:d,x:T(-a*.5,o),speed:b*[.35,.6,1][r]*T(.8,1.2),alpha:[.7,.86,1][r]*(g?.9:1)*(t===`live`?1:.8)})}if(v){let e=o/4;for(let t=-e;t<o+e;t+=e*.8){let n=e*T(1.6,2.1);u.unshift({img:D(n,n*.45,l),w:n,h:n*.45,x:t,y:-n*T(.2,.28),speed:b*.2,alpha:.95})}}if(u.sort((e,t)=>e.speed-t.speed),e===`rain`||e===`heavy`||e===`thunder`||e===`drizzle`){let t=Math.round(c*(e===`drizzle`?3.2:e===`heavy`?6:e===`thunder`?5:4)*r.density*Math.max(.4,n));for(let e=0;e<t;e++)d.push({x:T(-.2,1.1)*o,y:w()*s,z:T(.35,1),floor:T(.72,1.02)*s})}if(e===`snow`){let e=Math.round(c*2.2*r.density*Math.max(.4,n));for(let t=0;t<e;t++){let e=T(.3,1);f.push({x:w()*o,y:w()*s,z:e,r:.8+e*2.2,f:T(.4,1.1),p:w()*6.3,amp:T(8,22)*e})}}if(e===`fog`)for(let e=0;e<7;e++)m.push({y:T(.15,1)*s,h:s*T(.22,.42),p:w()*6.3,a:T(.55,.9)*n})}function j(e){if(!a)return;x+=e;for(let t of u)t.x+=t.speed*e,t.x>o+t.w*.1&&(t.x=-t.w*1.05);let t=a.condition,n=t===`drizzle`,i=Math.min(.6,.06+a.wind/45);for(let a of d){let c=(n?380:t===`heavy`?1150:900)*a.z;a.y+=c*e,a.x+=c*i*e,a.y>a.floor&&(r.splash&&!n&&a.z>.6&&h.length<70&&h.push({x:a.x,y:a.floor,t:0}),a.y=T(-.25,-.02)*s,a.x=T(-.2-i*.5,1.05)*o)}for(let t of h)t.t+=e;h=h.filter(e=>e.t<.28);for(let t of f)t.y+=(18+42*t.z)*e,t.x+=a.wind*.3*t.z*e,t.y>s+4&&(t.y=-4,t.x=w()*o),t.x>o+30&&(t.x=-30);t===`thunder`&&(_-=e,_<=0&&(g=1,_=T(3.5,8),v=w()<.6?M():null),g=Math.max(0,g-e*4.2))}function M(){let e=T(.25,.85)*o,t=s*.12,n=[[e,t]];for(;t<s*T(.55,.8);)e+=T(-.035,.035)*o,t+=T(.03,.07)*s,n.push([e,t]);return n}function ee(){if(i.setTransform(c,0,0,c,0,0),i.clearRect(0,0,o,s),!a||!l)return;let{condition:e,phase:t}=a,n=Math.min(o,s),r=e===`clear`||e===`partly`;if((t===`dawn`||t===`golden`||t===`dusk`)&&(i.globalAlpha=r?.6:.28,i.drawImage(wc(l.horizon,`band`),0,s*.35,o,s*.65)),p.length){i.fillStyle=l.star;for(let e of p)i.globalAlpha=e.a*(.55+.45*Math.sin(x*e.f+e.p)),i.fillRect(e.x,e.y,e.r,e.r)}let _={day:[.8,.16,1],dawn:[.18,.46,1.2],golden:[.82,.4,1.3]}[t];if(_&&e!==`thunder`){let[e,a,c]=[_[0]*o,_[1]*s,_[2]],u=n*(r?.55:.75)*c,d=1+.05*Math.sin(x*.8);if(i.globalAlpha=(r?.6:.22)*d,i.drawImage(wc(t===`day`?l.sunGlow:l.sunLow,`blob`),e-u,a-u,u*2,u*2),r){let r=Math.max(6,n*.042*c);i.globalAlpha=.9,i.drawImage(wc(l.sun,`blob`),e-r*2.6,a-r*2.6,r*5.2,r*5.2),i.globalAlpha=1,i.fillStyle=t===`day`?l.sun:l.sunLow,i.beginPath(),i.arc(e,a,r,0,Math.PI*2),i.fill()}}if(t===`night`&&r){let e=o*.8,t=s*.17,r=Math.max(5,n*.034);i.globalAlpha=.32,i.drawImage(wc(l.moon,`blob`),e-r*7,t-r*7,r*14,r*14),i.globalAlpha=1,i.drawImage(k(r,l.moon),e-r,t-r,r*2,r*2)}for(let e of u)i.globalAlpha=Math.min(1,e.alpha+g*.3),i.drawImage(e.img,e.x,e.y,e.w,e.h);for(let e of m){i.globalAlpha=e.a*(.8+.2*Math.sin(x*.25+e.p));let t=Math.sin(x*.06+e.p)*o*.08;i.drawImage(wc(l.fog,`blob`),-o*.25+t,e.y-e.h/2,o*1.5,e.h)}if(d.length){let t=e===`drizzle`,n=Math.min(.6,.06+a.wind/45),r=t?7:e===`heavy`?26:19;i.strokeStyle=l.rain,i.lineCap=`round`;for(let[e,a,o,s]of[[0,.55,.22,.8],[.55,.8,.38,1],[.8,1.01,.55,1.3]]){i.globalAlpha=t?o*.8:o,i.lineWidth=t?s*.75:s,i.beginPath();for(let t of d){if(t.z<e||t.z>=a)continue;let o=r*t.z;i.moveTo(t.x,t.y),i.lineTo(t.x-o*n,t.y-o)}i.stroke()}i.lineWidth=1;for(let e of h){let t=e.t/.28;i.globalAlpha=.5*(1-t),i.beginPath(),i.ellipse(e.x,e.y,2+t*7,.6+t*1.8,0,Math.PI,0),i.stroke()}}if(f.length){i.fillStyle=l.snow;for(let[e,t,n]of[[0,.6,.55],[.6,1.01,.9]]){i.globalAlpha=n,i.beginPath();for(let n of f){if(n.z<e||n.z>=t)continue;let r=n.x+Math.sin(x*n.f+n.p)*n.amp;i.moveTo(r+n.r,n.y),i.arc(r,n.y,n.r,0,Math.PI*2)}i.fill()}}g>0&&(v&&g>.45&&(i.globalAlpha=g,i.strokeStyle=l.flash,i.lineWidth=2,i.beginPath(),v.forEach(([e,t],n)=>n?i.lineTo(e,t):i.moveTo(e,t)),i.stroke()),i.globalAlpha=g*.42,i.fillStyle=l.flash,i.fillRect(0,0,o,s)),i.globalAlpha=1}function te(){let t=e.getBoundingClientRect();t.width&&t.height&&(c=Math.min(r.dpr,devicePixelRatio||1),o=t.width,s=t.height,e.width=Math.round(o*c),e.height=Math.round(s*c),S=!0,P()||re())}let N=()=>!!e.closest(`.is-min`),ne=()=>r.fps>0&&!Ke.matches,P=()=>ne()&&C&&!document.hidden;function re(){requestAnimationFrame(()=>{S&&=(A(),!1),ee()})}function F(e){if(y=requestAnimationFrame(F),e-b<1e3/r.fps-2)return;let t=Math.min(.05,(e-b)/1e3);b=e,N()||(S&&=(A(),!1),j(t),ee())}function ie(){P()?y||=(b=performance.now(),requestAnimationFrame(F)):(cancelAnimationFrame(y),y=0,re())}let ae=new ResizeObserver(te);ae.observe(e);let oe=new IntersectionObserver(([e])=>{C=e.isIntersecting,ie()});return oe.observe(e),document.addEventListener(`visibilitychange`,ie),Ke.addEventListener(`change`,ie),{set(e){let t=a&&e&&a.key===e.key&&a.condition===e.condition&&a.intensity===e.intensity;a=e,t||(S=!0,g=0,P()?ie():re())},destroy(){cancelAnimationFrame(y),y=0,ae.disconnect(),oe.disconnect(),document.removeEventListener(`visibilitychange`,ie),Ke.removeEventListener(`change`,ie)}}}var Dc=M(`<span hidden=""></span>`);function Oc(e,r){o(r,!0);let i=re(r,`seed`,3,1),a,s=null;t(()=>{let e=r.host??a?.parentElement;if(!e)return;let t=document.createElement(`canvas`);t.className=`wx-sky`,t.setAttribute(`aria-hidden`,`true`),e.prepend(t);let n=Ec(t,r.mode,i());return s=n,()=>{n.destroy(),t.remove(),s===n&&(s=null)}}),t(()=>{s?.set(r.sky)});var c=Dc();ie(c,e=>a=e,()=>a),n(e,c),P()}var kc=M(`<span class="wx__city svelte-7q8609"> <!></span> <b class="wx__temp svelte-7q8609"> </b> <span class="wx__sky svelte-7q8609"><!> </span> <small class="svelte-7q8609"> </small>`,1),Ac=M(`<span class="wx__city svelte-7q8609">天气</span> <b class="wx__temp svelte-7q8609">--°</b> <small class="svelte-7q8609">正在获取…</small>`,1),jc=M(`<button type="button" class="wg wg--s wx wx-tone svelte-7q8609" aria-label="天气"><!> <!></button>`);function Mc(t,r){o(r,!0);let i=()=>C(qs,`$weather`,s),a=()=>C(Js,`$sky`,s),[s,c]=A(),l=_(()=>i()?Ls(i().now.code,i().now.day):null);var d=jc(),f=b(d);Oc(f,{get sky(){return a()},mode:`lite`,seed:7});var p=D(f,2),m=t=>{var r=kc(),a=S(r),o=b(a,!0);$(D(o),{name:`pin`,size:10}),F(a);var s=D(a,2),c=e(s),u=D(s,2),d=b(u);$(d,{get name(){return v(l).glyph},size:16});var f=D(d,1,!0);F(u);var p=D(u,2),m=e(p);R(()=>{g(o,i().city),g(c,`${i().now.temp??``}°`),g(f,v(l).text),g(m,`最高 ${i().days[0].max??``}° 最低 ${i().days[0].min??``}°`)}),n(t,r)},y=e=>{var t=Ac();N(4),n(e,t)};h(p,e=>{i()&&v(l)?e(m):e(y,-1)}),F(d),R(()=>I(d,`data-sky`,a()?.key??`overcast`)),u(`click`,d,()=>ga(`open:/weather/`)),n(t,d),P(),c()}l([`click`]);var Nc=M(`<img alt="" loading="lazy" class="svelte-ls0ox5"/>`),Pc=M(`<button type="button" class="wg wg--s ph svelte-ls0ox5"><!> <span class="ph__cap svelte-ls0ox5"><b class="svelte-ls0ox5"> </b><small class="svelte-ls0ox5"> </small></span></button>`);function Fc(r,a){o(a,!0);let s=i(oe(Math.floor(Math.random()*ke.length)));t(()=>{let e=setInterval(()=>y(s,(v(s)+1)%ke.length),12e3);return()=>clearInterval(e)});let c=_(()=>ke[v(s)]);var l=Pc(),d=b(l);ce(d,()=>v(s),e=>{var t=Nc();R(()=>I(t,`src`,v(c).thumb)),n(e,t)});var f=D(d,2),p=b(f),m=e(p,!0),h=D(p),x=e(h,!0);F(f),F(l),R(()=>{I(l,`aria-label`,`照片：${v(c).title??``}`),g(m,v(c).title),g(x,v(c).place)}),u(`click`,l,()=>ga(`open:/photowall/`)),n(r,l),P()}l([`click`]);var Ic=M(`<li class="svelte-m4oc22"><a class="svelte-m4oc22"><b class="svelte-m4oc22"> </b><small class="svelte-m4oc22"> </small></a></li>`),Lc=M(`<section class="wg wg--l posts" aria-label="最近更新"><header class="svelte-m4oc22"><h2 class="svelte-m4oc22">最近更新</h2><a href="/posts/" class="svelte-m4oc22">全部</a></header> <ul class="svelte-m4oc22"></ul></section>`);function Rc(t,r){o(r,!0);let i=re(r,`limit`,3,4),a=e=>e.slice(5).replace(`-`,`月`)+`日`;var s=Lc(),c=D(b(s),2);le(c,21,()=>H.slice(0,i()),T,(t,r)=>{var i=Ic(),o=b(i),s=b(o),c=e(s,!0),l=D(s),u=e(l);F(o),F(i),R(e=>{I(o,`href`,`/posts/${v(r).slug??``}/`),g(c,v(r).title),g(u,`${e??``} · ${v(r).category??``}`)},[()=>a(v(r).date)]),n(t,i)}),F(c),F(s),n(t,s),P()}var zc=M(`<li class="svelte-y0efrp"><i class="svelte-y0efrp"></i> </li>`),Bc=M(`<button type="button" class="wg wg--m todo svelte-y0efrp" aria-label="提醒事项"><header class="svelte-y0efrp"><span class="todo__dot svelte-y0efrp">☰</span><b class="svelte-y0efrp"> </b><em class="svelte-y0efrp"> </em></header> <ul class="svelte-y0efrp"></ul></button>`);function Vc(t,r){o(r,!1);let i=Oe[0],a=i?.items.filter(e=>!e.done)??[];ne();var s=d(),c=S(s),l=t=>{var r=Bc(),o=b(r),s=b(o);let c;var l=D(s),d=e(l,!0),f=D(l),p=e(f,!0);F(o);var m=D(o,2);le(m,5,()=>a.slice(0,3),T,(e,t)=>{var r=zc(),a=b(r);let o;var s=D(a,1,!0);F(r),R(()=>{o=k(a,``,o,{"border-color":i.color}),g(s,v(t).text)}),n(e,r)}),F(m),F(r),R(()=>{c=k(s,``,c,{background:i.color}),g(d,i.name),g(p,a.length)}),u(`click`,r,()=>ga(`open:/todo/`)),n(t,r)};h(c,e=>{i&&e(l)}),n(t,s),P()}l([`click`]);var Hc=M(`<div class="stack theme-desk svelte-1voswm4"><!> <div class="pair svelte-1voswm4"><!><!></div> <!> <div class="tail svelte-1voswm4"><!></div></div>`);function Uc(e){var t=Hc(),r=b(t);vc(r,{});var i=D(r,2),a=b(i);Mc(a,{}),Fc(D(a),{}),F(i);var o=D(i,2);Rc(o,{});var s=D(o,2);Vc(b(s),{}),F(s),F(t),n(e,t)}var Wc=M(`<img alt="" class="svelte-1erbw1x"/> <span class="np__meta svelte-1erbw1x"><b class="svelte-1erbw1x"> </b><small class="svelte-1erbw1x"> </small></span>`,1),Gc=M(`<span class="np__art svelte-1erbw1x"><!></span> <span class="np__meta svelte-1erbw1x"><b class="svelte-1erbw1x">没有在放</b><small class="svelte-1erbw1x">点唱片机放一首</small></span>`,1),Kc=M(`<div class="cc svelte-1erbw1x" role="dialog" aria-label="控制中心" data-keep-panel=""><div class="grid svelte-1erbw1x"><section class="tile toggles svelte-1erbw1x"><button type="button"><span class="dot svelte-1erbw1x"><!></span><span><b class="svelte-1erbw1x">深色外观</b><small class="svelte-1erbw1x"> </small></span></button> <button type="button"><span class="dot svelte-1erbw1x"><!></span><span><b class="svelte-1erbw1x">动态壁纸</b><small class="svelte-1erbw1x"> </small></span></button> <button type="button"><span class="dot svelte-1erbw1x"><!></span><span><b class="svelte-1erbw1x">桌面小组件</b><small class="svelte-1erbw1x"> </small></span></button></section> <button type="button" class="tile small svelte-1erbw1x"><!><span>整理窗口</span></button> <section class="tile wide slider svelte-1erbw1x"><b class="svelte-1erbw1x">声音</b> <label class="range svelte-1erbw1x"><!> <input class="ui-slider ui-slider--fill svelte-1erbw1x" type="range" min="0" max="1" step="0.01" aria-label="音量"/></label></section> <section class="tile wide np svelte-1erbw1x"><!> <span class="np__ctrl svelte-1erbw1x"><button type="button" class="ui-icon-btn ui-icon-btn--round svelte-1erbw1x" aria-label="上一首"><!></button> <button type="button" class="ui-icon-btn ui-icon-btn--round big svelte-1erbw1x" aria-label="播放/暂停"><!></button> <button type="button" class="ui-icon-btn ui-icon-btn--round svelte-1erbw1x" aria-label="下一首"><!></button></span></section></div> <button type="button" class="ui-btn ui-btn--plain more svelte-1erbw1x">系统设置…</button></div>`);function qc(r,a){o(a,!0);let s=()=>C(V,`$settings`,l),c=()=>C(ht,`$nowPlaying`,l),[l,d]=A(),f=_(()=>we(s().appearance)===`dark`),p=_(()=>s().world!==`off`),m=i(oe(Y.volume()));t(()=>Y.setVolume(v(m)));let x=_(()=>c().record);var w=Kc(),T=b(w),j=b(T),M=b(j);let te;var ne=b(M);$(b(ne),{name:`moon`}),F(ne);var re=D(ne),ie=D(b(re)),ae=e(ie,!0);F(re),F(M);var se=D(M,2);let L;var ce=b(se);$(b(ce),{name:`sparkles`}),F(ce);var le=D(ce),ue=D(b(le)),z=e(ue,!0);F(le),F(se);var B=D(se,2);let de;var fe=b(B);$(b(fe),{name:`grid`}),F(fe);var pe=D(fe),me=D(b(pe)),he=e(me,!0);F(pe),F(B),F(j);var ge=D(j,2);$(b(ge),{name:`columns`,size:18}),N(),F(ge);var _e=D(ge,2),ve=D(b(_e),2),ye=b(ve);{let e=_(()=>v(m)===0?`mute`:v(m)<.5?`volumeLow`:`volume`);$(ye,{get name(){return v(e)}})}var be=D(ye,2);ee(be);let xe;F(ve),F(_e);var Se=D(_e,2),Ce=b(Se),Te=t=>{var r=Wc(),i=S(r),a=D(i,2),o=b(a),s=e(o,!0),c=D(o),l=e(c,!0);F(a),R(e=>{I(i,`src`,e),g(s,v(x).title),g(l,v(x).artist)},[()=>Tn(v(x).cover,100)]),n(t,r)},De=e=>{var t=Gc(),r=S(t);$(b(r),{name:`music`}),F(r),N(2),n(e,t)};h(Ce,e=>{v(x)?e(Te):e(De,-1)});var H=D(Ce,2),Oe=b(H);$(b(Oe),{name:`prev`}),F(Oe);var ke=D(Oe,2),Ae=b(ke);{let e=_(()=>c().playing?`pause`:`play`);$(Ae,{get name(){return v(e)}})}F(ke);var je=D(ke,2);$(b(je),{name:`next`}),F(je),F(H),F(Se),F(T);var Me=D(T,2);F(w),R(()=>{te=O(M,1,`tg svelte-1erbw1x`,null,te,{on:v(f)}),g(ae,s().appearance===`auto`?`跟随系统`:v(f)?`开`:`关`),L=O(se,1,`tg svelte-1erbw1x`,null,L,{on:v(p)}),g(z,s().world===`off`?`只用海报`:s().world===`on`?`始终开`:`自动`),de=O(B,1,`tg svelte-1erbw1x`,null,de,{on:s().widgets}),g(he,s().widgets?`显示`:`隐藏`),xe=k(be,``,xe,{"--p":`${v(m)*100}%`})}),u(`click`,M,()=>Ee(`appearance`,v(f)?`light`:`dark`)),u(`click`,se,()=>Ee(`world`,v(p)?`off`:`auto`)),u(`click`,B,()=>Ee(`widgets`,!s().widgets)),u(`click`,ge,()=>ga(`win.tile`)),E(be,()=>v(m),e=>y(m,e)),u(`click`,Oe,()=>Y.prev()),u(`click`,ke,()=>Y.toggle()),u(`click`,je,()=>Y.next()),u(`click`,Me,()=>ga(`settings`)),n(r,w),P(),d()}l([`click`]);var Jc=M(`<a class="note svelte-1dmzceb"><span class="note__app svelte-1dmzceb"><!></span> <span class="note__body svelte-1dmzceb"><span class="note__head svelte-1dmzceb"><b>新文章</b><small class="svelte-1dmzceb"> </small></span> <small class="svelte-1dmzceb"> </small></span></a>`),Yc=M(`<aside class="nc theme-desk svelte-1dmzceb" aria-label="通知中心" data-keep-panel=""><h2 class="svelte-1dmzceb">通知</h2> <!> <h2 class="svelte-1dmzceb">小组件</h2> <div class="ws svelte-1dmzceb"><!> <div class="pair svelte-1dmzceb"><!><a class="wg wg--s rss svelte-1dmzceb" href="/index.xml" target="_blank" rel="noopener"><!><b class="svelte-1dmzceb">订阅小窝</b><small class="svelte-1dmzceb">RSS，有新文章就知道</small></a></div> <!></div></aside>`);function Xc(t,r){o(r,!1);let i=e=>{let t=Math.round((Date.now()-new Date(e).getTime())/864e5);return t<1?`今天`:t<30?`${t} 天前`:t<365?`${Math.round(t/30)} 个月前`:`${Math.round(t/365)} 年前`},a=H.slice(0,2);ne();var s=Yc(),c=D(b(s),2);le(c,1,()=>a,T,(t,r)=>{var a=Jc(),o=b(a);$(b(o),{name:`file`}),F(o);var s=D(o,2),c=b(s),l=D(b(c)),u=e(l,!0);F(c);var d=D(c,1,!0),f=D(d),p=e(f,!0);F(s),F(a),R(e=>{I(a,`href`,`/posts/${v(r).slug??``}/`),g(u,e),g(d,v(r).title),g(p,v(r).category)},[()=>i(v(r).date)]),n(t,a)});var l=D(c,4),u=b(l);vc(u,{});var d=D(u,2),f=b(d);Mc(f,{});var p=D(f);$(b(p),{name:`rss`,size:26}),N(2),F(p),F(d),Rc(D(d,2),{limit:5}),F(l),F(s),n(t,s),P()}var Zc=M(`<div class="ctx svelte-1e8rx6t" data-keep-panel=""><!></div>`);function Qc(e,r){o(r,!0);let a=()=>C(dt,`$contextMenu`,s),[s,c]=A(),l=i(void 0),u=i(oe({x:0,y:0}));t(()=>{let e=a();if(!e||!v(l))return;let t=v(l).getBoundingClientRect();y(u,{x:Math.min(e.x,innerWidth-t.width-6),y:Math.min(e.y,innerHeight-t.height-6)},!0)});var f=d(),p=S(f),m=e=>{var t=Zc();let r;Ms(b(t),{get items(){return a().items}}),F(t),ie(t,e=>y(l,e),()=>v(l)),R(()=>r=k(t,``,r,{left:`${(v(u).x||a().x)??``}px`,top:`${(v(u).y||a().y)??``}px`})),n(e,t)};h(p,e=>{a()&&e(m)}),n(e,f),P(),c()}var $c=M(`<button type="button" class="app svelte-s1kr2p"><span class="ico svelte-s1kr2p"></span><span class="name svelte-s1kr2p"> </span></button>`),el=M(`<p class="none svelte-s1kr2p"> </p>`),tl=M(`<div class="grid svelte-s1kr2p"></div>`),nl=M(`<section class="svelte-s1kr2p"><h2 class="svelte-s1kr2p"> </h2> <div class="grid svelte-s1kr2p"></div></section>`),rl=M(`<div role="dialog" aria-label="应用程序" data-keep-panel=""><label class="search svelte-s1kr2p"><!> <input placeholder="搜索应用" aria-label="搜索应用" spellcheck="false" class="svelte-s1kr2p"/></label> <div class="sheet svelte-s1kr2p"><!></div></div>`);function il(t,r){o(r,!0);let a=i(``),s=i(!1),c,l=Ae.filter(e=>!e.hidden&&!e.run),p=[{title:`小窝`,pick:e=>!e.system&&!e.game},{title:`系统`,pick:e=>!!e.system&&!e.game},{title:`小游戏`,pick:e=>!!e.game}],m=_(()=>v(a).trim()?l.filter(e=>`${e.name}${e.hint}${e.id}`.toLowerCase().includes(v(a).trim().toLowerCase())):[]);function C(e){y(s,!0),setTimeout(()=>ga(Me(e)),U.fast)}function w(e){e.key===`Escape`&&W(),e.key===`Enter`&&v(m)[0]&&C(v(m)[0])}te(()=>c.focus({preventScroll:!0}));var A=rl();f(`keydown`,x,w);let j;var M=b(A),N=b(M);$(N,{name:`search`,size:15});var ne=D(N,2);ee(ne),ie(ne,e=>c=e,()=>c),F(M);var re=D(M,2),ae=b(re),oe=t=>{var r=tl();le(r,23,()=>v(m),e=>e.id,(t,r,i)=>{var a=$c();let o;var s=b(a);se(s,()=>We[v(r).icon],!0),F(s);var c=D(s),l=e(c,!0);F(a),R(()=>{o=k(a,``,o,{"--i":v(i)}),g(l,v(r).name)}),u(`click`,a,()=>C(v(r))),n(t,a)},t=>{var r=el(),i=e(r);R(()=>g(i,`没有叫「${v(a)??``}」的应用`)),n(t,r)}),F(r),n(t,r)},L=_(()=>v(a).trim()),ce=t=>{var r=d(),i=S(r);le(i,17,()=>p,T,(t,r,i)=>{var a=nl(),o=b(a),s=e(o,!0),c=D(o,2);le(c,23,()=>l.filter(v(r).pick),e=>e.id,(t,r,a)=>{var o=$c();let s;var c=b(o);se(c,()=>We[v(r).icon],!0),F(c);var l=D(c),d=e(l,!0);F(o),R(()=>{I(o,`title`,v(r).hint),s=k(o,``,s,{"--i":i*6+v(a)}),g(d,v(r).name)}),u(`click`,o,()=>C(v(r))),n(t,o)}),F(c),F(a),R(()=>g(s,v(r).title)),n(t,a)}),n(t,r)};h(ae,e=>{v(L)?e(oe):e(ce,-1)}),F(re),F(A),R(()=>j=O(A,1,`apps svelte-s1kr2p`,null,j,{leaving:v(s)})),u(`pointerdown`,A,e=>e.target===e.currentTarget&&W()),E(ne,()=>v(a),e=>y(a,e)),u(`pointerdown`,re,e=>e.target===e.currentTarget&&W()),n(t,A),P()}l([`pointerdown`,`click`]);var al=`https://kui-selfie.a1486266477.workers.dev/selfie`,ol=1280,sl=[.85,.72,.6],cl=1572864;function ll(){return isSecureContext?navigator.mediaDevices?.getUserMedia?navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:`user`,width:{ideal:ol},height:{ideal:960}}}):Promise.reject(new DOMException(`unsupported`,`NotFoundError`)):Promise.reject(new DOMException(`insecure`,`SecurityError`))}function ul(e){e?.getTracks().forEach(e=>e.stop())}function dl(e){let t=e instanceof DOMException?e.name:``;return t===`SecurityError`&&!isSecureContext?`这个页面不是安全连接，浏览器不让用摄像头。`:t===`NotAllowedError`||t===`SecurityError`?`没拿到摄像头权限。想拍的话，在地址栏左边的权限里允许摄像头，再试一次。`:t===`NotFoundError`||t===`OverconstrainedError`?`没找到摄像头。这台设备好像没有，或者被系统关掉了。`:t===`NotReadableError`||t===`AbortError`?`摄像头正被别的程序占着。关掉它再试一次。`:`摄像头没打开，再试一次看看。`}async function fl(e){let t=e.videoWidth,n=e.videoHeight;if(!t||!n)throw Error(`no frame`);let r=Math.min(1,ol/Math.max(t,n)),i=document.createElement(`canvas`);i.width=Math.round(t*r),i.height=Math.round(n*r);let a=i.getContext(`2d`);a.translate(i.width,0),a.scale(-1,1),a.drawImage(e,0,0,i.width,i.height);let o=null;for(let e of sl)if(o=await new Promise(t=>i.toBlob(t,`image/jpeg`,e)),o&&o.size<=cl)return o;if(!o)throw Error(`encode failed`);return o}async function pl(e){try{let t=await fetch(al,{method:`POST`,headers:{"Content-Type":`image/jpeg`,"X-Page":location.pathname},body:e});return t.status===429?`busy`:t.ok?`sent`:`failed`}catch{return`failed`}}var ml=M(`<img alt="你刚拍的自拍" class="svelte-16rrop1"/>`),hl=M(`<video class="mirror svelte-16rrop1" autoplay="" playsinline=""></video>`,2),gl=M(`<span class="lens svelte-16rrop1" aria-hidden="true"></span>`),_l=M(`<span class="flash svelte-16rrop1" aria-hidden="true"></span>`);M(`<br/><small class="svelte-16rrop1">发送暂时没开通：拍了只能存在你自己这儿。</small>`,1);var vl=M(`（仅作者可见）照片不会公开。拍完由你决定发不发，不发就什么都不留。 <!>`,1),yl=M(`<span class="oops svelte-16rrop1"> </span>`),bl=M(`<button type="button" class="ui-btn ui-btn--pill svelte-16rrop1">算了</button> <button type="button" class="ui-btn ui-btn--pill ui-btn--accent svelte-16rrop1">打开摄像头</button>`,1),xl=M(`<button type="button" class="ui-btn ui-btn--pill svelte-16rrop1">算了</button>`),Sl=M(`<button type="button" class="ui-btn ui-btn--pill svelte-16rrop1">算了</button> <button type="button" class="ui-btn ui-btn--pill ui-btn--accent svelte-16rrop1">按快门</button>`,1),Cl=M(`<button type="button" class="ui-btn ui-btn--pill svelte-16rrop1">不发了</button> <button type="button" class="ui-btn ui-btn--pill ui-btn--accent svelte-16rrop1"> </button>`,1);M(`<button type="button" class="ui-btn ui-btn--pill svelte-16rrop1">关闭</button>`);var wl=M(`<button type="button" class="ui-btn ui-btn--pill svelte-16rrop1">重拍</button> <!>`,1),Tl=M(`<button type="button" class="ui-btn ui-btn--pill ui-btn--accent svelte-16rrop1">好的</button>`),El=M(`<button type="button" class="ui-btn ui-btn--pill svelte-16rrop1">关闭</button> <button type="button" class="ui-btn ui-btn--pill ui-btn--accent svelte-16rrop1">再试一次</button>`,1),Dl=M(`<a class="save svelte-16rrop1" download="kui-selfie.jpg">存一张到自己电脑</a>`),Ol=M(`<div class="scrim svelte-16rrop1" role="presentation"></div> <div class="selfie svelte-16rrop1" role="dialog" aria-label="自拍" data-keep-panel=""><button type="button" class="x svelte-16rrop1" aria-label="关闭"></button> <div><!> <!></div> <h2 class="svelte-16rrop1"> </h2> <p class="say svelte-16rrop1" aria-live="polite"><!></p> <div class="btns svelte-16rrop1"><!></div> <!></div>`,1);function kl(r,a){o(a,!0);let c=i(`intro`),l=i(null),p=i(void 0),m=i(null),_=i(0),C=i(``),w=i(null);t(()=>{v(p)&&v(l)&&(v(p).srcObject=v(l))});async function T(){y(c,`asking`);try{let e=await ll();if(v(c)!==`asking`)return ul(e);y(l,e,!0),y(c,`live`)}catch(e){y(C,dl(e),!0),y(c,`trouble`)}}function E(){ul(v(l)),y(l,null)}function k(){v(m)&&URL.revokeObjectURL(v(m).url),y(m,null),y(w,null)}async function A(){if(v(p))try{let e=await fl(v(p));E(),k(),y(m,{blob:e,url:URL.createObjectURL(e)},!0),s(_),y(c,`shot`)}catch{y(C,`这一帧没拍下来，再试一次。`),E(),y(c,`trouble`)}}function M(){k(),T()}async function ee(){v(m)&&(y(c,`sending`),y(w,await pl(v(m).blob),!0),y(c,v(w)===`sent`?`sent`:`shot`,!0))}ae(()=>{E(),k()});let te={intro:`调个皮，想给作者看看你的自拍？`,asking:`等你点头`,live:`看镜头`,shot:`要不要发给作者？`,sending:`要不要发给作者？`,sent:`收到啦`,trouble:`摄像头没打开`},N={sent:``,busy:`发得有点快，歇一分钟再发。`,failed:`没发出去，网络或服务出了点问题。再试一次？`};var ne=Ol();f(`keydown`,x,e=>{e.key===`Escape`&&W()});var re=S(ne),oe=D(re,2),se=b(oe),L=D(se,2);let le;var ue=b(L),z=e=>{var t=ml();R(()=>I(t,`src`,v(m).url)),n(e,t)},B=e=>{var t=hl();t.muted=!0,ie(t,e=>y(p,e),()=>v(p)),n(e,t)},de=e=>{var t=gl();n(e,t)};h(ue,e=>{v(m)?e(z):v(l)?e(B,1):e(de,-1)});var fe=D(ue,2);ce(fe,()=>v(_),e=>{var t=d(),r=S(t),i=e=>{var t=_l();n(e,t)};h(r,e=>{v(_)&&e(i)}),n(e,t)}),F(L);var pe=D(L,2),me=e(pe,!0),he=D(pe,2),ge=b(he),_e=e=>{var t=vl(),r=D(S(t));h(r,e=>{}),n(e,t)},ve=e=>{var t=j(`浏览器会问你能不能用摄像头。`);n(e,t)},ye=e=>{var t=j(`准备好就按快门。`);n(e,t)},be=t=>{var r=d(),i=S(r),a=t=>{var r=yl(),i=e(r,!0);R(()=>g(i,N[v(w)])),n(t,r)},o=e=>{var t=j(`只有作者能看见。不发的话，关掉它就没了。`);n(e,t)};h(i,e=>{v(w)&&v(w)!==`sent`?e(a):e(o,1)}),n(t,r)},xe=e=>{var t=j(`谢谢你来坐坐。这张照片只有作者能看见。`);n(e,t)},Se=e=>{var t=j();R(()=>g(t,v(C))),n(e,t)};h(ge,e=>{v(c)===`intro`?e(_e):v(c)===`asking`?e(ve,1):v(c)===`live`?e(ye,2):v(c)===`shot`||v(c)===`sending`?e(be,3):v(c)===`sent`?e(xe,4):e(Se,-1)}),F(he);var Ce=D(he,2),we=b(Ce),V=e=>{var t=bl(),r=S(t),i=D(r,2);u(`click`,r,function(...e){W?.apply(this,e)}),u(`click`,i,T),n(e,t)},Te=e=>{var t=xl();u(`click`,t,function(...e){W?.apply(this,e)}),n(e,t)},Ee=e=>{var t=Sl(),r=S(t),i=D(r,2);u(`click`,r,function(...e){W?.apply(this,e)}),u(`click`,i,A),n(e,t)},De=t=>{var r=wl(),i=S(r),a=D(i,2),o=t=>{var r=Cl(),i=S(r),a=D(i,2),o=e(a,!0);R(()=>{i.disabled=v(c)===`sending`,a.disabled=v(c)===`sending`,g(o,v(c)===`sending`?`正在发送…`:`发送`)}),u(`click`,i,function(...e){W?.apply(this,e)}),u(`click`,a,ee),n(t,r)};h(a,e=>{e(o)}),R(()=>i.disabled=v(c)===`sending`),u(`click`,i,M),n(t,r)},H=e=>{var t=Tl();u(`click`,t,function(...e){W?.apply(this,e)}),n(e,t)},Oe=e=>{var t=El(),r=S(t),i=D(r,2);u(`click`,r,function(...e){W?.apply(this,e)}),u(`click`,i,T),n(e,t)};h(we,e=>{v(c)===`intro`?e(V):v(c)===`asking`?e(Te,1):v(c)===`live`?e(Ee,2):v(c)===`shot`||v(c)===`sending`?e(De,3):v(c)===`sent`?e(H,4):e(Oe,-1)}),F(Ce);var ke=D(Ce,2),Ae=e=>{var t=Dl();R(()=>I(t,`href`,v(m).url)),n(e,t)};h(ke,e=>{v(m)&&e(Ae)}),F(oe),R(()=>{le=O(L,1,`frame svelte-16rrop1`,null,le,{"is-dark":!!v(l)||!!v(m)}),g(me,te[v(c)])}),u(`click`,re,function(...e){W?.apply(this,e)}),u(`click`,se,function(...e){W?.apply(this,e)}),n(r,ne),P()}l([`click`]);var Al=M(`<!> <!> <!> <!> <!>`,1);function jl(e,t){o(t,!1);let r=()=>C(lt,`$panel`,i),[i,a]=A();function s(e){e.target.closest?.(`[data-keep-panel]`)||(W(),dt.set(null))}ne();var c=Al();f(`pointerdown`,x,s),f(`blur`,x,()=>dt.set(null));var l=S(c),u=e=>{qc(e,{})};h(l,e=>{r()===`control-center`&&e(u)});var d=D(l,2),p=e=>{Xc(e,{})};h(d,e=>{r()===`notification-center`&&e(p)});var m=D(d,2),g=e=>{il(e,{})};h(m,e=>{r()===`apps`&&e(g)});var _=D(m,2),v=e=>{kl(e,{})};h(_,e=>{r()===`selfie`&&e(v)}),Qc(D(_,2),{}),n(e,c),P(),a()}addEventListener(`vite:preloadError`,()=>void za()),at(),dn(),gr(),Fr(),Sr(),Cr(),wr(),Rr(),Yr(),ei(),Ia(),ba(),Ga();function Ml(e,t,n){let r=document.querySelector(e);r&&(r.replaceChildren(),L(t,{target:r,props:n??{}}))}Ml(`[data-shell-menubar]`,pc),Ml(`[data-shell-widgets]`,Uc),Ml(`[data-shell-feature]`,Rc,{limit:3}),Ml(`[data-shell-overlays]`,jl);var Nl=Yi();document.documentElement.classList.contains(`booting`)?Pl():Nl.start();async function Pl(){let e=!Ke.matches;await ua(Nl.start({intro:e})),await fa(),zt(),await Nl.reveal(4),da()}export{V as A,Ie as C,Oe as D,H as E,ge as M,B as N,ye as O,je as S,ke as T,G as _,Js as a,We as b,rc as c,$ as d,ys as f,Cn as g,Tn as h,sc as i,he as j,Ee as k,ic as l,Y as m,ac as n,Hs as o,ga as p,Ls as r,nc as s,Oc as t,qs as u,mt as v,Me as w,Ae as x,U as y};
import{i as e,r as t,t as n}from"./island.C7IWwubx.js";import{Bt as r,Dt as i,E as a,Et as o,Ft as s,Nt as c,Q as l,Rt as u,T as d,Ut as f,Y as p,Z as m,_ as h,c as g,f as _,lt as v,p as y,s as b,t as ee,wt as te,x,xt as ne,yt as re,zt as S}from"./three.module.XEUgaahT.js";var C={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},w=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ie=new v(-1,1,1,-1,0,1),T=new class extends b{constructor(){super(),this.setAttribute(`position`,new x([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new x([0,2,0,0,2,0],2))}},E=class{constructor(e){this._mesh=new m(T,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ie)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ae=class extends w{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof i?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=u.clone(e.uniforms),this.material=new i({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new E(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},D=class extends w{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},O=class extends w{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},oe=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new S);this._width=n.width,this._height=n.height,t=new f(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:d}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ae(C),this.copyPass.material.blending=0,this.timer=new s}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}D!==void 0&&(r instanceof D?n=!0:r instanceof O&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new S);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},se=class extends w{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},k={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},A=class e extends w{constructor(e,t=1,n,a){super(),this.strength=t,this.radius=n,this.threshold=a,this.resolution=e===void 0?new S(256,256):new S(e.x,e.y),this.clearColor=new _(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new f(o,s,{type:d,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new f(o,s,{type:d,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new f(o,s,{type:d,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),o=Math.round(o/2),s=Math.round(s/2)}let c=k;this.highPassUniforms=u.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new i({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let p=[6,10,14,18,22];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new S(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new r(1,1,1),new r(1,1,1),new r(1,1,1),new r(1,1,1),new r(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=u.clone(C.uniforms),this.blendMaterial=new i({uniforms:this.copyUniforms,vertexShader:C.vertexShader,fragmentShader:C.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _,this._oldClearAlpha=1,this._basic=new l,this._fsQuad=new E(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new S(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],a=[];for(let n=1;n<e;n+=2){let i=t[n],o=n+1<e?t[n+1]:0,s=i+o;r.push((n*i+(n+1)*o)/s),a.push(s)}return new i({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new S(.5,.5)},direction:{value:new S(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new i({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};A.BlurDirectionX=new S(1,0),A.BlurDirectionY=new S(0,1);var j={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},M=class extends w{constructor(){super(),this.isOutputPass=!0,this.uniforms=u.clone(j.uniforms),this.material=new re({name:j.name,uniforms:this.uniforms,vertexShader:j.vertexShader,fragmentShader:j.fragmentShader}),this._fsQuad=new E(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},y.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function ce(e,t){let n=new a(0xc1d8ff,0xb3969b,1.75);e.add(n);let r=new h(0xffdbc0,2.47);r.position.set(-12,15,-6),r.castShadow=!0,r.shadow.mapSize.setScalar(t?2048:1024),Object.assign(r.shadow.camera,{left:-12.5,right:12.5,top:11,bottom:-10,near:1,far:49}),r.shadow.bias=-32e-5,r.shadow.normalBias=.044,r.shadow.radius=2.25,e.add(r,r.target);let i=new h(0xa4bcec,.79);return i.position.set(5,6,11),e.add(i),r}function le(e,t,n,r,i){let a=new ee({canvas:e,alpha:!1,antialias:!1,powerPreference:n?`high-performance`:`default`});a.setSize(1,1,!1),a.toneMapping=4,a.toneMappingExposure=1.09,a.shadowMap.enabled=!0,a.shadowMap.type=1,a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0,a.info.autoReset=!1;let o=new g,s=new f(1,1,{type:d,depthBuffer:!1}),c=new oe(a,new f(1,1,{type:d,samples:n?4:2}));c.setPixelRatio(t);let l=new se(r,i),u=new A(new S(1,1),n?.23:.19,.46,1.13),p=new M;c.addPass(l),c.addPass(u),c.addPass(p);let m=!0,h=!1;return{skyTexture:s.texture,resize(e,r){a.setPixelRatio(t),a.setSize(e,r,!1),c.setSize(e,r);let i=Math.min(1,(n?1440:1080)/Math.max(e,r));s.setSize(Math.max(1,Math.round(e*i)),Math.max(1,Math.round(r*i))),m=!0},async prepare(e){a.setRenderTarget(c.readBuffer);let t=a.compileAsync(r,i);a.setRenderTarget(s);let n=a.compileAsync(e,o);a.setRenderTarget(null),await Promise.all([t,n])},render(e,t){a.shadowMap.needsUpdate=t&&!h,t&&(h=!0),a.info.reset(),m&&=(a.setRenderTarget(s),a.render(e,o),a.setRenderTarget(null),!1),c.render(0)},stats(){return{drawCalls:a.info.render.calls,triangles:a.info.render.triangles}},dispose(){l.dispose(),u.dispose(),p.dispose(),c.dispose(),s.dispose(),a.dispose()}}}var N=Math.PI/3,P=.34,ue=.96,de=Math.PI*2,fe=.365,F=p.clamp;async function I({canvas:i,pixelRatio:a,mode:s,intro:l=!1}){let u=s===`poster`,d=new o,f=new v(-1,1,1,-1,.1,95);f.layers.enable(1);let m=le(i,a,u,d,f),g=n(m.skyTexture),{group:_,mat:y,uBuild:b,terrain:ee,landmarks:x,district:re,environment:C,rhythm:w}=g;d.add(_);let ie=ce(d,u),T=y.solid.clone();T.color.setRGB(1.18,1.12,1.08);let E=new ne,ae=new S,D=new r,O=new r,oe=x.items.map(({group:e})=>e),se=[ee.terrain,re.street,re.plants],k=0,A=0,j=0,M=0,I=0,L=0,R=0,pe=!1,z=!1,B=!1,V=0,H=0,U=0,W=!1,G=0,K=0,q,J,me,Y,he,X;function ge(e,t){let n=k/A,r=.348*Math.sin(e*de/60)*(1-.68*Math.abs(t)/N),i=fe+t+r,a=.59+.023*Math.sin(e*de/60);f.position.set(Math.sin(i)*Math.cos(a)*33,Math.sin(a)*33,Math.cos(i)*Math.cos(a)*33),f.lookAt(0,0,0);let o=Math.max(20.9,25.6/n)*(1+.018*Math.sin(e*de/60)),s=o*(n<.9?-.25:.036);f.left=-o*n/2,f.right=o*n/2,f.top=o/2-s,f.bottom=-o/2-s,f.updateProjectionMatrix(),f.updateMatrixWorld()}function _e(e,n,r,i,a=!1){ge(e,n),g.animate(e,r,i),x.label.material.color.setHex(J?0xffffff:0xde9360).multiplyScalar(W&&!a?1+G*.23:1),m.render(C.sky.source,b.value>=t)}function ve(n){(n!==1||b.value!==1)&&(g.pose(n),ie.shadow.intensity=e(t,1,n))}function Z(t){b.value===1&&(w.neutral(),$.setHover(null)),ve(t),_e((t-1)*6,-.154*(1-e(0,.9,t)),0,void 0,!0)}function Q(){let e=X;X=void 0,e?.complete()}function ye(e=0){L=V=H=U=K=0,Z(1),M=e,Q(),u?xe():$.start()}function be(e){if(j=requestAnimationFrame(be),e+.9<I||X&&!X.ready)return;let t=1e3/(!X&&pe?30:60);I=Math.max(I+t,e+t/2);let n=M?(e-M)/1e3:0;M=e,R=n?R?p.lerp(R,1/n,.12):1/n:0;let r=Math.min(n,.1);if(X){X.elapsed+=r;let t=X.elapsed/X.seconds;t>=1?ye(e):Z(t);return}if(b.value<1)return;L+=r,W&&(K+=r*ue);let i=V,a=(e-U)/1e3-.046;U&&a>0&&(i=F(V+H*P*(1-Math.exp(-a/P)),-N,N)),_e(L,i,K,e)}function xe(){z&&(cancelAnimationFrame(j),M=I=0,z=!1,R=0)}function Se(){let e=J;J=void 0,x.label.material.map=null,x.label.material.needsUpdate=!0,x.labelPrint.visible=!0,e&&(e.dispose(),e.image.close())}async function Ce(e,t){try{let n=await fetch(e,{signal:t,mode:`cors`,credentials:`omit`});if(!n.ok)return;let r=await createImageBitmap(await n.blob(),{imageOrientation:`flipY`,resizeWidth:256,resizeHeight:256,resizeQuality:`high`});if(t.aborted){r.close();return}J=new c(r),J.colorSpace=te,J.needsUpdate=!0,x.label.material.map=J,x.label.material.needsUpdate=!0,x.labelPrint.visible=!1}catch{}}let $={start(){B||z||!X&&(u||b.value<1)||(z=!0,j=requestAnimationFrame(be))},stop:xe,dispose(){B||(B=!0,xe(),Q(),q&&(q.solid.material=y.solid),Y?.abort(),Se(),g.dispose(),T.dispose(),d.traverse(e=>{e instanceof h&&e.shadow.dispose()}),m.dispose())},resize(e,t){B||!Number.isFinite(e)||!Number.isFinite(t)||e<=0||t<=0||(e!==k||t!==A)&&(k=e,A=t,C.sky.resize(e/t),m.resize(e,t))},renderAt(e){!B&&Number.isFinite(e)&&(ve(1),w.neutral(),_e(e,V,W?e*ue:0),Q())},renderBuild(e){!B&&Number.isFinite(e)&&(xe(),Z(F(e,0,1)),Q())},build({speed:e=1}={}){if(B)return Promise.resolve();let t=Number.isFinite(e)&&e>0?e:1;if(X)X.seconds=6/t,X.elapsed=0;else{let e,n=new Promise(t=>{e=t});X={seconds:6/t,elapsed:0,ready:!1,complete:e,promise:n}}let n=X;return Z(0),he||(C.assemble(.99),he=m.prepare(C.sky.source),C.assemble(0)),he.then(()=>{n.ready=!0},()=>{n.ready=!0}),M=I=0,$.start(),n.promise},skipBuild(){B||ye()},drag(e){if(B||b.value<1||!Number.isFinite(e)||e===0)return;let t=performance.now(),n=(t-U)/1e3;U&&n>.046&&(V=F(V+H*P*(1-Math.exp(-(n-.046)/P)),-N,N),H=0);let r=e/Math.max(325,Math.min(620,k*.6));V=F(V+r,-N,N),H=p.lerp(H,F(r/Math.max(.016,n),-2.4,2.4),.55),U=t},pick(e,t){if(B||b.value<1||!Number.isFinite(e)||!Number.isFinite(t)||Math.abs(e)>1||Math.abs(t)>1)return null;E.setFromCamera(ae.set(e,t),f);let n=E.intersectObjects(oe)[0];if(!n)return null;E.far=n.distance;let r=E.intersectObjects(se,!1).length>0;if(E.far=1/0,r)return null;let i=n.object;for(;i.parent&&i.parent!==_;)i=i.parent;return i.name},setHover(e){B||b.value<1||(q?.id??null)===e||(q&&(q.solid.material=y.solid),q=x.items.find(t=>t.id===e),q&&(q.solid.material=T))},landmarks(){return x.items.map(({id:e,bounds:t})=>{let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let e of[t.min.x,t.max.x])for(let o of[t.min.y,t.max.y])for(let s of[t.min.z,t.max.z]){D.set(e,o,s).project(f);let t=(D.x+1)*k/2,c=(1-D.y)*A/2;n=Math.min(n,t),i=Math.max(i,t),r=Math.min(r,c),a=Math.max(a,c)}return t.getCenter(O),O.y=t.max.y,D.copy(O).project(f),{id:e,box:{x:n,y:r,w:i-n,h:a-r},anchor:{x:(D.x+1)*k/2,y:(1-D.y)*A/2}}})},setMusic(e,t,n){B||(G=Number.isFinite(e)?F(e,0,1):0,t||w.silence(),W=t,me!==n&&(me=n,Y?.abort(),Se(),n&&(Y=new AbortController,Ce(n,Y.signal))))},setRhythm(e){B||w.set(e)},beat(e,t){B||w.beat(e,t)},setBusy(e){pe=e},stats(){return{fps:R,...m.stats()}}};return $.resize(i.clientWidth||i.width||1,i.clientHeight||i.height||1),ge(0,0),await m.prepare(C.sky.source),l?$.renderBuild(0):$.renderAt(0),$}var L=document.querySelector(`#world`),R=document.querySelector(`#metrics`),pe=document.querySelector(`#selection`),z=new URLSearchParams(location.search),B=z.get(`poster`),V=B===`landscape`?[1920,1080]:B===`portrait`?[780,1688]:null,H=z.get(`t`),U=V?0:H!==null&&Number.isFinite(Number(H))?Number(H):null,W=z.get(`build`),G=!V&&W!==null&&Number.isFinite(Number(W))?Math.min(1,Math.max(0,Number(W))):null,K=!V&&(G!==null||z.get(`intro`)===`1`),q=z.get(`clean`)===`1`;document.body.classList.toggle(`clean`,q);var J=V?1:Math.min(devicePixelRatio,1.5);V&&(L.style.width=`${V[0]}px`,L.style.height=`${V[1]}px`,document.body.classList.add(`poster`));function me(e,t){let n=e.stats(),r=null,i=()=>{G===null?U!==null&&e.renderAt(U):e.renderBuild(G)},a=()=>{let{fps:t,drawCalls:n,triangles:r}=e.stats();R.value=`${G===null?U===null?`${t.toFixed(1)} fps`:`t = ${U}s`:`建造 ${Math.round(G*100)}%`}  ·  ${n} draw calls  ·  ${r.toLocaleString(`en-US`)} triangles`},o=t=>{let n=L.getBoundingClientRect();return e.pick(2*(t.clientX-n.left)/n.width-1,1-2*(t.clientY-n.top)/n.height)},s=V?null:new ResizeObserver(()=>{e.resize(L.clientWidth,L.clientHeight),i()});s?.observe(L),V||(L.addEventListener(`pointerdown`,e=>{e.isPrimary&&e.button===0&&(r={id:e.pointerId,start:e.clientX,y:e.clientY,x:e.clientX,dragged:!1},L.setPointerCapture(e.pointerId))}),L.addEventListener(`pointermove`,t=>{if(r?.id===t.pointerId){Math.hypot(t.clientX-r.start,t.clientY-r.y)>4&&(r.dragged=!0),r.dragged&&(e.setHover(null),L.dataset.cursor=`drag`,e.drag(t.clientX-r.x),r.x=t.clientX,i());return}let n=o(t);L.dataset.cursor=n?`pick`:``,e.setHover(n),i()}),L.addEventListener(`pointerup`,e=>{r?.id===e.pointerId&&(r.dragged||(pe.value=o(e)??``),r=null,L.dataset.cursor=``)}),L.addEventListener(`lostpointercapture`,()=>{r=null,L.dataset.cursor=``}),L.addEventListener(`pointerleave`,()=>{e.setHover(null),i()})),G!==null||U!==null&&U!==0?i():U===null&&!K&&e.start();let c={enabled:!1,count:0,lastBeatAt:0,lastStrength:0},l=document.querySelector(`#demo`),u=document.querySelector(`#music`),d=document.querySelector(`#bpm`),f=0,p=0,m=0,h=-1;function g(t){let n=Math.min(240,Math.max(35,d.valueAsNumber||96));m+=p?(t-p)*n/6e4:0,p=t;let r=Math.floor(m),i=m-r,a=[1,.41,.69,.47][r%4];r!==h&&(h=r,c.count++,c.lastBeatAt=t,c.lastStrength=a,e.beat(a,n));let o=.045+.91*a*Math.exp(-i*6.4),s=.22+.33*a*Math.exp(-i*3.1)+.16*Math.sin(Math.PI*i)**2,l=(i+.5)%1,u=.055+.44*Math.exp(-l*10)+.18*Math.exp(-i*12),_=.43*o+.36*s+.21*u;e.setMusic(_,!0),e.setRhythm({bass:o,mid:s,high:u,energy:_}),f=requestAnimationFrame(g)}function _(){c.enabled&&(cancelAnimationFrame(f),c.enabled=!1,u.setAttribute(`aria-pressed`,`false`),e.setMusic(0,!1))}function v(){c.enabled?_():(c.enabled=!0,u.setAttribute(`aria-pressed`,`true`),p=m=0,h=-1,g(performance.now()),e.start())}U===null&&G===null&&(l.hidden=q,document.querySelector(`#build-full`).addEventListener(`click`,()=>{e.build()}),document.querySelector(`#build-fast`).addEventListener(`click`,()=>{e.build({speed:4})}),document.querySelector(`#build-skip`).addEventListener(`click`,()=>e.skipBuild()),u.addEventListener(`click`,v)),a();let y=V?0:window.setInterval(a,350);window.worldLab={world:e,firstFrameMs:t,firstFrameStats:n,ratio:J,preset:V,fixed:U,fixedBuild:G,metronome:c,toggleMusic:v},window.addEventListener(`pagehide`,t=>{_(),t.persisted?e.stop():(clearInterval(y),s?.disconnect(),e.dispose())}),window.addEventListener(`pageshow`,t=>{t.persisted&&U===null&&G===null&&e.start()})}var Y=performance.now();I({canvas:L,pixelRatio:J,mode:V?`poster`:`live`,intro:K}).then(e=>me(e,performance.now()-Y)).catch(e=>{R.value=`壁纸初始化失败：${String(e)}`,R.classList.add(`error`)});
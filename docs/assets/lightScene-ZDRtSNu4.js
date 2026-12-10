import{M as H,O as Se,B as ae,F as E,S as R,U as W,V as T,W as k,H as Q,N as _e,C as Pe,a as b,b as v,A as ye,c as Re,R as Ae,d as Be,e as De,L as Fe,f as Ue,g as Ee,h as oe,i as Ne,j as ze,k as Oe,l as Le,P as te,D as ie,m as Ge,n as Ie,s as Ve,o as ke,p as Qe,q as He}from"./ink-CdJ6svp3.js";const le={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class z{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const We=new Se(-1,1,1,-1,0,1);class je extends ae{constructor(){super(),this.setAttribute("position",new E([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new E([0,2,0,0,2,0],2))}}const Ke=new je;class Y{constructor(e){this._mesh=new H(Ke,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,We)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ne extends z{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof R?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=W.clone(e.uniforms),this.material=new R({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Y(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class se extends z{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let o,u;this.inverse?(o=0,u=1):(o=1,u=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),i.buffers.stencil.setClear(u),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}}class Xe extends z{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ye{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new T);this._width=s.width,this._height=s.height,t=new k(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Q}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ne(le),this.copyPass.material.blending=_e,this.clock=new Pe}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let r=0,i=this.passes.length;r<i;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){const u=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(u.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(u.EQUAL,1,4294967295)}this.swapBuffers()}se!==void 0&&(o instanceof se?s=!0:o instanceof Xe&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new T);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(s,r),this.renderTarget2.setSize(s,r);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qe extends z{constructor(e,t,s=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new b}render(e,t,s){const r=e.autoClear;e.autoClear=!1;let i,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Je={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new b(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class N extends z{constructor(e,t,s,r){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=r,this.resolution=e!==void 0?new T(e.x,e.y):new T(256,256),this.clearColor=new b(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new k(i,o,{type:Q}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const P=new k(i,o,{type:Q});P.texture.name="UnrealBloomPass.h"+c,P.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(P);const w=new k(i,o,{type:Q});w.texture.name="UnrealBloomPass.v"+c,w.texture.generateMipmaps=!1,this.renderTargetsVertical.push(w),i=Math.round(i/2),o=Math.round(o/2)}const u=Je;this.highPassUniforms=W.clone(u.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new R({uniforms:this.highPassUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new T(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const D=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=D,this.bloomTintColors=[new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const p=le;this.copyUniforms=W.clone(p.uniforms),this.blendMaterial=new R({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:ye,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new b,this.oldClearAlpha=1,this.basic=new Re,this.fsQuad=new Y(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(s,r);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,r),this.renderTargetsVertical[i].setSize(s,r),this.separableBlurMaterials[i].uniforms.invSize.value=new T(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2)}render(e,t,s,r,i){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let u=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=u.texture,this.separableBlurMaterials[l].uniforms.direction.value=N.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=N.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),u=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new R({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new T(.5,.5)},direction:{value:new T(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new R({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}N.BlurDirectionX=new T(1,0);N.BlurDirectionY=new T(0,1);const Ze={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class $e extends z{constructor(){super();const e=Ze;this.uniforms=W.clone(e.uniforms),this.material=new Ae({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Y(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===De&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fe?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ue?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ee?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oe?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ne?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ze&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const et=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,tt=`
  varying vec3 vDir;
  uniform vec3 uBase;
  uniform vec3 uBand;
  uniform vec3 uGlow;
  uniform vec3 uGlowDir;
  uniform float uPower;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    // One broad light low on the left, falling off across the frame: bright lit air on
    // the model's side, a deeper field on the type side. No horizon edge anywhere.
    float g = max(dot(d, normalize(uGlowDir)), 0.0);
    float side = mix(0.72, 1.0, pow(g, 1.4));
    // crown: clean pale green-blue. Low: warm cream. Nothing in between goes muddy.
    vec3 col = uBase;
    col = mix(col, uBand * side, smoothstep(0.34, 0.02, h));
    float vert = exp(-max(h, 0.0) * 18.0);
    col += uGlow * pow(g, 3.0) * vert * 0.30 * uPower;
    col += uGlow * pow(g, 18.0) * vert * 0.55 * uPower;
    col = mix(col, uBand * 0.86 * side, smoothstep(0.01, -0.30, h));
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    col += (n - 0.5) * 0.0035;
    gl_FragColor = vec4(col, 1.0);
  }
`;function it(a){const e={uBase:{value:new b(a.skyBase)},uBand:{value:new b(a.skyBand)},uGlow:{value:new b(a.glow)},uGlowDir:{value:new v(...a.glowDir).normalize()},uPower:{value:a.glowPower}},t=new H(new Oe(220,40,24),new R({uniforms:e,vertexShader:et,fragmentShader:tt,side:Le,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=-10,{mesh:t,setGlow(s){e.uPower.value=s},setGlowDirection(s,r,i){e.uGlowDir.value.set(s,r,i).normalize()}}}const st=`
  uniform vec3 uNear;
  uniform vec3 uFar;
  uniform float uLightSide;
  varying vec2 vUv;
  varying vec3 vW;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    // lit from the same side as the sky, so the floor reads as a lit surface
    float l = clamp(0.58 - vW.x / 120.0, 0.0, 1.0);
    // uLightSide scales how much the floor follows the sky's lit side
    vec3 col = mix(uNear, uFar, smoothstep(0.0, 0.85, r)) * (1.0 - uLightSide * 0.30 + uLightSide * 0.60 * l);
    // a touch deeper right under the model, so the low lines always have a ground
    col *= 1.0 - 0.17 * exp(-dot(vW.xz, vW.xz) / 320.0);
    float a = (1.0 - smoothstep(0.10, 0.66, r)) * 0.96;
    gl_FragColor = vec4(col, a);
  }
`;function rt(a){const e=new H(new te(260,260),new R({uniforms:{uNear:{value:new b(a.groundNear)},uFar:{value:new b(a.groundFar)},uLightSide:{value:a.groundLightSide}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:st,transparent:!0,depthWrite:!1,side:ie}));e.rotation.x=-Math.PI/2,e.position.y=-.02,e.renderOrder=-5;const t=new H(new te(46,40),new R({uniforms:{uA:{value:a.shadowAlpha},uTint:{value:new b(...a.shadowColor)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec2 vUv; uniform float uA; uniform vec3 uTint;
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float d = length(p * vec2(0.82, 1.0));
          gl_FragColor = vec4(uTint, smoothstep(1.0, 0.05, d) * uA);
        }`,transparent:!0,depthWrite:!1,side:ie}));return t.rotation.x=-Math.PI/2,t.position.y=.005,t.renderOrder=-4,{ground:e,shadow:t}}function at(a,{extent:e=46,step:t=2.6}={}){const s=a.gridColor,r=a.gridOpacity,i=[],o=[],u=[],l=[],D=Math.round(e/t),p=(m,n,y,A)=>{const x=Math.hypot(m,n),F=Math.hypot(y,A),C=Math.max(0,1-x/e)**1.6,B=Math.max(0,1-F/e)**1.6,O=Math.min(.95,x/e)*.7,U=Math.min(.95,F/e)*.7;i.push(m,0,n,y,0,A),o.push(0,1),u.push(O,U),l.push(C,B)};for(let m=-D;m<=D;m+=1){const n=m*t;Math.abs(n)>16?(p(n,-e,n,e),p(-e,n,e,n)):(p(n,-e,n,-12),p(n,12,n,e),p(-e,n,-18,n),p(18,n,e,n))}const c=new ae;c.setAttribute("position",new E(i,3)),c.setAttribute("aT",new E(o,1)),c.setAttribute("aOff",new E(u,1)),c.setAttribute("aFade",new E(l,1));const P=Ge({color:s,opacity:r,head:0}),w=new Ie(c,P);return w.frustumCulled=!1,{lines:w,material:P}}const M=(a,e=0,t=1)=>a<e?e:a>t?t:a,L=a=>{const e=M(a);return e*e*(3-2*e)},re=a=>1-Math.pow(1-M(a),3),G=(a,e,t)=>a+(e-a)*t,ot={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.3},uGrain:{value:.01},uShadowTint:{value:new v(.92,1.02,.97)},uHighTint:{value:new v(1.04,1,.94)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighTint;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 p = vUv - 0.5;
      float v = pow(length(p * vec2(1.12, 1.0)) * 1.42, 2.1);
      c.rgb *= 1.0 - v * uVignette;
      // shadows toward the site's green, highlights toward the sand of the lines
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(c.rgb * uShadowTint, c.rgb * uHighTint, smoothstep(0.15, 0.75, l));
      float n = fract(sin(dot(vUv * (uTime + 1.0), vec2(12.9898, 78.233))) * 43758.5453);
      c.rgb += (n - 0.5) * uGrain;
      gl_FragColor = c;
    }
  `};function nt(a,e){if(!e||!e.palette||!e.shots||!e.createObject)throw new Error("createLightScene needs a site: { palette, shots, createObject }");const t=e.palette,s=e.shots,r=e.introTo??.7,i=e.introSeconds??2.6;Ve(t);const o=new ke({canvas:a,antialias:!0,alpha:!1,stencil:!1});o.toneMapping=oe,o.toneMappingExposure=t.exposure,o.setClearColor(new b(t.clear),1);const u=new Qe,l=new He(38,1,.6,300),D=it(t);u.add(D.mesh);const{ground:p,shadow:c}=rt(t);u.add(p,c);const P=at(t,{});u.add(P.lines);const w=e.createObject(t);u.add(w.root);let m=1,n=1,y=!1,A=!0,x=0,F=0,C=0,B=0,O=!1,U=0,j=0,K=null,I=null;const S=new Ye(o);S.addPass(new qe(u,l));const q=new N(new T(720,450),t.bloom.strength,t.bloom.radius,t.bloom.threshold);S.addPass(q);const V=new ne(ot);V.uniforms.uVignette.value=t.grade.vignette,V.uniforms.uGrain.value=t.grade.grain,S.addPass(V),S.addPass(new $e);const ue=1.5;function J(h,_){m=Math.max(1,Math.floor(h)),n=Math.max(1,Math.floor(_));const f=Number(new URLSearchParams(window.location.search).get("q")),d=f>.3&&f<=1?f:1,g=Math.min(window.devicePixelRatio||1,ue)*d;o.setPixelRatio(g),o.setSize(m,n,!1),S.setPixelRatio(g),S.setSize(m,n),y=m/n<.95,l.fov=y?50:38,l.aspect=m/n,l.updateProjectionMatrix(),q.resolution.set(m*.5,n*.5)}function he(h){for(let _=0;_<s.length-1;_+=1){const f=s[_],d=s[_+1];if(h<=d.p||_===s.length-2){const g=L(M((h-f.p)/(d.p-f.p)));return{r:G(f.r,d.r,g),elev:G(f.elev,d.elev,g),az:G(f.az,d.az,g),tx:G(f.tx,d.tx,g),ty:G(f.ty,d.ty,g)}}}return s[0]}const Z=new v,$=new v;function fe(h){I!=null?C=I:C+=h,I!=null?x=F:x+=(F-x)*Math.min(1,h*5),B||(B=performance.now());const _=K??(O?i:(performance.now()-B)/1e3),f=re(M(_/i));j=r*f+(1-r)*L(M(x/.6)),w.setBuild(j),w.setPower(M((j-.18)/.72),C),w.setIdle(C),P.material.uniforms.uReveal.value=.55+.55*L(M(x/.5)),D.setGlow(.42+.2*L(M((x-.2)/.8)));const d=he(x);U=d.az+Math.sin(C*.17)*.03;const g=d.elev+Math.sin(C*.12+1.1)*.004,X=(d.r+Math.sin(C*.09)*.25)*(y?(A?e.narrowRadius:e.narrowRadiusLtr)??e.narrowRadius??1.55:A?1:1.25),ee=y?.4:d.tx,be=y?ee:ee*(A?1:-1.3),Ce=y?d.ty+(A?e.narrowTargetY??1.4:e.narrowTargetYLtr??e.narrowTargetY??1.4):d.ty;Z.set(be,Ce,0),$.set(Math.sin(U)*Math.cos(g)*X,Math.sin(g)*X+1.6,Math.cos(U)*Math.cos(g)*X),l.position.copy($),l.lookAt(Z),V.uniforms.uTime.value=Math.floor(C*24)/24,S.render()}function ce(h){const f=(h==="price"?new v(2.4,7.4,4):new v(-2.2,7.2,.6)).project(l);return{x:(f.x*.5+.5)*m,y:(-f.y*.5+.5)*n,visible:f.z>-1&&f.z<1}}function de(h){F=M(h)}function me(h){K=h}function pe(h){I=h}function ge(){O=!0,B=-i*1e3}function ve(){}function we(h){A=!!h}function xe(){if(O)return 1;const h=B?(performance.now()-B)/1e3:0;return r*re(M(h/i))+(1-r)*L(M(x/.6))}function Me(){return U}function Te(){var h;(h=S.dispose)==null||h.call(S),o.dispose()}return J(1,1),{setSize:J,setTheme:ve,setMirror:we,setProgress:de,setForcedIntro:me,setForcedClock:pe,skipIntro:ge,render:fe,project:ce,getAzimuth:Me,getBuild:xe,dispose:Te}}export{nt as createLightScene};

import{d as L,at as xe,a3 as Te,a5 as ue,E as A,a1 as G,V as D,r as W,a0 as ee,au as Oe,t as Le,C as I,b as E,z as Ce,f as ie,av as Ge,aw as ze,ax as Ve,ay as $e,az as Ke,aA as je,A as Ye,aa as Qe,aB as Xe,ab as ye,g as te,a2 as pe,aC as qe,j as ge,k as Ze,m as $,L as Je,T as le,p as we,B as He,n as j,l as Z,o as Re,a4 as We,ak as et,M as fe,c as _e,h as tt,D as it}from"./WhaleGirlCharacter-xPQaSsQL.js";const Pe={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Y{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const at=new xe(-1,1,1,-1,0,1);class ot extends Te{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const st=new ot;class ve{constructor(e){this._mesh=new L(st,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,at)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class nt extends Y{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof A?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=G.clone(e.uniforms),this.material=new A({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ve(this.material)}render(e,i,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class be extends Y{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,a){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let n,f;this.inverse?(n=0,f=1):(n=1,f=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),s.buffers.stencil.setClear(f),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class rt extends Y{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Dt{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const a=e.getSize(new D);this._width=a.width,this._height=a.height,i=new W(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ee}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nt(Pe),this.copyPass.material.blending=Oe,this.clock=new Le}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let a=!1;for(let o=0,s=this.passes.length;o<s;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),n.needsSwap){if(a){const f=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),d.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}be!==void 0&&(n instanceof be?a=!0:n instanceof rt&&(a=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new D);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class It extends Y{constructor(e,i,a=null,o=null,s=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=a,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(e,i,a){const o=e.autoClear;e.autoClear=!1;let s,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=o}}const lt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class X extends Y{constructor(e,i,a,o){super(),this.strength=i!==void 0?i:1,this.radius=a,this.threshold=o,this.resolution=e!==void 0?new D(e.x,e.y):new D(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new W(s,n,{type:ee}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this.nMips;r++){const c=new W(s,n,{type:ee});c.texture.name="UnrealBloomPass.h"+r,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const p=new W(s,n,{type:ee});p.texture.name="UnrealBloomPass.v"+r,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),n=Math.round(n/2)}const f=lt;this.highPassUniforms=G.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new A({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const d=[3,5,7,9,11];s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let r=0;r<this.nMips;r++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(d[r])),this.separableBlurMaterials[r].uniforms.invSize.value=new D(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Pe;this.copyUniforms=G.clone(u.uniforms),this.blendMaterial=new A({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ce,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new ie,this.fsQuad=new ve(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let a=Math.round(e/2),o=Math.round(i/2);this.renderTargetBright.setSize(a,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,o),this.renderTargetsVertical[s].setSize(a,o),this.separableBlurMaterials[s].uniforms.invSize.value=new D(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(e,i,a,o,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let f=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this.fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[d].uniforms.direction.value=X.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[d]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=X.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[d]),e.clear(),this.fsQuad.render(e),f=this.renderTargetsVertical[d];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){const i=[];for(let a=0;a<e;a++)i.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new A({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new D(.5,.5)},direction:{value:new D(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new A({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}X.BlurDirectionX=new D(1,0);X.BlurDirectionY=new D(0,1);const ft={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Bt extends Y{constructor(){super();const e=ft;this.uniforms=G.clone(e.uniforms),this.material=new Ge({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ve(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===Ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$e?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ke?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===je?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ye?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qe?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xe&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ae={time:{value:0},camPos:{value:new E}},Ut=0,ht=1,oe=()=>G.clone(pe.fog),ct=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec2 hash22(vec2 p){ float n = hash21(p); return vec2(n, hash21(p + n*31.7 + 5.3)); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+7.1; a*=.5; } return s; }
`;function Ft(t){return new A({fog:!0,uniforms:{...oe(),uMap:{value:t},uTime:Ae.time},vertexShader:`
      attribute vec3 aFx;
      uniform float uTime;
      varying vec2 vUv; varying float vI;
      #include <fog_pars_vertex>
      float h1(float n){ return fract(sin(n)*43758.5453); }
      void main(){
        vUv = uv;
        float ph = aFx.y, ty = aFx.z, f = 1.0;
        if (ty > 0.5 && ty < 1.5) { float k = floor(uTime*17.0 + ph*31.0); f = 0.74 + 0.26*step(0.22, h1(k*1.37+ph)); }
        else if (ty > 1.5 && ty < 2.5) { f = 0.82 + 0.18*sin(uTime*1.7 + ph*6.283); }
        else if (ty > 2.5 && ty < 3.5) { float k = floor(uTime*6.0 + ph*13.0); f = step(0.38, h1(k*0.731+ph)) * (0.55+0.45*h1(k)); }
        else if (ty > 3.5) { f = 0.9 + 0.1*step(0.5, fract(uTime*30.0 + position.y*3.0)); }
        vI = aFx.x * f;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv; varying float vI;
      #include <fog_pars_fragment>
      void main(){
        vec3 c = texture2D(uMap, vUv).rgb * vI;
        #ifdef USE_FOG
          float ff = 1.0 - exp(-fogDensity*fogDensity*vFogDepth*vFogDepth*0.45);
          c = mix(c, fogColor, ff);
        #endif
        gl_FragColor = vec4(c, 1.0);
      }`})}function xt(){return new A({fog:!0,vertexColors:!0,uniforms:{...oe()},vertexShader:`
      varying vec3 vC; varying float vY;
      #include <fog_pars_vertex>
      void main(){
        vC = color;
        vec4 wp = modelMatrix * vec4(position,1.0);
        vY = wp.y;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      varying vec3 vC; varying float vY;
      #include <fog_pars_fragment>
      void main(){
        vec3 c = vC * mix(1.18, 0.5, smoothstep(0.0, 22.0, vY));
        gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
      }`})}function Ot(t,e=.55){return new A({fog:!0,uniforms:{...oe(),uMap:{value:t},uGlow:{value:e},uRep:{value:t.repeat}},vertexShader:`
      uniform vec2 uRep;
      varying vec2 vUv;
      #include <fog_pars_vertex>
      void main(){
        vUv = uv * uRep;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform sampler2D uMap; uniform float uGlow;
      varying vec2 vUv;
      #include <fog_pars_fragment>
      void main(){
        vec3 c = texture2D(uMap, vUv).rgb;
        float l = max(c.r, max(c.g, c.b));
        c *= 0.9 + uGlow * smoothstep(0.5, 0.95, l);
        gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
      }`})}function Lt(t){return new A({fog:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ce,side:te,uniforms:{...oe(),uMap:{value:t}},vertexShader:`
      varying vec2 vUv; varying vec3 vC;
      #include <fog_pars_vertex>
      void main(){
        vUv = uv; vC = color;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv; varying vec3 vC;
      #include <fog_pars_fragment>
      void main(){
        float a = texture2D(uMap, vUv).a;
        vec3 c = vC * a;
        #ifdef USE_FOG
          c *= exp(-fogDensity*fogDensity*vFogDepth*vFogDepth*0.6);
        #endif
        gl_FragColor = vec4(c, 1.0);
      }`})}function Gt(){return new A({side:ye,depthWrite:!1,fog:!1,uniforms:{uTime:Ae.time},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vDir;
      ${ct}
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.2, 1.0);
        vec3 zen = vec3(0.004, 0.008, 0.035);
        vec3 mid = vec3(0.018, 0.030, 0.105);
        vec3 hor = vec3(0.085, 0.060, 0.210);
        vec3 c = mix(hor, mid, smoothstep(0.0, 0.28, h));
        c = mix(c, zen, smoothstep(0.25, 0.9, h));
        vec2 cp = d.xz / (d.y + 0.35) * 1.6 + vec2(uTime*0.004, 0.0);
        float cl = fbm(cp*1.3) * smoothstep(0.02, 0.5, h);
        c += vec3(0.070, 0.035, 0.105) * smoothstep(0.42, 0.8, cl);
        c += vec3(0.16, 0.05, 0.14) * pow(1.0 - clamp(h,0.0,1.0), 7.0);
        gl_FragColor = vec4(c, 1.0);
      }`})}function ke(){return{uKey:{value:new E(.35,.9,.3).normalize()},uAmbient:{value:new I(.8,.84,1)},uRimA:{value:new I(1.6,.2,.7)},uRimB:{value:new I(1.4,1.6,.1)},uRimDirA:{value:new E(-1,.2,-.3).normalize()},uRimDirB:{value:new E(1,.2,-.3).normalize()}}}const ut=`
  varying vec3 vN; varying vec3 vW; varying vec2 vUv;
  #include <fog_pars_vertex>
  void main(){
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize((vec4(normalMatrix * normal, 0.0) * viewMatrix).xyz);
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`,mt=`
  uniform vec3 uColor; uniform vec3 uShade; uniform sampler2D uMap; uniform float uUseMap;
  uniform vec3 uKey; uniform vec3 uAmbient;
  uniform vec3 uRimA; uniform vec3 uRimB; uniform vec3 uRimDirA; uniform vec3 uRimDirB;
  uniform float uRim; uniform float uEmissive; uniform float uAlpha;
  uniform vec3 uEmissionColor; uniform float uUseEmissionColor; uniform float uAlphaTest; uniform float uMapAlpha;
  varying vec3 vN; varying vec3 vW; varying vec2 vUv;
  #include <fog_pars_fragment>
  void main(){
    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vW);
    vec3 base = uColor;
    vec4 texel = uUseMap > 0.5 ? texture2D(uMap, vUv) : vec4(1.0);
    base *= texel.rgb;
    float alpha = uAlpha * mix(1.0, texel.a, uMapAlpha);
    if (alpha < uAlphaTest) discard;
    float ndl = dot(N, uKey);
    float lit = smoothstep(-0.03, 0.04, ndl);
    float hi = smoothstep(0.62, 0.68, ndl);
    vec3 col = mix(base * uShade, base, lit) * (1.0 + 0.10*hi);
    col *= uAmbient;
    float fr = 1.0 - max(dot(N, V), 0.0);
    float edge = smoothstep(0.62, 0.72, fr);
    float ra = edge * smoothstep(0.05, 0.35, dot(N, uRimDirA));
    float rb = edge * smoothstep(0.05, 0.35, dot(N, uRimDirB));
    col += (uRimA * ra + uRimB * rb) * uRim;
    col += mix(base, uEmissionColor, uUseEmissionColor) * uEmissive;
    gl_FragColor = vec4(col, alpha);
    #include <fog_fragment>
  }`;function J(t,e,i={}){return new A({fog:!0,side:i.side??qe,transparent:i.alpha!==void 0&&i.alpha<1,uniforms:{...G.clone(pe.fog),uColor:{value:new I(e)},uShade:{value:new I(i.shade??5922728)},uMap:{value:i.map??null},uUseMap:{value:i.map?1:0},uRim:{value:i.rim??1},uEmissive:{value:i.emissive??0},uEmissionColor:{value:new I(i.emissionColor??0)},uUseEmissionColor:{value:i.emissionColor===void 0?0:1},uAlpha:{value:i.alpha??1},uAlphaTest:{value:i.alphaTest??0},uMapAlpha:{value:i.mapAlpha?1:0},uKey:t.uKey,uAmbient:t.uAmbient,uRimA:t.uRimA,uRimB:t.uRimB,uRimDirA:t.uRimDirA,uRimDirB:t.uRimDirB},vertexShader:ut,fragmentShader:mt})}let H=null;function dt(){return H||(H=new A({side:ye,fog:!0,uniforms:{...G.clone(pe.fog),uWidth:{value:.011},uInk:{value:new I(197914)}},vertexShader:`
      uniform float uWidth;
      #include <fog_pars_vertex>
      void main(){
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        float d = clamp(-mvPosition.z, 0.6, 16.0);
        mvPosition.xyz += n * uWidth * (0.3 + d * 0.2);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform vec3 uInk;
      #include <fog_pars_fragment>
      void main(){
        gl_FragColor = vec4(uInk, 1.0);
        #include <fog_fragment>
      }`}),H)}function pt(t,e,i=!0){const a=new L(t,e);if(i){const o=new L(t,dt());o.layers.set(ht),o.name="outline",a.add(o)}return a}const h={ink:"#04071a",night0:"#070c22",night1:"#0b1330",night2:"#131d48",night3:"#1e2b66",acid:"#e6ff00",magenta:"#ff2d95",magentaDeep:"#a8155f",paper:"#f3f0e4",teal:"#5f9aa8",orange:"#c48a5c",lavender:"#8a84c2",rust:"#a8525a",sky:"#86a8d6",warm:"#ffd9a6",cool:"#cfe6ff"};function me(t){const e=t.replace("#",""),i=parseInt(e.length===3?e.split("").map(a=>a+a).join(""):e,16);return[i>>16&255,i>>8&255,i&255]}function Se(t,e){const[i,a,o]=me(t);return`rgba(${i},${a},${o},${e})`}function gt(t,e,i){const a=me(t),o=me(e);return"#"+a.map((n,f)=>Math.round(n+(o[f]-n)*i)).map(n=>n.toString(16).padStart(2,"0")).join("")}const R={dela:'"Dela Gothic One","Noto Sans SC Black","Yu Gothic","Hiragino Sans","Microsoft YaHei",sans-serif',rock:'"RocknRoll One","Dela Gothic One","Noto Sans SC Black","Yu Gothic",sans-serif',reggae:'"Reggae One","Dela Gothic One","Noto Sans SC Black","Yu Gothic",sans-serif',dot:'"DotGothic16","Dela Gothic One","Noto Sans SC Black","MS Gothic",monospace',zen:'"Zen Antique","Noto Sans SC Black","Yu Mincho","Hiragino Mincho ProN",serif',anton:'"Anton","Dela Gothic One","Noto Sans SC Black",Impact,sans-serif',sc:'"Noto Sans SC Black","Dela Gothic One","Microsoft YaHei","PingFang SC",sans-serif'},vt=["Dela Gothic One","RocknRoll One","Reggae One","DotGothic16","Zen Antique","Anton","Noto Sans SC Black"];async function zt(t=2500){if(!("fonts"in document))return;const e=Promise.all(vt.map(i=>document.fonts.load(`32px "${i}"`,"あ街A0拉").catch(()=>{})));await Promise.race([e,new Promise(i=>setTimeout(i,t))])}const bt=new Set(["ー","〜","～","—","-","―","…","→","(",")","（","）"]);function Ee(t,e,i,a,o){let s=o;t.font=`${s}px ${i}`;const n=t.measureText(e).width;return n>a&&(s*=a/n),Math.max(4,s)}function P(t,e,i,a,o,s,n,f,d){const l=e.split(`
`),u=s/l.length;let r=1/0;for(const c of l)r=Math.min(r,Ee(t,c,n,o,u*.92));return t.font=`${r}px ${n}`,t.textAlign="center",t.textBaseline="middle",l.forEach((c,p)=>{const b=a+(p-(l.length-1)/2)*Math.min(u,r*1.12)+r*.04;t.fillStyle=f,t.fillText(c,i,b)}),r}function de(t,e,i,a,o,s,n,f,d){const l=[...e.replace(/\n/g,"")],u=l.length;let r=Math.min(o,s/(u*1.04));t.font=`${r}px ${n}`;let c=0;for(const v of l)c=Math.max(c,t.measureText(v).width);c>o&&(r*=o/c),t.font=`${r}px ${n}`,t.textAlign="center",t.textBaseline="middle";const p=Math.min(r*1.06,s/u),b=a-p*(u-1)/2;return l.forEach((v,m)=>{const T=b+m*p+r*.04;t.save(),t.translate(i,T),bt.has(v)&&t.rotate(Math.PI/2),d?(t.lineJoin="round",t.strokeStyle=d.color,t.lineWidth=d.width*r,t.strokeText(v,0,0)):(t.fillStyle=f,t.fillText(v,0,0)),t.restore()}),r}function Ne(t,e,i,a,o,s){t.beginPath(),t.moveTo(e+s,i),t.arcTo(e+a,i,e+a,i+o,s),t.arcTo(e+a,i+o,e,i+o,s),t.arcTo(e,i+o,e,i,s),t.arcTo(e,i,e+a,i,s),t.closePath()}function Vt(t,e,i,a){const o=Math.min(e,i),s=a.accent??a.fg;if(a.kind==="neon"){t.fillStyle=h.ink,t.fillRect(0,0,e,i);const r=t.createRadialGradient(e/2,i/2,0,e/2,i/2,Math.max(e,i)*.6);r.addColorStop(0,Se(a.fg,.16)),r.addColorStop(1,Se(a.fg,0)),t.fillStyle=r,t.fillRect(0,0,e,i),t.save(),t.shadowColor=s,t.shadowBlur=o*.12,t.strokeStyle=s,t.lineWidth=Math.max(2,o*.035),Ne(t,o*.08,o*.08,e-o*.16,i-o*.16,o*.1),t.stroke(),t.restore();const c=o*.2,p=o*.2,b=(v,m,T)=>{if(t.save(),t.shadowColor=a.fg,t.shadowBlur=T,a.vertical)de(t,a.text,e/2,i/2,e-c*2,i-p*2,R[a.font],v,{color:v,width:m});else{const g=Ee(t,a.text,R[a.font],e-c*2,i-p*2);t.font=`${g}px ${R[a.font]}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.strokeStyle=v,t.lineWidth=m*g,t.strokeText(a.text,e/2,i/2+g*.04)}t.restore()};b(a.fg,.085,o*.18),b(gt(a.fg,"#ffffff",.75),.03,o*.04);return}t.fillStyle=a.bg,t.fillRect(0,0,e,i);const n=t.createRadialGradient(e/2,i/2,o*.1,e/2,i/2,Math.max(e,i)*.75);n.addColorStop(0,"rgba(255,255,255,0.10)"),n.addColorStop(1,"rgba(0,0,20,0.30)"),t.fillStyle=n,t.fillRect(0,0,e,i);let f=o*.1,d=o*.1,l=e-o*.1,u=i-o*.1;if(a.deco==="slash")t.fillStyle=s,t.beginPath(),a.vertical?(t.moveTo(0,i),t.lineTo(e,i),t.lineTo(e,i-o*.9),t.lineTo(0,i-o*.45)):(t.moveTo(0,0),t.lineTo(o*.9,0),t.lineTo(o*.45,i),t.lineTo(0,i)),t.closePath(),t.fill();else if(a.deco==="stripe"){t.save(),t.fillStyle=s;const r=o*.16,c=r*.9;if(a.vertical){t.beginPath(),t.rect(0,i-r,e,r),t.clip();for(let p=-r;p<e+r;p+=c*2)t.beginPath(),t.moveTo(p,i),t.lineTo(p+c,i),t.lineTo(p+c+r,i-r),t.lineTo(p+r,i-r),t.fill();u-=r}else{t.beginPath(),t.rect(0,i-r,e,r),t.clip();for(let p=-r;p<e+r;p+=c*2)t.beginPath(),t.moveTo(p,i),t.lineTo(p+c,i),t.lineTo(p+c+r,i-r),t.lineTo(p+r,i-r),t.fill();u-=r}t.restore()}else a.deco==="frame"&&(t.strokeStyle=a.fg,t.lineWidth=Math.max(2,o*.03),t.strokeRect(o*.07,o*.07,e-o*.14,i-o*.14),f+=o*.06,d+=o*.06,l-=o*.06,u-=o*.06);if(a.badge){const r=a.vertical?e*.62:i*.62,c=a.vertical?e/2-r/2:f,p=a.vertical?d:i/2-r/2;t.fillStyle=a.fg,t.fillRect(c,p,r,r),P(t,a.badge,c+r/2,p+r/2,r*.8,r*.7,R.anton,a.bg),a.vertical?d+=r+o*.08:f+=r+o*.1}if(a.sub)if(a.vertical){const r=Math.min(i*.14,e*.7);t.fillStyle=a.fg,t.fillRect(0,u-r+o*.1,e,r),P(t,a.sub,e/2,u-r/2+o*.1,e*.84,r*.62,R.anton,a.bg),u-=r}else{const r=(u-d)*.26;P(t,a.sub,(f+l)/2,u-r/2,l-f,r*.9,R.anton,a.deco==="slash"?a.fg:s),u-=r}a.vertical?de(t,a.text,(f+l)/2,(d+u)/2,l-f,u-d,R[a.font],a.fg):P(t,a.text,(f+l)/2,(d+u)/2,l-f,u-d,R[a.font],a.fg),t.strokeStyle="rgba(0,0,10,0.55)",t.lineWidth=Math.max(1.5,o*.02),t.strokeRect(0,0,e,i)}const $t=[{t:"カラオケ うたうクジラ",s:"カラオケ",en:"KARAOKE",font:"dela"},{t:"大衆酒場 ねこぜ",s:"酒場ねこぜ",en:"IZAKAYA",font:"reggae"},{t:"炭火やきとり とさか",s:"やきとり",en:"YAKITORI",font:"reggae"},{t:"焼肉 牛ノ刻",s:"焼肉",en:"YAKINIKU",font:"reggae"},{t:"まわる寿司 うず潮",s:"寿司",en:"SUSHI",font:"zen"},{t:"夜カレー 月光",s:"カレー",en:"CURRY",font:"rock"},{t:"たこ焼き まんまる",s:"たこ焼き",en:"TAKOYAKI",font:"rock"},{t:"クレープ もこもこ",s:"クレープ",en:"CREPE",font:"rock"},{t:"古着屋 ヌケガラ",s:"古着",en:"USED CLOTHING",font:"dela"},{t:"スニーカー 足音",s:"スニーカー",en:"KICKS",font:"dela"},{t:"くすりのミミズク",s:"薬",en:"DRUG",font:"dela"},{t:"まんが喫茶 ヒルネ",s:"まんが喫茶",en:"COMIC CAFE",font:"rock"},{t:"ダーツ＆ビリヤード 9番",s:"ダーツ",en:"DARTS & POOL",font:"dela"},{t:"ヘアサロン ハサミ座",s:"美容室",en:"HAIR",font:"rock"},{t:"占い 星めがね",s:"占い",en:"FORTUNE",font:"zen"},{t:"英会話 ペラペラ塾",s:"英会話",en:"ENGLISH",font:"rock"},{t:"センター街 歯科",s:"歯科",en:"DENTAL",font:"dela"},{t:"買取 トラの子",s:"買取",en:"WE BUY",font:"dela"},{t:"スマホ修理 ピカッと",s:"スマホ修理",en:"REPAIR",font:"dela"},{t:"メガネの視界",s:"メガネ",en:"OPTICAL",font:"dela"},{t:"楽器 六弦堂",s:"楽器",en:"GUITARS",font:"zen"},{t:"BAR 終電",s:"BAR",en:"BAR",font:"anton"},{t:"純喫茶 しずく",s:"喫茶",en:"COFFEE",font:"zen"},{t:"牛丼 どんぶり番長",s:"牛丼",en:"GYUDON",font:"reggae"},{t:"立喰そば はやて",s:"そば",en:"SOBA",font:"zen"},{t:"餃子 ひとくち",s:"餃子",en:"GYOZA",font:"reggae"},{t:"雑貨 ガラクタ堂",s:"雑貨",en:"ZAKKA",font:"rock"},{t:"カプセルトイ ガチャの森",s:"ガチャ",en:"CAPSULE TOYS",font:"rock"},{t:"ミニシアター 夜行",s:"映画",en:"CINEMA",font:"zen"},{t:"貸スタジオ 音箱",s:"スタジオ",en:"STUDIO",font:"dela"},{t:"ネイル ツメキリ",s:"ネイル",en:"NAIL",font:"rock"},{t:"麻雀 東風荘",s:"麻雀",en:"MAHJONG",font:"zen"},{t:"中華 龍のひげ",s:"中華",en:"CHINESE",font:"reggae"},{t:"ライブハウス 地下二階",s:"LIVE",en:"LIVE HOUSE",font:"dela"},{t:"帽子 てっぺん",s:"帽子",en:"HATS",font:"rock"},{t:"アニメ・まんが ページ",s:"まんが",en:"COMICS",font:"rock"}],St=["酒","麺","薬","肉","湯","夜","雨","歌","本","靴","茶","音","丼","串","占"],Mt=["OPEN","24H","BAR","LIVE","SALE","CAFE","B1","CLUB","USED","TAX FREE","KARAOKE","DARTS"],Tt=[[{bg:h.acid,fg:h.ink,accent:h.magenta,kind:"box"},16],[{bg:h.ink,fg:h.acid,accent:h.acid,kind:"neon"},12],[{bg:h.magenta,fg:h.paper,accent:h.acid,kind:"box"},13],[{bg:h.ink,fg:h.magenta,accent:h.magenta,kind:"neon"},11],[{bg:h.paper,fg:h.ink,accent:h.magenta,kind:"box"},12],[{bg:h.paper,fg:h.magentaDeep,accent:h.magenta,kind:"box"},6],[{bg:h.night3,fg:h.paper,accent:h.acid,kind:"box"},8],[{bg:h.ink,fg:h.paper,accent:h.paper,kind:"neon"},5],[{bg:"#3d6570",fg:h.paper,accent:h.acid,kind:"box"},4],[{bg:"#5b5690",fg:h.paper,accent:h.acid,kind:"box"},4],[{bg:"#8a5a3c",fg:h.paper,accent:h.acid,kind:"box"},3],[{bg:"#7a3a44",fg:h.paper,accent:h.acid,kind:"box"},3],[{bg:h.night1,fg:h.acid,accent:h.magenta,kind:"box"},6]];function De(t){return t.weighted(Tt)}function Kt(t,e,i,a,o){const s=De(t),n=s.kind==="neon"?"none":t.weighted([["none",5],["slash",2],["stripe",2],["frame",3]]),f=!a||t.chance(.25);return{kind:s.kind,text:f?e.s:e.t.replace(" ",i?"":" "),sub:s.kind==="box"&&t.chance(.6)?e.en:void 0,vertical:i,bg:s.bg,fg:s.fg,accent:s.accent,font:e.font??"dela",badge:o!==void 0&&s.kind==="box"&&t.chance(.55)?o<0?"B1":`${o}F`:void 0,deco:n}}function jt(t,e){const i=De(t),a=e??(t.chance(.6)?t.pick(St):t.pick(Mt)),o=a.length===1;return{kind:i.kind,text:a,bg:i.bg,fg:i.fg,accent:i.accent,font:o?t.pick(["zen","dela","reggae"]):"anton",deco:i.kind==="box"&&t.chance(.4)?"frame":"none"}}function Yt(t,e,i,a){t.fillStyle=a?h.magenta:h.acid,t.fillRect(0,0,e,i);const o=a?h.paper:h.ink,s=e*.26,n=e/2,f=e*.42;t.fillStyle=o,t.beginPath(),t.arc(n,f,s,0,Math.PI*2),t.fill(),t.strokeStyle=a?h.magenta:h.acid,t.lineWidth=Math.max(1.5,e*.035),t.beginPath(),t.moveTo(n-s,f),t.lineTo(n+s,f),t.moveTo(n,f-s),t.lineTo(n,f+s),t.stroke(),t.beginPath(),t.arc(n-s*1.25,f,s*.95,-.9,.9),t.stroke(),t.beginPath(),t.arc(n+s*1.25,f,s*.95,Math.PI-.9,Math.PI+.9),t.stroke(),de(t,"バスケットボールストリート",e/2,i*.57,e*.5,i*.66,R.dela,o),t.fillStyle=o,t.fillRect(0,i-e*.3,e,e*.3),P(t,"CENTER-GAI",e/2,i-e*.15,e*.86,e*.2,R.anton,a?h.magenta:h.acid)}function Qt(t,e,i,a,o,s){t.fillStyle=o,t.fillRect(0,0,e,i),t.fillStyle=h.ink,t.fillRect(e*.05,i*.025,e*.9,i*.07),P(t,s,e/2,i*.06,e*.8,i*.05,R.dela,h.acid);const n=e*.07,f=i*.115,d=e*.86,l=i*.47,u=t.createLinearGradient(0,f,0,f+l);u.addColorStop(0,"#fffdf0"),u.addColorStop(1,"#dfe9ff"),t.fillStyle=u,t.fillRect(n,f,d,l);const r=6,c=3,p=["#e6ff00","#ff2d95","#f3f0e4","#5f9aa8","#8a84c2","#c48a5c","#1e2b66","#7d9a6a","#a8525a"];for(let b=0;b<c;b++){const v=f+l/c*b;for(let m=0;m<r;m++){const T=d/r*.62,g=l/c*.62,k=n+d/r*(m+.5)-T/2,_=v+l/c*.1,se=a.pick(p);t.fillStyle=se,Ne(t,k,_,T,g,T*.18),t.fill(),t.fillStyle="rgba(0,0,20,0.35)",t.fillRect(k,_+g*.38,T,g*.22),t.fillStyle="rgba(255,255,255,0.5)",t.fillRect(k+T*.12,_+g*.06,T*.14,g*.88),t.fillStyle=a.chance(.3)?h.magenta:"#39457d",t.fillRect(k,_+g*1.12,T,g*.2)}t.fillStyle="rgba(0,0,30,0.25)",t.fillRect(n,v+l/c*.97,d,l/c*.03)}t.fillStyle="rgba(0,0,20,0.28)",t.fillRect(e*.07,i*.62,e*.86,i*.2),t.fillStyle=h.ink,t.fillRect(e*.62,i*.64,e*.26,i*.09),t.fillStyle=h.acid,t.fillRect(e*.66,i*.655,e*.07,i*.02),t.fillStyle="#9aa3c7",t.fillRect(e*.12,i*.65,e*.4,i*.035),P(t,"つめた〜い",e*.32,i*.76,e*.4,i*.045,R.rock,h.cool),t.fillStyle="#02030c",t.fillRect(e*.14,i*.86,e*.72,i*.085),t.strokeStyle="rgba(255,255,255,0.18)",t.lineWidth=2,t.strokeRect(e*.14,i*.86,e*.72,i*.085)}function Xt(t,e,i){t.fillStyle=h.night1,t.fillRect(0,0,e,i);const a=t.createLinearGradient(0,0,0,i);a.addColorStop(0,"rgba(255,255,255,0.08)"),a.addColorStop(1,"rgba(0,0,0,0.2)"),t.fillStyle=a,t.fillRect(0,0,e,i),t.fillStyle=h.acid,t.beginPath(),t.moveTo(e*.035,i*.1),t.lineTo(e*.985,i*.1),t.lineTo(e*.965,i*.72),t.lineTo(e*.015,i*.72),t.closePath(),t.fill(),P(t,"渋谷センター街",e/2,i*.41,e*.9,i*.56,R.dela,h.ink),P(t,"SHIBUYA  CENTER-GAI  ・  バスケットボールストリート",e/2,i*.86,e*.92,i*.17,R.anton,h.paper),t.fillStyle=h.magenta,t.fillRect(0,i*.745,e,i*.022)}function qt(t,e,i,a){if(t.fillStyle=h.night1,t.fillRect(0,0,e,i),a===0)t.fillStyle=h.magenta,t.beginPath(),t.moveTo(0,i*.18),t.lineTo(e,i*.02),t.lineTo(e,i*.56),t.lineTo(0,i*.72),t.closePath(),t.fill(),t.fillStyle=h.acid,t.beginPath(),t.moveTo(0,i*.76),t.lineTo(e,i*.6),t.lineTo(e,i*.78),t.lineTo(0,i*.94),t.closePath(),t.fill(),t.save(),t.translate(e/2,i*.37),t.rotate(-.16),P(t,`雨
上
が
り`,0,0,e*.6,i*.52,R.dela,h.paper),t.restore(),t.save(),t.translate(e/2,i*.77),t.rotate(-.16),P(t,"AFTER RAIN",0,0,e*.8,i*.1,R.anton,h.ink),t.restore();else{for(let o=0;o<i;o+=e*.06)for(let s=0;s<e;s+=e*.06){const n=(1-o/i)*e*.03;t.fillStyle=(s+o)%2?h.acid:h.magenta,t.beginPath(),t.arc(s+e*.03,o+e*.03,Math.max(.5,n),0,Math.PI*2),t.fill()}t.fillStyle=h.ink,t.fillRect(0,i*.58,e,i*.3),P(t,`終電まで
あそべ。`,e/2,i*.73,e*.86,i*.26,R.dela,h.acid)}t.fillStyle="rgba(0,0,10,0.22)";for(let o=0;o<i;o+=4)t.fillRect(0,o,e,1)}function Zt(t=128){const e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),a=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.25,"rgba(255,255,255,0.55)"),a.addColorStop(.55,"rgba(255,255,255,0.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,t,t),e}const Me=new Map;function C(t,e){let i=Me.get(t);return i||(i=e(),Me.set(t,i)),i}const K=(t,e)=>C(`c${t}_${e}`,()=>new we(t,e,5,12)),Q=t=>C(`s${t}`,()=>new j(t,18,14)),Ct=(t,e,i=5)=>C(`k${t}_${e}_${i}`,()=>new Re(t,e,i)),ae=new Map;function yt(t,e,i){const a=`face${t}${e}${i}`,o=ae.get(a);if(o)return o;const s=i?512:256,n=s/2,f=s/512,d=document.createElement("canvas");d.width=s,d.height=n;const l=d.getContext("2d");l.fillStyle=t,l.fillRect(0,0,s,n),l.scale(f,f);const u=128,r=138,c=(b,v,m,T,g)=>{l.fillStyle=g,l.beginPath(),l.ellipse(b,v,m,T,0,0,Math.PI*2),l.fill()};c(u-44,r+22,13,6,"rgba(255,90,140,0.22)"),c(u+44,r+22,13,6,"rgba(255,90,140,0.22)");for(const b of[-1,1]){const v=u+b*33,m=r;l.save(),l.translate(v,m),l.scale(1.2,1.2),l.translate(-v,-m),c(v,m+1,13,15,"#fbfbff"),c(v-b*1.5,m+2,10,13.5,e),c(v-b*1.5,m+3,5.5,8.5,"#0a0d24"),c(v-b*1.5,m+9,7,4.5,"rgba(255,255,255,0.28)"),c(v-4.5,m-4,3.6,4.6,"#ffffff"),c(v+3.5,m+7,1.7,2.1,"#ffffff"),l.strokeStyle="#0a0d24",l.lineCap="round",l.lineWidth=5.5,l.beginPath(),l.moveTo(v-b*16,m-6),l.quadraticCurveTo(v,m-19,v+b*15,m-10),l.stroke(),l.lineWidth=3,l.beginPath(),l.moveTo(v+b*15,m-10),l.lineTo(v+b*20,m-14),l.stroke(),l.fillStyle="rgba(10,13,36,0.35)",l.beginPath(),l.moveTo(v-b*15,m-7),l.quadraticCurveTo(v,m-17,v+b*14,m-10),l.quadraticCurveTo(v,m-9,v-b*15,m-7),l.fill(),l.lineWidth=1.6,l.beginPath(),l.moveTo(v-b*9,m+16),l.quadraticCurveTo(v,m+18,v+b*10,m+14),l.stroke(),l.lineWidth=3.4,l.beginPath(),l.moveTo(v-b*15,m-24),l.lineTo(v+b*14,m-30),l.stroke(),l.restore()}l.strokeStyle="rgba(120,60,60,0.6)",l.lineWidth=1.8,l.beginPath(),l.moveTo(u-1,r+22),l.lineTo(u+2,r+25),l.stroke(),l.strokeStyle="#5a2030",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(u-9,r+41),l.quadraticCurveTo(u+2,r+44,u+11,r+38),l.stroke();const p=new ge(d);return p.colorSpace=_e,p.anisotropy=4,ae.set(a,p),p}function wt(t){const e=`jk${t.jacket}${t.trim}${t.hero}${t.accent}`,i=ae.get(e);if(i)return i;const a=512,o=256,s=document.createElement("canvas");s.width=a,s.height=o;const n=s.getContext("2d");n.fillStyle=t.jacket,n.fillRect(0,0,a,o),n.fillStyle=t.trim,n.fillRect(0,0,a,o*.2),n.fillRect(0,o*.9,a,o*.1),n.fillRect(0,0,5,o),n.fillRect(a-5,0,5,o),t.hero?(n.save(),n.translate(a/2,o*.56),n.fillStyle=t.trim,n.beginPath(),n.moveTo(-66,-52),n.lineTo(70,-60),n.lineTo(62,56),n.lineTo(-72,62),n.closePath(),n.fill(),P(n,"雨",0,-8,96,86,R.dela,t.jacket),P(n,"AFTER RAIN CLUB",0,46,116,15,R.anton,t.jacket),n.restore(),n.fillStyle=t.accent,n.fillRect(22,o*.36,64,9),n.fillRect(a-86,o*.36,64,9)):(n.fillStyle=t.accent,n.fillRect(0,o*.2,a,5));const f=new ge(s);return f.colorSpace=_e,f.anisotropy=4,ae.set(e,f),f}let he=null;function Ie(){if(!he){const e=document.createElement("canvas");e.width=e.height=64;const i=e.getContext("2d"),a=i.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(0,0,8,0.85)"),a.addColorStop(.6,"rgba(0,0,8,0.35)"),a.addColorStop(1,"rgba(0,0,8,0)"),i.fillStyle=a,i.fillRect(0,0,64,64),he=new ge(e)}const t=new L(C("blob",()=>new Ze(1,1).rotateX(-Math.PI/2)),new ie({map:he,transparent:!0,depthWrite:!1,fog:!0}));return t.position.y=.012,t.scale.set(.95,1,.8),t.renderOrder=2,t}class Jt{constructor(e){this.look=e,this.rig=ke();const i=this.rig,a=e,o=!!a.hero,s=(S,M={})=>J(i,S,M),n=J(i,"#ffffff",{map:wt(a),shade:6971312}),f=s(a.jacket,{shade:6971312}),d=s(a.trim,{shade:5595312,rim:1}),l=s(a.pants,{shade:5595312,rim:1}),u=s(a.skin,{shade:13073050,rim:.8}),r=J(i,"#ffffff",{map:yt(a.skin,a.eye,o),shade:13666981,rim:.7}),c=s(a.hair,{shade:5527728,rim:1.1}),p=s(a.hair2??a.hair,{shade:9064352,rim:.9}),b=s(a.shoes,{shade:7370944}),v=s(a.sole,{shade:7362720}),m=s(a.accent,{shade:7362720}),T=(S,M,y,w,U)=>{const N=new Z;return N.position.set(y,w,U),M.add(N),this.j[S]=N,N},g=(S,M,y,w=0,U=0,N=0,z=1,x=1,V=1,re=!0)=>{const O=pt(M,y,re);return O.position.set(w,U,N),O.scale.set(z,x,V),S.add(O),O};this.root.add(this.body);const k=T("hips",this.body,0,this.hipY,0);g(k,Q(.125),l,0,0,0,1.1,.74,.86);for(const S of[1,-1]){const M=S===1?"L":"R",y=T(`thigh${M}`,k,.085*S,-.02,0);g(y,K(.078,.27),l,0,-.2,0);const w=T(`shin${M}`,y,0,-.41,0);g(w,K(.068,.24),l,0,-.165,0),a.skirt&&g(w,K(.04,.3),u,0,-.2,0),g(w,C("sock",()=>new $(.043,.043,.07,10)),b,0,-.355,0);const U=T(`foot${M}`,w,0,-.4,0);g(U,Q(.062),b,0,-.03,.045,.92,.78,1.95),g(U,Q(.062),v,0,-.068,.042,1,.36,2.2)}a.skirt&&g(k,C("skirt",()=>new $(.15,.24,.3,14,1,!0)),s(a.pants,{side:te,shade:5595312}),0,-.12,0,1,1,.85);const _=T("spine",k,0,.05,0),se=C(a.coat?"coat":"torso",()=>{const S=a.coat?[[.21,-.42],[.2,-.2],[.185,.02],[.195,.2],[.2,.32],[.18,.41],[.12,.47],[.06,.5],[0,.5]]:[[.16,-.07],[.176,-.035],[.182,.08],[.186,.22],[.184,.33],[.168,.41],[.115,.47],[.06,.5],[0,.5]];return new Je(S.map(([M,y])=>new D(M,y)),22)});if(g(_,se,n,0,0,0,1,1,.7),g(_,C("neck",()=>new $(.046,.052,.09,10)),u,0,.525,0),g(_,C("collar",()=>new le(.078,.03,8,16).rotateX(Math.PI/2)),d,0,.492,-.004,1,1,.9),a.coat||g(_,Q(.11),f,0,.445,-.1,1.15,.5,.7),a.bag){const S=g(_,C("bag",()=>new we(.1,.16,4,10)),d,0,.2,-.2,1.15,1,.62);g(S,C("tag",()=>new He(.07,.045,.012)),m,.05,.02,-.105,1,1,1,!1)}a.headphones&&g(_,C("phones",()=>new le(.098,.02,8,18,Math.PI*1.25).rotateX(Math.PI/2).rotateY(Math.PI*.875)),m,0,.5,0);for(const S of[1,-1]){const M=S===1?"L":"R",y=T(`arm${M}`,_,.2*S,.405,0);g(y,K(.058,.18),f,0,-.125,0);const w=T(`fore${M}`,y,0,-.27,0);g(w,K(.052,.15),f,0,-.105,0),g(w,C("cuff",()=>new $(.046,.046,.05,10)),d,0,-.215,0),g(w,Q(.037),u,0,-.268,0)}const F=T("head",_,0,.672,.008);F.scale.setScalar(1.15),g(F,C("head",()=>new j(.118,28,20)),r,0,0,0,.95,1.06,.98);const q=1.08,Ue=C("hairBack",()=>new j(.131,22,14,Math.PI/2+q,Math.PI*2-q*2,0,Math.PI*.64)),Fe=C("hairTop",()=>new j(.132,16,8,Math.PI/2-q-.05,q*2+.1,0,Math.PI*.3)),ne=J(i,a.hair,{shade:5527728,rim:1.1,side:te});g(F,Ue,ne,0,.006,-.004,.97,1.08,1),g(F,Fe,ne,0,.008,0,.97,1.08,1);const B=(S,M,y,w,U,N,z,x,V=c,re=.55)=>{const O=g(F,Ct(S,M),V,y,w,U,1,1,re);return O.rotation.set(N,z,x,"YXZ"),O};if(a.hairStyle==="messy"||a.hairStyle==="bob"||a.hairStyle==="long"){for(let M=0;M<6;M++){const y=(M/5-.5)*1.9,w=.058+M%2*.016+(M===4?.02:0);B(.042,w,Math.sin(y)*.114,.092-w*.42,Math.cos(y)*.114+.004,Math.PI-.1,y,.32+(M-2.5)*.05,M===4&&a.hair2?p:c,.5)}B(.036,a.hairStyle==="messy"?.15:.2,.112,-.012,.045,Math.PI-.04,1.3,-.06,p),B(.036,a.hairStyle==="messy"?.13:.2,-.112,-.004,.045,Math.PI-.04,-1.3,.06)}if(a.hairStyle==="messy"){for(let S=0;S<6;S++){const M=Math.PI+(S-2.5)*.44;B(.05,.15,Math.sin(M)*.096,-.07,Math.cos(M)*.096,Math.PI+.5,M,0,S===4?p:c,.72)}B(.045,.12,.035,.125,-.03,-.75,.9,-.35,c,.8),B(.045,.11,-.05,.12,-.05,-.9,-.9,.4,c,.8),B(.048,.13,-.005,.105,-.095,-1.25,.15,.05,c,.8),B(.04,.1,.07,.07,-.09,-1.4,.9,0,c,.8),B(.04,.1,-.075,.065,-.085,-1.4,-.9,0,c,.8),B(.03,.085,.02,.145,.03,-.25,.2,-.75,c,.7)}else a.hairStyle==="long"?g(F,K(.1,.24),c,0,-.17,-.07,1.08,1,.5):a.hairStyle==="bob"?g(F,C("bobBack",()=>new j(.135,16,10,0,Math.PI*2,Math.PI*.45,Math.PI*.32)),ne,0,-.01,-.012,1.02,1.1,1):a.hairStyle==="cap"&&(g(F,C("capDome",()=>new j(.134,18,8,0,Math.PI*2,0,Math.PI*.42)),m,0,.012,0,.98,1.05,1),g(F,C("visor",()=>new $(.1,.1,.014,14,1,!1,-Math.PI/2,Math.PI)),m,0,.052,.085,1,1,1.15));if(a.umbrella){this.umbrellaArm=!0;const S=new Z;S.position.set(-.2,.36,.16),_.add(S);const M=new L(C("uShaft",()=>new $(.009,.009,.95,6)),d);M.position.y=.42,S.add(M);const y=new L(C("uCanopy",()=>new Re(.62,.2,8,1,!0)),new ie({color:12374783,transparent:!0,opacity:.13,side:te,depthWrite:!1,fog:!0}));y.position.y=.82,S.add(y);const w=new L(C("uRing",()=>new le(.62,.008,4,8).rotateX(Math.PI/2)),new ie({color:14674175,transparent:!0,opacity:.55,fog:!0}));w.position.y=.72,S.add(w);const U=new We(C("uRibs",()=>{const N=[];for(let x=0;x<8;x++){const V=x/8*Math.PI*2;N.push(0,.92,0,Math.sin(V)*.62,.72,Math.cos(V)*.62)}const z=new Te;return z.setAttribute("position",new ue(N,3)),z}),new et({color:14674175,transparent:!0,opacity:.4,fog:!0}));S.add(U)}this.root.add(Ie()),this.root.traverse(S=>{S.name==="outline"&&this.outlines.push(S)}),this.root.scale.setScalar((a.height??1)*.965)}root=new Z;rig;j={};phase=Math.random()*6.28;hipY=.925;t0=Math.random()*10;umbrellaArm=!1;body=new Z;outlines=[];update(e,i,a){const o=this.j,s=fe.lerp,n=fe.clamp(i/1.5,0,1),f=fe.clamp((i-2.8)/2,0,1),d=s(1.38,2.7,f);this.phase+=i*e/d*Math.PI*2;const l=this.phase,u=Math.sin(l),r=Math.cos(l),c=a+this.t0,p=s(.48,.95,f)*n,b=s(.9,1.75,f)*n,v=Math.sin(c*1.7)*.012*(1-n),m=1-n;o.thighL.rotation.set(-p*u-.2*f*n,0,.03+.04*m),o.thighR.rotation.set(p*u-.2*f*n,0,-.03-.04*m),o.shinL.rotation.set(b*Math.max(0,r)+.12*n,0,0),o.shinR.rotation.set(b*Math.max(0,-r)+.12*n,0,0),o.footL.rotation.set(.3*p*u-.1*Math.max(0,r)*n,0,0),o.footR.rotation.set(-.3*p*u-.1*Math.max(0,-r)*n,0,0),o.hips.position.y=this.hipY+Math.cos(l*2)*s(.016,.05,f)*n-.03*f*n-.008*n,o.hips.rotation.set(0,u*.1*n,r*.035*n+Math.sin(c*.5)*.02*m);const T=s(.03,.27,f)*n;o.spine.rotation.set(T+v,-u*.2*n,-r*.03*n-Math.sin(c*.5)*.015*m),o.head.rotation.set(-T*.7+Math.sin(c*.9)*.02*m,u*.1*n+Math.sin(c*.37)*.22*m,0);const g=s(.42,1.05,f)*n,k=s(.2,1.45,f)*n+.2;o.armL.rotation.set(g*u+.03,0,.075+.02*m),o.armR.rotation.set(-g*u+.03,0,-.075-.02*m),o.foreL.rotation.set(-k-Math.max(0,-u)*.35*n,0,0),o.foreR.rotation.set(-k-Math.max(0,u)*.35*n,0,0),this.umbrellaArm&&(o.armR.rotation.set(-.55,0,-.05),o.foreR.rotation.set(-1.75,0,0))}}function Ht(t){const e=["#1a2148","#232a55","#2a2444","#1c2a40","#30344f","#3a3350"],i=["#3d4a7a","#55507f","#5b6b85","#6b5a70","#444a66","#72788f","#8a84a8","#4f6470"],a=t.chance(.22),o=t.chance(.5)?h.magenta:h.acid;return{jacket:a?t.chance(.5)?"#c9d94a":"#d9578f":t.pick(i),trim:t.pick(e),pants:t.pick(e),shoes:t.pick(["#d9d6cc","#22284a","#c9c2d8"]),sole:t.pick(["#d9d6cc","#22284a",o]),hair:t.pick(["#161a3a","#2a2140","#3a2a3a","#4a3a44","#1f2a44"]),hair2:void 0,skin:t.pick(["#f1c8ae","#e9b99b","#f6d6c0","#d9a587"]),eye:"#2a3060",accent:o,hairStyle:t.pick(["bob","long","cap","messy","bob"]),coat:t.chance(.4),skirt:t.chance(.25),umbrella:t.chance(.5),bag:t.chance(.4),height:t.range(.9,1.04)}}const Rt="./assets/characters/whale-girl/DeepSeek-chan.web.vrm",_t=1.58,Pt=.0032,At=`
uniform vec3 uNeonA; uniform vec3 uNeonB; uniform vec3 uNeonDirA; uniform vec3 uNeonDirB; uniform float uNeonGain;
`,kt=`
  #ifndef OUTLINE
  {
    vec3 neonN = normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
    float neonEdge = smoothstep( 0.62, 0.72, 1.0 - max( dot( viewDir, normal ), 0.0 ) );
    col += ( uNeonA * smoothstep( 0.05, 0.35, dot( neonN, uNeonDirA ) ) + uNeonB * smoothstep( 0.05, 0.35, dot( neonN, uNeonDirB ) ) ) * neonEdge * uNeonGain;
  }
  #endif
`,ce="col += totalEmissiveRadiance;",Et=`
  #ifndef OUTLINE
    col = mix( col, diffuseColor.rgb, 0.7 );
  #endif
`;class Be{model=new tt;root=this.model.root;rig=ke();key=new it(16777215,Math.PI);outlines=[];home=null;homeKey=new E;dir=new E;yAxis=new E(0,1,0);static async load(e){const i=new Be;return await i.model.load(Rt,_t,e),await i.model.loadPhantomMask().catch(a=>console.warn("面具未加载，保留日常形态",a)),i.setup(),i}setup(){const{rig:e,model:i}=this;i.setStyle({outline:Pt,toony:.95,shade:.02});for(const o of i.materials){if(!o.fragmentShader.includes(ce))throw new Error("MToon shader changed: neon rim anchor not found");const s=/skin|head|Mouth/i.test(o.name),n=o.uniforms;n.uNeonA=e.uRimA,n.uNeonB=e.uRimB,n.uNeonDirA=e.uRimDirA,n.uNeonDirB=e.uRimDirB,n.uNeonGain={value:s?.12:.85},o.fragmentShader=At+o.fragmentShader.replace(ce,(s?Et:"")+ce+kt),o.shadeColorFactor.set(s?"#f5e2dc":"#8a86cc"),s&&(o.shadingToonyFactor=.6,o.shadingShiftFactor=.12),o.outlineColorFactor.set("#050720"),o.outlineLightingMixFactor=0,o.isOutline&&this.outlines.push(o),o.needsUpdate=!0}this.root.add(this.key,this.key.target);const a=Ie();a.scale.set(1.25,1,1.05),this.root.add(a),this.syncLight()}get phase(){return this.model.phase}get pose(){return this.model.pose}set pose(e){this.model.pose=e}place(e,i,a){this.root.position.set(e,0,i),this.model.setFacing(a,!0),this.model.settle()}syncLight(){this.key.color.copy(this.rig.uAmbient.value).multiplyScalar(.86),this.dir.copy(this.rig.uKey.value).applyAxisAngle(this.yAxis,-this.root.rotation.y),this.key.position.copy(this.dir).multiplyScalar(4)}update(e,i,a){this.model.setFacing(a,!0),this.syncLight(),this.model.update(e,i)}setOutlines(e){for(const i of this.outlines)i.visible=e}enterStage(e){this.home=this.root.parent,this.homeKey.copy(this.rig.uKey.value),e.add(this.root),this.place(0,0,0)}leaveStage(){this.pose=null,this.rig.uKey.value.copy(this.homeKey),this.home?.add(this.root),this.home=null}}export{h as C,Dt as E,R as F,Ae as G,Be as H,ht as L,ct as N,Bt as O,It as R,nt as S,$t as T,X as U,pt as a,P as b,xt as c,Ut as d,Qt as e,Yt as f,Zt as g,Ft as h,Lt as i,gt as j,de as k,zt as l,ke as m,qt as n,Kt as o,Vt as p,Ot as q,Se as r,Gt as s,J as t,jt as u,Xt as v,Jt as w,Ht as x};

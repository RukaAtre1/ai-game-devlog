import{d as O,O as Le,s as ye,t as ue,k as A,an as Y,V as E,o as W,Z as ee,aV as xe,ad as Oe,C as N,b as D,af as Te,f as ie,B as Me,g as te,ao as pe,E as ze,_ as ve,a3 as Ge,p as V,ab as Ve,a8 as le,a9 as we,a6 as $e,l as K,q as Z,a7 as Ce,ap as Ke,ax as Ye,M as fe,c as Re,h as je,D as Qe}from"./WhaleGirlCharacter-_oHfDuPh.js";const ke={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class q{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qe=new Le(-1,1,1,-1,0,1);class Xe extends ye{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const Ze=new Xe;class Pe{constructor(t){this._mesh=new O(Ze,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qe)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Je extends q{constructor(t,i){super(),this.textureID=i!==void 0?i:"tDiffuse",t instanceof A?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Y.clone(t.uniforms),this.material=new A({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Pe(this.material)}render(t,i,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ge extends q{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,a){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let n,f;this.inverse?(n=0,f=1):(n=1,f=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),s.buffers.stencil.setClear(f),s.buffers.stencil.setLocked(!0),t.setRenderTarget(a),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class He extends q{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Mt{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const a=t.getSize(new E);this._width=a.width,this._height=a.height,i=new W(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ee}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Je(ke),this.copyPass.material.blending=xe,this.clock=new Oe}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const i=this.renderer.getRenderTarget();let a=!1;for(let o=0,s=this.passes.length;o<s;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,t,a),n.needsSwap){if(a){const f=this.renderer.getContext(),m=this.renderer.state.buffers.stencil;m.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),m.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}ge!==void 0&&(n instanceof ge?a=!0:n instanceof He&&(a=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new E);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wt extends q{constructor(t,i,a=null,o=null,s=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=a,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N}render(t,i,a){const o=t.autoClear;t.autoClear=!1;let s,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),t.autoClear=o}}const We={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Q extends q{constructor(t,i,a,o){super(),this.strength=i!==void 0?i:1,this.radius=a,this.threshold=o,this.resolution=t!==void 0?new E(t.x,t.y):new E(256,256),this.clearColor=new N(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new W(s,n,{type:ee}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this.nMips;r++){const c=new W(s,n,{type:ee});c.texture.name="UnrealBloomPass.h"+r,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const p=new W(s,n,{type:ee});p.texture.name="UnrealBloomPass.v"+r,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),n=Math.round(n/2)}const f=We;this.highPassUniforms=Y.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new A({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const m=[3,5,7,9,11];s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let r=0;r<this.nMips;r++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(m[r])),this.separableBlurMaterials[r].uniforms.invSize.value=new E(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=ke;this.copyUniforms=Y.clone(u.uniforms),this.blendMaterial=new A({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Te,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N,this.oldClearAlpha=1,this.basic=new ie,this.fsQuad=new Pe(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,i){let a=Math.round(t/2),o=Math.round(i/2);this.renderTargetBright.setSize(a,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,o),this.renderTargetsVertical[s].setSize(a,o),this.separableBlurMaterials[s].uniforms.invSize.value=new E(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(t,i,a,o,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const n=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let f=this.renderTargetBright;for(let m=0;m<this.nMips;m++)this.fsQuad.material=this.separableBlurMaterials[m],this.separableBlurMaterials[m].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[m].uniforms.direction.value=Q.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[m]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[m].uniforms.colorTexture.value=this.renderTargetsHorizontal[m].texture,this.separableBlurMaterials[m].uniforms.direction.value=Q.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[m]),t.clear(),this.fsQuad.render(t),f=this.renderTargetsVertical[m];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(a),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=n}getSeperableBlurMaterial(t){const i=[];for(let a=0;a<t;a++)i.push(.39894*Math.exp(-.5*a*a/(t*t))/t);return new A({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new E(.5,.5)},direction:{value:new E(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new A({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Q.BlurDirectionX=new E(1,0);Q.BlurDirectionY=new E(0,1);const Ae={time:{value:0},camPos:{value:new D}},Ct=0,et=1,oe=()=>Y.clone(pe.fog),tt=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec2 hash22(vec2 p){ float n = hash21(p); return vec2(n, hash21(p + n*31.7 + 5.3)); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+7.1; a*=.5; } return s; }
`;function Rt(e){return new A({fog:!0,uniforms:{...oe(),uMap:{value:e},uTime:Ae.time},vertexShader:`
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
      }`})}function kt(){return new A({fog:!0,vertexColors:!0,uniforms:{...oe()},vertexShader:`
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
      }`})}function Pt(e,t=.55){return new A({fog:!0,uniforms:{...oe(),uMap:{value:e},uGlow:{value:t},uRep:{value:e.repeat}},vertexShader:`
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
      }`})}function At(e){return new A({fog:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Te,side:te,uniforms:{...oe(),uMap:{value:e}},vertexShader:`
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
      }`})}function _t(){return new A({side:Me,depthWrite:!1,fog:!1,uniforms:{uTime:Ae.time},vertexShader:`
      varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vDir;
      ${tt}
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
      }`})}function _e(){return{uKey:{value:new D(.35,.9,.3).normalize()},uAmbient:{value:new N(.8,.84,1)},uRimA:{value:new N(1.6,.2,.7)},uRimB:{value:new N(1.4,1.6,.1)},uRimDirA:{value:new D(-1,.2,-.3).normalize()},uRimDirB:{value:new D(1,.2,-.3).normalize()}}}const it=`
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
  }`,at=`
  uniform vec3 uColor; uniform vec3 uShade; uniform sampler2D uMap; uniform float uUseMap;
  uniform vec3 uKey; uniform vec3 uAmbient;
  uniform vec3 uRimA; uniform vec3 uRimB; uniform vec3 uRimDirA; uniform vec3 uRimDirB;
  uniform float uRim; uniform float uEmissive; uniform float uAlpha;
  varying vec3 vN; varying vec3 vW; varying vec2 vUv;
  #include <fog_pars_fragment>
  void main(){
    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vW);
    vec3 base = uColor;
    if (uUseMap > 0.5) base *= texture2D(uMap, vUv).rgb;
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
    col += base * uEmissive;
    gl_FragColor = vec4(col, uAlpha);
    #include <fog_fragment>
  }`;function J(e,t,i={}){return new A({fog:!0,side:i.side??ze,transparent:i.alpha!==void 0&&i.alpha<1,uniforms:{...Y.clone(pe.fog),uColor:{value:new N(t)},uShade:{value:new N(i.shade??5922728)},uMap:{value:i.map??null},uUseMap:{value:i.map?1:0},uRim:{value:i.rim??1},uEmissive:{value:i.emissive??0},uAlpha:{value:i.alpha??1},uKey:e.uKey,uAmbient:e.uAmbient,uRimA:e.uRimA,uRimB:e.uRimB,uRimDirA:e.uRimDirA,uRimDirB:e.uRimDirB},vertexShader:it,fragmentShader:at})}let H=null;function ot(){return H||(H=new A({side:Me,fog:!0,uniforms:{...Y.clone(pe.fog),uWidth:{value:.011},uInk:{value:new N(197914)}},vertexShader:`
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
      }`}),H)}function st(e,t,i=!0){const a=new O(e,t);if(i){const o=new O(e,ot());o.layers.set(et),o.name="outline",a.add(o)}return a}const h={ink:"#04071a",night0:"#070c22",night1:"#0b1330",night2:"#131d48",night3:"#1e2b66",acid:"#e6ff00",magenta:"#ff2d95",magentaDeep:"#a8155f",paper:"#f3f0e4",teal:"#5f9aa8",orange:"#c48a5c",lavender:"#8a84c2",rust:"#a8525a",sky:"#86a8d6",warm:"#ffd9a6",cool:"#cfe6ff"};function de(e){const t=e.replace("#",""),i=parseInt(t.length===3?t.split("").map(a=>a+a).join(""):t,16);return[i>>16&255,i>>8&255,i&255]}function be(e,t){const[i,a,o]=de(e);return`rgba(${i},${a},${o},${t})`}function nt(e,t,i){const a=de(e),o=de(t);return"#"+a.map((n,f)=>Math.round(n+(o[f]-n)*i)).map(n=>n.toString(16).padStart(2,"0")).join("")}const R={dela:'"Dela Gothic One","Noto Sans SC Black","Yu Gothic","Hiragino Sans","Microsoft YaHei",sans-serif',rock:'"RocknRoll One","Dela Gothic One","Noto Sans SC Black","Yu Gothic",sans-serif',reggae:'"Reggae One","Dela Gothic One","Noto Sans SC Black","Yu Gothic",sans-serif',dot:'"DotGothic16","Dela Gothic One","Noto Sans SC Black","MS Gothic",monospace',zen:'"Zen Antique","Noto Sans SC Black","Yu Mincho","Hiragino Mincho ProN",serif',anton:'"Anton","Dela Gothic One","Noto Sans SC Black",Impact,sans-serif',sc:'"Noto Sans SC Black","Dela Gothic One","Microsoft YaHei","PingFang SC",sans-serif'},rt=["Dela Gothic One","RocknRoll One","Reggae One","DotGothic16","Zen Antique","Anton","Noto Sans SC Black"];async function Dt(e=2500){if(!("fonts"in document))return;const t=Promise.all(rt.map(i=>document.fonts.load(`32px "${i}"`,"あ街A0拉").catch(()=>{})));await Promise.race([t,new Promise(i=>setTimeout(i,e))])}const lt=new Set(["ー","〜","～","—","-","―","…","→","(",")","（","）"]);function De(e,t,i,a,o){let s=o;e.font=`${s}px ${i}`;const n=e.measureText(t).width;return n>a&&(s*=a/n),Math.max(4,s)}function P(e,t,i,a,o,s,n,f,m){const l=t.split(`
`),u=s/l.length;let r=1/0;for(const c of l)r=Math.min(r,De(e,c,n,o,u*.92));return e.font=`${r}px ${n}`,e.textAlign="center",e.textBaseline="middle",l.forEach((c,p)=>{const b=a+(p-(l.length-1)/2)*Math.min(u,r*1.12)+r*.04;e.fillStyle=f,e.fillText(c,i,b)}),r}function me(e,t,i,a,o,s,n,f,m){const l=[...t.replace(/\n/g,"")],u=l.length;let r=Math.min(o,s/(u*1.04));e.font=`${r}px ${n}`;let c=0;for(const g of l)c=Math.max(c,e.measureText(g).width);c>o&&(r*=o/c),e.font=`${r}px ${n}`,e.textAlign="center",e.textBaseline="middle";const p=Math.min(r*1.06,s/u),b=a-p*(u-1)/2;return l.forEach((g,d)=>{const T=b+d*p+r*.04;e.save(),e.translate(i,T),lt.has(g)&&e.rotate(Math.PI/2),m?(e.lineJoin="round",e.strokeStyle=m.color,e.lineWidth=m.width*r,e.strokeText(g,0,0)):(e.fillStyle=f,e.fillText(g,0,0)),e.restore()}),r}function Be(e,t,i,a,o,s){e.beginPath(),e.moveTo(t+s,i),e.arcTo(t+a,i,t+a,i+o,s),e.arcTo(t+a,i+o,t,i+o,s),e.arcTo(t,i+o,t,i,s),e.arcTo(t,i,t+a,i,s),e.closePath()}function Bt(e,t,i,a){const o=Math.min(t,i),s=a.accent??a.fg;if(a.kind==="neon"){e.fillStyle=h.ink,e.fillRect(0,0,t,i);const r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,Math.max(t,i)*.6);r.addColorStop(0,be(a.fg,.16)),r.addColorStop(1,be(a.fg,0)),e.fillStyle=r,e.fillRect(0,0,t,i),e.save(),e.shadowColor=s,e.shadowBlur=o*.12,e.strokeStyle=s,e.lineWidth=Math.max(2,o*.035),Be(e,o*.08,o*.08,t-o*.16,i-o*.16,o*.1),e.stroke(),e.restore();const c=o*.2,p=o*.2,b=(g,d,T)=>{if(e.save(),e.shadowColor=a.fg,e.shadowBlur=T,a.vertical)me(e,a.text,t/2,i/2,t-c*2,i-p*2,R[a.font],g,{color:g,width:d});else{const v=De(e,a.text,R[a.font],t-c*2,i-p*2);e.font=`${v}px ${R[a.font]}`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.strokeStyle=g,e.lineWidth=d*v,e.strokeText(a.text,t/2,i/2+v*.04)}e.restore()};b(a.fg,.085,o*.18),b(nt(a.fg,"#ffffff",.75),.03,o*.04);return}e.fillStyle=a.bg,e.fillRect(0,0,t,i);const n=e.createRadialGradient(t/2,i/2,o*.1,t/2,i/2,Math.max(t,i)*.75);n.addColorStop(0,"rgba(255,255,255,0.10)"),n.addColorStop(1,"rgba(0,0,20,0.30)"),e.fillStyle=n,e.fillRect(0,0,t,i);let f=o*.1,m=o*.1,l=t-o*.1,u=i-o*.1;if(a.deco==="slash")e.fillStyle=s,e.beginPath(),a.vertical?(e.moveTo(0,i),e.lineTo(t,i),e.lineTo(t,i-o*.9),e.lineTo(0,i-o*.45)):(e.moveTo(0,0),e.lineTo(o*.9,0),e.lineTo(o*.45,i),e.lineTo(0,i)),e.closePath(),e.fill();else if(a.deco==="stripe"){e.save(),e.fillStyle=s;const r=o*.16,c=r*.9;if(a.vertical){e.beginPath(),e.rect(0,i-r,t,r),e.clip();for(let p=-r;p<t+r;p+=c*2)e.beginPath(),e.moveTo(p,i),e.lineTo(p+c,i),e.lineTo(p+c+r,i-r),e.lineTo(p+r,i-r),e.fill();u-=r}else{e.beginPath(),e.rect(0,i-r,t,r),e.clip();for(let p=-r;p<t+r;p+=c*2)e.beginPath(),e.moveTo(p,i),e.lineTo(p+c,i),e.lineTo(p+c+r,i-r),e.lineTo(p+r,i-r),e.fill();u-=r}e.restore()}else a.deco==="frame"&&(e.strokeStyle=a.fg,e.lineWidth=Math.max(2,o*.03),e.strokeRect(o*.07,o*.07,t-o*.14,i-o*.14),f+=o*.06,m+=o*.06,l-=o*.06,u-=o*.06);if(a.badge){const r=a.vertical?t*.62:i*.62,c=a.vertical?t/2-r/2:f,p=a.vertical?m:i/2-r/2;e.fillStyle=a.fg,e.fillRect(c,p,r,r),P(e,a.badge,c+r/2,p+r/2,r*.8,r*.7,R.anton,a.bg),a.vertical?m+=r+o*.08:f+=r+o*.1}if(a.sub)if(a.vertical){const r=Math.min(i*.14,t*.7);e.fillStyle=a.fg,e.fillRect(0,u-r+o*.1,t,r),P(e,a.sub,t/2,u-r/2+o*.1,t*.84,r*.62,R.anton,a.bg),u-=r}else{const r=(u-m)*.26;P(e,a.sub,(f+l)/2,u-r/2,l-f,r*.9,R.anton,a.deco==="slash"?a.fg:s),u-=r}a.vertical?me(e,a.text,(f+l)/2,(m+u)/2,l-f,u-m,R[a.font],a.fg):P(e,a.text,(f+l)/2,(m+u)/2,l-f,u-m,R[a.font],a.fg),e.strokeStyle="rgba(0,0,10,0.55)",e.lineWidth=Math.max(1.5,o*.02),e.strokeRect(0,0,t,i)}const Et=[{t:"カラオケ うたうクジラ",s:"カラオケ",en:"KARAOKE",font:"dela"},{t:"大衆酒場 ねこぜ",s:"酒場ねこぜ",en:"IZAKAYA",font:"reggae"},{t:"炭火やきとり とさか",s:"やきとり",en:"YAKITORI",font:"reggae"},{t:"焼肉 牛ノ刻",s:"焼肉",en:"YAKINIKU",font:"reggae"},{t:"まわる寿司 うず潮",s:"寿司",en:"SUSHI",font:"zen"},{t:"夜カレー 月光",s:"カレー",en:"CURRY",font:"rock"},{t:"たこ焼き まんまる",s:"たこ焼き",en:"TAKOYAKI",font:"rock"},{t:"クレープ もこもこ",s:"クレープ",en:"CREPE",font:"rock"},{t:"古着屋 ヌケガラ",s:"古着",en:"USED CLOTHING",font:"dela"},{t:"スニーカー 足音",s:"スニーカー",en:"KICKS",font:"dela"},{t:"くすりのミミズク",s:"薬",en:"DRUG",font:"dela"},{t:"まんが喫茶 ヒルネ",s:"まんが喫茶",en:"COMIC CAFE",font:"rock"},{t:"ダーツ＆ビリヤード 9番",s:"ダーツ",en:"DARTS & POOL",font:"dela"},{t:"ヘアサロン ハサミ座",s:"美容室",en:"HAIR",font:"rock"},{t:"占い 星めがね",s:"占い",en:"FORTUNE",font:"zen"},{t:"英会話 ペラペラ塾",s:"英会話",en:"ENGLISH",font:"rock"},{t:"センター街 歯科",s:"歯科",en:"DENTAL",font:"dela"},{t:"買取 トラの子",s:"買取",en:"WE BUY",font:"dela"},{t:"スマホ修理 ピカッと",s:"スマホ修理",en:"REPAIR",font:"dela"},{t:"メガネの視界",s:"メガネ",en:"OPTICAL",font:"dela"},{t:"楽器 六弦堂",s:"楽器",en:"GUITARS",font:"zen"},{t:"BAR 終電",s:"BAR",en:"BAR",font:"anton"},{t:"純喫茶 しずく",s:"喫茶",en:"COFFEE",font:"zen"},{t:"牛丼 どんぶり番長",s:"牛丼",en:"GYUDON",font:"reggae"},{t:"立喰そば はやて",s:"そば",en:"SOBA",font:"zen"},{t:"餃子 ひとくち",s:"餃子",en:"GYOZA",font:"reggae"},{t:"雑貨 ガラクタ堂",s:"雑貨",en:"ZAKKA",font:"rock"},{t:"カプセルトイ ガチャの森",s:"ガチャ",en:"CAPSULE TOYS",font:"rock"},{t:"ミニシアター 夜行",s:"映画",en:"CINEMA",font:"zen"},{t:"貸スタジオ 音箱",s:"スタジオ",en:"STUDIO",font:"dela"},{t:"ネイル ツメキリ",s:"ネイル",en:"NAIL",font:"rock"},{t:"麻雀 東風荘",s:"麻雀",en:"MAHJONG",font:"zen"},{t:"中華 龍のひげ",s:"中華",en:"CHINESE",font:"reggae"},{t:"ライブハウス 地下二階",s:"LIVE",en:"LIVE HOUSE",font:"dela"},{t:"帽子 てっぺん",s:"帽子",en:"HATS",font:"rock"},{t:"アニメ・まんが ページ",s:"まんが",en:"COMICS",font:"rock"}],ft=["酒","麺","薬","肉","湯","夜","雨","歌","本","靴","茶","音","丼","串","占"],ht=["OPEN","24H","BAR","LIVE","SALE","CAFE","B1","CLUB","USED","TAX FREE","KARAOKE","DARTS"],ct=[[{bg:h.acid,fg:h.ink,accent:h.magenta,kind:"box"},16],[{bg:h.ink,fg:h.acid,accent:h.acid,kind:"neon"},12],[{bg:h.magenta,fg:h.paper,accent:h.acid,kind:"box"},13],[{bg:h.ink,fg:h.magenta,accent:h.magenta,kind:"neon"},11],[{bg:h.paper,fg:h.ink,accent:h.magenta,kind:"box"},12],[{bg:h.paper,fg:h.magentaDeep,accent:h.magenta,kind:"box"},6],[{bg:h.night3,fg:h.paper,accent:h.acid,kind:"box"},8],[{bg:h.ink,fg:h.paper,accent:h.paper,kind:"neon"},5],[{bg:"#3d6570",fg:h.paper,accent:h.acid,kind:"box"},4],[{bg:"#5b5690",fg:h.paper,accent:h.acid,kind:"box"},4],[{bg:"#8a5a3c",fg:h.paper,accent:h.acid,kind:"box"},3],[{bg:"#7a3a44",fg:h.paper,accent:h.acid,kind:"box"},3],[{bg:h.night1,fg:h.acid,accent:h.magenta,kind:"box"},6]];function Ee(e){return e.weighted(ct)}function It(e,t,i,a,o){const s=Ee(e),n=s.kind==="neon"?"none":e.weighted([["none",5],["slash",2],["stripe",2],["frame",3]]),f=!a||e.chance(.25);return{kind:s.kind,text:f?t.s:t.t.replace(" ",i?"":" "),sub:s.kind==="box"&&e.chance(.6)?t.en:void 0,vertical:i,bg:s.bg,fg:s.fg,accent:s.accent,font:t.font??"dela",badge:o!==void 0&&s.kind==="box"&&e.chance(.55)?o<0?"B1":`${o}F`:void 0,deco:n}}function Ut(e,t){const i=Ee(e),a=t??(e.chance(.6)?e.pick(ft):e.pick(ht)),o=a.length===1;return{kind:i.kind,text:a,bg:i.bg,fg:i.fg,accent:i.accent,font:o?e.pick(["zen","dela","reggae"]):"anton",deco:i.kind==="box"&&e.chance(.4)?"frame":"none"}}function Nt(e,t,i,a){e.fillStyle=a?h.magenta:h.acid,e.fillRect(0,0,t,i);const o=a?h.paper:h.ink,s=t*.26,n=t/2,f=t*.42;e.fillStyle=o,e.beginPath(),e.arc(n,f,s,0,Math.PI*2),e.fill(),e.strokeStyle=a?h.magenta:h.acid,e.lineWidth=Math.max(1.5,t*.035),e.beginPath(),e.moveTo(n-s,f),e.lineTo(n+s,f),e.moveTo(n,f-s),e.lineTo(n,f+s),e.stroke(),e.beginPath(),e.arc(n-s*1.25,f,s*.95,-.9,.9),e.stroke(),e.beginPath(),e.arc(n+s*1.25,f,s*.95,Math.PI-.9,Math.PI+.9),e.stroke(),me(e,"バスケットボールストリート",t/2,i*.57,t*.5,i*.66,R.dela,o),e.fillStyle=o,e.fillRect(0,i-t*.3,t,t*.3),P(e,"CENTER-GAI",t/2,i-t*.15,t*.86,t*.2,R.anton,a?h.magenta:h.acid)}function Ft(e,t,i,a,o,s){e.fillStyle=o,e.fillRect(0,0,t,i),e.fillStyle=h.ink,e.fillRect(t*.05,i*.025,t*.9,i*.07),P(e,s,t/2,i*.06,t*.8,i*.05,R.dela,h.acid);const n=t*.07,f=i*.115,m=t*.86,l=i*.47,u=e.createLinearGradient(0,f,0,f+l);u.addColorStop(0,"#fffdf0"),u.addColorStop(1,"#dfe9ff"),e.fillStyle=u,e.fillRect(n,f,m,l);const r=6,c=3,p=["#e6ff00","#ff2d95","#f3f0e4","#5f9aa8","#8a84c2","#c48a5c","#1e2b66","#7d9a6a","#a8525a"];for(let b=0;b<c;b++){const g=f+l/c*b;for(let d=0;d<r;d++){const T=m/r*.62,v=l/c*.62,_=n+m/r*(d+.5)-T/2,k=g+l/c*.1,se=a.pick(p);e.fillStyle=se,Be(e,_,k,T,v,T*.18),e.fill(),e.fillStyle="rgba(0,0,20,0.35)",e.fillRect(_,k+v*.38,T,v*.22),e.fillStyle="rgba(255,255,255,0.5)",e.fillRect(_+T*.12,k+v*.06,T*.14,v*.88),e.fillStyle=a.chance(.3)?h.magenta:"#39457d",e.fillRect(_,k+v*1.12,T,v*.2)}e.fillStyle="rgba(0,0,30,0.25)",e.fillRect(n,g+l/c*.97,m,l/c*.03)}e.fillStyle="rgba(0,0,20,0.28)",e.fillRect(t*.07,i*.62,t*.86,i*.2),e.fillStyle=h.ink,e.fillRect(t*.62,i*.64,t*.26,i*.09),e.fillStyle=h.acid,e.fillRect(t*.66,i*.655,t*.07,i*.02),e.fillStyle="#9aa3c7",e.fillRect(t*.12,i*.65,t*.4,i*.035),P(e,"つめた〜い",t*.32,i*.76,t*.4,i*.045,R.rock,h.cool),e.fillStyle="#02030c",e.fillRect(t*.14,i*.86,t*.72,i*.085),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=2,e.strokeRect(t*.14,i*.86,t*.72,i*.085)}function Lt(e,t,i){e.fillStyle=h.night1,e.fillRect(0,0,t,i);const a=e.createLinearGradient(0,0,0,i);a.addColorStop(0,"rgba(255,255,255,0.08)"),a.addColorStop(1,"rgba(0,0,0,0.2)"),e.fillStyle=a,e.fillRect(0,0,t,i),e.fillStyle=h.acid,e.beginPath(),e.moveTo(t*.035,i*.1),e.lineTo(t*.985,i*.1),e.lineTo(t*.965,i*.72),e.lineTo(t*.015,i*.72),e.closePath(),e.fill(),P(e,"渋谷センター街",t/2,i*.41,t*.9,i*.56,R.dela,h.ink),P(e,"SHIBUYA  CENTER-GAI  ・  バスケットボールストリート",t/2,i*.86,t*.92,i*.17,R.anton,h.paper),e.fillStyle=h.magenta,e.fillRect(0,i*.745,t,i*.022)}function xt(e,t,i,a){if(e.fillStyle=h.night1,e.fillRect(0,0,t,i),a===0)e.fillStyle=h.magenta,e.beginPath(),e.moveTo(0,i*.18),e.lineTo(t,i*.02),e.lineTo(t,i*.56),e.lineTo(0,i*.72),e.closePath(),e.fill(),e.fillStyle=h.acid,e.beginPath(),e.moveTo(0,i*.76),e.lineTo(t,i*.6),e.lineTo(t,i*.78),e.lineTo(0,i*.94),e.closePath(),e.fill(),e.save(),e.translate(t/2,i*.37),e.rotate(-.16),P(e,`雨
上
が
り`,0,0,t*.6,i*.52,R.dela,h.paper),e.restore(),e.save(),e.translate(t/2,i*.77),e.rotate(-.16),P(e,"AFTER RAIN",0,0,t*.8,i*.1,R.anton,h.ink),e.restore();else{for(let o=0;o<i;o+=t*.06)for(let s=0;s<t;s+=t*.06){const n=(1-o/i)*t*.03;e.fillStyle=(s+o)%2?h.acid:h.magenta,e.beginPath(),e.arc(s+t*.03,o+t*.03,Math.max(.5,n),0,Math.PI*2),e.fill()}e.fillStyle=h.ink,e.fillRect(0,i*.58,t,i*.3),P(e,`終電まで
あそべ。`,t/2,i*.73,t*.86,i*.26,R.dela,h.acid)}e.fillStyle="rgba(0,0,10,0.22)";for(let o=0;o<i;o+=4)e.fillRect(0,o,t,1)}function Ot(e=128){const t=document.createElement("canvas");t.width=t.height=e;const i=t.getContext("2d"),a=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.25,"rgba(255,255,255,0.55)"),a.addColorStop(.55,"rgba(255,255,255,0.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,e,e),t}const Se=new Map;function M(e,t){let i=Se.get(e);return i||(i=t(),Se.set(e,i)),i}const $=(e,t)=>M(`c${e}_${t}`,()=>new we(e,t,5,12)),j=e=>M(`s${e}`,()=>new K(e,18,14)),ut=(e,t,i=5)=>M(`k${e}_${t}_${i}`,()=>new Ce(e,t,i)),ae=new Map;function dt(e,t,i){const a=`face${e}${t}${i}`,o=ae.get(a);if(o)return o;const s=i?512:256,n=s/2,f=s/512,m=document.createElement("canvas");m.width=s,m.height=n;const l=m.getContext("2d");l.fillStyle=e,l.fillRect(0,0,s,n),l.scale(f,f);const u=128,r=138,c=(b,g,d,T,v)=>{l.fillStyle=v,l.beginPath(),l.ellipse(b,g,d,T,0,0,Math.PI*2),l.fill()};c(u-44,r+22,13,6,"rgba(255,90,140,0.22)"),c(u+44,r+22,13,6,"rgba(255,90,140,0.22)");for(const b of[-1,1]){const g=u+b*33,d=r;l.save(),l.translate(g,d),l.scale(1.2,1.2),l.translate(-g,-d),c(g,d+1,13,15,"#fbfbff"),c(g-b*1.5,d+2,10,13.5,t),c(g-b*1.5,d+3,5.5,8.5,"#0a0d24"),c(g-b*1.5,d+9,7,4.5,"rgba(255,255,255,0.28)"),c(g-4.5,d-4,3.6,4.6,"#ffffff"),c(g+3.5,d+7,1.7,2.1,"#ffffff"),l.strokeStyle="#0a0d24",l.lineCap="round",l.lineWidth=5.5,l.beginPath(),l.moveTo(g-b*16,d-6),l.quadraticCurveTo(g,d-19,g+b*15,d-10),l.stroke(),l.lineWidth=3,l.beginPath(),l.moveTo(g+b*15,d-10),l.lineTo(g+b*20,d-14),l.stroke(),l.fillStyle="rgba(10,13,36,0.35)",l.beginPath(),l.moveTo(g-b*15,d-7),l.quadraticCurveTo(g,d-17,g+b*14,d-10),l.quadraticCurveTo(g,d-9,g-b*15,d-7),l.fill(),l.lineWidth=1.6,l.beginPath(),l.moveTo(g-b*9,d+16),l.quadraticCurveTo(g,d+18,g+b*10,d+14),l.stroke(),l.lineWidth=3.4,l.beginPath(),l.moveTo(g-b*15,d-24),l.lineTo(g+b*14,d-30),l.stroke(),l.restore()}l.strokeStyle="rgba(120,60,60,0.6)",l.lineWidth=1.8,l.beginPath(),l.moveTo(u-1,r+22),l.lineTo(u+2,r+25),l.stroke(),l.strokeStyle="#5a2030",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(u-9,r+41),l.quadraticCurveTo(u+2,r+44,u+11,r+38),l.stroke();const p=new ve(m);return p.colorSpace=Re,p.anisotropy=4,ae.set(a,p),p}function mt(e){const t=`jk${e.jacket}${e.trim}${e.hero}${e.accent}`,i=ae.get(t);if(i)return i;const a=512,o=256,s=document.createElement("canvas");s.width=a,s.height=o;const n=s.getContext("2d");n.fillStyle=e.jacket,n.fillRect(0,0,a,o),n.fillStyle=e.trim,n.fillRect(0,0,a,o*.2),n.fillRect(0,o*.9,a,o*.1),n.fillRect(0,0,5,o),n.fillRect(a-5,0,5,o),e.hero?(n.save(),n.translate(a/2,o*.56),n.fillStyle=e.trim,n.beginPath(),n.moveTo(-66,-52),n.lineTo(70,-60),n.lineTo(62,56),n.lineTo(-72,62),n.closePath(),n.fill(),P(n,"雨",0,-8,96,86,R.dela,e.jacket),P(n,"AFTER RAIN CLUB",0,46,116,15,R.anton,e.jacket),n.restore(),n.fillStyle=e.accent,n.fillRect(22,o*.36,64,9),n.fillRect(a-86,o*.36,64,9)):(n.fillStyle=e.accent,n.fillRect(0,o*.2,a,5));const f=new ve(s);return f.colorSpace=Re,f.anisotropy=4,ae.set(t,f),f}let he=null;function Ie(){if(!he){const t=document.createElement("canvas");t.width=t.height=64;const i=t.getContext("2d"),a=i.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(0,0,8,0.85)"),a.addColorStop(.6,"rgba(0,0,8,0.35)"),a.addColorStop(1,"rgba(0,0,8,0)"),i.fillStyle=a,i.fillRect(0,0,64,64),he=new ve(t)}const e=new O(M("blob",()=>new Ge(1,1).rotateX(-Math.PI/2)),new ie({map:he,transparent:!0,depthWrite:!1,fog:!0}));return e.position.y=.012,e.scale.set(.95,1,.8),e.renderOrder=2,e}class zt{constructor(t){this.look=t,this.rig=_e();const i=this.rig,a=t,o=!!a.hero,s=(S,y={})=>J(i,S,y),n=J(i,"#ffffff",{map:mt(a),shade:6971312}),f=s(a.jacket,{shade:6971312}),m=s(a.trim,{shade:5595312,rim:1}),l=s(a.pants,{shade:5595312,rim:1}),u=s(a.skin,{shade:13073050,rim:.8}),r=J(i,"#ffffff",{map:dt(a.skin,a.eye,o),shade:13666981,rim:.7}),c=s(a.hair,{shade:5527728,rim:1.1}),p=s(a.hair2??a.hair,{shade:9064352,rim:.9}),b=s(a.shoes,{shade:7370944}),g=s(a.sole,{shade:7362720}),d=s(a.accent,{shade:7362720}),T=(S,y,w,C,U)=>{const B=new Z;return B.position.set(w,C,U),y.add(B),this.j[S]=B,B},v=(S,y,w,C=0,U=0,B=0,z=1,L=1,G=1,re=!0)=>{const x=st(y,w,re);return x.position.set(C,U,B),x.scale.set(z,L,G),S.add(x),x};this.root.add(this.body);const _=T("hips",this.body,0,this.hipY,0);v(_,j(.125),l,0,0,0,1.1,.74,.86);for(const S of[1,-1]){const y=S===1?"L":"R",w=T(`thigh${y}`,_,.085*S,-.02,0);v(w,$(.078,.27),l,0,-.2,0);const C=T(`shin${y}`,w,0,-.41,0);v(C,$(.068,.24),l,0,-.165,0),a.skirt&&v(C,$(.04,.3),u,0,-.2,0),v(C,M("sock",()=>new V(.043,.043,.07,10)),b,0,-.355,0);const U=T(`foot${y}`,C,0,-.4,0);v(U,j(.062),b,0,-.03,.045,.92,.78,1.95),v(U,j(.062),g,0,-.068,.042,1,.36,2.2)}a.skirt&&v(_,M("skirt",()=>new V(.15,.24,.3,14,1,!0)),s(a.pants,{side:te,shade:5595312}),0,-.12,0,1,1,.85);const k=T("spine",_,0,.05,0),se=M(a.coat?"coat":"torso",()=>{const S=a.coat?[[.21,-.42],[.2,-.2],[.185,.02],[.195,.2],[.2,.32],[.18,.41],[.12,.47],[.06,.5],[0,.5]]:[[.16,-.07],[.176,-.035],[.182,.08],[.186,.22],[.184,.33],[.168,.41],[.115,.47],[.06,.5],[0,.5]];return new Ve(S.map(([y,w])=>new E(y,w)),22)});if(v(k,se,n,0,0,0,1,1,.7),v(k,M("neck",()=>new V(.046,.052,.09,10)),u,0,.525,0),v(k,M("collar",()=>new le(.078,.03,8,16).rotateX(Math.PI/2)),m,0,.492,-.004,1,1,.9),a.coat||v(k,j(.11),f,0,.445,-.1,1.15,.5,.7),a.bag){const S=v(k,M("bag",()=>new we(.1,.16,4,10)),m,0,.2,-.2,1.15,1,.62);v(S,M("tag",()=>new $e(.07,.045,.012)),d,.05,.02,-.105,1,1,1,!1)}a.headphones&&v(k,M("phones",()=>new le(.098,.02,8,18,Math.PI*1.25).rotateX(Math.PI/2).rotateY(Math.PI*.875)),d,0,.5,0);for(const S of[1,-1]){const y=S===1?"L":"R",w=T(`arm${y}`,k,.2*S,.405,0);v(w,$(.058,.18),f,0,-.125,0);const C=T(`fore${y}`,w,0,-.27,0);v(C,$(.052,.15),f,0,-.105,0),v(C,M("cuff",()=>new V(.046,.046,.05,10)),m,0,-.215,0),v(C,j(.037),u,0,-.268,0)}const F=T("head",k,0,.672,.008);F.scale.setScalar(1.15),v(F,M("head",()=>new K(.118,28,20)),r,0,0,0,.95,1.06,.98);const X=1.08,Ne=M("hairBack",()=>new K(.131,22,14,Math.PI/2+X,Math.PI*2-X*2,0,Math.PI*.64)),Fe=M("hairTop",()=>new K(.132,16,8,Math.PI/2-X-.05,X*2+.1,0,Math.PI*.3)),ne=J(i,a.hair,{shade:5527728,rim:1.1,side:te});v(F,Ne,ne,0,.006,-.004,.97,1.08,1),v(F,Fe,ne,0,.008,0,.97,1.08,1);const I=(S,y,w,C,U,B,z,L,G=c,re=.55)=>{const x=v(F,ut(S,y),G,w,C,U,1,1,re);return x.rotation.set(B,z,L,"YXZ"),x};if(a.hairStyle==="messy"||a.hairStyle==="bob"||a.hairStyle==="long"){for(let y=0;y<6;y++){const w=(y/5-.5)*1.9,C=.058+y%2*.016+(y===4?.02:0);I(.042,C,Math.sin(w)*.114,.092-C*.42,Math.cos(w)*.114+.004,Math.PI-.1,w,.32+(y-2.5)*.05,y===4&&a.hair2?p:c,.5)}I(.036,a.hairStyle==="messy"?.15:.2,.112,-.012,.045,Math.PI-.04,1.3,-.06,p),I(.036,a.hairStyle==="messy"?.13:.2,-.112,-.004,.045,Math.PI-.04,-1.3,.06)}if(a.hairStyle==="messy"){for(let S=0;S<6;S++){const y=Math.PI+(S-2.5)*.44;I(.05,.15,Math.sin(y)*.096,-.07,Math.cos(y)*.096,Math.PI+.5,y,0,S===4?p:c,.72)}I(.045,.12,.035,.125,-.03,-.75,.9,-.35,c,.8),I(.045,.11,-.05,.12,-.05,-.9,-.9,.4,c,.8),I(.048,.13,-.005,.105,-.095,-1.25,.15,.05,c,.8),I(.04,.1,.07,.07,-.09,-1.4,.9,0,c,.8),I(.04,.1,-.075,.065,-.085,-1.4,-.9,0,c,.8),I(.03,.085,.02,.145,.03,-.25,.2,-.75,c,.7)}else a.hairStyle==="long"?v(F,$(.1,.24),c,0,-.17,-.07,1.08,1,.5):a.hairStyle==="bob"?v(F,M("bobBack",()=>new K(.135,16,10,0,Math.PI*2,Math.PI*.45,Math.PI*.32)),ne,0,-.01,-.012,1.02,1.1,1):a.hairStyle==="cap"&&(v(F,M("capDome",()=>new K(.134,18,8,0,Math.PI*2,0,Math.PI*.42)),d,0,.012,0,.98,1.05,1),v(F,M("visor",()=>new V(.1,.1,.014,14,1,!1,-Math.PI/2,Math.PI)),d,0,.052,.085,1,1,1.15));if(a.umbrella){this.umbrellaArm=!0;const S=new Z;S.position.set(-.2,.36,.16),k.add(S);const y=new O(M("uShaft",()=>new V(.009,.009,.95,6)),m);y.position.y=.42,S.add(y);const w=new O(M("uCanopy",()=>new Ce(.62,.2,8,1,!0)),new ie({color:12374783,transparent:!0,opacity:.13,side:te,depthWrite:!1,fog:!0}));w.position.y=.82,S.add(w);const C=new O(M("uRing",()=>new le(.62,.008,4,8).rotateX(Math.PI/2)),new ie({color:14674175,transparent:!0,opacity:.55,fog:!0}));C.position.y=.72,S.add(C);const U=new Ke(M("uRibs",()=>{const B=[];for(let L=0;L<8;L++){const G=L/8*Math.PI*2;B.push(0,.92,0,Math.sin(G)*.62,.72,Math.cos(G)*.62)}const z=new ye;return z.setAttribute("position",new ue(B,3)),z}),new Ye({color:14674175,transparent:!0,opacity:.4,fog:!0}));S.add(U)}this.root.add(Ie()),this.root.traverse(S=>{S.name==="outline"&&this.outlines.push(S)}),this.root.scale.setScalar((a.height??1)*.965)}root=new Z;rig;j={};phase=Math.random()*6.28;hipY=.925;t0=Math.random()*10;umbrellaArm=!1;body=new Z;outlines=[];update(t,i,a){const o=this.j,s=fe.lerp,n=fe.clamp(i/1.5,0,1),f=fe.clamp((i-2.8)/2,0,1),m=s(1.38,2.7,f);this.phase+=i*t/m*Math.PI*2;const l=this.phase,u=Math.sin(l),r=Math.cos(l),c=a+this.t0,p=s(.48,.95,f)*n,b=s(.9,1.75,f)*n,g=Math.sin(c*1.7)*.012*(1-n),d=1-n;o.thighL.rotation.set(-p*u-.2*f*n,0,.03+.04*d),o.thighR.rotation.set(p*u-.2*f*n,0,-.03-.04*d),o.shinL.rotation.set(b*Math.max(0,r)+.12*n,0,0),o.shinR.rotation.set(b*Math.max(0,-r)+.12*n,0,0),o.footL.rotation.set(.3*p*u-.1*Math.max(0,r)*n,0,0),o.footR.rotation.set(-.3*p*u-.1*Math.max(0,-r)*n,0,0),o.hips.position.y=this.hipY+Math.cos(l*2)*s(.016,.05,f)*n-.03*f*n-.008*n,o.hips.rotation.set(0,u*.1*n,r*.035*n+Math.sin(c*.5)*.02*d);const T=s(.03,.27,f)*n;o.spine.rotation.set(T+g,-u*.2*n,-r*.03*n-Math.sin(c*.5)*.015*d),o.head.rotation.set(-T*.7+Math.sin(c*.9)*.02*d,u*.1*n+Math.sin(c*.37)*.22*d,0);const v=s(.42,1.05,f)*n,_=s(.2,1.45,f)*n+.2;o.armL.rotation.set(v*u+.03,0,.075+.02*d),o.armR.rotation.set(-v*u+.03,0,-.075-.02*d),o.foreL.rotation.set(-_-Math.max(0,-u)*.35*n,0,0),o.foreR.rotation.set(-_-Math.max(0,u)*.35*n,0,0),this.umbrellaArm&&(o.armR.rotation.set(-.55,0,-.05),o.foreR.rotation.set(-1.75,0,0))}}function Gt(e){const t=["#1a2148","#232a55","#2a2444","#1c2a40","#30344f","#3a3350"],i=["#3d4a7a","#55507f","#5b6b85","#6b5a70","#444a66","#72788f","#8a84a8","#4f6470"],a=e.chance(.22),o=e.chance(.5)?h.magenta:h.acid;return{jacket:a?e.chance(.5)?"#c9d94a":"#d9578f":e.pick(i),trim:e.pick(t),pants:e.pick(t),shoes:e.pick(["#d9d6cc","#22284a","#c9c2d8"]),sole:e.pick(["#d9d6cc","#22284a",o]),hair:e.pick(["#161a3a","#2a2140","#3a2a3a","#4a3a44","#1f2a44"]),hair2:void 0,skin:e.pick(["#f1c8ae","#e9b99b","#f6d6c0","#d9a587"]),eye:"#2a3060",accent:o,hairStyle:e.pick(["bob","long","cap","messy","bob"]),coat:e.chance(.4),skirt:e.chance(.25),umbrella:e.chance(.5),bag:e.chance(.4),height:e.range(.9,1.04)}}const pt="./assets/characters/whale-girl/DeepSeek-chan.web.vrm",vt=1.58,gt=.0032,bt=`
uniform vec3 uNeonA; uniform vec3 uNeonB; uniform vec3 uNeonDirA; uniform vec3 uNeonDirB; uniform float uNeonGain;
`,St=`
  #ifndef OUTLINE
  {
    vec3 neonN = normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
    float neonEdge = smoothstep( 0.62, 0.72, 1.0 - max( dot( viewDir, normal ), 0.0 ) );
    col += ( uNeonA * smoothstep( 0.05, 0.35, dot( neonN, uNeonDirA ) ) + uNeonB * smoothstep( 0.05, 0.35, dot( neonN, uNeonDirB ) ) ) * neonEdge * uNeonGain;
  }
  #endif
`,ce="col += totalEmissiveRadiance;",yt=`
  #ifndef OUTLINE
    col = mix( col, diffuseColor.rgb, 0.7 );
  #endif
`;class Ue{model=new je;root=this.model.root;rig=_e();key=new Qe(16777215,Math.PI);outlines=[];home=null;homeKey=new D;dir=new D;yAxis=new D(0,1,0);static async load(t){const i=new Ue;return await i.model.load(pt,vt,t),await i.model.loadPhantomMask().catch(a=>console.warn("面具未加载，保留日常形态",a)),i.setup(),i}setup(){const{rig:t,model:i}=this;i.setStyle({outline:gt,toony:.95,shade:.02});for(const o of i.materials){if(!o.fragmentShader.includes(ce))throw new Error("MToon shader changed: neon rim anchor not found");const s=/skin|head|Mouth/i.test(o.name),n=o.uniforms;n.uNeonA=t.uRimA,n.uNeonB=t.uRimB,n.uNeonDirA=t.uRimDirA,n.uNeonDirB=t.uRimDirB,n.uNeonGain={value:s?.12:.85},o.fragmentShader=bt+o.fragmentShader.replace(ce,(s?yt:"")+ce+St),o.shadeColorFactor.set(s?"#f5e2dc":"#8a86cc"),s&&(o.shadingToonyFactor=.6,o.shadingShiftFactor=.12),o.outlineColorFactor.set("#050720"),o.outlineLightingMixFactor=0,o.isOutline&&this.outlines.push(o),o.needsUpdate=!0}this.root.add(this.key,this.key.target);const a=Ie();a.scale.set(1.25,1,1.05),this.root.add(a),this.syncLight()}get phase(){return this.model.phase}get pose(){return this.model.pose}set pose(t){this.model.pose=t}place(t,i,a){this.root.position.set(t,0,i),this.model.setFacing(a,!0),this.model.settle()}syncLight(){this.key.color.copy(this.rig.uAmbient.value).multiplyScalar(.86),this.dir.copy(this.rig.uKey.value).applyAxisAngle(this.yAxis,-this.root.rotation.y),this.key.position.copy(this.dir).multiplyScalar(4)}update(t,i,a){this.model.setFacing(a,!0),this.syncLight(),this.model.update(t,i)}setOutlines(t){for(const i of this.outlines)i.visible=t}enterStage(t){this.home=this.root.parent,this.homeKey.copy(this.rig.uKey.value),t.add(this.root),this.place(0,0,0)}leaveStage(){this.pose=null,this.rig.uKey.value.copy(this.homeKey),this.home?.add(this.root),this.home=null}}export{h as C,Mt as E,R as F,Ae as G,Ue as H,et as L,tt as N,q as P,wt as R,Je as S,Et as T,Q as U,st as a,P as b,Ct as c,Ft as d,Nt as e,Ot as f,kt as g,Rt as h,At as i,nt as j,me as k,Dt as l,_e as m,xt as n,Lt as o,Bt as p,It as q,be as r,_t as s,J as t,Pt as u,Ut as v,zt as w,Gt as x,Pe as y};

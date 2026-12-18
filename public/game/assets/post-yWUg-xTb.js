import{V as a,r as o,a0 as u}from"./WhaleGirlCharacter-xPQaSsQL.js";import{E as c,R as v,U as m,S as d,G as t,O as n}from"./hero-DM25Zj7A.js";const l={uniforms:{tDiffuse:{value:null},uTime:t.time,uRes:{value:new a(1920,1080)},uVig:{value:.62},uAberr:{value:.002},uSat:{value:1.1},uFlash:{value:0},uFade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes;
    uniform float uVig, uAberr, uSat, uFlash, uFade;
    varying vec2 vUv;
    float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
    void main(){
      vec2 d = vUv - 0.5;
      float r2 = dot(d, d);
      vec3 c;
      c.r = texture2D(tDiffuse, vUv + d * uAberr * r2 * 4.0).r;
      c.g = texture2D(tDiffuse, vUv).g;
      c.b = texture2D(tDiffuse, vUv - d * uAberr * r2 * 4.0).b;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += vec3(0.003, 0.006, 0.020) * (1.0 - smoothstep(0.0, 0.2, l));
      c = mix(vec3(l), c, uSat);
      c *= 1.0 - uVig * smoothstep(0.12, 0.9, r2 * 1.7);
      c += (h(vUv * uRes + fract(uTime) * 91.7) - 0.5) * 0.02 * (0.25 + l);
      c = mix(c, vec3(1.6), uFlash);
      gl_FragColor = vec4(max(c * uFade, 0.0), 1.0);
    }`};class g{constructor(e,s,r){this.renderer=e,e.getDrawingBufferSize(this.size);const i=new o(this.size.x,this.size.y,{type:u,samples:4});this.composer=new c(e,i),this.renderPass=new v(s,r),this.bloom=new m(new a(this.size.x,this.size.y),.5,.68,.97),this.grade=new d(l),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.composer.addPass(new n),this.grade.uniforms.uRes.value.copy(this.size)}composer;renderPass;bloom;grade;size=new a;setScene(e,s){this.renderPass.scene=e,this.renderPass.camera=s}setSize(e,s,r){this.composer.setPixelRatio(r),this.composer.setSize(e,s),this.grade.uniforms.uRes.value.set(e*r,s*r)}get flash(){return this.grade.uniforms.uFlash.value}set flash(e){this.grade.uniforms.uFlash.value=e}set fade(e){this.grade.uniforms.uFade.value=e}render(e){this.grade.uniforms.uTime.value=t.time.value,this.composer.render(e)}}export{g as P};

import{l as G,a9 as A,ab as B,L as F,m as S}from"./fetch-Dm7fJUxD.js";const x=2048,g=1408,d=1024,w=s=>{const t=new G(new Uint8Array(s),1,1);return t.needsUpdate=!0,t};async function y(s,t,n,c){const r=await fetch(s);if(!r.ok)throw new Error(`${s}: ${r.status}`);const i=await r.blob();let l;try{l=await createImageBitmap(i,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{const o=new Image,e=URL.createObjectURL(i);o.src=e,await o.decode(),URL.revokeObjectURL(e),l=o}const a=document.createElement("canvas");a.width=t,a.height=n;const p=a.getContext("2d",{willReadFrequently:!0}),u=[];for(let o=0;o<c;o++){p.drawImage(l,0,o*n,t,n,0,0,t,n);const e=p.getImageData(0,0,t,n).data,m=new Uint8Array(t*n);for(let h=0,f=0;h<m.length;h++,f+=4)m[h]=e[f];u.push(m)}return"close"in l&&l.close(),a.width=a.height=0,u}function v(s,t,n,c,r){const i=new Uint8Array(t*n*4),[l,a,p,u]=s;for(let e=0,m=0;e<t*n;e++,m+=4)i[m]=l[e],i[m+1]=a[e],i[m+2]=p[e],i[m+3]=u?u[e]:255;const o=new G(i,t,n);return o.wrapS=o.wrapT=c?A:B,o.minFilter=F,o.magFilter=S,o.generateMipmaps=!0,o.anisotropy=r,o.needsUpdate=!0,o}function U(s,t){const n=.022745098039215685/(2100/t)/3*255,c=new Uint8Array(t*t),r=new Uint8Array(t*t),i=t-1,l=a=>Math.max(0,Math.min(255,Math.round(127.5+a)));for(let a=0;a<t;a++){const p=a*t,u=(a-1&i)*t,o=(a+1&i)*t;for(let e=0;e<t;e++)c[p+e]=l((s[p+(e-1&i)]-s[p+(e+1&i)])*n),r[p+e]=l((s[o+e]-s[u+e])*n)}return[c,r]}function L(s,t){const n={uGrA:{value:w([150,0,0,128])},uGrB:{value:w([60,0,0,0])},uGrF:{value:w([128,128,128,112])},uGrM:{value:w([0,128,128,255])}},c=t===0,r=c?2:1,i=c?"_half":"",l=s.endsWith("/")?s:s+"/",a=[3,5,8][t],p=Promise.all([y(`${l}ground_map1${i}.webp`,x/r,g/r,4),y(`${l}ground_map2${i}.webp`,x/r,g/r,4),y(`${l}ground_fine${i}.webp`,d/r,d/r,5)]).then(([u,o,e])=>{const m=(b,M)=>{n[b].value.dispose(),n[b].value=M},[h,f]=U(e[0],d/r);m("uGrA",v(u,x/r,g/r,!1,a)),m("uGrB",v(o,x/r,g/r,!1,a)),m("uGrF",v([h,f,e[0],e[1]],d/r,d/r,!0,a)),m("uGrM",v([e[2],e[3],e[4]],d/r,d/r,!0,Math.min(a,4)))});return{uniforms:n,ready:p}}const _=`
uniform sampler2D uGrA, uGrB, uGrF, uGrM;
struct Ground { vec3 albedo; float rough; vec3 normal; float water; };
/* Soft step of half width w round e. */
float grStep(float e, float w, float x) { float t = clamp((x - e) / max(w, 1e-4) * .5 + .5, 0., 1.); return t * t * (3. - 2. * t); }
Ground groundAt(vec2 p, float dist, vec2 px) {
  /* The road goes on past the pictures: its last 16 m run to and fro. */
  float ax = abs(p.x), over = ax - 31.; if (over > 0.) { float t = mod(over, 33.); ax = t < 16.5 ? 31. - t : t - 2.; }
  vec2 uv = vec2(((p.x < 0. ? -ax : ax) + 32.) / 64., (14. - p.y) / 44.), q = vec2(.8 * p.x + .6 * p.y, .8 * p.y - .6 * p.x);
  vec4 A = texture(uGrA, uv), B = texture(uGrB, uv), F = texture(uGrF, vec2(p.x, -p.y) / 1.05), M = texture(uGrM, q / 2.8);
  /* How much a pixel covers, and how much of the stones and of the mottling it has averaged away: what gets lost there turns into softer borders and a rougher skin. At a flat view it covers a long strip, so the tilts of the stones (flat_) go sooner than their pattern (lost). */
  float wide = max(px.x, px.y), e = clamp(max(min(px.x, px.y), wide * .18), 0., 4.), lost = smoothstep(.0015, .016, e), lostM = smoothstep(.01, .11, e), flat_ = smoothstep(.002, .022, sqrt(max(e * min(wide, 4.), 0.)));
  float stone = F.b - .5, mott = M.b - .5, tone = .4 + 1.2 * A.a, tar = B.a;
  /* Millimetres above the water of this place. */
  float mm = A.r * 40. - 16., h = mm + stone * 8.5 + mott * 5.;
  float water = 1. - grStep(0., sqrt(.05 + lost * 2.6 + lostM * .8 + 40. * e * e), h), rim = 1. - smoothstep(.2, 6.5, h);
  float dry = grStep(.56, .20 + .05 * lost, B.r + stone * .52 * (1. - lost) + mott * .34) * (1. - rim), damp = grStep(.40, .20, B.r + mott * .2);
  /* Bare asphalt. */
  float grain = pow(max(F.a, 0.), 1.25) * 2.78; grain = mix(grain, 1., tar * .55);
  float crack = grStep(.80 - .10 * min(e * 14., 1.), .07 + .22 * min(e * 14., 1.), A.b + mott * .62 - stone * .55 * (1. - lost)), hair = smoothstep(.25, .8, M.r) * smoothstep(.92, 1.10, tone) * (1. - lostM);
  vec3 wetC = vec3(.056, .0553, .0540) * (.20 + .80 * grain) * mix(mix(1., 1.28, damp), .76, rim), dryC = vec3(.118, .1145, .1075) * (.42 + .58 * grain) * (1. + mott * .5), c = mix(wetC, dryC, dry) * tone * (1. - .50 * tar);
  c *= (1. - .70 * crack) * (1. - .46 * hair);
  /* Paint: worn off the high stones first, and in flakes. */
  float chip = (.5 - M.g) * .62 - stone * .78 * (1. - .7 * lost), pw = .05 + 4. * min(e, .1) + .17 * lostM + .05 * lost, white = grStep(.5, pw, A.g + chip), hue = grStep(.5, pw, B.g + chip), grime = clamp((.80 + mott * .9 - .35 * tar) * mix(1., .55 + .45 * grain, .55 * (1. - lost)), .30, 1.1) * mix(.80, 1., dry);
  vec3 tint = p.y > -12. ? vec3(.040, .115, .300) : vec3(.420, .235, .030);
  c = mix(c, tint * grime, hue * .90); c = mix(c, vec3(.475, .465, .435) * grime, white * .94); float paint = max(white, hue); c *= 1. - .6 * crack * paint;
  /* Silt and grit in gutters and corners; a thin veil of it on the floor of every puddle. */
  float silt = grStep(.62, .34, B.b * 1.1 - stone * .6 + mott * .8), mud = clamp(max(silt * .72, water * (.16 + .5 * B.b)), 0., 1.);
  c = mix(c, mix(vec3(.064, .054, .040), vec3(.150, .130, .100), dry) * (.72 + .4 * grain), mud);
  /* The skin: water in the hollows, film on the slopes, bare stone on top. */
  float r = mix(.36, .175, rim) + .06 * stone + .10 * mott - .07 * tar - .05 * paint; r = mix(r, .90, dry * (1. - .35 * tar)); r = mix(r, .62, silt * (1. - rim) * .8);
  float bump = mix(mix(.50, .16, rim), .95, dry) * (1. - .55 * paint) * (1. - .45 * tar) * (1. - .5 * silt); vec2 s = (F.rg - .5) * 3. * bump;
  r = clamp(r, .10, 1.); r = sqrt(sqrt(r * r * r * r + flat_ * bump * bump * .11));
  return Ground(max(c, vec3(.004)), clamp(r, .10, 1.), normalize(vec3(s.x, 1., -s.y)), water);
}
`;export{_ as GROUND_GLSL,L as loadGround};

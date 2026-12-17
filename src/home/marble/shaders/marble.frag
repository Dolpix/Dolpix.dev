#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes; uniform float uFlow, uSeed, uScale, uWarp, uDpr;
uniform float uBal, uMix1, uMix2, uEdge, uRim, uTone;
uniform float uBevel, uSpec, uGrain; uniform vec3 uLight;
uniform vec3 uPal[5];

#include "noise"

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 uv = (fc-.5*uRes)/uRes.y;
  vec2 p = uv*uScale + vec2(uSeed*17.3, -uSeed*9.1);
  vec2 q = vec2(fbm(p), fbm(p+vec2(5.2,1.3)));
  vec2 r = vec2(fbm(p+uWarp*q+vec2(1.7,9.2)+.15*uFlow), fbm(p+uWarp*q+vec2(8.3,2.8)-.126*uFlow));
  float f = fbm(p+uWarp*r);

  float e = uEdge + fwidth(f)*.7;
  float th = (uBal-.5)*.35;
  float darkM = 1.-smoothstep(th-e, th+e, f);
  float m1 = smoothstep(-e, e, r.y-(.5-uMix1)*.5);
  float m2 = smoothstep(-e, e, r.x-(.5-uMix2)*.5);
  float tone = smoothstep(.02, .22, q.y+.6*r.y);

  vec3 light = mix(uPal[2], uPal[3], m2);
  light = mix(light, uPal[4], tone*m2*uTone*.8);
  vec3 dark = mix(uPal[0], uPal[1], m1);
  dark = mix(dark, dark*1.45+.03, tone*m1*uTone*.6);
  float mott = smoothstep(.0, .35, gn(p*3.1+2.*r));
  dark = mix(dark, dark*1.6+vec3(.04,.04,.06), mott*uTone*.7);
  vec3 col = mix(light, dark, darkM);

  float er = e*2.5+.012;
  float rim = max(1.-abs(2.*smoothstep(th-er,th+er,f)-1.), (1.-abs(2.*smoothstep(-er,er,r.x-(.5-uMix2)*.5)-1.))*(1.-darkM));
  col *= 1.-uRim*.32*rim;

  float h = .45*darkM + .18*m1*darkM + .3*m2*(1.-darkM) + (.06+.3*darkM)*f;
  vec2 g = vec2(dFdx(h), dFdy(h)) * uRes.y * uBevel * .004;
  vec3 n = normalize(vec3(-g, 1.));
  vec3 L = normalize(uLight);
  col *= mix(1., clamp(dot(n,L)/max(L.z,.2), .45, 1.5), .75);
  col += uSpec*pow(max(dot(n, normalize(L+vec3(0,0,1))),0.), 60.)*mix(.35, 1., darkM)*.8;

  col *= 1.+uGrain*(h21(floor(fc/uDpr)+uSeed*100.)-.5)*.12;
  col *= 1.-uGrain*.035*smoothstep(.25,.6, gn(fc/uDpr*vec2(.015,.35)+uSeed*30.));
  o = vec4(clamp(col,0.,1.), 1.);
}

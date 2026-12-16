#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uCol, uAux, uGlitTex;
uniform vec2 uRes, uTilt;
uniform float uTiltK;
uniform float uT, uRelief, uGloss, uRough, uGlare, uIrid, uDrift, uGlitter;
uniform float uRim, uRimGlint, uShadow, uShadowReach, uRipple;
uniform float uSpread;

#include "bodies"

float height(ivec2 p){
  vec4 a = texelFetch(uAux, clamp(p, ivec2(0), ivec2(uRes) - 1), 0);
  return (a.x*255.*256. + a.y*255.)/65535.;
}
float ggx(float nh, float a){ float a2 = a*a; float d = nh*nh*(a2 - 1.) + 1.; return a2/(3.14159*d*d); }
float softbox(vec2 p, vec2 c, vec2 s, float soft){
  vec2 d = abs(p - c) - s;
  return 1. - smoothstep(-soft, soft, length(max(d, 0.)) + min(max(d.x, d.y), 0.));
}
vec3 studio(vec3 r){
  vec2 p = r.xy/max(r.z, .05);
  vec2 drift = vec2(sin(uT*.21), cos(uT*.17))*.25*uDrift;
  float a = softbox(p, vec2(.34,.3) + drift, vec2(.55,.2), .35);
  float b = softbox(p, vec2(-.5,-.35) - drift*.7, vec2(.15,.6), .25)*.35;
  return vec3(1.,.985,.96)*(a + b) + .03;
}

void main(){
  ivec2 ip = ivec2(gl_FragCoord.xy);
  vec3 col = texelFetch(uCol, ip, 0).rgb;
  vec4 aux = texelFetch(uAux, ip, 0);
  vec4 glit = texelFetch(uGlitTex, ip, 0);

  vec2 g = uRelief > 0. ? vec2(height(ip + ivec2(1,0)) - height(ip - ivec2(1,0)), height(ip + ivec2(0,1)) - height(ip - ivec2(0,1)))*30.*uRelief : vec2(0.);
  vec3 n = normalize(vec3(-g, 1.));
  vec2 uv = (gl_FragCoord.xy - .5*uRes)/uRes.y;
  vec2 tilt = uTilt*uTiltK;
  vec3 v = normalize(vec3(-uv*.7 + tilt*.45, 1.));
  vec3 l = normalize(vec3(cos(uT*.13)*.5*uDrift + .3 - tilt.x*.6, sin(uT*.11)*.4*uDrift + .35 - tilt.y*.6, .8));
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.), nv = max(dot(n, v), 1e-3), nh = max(dot(n, hv), 0.);
  float fres = .04 + .96*pow(1. - nv, 5.);

  vec3 base = col*(.88 + .14*nl);
  vec2 sweep = vec2(.6,.8) + tilt*1.6;
  float th = aux.z + 1.2*(1. - nv) + .5*dot(l.xy, uv) + .35*dot(uv, sweep) + .3*(tilt.x - tilt.y);
  vec3 ir = .5 + .5*cos(6.2831*(th + vec3(0., .33, .67)));
  vec3 pearl = base*(.7 + .6*ir) + ir*ir*.22*(1. - .5*dot(base, vec3(.3,.6,.1)));

  vec3 c = mix(base, pearl, uIrid*aux.w);
  c += uIrid*.12*ir*pow(nh, 5.)*aux.w;
  c *= 1. - fres*uGloss*.4;
  c += uGloss*mix(vec3(1.), ir*1.3, uIrid*.5)*(ggx(nh, uRough)*nl*.12 + (fres + .05)*studio(reflect(-v, n))*uGlare);

  float twinkle = .5 + .5*sin(uT*1.7 + glit.y*60. + dot(l.xy, vec2(20.,13.)));
  c += glit.x*twinkle*uGlitter*mix(col*2.2, vec3(1.,.9,.7), .4);

  float near = 1e3, wet = 0., shade = 0., wave = 0.;
  for(int i = 0; i < 4; i++){
    if(i >= uCount) break;
    vec4 st = uBodyS[i];
    float d = bodyDist(i, uv);
    if(d < near){ near = d; wet = uBodyV[i].w; }
    float lift = st.w*.6;
    float soft = .02 + st.w*.12;
    float sd = bodyDist(i, uv + l.xy*(uShadowReach*st.z + lift)/l.z);
    shade = max(shade, (1. - smoothstep(-soft, soft, sd))/(1. + st.w*3.));
    float ring = d - st.y*.22;
    wave += sin(ring*90.)*exp(-ring*ring*900. - st.y*2.4)*step(0., d);
  }
  if(uCount > 0){
    vec2 away = vec2(dFdx(near), dFdy(near));
    away /= max(length(away), 1e-5);
    float climb = exp(-max(near, 0.)/uRim)*wet;
    vec3 nm = normalize(vec3(away*(climb*1.4 + wave*uRipple), 1.));
    c *= 1. - uShadow*shade;
    c *= 1. + (dot(nm, l) - l.z)*1.7;
    c *= 1. - .4*exp(-max(near, 0.)/(uRim*.22))*wet;
    c += (pow(max(dot(nm, hv), 0.), 70.)*uRimGlint + .25*max(wave, 0.)*uRipple)*(climb + abs(wave));
  }

  c = c/(1. + max(c - 1., 0.)*.6);

  float ang = atan(uv.y, uv.x);
  float wob = .07*sin(ang*3. + uT*.7 + 1.) + .045*sin(ang*7. - uT*1.1) + .02*sin(ang*13. + uT*1.9);
  float reach = uSpread*(.5*length(vec2(uRes.x/uRes.y, 1.)) + .3)*(1. + wob);
  float inside = reach - length(uv);
  float aa = 1.5/uRes.y;
  float lip = exp(-max(inside, 0.)/.014)*step(0., inside);
  vec2 dir = uv/max(length(uv), 1e-4);
  c *= 1. - .45*lip;
  c += pow(max(dot(dir, normalize(l.xy)), 0.), 3.)*smoothstep(0., .005, inside)*exp(-max(inside, 0.)/.004)*.8;
  c = mix(vec3(.039, .039, .047), c, smoothstep(-aa, aa, inside));
  o = vec4(clamp(c, 0., 1.), 1.);
}

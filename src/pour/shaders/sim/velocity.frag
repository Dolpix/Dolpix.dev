#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uVel;
uniform vec2 uSize, uForce, uSlosh;
uniform vec3 uGrav;
uniform vec4 uStroke;
uniform float uDt, uDamp, uRadius, uPull;

#include "bodies"

void main(){
  vec2 asp = vec2(uSize.x/uSize.y, 1.);
  vec2 uv = gl_FragCoord.xy/uSize;
  vec2 v = texture(uVel, uv - texture(uVel, uv).xy*uDt/asp).xy * uDamp;

  vec2 p = (uv - .5)*asp;
  vec2 ab = uStroke.zw - uStroke.xy;
  float h = clamp(dot(p - uStroke.xy, ab)/max(dot(ab, ab), 1e-6), 0., 1.);
  vec2 d = p - uStroke.xy - ab*h;
  v = mix(v, uForce, uPull*exp(-dot(d, d)/(uRadius*uRadius)));

  float wave = .55 + .6*sin(p.x*5.5 + uSlosh.y) + .35*sin(p.x*12.7 - uSlosh.y*1.6 + p.y*3.);
  v += uDt*uSlosh.x*vec2(.35*cos(p.x*4.1 - uSlosh.y + p.y*5.), wave*(1. - .5*uv.y));

  float gx = .6 + .55*sin(p.y*5.3 + uSlosh.y*1.3) + .3*sin(p.y*11.9 - uSlosh.y + p.x*2.);
  float gy = .6 + .55*sin(p.x*5.9 - uSlosh.y*1.1) + .3*sin(p.x*12.3 + uSlosh.y*1.4 + p.y*2.);
  v += uDt*(uGrav.xy*vec2(gx, gy) + uGrav.z*vec2(-p.y, p.x));

  for(int i = 0; i < 4; i++){
    if(i >= uCount) break;
    vec2 r = p - uBody[i].xy;
    float hold = (1. - smoothstep(uBody[i].z*.8, uBody[i].z*1.25, length(r)))*uBodyV[i].w;
    v = mix(v, uBodyV[i].xy + uBodyV[i].z*vec2(-r.y, r.x), hold);
  }

  vec2 e = min(uv, 1. - uv)*uSize;
  o = vec4(v*smoothstep(0., 3., min(e.x, e.y)), 0., 1.);
}

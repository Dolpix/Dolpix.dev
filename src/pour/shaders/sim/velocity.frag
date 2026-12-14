#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uVel;
uniform vec2 uSize, uForce, uSlosh;
uniform vec4 uStroke;
uniform float uDt, uDamp, uRadius, uPull;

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

  vec2 e = min(uv, 1. - uv)*uSize;
  o = vec4(v*smoothstep(0., 3., min(e.x, e.y)), 0., 1.);
}

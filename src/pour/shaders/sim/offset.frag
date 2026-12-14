#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uVel, uOffset;
uniform vec2 uSize;
uniform float uDt, uRelax, uSmooth;

void main(){
  vec2 asp = vec2(uSize.x/uSize.y, 1.);
  vec2 uv = gl_FragCoord.xy/uSize;
  vec2 step = texture(uVel, uv).xy*uDt;
  vec2 q = uv - step/asp, t = 1./uSize;
  vec2 around = texture(uOffset, q - vec2(t.x, 0.)).xy + texture(uOffset, q + vec2(t.x, 0.)).xy
              + texture(uOffset, q - vec2(0., t.y)).xy + texture(uOffset, q + vec2(0., t.y)).xy;
  o = vec4((mix(texture(uOffset, q).xy, around*.25, uSmooth) - step)*uRelax, 0., 1.);
}

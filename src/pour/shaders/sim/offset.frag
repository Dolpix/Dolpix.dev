#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uVel, uOffset;
uniform vec2 uSize;
uniform float uDt, uRelax, uSmooth;

vec2 read(vec2 p){
  vec4 t = texture(uOffset, p);
  return t.xy + t.zw;
}

void main(){
  vec2 asp = vec2(uSize.x/uSize.y, 1.);
  vec2 uv = gl_FragCoord.xy/uSize;
  vec2 step = texture(uVel, uv).xy*uDt;
  vec2 q = uv - step/asp, t = 1./uSize;
  vec2 around = read(q - vec2(t.x, 0.)) + read(q + vec2(t.x, 0.)) + read(q - vec2(0., t.y)) + read(q + vec2(0., t.y));
  vec2 next = (mix(read(q), around*.25, uSmooth) - step)*uRelax;
  vec2 coarse = floor(next*32. + .5)/32.;
  o = vec4(coarse, next - coarse);
}

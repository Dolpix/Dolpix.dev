#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uVel;
uniform vec2 uSize;

void main(){
  vec2 uv = gl_FragCoord.xy/uSize, t = 1./uSize;
  float l = texture(uVel, uv - vec2(t.x, 0.)).x;
  float r = texture(uVel, uv + vec2(t.x, 0.)).x;
  float b = texture(uVel, uv - vec2(0., t.y)).y;
  float u = texture(uVel, uv + vec2(0., t.y)).y;
  o = vec4(.5*(r - l + u - b), 0., 0., 1.);
}

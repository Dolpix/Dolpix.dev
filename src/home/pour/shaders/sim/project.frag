#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uVel, uPressure;
uniform vec2 uSize;

void main(){
  vec2 uv = gl_FragCoord.xy/uSize, t = 1./uSize;
  float l = texture(uPressure, uv - vec2(t.x, 0.)).x;
  float r = texture(uPressure, uv + vec2(t.x, 0.)).x;
  float b = texture(uPressure, uv - vec2(0., t.y)).x;
  float u = texture(uPressure, uv + vec2(0., t.y)).x;
  o = vec4(texture(uVel, uv).xy - .5*vec2(r - l, u - b), 0., 1.);
}

#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uVel;
uniform vec2 uSize;
uniform vec4 uBody[4];

void main(){
  vec4 b = uBody[int(gl_FragCoord.x)];
  vec2 asp = vec2(uSize.x/uSize.y, 1.);
  float reach = b.z*1.5;
  vec2 sum = vec2(0.);
  float turn = 0.;
  for(int i = 0; i < 8; i++){
    float a = float(i)*.7854;
    vec2 dir = vec2(cos(a), sin(a));
    vec2 v = texture(uVel, (b.xy + dir*reach)/asp + .5).xy;
    sum += v;
    turn += dot(v, vec2(-dir.y, dir.x));
  }
  o = vec4(sum/8., turn/(8.*max(reach, 1e-4)), 1.);
}

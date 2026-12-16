uniform sampler2D uWarp;
uniform float uWarpStep;

vec2 tap(ivec2 i){ return texelFetch(uWarp, i, 0).xy; }

vec4 spline(float t){
  float t2 = t*t, t3 = t2*t;
  return vec4(-.5*t3 + t2 - .5*t, 1.5*t3 - 2.5*t2 + 1., -1.5*t3 + 2.*t2 + .5*t, .5*t3 - .5*t2);
}

vec2 row(ivec2 i, vec4 w){
  return w.x*tap(i + ivec2(-1,0)) + w.y*tap(i) + w.z*tap(i + ivec2(1,0)) + w.w*tap(i + ivec2(2,0));
}

vec2 warped(){
  vec2 u = gl_FragCoord.xy/uWarpStep + 1.5;
  ivec2 i = ivec2(floor(u));
  vec4 wx = spline(fract(u.x)), wy = spline(fract(u.y));
  return wy.x*row(i + ivec2(0,-1), wx) + wy.y*row(i, wx) + wy.z*row(i + ivec2(0,1), wx) + wy.w*row(i + ivec2(0,2), wx);
}

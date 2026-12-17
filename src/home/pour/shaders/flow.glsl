vec2 vel(vec2 x){
  float wave = x.x*.45 + uSeed*6.;
  float ph = x.y*.9 + .7*sin(wave) + .4*sin(uT*.13);
  vec2 g = uShear * cos(ph) * vec2(.315*cos(wave), .9);
  vec3 a = nd(x*.7 + uSeed*11., uT*.22);
  vec3 b = nd(x*1.6 - uSeed*5., 2. - uT*.31);
  g += uSwirl * (a.yz + .72*b.yz);
  return vec2(g.y, -g.x);
}

vec2 advect(vec2 x){
  float dt = 1.6/max(uSteps, 1.);
  for(int i=0;i<STEPS;i++) x -= vel(x)*dt;
  return x;
}

vec2 warpAt(vec2 frag){
  vec4 off = texture(uOffset, frag/uRes);
  vec2 p = (frag - .5*uRes)/uRes.y;
  float ca = cos(uTwist), sa = sin(uTwist);
  vec2 uv = mat2(ca, sa, -sa, ca)*p*uZoom + off.xy + off.zw;
  return advect(uv*uScale + vec2(uSeed*17.3, -uSeed*9.1));
}

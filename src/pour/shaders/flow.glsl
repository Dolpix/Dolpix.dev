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
  int n = int(uSteps);
  float dt = 1.6/float(max(n, 1));
  for(int i=0;i<48;i++){ if(i>=n) break; x -= vel(x)*dt; }
  return x;
}

float rings(vec2 x){
  vec2 q = x*.5, ip = floor(q);
  float acc = 0.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 g = ip + vec2(i,j);
    vec2 c = g + .5 + (h22(g + 3.) - .5)*.85;
    float d = length(q - c)*(.75 + .7*h21(g + 5.)) + .35*h21(g + 9.);
    acc += exp(-9.*d);
  }
  return -log(acc)/9.;
}

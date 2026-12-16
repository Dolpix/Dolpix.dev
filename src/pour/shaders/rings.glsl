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

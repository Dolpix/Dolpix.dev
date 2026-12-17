vec2 h22(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float gn(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*f*(f*(f*6.-15.)+10.);
  vec2 a = h22(i)*2.-1., b = h22(i+vec2(1,0))*2.-1., c = h22(i+vec2(0,1))*2.-1., d = h22(i+vec2(1,1))*2.-1.;
  return mix(mix(dot(a,f),dot(b,f-vec2(1,0)),u.x), mix(dot(c,f-vec2(0,1)),dot(d,f-vec2(1,1)),u.x), u.y);
}
const mat2 M = mat2(1.6,1.2,-1.2,1.6);
float fbm(vec2 p){
  float s = 0., a = .5;
  for(int i=0;i<5;i++){ s += a*gn(p); p = M*p + vec2(uFlow*.07*float(i+1), -uFlow*.05); a *= .5; }
  return s;
}

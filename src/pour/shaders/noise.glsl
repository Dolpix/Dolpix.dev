vec2 h22(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
vec2 grad(vec2 i, float rot){ vec2 h = h22(i); float a = 6.2831*h.x + rot*(.6 + .8*h.y); return vec2(cos(a), sin(a))*.8; }
vec3 nd(vec2 p, float rot){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*f*(f*(f*6.-15.)+10.);
  vec2 du = 30.*f*f*(f*(f-2.)+1.);
  vec2 ga = grad(i,rot), gb = grad(i+vec2(1,0),rot), gc = grad(i+vec2(0,1),rot), gd = grad(i+vec2(1,1),rot);
  float va = dot(ga,f), vb = dot(gb,f-vec2(1,0)), vc = dot(gc,f-vec2(0,1)), vd = dot(gd,f-vec2(1,1));
  float k = va-vb-vc+vd;
  return vec3(va + u.x*(vb-va) + u.y*(vc-va) + u.x*u.y*k,
              ga + u.x*(gb-ga) + u.y*(gc-ga) + u.x*u.y*(ga-gb-gc+gd) + du*(u.yx*k + vec2(vb,vc) - va));
}
float gn(vec2 p){ return nd(p, 0.).x; }

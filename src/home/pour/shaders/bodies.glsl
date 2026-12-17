uniform int uCount;
uniform vec4 uBody[4], uBodyV[4], uBodyS[4];

float bodyBox(vec2 q, float s){
  vec2 d = abs(q) - s;
  return length(max(d, 0.)) + min(max(d.x, d.y), 0.);
}
float bodyFoot(float kind, vec2 q, float s){
  if(kind < .5) return bodyBox(q, s);
  if(kind < 1.5) return length(q) - s;
  if(kind < 2.5) return bodyBox(q, s*1.02);
  return abs(length(q) - s*.95) - s*.42;
}
float bodyDist(int i, vec2 p){
  vec4 b = uBody[i];
  float ca = cos(b.w), sa = sin(b.w);
  vec2 r = p - b.xy;
  return bodyFoot(uBodyS[i].x, vec2(ca*r.x + sa*r.y, ca*r.y - sa*r.x), uBodyS[i].z);
}

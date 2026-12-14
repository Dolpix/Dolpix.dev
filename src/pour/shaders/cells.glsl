struct Cell { float m; float u; float id; };

Cell cellLayer(vec2 x, float grid, float dens, float salt){
  vec2 q = x*grid;
  q += .17*vec2(gn(q*1.3 + salt), gn(q*1.3 + salt + 17.));
  vec2 ip = floor(q);
  float s1 = 9., s2 = 9., id = 0.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 g = ip + vec2(i,j);
    if(h21(g + salt) > dens) continue;
    vec2 c = g + .5 + (h22(g + salt + 31.) - .5)*.8;
    float r = mix(.2, .62, pow(h21(g + salt + 57.), 1.5)) * uCellSize;
    float d = length(q - c)/r;
    if(d < s1){ s2 = s1; s1 = d; id = h21(g + salt + 83.); } else if(d < s2) s2 = d;
  }
  return Cell(min(1. - s1, (s2 - s1)*.8), s1, id);
}

Cell pick(Cell a, Cell b, inout float second){
  if(b.m > a.m){ second = max(second, a.m); return b; }
  second = max(second, b.m);
  return a;
}

Cell cells(vec2 x, float dens, float band){
  float second = -9.;
  Cell c = cellLayer(x, 4., dens*.75, 3. + band);
  c = pick(c, cellLayer(x, 9., dens, 7. + band), second);
  c = pick(c, cellLayer(x, 21., dens*.9, 11. + band), second);
  c = pick(c, cellLayer(x, 48., dens*.3, 17. + band), second);
  c.m = min(c.m, (c.m - max(second, 0.))*1.6);
  return c;
}

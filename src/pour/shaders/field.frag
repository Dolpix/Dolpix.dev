#version 300 es
precision highp float;
layout(location=0) out vec4 oCol;
layout(location=1) out vec4 oAux;
layout(location=2) out vec4 oGlit;
uniform vec2 uRes;
uniform float uZoom, uTwist;
uniform float uT, uSeed, uScale, uSteps, uShear, uSwirl, uLayers, uRings, uCells, uCellSize, uLace;
uniform vec3 uPal[6];
uniform sampler2D uOffset;

#include "noise"
#include "flow"
#include "cells"

vec3 bandColor(float band){ return uPal[int(mod(band*5. + floor(uSeed*6.), 6.))]; }
float luma(vec3 c){ return dot(c, vec3(.3,.6,.1)); }

void main(){
  vec4 off = texture(uOffset, gl_FragCoord.xy/uRes);
  vec2 p = (gl_FragCoord.xy - .5*uRes)/uRes.y;
  float ca = cos(uTwist), sa = sin(uTwist);
  vec2 uv = mat2(ca, sa, -sa, ca)*p*uZoom + off.xy + off.zw;
  vec2 x = advect(uv*uScale + vec2(uSeed*17.3, -uSeed*9.1));

  float f = gn(x*.9) + .5*gn(x*2.1 + 4.) + .3*gn(x*4.6 - 7.);
  float bf = ((f*.9 + .5)*(1. - .7*uRings) + rings(x)*1.5*uRings) * uLayers;
  float band = floor(bf), fr = fract(bf);
  float e = clamp(fwidth(bf), .008, .08);
  float edgeT = smoothstep(1. - e, 1., fr);

  vec3 top = bandColor(band), under = bandColor(band + 1.), deep = bandColor(band + 2.);
  vec3 col = mix(top, under, edgeT);
  float seam = 1. - smoothstep(0., e*1.5 + .02, min(fr, 1. - fr));
  float seamPick = h21(vec2(band, 9.));
  col = mix(col, seamPick > .5 ? uPal[5] : mix(top, under, .5)*.6, seam*.55*step(.35, seamPick));

  float cellBand = step(.35, h21(vec2(band, 41.)));
  float dens = uCells * mix(.15, 1.15, cellBand) * smoothstep(-.15, .3, gn(x*.8 + 20.) + .3);
  Cell c = cells(x, dens, band);
  float wall = .03 + .09*uLace;
  float m = c.m - wall;
  float aa = clamp(fwidth(m), .002, .04);
  float inCell = smoothstep(-aa, aa, m) * (1. - edgeT);
  float lace = (1. - smoothstep(0., wall*1.6, -m)) * (1. - inCell) * (1. - edgeT);

  float light = smoothstep(.6, .85, luma(under));
  vec3 fill = c.id < mix(.3, .8, light) ? deep : under;
  if(luma(fill) > .8) fill = mix(fill, top, .35);
  float core = step(.5, fract(c.id*13.7)) * (1. - smoothstep(.42 - aa*2., .42 + aa*2., c.u));
  fill = mix(fill, mix(top, deep, step(.5, fract(c.id*29.3))), core*.85);
  fill = mix(fill, fill*.8, smoothstep(.5, 1., c.u)*.6);
  float outline = 1. - smoothstep(0., .1, m);
  fill = mix(fill, mix(top, vec3(0), .45), outline*.5);
  col = mix(col, fill, inCell);

  vec3 laceCol = mix(mix(top, uPal[5], .7), mix(under, uPal[5], .5), step(.5, h21(vec2(band, 2.))));
  col = mix(col, laceCol, lace*.85);

  vec3 mean = (uPal[0] + uPal[1] + uPal[2] + uPal[3] + uPal[4] + uPal[5])/6.;
  col = mix(col, mean, .75*smoothstep(.45, 1.4, fwidth(bf)));

  float fv = (bf + inCell*(.31 + 1.1*c.u + c.id) + .6*gn(x*1.3 + 31.))*4.;
  float fw = clamp(fwidth(fv), .01, .5);
  float film = fract(mix(fv, floor(fv) + smoothstep(.5 - fw, .5 + fw, fract(fv)), .8)/4.);
  float pearlBand = step(.5, h21(vec2(band, 23.))) * (1. - edgeT);
  float pearl = clamp(.3 + .7*max(pearlBand, .75*inCell) + .4*seam + .3*lace, 0., 1.);

  float metal = mix(.25, 1., step(.7, h21(vec2(band, 13.))) * (1. - edgeT)) * (1. - inCell*.6);
  vec2 gq = x*90.;
  vec2 gi = floor(gq);
  float fleck = step(.86, h21(gi)) * (1. - smoothstep(.2, .45, length(fract(gq) - .5 - (h22(gi) - .5)*.4)));

  float h = .5 + .02*inCell - .015*lace + .01*seam;
  float hh = clamp(h, 0., 1.)*65535.;
  oCol = vec4(col, 1.);
  oAux = vec4(floor(hh/256.)/255., mod(hh, 256.)/255., film, pearl);
  oGlit = vec4(fleck*metal, h21(gi + 7.), 0., 1.);
}

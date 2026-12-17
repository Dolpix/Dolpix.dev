#version 300 es
precision highp float;
out vec4 o;
uniform float uSeed, uWarpStep;

#include "flowUniforms"
#include "noise"
#include "flow"

void main(){
  o = vec4(warpAt((gl_FragCoord.xy - 2.)*uWarpStep), 0., 1.);
}

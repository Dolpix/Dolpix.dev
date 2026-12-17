import vert from './shaders/fullscreen.vert?raw';
import field from './shaders/field.frag?raw';
import warp from './shaders/warp.frag?raw';
import shade from './shaders/shade.frag?raw';
import noise from './shaders/noise.glsl?raw';
import flow from './shaders/flow.glsl?raw';
import flowUniforms from './shaders/flow-uniforms.glsl?raw';
import warped from './shaders/warped.glsl?raw';
import rings from './shaders/rings.glsl?raw';
import cells from './shaders/cells.glsl?raw';
import bodies from './shaders/bodies.glsl?raw';
import velocity from './shaders/sim/velocity.frag?raw';
import divergence from './shaders/sim/divergence.frag?raw';
import pressure from './shaders/sim/pressure.frag?raw';
import project from './shaders/sim/project.frag?raw';
import offset from './shaders/sim/offset.frag?raw';
import probe from './shaders/sim/probe.frag?raw';

const MAX_STEPS = 48;
const HEAD = '#version 300 es';

const chunks = { noise, flow, flowUniforms, warped, rings, cells, bodies };
const include = src => src.replace(/#include "(\w+)"/g, (_, name) => chunks[name]);
const define = (src, flags) => src.replace(HEAD, [HEAD, ...flags.map(flag => `#define ${flag}`)].join('\n'));
const steps = count => `STEPS ${Math.max(0, Math.min(MAX_STEPS, Math.floor(count)))}`;

export const VERT = vert;
export const SHADE = include(shade);
export const SIM = { velocity: include(velocity), divergence, pressure, project, offset, probe };

export const fieldSource = count => define(include(field), [steps(count)]);
export const warpedFieldSource = () => define(include(field), ['WARPED']);
export const warpSource = count => define(include(warp), [steps(count)]);

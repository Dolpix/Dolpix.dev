import vert from './shaders/fullscreen.vert?raw';
import field from './shaders/field.frag?raw';
import shade from './shaders/shade.frag?raw';
import noise from './shaders/noise.glsl?raw';
import flow from './shaders/flow.glsl?raw';
import cells from './shaders/cells.glsl?raw';
import bodies from './shaders/bodies.glsl?raw';
import velocity from './shaders/sim/velocity.frag?raw';
import divergence from './shaders/sim/divergence.frag?raw';
import pressure from './shaders/sim/pressure.frag?raw';
import project from './shaders/sim/project.frag?raw';
import offset from './shaders/sim/offset.frag?raw';
import probe from './shaders/sim/probe.frag?raw';

const chunks = { noise, flow, cells, bodies };
const include = src => src.replace(/#include "(\w+)"/g, (_, name) => chunks[name]);

export const VERT = vert;
export const FIELD = include(field);
export const SHADE = include(shade);
export const SIM = { velocity: include(velocity), divergence, pressure, project, offset, probe };

import { BoxGeometry, CylinderGeometry, ConeGeometry, TorusGeometry } from 'three';

const QUARTER = Math.PI / 4;
const HALF = Math.PI / 2;

export const SHAPES = [
  { name: 'cube', flip: Math.PI / 2, reach: 1.2, build: () => new BoxGeometry(2, 2, 2) },
  { name: 'cylinder', flip: Math.PI, reach: 1.05, build: () => new CylinderGeometry(1, 1, 2, 56).rotateX(HALF) },
  { name: 'pyramid', flip: Math.PI * 2, reach: 1.2, build: () => new ConeGeometry(1.4 * Math.SQRT2, 2.2, 4).rotateY(QUARTER).rotateX(HALF).translate(0, 0, .5) },
  { name: 'torus', flip: Math.PI, reach: 1.37, build: () => new TorusGeometry(.95, .42, 28, 72) },
];

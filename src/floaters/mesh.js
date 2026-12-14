import { Group, Mesh, MeshStandardMaterial, Plane, Vector3 } from 'three';

const WATERLINE = [new Plane(new Vector3(0, 0, 1), 0)];

export const createMesh = (shape, s) => {
  const geometry = shape.build();
  const group = new Group();
  group.add(new Mesh(geometry, new MeshStandardMaterial({
    color: s.body,
    roughness: .42,
    metalness: .1,
    clippingPlanes: WATERLINE,
  })));
  group.scale.setScalar(s.size);
  return group;
};

export const poseMesh = (group, body) => {
  group.position.set(body.x, body.y, body.z + body.float);
  group.rotation.set(body.leanX, body.leanY, body.angle);
};

import * as T from 'three';

export const INK = 0x7a6ba8;
export const WHITE = 0xffffff;

const materials: Record<number, T.MeshLambertMaterial> = {};
const material = (c: number) =>
  materials[c] || (materials[c] = new T.MeshLambertMaterial({ color: c }));

/** Adds one solid shape to the scene. */
export function mesh(
  geo: T.BufferGeometry,
  color: number,
  x: number,
  y: number,
  z: number,
  parent: T.Object3D,
): T.Mesh {
  const m = new T.Mesh(geo, material(color));
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
export const box = (
  w: number,
  h: number,
  d: number,
  c: number,
  x: number,
  y: number,
  z: number,
  p: T.Object3D,
) => mesh(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, p);
export const cyl = (
  r1: number,
  r2: number,
  h: number,
  c: number,
  x: number,
  y: number,
  z: number,
  p: T.Object3D,
  s = 40,
) => mesh(new T.CylinderGeometry(r1, r2, h, s), c, x, y + h / 2, z, p);
export const ball = (r: number, c: number, x: number, y: number, z: number, p: T.Object3D) =>
  mesh(new T.IcosahedronGeometry(r, 3), c, x, y, z, p);
/** A thin cylinder joining two points. */
export function rod(a: T.Vector3, b: T.Vector3, r: number, c: number, p: T.Object3D): T.Mesh {
  const d = new T.Vector3().subVectors(b, a);
  const m = mesh(new T.CylinderGeometry(r, r, d.length(), 10), c, 0, 0, 0, p);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
  return m;
}
export function tree(p: T.Object3D, x: number, z: number, s: number, c: number): void {
  cyl(0.07 * s, 0.09 * s, 0.5 * s, 0xb08f86, x, 0, z, p, 8);
  mesh(new T.ConeGeometry(0.42 * s, 0.8 * s, 7), c, x, 0.8 * s, z, p);
  mesh(new T.ConeGeometry(0.32 * s, 0.7 * s, 7), c, x, 1.2 * s, z, p);
}
export function car(p: T.Object3D, c: number): T.Group {
  const g = new T.Group();
  box(0.36, 0.17, 0.72, c, 0, 0.08, 0, g);
  box(0.3, 0.16, 0.36, WHITE, 0, 0.25, -0.03, g);
  for (const x of [-0.17, 0.17])
    for (const z of [-0.22, 0.22]) {
      const w = mesh(new T.CylinderGeometry(0.085, 0.085, 0.06, 12), INK, x, 0.085, z, g);
      w.rotation.z = Math.PI / 2;
    }
  p.add(g);
  return g;
}

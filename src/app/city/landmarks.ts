import * as T from 'three';
import { ProjectId } from '../data/models';
import { INK, WHITE, ball, box, cyl, mesh, rod, tree } from './shapes';

type Tick = (time: number) => void;
type Builder = (group: T.Group, ticks: Tick[]) => void;

// Each landmark is built facing +z, on its own round plinth.
export const LANDMARKS: Record<ProjectId, Builder> = {
  // A decision tree standing in a small random forest
  prep(g) {
    const n = [
      [0, 0.1],
      [0, 1],
      [-0.75, 1.8],
      [0.75, 1.8],
      [-1.15, 2.6],
      [-0.4, 2.6],
      [0.4, 2.6],
      [1.15, 2.6],
    ].map(([x, y]) => new T.Vector3(x, y, -0.2));
    [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 4],
      [2, 5],
      [3, 6],
      [3, 7],
    ].forEach(([a, b], i) => rod(n[a], n[b], i ? 0.06 : 0.11, INK, g));
    [1, 2, 3].forEach((i) => ball(0.2, WHITE, n[i].x, n[i].y, n[i].z, g));
    [
      [4, 0x84c6a3],
      [5, 0xf9dc92],
      [6, 0x84c6a3],
      [7, 0xf5b3ca],
    ].forEach(([i, c]) => ball(0.32, c, n[i].x, n[i].y, n[i].z, g));
    [
      [-1.4, 0.5, 0.9],
      [-0.8, 1.2, 0.75],
      [1.4, 0.4, 0.95],
      [0.8, 1.25, 0.7],
      [-1.3, -0.9, 1],
      [1.3, -0.9, 1.05],
    ].forEach(([x, z, s]) => tree(g, x, z, s, 0x8cc7a5));
  },
  // Office towers that are a bar chart
  swiggy(g) {
    [
      [-1.3, 1.1],
      [-0.65, 1.9],
      [0, 1.5],
      [0.65, 2.7],
      [1.3, 3.4],
    ].forEach(([x, h], i) => {
      box(0.52, h, 0.7, i % 2 ? WHITE : 0xf2a07a, x, 0, -0.2, g);
      for (let y = 0.3; y < h - 0.2; y += 0.42)
        box(0.32, 0.16, 0.04, i % 2 ? 0xffb994 : 0xffe3cc, x, y, 0.16, g);
    });
    box(3.3, 0.08, 0.1, INK, 0, 0, 0.5, g);
  },
  // A trend line as a skyway
  trends(g, ticks) {
    const p = [
      [-1.6, 0.7],
      [-0.95, 1.5],
      [-0.35, 1.05],
      [0.3, 2.1],
      [0.9, 1.7],
      [1.6, 3],
    ].map(([x, y]) => new T.Vector3(x, y, -0.1));
    p.forEach((v, i) => {
      rod(new T.Vector3(v.x, 0, v.z), v, 0.035, WHITE, g);
      if (i) rod(p[i - 1], v, 0.1, 0x7f9fe0, g);
      ball(0.18, WHITE, v.x, v.y, v.z, g);
    });
    const q = [
      [-1.6, 1.3],
      [-0.6, 0.6],
      [0.4, 1.0],
      [1.6, 0.5],
    ].map(([x, y]) => new T.Vector3(x, y, 0.75));
    q.forEach((v, i) => {
      rod(new T.Vector3(v.x, 0, v.z), v, 0.03, WHITE, g);
      if (i) rod(q[i - 1], v, 0.07, 0xef9ab2, g);
    });
    const dot = ball(0.27, 0xf9dc92, 0, 0, 0, g);
    ticks.push((t) => {
      const u = (t * 0.55) % (p.length - 1),
        i = Math.floor(u);
      dot.position.lerpVectors(p[i], p[i + 1], u - i);
    });
  },
  // A microphone with a moving sound wave
  voxi(g, ticks) {
    cyl(0.6, 0.7, 0.16, INK, 0, 0, -0.3, g);
    cyl(0.08, 0.08, 1.2, INK, 0, 0.1, -0.3, g);
    const cap = mesh(new T.CapsuleGeometry(0.52, 0.8, 8, 28), WHITE, 0, 2.2, -0.3, g);
    cap.castShadow = true;
    [1.95, 2.2, 2.45].forEach((y) => {
      const r = mesh(new T.TorusGeometry(0.53, 0.035, 8, 40), 0xe792af, 0, y, -0.3, g);
      r.rotation.x = Math.PI / 2;
    });
    const bars: T.Mesh[] = [];
    [-1.6, -1.25, -0.9, 0.9, 1.25, 1.6].forEach((x) =>
      bars.push(box(0.22, 1, 0.22, 0xe792af, x, 0, 0.1, g)),
    );
    [-0.7, -0.35, 0, 0.35, 0.7].forEach((x) => bars.push(box(0.2, 1, 0.2, 0xf9dc92, x, 0, 1, g)));
    ticks.push((t) =>
      bars.forEach((b, i) => {
        const h = (i < 6 ? 1 : 0.45) * (0.75 + 0.6 * Math.abs(Math.sin(t * 1.8 + i * 1.1)));
        b.scale.y = h;
        b.position.y = h / 2;
      }),
    );
  },
  // Crop rows in front of grain silos, with a rising forecast line above them
  forecast(g, ticks) {
    for (let r = 0; r < 3; r++) {
      box(2.9, 0.08, 0.26, 0xcbaa93, 0, 0, 0.35 + r * 0.45, g);
      for (let i = 0; i < 9; i++)
        mesh(
          new T.ConeGeometry(0.1, 0.34, 6),
          r % 2 ? 0xf9dc92 : 0x9ed2b3,
          -1.3 + i * 0.325,
          0.25,
          0.35 + r * 0.45,
          g,
        );
    }
    const line = [0.7, 1.05, 1.5, 2.1].map((h, i) => {
      const x = -1.2 + i * 0.8;
      cyl(0.3, 0.3, h, i % 2 ? WHITE : 0xb7a6ea, x, 0, -0.65, g, 28);
      mesh(new T.ConeGeometry(0.36, 0.3, 28), 0x978de3, x, h + 0.15, -0.65, g);
      return new T.Vector3(x, h + 0.75, -0.65);
    });
    line.forEach((v, i) => {
      if (i) rod(line[i - 1], v, 0.06, 0xef9ab2, g);
      ball(0.13, WHITE, v.x, v.y, v.z, g);
    });
    const dot = ball(0.2, 0xf9dc92, 0, 0, 0, g);
    ticks.push((t) => {
      const u = (t * 0.6) % (line.length - 1);
      const i = Math.floor(u);
      dot.position.lerpVectors(line[i], line[i + 1], u - i);
    });
  },
  // A front door with a doorbell that rings
  doorbell(g, ticks) {
    box(2.5, 1.9, 0.9, WHITE, 0, 0, -0.5, g);
    const roof = mesh(new T.ConeGeometry(2, 0.95, 4), 0xf2a07a, 0, 2.37, -0.5, g);
    roof.rotation.y = Math.PI / 4;
    roof.scale.z = 0.62;
    box(0.86, 1.45, 0.1, 0x978de3, -0.3, 0, -0.02, g);
    ball(0.06, 0xf9dc92, 0, 0.72, 0.07, g);
    box(1.3, 0.1, 0.55, 0xcbc4e0, -0.3, 0, 0.25, g);
    box(0.32, 0.6, 0.12, INK, 0.72, 0.6, 0, g);
    const button = ball(0.11, 0xef9ab2, 0.72, 0.95, 0.08, g);
    const rings = [0, 1].map(() => {
      const ring = mesh(new T.TorusGeometry(0.3, 0.025, 8, 36), 0xef9ab2, 0.72, 0.95, 0.12, g);
      ring.castShadow = false;
      return ring;
    });

    const bell = new T.Group();
    bell.position.set(0, 3.95, -0.5);
    g.add(bell);
    ball(0.1, INK, 0, 0, 0, bell);
    mesh(
      new T.SphereGeometry(0.32, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      0xf9dc92,
      0,
      -0.4,
      0,
      bell,
    );
    cyl(0.32, 0.5, 0.42, 0xf9dc92, 0, -0.82, 0, bell);
    cyl(0.55, 0.55, 0.07, 0xf2c46a, 0, -0.88, 0, bell);
    ball(0.12, INK, 0, -0.95, 0, bell);

    ticks.push((t) => {
      rings.forEach((ring, i) => ring.scale.setScalar(0.45 + ((t * 0.7 + i * 0.5) % 1) * 1.1));
      button.scale.setScalar(1 + 0.18 * Math.sin(t * 4.4));
      // Rings for a moment, then rests
      const beat = t % 3;
      bell.rotation.z = beat < 1.5 ? 0.32 * Math.sin(beat * 14) * (1 - beat / 1.5) : 0;
    });
  },
};

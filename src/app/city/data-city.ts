import * as T from 'three';
import { ProjectId } from '../data/models';
import { LANDMARKS } from './landmarks';
import { WHITE, ball, box, car, cyl, mesh, rod, tree } from './shapes';

export interface CityHandle {
  /** Flies to a landmark, or back to the whole city with null. */
  select(id: ProjectId | null): void;
  destroy(): void;
}

const ORDER: ProjectId[] = ['prep', 'swiggy', 'trends', 'voxi', 'forecast', 'doorbell'];
const PLINTH: Record<ProjectId, number> = {
  prep: 0x9ad3b4,
  swiggy: 0xffb994,
  trends: 0xa9c8f5,
  voxi: 0xf5b3ca,
  forecast: 0xc8b9f1,
  doorbell: 0xf9dc92,
};
const LANDMARK_RADIUS = 6.5;
const HOME = { az: 0.42, el: 0.56, d: 44, x: 0, y: 0.2, z: 0 };
type View = typeof HOME;

/** Draws the 3D city on a canvas. Throws if the browser has no WebGL. */
export function createDataCity(
  canvas: HTMLCanvasElement,
  onPick: (id: ProjectId) => void,
): CityHandle {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0, 0);
  const phone = Math.min(screen.width, screen.height) < 600;
  /** Sharpness of the drawing. Drops on slower devices to keep it smooth. */
  let sharpness = phone ? 1.75 : 2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(26, 1, 1, 120);
  const world = new T.Group();
  const ticks: ((time: number) => void)[] = [];
  const groups = {} as Record<ProjectId, T.Group>;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let selected: ProjectId | null = null;

  scene.add(world);
  addLights(scene, phone ? 1024 : 2048);
  addIsland(world);
  const letter = addLetter(world);
  addLandmarks();
  addCars(world, ticks);
  addSky();

  // ---------- Scene ----------

  function addLandmarks(): void {
    ORDER.forEach((id, i) => {
      const angle = (i / ORDER.length) * Math.PI * 2;
      const group = new T.Group();
      group.position.set(LANDMARK_RADIUS * Math.sin(angle), 0, LANDMARK_RADIUS * Math.cos(angle));
      group.rotation.y = angle;
      group.userData = { id, angle };
      cyl(2.2, 2.3, 0.22, PLINTH[id], 0, 0, 0, group, 64);

      const top = new T.Group();
      top.position.y = 0.22;
      group.add(top);
      LANDMARKS[id](top, ticks);
      world.add(group);
      groups[id] = group;

      // Each landmark pops up in turn, then bobs gently while it is selected
      ticks.push((time) => {
        const k = reducedMotion.matches
          ? 1
          : Math.min(1, Math.max(0, (time - 0.25 - i * 0.16) / 0.9));
        const e = k - 1;
        top.scale.setScalar(Math.max(0.001, 1 + 2.4 * e * e * e + 1.4 * e * e));
        top.position.y = 0.22 + (selected === id ? 0.09 + 0.09 * Math.sin(time * 2.2) : 0);
      });

      const between = angle + Math.PI / 6;
      [
        [8.6, 0, 1],
        [7.7, 0.1, 0.75],
        [8.5, -0.13, 0.8],
      ].forEach(([r, offset, size], n) =>
        tree(
          world,
          r * Math.sin(between + offset),
          r * Math.cos(between + offset),
          size,
          n % 2 ? 0x9ed2b3 : 0xb4dec3,
        ),
      );
    });
  }

  function addSky(): void {
    const items: {
      group: T.Group;
      angle: number;
      radius: number;
      height: number;
      speed: number;
    }[] = [];
    for (let i = 0; i < 5; i++) {
      const cloud = new T.Group();
      [
        [0, 0, 0.62],
        [0.66, -0.1, 0.46],
        [-0.64, -0.1, 0.44],
        [0.12, 0.3, 0.44],
      ].forEach(([x, y, r]) => {
        const puff = ball(r, WHITE, x, y, 0, cloud);
        puff.castShadow = puff.receiveShadow = false;
      });
      items.push({
        group: cloud,
        angle: i * 1.2566,
        radius: 9 + (i % 3) * 1.1,
        height: 4.7 + (i % 3) * 0.45,
        speed: 0.05 + (i % 2) * 0.03,
      });
    }

    const balloon = new T.Group();
    ball(0.95, 0xf5b3ca, 0, 0, 0, balloon).scale.y = 1.12;
    mesh(new T.TorusGeometry(0.96, 0.07, 8, 40), WHITE, 0, 0, 0, balloon).rotation.x = Math.PI / 2;
    box(0.42, 0.34, 0.42, 0xcbaa93, 0, -1.85, 0, balloon);
    for (const x of [-0.2, 0.2]) {
      for (const z of [-0.2, 0.2]) {
        rod(
          new T.Vector3(x * 2.4, -0.85, z * 2.4),
          new T.Vector3(x, -1.5, z),
          0.018,
          0x7a6ba8,
          balloon,
        );
      }
    }
    items.push({ group: balloon, angle: 2.6, radius: 9.6, height: 5, speed: -0.07 });
    items.forEach((item) => world.add(item.group));

    // The sky lifts out of the way when the camera moves in close
    let lift = 0;
    ticks.push((time) => {
      lift += ((selected ? 9 : 0) - lift) * 0.05;
      items.forEach((item, i) => {
        const a = item.angle + time * item.speed;
        item.group.position.set(
          item.radius * Math.sin(a),
          item.height + lift + 0.18 * Math.sin(time * 0.7 + i),
          item.radius * Math.cos(a),
        );
      });
    });
  }

  // ---------- Camera and animation loop ----------

  const current: View = { ...HOME };
  const goal: View = { ...HOME };
  let time = 0;
  let last = 0;
  let frameId = 0;
  let visible = true;
  let destroyed = false;
  let frames = 0;
  let spent = 0;
  let drag: { x: number; az: number; moved: boolean } | null = null;

  function draw(): void {
    ticks.forEach((tick) => tick(time));
    letter.rotation.y = current.az;
    camera.position.set(
      current.x + current.d * Math.sin(current.az) * Math.cos(current.el),
      current.y + current.d * Math.sin(current.el),
      current.z + current.d * Math.cos(current.az) * Math.cos(current.el),
    );
    camera.lookAt(current.x, current.y, current.z);
    renderer.render(scene, camera);
  }

  function frame(now: number): void {
    frameId = 0;
    if (destroyed) return;
    keepSmooth(now - last);
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    if (reducedMotion.matches) {
      Object.assign(current, goal);
    } else {
      time += dt;
      if (!selected && !drag) goal.az += dt * 0.09;
      const ease = 1 - Math.exp(-dt * 4);
      for (const key of Object.keys(goal) as (keyof View)[]) {
        current[key] += (goal[key] - current[key]) * ease;
      }
    }
    draw();
    if (visible && !reducedMotion.matches) frameId = requestAnimationFrame(frame);
  }

  /** Every 45 frames, lowers the sharpness a step if drawing is slower than 30 a second. */
  function keepSmooth(ms: number): void {
    if (ms <= 0 || ms > 1000) return;
    spent += ms;
    if (++frames < 45) return;
    const slow = spent / frames > 34;
    frames = spent = 0;
    if (!slow || sharpness <= 0.75) return;
    sharpness = Math.max(0.75, Math.min(sharpness, devicePixelRatio || 1) - 0.35);
    resize();
  }

  function wake(): void {
    if (frameId || destroyed) return;
    last = performance.now();
    frameId = requestAnimationFrame(frame);
  }

  function resize(): void {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(sharpness, devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Widen the lens on narrow screens so the whole island stays in view
    camera.fov =
      w / h < 1.12
        ? (2 * Math.atan((Math.tan((13 * Math.PI) / 180) * 1.12 * h) / w) * 180) / Math.PI
        : 26;
    camera.updateProjectionMatrix();
    wake();
  }

  function select(id: ProjectId | null): void {
    selected = id;
    if (id) {
      const { position, userData } = groups[id];
      const turn = 2 * Math.PI;
      const nearest =
        Math.round((current.az - userData['angle']) / turn) * turn + userData['angle'];
      Object.assign(goal, {
        az: nearest + 0.32,
        el: 0.4,
        d: 18,
        x: position.x * 0.93,
        y: 2,
        z: position.z * 0.93,
      });
    } else {
      Object.assign(goal, { ...HOME, az: current.az });
    }
    wake();
  }

  // ---------- Pointer: drag to turn, click a landmark to visit ----------

  const ray = new T.Raycaster();

  function landmarkAt(e: PointerEvent): ProjectId | null {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - b.left) / b.width) * 2 - 1,
        1 - ((e.clientY - b.top) / b.height) * 2,
      ),
      camera,
    );
    let node: T.Object3D | null =
      ray.intersectObjects(Object.values(groups), true)[0]?.object ?? null;
    while (node && !node.userData['id']) node = node.parent;
    return node ? (node.userData['id'] as ProjectId) : null;
  }

  const onDown = (e: PointerEvent) => {
    drag = { x: e.clientX, az: goal.az, moved: false };
  };
  const onMove = (e: PointerEvent) => {
    if (drag) {
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) drag.moved = true;
      if (drag.moved) {
        goal.az = drag.az - dx * 0.007;
        wake();
      }
    } else if (e.pointerType === 'mouse' && e.target === canvas) {
      canvas.style.cursor = landmarkAt(e) ? 'pointer' : 'grab';
    }
  };
  const onUp = (e: PointerEvent) => {
    if (drag && !drag.moved && e.type === 'pointerup') {
      const id = landmarkAt(e);
      if (id) onPick(id);
    }
    drag = null;
  };

  canvas.addEventListener('pointerdown', onDown);
  addEventListener('pointermove', onMove);
  addEventListener('pointerup', onUp);
  addEventListener('pointercancel', onUp);
  const resizer = new ResizeObserver(resize);
  resizer.observe(canvas);
  // Stop drawing while the city is off screen, to save battery
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  watcher.observe(canvas);
  reducedMotion.addEventListener('change', wake);
  resize();

  return {
    select,
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frameId);
      resizer.disconnect();
      watcher.disconnect();
      reducedMotion.removeEventListener('change', wake);
      canvas.removeEventListener('pointerdown', onDown);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerup', onUp);
      removeEventListener('pointercancel', onUp);
      renderer.dispose();
    },
  };
}

function addLights(scene: T.Scene, shadowSize: number): void {
  scene.add(new T.HemisphereLight(0xffffff, 0xf3d9e8, 1.9));
  const sun = new T.DirectionalLight(0xffebda, 2);
  sun.position.set(9, 17, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(sun.shadow.camera, {
    left: -12,
    right: 12,
    top: 12,
    bottom: -12,
    near: 1,
    far: 50,
  });
  sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);
}

/** The round island, its pastel layers and the ring road. */
function addIsland(world: T.Group): void {
  cyl(9.6, 9.6, 0.4, 0xf1f5ea, 0, -0.4, 0, world, 96);
  cyl(9.95, 9.95, 0.4, 0xffb994, 0, -0.8, 0, world, 96);
  cyl(10.3, 10.3, 0.4, 0xf5b3ca, 0, -1.2, 0, world, 96);
  cyl(10.65, 10.65, 0.4, 0x978de3, 0, -1.6, 0, world, 96);

  const road = mesh(new T.RingGeometry(2.75, 3.75, 96), 0xcbc4e0, 0, 0.015, 0, world);
  road.rotation.x = -Math.PI / 2;
  road.castShadow = false;
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    const dash = box(0.06, 0.012, 0.3, WHITE, 3.25 * Math.sin(a), 0.015, 3.25 * Math.cos(a), world);
    dash.rotation.y = a + Math.PI / 2;
    dash.castShadow = false;
  }
}

/** The V in the middle, which always faces the visitor. */
function addLetter(world: T.Group): T.Mesh {
  cyl(1.9, 2.05, 0.3, WHITE, 0, 0, 0, world, 64);
  const outline = [
    [-1.5, 3.6],
    [-0.75, 3.6],
    [0, 1.15],
    [0.75, 3.6],
    [1.5, 3.6],
    [0.42, 0],
    [-0.42, 0],
  ];
  const shape = new T.Shape(outline.map(([x, y]) => new T.Vector2(x, y)));
  const geometry = new T.ExtrudeGeometry(shape, { depth: 0.7, bevelEnabled: false });
  geometry.translate(0, 0, -0.35);
  return mesh(geometry, 0x978de3, 0, 0.3, 0, world);
}

function addCars(world: T.Group, ticks: ((time: number) => void)[]): void {
  [0xef9ab2, 0xf9dc92, 0x9ad3b4].forEach((colour, i) => {
    const vehicle = car(world, colour);
    vehicle.scale.setScalar(1.15);
    const direction = i % 2 ? 1 : -1;
    const radius = direction > 0 ? 3.5 : 3;
    ticks.push((time) => {
      const a = i * 2.1 + direction * time * 0.28;
      vehicle.position.set(radius * Math.sin(a), 0.02, radius * Math.cos(a));
      vehicle.rotation.y = a + (direction * Math.PI) / 2;
    });
  });
}

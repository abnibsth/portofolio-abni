import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShadowMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

import { buildModel, type ChessPiece } from "./chess-pieces";

export type PieceTheme = "light" | "dark";

/**
 * Hubungan bidak dengan scroll:
 * - "leave": utuh sejak awal, buyar saat halaman digulir melewatinya (hero).
 * - "build": dirakit dari alas ke puncak seiring section-nya masuk layar.
 */
export type ScrollMode = "leave" | "build";

export type PieceScene = {
  setTheme: (theme: PieceTheme) => void;
  /** Pecahkan bidak; kubusnya lalu merakit diri lagi. */
  burst: () => void;
  dispose: () => void;
};

/* Pegas tiap kubus, dihitung per langkah 1/60 detik. */
const STEP = 1 / 60;
const STIFFNESS = 0.045;
const DAMPING = 0.84;

const CURSOR_RADIUS = 5.5;
const CURSOR_FORCE = 0.5;
const REST_YAW = 0.38;

/** Warna kubus dan cahaya per tema; hanya hitam, putih, dan abu di antaranya. */
const palette = {
  light: { cube: "#1b1b1a", key: 13, fill: 4.5, rim: 18, shadow: 0.2 },
  dark: { cube: "#e9e7e0", key: 3.8, fill: 0.25, rim: 1.6, shadow: 0.5 },
} as const;

/**
 * Garis sambungan antar kubus, digambar sebagai tekstur. Kalau kubusnya yang
 * dikecilkan, celahnya tembus pandang karena bidak ini berongga.
 */
function createSeamTexture(anisotropy: number): CanvasTexture {
  const size = 64;
  const image = document.createElement("canvas");
  image.width = image.height = size;
  const context = image.getContext("2d");
  if (context) {
    context.fillStyle = "#4a4a4a";
    context.fillRect(0, 0, size, size);
    context.fillStyle = "#ffffff";
    context.fillRect(3, 3, size - 6, size - 6);
  }
  const texture = new CanvasTexture(image);
  texture.anisotropy = Math.min(4, anisotropy);
  return texture;
}

export function createPieceScene(
  canvas: HTMLCanvasElement,
  {
    piece: name,
    scroll,
    theme,
    still,
  }: {
    piece: ChessPiece | "lineup";
    scroll: ScrollMode;
    theme: PieceTheme;
    still: boolean;
  },
): PieceScene {
  const model = buildModel(name);
  const isLineup = model.spacing !== undefined;
  const restYaw = isLineup ? 0 : REST_YAW;
  const section = canvas.closest("section") ?? canvas;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 1, 400);
  const piece = new Group();
  scene.add(piece);

  /* --- Kubus ------------------------------------------------------------- */
  const home = model.cubes;
  const count = home.length / 3;
  const position = new Float32Array(home);
  const velocity = new Float32Array(home.length);
  const scatter = new Float32Array(home.length);
  const scale = new Float32Array(count).fill(still ? 1 : 0);

  const geometry = new BoxGeometry(model.cubeSize, model.cubeSize, model.cubeSize);
  const seam = createSeamTexture(renderer.capabilities.getMaxAnisotropy());
  const material = new MeshStandardMaterial({
    map: seam,
    roughness: 0.42,
    metalness: 0.05,
  });
  const cubes = new InstancedMesh(geometry, material, count);
  cubes.instanceMatrix.setUsage(DynamicDrawUsage);
  cubes.castShadow = true;
  cubes.receiveShadow = true;
  // Kubus bisa terbang jauh dari kotak batas awalnya.
  cubes.frustumCulled = false;
  piece.add(cubes);

  const shade = new Color();
  for (let i = 0; i < count; i++) {
    const k = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const reach = 8 + Math.random() * 22;
    scatter[k] = Math.cos(angle) * reach;
    scatter[k + 1] = 6 + Math.random() * 30;
    scatter[k + 2] = Math.sin(angle) * reach;
    if (!still) {
      position[k] += scatter[k] * 0.8;
      position[k + 1] += scatter[k + 1] * 0.5;
      position[k + 2] += scatter[k + 2] * 0.8;
    }
    // Beda terang tipis antar kubus supaya permukaannya tidak rata seperti plastik.
    cubes.setColorAt(i, shade.setScalar(0.82 + Math.random() * 0.18));
  }

  /* --- Cahaya dan bayangan ---------------------------------------------- */
  const key = new DirectionalLight("#ffffff");
  key.position.set(-26, 44, 28);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(isLineup ? 2048 : 1024);
  const shadowReach = Math.max(30, model.width / 2 + 12);
  Object.assign(key.shadow.camera, {
    left: -shadowReach,
    right: shadowReach,
    top: 30,
    bottom: -30,
    near: 1,
    far: 100 + shadowReach,
  });
  key.shadow.normalBias = 0.12;
  const rim = new DirectionalLight("#ffffff");
  rim.position.set(34, 18, -26);
  const fill = new AmbientLight("#ffffff");
  scene.add(key, rim, fill);

  const floorMaterial = new ShadowMaterial();
  const floorGeometry = new PlaneGeometry(model.width * 5, 160);
  const floor = new Mesh(floorGeometry, floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -model.height / 2 - 0.5;
  floor.receiveShadow = true;
  scene.add(floor);

  /* --- State interaksi --------------------------------------------------- */
  const pointer = new Vector2(9, 9);
  const raycaster = new Raycaster();
  const toLocal = new Matrix4();
  let pointerOver = false;
  let yaw = restYaw;
  let pitch = 0;
  let targetYaw = restYaw;
  let targetPitch = 0;
  /** 0–1: seberapa jauh bidak sudah dirakit, dan seberapa jauh sudah buyar. */
  let built = scroll === "build" ? 0 : 1;
  let scrollOut = 0;
  let turn = 0;
  let elapsed = 0;

  function writeMatrices() {
    const m = cubes.instanceMatrix.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const o = i * 16;
      m[o] = m[o + 5] = m[o + 10] = scale[i];
      m[o + 12] = position[i * 3];
      m[o + 13] = position[i * 3 + 1];
      m[o + 14] = position[i * 3 + 2];
      m[o + 15] = 1;
    }
    cubes.instanceMatrix.needsUpdate = true;
  }

  function simulate() {
    elapsed += STEP;
    yaw += (targetYaw + turn + Math.sin(elapsed * 0.6) * (isLineup ? 0.03 : 0.14) - yaw) * 0.05;
    pitch += (targetPitch - pitch) * 0.05;
    piece.rotation.set(pitch, yaw, 0);
    piece.updateMatrixWorld();

    // Sinar kursor dibawa ke ruang lokal bidak, jadi jarak tiap kubus ke
    // kursor bisa dihitung langsung tanpa raycast per kubus.
    raycaster.setFromCamera(pointer, camera);
    const { origin, direction } = raycaster.ray.applyMatrix4(
      toLocal.copy(piece.matrixWorld).invert(),
    );

    for (let i = 0; i < count; i++) {
      // Kubus menyusul dari alas ke puncak: menurut waktu di hero, menurut
      // posisi scroll di section lain.
      const level = home[i * 3 + 1] / model.height + 0.5;
      if (scroll === "leave" && elapsed < level) continue;
      const placed = Math.min(1, Math.max(0, (built * 1.5 - level) / 0.35));
      const loose = (1 - placed) * (1 - placed) + scrollOut;
      scale[i] += ((placed > 0 ? 1 : 0) - scale[i]) * 0.12;

      const k = i * 3;
      if (pointerOver) {
        const px = position[k] - origin.x;
        const py = position[k + 1] - origin.y;
        const pz = position[k + 2] - origin.z;
        const along = px * direction.x + py * direction.y + pz * direction.z;
        const ax = px - direction.x * along;
        const ay = py - direction.y * along;
        const az = pz - direction.z * along;
        const distance = Math.hypot(ax, ay, az) || 0.001;
        if (distance < CURSOR_RADIUS) {
          const push = ((1 - distance / CURSOR_RADIUS) * CURSOR_FORCE) / distance;
          velocity[k] += ax * push;
          velocity[k + 1] += ay * push;
          velocity[k + 2] += az * push;
        }
      }
      // Barisan melompat bergiliran dari kiri ke kanan, seperti gelombang.
      let hop = 0;
      if (model.spacing && placed === 1) {
        const order = Math.round((home[k] + model.width / 2) / model.spacing - 0.5);
        const beat = (elapsed - order * 0.22) % 6;
        if (beat > 0 && beat < 0.7) hop = Math.sin((beat / 0.7) * Math.PI) * 5;
      }
      for (let axis = k; axis < k + 3; axis++) {
        const lift = axis === k + 1 ? hop : 0;
        const goal = home[axis] + scatter[axis] * loose + lift;
        velocity[axis] =
          (velocity[axis] + (goal - position[axis]) * STIFFNESS) * DAMPING;
        position[axis] += velocity[axis];
      }
    }
  }

  function draw() {
    writeMatrices();
    renderer.render(scene, camera);
  }

  /* --- Loop: hanya hidup saat hero terlihat ------------------------------ */
  let frame = 0;
  let last = 0;
  let debt = 0;
  let inView = false;

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    // Langkah tetap: layar 120 Hz dan 60 Hz bergerak dengan kecepatan sama.
    debt = Math.min(debt + (now - last) / 1000, STEP * 3);
    last = now;
    if (debt < STEP) return;
    while (debt >= STEP) {
      simulate();
      debt -= STEP;
    }
    draw();
  }

  function syncLoop() {
    const shouldRun = inView && !document.hidden && !still;
    if (shouldRun && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Sisakan ruang di sekeliling bidak untuk kubus yang beterbangan.
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const distance = Math.max(
      (model.height * 1.62) / 2 / half,
      (model.width * 1.45) / 2 / (half * camera.aspect),
    );
    camera.position.set(0, distance * 0.05, distance);
    camera.lookAt(0, -0.5, 0);
    camera.updateProjectionMatrix();
    if (!frame) draw();
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((event.clientY - rect.top) / rect.height) * 2,
    );
    pointerOver = Math.abs(pointer.x) < 1 && Math.abs(pointer.y) < 1;
    targetYaw = restYaw + Math.max(-1.6, Math.min(1.6, pointer.x)) * (isLineup ? 0.06 : 0.32);
    targetPitch = Math.max(-1, Math.min(1, -pointer.y)) * 0.12;
  }

  function onPointerLeave() {
    pointerOver = false;
    targetYaw = restYaw;
    targetPitch = 0;
  }

  function onScroll() {
    if (isLineup) {
      // Barisan ada di ujung halaman, jadi patokannya posisi kanvas sendiri.
      const view = window.innerHeight;
      const { top } = canvas.getBoundingClientRect();
      built = Math.min(1, Math.max(0, (view * 0.95 - top) / (view * 0.55)));
      return;
    }
    if (scroll === "build") {
      const view = window.innerHeight;
      const { top, bottom } = section.getBoundingClientRect();
      built = Math.min(1, Math.max(0, (view * 0.7 - top) / (view * 0.6)));
      const leaving = Math.min(1, Math.max(0, (view * 0.5 - bottom) / (view * 0.4)));
      scrollOut = leaving * leaving;
      turn = ((view - top) / view) * 0.9;
      return;
    }
    // 0 selama bidak masih utuh di layar, 1 saat hampir lewat di atas.
    const { top, height } = canvas.getBoundingClientRect();
    const passed = Math.min(1, Math.max(0, (-top - height * 0.12) / (height * 0.6)));
    scrollOut = passed * passed;
  }

  const viewObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncLoop();
  });
  const sizeObserver = new ResizeObserver(resize);

  function setTheme(next: PieceTheme) {
    const tone = palette[next];
    material.color.set(tone.cube);
    key.intensity = tone.key;
    fill.intensity = tone.fill;
    rim.intensity = tone.rim;
    floorMaterial.opacity = tone.shadow;
    if (!frame) draw();
  }

  piece.rotation.y = restYaw;
  setTheme(theme);
  resize();
  viewObserver.observe(canvas);
  sizeObserver.observe(canvas);
  if (!still) {
    onScroll();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", syncLoop);
  }

  return {
    setTheme,
    burst() {
      if (still) return;
      for (let i = 0; i < velocity.length; i++) {
        velocity[i] += scatter[i] * (0.09 + Math.random() * 0.07);
      }
    },
    dispose() {
      cancelAnimationFrame(frame);
      viewObserver.disconnect();
      sizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", syncLoop);
      cubes.dispose();
      geometry.dispose();
      seam.dispose();
      material.dispose();
      floorGeometry.dispose();
      floorMaterial.dispose();
      renderer.dispose();
    },
  };
}

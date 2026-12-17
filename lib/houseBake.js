import * as THREE from "three";
import { buildHouse, ft, updateDoors, openAway } from "./house/build";

// Builds the whole floor plan in 3D once, then bakes a sharp 360° view from any
// standing spot. Showing the baked view (not the live 3D model) keeps the lens smooth.
// Doors stay live in the 3D model: tap one and it swings/folds open, re-baked frame by frame.

const EYE = 5; // feet above the floor (≈1.5 m, tablet height)
const OUTSIDE_GROUND = -1.2; // outside ground is lower than the house floor (feet)

let cache = null; // { plan, scene, doors }

function isInside(plan, x, z) {
  return (plan.inside || []).some(([x0, z0, x1, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1);
}

// [plan, elevation, level] for every floor, ground first
export function floorsOf(plan) {
  const out = [];
  for (let p = plan, level = 0; p; p = p.upper, level++) out.push([p, p.elevation || 0, level]);
  return out;
}

export function eyePosition(plan, spot) {
  if (spot.floor) {
    const f = floorsOf(plan).find(([, , level]) => level === spot.floor);
    if (f) return new THREE.Vector3(ft(spot.x), ft(f[1] + EYE), ft(spot.z));
  }
  const floorY = isInside(plan, spot.x, spot.z) ? 0 : OUTSIDE_GROUND;
  return new THREE.Vector3(ft(spot.x), ft(floorY + EYE), ft(spot.z));
}

function getHouse(renderer, plan) {
  if (cache && cache.plan === plan) return cache;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcfe3f3); // daylight sky seen through windows and the cut-out
  const { root, doors } = buildHouse(renderer, plan);
  // first floor: built from its own plan and lifted onto the ground floor
  for (const [fp, elevation, level] of floorsOf(plan)) {
    if (level === 0) continue;
    const up = buildHouse(renderer, fp);
    const extra = [];
    up.root.traverse((o) => { if (o.isLight) extra.push(o); });
    extra.forEach((o) => o.parent.remove(o)); // the ground floor's lights already cover the scene
    up.root.position.y = ft(elevation);
    root.add(up.root);
    doors.push(...up.doors);
  }
  root.traverse((o) => {
    if (!o.isMesh) return;
    const transparent = o.material.transparent || o.material.isMeshBasicMaterial;
    o.castShadow = !transparent;
    o.receiveShadow = !o.material.isMeshBasicMaterial;
  });
  scene.add(root);
  // the builder's base lights are tuned for walking; tone them down for the baked, lit look
  root.traverse((o) => {
    if (o.isHemisphereLight) o.intensity = 0.55;
    else if (o.isDirectionalLight) o.intensity = 0.4;
  });

  // Daylight with soft shadows
  const sun = new THREE.DirectionalLight(0xfff1de, 2.0);
  sun.position.set(ft(-10), ft(40), ft(-6));
  sun.target.position.set(ft(18), 0, ft(20));
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 60 });
  sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target);

  // Warm ceiling lights in every room, on both floors
  for (const [fp, base, level] of floorsOf(plan)) {
    for (const [x, z] of fp.lights || []) {
      const top = base + (fp.height || 10);
      const l = new THREE.PointLight(0xffe2be, 4, 7, 1.7);
      l.position.set(ft(x), ft(top - 0.8), ft(z));
      l.shadow.mapSize.set(512, 512);
      l.shadow.bias = -0.002;
      l.userData.plan = [x, z];
      l.userData.floor = level;
      scene.add(l);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(ft(0.25), 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff1dc).multiplyScalar(4) }));
      disc.rotation.x = Math.PI / 2;
      disc.position.set(ft(x), ft(top - 0.02), ft(z));
      scene.add(disc);
    }
  }
  cache = { plan, scene, doors };
  return cache;
}

// size: cube face size (smaller = faster, used while a door is moving)
export function bakeSpot(renderer, plan, spot, { size = 2048, shadows = true } = {}) {
  const { scene } = getHouse(renderer, plan);
  const s = Math.min(size, renderer.capabilities.maxCubemapSize || 2048);
  const rt = new THREE.WebGLCubeRenderTarget(s, {
    type: THREE.HalfFloatType,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
  });
  const prev = renderer.shadowMap.enabled;
  renderer.shadowMap.enabled = shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // soft shadows only from the lights near this spot (keeps the bake fast on phones)
  scene.traverse((o) => {
    if (o.isPointLight && o.userData.plan) {
      const [x, z] = o.userData.plan;
      o.castShadow = (o.userData.floor || 0) === (spot.floor || 0) && Math.hypot(x - spot.x, z - spot.z) < 9;
    }
  });
  const cam = new THREE.CubeCamera(0.05, 200, rt);
  cam.position.copy(eyePosition(plan, spot));
  scene.add(cam);
  cam.update(renderer, scene);
  scene.remove(cam);
  renderer.shadowMap.enabled = prev;
  rt.texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return rt.texture;
}

// Which door (if any) is first in line along a direction from the spot (direction in house space)
const ray = new THREE.Raycaster();
export function pickDoor(renderer, plan, spot, dir) {
  const { scene } = getHouse(renderer, plan);
  scene.updateMatrixWorld(true);
  ray.set(eyePosition(plan, spot), dir.clone().normalize());
  ray.far = 30;
  for (const hit of ray.intersectObjects(scene.children, true)) {
    const ref = hit.object.userData.ref;
    if (ref) return ref;
    const m = hit.object.material;
    if (m && (m.transparent || m.isMeshBasicMaterial)) continue; // see through glass and lights
    return null; // a wall or furniture is in the way
  }
  return null;
}

export function isOpen(door) {
  return door.partners.some((d) => (d.type === "fold" ? d.target > 0.5 : Math.abs(d.target) > 0.1));
}

// Start opening (away from the viewer) or closing a door. Returns true if it is now opening.
export function toggleDoorAt(plan, spot, door) {
  const opening = !isOpen(door);
  if (opening) openAway(door, eyePosition(plan, spot));
  else door.partners.forEach((d) => { d.target = 0; });
  return opening;
}

// Advance door animations; returns true while anything is still moving
export function stepDoors(dt) {
  if (!cache) return false;
  updateDoors(cache.doors, dt);
  return cache.doors.some((d) =>
    d.type === "fold" ? Math.abs(d.t - d.target) > 0.01 : Math.abs(d.angle - d.target) > 0.01);
}

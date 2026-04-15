import * as THREE from 'https://unpkg.com/three@0.180.0/build/three.module.js';

/*
  =========================================
  TESTA HÄR - ändra värden och ladda om
  =========================================
*/

const settings = {
  // SCEN
  backgroundColor: 0x20252f,

  // KAMERA
  cameraFov: 75,
  cameraNear: 0.1,
  cameraFar: 100,
  cameraX: 4,
  cameraY: 3,
  cameraZ: 8,

  // LJUS
  ambientLightIntensity: 0.5,
  directionalLightIntensity: 2.0,
  directionalLightX: 5,
  directionalLightY: 8,
  directionalLightZ: 5,
  pointLightIntensity: 20,
  pointLightDistance: 30,
  pointLightX: -4,
  pointLightY: 3,
  pointLightZ: 2,

  // GOLV
  floorColor: 0x808080,

  // MATERIAL
  objectColor: 0x44aa88,
  metalness: 0.2,
  roughness: 0.3,

  // VILKET OBJEKT SOM VISAS
  objectType: "box", // "box", "sphere", "torusKnot"

  // ANIMATION
  rotateX: 0.01,
  rotateY: 0.015,
};

/*
  =========================================
  GRUND
  =========================================
*/

const scene = new THREE.Scene();
scene.background = new THREE.Color(settings.backgroundColor);

const camera = new THREE.PerspectiveCamera(
  settings.cameraFov,
  window.innerWidth / window.innerHeight,
  settings.cameraNear,
  settings.cameraFar
);

camera.position.set(settings.cameraX, settings.cameraY, settings.cameraZ);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

/*
  =========================================
  HJÄLPARE
  =========================================
*/

const axesHelper = new THREE.AxesHelper(4);
scene.add(axesHelper);

const gridHelper = new THREE.GridHelper(20, 20);
scene.add(gridHelper);

/*
  =========================================
  GOLV
  =========================================
*/

const floorGeometry = new THREE.PlaneGeometry(20, 20);
const floorMaterial = new THREE.MeshStandardMaterial({
  color: settings.floorColor,
  side: THREE.DoubleSide,
  roughness: 0.9,
  metalness: 0.0,
});

const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = Math.PI / 2;
scene.add(floor);

/*
  =========================================
  LJUS
  =========================================
*/

// AmbientLight = jämnt ljus överallt
const ambientLight = new THREE.AmbientLight(
  0xffffff,
  settings.ambientLightIntensity
);
scene.add(ambientLight);

// DirectionalLight = ljus från ett håll, som solen
const directionalLight = new THREE.DirectionalLight(
  0xffffff,
  settings.directionalLightIntensity
);
directionalLight.position.set(
  settings.directionalLightX,
  settings.directionalLightY,
  settings.directionalLightZ
);
scene.add(directionalLight);

// PointLight = ljus från en punkt, som en glödlampa
const pointLight = new THREE.PointLight(
  0xff8844,
  settings.pointLightIntensity,
  settings.pointLightDistance
);
pointLight.position.set(
  settings.pointLightX,
  settings.pointLightY,
  settings.pointLightZ
);
scene.add(pointLight);

// Små hjälpare så du ser var ljuset finns
const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 1);
scene.add(directionalLightHelper);

const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.3);
scene.add(pointLightHelper);

/*
  =========================================
  MATERIAL
  =========================================
*/

const material = new THREE.MeshStandardMaterial({
  color: settings.objectColor,
  metalness: settings.metalness,
  roughness: settings.roughness,
});

/*
  =========================================
  OLIKA OBJEKT
  =========================================
*/

function createObject(type) {
  let geometry;

  if (type === "box") {
    geometry = new THREE.BoxGeometry(2, 2, 2);
  } else if (type === "sphere") {
    geometry = new THREE.SphereGeometry(1.4, 32, 32);
  } else if (type === "torusKnot") {
    geometry = new THREE.TorusKnotGeometry(1, 0.35, 100, 16);
  } else {
    geometry = new THREE.BoxGeometry(2, 2, 2);
  }

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = 1.5;
  return mesh;
}

let currentObject = createObject(settings.objectType);
scene.add(currentObject);

/*
  =========================================
  BYTE AV OBJEKT MED TANGENTER
  =========================================
*/

window.addEventListener("keydown", (event) => {
  if (event.key === "1") {
    scene.remove(currentObject);
    currentObject.geometry.dispose();
    currentObject = createObject("box");
    scene.add(currentObject);
  }

  if (event.key === "2") {
    scene.remove(currentObject);
    currentObject.geometry.dispose();
    currentObject = createObject("sphere");
    scene.add(currentObject);
  }

  if (event.key === "3") {
    scene.remove(currentObject);
    currentObject.geometry.dispose();
    currentObject = createObject("torusKnot");
    scene.add(currentObject);
  }
});

/*
  =========================================
  RESIZE
  =========================================
*/

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

/*
  =========================================
  ANIMATION
  =========================================
*/

function animate() {
  requestAnimationFrame(animate);

  currentObject.rotation.x += settings.rotateX;
  currentObject.rotation.y += settings.rotateY;

  renderer.render(scene, camera);
}

animate();
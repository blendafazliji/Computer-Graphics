import * as THREE from 'three';
import GUI from 'lil-gui';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 5, 9);

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const control = new OrbitControls(camera, renderer.domElement);

const ground= new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({ color: 0x453e3e, side: THREE.DoubleSide })
);

ground.receiveShadow = true;
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(1.3, 48, 32),
  new THREE.MeshStandardMaterial({ color: 0xbb4d4d, roughness: 0.35 })
);
sphere.castShadow = true;
sphere.position.set(-3, 1.3, 0);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2,2,2),
  new THREE.MeshStandardMaterial({ color: 0x60382f, roughness: 0.5 })
);
cube.castShadow = true;
cube.position.set(0, 1.3, 1);

const torus = new THREE.Mesh(
  new THREE.TorusKnotGeometry(0.8, 0.3, 120, 16),
  new THREE.MeshStandardMaterial({ color: 0xe9e14b, roughness: 0.4 })
);
torus.castShadow = true;
torus.position.set(3, 1.5, 0);

scene.add(sphere, cube, torus);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);

directionalLight.position.set(6, 9, 5);
directionalLight.castShadow = true;
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0xff0000, 7);
pointLight.position.set(-4, 2, 2  );
scene.add(pointLight);

const pointerHelper = new THREE.Mesh(
  new THREE.SphereGeometry(0.15, 16, 8),
  new THREE.MeshStandardMaterial({ color: 0xff8844 })
);
scene.add(pointerHelper);

const spot= new THREE.SpotLight(0x0000ff, 100);
spot.position.set(-6, 8, -4);
spot.castShadow = true;
scene.add(spot);

const cameraHelper = new THREE.CameraHelper(spot.shadow.camera);
scene.add(cameraHelper);

const geo = new THREE.SphereGeometry(1, 24, 16);

const flatSphere = new THREE.Mesh(
  geo,
  new THREE.MeshStandardMaterial({ color: 0x3ecf8e, specular: 0xffffff, shininess: 60, flatShading: true })
);
flatSphere.castShadow = true;
flatSphere.position.set(-3, 1, 4);

const lambertSphere = new THREE.Mesh(
  geo,
  new THREE.MeshLambertMaterial({ color: 0x3ecf8e })
);

lambertSphere.castShadow = true;
lambertSphere.position.set(0, 1, 4);

const phongSphere = new THREE.Mesh(
  geo,
  new THREE.MeshPhongMaterial({ color: 0x3ecf8e, specular: 0xffffff, shininess: 60 })
);

phongSphere.castShadow = true;
phongSphere.position.set(3, 1, 4);

scene.add(flatSphere, lambertSphere, phongSphere);

//TODO: add a lil-gui panel for controling lights
const gui = new GUI();

function addLight(light, name, max) {
  const folder = gui.addFolder(name);
  folder.addColor(light, 'color');
  folder.add(light, 'intensity', 0, max);
}

addLight(ambientLight, 'Ambient Light', 3);
addLight(directionalLight, 'Directional Light', 10);
addLight(pointLight, 'Point Light', 50);
addLight(spot, 'Spot Light', 300);

function animate(){
  requestAnimationFrame(animate);
  control.update();
  pointerHelper.position.copy(pointLight.position);
  renderer.render(scene, camera);
}

animate();

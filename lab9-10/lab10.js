import * as THREE from 'three';
import GUI from 'lil-gui';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();

const width = window.innerWidth/2;
const camera = new THREE.PerspectiveCamera(75, width / window.innerHeight, 0.1, 100);

camera.position.set(7, 6, 10);

// THREE.ColorManagement.enabled = false;

document.body.style.margin = 0;
document.body.style.display = 'flex';

const renderersRGB = new THREE.WebGLRenderer({antialias: true});
renderersRGB.setSize(width, window.innerHeight);
renderersRGB.shadowMap.enabled = true;
renderersRGB.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderersRGB.domElement);

const linearRenderer = new THREE.WebGLRenderer({antialias: true});
linearRenderer.setSize(width, window.innerHeight);
linearRenderer.shadowMap.enabled = true;
linearRenderer.outputColorSpace = THREE.LinearSRGBColorSpace;
document.body.appendChild(linearRenderer.domElement);

renderersRGB.toneMapping= THREE.ReinhardToneMapping;
renderersRGB.toneMappingExposure= 5;

linearRenderer.toneMapping= THREE.ACESFilmicToneMapping;
linearRenderer.toneMappingExposure= 5;

const control = new OrbitControls(camera, renderersRGB.domElement);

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

// const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
// scene.add(ambientLight);

// const directionalLight = new THREE.DirectionalLight(0xffffff, 2);

// directionalLight.position.set(6, 9, 5);
// directionalLight.castShadow = true;
// scene.add(directionalLight);

// const pointLight = new THREE.PointLight(0xff0000, 7);
// pointLight.position.set(-4, 2, 2  );
// scene.add(pointLight);

// const pointerHelper = new THREE.Mesh(
//   new THREE.SphereGeometry(0.15, 16, 8),
//   new THREE.MeshStandardMaterial({ color: 0xff8844 })
// );
// scene.add(pointerHelper);

// const spot= new THREE.SpotLight(0x0000ff, 100);
// spot.position.set(-6, 8, -4);
// spot.castShadow = true;
// scene.add(spot);

// const cameraHelper = new THREE.CameraHelper(spot.shadow.camera);
// scene.add(cameraHelper);


const light1 = new THREE.PointLight(0xffffff, 30);
light1.position.set(-2, 4, 2);


const light2 = new THREE.PointLight(0xffffff, 30);
light2.position.set(2, 4, 2);
scene.add(light1, light2);

function hsvToRgb(h, s, v) {
  const c = v * s;
  const hp = h / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0, g = 0, b = 0;
    if(hp<1){r=c;g=x}  // red -> yellow
    else if(hp<2){r=x;g=c} // yellow -> green
    else if(hp<3){g=c;b=x}  // green -> cyan
    else if(hp<4){g=x;b=c}  // cyan -> blue
    else if(hp<5){r=x;b=c}  // blue -> magenta
    else {r=c; b=x;} // magenta -> red

    const m = v - c;
    return { r: r + m, g: g + m, b: b + m };
}

//TODO : add a lil-gui panel with H, S and V sliders. Use hsvToRGB to convert the values and apply them to the sphere's color
const gui = new GUI();
const hsv = { h: 0, s: 0.59, v: 0.73 }; 

function updateSphereColor() {
  const { r, g, b } = hsvToRgb(hsv.h, hsv.s, hsv.v);
  sphere.material.color.setRGB(r, g, b, THREE.SRGBColorSpace);
}

gui.add(hsv, 'h', 0, 359).onChange(updateSphereColor);
gui.add(hsv, 's', 0, 1).onChange(updateSphereColor);
gui.add(hsv, 'v', 0, 1).onChange(updateSphereColor);

updateSphereColor();

function animate(){
  requestAnimationFrame(animate);
  control.update();
//   pointerHelper.position.copy(pointLight.position);
  renderersRGB.render(scene, camera);
  linearRenderer.render(scene, camera);
}

animate();

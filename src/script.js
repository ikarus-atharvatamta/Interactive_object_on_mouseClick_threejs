import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Sets the color of the background.
renderer.setClearColor(0xfefefe);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// Sets orbit control to move the camera around.
const orbit = new OrbitControls(camera, renderer.domElement);

// Camera positioning.
camera.position.set(6, 8, 14);
// Has to be done everytime we update the camera position.
orbit.update();

// // Creates a 12 by 12 grid helper.
// const gridHelper = new THREE.GridHelper(12, 12);
// scene.add(gridHelper);

// // Creates an axes helper with an axis length of 4.
// const axesHelper = new THREE.AxesHelper(4);
// scene.add(axesHelper);

const mouse = new THREE.Vector2(); //normalised position of the cursor
const intersectionPoint = new THREE.Vector3(); // coordinates where the ray intersects the plane, specifically the location of the mouse click
const planeNormal = new THREE.Vector3(); // unit normal vector to represet direction of plane
const plane = new THREE.Plane(); // plane to be created whenever we change position of cursor
const raycaster = new THREE.Raycaster(); //emits the ray between the camera and the cursor.
const sphereGeometry = new THREE.SphereGeometry(.1);

// to update the mouse variable with normalised coordiantes of current cursor position

window.addEventListener("click", function (e) {
  mouse.x = (e.clientX / this.window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / this.window.innerHeight) * 2 + 1;
  planeNormal.copy(camera.position).normalize(); // to update plane normal
  //copy method copies coordinate of cameraposition
  // calling normalise on these coordinates generates the unit vector
  plane.setFromNormalAndCoplanarPoint(planeNormal, scene.position); //create the plane.
  raycaster.setFromCamera(mouse, camera); // create the ray
  raycaster.ray.intersectPlane(plane, intersectionPoint);

  const sphere = new THREE.Mesh(
    sphereGeometry,
    new THREE.MeshBasicMaterial({
      color: Math.random() * 0xffffff,
    })
  );
  sphere.position.copy(intersectionPoint);
  scene.add(sphere);
});

function animate() {
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

window.addEventListener("resize", function () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

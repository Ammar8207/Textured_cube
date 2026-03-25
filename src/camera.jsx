import * as THREE from "three";

export function createCamera() {

  const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  camera.position.set(1, 3, 6);
  camera.lookAt(0, 0, 0);

  return camera;
}
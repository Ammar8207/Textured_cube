import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createCamera } from "./camera";

const CubeRotate = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    let isPaused = false;

    const handleTogglePause = () => {
      isPaused = !isPaused;
      container.dataset.paused = isPaused ? "true" : "false";
    };

    container.dataset.paused = "false";
    container.addEventListener("click", handleTogglePause);
    container.addEventListener("touchstart", handleTogglePause, { passive: true });

    const getViewportSize = () => ({
      width: container.clientWidth || window.innerWidth,
      height: container.clientHeight || window.innerHeight,
    });

    const { width, height } = getViewportSize();
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xd6e1e7, 8, 20);

    const camera = createCamera();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#fff8e7";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#16212b";
    ctx.font = "700 72px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText("Syed Muhammad", canvas.width / 2, 390);

    ctx.fillText("Ammar Hashmi", canvas.width / 2, 490);

    ctx.font = "700 62px Arial";
    ctx.fillText("B23110006166", canvas.width / 2, 620);

    const textTexture = new THREE.CanvasTexture(canvas);

    const materials = [
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/right.png") }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/front.png") }),
      new THREE.MeshStandardMaterial({ map: textTexture }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/top.png") }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/back.png") }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/bottom.png") }),
    ];

    const geometry = new THREE.BoxGeometry(2.25, 2.25, 2.25);

    const cube = new THREE.Mesh(geometry, materials);
    cube.castShadow = true;

    scene.add(cube);

    const planeGeometry = new THREE.PlaneGeometry(20, 20);
    const planeMaterial = new THREE.ShadowMaterial({ opacity: 0.4 });

    const plane = new THREE.Mesh(planeGeometry, planeMaterial);

    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -2;
    plane.receiveShadow = true;

    scene.add(plane);

    const light = new THREE.DirectionalLight(0xffffff, 1.15);
    light.position.set(4, 8, 5);
    light.castShadow = true;

    scene.add(light);

    const ambientLight = new THREE.HemisphereLight(0xffffff, 0x8aa6b0, 0.68);
    scene.add(ambientLight);

    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!isPaused) {
        cube.rotation.x = elapsed * 0.36;
        cube.rotation.y = elapsed * 0.54;
        cube.position.y = Math.sin(elapsed * 1.3) * 0.16;
      }

      camera.position.x = 1.2 + Math.sin(elapsed * 0.35) * 0.32;
      camera.position.z = 6 + Math.cos(elapsed * 0.35) * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const viewport = getViewportSize();
      camera.aspect = viewport.width / viewport.height;
      camera.updateProjectionMatrix();
      renderer.setSize(viewport.width, viewport.height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("click", handleTogglePause);
      container.removeEventListener("touchstart", handleTogglePause);
      delete container.dataset.paused;
      container.removeChild(renderer.domElement);

      geometry.dispose();
      planeGeometry.dispose();
      textTexture.dispose();

      materials.forEach((material) => {
        if (material.map) {
          material.map.dispose();
        }
        material.dispose();
      });
      planeMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div className="cube-container" ref={mountRef}></div>;
};

export default CubeRotate;
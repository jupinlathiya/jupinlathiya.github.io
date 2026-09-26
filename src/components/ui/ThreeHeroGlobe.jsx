import { useEffect, useRef } from "react";
import * as THREE from "three";

function ThreeHeroGlobe() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = document.documentElement.classList.contains("dark");

    const outerGeo = new THREE.IcosahedronGeometry(2.2, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x22d3ee : 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.42 : 0.32,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    scene.add(outerMesh);

    const innerGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x8b5cf6 : 0x4f46e5,
      emissive: isDark ? 0x22d3ee : 0x2563eb,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.75,
      wireframe: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);

    const ringGroup = new THREE.Group();
    const nodeCount = 22;
    const nodeGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x67e8f9 : 0x0891b2,
    });

    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.7;
      node.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 0.8,
        Math.sin(angle) * radius
      );
      ringGroup.add(node);
    }
    scene.add(ringGroup);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x22d3ee, 2.4, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      mouseX = (x / width) * 2;
      mouseY = (y / height) * 2;
    };

    container.addEventListener("mousemove", handleMouseMove);

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();

      outerMesh.rotation.y = time * 0.14;
      outerMesh.rotation.x = time * 0.08;

      innerMesh.rotation.y = -time * 0.22;
      innerMesh.rotation.z = time * 0.12;

      ringGroup.rotation.y = time * 0.18;
      ringGroup.rotation.x = Math.sin(time * 0.45) * 0.18;

      scene.rotation.y += (mouseX * 0.45 - scene.rotation.y) * 0.05;
      scene.rotation.x += (-mouseY * 0.45 - scene.rotation.x) * 0.05;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[210px] sm:h-[400px] lg:h-[460px] flex items-center justify-center sm:animate-float">
      <div className="absolute w-40 h-40 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-cyan-400/30 via-blue-500/20 to-fuchsia-500/25 blur-3xl pointer-events-none animate-pulse-glow" />
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}

export default ThreeHeroGlobe;

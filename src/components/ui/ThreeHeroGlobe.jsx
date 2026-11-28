import { useEffect, useRef } from "react";
import * as THREE from "three";

function ThreeHeroGlobe({ theme }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.z = 6.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = theme === "dark";

    // Master group for interactive drag + mouse tilt
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. Outer precision geodesic wireframe
    const outerGeo = new THREE.IcosahedronGeometry(2.05, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x3b82f6 : 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.28 : 0.22,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    globeGroup.add(outerMesh);

    // 2. Inner sculpted core
    const innerGeo = new THREE.IcosahedronGeometry(1.22, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x18181b : 0xe4e4e7,
      emissive: isDark ? 0x1d4ed8 : 0x3b82f6,
      emissiveIntensity: isDark ? 0.35 : 0.18,
      roughness: 0.3,
      metalness: 0.8,
      wireframe: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    globeGroup.add(innerMesh);

    // 3. Fibonacci-distributed surface nodes on the sphere
    const nodeCount = 64;
    const nodePositions = new Float32Array(nodeCount * 3);
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const sphereRadius = 2.08;

    for (let i = 0; i < nodeCount; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      nodePositions[i * 3] = sphereRadius * Math.sin(phi) * Math.cos(theta);
      nodePositions[i * 3 + 1] = sphereRadius * Math.sin(phi) * Math.sin(theta);
      nodePositions[i * 3 + 2] = sphereRadius * Math.cos(phi);
    }

    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: isDark ? 0x60a5fa : 0x1d4ed8,
      size: 0.08,
      transparent: true,
      opacity: isDark ? 0.9 : 0.75,
    });
    const nodesMesh = new THREE.Points(nodesGeo, nodesMat);
    globeGroup.add(nodesMesh);

    // 4. Dual tilted orbital rings + satellite spheres
    const ringGeo1 = new THREE.TorusGeometry(2.55, 0.012, 8, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x52525b : 0x94a3b8,
      transparent: true,
      opacity: isDark ? 0.55 : 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.25;
    globeGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.85, 0.01, 8, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x3b82f6 : 0x2563eb,
      transparent: true,
      opacity: isDark ? 0.35 : 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -0.35;
    globeGroup.add(ring2);

    const satGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const satMat1 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x10b981 : 0x059669,
    });
    const satMat2 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x60a5fa : 0x2563eb,
    });

    const sat1 = new THREE.Mesh(satGeo, satMat1);
    const sat2 = new THREE.Mesh(satGeo, satMat2);
    ring1.add(sat1);
    ring2.add(sat2);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x3b82f6, 2.2, 40);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    // Pointer interaction (hover parallax + drag to spin with inertia)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let velocityX = 0;
    let velocityY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / (rect.width || 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / (rect.height || 1)) * 2 - 1;
      targetMouseX = nx * 0.35;
      targetMouseY = ny * 0.35;

      if (isDragging) {
        const dx = e.clientX - prevPointerX;
        const dy = e.clientY - prevPointerY;
        velocityY = dx * 0.008;
        velocityX = dy * 0.008;
        globeGroup.rotation.y += velocityY;
        globeGroup.rotation.x += velocityX;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();
      const speed = prefersReduced ? 0.15 : 1;

      if (!isDragging) {
        globeGroup.rotation.y += (0.003 * speed) + velocityY;
        globeGroup.rotation.x += velocityX;
        velocityX *= 0.94;
        velocityY *= 0.94;
      }

      outerMesh.rotation.y = time * 0.08 * speed;
      nodesMesh.rotation.y = time * 0.08 * speed;
      innerMesh.rotation.y = -time * 0.14 * speed;
      innerMesh.rotation.z = time * 0.06 * speed;

      // Orbit satellites along their respective torus rings
      const angle1 = time * 0.7 * speed;
      sat1.position.set(Math.cos(angle1) * 2.55, Math.sin(angle1) * 2.55, 0);

      const angle2 = -time * 0.55 * speed;
      sat2.position.set(Math.cos(angle2) * 2.85, Math.sin(angle2) * 2.85, 0);

      // Smooth camera parallax
      camera.position.x += (targetMouseX - camera.position.x) * 0.05;
      camera.position.y += (-targetMouseY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      satGeo.dispose();
      satMat1.dispose();
      satMat2.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div className="relative w-full h-[290px] sm:h-[380px] lg:h-[430px] flex items-center justify-center select-none">
      {/* Subtle architectural orbital glow */}
      <div
        aria-hidden="true"
        className="absolute w-52 h-52 sm:w-72 sm:h-72 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl pointer-events-none animate-ambient-breath"
      />
      <div
        aria-hidden="true"
        className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-zinc-200/70 dark:border-zinc-800/70 pointer-events-none"
      />
      <div
        ref={mountRef}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />
    </div>
  );
}

export default ThreeHeroGlobe;

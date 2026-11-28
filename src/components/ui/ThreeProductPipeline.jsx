import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D Start-to-End Product Creation & Microservices Pipeline.
 * Renders 5 ascending 3D engineering stations along a CatmullRomCurve3 spline
 * with continuously flowing build/telemetry packets and active stage highlights.
 */
function ThreeProductPipeline({ theme, activeStage = 0, autoCycle = true, onStageChange }) {
  const mountRef = useRef(null);
  const activeStageRef = useRef(activeStage);
  const autoCycleRef = useRef(autoCycle);
  const onStageChangeRef = useRef(onStageChange);

  useEffect(() => {
    activeStageRef.current = activeStage;
  }, [activeStage]);

  useEffect(() => {
    autoCycleRef.current = autoCycle;
  }, [autoCycle]);

  useEffect(() => {
    onStageChangeRef.current = onStageChange;
  }, [onStageChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.55, 7.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = theme === "dark";

    const accentBlue = isDark ? 0x3b82f6 : 0x2563eb;
    const accentLightBlue = isDark ? 0x60a5fa : 0x3b82f6;
    const accentAmber = isDark ? 0xf59e0b : 0xd97706;
    const accentViolet = isDark ? 0x8b5cf6 : 0x6366f1;
    const accentEmerald = isDark ? 0x10b981 : 0x059669;
    const borderHex = isDark ? 0x3f3f46 : 0xcbd5e1;
    const baseHex = isDark ? 0x18181b : 0xffffff;

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    const rig = new THREE.Group();
    rig.rotation.x = 0.22;
    rig.rotation.y = -0.18;
    scene.add(rig);

    // Subtle ground reference grid beneath the pipeline arc
    const floorGrid = new THREE.GridHelper(6.8, 12, accentBlue, borderHex);
    floorGrid.position.y = -1.15;
    floorGrid.material.transparent = true;
    floorGrid.material.opacity = isDark ? 0.14 : 0.12;
    disposables.push(floorGrid.geometry, floorGrid.material);
    rig.add(floorGrid);

    // 5 3D stations along an ascending S-curve (Start -> End)
    const stationSpecs = [
      { pos: new THREE.Vector3(-2.35, -0.55, 0.55), color: accentLightBlue, type: "box" },
      { pos: new THREE.Vector3(-1.18, -0.22, -0.45), color: accentBlue, type: "dual" },
      { pos: new THREE.Vector3(0.0, 0.08, 0.35), color: accentAmber, type: "triad" },
      { pos: new THREE.Vector3(1.18, 0.38, -0.35), color: accentViolet, type: "octa" },
      { pos: new THREE.Vector3(2.35, 0.72, 0.45), color: accentEmerald, type: "beacon" },
    ];

    const stationObjects = stationSpecs.map((spec) => {
      const group = new THREE.Group();
      group.position.copy(spec.pos);
      rig.add(group);

      // Pedestal disc
      const padGeo = track(new THREE.CylinderGeometry(0.42, 0.46, 0.08, 24));
      const padMat = track(
        new THREE.MeshPhysicalMaterial({
          color: baseHex,
          transparent: true,
          opacity: isDark ? 0.7 : 0.88,
          roughness: 0.3,
          metalness: 0.15,
        })
      );
      const pad = new THREE.Mesh(padGeo, padMat);
      group.add(pad);

      // Pedestal wireframe ring
      const ringGeo = track(new THREE.RingGeometry(0.46, 0.51, 32));
      const ringMat = track(
        new THREE.MeshBasicMaterial({
          color: spec.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.35,
        })
      );
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.01;
      group.add(ring);

      // Distinct 3D payload per SDLC / microservice stage
      const payloadGroup = new THREE.Group();
      payloadGroup.position.y = 0.36;
      group.add(payloadGroup);

      const coreMat = track(
        new THREE.MeshStandardMaterial({
          color: spec.color,
          emissive: spec.color,
          emissiveIntensity: 0.45,
          roughness: 0.25,
          metalness: 0.65,
        })
      );

      if (spec.type === "box") {
        // Stage 1: Requirements / Spec block
        const geo = track(new THREE.BoxGeometry(0.32, 0.32, 0.32));
        payloadGroup.add(new THREE.Mesh(geo, coreMat));
      } else if (spec.type === "dual") {
        // Stage 2: Architecture / API & Schema pair
        const g1 = track(new THREE.BoxGeometry(0.22, 0.28, 0.22));
        const m1 = new THREE.Mesh(g1, coreMat);
        m1.position.x = -0.14;
        const m2 = new THREE.Mesh(g1, coreMat);
        m2.position.x = 0.14;
        m2.position.y = 0.06;
        payloadGroup.add(m1, m2);
      } else if (spec.type === "triad") {
        // Stage 3: Microservices communication triad + mini orbit ring
        const sGeo = track(new THREE.BoxGeometry(0.17, 0.17, 0.17));
        const offsets = [
          [-0.18, 0, 0.1],
          [0.18, 0, 0.1],
          [0, 0.12, -0.15],
        ];
        offsets.forEach(([x, y, z]) => {
          const m = new THREE.Mesh(sGeo, coreMat);
          m.position.set(x, y, z);
          payloadGroup.add(m);
        });
      } else if (spec.type === "octa") {
        // Stage 4: QA & CI/CD verification octahedron
        const geo = track(new THREE.OctahedronGeometry(0.24, 0));
        payloadGroup.add(new THREE.Mesh(geo, coreMat));
      } else {
        // Stage 5: Production Telemetry beacon
        const geo = track(new THREE.IcosahedronGeometry(0.22, 1));
        const wireMat = track(
          new THREE.MeshBasicMaterial({
            color: spec.color,
            wireframe: true,
            transparent: true,
            opacity: 0.85,
          })
        );
        payloadGroup.add(new THREE.Mesh(geo, wireMat));
        const innerGeo = track(new THREE.SphereGeometry(0.11, 12, 12));
        payloadGroup.add(new THREE.Mesh(innerGeo, coreMat));
      }

      return {
        group,
        basePos: spec.pos,
        ring,
        ringMat,
        payloadGroup,
        coreMat,
      };
    });

    // Smooth 3D spline passing through all 5 station payloads
    const curvePoints = stationSpecs.map(
      (s) => new THREE.Vector3(s.pos.x, s.pos.y + 0.36, s.pos.z)
    );
    const curve = new THREE.CatmullRomCurve3(curvePoints);

    const curveSamplePoints = curve.getPoints(80);
    const lineGeo = track(new THREE.BufferGeometry().setFromPoints(curveSamplePoints));
    const lineMat = track(
      new THREE.LineBasicMaterial({
        color: accentBlue,
        transparent: true,
        opacity: isDark ? 0.45 : 0.38,
      })
    );
    rig.add(new THREE.Line(lineGeo, lineMat));

    // Flowing packets moving along the 3D curve from Start -> End
    const packetGeo = track(new THREE.SphereGeometry(0.065, 10, 10));
    const packetColors = [accentLightBlue, accentAmber, accentEmerald, accentViolet];
    const packets = packetColors.map((col, idx) => {
      const mat = track(new THREE.MeshBasicMaterial({ color: col }));
      const mesh = new THREE.Mesh(packetGeo, mat);
      rig.add(mesh);
      return {
        mesh,
        offset: idx * 0.25,
        speed: 0.18,
      };
    });

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, isDark ? 0.9 : 1.15));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
    dirLight.position.set(3, 6, 5);
    scene.add(dirLight);
    const ptLight = new THREE.PointLight(accentBlue, 2.0, 18);
    ptLight.position.set(-2, 2, 4);
    scene.add(ptLight);

    // Interactive hover parallax & drag orbit
    let targetTiltX = 0;
    let targetTiltY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let userOffsetX = 0;
    let userOffsetY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / (rect.width || 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / (rect.height || 1)) * 2 - 1;
      targetTiltY = nx * 0.16;
      targetTiltX = ny * 0.12;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        velY = dx * 0.007;
        velX = dy * 0.007;
        userOffsetY += velY;
        userOffsetX += velX;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    let animationFrameId;
    const clock = new THREE.Clock();
    let lastNotifiedStage = activeStageRef.current;

    const animate = () => {
      const t = clock.getElapsedTime();
      const motionScale = prefersReduced ? 0.15 : 1;

      if (!isDragging) {
        userOffsetY += velY;
        userOffsetX += velX;
        velX *= 0.92;
        velY *= 0.92;
        userOffsetX *= 0.985;
      }

      // Advance lead packet & compute active stage
      let currentStage = activeStageRef.current;
      packets.forEach((p, idx) => {
        const u = (t * p.speed * motionScale + p.offset) % 1;
        curve.getPointAt(u, p.mesh.position);
        p.mesh.scale.setScalar(0.85 + Math.sin(u * Math.PI) * 0.35);

        if (idx === 0 && autoCycleRef.current) {
          const derived = Math.min(4, Math.floor(u * 5));
          currentStage = derived;
          if (derived !== lastNotifiedStage) {
            lastNotifiedStage = derived;
            if (onStageChangeRef.current) {
              onStageChangeRef.current(derived);
            }
          }
        }
      });

      // Animate stations (active station lifts + pulses)
      stationObjects.forEach((st, idx) => {
        const isCurrent = idx === currentStage;
        const targetY = st.basePos.y + (isCurrent ? 0.14 : 0) + Math.sin(t * 1.5 + idx) * 0.03;
        st.group.position.y += (targetY - st.group.position.y) * 0.1;

        st.payloadGroup.rotation.y = t * (isCurrent ? 1.1 : 0.45) * motionScale + idx;
        st.coreMat.emissiveIntensity = isCurrent ? 0.85 : 0.3;

        const targetRingScale = isCurrent ? 1.18 + Math.sin(t * 4) * 0.06 : 1;
        st.ring.scale.lerp(
          new THREE.Vector3(targetRingScale, targetRingScale, 1),
          0.12
        );
        st.ringMat.opacity = isCurrent ? 0.85 : 0.25;
      });

      const targetRotX = 0.22 + targetTiltX + userOffsetX;
      const targetRotY = -0.12 + Math.sin(t * 0.35 * motionScale) * 0.12 + targetTiltY + userOffsetY;

      rig.rotation.x += (targetRotX - rig.rotation.x) * 0.08;
      rig.rotation.y += (targetRotY - rig.rotation.y) * 0.08;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 300;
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

      disposables.forEach((d) => {
        if (d && typeof d.dispose === "function") d.dispose();
      });
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div className="relative w-full h-[250px] sm:h-[290px] flex items-center justify-center select-none">
      <div
        aria-hidden="true"
        className="absolute w-52 h-40 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl pointer-events-none animate-ambient-breath"
      />
      <div
        ref={mountRef}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />
    </div>
  );
}

export default ThreeProductPipeline;

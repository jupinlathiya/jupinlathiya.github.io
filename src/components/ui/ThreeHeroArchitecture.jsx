import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D Isometric IT Pattern Visualization.
 * Supports three live 3D motion modes:
 *  - "sync":  Microservices Sync REST & Redis Cache mesh
 *  - "async": Event-Driven BullMQ Broker fan-out
 *  - "e2e":   End-to-End Product Creation wave (Specs -> Build -> QA -> Deploy -> Telemetry)
 */
function ThreeHeroArchitecture({ theme, flowMode = "sync" }) {
  const mountRef = useRef(null);
  const flowModeRef = useRef(flowMode);

  useEffect(() => {
    flowModeRef.current = flowMode;
  }, [flowMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 7.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = theme === "dark";

    const accentBlue = isDark ? 0x3b82f6 : 0x2563eb;
    const accentLightBlue = isDark ? 0x60a5fa : 0x3b82f6;
    const accentEmerald = isDark ? 0x10b981 : 0x059669;
    const accentAmber = isDark ? 0xf59e0b : 0xd97706;
    const accentViolet = isDark ? 0x8b5cf6 : 0x6366f1;
    const borderHex = isDark ? 0x3f3f46 : 0xcbd5e1;
    const plateHex = isDark ? 0x18181b : 0xffffff;

    // Master isometric rig
    const rig = new THREE.Group();
    rig.rotation.x = 0.56;
    rig.rotation.y = -0.62;
    scene.add(rig);

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    // 3 architectural tiers
    const layerSpecs = [
      { y: 1.32, size: 2.35, accent: accentLightBlue },
      { y: 0.0, size: 2.75, accent: accentBlue },
      { y: -1.32, size: 2.35, accent: accentEmerald },
    ];

    const layerGroups = [];

    layerSpecs.forEach((spec) => {
      const layerGroup = new THREE.Group();
      layerGroup.position.y = spec.y;
      rig.add(layerGroup);

      const plateGeo = track(new THREE.BoxGeometry(spec.size, 0.06, spec.size));
      const plateMat = track(
        new THREE.MeshPhysicalMaterial({
          color: plateHex,
          transparent: true,
          opacity: isDark ? 0.56 : 0.75,
          roughness: 0.25,
          metalness: 0.15,
        })
      );
      layerGroup.add(new THREE.Mesh(plateGeo, plateMat));

      const edgesGeo = track(new THREE.EdgesGeometry(plateGeo));
      const edgesMat = track(
        new THREE.LineBasicMaterial({
          color: borderHex,
          transparent: true,
          opacity: isDark ? 0.85 : 0.9,
        })
      );
      layerGroup.add(new THREE.LineSegments(edgesGeo, edgesMat));

      const gridHelper = new THREE.GridHelper(
        spec.size * 0.88,
        4,
        spec.accent,
        borderHex
      );
      gridHelper.position.y = 0.036;
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = isDark ? 0.26 : 0.2;
      disposables.push(gridHelper.geometry, gridHelper.material);
      layerGroup.add(gridHelper);

      layerGroups.push({ group: layerGroup, baseY: spec.y, edgesMat, gridHelper });
    });

    const addServiceNode = (layerIdx, x, z, size, color) => {
      const geo = track(new THREE.BoxGeometry(size[0], size[1], size[2]));
      const mat = track(
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.45,
          roughness: 0.3,
          metalness: 0.55,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 0.09, z);
      layerGroups[layerIdx].group.add(mesh);
      return new THREE.Vector3(x, layerSpecs[layerIdx].y + 0.09, z);
    };

    // Tier 0: Discovery / Clients -> API Gateway
    const clientA = addServiceNode(0, -0.7, -0.6, [0.16, 0.11, 0.16], borderHex);
    const clientB = addServiceNode(0, 0.7, -0.6, [0.16, 0.11, 0.16], borderHex);
    const gateway = addServiceNode(0, 0, 0.25, [0.28, 0.16, 0.28], accentLightBlue);

    // Tier 1: Build / Microservices + Event Broker
    const authSvc = addServiceNode(1, -0.82, -0.78, [0.2, 0.14, 0.2], accentBlue);
    const coreSvc = addServiceNode(1, 0.82, -0.78, [0.22, 0.16, 0.22], accentBlue);
    const broker = addServiceNode(1, 0, 0, [0.3, 0.18, 0.3], accentAmber);
    const notifySvc = addServiceNode(1, -0.82, 0.78, [0.2, 0.14, 0.2], accentBlue);
    const workerSvc = addServiceNode(1, 0.82, 0.78, [0.2, 0.14, 0.2], accentBlue);

    // Tier 2: Data / CI-CD / Production Scale
    const redisNode = addServiceNode(2, -0.65, -0.2, [0.22, 0.15, 0.22], accentEmerald);
    const pgPrimary = addServiceNode(2, 0.55, 0.1, [0.26, 0.18, 0.26], accentEmerald);
    const pgReplica = addServiceNode(2, 0.0, 0.72, [0.18, 0.12, 0.18], borderHex);

    const syncEdges = [
      [clientA, gateway],
      [clientB, gateway],
      [gateway, authSvc],
      [gateway, coreSvc],
      [coreSvc, redisNode],
      [coreSvc, pgPrimary],
      [pgPrimary, pgReplica],
    ];

    const asyncEdges = [
      [gateway, coreSvc],
      [coreSvc, broker],
      [broker, notifySvc],
      [broker, workerSvc],
      [notifySvc, clientA],
      [workerSvc, pgPrimary],
      [workerSvc, redisNode],
    ];

    // Continuous Start-to-End Product Creation Loop across all tiers
    const e2eEdges = [
      [clientA, gateway],      // 1. Requirements -> Spec
      [gateway, authSvc],      // 2. Architecture -> Auth/Contracts
      [authSvc, coreSvc],      // 3. Core Services Build
      [coreSvc, workerSvc],    // 4. Automated Testing & QA
      [workerSvc, pgPrimary],  // 5. CI/CD & Schema Migration
      [pgPrimary, redisNode],  // 6. Caching & Latency Tuning
      [redisNode, clientB],    // 7. Live Telemetry Feedback to Client
    ];

    const buildEdgeLines = (edges, color) => {
      const positions = [];
      edges.forEach(([a, b]) => {
        positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
      });
      const geo = track(new THREE.BufferGeometry());
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      const mat = track(
        new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: 0.35,
        })
      );
      const lines = new THREE.LineSegments(geo, mat);
      rig.add(lines);
      return { lines, mat };
    };

    const syncLineObj = buildEdgeLines(syncEdges, accentBlue);
    const asyncLineObj = buildEdgeLines(asyncEdges, accentAmber);
    const e2eLineObj = buildEdgeLines(e2eEdges, accentViolet);

    const packetGeo = track(new THREE.SphereGeometry(0.058, 10, 10));

    const createPackets = (edges, color, sequential = false) =>
      edges.map(([start, end], idx) => {
        const mat = track(new THREE.MeshBasicMaterial({ color }));
        const mesh = new THREE.Mesh(packetGeo, mat);
        rig.add(mesh);
        return {
          mesh,
          start,
          end,
          idx,
          total: edges.length,
          sequential,
          offset: (idx * 0.19) % 1,
          speed: 0.42 + (idx % 3) * 0.1,
        };
      });

    const syncPackets = createPackets(syncEdges, accentLightBlue);
    const asyncPackets = createPackets(asyncEdges, accentAmber);
    const e2ePackets = createPackets(e2eEdges, accentEmerald, true);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, isDark ? 0.9 : 1.15));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
    dirLight.position.set(4, 7, 5);
    scene.add(dirLight);
    const accentLight = new THREE.PointLight(accentBlue, 2.0, 20);
    accentLight.position.set(-3, 2, 4);
    scene.add(accentLight);

    // Pointer tilt & drag orbit
    let targetTiltX = 0;
    let targetTiltY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    const baseRotX = 0.56;
    const baseRotY = -0.62;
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
      targetTiltY = nx * 0.18;
      targetTiltX = ny * 0.14;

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

    const animate = () => {
      const t = clock.getElapsedTime();
      const motionScale = prefersReduced ? 0.12 : 1;
      const activeMode = flowModeRef.current;

      if (!isDragging) {
        userOffsetY += velY;
        userOffsetX += velX;
        velX *= 0.92;
        velY *= 0.92;
        userOffsetX *= 0.985;
      }

      const isSync = activeMode === "sync";
      const isAsync = activeMode === "async";
      const isE2E = activeMode === "e2e";

      // Sequential phase for Product E2E tier highlight
      const e2eCycle = (t * 0.25 * motionScale) % 1;
      const activeTierIdx = Math.floor(e2eCycle * 3);

      layerGroups.forEach((item, idx) => {
        item.group.position.y =
          item.baseY + Math.sin(t * 1.4 * motionScale + idx * 1.1) * 0.04;
        if (isE2E) {
          item.edgesMat.color.setHex(idx === activeTierIdx ? accentEmerald : borderHex);
          item.edgesMat.opacity = idx === activeTierIdx ? 1 : 0.45;
        } else {
          item.edgesMat.color.setHex(borderHex);
          item.edgesMat.opacity = isDark ? 0.85 : 0.9;
        }
      });

      syncLineObj.mat.opacity = isSync ? 0.52 : 0.08;
      asyncLineObj.mat.opacity = isAsync ? 0.52 : 0.08;
      e2eLineObj.mat.opacity = isE2E ? 0.55 : 0.08;

      syncPackets.forEach((p) => {
        p.mesh.visible = isSync;
        if (isSync) {
          const alpha = (t * p.speed * motionScale + p.offset) % 1;
          p.mesh.position.lerpVectors(p.start, p.end, alpha);
          p.mesh.scale.setScalar(0.8 + Math.sin(alpha * Math.PI) * 0.45);
        }
      });

      asyncPackets.forEach((p) => {
        p.mesh.visible = isAsync;
        if (isAsync) {
          const alpha = (t * p.speed * motionScale + p.offset) % 1;
          p.mesh.position.lerpVectors(p.start, p.end, alpha);
          p.mesh.scale.setScalar(0.8 + Math.sin(alpha * Math.PI) * 0.45);
        }
      });

      // Product E2E sequential cascade packet
      const totalProgress = e2eCycle * e2eEdges.length;
      const currentEdgeIdx = Math.floor(totalProgress);
      const localAlpha = totalProgress - currentEdgeIdx;

      e2ePackets.forEach((p) => {
        p.mesh.visible = isE2E && p.idx === currentEdgeIdx;
        if (p.mesh.visible) {
          p.mesh.position.lerpVectors(p.start, p.end, localAlpha);
          p.mesh.scale.setScalar(1.25 + Math.sin(localAlpha * Math.PI) * 0.45);
        }
      });

      const targetRotX = baseRotX + targetTiltX + userOffsetX;
      const targetRotY =
        baseRotY + Math.sin(t * 0.35 * motionScale) * 0.16 + targetTiltY + userOffsetY;

      rig.rotation.x += (targetRotX - rig.rotation.x) * 0.08;
      rig.rotation.y += (targetRotY - rig.rotation.y) * 0.08;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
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
    <div className="relative w-full h-[300px] sm:h-[370px] lg:h-[410px] flex items-center justify-center select-none">
      <div
        aria-hidden="true"
        className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl pointer-events-none animate-ambient-breath"
      />
      <div
        ref={mountRef}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />
    </div>
  );
}

export default ThreeHeroArchitecture;

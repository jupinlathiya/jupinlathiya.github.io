import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D Two-Way Communication Visual for the Contact section.
 * Renders two isometric chat terminals ("You" <-> "Jupin") with floating 3D
 * speech bubbles, animated 3-dot typing indicator, and message packets gliding
 * along curved send/reply arcs.
 */
function ThreeContactRelay({ theme }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 270;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.95, 7.1);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = theme === "dark";
    const accentBlue = isDark ? 0x3b82f6 : 0x2563eb;
    const accentLightBlue = isDark ? 0x60a5fa : 0x3b82f6;
    const accentEmerald = isDark ? 0x10b981 : 0x059669;
    const borderHex = isDark ? 0x3f3f46 : 0xcbd5e1;
    const plateHex = isDark ? 0x18181b : 0xffffff;
    const lineTintHex = isDark ? 0xe4e4e7 : 0x18181b;

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    const rig = new THREE.Group();
    rig.rotation.x = 0.28;
    rig.rotation.y = -0.15;
    scene.add(rig);

    // Subtle ground grid under the two terminals
    const grid = new THREE.GridHelper(6.4, 10, accentBlue, borderHex);
    grid.position.y = -0.85;
    grid.material.transparent = true;
    grid.material.opacity = isDark ? 0.14 : 0.12;
    disposables.push(grid.geometry, grid.material);
    rig.add(grid);

    // Helper to build an isometric terminal pedestal + sculpted chat bubble
    const createCommTerminal = (xPos, accentColor, isRight) => {
      const group = new THREE.Group();
      group.position.set(xPos, -0.5, 0);
      rig.add(group);

      // Sleek base plate
      const padGeo = track(new THREE.BoxGeometry(1.35, 0.08, 1.35));
      const padMat = track(
        new THREE.MeshPhysicalMaterial({
          color: plateHex,
          transparent: true,
          opacity: isDark ? 0.68 : 0.88,
          roughness: 0.25,
          metalness: 0.12,
        })
      );
      group.add(new THREE.Mesh(padGeo, padMat));

      const padEdgeGeo = track(new THREE.EdgesGeometry(padGeo));
      const padEdgeMat = track(
        new THREE.LineBasicMaterial({
          color: borderHex,
          transparent: true,
          opacity: 0.85,
        })
      );
      group.add(new THREE.LineSegments(padEdgeGeo, padEdgeMat));

      // User / Engineer avatar head+shoulders block on pedestal
      const avatarGroup = new THREE.Group();
      avatarGroup.position.set(0, 0.36, 0);
      group.add(avatarGroup);

      const headGeo = track(new THREE.SphereGeometry(0.18, 16, 16));
      const avatarMat = track(
        new THREE.MeshStandardMaterial({
          color: accentColor,
          emissive: accentColor,
          emissiveIntensity: 0.35,
          roughness: 0.3,
          metalness: 0.5,
        })
      );
      const head = new THREE.Mesh(headGeo, avatarMat);
      head.position.y = 0.22;
      avatarGroup.add(head);

      const torsoGeo = track(new THREE.CylinderGeometry(0.2, 0.28, 0.28, 16));
      const torso = new THREE.Mesh(torsoGeo, avatarMat);
      torso.position.y = -0.05;
      avatarGroup.add(torso);

      // Floating 3D Speech Bubble Card above the avatar
      const bubbleGroup = new THREE.Group();
      bubbleGroup.position.set(isRight ? -0.15 : 0.15, 1.15, 0.05);
      group.add(bubbleGroup);

      const cardGeo = track(new THREE.BoxGeometry(1.18, 0.62, 0.1));
      const cardMat = track(
        new THREE.MeshPhysicalMaterial({
          color: plateHex,
          transparent: true,
          opacity: isDark ? 0.88 : 0.96,
          roughness: 0.2,
          metalness: 0.1,
        })
      );
      bubbleGroup.add(new THREE.Mesh(cardGeo, cardMat));

      const cardEdgeGeo = track(new THREE.EdgesGeometry(cardGeo));
      const cardEdgeMat = track(
        new THREE.LineBasicMaterial({
          color: accentColor,
          transparent: true,
          opacity: 0.85,
        })
      );
      bubbleGroup.add(new THREE.LineSegments(cardEdgeGeo, cardEdgeMat));

      // Little speech-bubble pointer triangle underneath
      const tailGeo = track(new THREE.ConeGeometry(0.11, 0.2, 4));
      const tailMat = track(
        new THREE.MeshStandardMaterial({
          color: accentColor,
          emissive: accentColor,
          emissiveIntensity: 0.3,
        })
      );
      const tail = new THREE.Mesh(tailGeo, tailMat);
      tail.rotation.z = Math.PI;
      tail.rotation.y = Math.PI / 4;
      tail.position.set(isRight ? 0.22 : -0.22, -0.38, 0);
      bubbleGroup.add(tail);

      // Inside bubble: Left has clean text message bars; Right has 3 animated typing dots
      const innerObjects = [];
      if (!isRight) {
        const barWidths = [0.76, 0.56];
        barWidths.forEach((bw, idx) => {
          const barGeo = track(new THREE.BoxGeometry(bw, 0.08, 0.04));
          const barMat = track(
            new THREE.MeshBasicMaterial({
              color: idx === 0 ? accentColor : lineTintHex,
              transparent: true,
              opacity: idx === 0 ? 0.9 : 0.35,
            })
          );
          const bar = new THREE.Mesh(barGeo, barMat);
          bar.position.set(-(0.86 - bw) / 2, idx === 0 ? 0.1 : -0.1, 0.06);
          bubbleGroup.add(bar);
          innerObjects.push(bar);
        });
      } else {
        [-0.22, 0, 0.22].forEach((dx) => {
          const dotGeo = track(new THREE.SphereGeometry(0.07, 12, 12));
          const dotMat = track(
            new THREE.MeshBasicMaterial({ color: accentEmerald })
          );
          const dot = new THREE.Mesh(dotGeo, dotMat);
          dot.position.set(dx, 0, 0.07);
          bubbleGroup.add(dot);
          innerObjects.push(dot);
        });
      }

      return { group, bubbleGroup, innerObjects };
    };

    const senderTerminal = createCommTerminal(-1.85, accentBlue, false);
    const receiverTerminal = createCommTerminal(1.85, accentEmerald, true);

    // Dual curved 3D communication arcs (Top: Outgoing Message, Bottom: Reply)
    const sendCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-1.2, 0.72, 0.1),
      new THREE.Vector3(0, 1.48, 0.35),
      new THREE.Vector3(1.2, 0.72, 0.1)
    );

    const replyCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(1.2, 0.22, -0.1),
      new THREE.Vector3(0, -0.35, -0.3),
      new THREE.Vector3(-1.2, 0.22, -0.1)
    );

    const addCurveLine = (curve, color) => {
      const pts = curve.getPoints(48);
      const geo = track(new THREE.BufferGeometry().setFromPoints(pts));
      const mat = track(
        new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: isDark ? 0.42 : 0.35,
        })
      );
      rig.add(new THREE.Line(geo, mat));
    };

    addCurveLine(sendCurve, accentLightBlue);
    addCurveLine(replyCurve, accentEmerald);

    // 3D Envelope / Message Packet moving Left -> Right on sendCurve
    const createEnvelopePacket = (color) => {
      const pktGroup = new THREE.Group();
      const bodyGeo = track(new THREE.BoxGeometry(0.32, 0.22, 0.08));
      const bodyMat = track(
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.6,
          roughness: 0.25,
          metalness: 0.4,
        })
      );
      pktGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

      const edgeGeo = track(new THREE.EdgesGeometry(bodyGeo));
      const edgeMat = track(
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })
      );
      pktGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));
      rig.add(pktGroup);
      return pktGroup;
    };

    const sendPackets = [
      { mesh: createEnvelopePacket(accentLightBlue), offset: 0 },
      { mesh: createEnvelopePacket(accentBlue), offset: 0.5 },
    ];

    const replyPackets = [
      { mesh: createEnvelopePacket(accentEmerald), offset: 0.25 },
      { mesh: createEnvelopePacket(accentEmerald), offset: 0.75 },
    ];

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, isDark ? 0.95 : 1.2));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
    dirLight.position.set(3, 6, 5);
    scene.add(dirLight);
    const ptLight = new THREE.PointLight(accentBlue, 1.6, 18);
    ptLight.position.set(0, 2, 4);
    scene.add(ptLight);

    // Interactive hover tilt & drag orbit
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
      targetTiltY = nx * 0.18;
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

      // Gentle phase-offset float on speech bubbles
      senderTerminal.bubbleGroup.position.y =
        1.15 + Math.sin(t * 1.6 * motionScale) * 0.06;
      receiverTerminal.bubbleGroup.position.y =
        1.15 + Math.sin(t * 1.6 * motionScale + 1.4) * 0.06;

      // Animate 3 typing dots bouncing inside Jupin's reply bubble
      receiverTerminal.innerObjects.forEach((dot, idx) => {
        dot.position.y = Math.max(0, Math.sin(t * 4.2 * motionScale - idx * 0.7)) * 0.08;
      });

      // Animate outgoing 3D envelope packets along sendCurve
      sendPackets.forEach((p) => {
        const u = (t * 0.28 * motionScale + p.offset) % 1;
        sendCurve.getPointAt(u, p.mesh.position);
        const tangent = sendCurve.getTangentAt(u);
        p.mesh.rotation.z = Math.atan2(tangent.y, tangent.x) * 0.65;
        p.mesh.scale.setScalar(0.75 + Math.sin(u * Math.PI) * 0.45);
      });

      // Animate reply 3D packets along replyCurve
      replyPackets.forEach((p) => {
        const u = (t * 0.28 * motionScale + p.offset) % 1;
        replyCurve.getPointAt(u, p.mesh.position);
        const tangent = replyCurve.getTangentAt(u);
        p.mesh.rotation.z = Math.atan2(tangent.y, tangent.x) * 0.65;
        p.mesh.scale.setScalar(0.75 + Math.sin(u * Math.PI) * 0.45);
      });

      const targetRotX = 0.28 + targetTiltX + userOffsetX;
      const targetRotY =
        -0.12 + Math.sin(t * 0.35 * motionScale) * 0.14 + targetTiltY + userOffsetY;

      rig.rotation.x += (targetRotX - rig.rotation.x) * 0.08;
      rig.rotation.y += (targetRotY - rig.rotation.y) * 0.08;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 270;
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
    <div className="relative w-full h-[240px] sm:h-[270px] flex items-center justify-center select-none">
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

export default ThreeContactRelay;

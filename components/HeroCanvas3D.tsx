"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type DemoVaultStatus = "locked" | "unlocked" | "duress";

interface HeroCanvas3DProps {
  status: DemoVaultStatus;
}

const STATUS_COLORS: Record<DemoVaultStatus, number> = {
  locked: 0x0f56f5,
  unlocked: 0x059669,
  duress: 0xd97706,
};

/**
 * State-reactive Three.js architectural depth field positioned behind the interactive browser demo.
 * Responds subtly to lock/unlock/duress transitions without tearing down the WebGL context.
 */
export function HeroCanvas3D({ status }: HeroCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const statusRef = useRef<DemoVaultStatus>(status);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const activeRenderer = renderer;
    activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    activeRenderer.setSize(container.clientWidth, container.clientHeight);
    activeRenderer.domElement.style.display = "block";
    activeRenderer.domElement.style.width = "100%";
    activeRenderer.domElement.style.height = "100%";
    container.appendChild(activeRenderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 8);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle architectural lattice grid representing browser boundary filtering
    const cols = 14;
    const rows = 10;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const baseZ = new Float32Array(count);

    let ptr = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = (x - (cols - 1) / 2) * 0.48;
        const py = (y - (rows - 1) / 2) * 0.44;
        const dist = Math.hypot(px, py);
        const pz = -dist * 0.12;
        positions[ptr * 3] = px;
        positions[ptr * 3 + 1] = py;
        positions[ptr * 3 + 2] = pz;
        baseZ[ptr] = pz;
        ptr++;
      }
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: STATUS_COLORS[statusRef.current],
      size: 0.06,
      transparent: true,
      opacity: 0.36,
    });
    const gridDots = new THREE.Points(dotGeo, dotMat);
    group.add(gridDots);

    // Perimeter shield frame lines
    const frameGeo = new THREE.PlaneGeometry(5.6, 3.8, 7, 5);
    const frameWire = new THREE.WireframeGeometry(frameGeo);
    const frameMat = new THREE.LineBasicMaterial({
      color: STATUS_COLORS[statusRef.current],
      transparent: true,
      opacity: 0.08,
    });
    const barrierMesh = new THREE.LineSegments(frameWire, frameMat);
    barrierMesh.position.z = -0.35;
    group.add(barrierMesh);

    const targetColor = new THREE.Color(STATUS_COLORS[statusRef.current]);
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.25;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.18;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      activeRenderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let time = 0;

    const renderFrame = () => {
      time += 0.014;
      const currentStatus = statusRef.current;
      targetColor.setHex(STATUS_COLORS[currentStatus]);

      dotMat.color.lerp(targetColor, 0.06);
      frameMat.color.lerp(targetColor, 0.06);

      const targetOpacity = currentStatus === "locked" ? 0.11 : 0.05;
      frameMat.opacity += (targetOpacity - frameMat.opacity) * 0.06;

      const posAttr = dotGeo.getAttribute("position") as THREE.BufferAttribute;
      const waveAmp = currentStatus === "locked" ? 0.09 : 0.03;
      for (let i = 0; i < count; i++) {
        const px = posAttr.getX(i);
        const py = posAttr.getY(i);
        posAttr.setZ(
          i,
          baseZ[i] + Math.sin(time + px * 0.9 + py * 0.7) * waveAmp
        );
      }
      posAttr.needsUpdate = true;

      group.rotation.y += (pointerX - group.rotation.y) * 0.05;
      group.rotation.x += (pointerY - group.rotation.x) * 0.05;

      activeRenderer.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      dotGeo.dispose();
      dotMat.dispose();
      frameGeo.dispose();
      frameWire.dispose();
      frameMat.dispose();
      activeRenderer.dispose();
      if (activeRenderer.domElement.parentNode === container) {
        container.removeChild(activeRenderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 -z-10"
    />
  );
}

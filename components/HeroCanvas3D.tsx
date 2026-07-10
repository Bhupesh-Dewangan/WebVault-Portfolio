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
 * Restrained architectural Three.js depth frame reacting cleanly to Locked / Unlocked / Duress states.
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
      36,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 8.5);

    const group = new THREE.Group();
    scene.add(group);

    // Layered architectural shield frames (outer perimeter + inner seal)
    const layers = [
      { w: 5.4, h: 3.7, z: -0.6, opacity: 0.14 },
      { w: 4.5, h: 3.05, z: -0.25, opacity: 0.2 },
      { w: 3.6, h: 2.4, z: 0.1, opacity: 0.24 },
    ];

    const disposables: { dispose: () => void }[] = [];
    const meshes: { line: THREE.LineSegments; mat: THREE.LineBasicMaterial; baseZ: number }[] = [];

    for (const cfg of layers) {
      const plane = new THREE.PlaneGeometry(cfg.w, cfg.h, 1, 1);
      const edges = new THREE.EdgesGeometry(plane);
      const mat = new THREE.LineBasicMaterial({
        color: STATUS_COLORS[statusRef.current],
        transparent: true,
        opacity: cfg.opacity,
      });
      const line = new THREE.LineSegments(edges, mat);
      line.position.z = cfg.z;
      group.add(line);
      meshes.push({ line, mat, baseZ: cfg.z });
      disposables.push(plane, edges, mat);
    }

    const targetColor = new THREE.Color(STATUS_COLORS[statusRef.current]);
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.22;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.16;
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
    let breath = 0;

    const renderFrame = () => {
      breath += 0.018;
      const currentStatus = statusRef.current;
      targetColor.setHex(STATUS_COLORS[currentStatus]);

      const spread = currentStatus === "locked" ? 0 : 0.35;
      meshes.forEach(({ line, mat, baseZ }, index) => {
        mat.color.lerp(targetColor, 0.07);
        const offset = Math.sin(breath + index * 0.8) * 0.05;
        const targetZ = baseZ - index * spread + offset;
        line.position.z += (targetZ - line.position.z) * 0.08;
      });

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
      disposables.forEach((d) => d.dispose());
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

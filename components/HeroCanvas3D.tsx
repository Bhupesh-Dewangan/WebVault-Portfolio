"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight interactive Three.js security lattice backdrop rendered behind the hero demo.
 * Automatically disables animation loops when prefers-reduced-motion is enabled.
 */
export function HeroCanvas3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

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
      42,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 7.2);

    const group = new THREE.Group();
    scene.add(group);

    // Core faceted icosahedron wireframe representing local vault isolation
    const coreGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const wireGeo = new THREE.WireframeGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.16,
    });
    const lattice = new THREE.LineSegments(wireGeo, wireMat);
    group.add(lattice);

    // Dual orbital rings
    const ringGeoA = new THREE.TorusGeometry(2.35, 0.012, 16, 96);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.22,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.36;
    ringA.rotation.y = Math.PI * 0.15;
    group.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(2.8, 0.008, 12, 96);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.16,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = -Math.PI * 0.28;
    ringB.rotation.y = -Math.PI * 0.22;
    group.add(ringB);

    // Subtle vertex node particles
    const nodePositions = new Float32Array(36 * 3);
    for (let i = 0; i < 36; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 36);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.15 + (i % 3) * 0.35;
      nodePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      nodePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      nodePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3)
    );
    const pointsMat = new THREE.PointsMaterial({
      color: 0x2563eb,
      size: 0.055,
      transparent: true,
      opacity: 0.38,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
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
    let elapsed = 0;

    const renderFrame = () => {
      elapsed += 0.006;
      lattice.rotation.y = elapsed * 0.45;
      lattice.rotation.x = elapsed * 0.2;
      ringA.rotation.z = elapsed * 0.3;
      ringB.rotation.z = -elapsed * 0.22;
      points.rotation.y = elapsed * 0.32;

      group.rotation.y += (pointerX - group.rotation.y) * 0.04;
      group.rotation.x += (pointerY - group.rotation.x) * 0.04;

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
      coreGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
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
      className="pointer-events-none absolute -inset-8 -z-10 opacity-90 dark:opacity-75"
    />
  );
}

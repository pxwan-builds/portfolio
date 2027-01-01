"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.2 : 5.8);

    // Studio 3-point lighting
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x818cf8, 5, 18);
    rimLight.position.set(-4, -2.5, 3.5);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x34d399, 2.6, 16);
    accentLight.position.set(3.5, -3.5, 2);
    scene.add(accentLight);

    // Root sculpture group (shifted right on desktop for editorial split)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(isMobile ? 0 : 1.45, isMobile ? 0.35 : 0, 0);
    scene.add(sculptureGroup);

    // 1. Sculpted obsidian-titanium core
    const coreGeo = new THREE.IcosahedronGeometry(1.28, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0e17,
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // 2. Precision wireframe lattice slightly larger than core
    const wireGeo = new THREE.IcosahedronGeometry(1.32, 1);
    const wireEdges = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.42,
    });
    const wireMesh = new THREE.LineSegments(wireEdges, wireMat);
    sculptureGroup.add(wireMesh);

    // 3. Inner glowing energy core
    const innerGeo = new THREE.OctahedronGeometry(0.55, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.4,
      roughness: 0.2,
      metalness: 0.5,
      wireframe: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    sculptureGroup.add(innerMesh);

    // 4. Orbital precision rings
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.012, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    sculptureGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.42, 0.008, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = -Math.PI * 0.24;
    sculptureGroup.add(ring2);

    // 5. Floating satellite nodes
    const satelliteGroup = new THREE.Group();
    const satGeo = new THREE.OctahedronGeometry(0.065, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x7dd3fc,
      emissiveIntensity: 0.85,
      metalness: 0.8,
      roughness: 0.2,
    });
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }[] = [];
    const satCount = isMobile ? 4 : 7;
    for (let i = 0; i < satCount; i++) {
      const sat = new THREE.Mesh(satGeo, satMat);
      const radius = 1.9 + (i % 3) * 0.34;
      const phase = (i / satCount) * Math.PI * 2;
      satellites.push({
        mesh: sat,
        radius,
        speed: 0.32 + i * 0.06,
        phase,
        yAmp: 0.35 + (i % 2) * 0.25,
      });
      satelliteGroup.add(sat);
    }
    sculptureGroup.add(satelliteGroup);

    // 6. Soft bokeh particle field
    const particleCanvas = document.createElement("canvas");
    particleCanvas.width = 32;
    particleCanvas.height = 32;
    const pCtx = particleCanvas.getContext("2d");
    if (pCtx) {
      const grad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.4, "rgba(125,211,252,0.55)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 32, 32);
    }
    const particleTex = new THREE.CanvasTexture(particleCanvas);

    const particleCount = isMobile ? 160 : 380;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.065 : 0.055,
      map: particleTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Pointer & scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      scrollProgress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const mobile = w < 768;
      camera.aspect = w / h;
      camera.position.z = mobile ? 7.2 : 5.8;
      camera.updateProjectionMatrix();
      sculptureGroup.position.x = mobile ? 0 : 1.45;
      sculptureGroup.position.y = mobile ? 0.35 : 0;
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      if (!prefersReducedMotion) {
        coreMesh.rotation.y = elapsed * 0.18 + pointer.x * 0.45;
        coreMesh.rotation.x = elapsed * 0.11 + pointer.y * 0.35;
        wireMesh.rotation.copy(coreMesh.rotation);

        innerMesh.rotation.y = -elapsed * 0.4;
        innerMesh.rotation.z = elapsed * 0.25;

        ring1.rotation.z = elapsed * 0.15;
        ring2.rotation.z = -elapsed * 0.11;

        for (const s of satellites) {
          const angle = elapsed * s.speed + s.phase;
          s.mesh.position.set(
            Math.cos(angle) * s.radius,
            Math.sin(angle * 1.4) * s.yAmp,
            Math.sin(angle) * s.radius
          );
          s.mesh.rotation.y = elapsed;
        }

        particles.rotation.y = elapsed * 0.02 + pointer.x * 0.06;
        particles.rotation.x = pointer.y * 0.04;
      }

      // Camera & group depth parallax on scroll + pointer
      sculptureGroup.position.y =
        (window.innerWidth < 768 ? 0.35 : 0) - scrollProgress * 1.2 + pointer.y * 0.16;
      sculptureGroup.rotation.y = pointer.x * 0.22;
      keyLight.position.x = 4 + pointer.x * 2.2;
      keyLight.position.y = 5 + pointer.y * 2.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireEdges.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      satMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      particleTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_70%_40%,rgba(125,211,252,0.12),transparent_50%)]"
    />
  );
}

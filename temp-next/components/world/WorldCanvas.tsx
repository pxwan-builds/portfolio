"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { PROJECTS } from "@/data/portfolio";
import { createStudioEnvironment } from "@/lib/three/createStudioEnv";
import { createProjectScreenTexture } from "@/lib/three/createProjectTexture";
import { galleryFragmentShader, galleryVertexShader } from "@/lib/three/galleryShader";

interface WorldCanvasProps {
  activeProjectIndex: number;
  onSelectProject: (index: number) => void;
  onHoverProject?: (index: number | null) => void;
  onReady?: () => void;
}

export default function WorldCanvas({
  activeProjectIndex,
  onSelectProject,
  onHoverProject,
  onReady,
}: WorldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIdxRef = useRef(activeProjectIndex);
  const onSelectRef = useRef(onSelectProject);
  const onHoverRef = useRef(onHoverProject);

  useEffect(() => {
    activeIdxRef.current = activeProjectIndex;
  }, [activeProjectIndex]);

  useEffect(() => {
    onSelectRef.current = onSelectProject;
    onHoverRef.current = onHoverProject;
  }, [onSelectProject, onHoverProject]);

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
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      onReady?.();
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030304);
    scene.fog = new THREE.FogExp2(0x030304, 0.042);

    // Procedural studio reflections for chrome & dark glass
    const envMap = createStudioEnvironment(renderer);
    scene.environment = envMap;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 120);
    camera.position.set(0, 0.5, isMobile ? 7.6 : 6.0);

    // Dramatic studio lighting
    const ambient = new THREE.AmbientLight(0x8c92a0, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf5f5f7, 2.8);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff4d2e, 7, 22);
    rimLight.position.set(-4.5, 1.5, 2.5);
    scene.add(rimLight);

    const coolFill = new THREE.PointLight(0xc4c9d4, 4, 24);
    coolFill.position.set(4, -1, -4);
    scene.add(coolFill);

    // Reflective obsidian architectural floor
    const floorGeo = new THREE.PlaneGeometry(140, 140);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x050507,
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 0.7,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.2;
    scene.add(floor);

    const gridHelper = new THREE.GridHelper(120, 60, 0x262932, 0x111216);
    gridHelper.position.y = -2.19;
    scene.add(gridHelper);

    // === ACT 01: CENTRAL LIQUID-CHROME SCULPTURE ===
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(isMobile ? 0 : 1.15, 0.15, 0);
    scene.add(sculptureGroup);

    const chromeGeo = new THREE.TorusKnotGeometry(1.12, 0.32, isMobile ? 96 : 180, 28, 2, 3);
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d8df,
      metalness: 1.0,
      roughness: 0.07,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.75,
    });
    const chromeSculpture = new THREE.Mesh(chromeGeo, chromeMat);
    sculptureGroup.add(chromeSculpture);

    // Outer dark glass architectural ring
    const glassRingGeo = new THREE.TorusGeometry(2.15, 0.035, 16, 120);
    const glassRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x121418,
      metalness: 0.9,
      roughness: 0.15,
      envMapIntensity: 1.5,
    });
    const glassRing = new THREE.Mesh(glassRingGeo, glassRingMat);
    glassRing.rotation.x = Math.PI * 0.38;
    sculptureGroup.add(glassRing);

    // Precision vermilion orbital hairline
    const accentRingGeo = new THREE.TorusGeometry(2.45, 0.008, 10, 120);
    const accentRingMat = new THREE.MeshBasicMaterial({
      color: 0xff4d2e,
      transparent: true,
      opacity: 0.65,
    });
    const accentRing = new THREE.Mesh(accentRingGeo, accentRingMat);
    accentRing.rotation.x = -Math.PI * 0.3;
    accentRing.rotation.y = Math.PI * 0.2;
    sculptureGroup.add(accentRing);

    // Architectural monolith pillars framing the corridor
    const pillarGeo = new THREE.BoxGeometry(0.45, 7.5, 0.45);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x0a0b0d,
      metalness: 0.85,
      roughness: 0.25,
      envMapIntensity: 0.9,
    });
    const pillars: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      const side = i % 2 === 0 ? -1 : 1;
      const zPos = -3 - Math.floor(i / 2) * 8.5;
      p.position.set(side * (4.6 + (i % 3) * 0.4), 1.4, zPos);
      scene.add(p);
      pillars.push(p);
    }

    // === ACT 02: CURVED 3D GALLERY SCREENS (first 6 projects) ===
    const galleryProjects = PROJECTS.slice(0, 6);
    const galleryGroup = new THREE.Group();
    galleryGroup.position.set(0, 0.35, -16.5);
    scene.add(galleryGroup);

    const screenGeo = new THREE.PlaneGeometry(3.2, 2.0, 24, 16);
    const screenMeshes: THREE.Mesh[] = [];
    const screenTextures: THREE.CanvasTexture[] = [];
    const screenMaterials: THREE.ShaderMaterial[] = [];

    if (!isMobile) {
      const arcRadius = 7.4;
      const totalArc = Math.PI * 0.68;

      galleryProjects.forEach((proj, idx) => {
        const t = galleryProjects.length > 1 ? idx / (galleryProjects.length - 1) : 0.5;
        const angle = (t - 0.5) * totalArc;
        const tex = createProjectScreenTexture(proj);
        screenTextures.push(tex);

        const mat = new THREE.ShaderMaterial({
          vertexShader: galleryVertexShader,
          fragmentShader: galleryFragmentShader,
          uniforms: {
            uTime: { value: 0 },
            uHover: { value: 0 },
            uActive: { value: idx === 0 ? 1 : 0 },
            uTexture: { value: tex },
          },
          side: THREE.DoubleSide,
        });
        screenMaterials.push(mat);

        const mesh = new THREE.Mesh(screenGeo, mat);
        mesh.position.set(
          Math.sin(angle) * arcRadius,
          (idx % 2 === 0 ? 0.12 : -0.12),
          -Math.cos(angle) * arcRadius + arcRadius
        );
        mesh.rotation.y = -angle;
        mesh.userData = { projectIndex: idx };
        galleryGroup.add(mesh);
        screenMeshes.push(mesh);
      });
    }

    // === ACT 03: EXPERIMENTAL CAD / SPATIAL LATTICE ===
    const cadGroup = new THREE.Group();
    cadGroup.position.set(1.6, 0.6, -27);
    scene.add(cadGroup);

    const latticeGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const latticeEdges = new THREE.EdgesGeometry(latticeGeo);
    const latticeMat = new THREE.LineBasicMaterial({
      color: 0xc4c9d4,
      transparent: true,
      opacity: 0.45,
    });
    const lattice = new THREE.LineSegments(latticeEdges, latticeMat);
    cadGroup.add(lattice);

    const innerCadGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerCadMat = new THREE.MeshStandardMaterial({
      color: 0xff4d2e,
      emissive: 0xff4d2e,
      emissiveIntensity: 0.65,
      wireframe: true,
    });
    const innerCad = new THREE.Mesh(innerCadGeo, innerCadMat);
    cadGroup.add(innerCad);

    // Atmospheric dust particles
    const particleCount = isMobile ? 140 : 420;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 26;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10 + 1;
      pPositions[i * 3 + 2] = -Math.random() * 40 + 6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd4d8df,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Pointer, scroll & raycaster state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2(-99, -99);
    let hoveredIndex: number | null = null;
    let scrollProgress = 0;
    let smoothScroll = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
      ndcPointer.x = pointer.targetX;
      ndcPointer.y = pointer.targetY;
    };

    const onClick = () => {
      if (hoveredIndex !== null) {
        onSelectRef.current(hoveredIndex);
      }
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const lookTarget = new THREE.Vector3(0, 0.1, 0);
    const camTargetPos = new THREE.Vector3();
    const camTargetLook = new THREE.Vector3();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;
      smoothScroll += (scrollProgress - smoothScroll) * 0.075;

      if (!prefersReducedMotion) {
        chromeSculpture.rotation.y = elapsed * 0.22 + pointer.x * 0.4;
        chromeSculpture.rotation.x = elapsed * 0.14 + pointer.y * 0.28;
        glassRing.rotation.z = elapsed * 0.18;
        accentRing.rotation.z = -elapsed * 0.14;

        lattice.rotation.y = elapsed * 0.15;
        lattice.rotation.x = elapsed * 0.08;
        innerCad.rotation.y = -elapsed * 0.35;
      }

      // Camera choreography across the 4 acts
      if (smoothScroll < 0.25) {
        const t = smoothScroll / 0.25;
        camTargetPos.set(
          THREE.MathUtils.lerp(0, 0, t) + pointer.x * 0.55,
          THREE.MathUtils.lerp(0.5, 0.65, t) + pointer.y * 0.3,
          THREE.MathUtils.lerp(isMobile ? 7.6 : 6.0, -7.5, t)
        );
        camTargetLook.set(
          THREE.MathUtils.lerp(0.35, 0, t),
          THREE.MathUtils.lerp(0.1, 0.35, t),
          THREE.MathUtils.lerp(0, -16.5, t)
        );
      } else if (smoothScroll < 0.55) {
        // Gallery Act: subtly pan toward active project screen
        const activeIdx = activeIdxRef.current;
        const tProj =
          galleryProjects.length > 1
            ? activeIdx / (galleryProjects.length - 1)
            : 0.5;
        const angle = (tProj - 0.5) * Math.PI * 0.68;

        camTargetPos.set(
          Math.sin(angle) * 2.1 + pointer.x * 0.35,
          0.55 + pointer.y * 0.2,
          -9.2
        );
        camTargetLook.set(
          Math.sin(angle) * 7.4,
          0.35,
          -16.5 - Math.cos(angle) * 7.4 + 7.4
        );
      } else if (smoothScroll < 0.8) {
        const t = (smoothScroll - 0.55) / 0.25;
        camTargetPos.set(
          THREE.MathUtils.lerp(0, -2.4, t) + pointer.x * 0.45,
          THREE.MathUtils.lerp(0.55, 1.4, t) + pointer.y * 0.25,
          THREE.MathUtils.lerp(-9.2, -21.5, t)
        );
        camTargetLook.set(
          THREE.MathUtils.lerp(0, 1.4, t),
          THREE.MathUtils.lerp(0.35, 0.6, t),
          THREE.MathUtils.lerp(-16.5, -27, t)
        );
      } else {
        const t = (smoothScroll - 0.8) / 0.2;
        camTargetPos.set(
          THREE.MathUtils.lerp(-2.4, 0, t) + pointer.x * 0.4,
          THREE.MathUtils.lerp(1.4, 0.9, t) + pointer.y * 0.2,
          THREE.MathUtils.lerp(-21.5, -31.5, t)
        );
        camTargetLook.set(0, 0.4, -40);
      }

      camera.position.lerp(camTargetPos, 0.08);
      lookTarget.lerp(camTargetLook, 0.08);
      camera.lookAt(lookTarget);

      // Raycast gallery screens on desktop during gallery act
      if (!isMobile && screenMeshes.length > 0 && smoothScroll > 0.16 && smoothScroll < 0.6) {
        raycaster.setFromCamera(ndcPointer, camera);
        const hits = raycaster.intersectObjects(screenMeshes);
        const nextHover =
          hits.length > 0 ? (hits[0].object.userData.projectIndex as number) : null;
        if (nextHover !== hoveredIndex) {
          hoveredIndex = nextHover;
          onHoverRef.current?.(hoveredIndex);
        }
      } else if (hoveredIndex !== null) {
        hoveredIndex = null;
        onHoverRef.current?.(null);
      }

      // Update GLSL shader uniforms
      screenMaterials.forEach((mat, idx) => {
        mat.uniforms.uTime.value = elapsed;
        const targetHover = hoveredIndex === idx ? 1 : 0;
        const targetActive = activeIdxRef.current === idx ? 1 : 0;
        mat.uniforms.uHover.value = THREE.MathUtils.lerp(
          mat.uniforms.uHover.value,
          targetHover,
          0.1
        );
        mat.uniforms.uActive.value = THREE.MathUtils.lerp(
          mat.uniforms.uActive.value,
          targetActive,
          0.1
        );
      });

      renderer.render(scene, camera);
    };

    animate();
    onReady?.();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      envMap.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      chromeGeo.dispose();
      chromeMat.dispose();
      glassRingGeo.dispose();
      glassRingMat.dispose();
      accentRingGeo.dispose();
      accentRingMat.dispose();
      pillarGeo.dispose();
      pillarMat.dispose();
      screenGeo.dispose();
      screenTextures.forEach((t) => t.dispose());
      screenMaterials.forEach((m) => m.dispose());
      latticeGeo.dispose();
      latticeEdges.dispose();
      latticeMat.dispose();
      innerCadGeo.dispose();
      innerCadMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_60%_40%,rgba(196,201,212,0.08),#030304_65%)]"
    />
  );
}

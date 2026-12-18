"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Locale } from "@/content/portfolio";

type LayerMode = "assembled" | "exploded";

interface HeroSplineSceneProps {
  locale: Locale;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, "rgba(22, 22, 21, 0.18)");
    grad.addColorStop(0.55, "rgba(22, 22, 21, 0.06)");
    grad.addColorStop(1, "rgba(22, 22, 21, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function HeroSplineScene({ locale }: HeroSplineSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<LayerMode>("assembled");
  const [mode, setMode] = useState<LayerMode>("assembled");
  const [isDragging, setIsDragging] = useState(false);

  const selectMode = (next: LayerMode) => {
    modeRef.current = next;
    setMode(next);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // Warm studio 3-point lighting
    const keyLight = new THREE.DirectionalLight(0xfffdf8, 2.1);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe8ecf2, 1.1);
    fillLight.position.set(-6, -2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf5e6c8, 1.0);
    rimLight.position.set(-2, 4, -5);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const monolith = new THREE.Group();
    monolith.rotation.set(0.32, -0.48, 0.08);
    rootGroup.add(monolith);

    // Architectural Studio PBR Materials
    const charcoalMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a18,
      roughness: 0.36,
      metalness: 0.62,
      clearcoat: 0.2,
      envMapIntensity: 1.1,
    });

    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f2ec,
      roughness: 0.32,
      metalness: 0.04,
      clearcoat: 0.35,
      envMapIntensity: 0.95,
    });

    const stoneMat = new THREE.MeshPhysicalMaterial({
      color: 0xe3dfd5,
      roughness: 0.38,
      metalness: 0.06,
      envMapIntensity: 0.9,
    });

    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xb0925e,
      roughness: 0.26,
      metalness: 0.82,
      clearcoat: 0.3,
      envMapIntensity: 1.25,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xebe8df,
      roughness: 0.14,
      metalness: 0.02,
      transmission: 0.58,
      thickness: 0.9,
      ior: 1.45,
      transparent: true,
      opacity: 0.92,
      envMapIntensity: 1.2,
    });

    const geometries: THREE.BufferGeometry[] = [];
    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };

    const layers: Array<{
      group: THREE.Group;
      zAssembled: number;
      zExploded: number;
    }> = [];

    const addLayer = (zAssembled: number, zExploded: number) => {
      const group = new THREE.Group();
      group.position.z = zAssembled;
      monolith.add(group);
      layers.push({ group, zAssembled, zExploded });
      return group;
    };

    // Layer 0: Base Charcoal Aluminum Chassis
    const layer0 = addLayer(-0.22, -0.68);
    const chassis = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(3.1, 2.15, 0.14, 4, 0.06)),
      charcoalMat
    );
    layer0.add(chassis);

    // Layer 1: Structural Canvas & Top Navigation Bar
    const layer1 = addLayer(-0.05, -0.18);
    const innerCanvas = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(2.86, 1.92, 0.08, 4, 0.04)),
      stoneMat
    );
    layer1.add(innerCanvas);

    const headerStrip = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(2.66, 0.22, 0.08, 3, 0.03)),
      ceramicMat
    );
    headerStrip.position.set(0, 0.72, 0.04);
    layer1.add(headerStrip);

    const pinGeo = registerGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 16));
    [-1.16, -1.06, -0.96].forEach((px) => {
      const pin = new THREE.Mesh(pinGeo, brassMat);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(px, 0.72, 0.08);
      layer1.add(pin);
    });

    // Layer 2: Editorial Asymmetric Content Grid & Bento Modules
    const layer2 = addLayer(0.1, 0.32);
    const heroTextBlock = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(1.18, 0.78, 0.1, 4, 0.03)),
      ceramicMat
    );
    heroTextBlock.position.set(-0.72, 0.1, 0);
    layer2.add(heroTextBlock);

    const heroVisualBlock = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(1.34, 0.78, 0.1, 4, 0.03)),
      charcoalMat
    );
    heroVisualBlock.position.set(0.66, 0.1, 0);
    layer2.add(heroVisualBlock);

    const cardGeo = registerGeo(new RoundedBoxGeometry(0.82, 0.44, 0.09, 4, 0.03));
    [-0.9, 0, 0.9].forEach((cx, i) => {
      const card = new THREE.Mesh(cardGeo, i === 2 ? brassMat : ceramicMat);
      card.position.set(cx, -0.62, 0);
      layer2.add(card);
    });

    // Layer 3: Floating Frosted Mineral Glass Viewport & Brass Accent Bar
    const layer3 = addLayer(0.24, 0.82);
    const glassPane = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(1.24, 0.68, 0.06, 4, 0.03)),
      glassMat
    );
    glassPane.position.set(0.66, 0.1, 0);
    layer3.add(glassPane);

    const ctaBar = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(0.52, 0.12, 0.06, 3, 0.025)),
      brassMat
    );
    ctaBar.position.set(-1.04, -0.14, 0);
    layer3.add(ctaBar);

    // Soft Neutral Contact Shadow
    const shadowTex = createSoftShadowTexture();
    const shadowGeo = registerGeo(new THREE.PlaneGeometry(4.2, 4.2));
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.78;
    scene.add(shadowPlane);

    // Pointer Drag & Click Interaction
    let pointerX = 0;
    let pointerY = 0;
    let dragging = false;
    let prevClientX = 0;
    let prevClientY = 0;
    let dragRotX = 0;
    let dragRotY = 0;
    let velX = 0;
    let velY = 0;
    let pointerDownTime = 0;
    let totalMoveDist = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);

      if (dragging) {
        const dx = e.clientX - prevClientX;
        const dy = e.clientY - prevClientY;
        totalMoveDist += Math.hypot(dx, dy);
        velY = dx * 0.008;
        velX = dy * 0.008;
        dragRotY += velY;
        dragRotX = Math.max(-0.85, Math.min(0.85, dragRotX + velX));
        prevClientX = e.clientX;
        prevClientY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      setIsDragging(true);
      pointerDownTime = performance.now();
      totalMoveDist = 0;
      prevClientX = e.clientX;
      prevClientY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = (e: PointerEvent) => {
      const elapsed = performance.now() - pointerDownTime;
      if (elapsed < 240 && totalMoveDist < 8) {
        const next: LayerMode =
          modeRef.current === "assembled" ? "exploded" : "assembled";
        selectMode(next);
      }
      dragging = false;
      setIsDragging(false);
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      if (!dragging) {
        pointerX = 0;
        pointerY = 0;
      }
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const motionScale = prefersReducedMotion ? 0 : 1;
      const currentMode = modeRef.current;

      if (!dragging) {
        dragRotY += velY;
        dragRotX = Math.max(-0.85, Math.min(0.85, dragRotX + velX));
        velX *= 0.92;
        velY *= 0.92;
      }

      const floatY = Math.sin(t * 1.1) * 0.06 * motionScale;
      rootGroup.position.y = floatY + 0.08;

      const idleSweepY = Math.sin(t * 0.45) * 0.14 * motionScale;
      const targetRotY = dragRotY + pointerX * 0.24 + idleSweepY;
      const targetRotX =
        dragRotX - pointerY * 0.16 + Math.cos(t * 0.4) * 0.035 * motionScale;

      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

      for (const layer of layers) {
        const targetZ =
          currentMode === "exploded" ? layer.zExploded : layer.zAssembled;
        layer.group.position.z += (targetZ - layer.group.position.z) * 0.09;
      }

      const shadowScale = 1 - floatY * 0.35;
      shadowPlane.scale.setScalar(shadowScale);
      shadowMat.opacity = 0.88 - floatY * 0.45;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);

      for (const g of geometries) g.dispose();
      shadowTex.dispose();
      charcoalMat.dispose();
      ceramicMat.dispose();
      stoneMat.dispose();
      brassMat.dispose();
      glassMat.dispose();
      shadowMat.dispose();
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const labels =
    locale === "tr"
      ? {
          assembled: "Birleşik",
          exploded: "Katmanlı",
          hint: "Sürükle · Tıkla",
          aria: "Fare ile döndürülebilen etkileşimli 3D arayüz katmanı",
          groupAria: "3D Katman Görünümü",
        }
      : {
          assembled: "Assembled",
          exploded: "Exploded",
          hint: "Drag to rotate · Click layers",
          aria: "Interactive 3D architectural web layout sculpture",
          groupAria: "3D Layer Mode",
        };

  return (
    <div className="relative w-full">
      <div className="relative aspect-[11/10] w-full">
        <div
          ref={containerRef}
          role="img"
          aria-label={labels.aria}
          className={`h-full w-full touch-none select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        />
      </div>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="font-mono text-[11px] text-[#827F78]">
          {labels.hint}
        </span>

        <div
          role="group"
          aria-label={labels.groupAria}
          className="inline-flex items-center rounded-md border border-[#DFDCD4] bg-white p-0.5"
        >
          <button
            type="button"
            onClick={() => selectMode("assembled")}
            aria-pressed={mode === "assembled"}
            className={`rounded-sm px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              mode === "assembled"
                ? "bg-[#161615] text-[#F7F6F2]"
                : "text-[#6E6C66] hover:text-[#161615]"
            }`}
          >
            {labels.assembled}
          </button>
          <button
            type="button"
            onClick={() => selectMode("exploded")}
            aria-pressed={mode === "exploded"}
            className={`rounded-sm px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              mode === "exploded"
                ? "bg-[#161615] text-[#F7F6F2]"
                : "text-[#6E6C66] hover:text-[#161615]"
            }`}
          >
            {labels.exploded}
          </button>
        </div>
      </div>
    </div>
  );
}

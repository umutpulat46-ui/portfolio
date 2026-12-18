"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Locale } from "@/content/portfolio";

type LayerMode = "assembled" | "exploded";
type FinishMode = "silver" | "carbon" | "titanium";

interface HeroSplineSceneProps {
  locale: Locale;
}

interface FinishPalette {
  body: number;
  bodyRoughness: number;
  bodyMetalness: number;
  dialBg: string;
  dialTick: string;
  dialText: string;
  platter: number;
  bezel: number;
  bezelMetalness: number;
  bezelRoughness: number;
  accent: number;
  accentRoughness: number;
  accentMetalness: number;
  stator: number;
}

const FINISH_PALETTES: Record<FinishMode, FinishPalette> = {
  silver: {
    body: 0xe5e3dc,
    bodyRoughness: 0.28,
    bodyMetalness: 0.72,
    dialBg: "#1b1b1a",
    dialTick: "#eceae2",
    dialText: "#9f9b90",
    platter: 0x1b1b1a,
    bezel: 0xd0cdc3,
    bezelMetalness: 0.84,
    bezelRoughness: 0.22,
    accent: 0xd94e28,
    accentRoughness: 0.28,
    accentMetalness: 0.2,
    stator: 0x3b3a36,
  },
  carbon: {
    body: 0x1a1a19,
    bodyRoughness: 0.34,
    bodyMetalness: 0.58,
    dialBg: "#f2efe7",
    dialTick: "#1a1a19",
    dialText: "#6f6b62",
    platter: 0x242422,
    bezel: 0xc5a059,
    bezelMetalness: 0.85,
    bezelRoughness: 0.24,
    accent: 0xc5a059,
    accentRoughness: 0.24,
    accentMetalness: 0.85,
    stator: 0x2c2b28,
  },
  titanium: {
    body: 0x9c978e,
    bodyRoughness: 0.26,
    bodyMetalness: 0.78,
    dialBg: "#f3f0e8",
    dialTick: "#2c2a26",
    dialText: "#7a756c",
    platter: 0x2d2c29,
    bezel: 0xb56942,
    bezelMetalness: 0.82,
    bezelRoughness: 0.24,
    accent: 0xb56942,
    accentRoughness: 0.24,
    accentMetalness: 0.78,
    stator: 0x5c5850,
  },
};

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
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, "rgba(22, 22, 21, 0.22)");
    grad.addColorStop(0.55, "rgba(22, 22, 21, 0.07)");
    grad.addColorStop(1, "rgba(22, 22, 21, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function drawPrecisionDialTexture(
  canvas: HTMLCanvasElement,
  palette: FinishPalette
) {
  const size = 1024;
  if (canvas.width !== size) canvas.width = size;
  if (canvas.height !== size) canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = palette.dialBg;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric lathe grooves
  ctx.strokeStyle = palette.dialTick;
  ctx.globalAlpha = 0.1;
  for (const r of [180, 260, 340, 420, 470]) {
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 120 crisp radial degree ticks
  for (let i = 0; i < 120; i++) {
    const angle = (i / 120) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0 && !isMajor;

    const rOuter = 456;
    const rInner = isMajor ? 404 : isMid ? 420 : 434;

    ctx.strokeStyle = palette.dialTick;
    ctx.globalAlpha = isMajor ? 0.92 : isMid ? 0.55 : 0.28;
    ctx.lineWidth = isMajor ? 4 : isMid ? 2.5 : 1.5;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
    ctx.stroke();
  }

  // Clean mono technical numerals at 60-degree intervals
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = palette.dialText;
  ctx.font = "500 28px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const labels = ["00", "60", "120", "180", "240", "300"];
  labels.forEach((label, idx) => {
    const angle = (idx / 6) * Math.PI * 2 - Math.PI / 2;
    const rLabel = 362;
    ctx.fillText(
      label,
      cx + Math.cos(angle) * rLabel,
      cy + Math.sin(angle) * rLabel
    );
  });

  ctx.globalAlpha = 1;
}

export function HeroSplineScene({ locale }: HeroSplineSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<LayerMode>("assembled");
  const finishRef = useRef<FinishMode>("silver");
  const boostVelRef = useRef(0);
  const applyFinishRef = useRef<((next: FinishMode) => void) | null>(null);

  const [mode, setMode] = useState<LayerMode>("assembled");
  const [finish, setFinish] = useState<FinishMode>("silver");
  const [isDragging, setIsDragging] = useState(false);

  const selectMode = (next: LayerMode) => {
    modeRef.current = next;
    setMode(next);
    boostVelRef.current = 0.08;
  };

  const selectFinish = (next: FinishMode) => {
    finishRef.current = next;
    setFinish(next);
    boostVelRef.current = 0.14;
    applyFinishRef.current?.(next);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.2, 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // Studio 3-point lighting
    const keyLight = new THREE.DirectionalLight(0xfffdf8, 2.3);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe6ecf4, 1.15);
    fillLight.position.set(-6, -2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf6e7cb, 1.1);
    rimLight.position.set(-2, 4, -5);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const assembly = new THREE.Group();
    assembly.rotation.set(0.48, -0.42, 0.06);
    rootGroup.add(assembly);

    const initialPalette = FINISH_PALETTES[finishRef.current];

    // PBR Materials
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.body,
      roughness: initialPalette.bodyRoughness,
      metalness: initialPalette.bodyMetalness,
      clearcoat: 0.25,
      envMapIntensity: 1.15,
    });

    const platterMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.platter,
      roughness: 0.28,
      metalness: 0.65,
      clearcoat: 0.35,
      envMapIntensity: 1.2,
    });

    const bezelMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.bezel,
      roughness: initialPalette.bezelRoughness,
      metalness: initialPalette.bezelMetalness,
      clearcoat: 0.35,
      envMapIntensity: 1.3,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.accent,
      roughness: initialPalette.accentRoughness,
      metalness: initialPalette.accentMetalness,
      clearcoat: 0.4,
      envMapIntensity: 1.2,
    });

    const statorMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.stator,
      roughness: 0.34,
      metalness: 0.72,
      envMapIntensity: 1.1,
    });

    const steelMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8d6cf,
      roughness: 0.22,
      metalness: 0.88,
      envMapIntensity: 1.3,
    });

    const darkRecessMat = new THREE.MeshStandardMaterial({
      color: 0x131312,
      roughness: 0.6,
      metalness: 0.3,
    });

    const crystalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f2ec,
      roughness: 0.04,
      metalness: 0.0,
      transmission: 0.9,
      thickness: 1.4,
      ior: 1.52,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.96,
      envMapIntensity: 1.35,
    });

    // Procedural 120-tick precision dial texture
    const dialCanvas = document.createElement("canvas");
    drawPrecisionDialTexture(dialCanvas, initialPalette);
    const dialTexture = new THREE.CanvasTexture(dialCanvas);
    dialTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    dialTexture.colorSpace = THREE.SRGBColorSpace;
    dialTexture.needsUpdate = true;

    const dialMat = new THREE.MeshStandardMaterial({
      map: dialTexture,
      roughness: 0.42,
      metalness: 0.15,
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
      assembly.add(group);
      layers.push({ group, zAssembled, zExploded });
      return group;
    };

    // Layer 0: Base Unibody CNC Deck + 4 Hex-Socket Screws + 3 Tactile Switches
    const layer0 = addLayer(-0.24, -0.85);
    const deck = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(3.0, 2.35, 0.26, 5, 0.08)),
      bodyMat
    );
    layer0.add(deck);

    // Subtle upper deck groove channel
    const recessWell = new THREE.Mesh(
      registerGeo(new THREE.CylinderGeometry(0.92, 0.92, 0.04, 64)),
      darkRecessMat
    );
    recessWell.rotation.x = Math.PI / 2;
    recessWell.position.set(0, 0.12, 0.12);
    layer0.add(recessWell);

    // 4 Corner Hex-Socket Screws
    const screwHeadGeo = registerGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 24));
    const screwSocketGeo = registerGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 6));
    const screwCorners: Array<[number, number]> = [
      [-1.26, 0.96],
      [1.26, 0.96],
      [-1.26, -0.96],
      [1.26, -0.96],
    ];
    for (const [sx, sy] of screwCorners) {
      const head = new THREE.Mesh(screwHeadGeo, steelMat);
      head.rotation.x = Math.PI / 2;
      head.position.set(sx, sy, 0.13);
      layer0.add(head);

      const socket = new THREE.Mesh(screwSocketGeo, darkRecessMat);
      socket.rotation.x = Math.PI / 2;
      socket.position.set(sx, sy, 0.138);
      layer0.add(socket);
    }

    // 3 Tactile Control Switches along bottom edge
    const switchGeo = registerGeo(new RoundedBoxGeometry(0.32, 0.16, 0.1, 3, 0.025));
    const switchBezelGeo = registerGeo(new RoundedBoxGeometry(0.38, 0.21, 0.04, 2, 0.02));
    [-0.95, -0.5, -0.05].forEach((kx, idx) => {
      const bezel = new THREE.Mesh(switchBezelGeo, darkRecessMat);
      bezel.position.set(kx, -0.94, 0.125);
      layer0.add(bezel);

      const keycap = new THREE.Mesh(
        switchGeo,
        idx === 0 ? accentMat : steelMat
      );
      keycap.position.set(kx, -0.94, 0.155);
      layer0.add(keycap);
    });

    // Bottom-right status slit detail
    const slitGeo = registerGeo(new RoundedBoxGeometry(0.56, 0.05, 0.04, 2, 0.015));
    const slit = new THREE.Mesh(slitGeo, darkRecessMat);
    slit.position.set(0.74, -0.94, 0.13);
    layer0.add(slit);

    // Layer 1: Turbine Stator Sub-Frame (12 Radial Machined Blades)
    const layer1 = addLayer(-0.06, -0.3);
    const statorRing = new THREE.Mesh(
      registerGeo(new THREE.TorusGeometry(0.84, 0.04, 20, 72)),
      statorMat
    );
    statorRing.position.set(0, 0.12, 0);
    layer1.add(statorRing);

    const bladeGeo = registerGeo(new THREE.BoxGeometry(0.06, 0.34, 0.07));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, statorMat);
      blade.position.set(Math.cos(a) * 0.62, 0.12 + Math.sin(a) * 0.62, 0);
      blade.rotation.z = a + Math.PI / 2 + 0.32;
      layer1.add(blade);
    }

    // Layer 2: 120-Tick Precision Dial & Spinning Inertia Flywheel
    const layer2 = addLayer(0.08, 0.22);
    const dialPlate = new THREE.Mesh(
      registerGeo(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 72)),
      dialMat
    );
    dialPlate.rotation.x = Math.PI / 2;
    dialPlate.position.set(0, 0.12, -0.02);
    layer2.add(dialPlate);

    const outerBezel = new THREE.Mesh(
      registerGeo(new THREE.TorusGeometry(0.86, 0.055, 24, 96)),
      bezelMat
    );
    outerBezel.position.set(0, 0.12, 0.01);
    layer2.add(outerBezel);

    // Spinning Flywheel Group
    const rotorGroup = new THREE.Group();
    rotorGroup.position.set(0, 0.12, 0.04);
    layer2.add(rotorGroup);

    const rotorPlatter = new THREE.Mesh(
      registerGeo(new THREE.CylinderGeometry(0.58, 0.58, 0.07, 64)),
      platterMat
    );
    rotorPlatter.rotation.x = Math.PI / 2;
    rotorGroup.add(rotorPlatter);

    // 6 Machined Balance Ports / Spokes
    const portGeo = registerGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 24));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const port = new THREE.Mesh(portGeo, steelMat);
      port.rotation.x = Math.PI / 2;
      port.position.set(Math.cos(a) * 0.39, Math.sin(a) * 0.39, 0.005);
      rotorGroup.add(port);
    }

    // Accent Index Needle on Flywheel
    const needle = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(0.045, 0.42, 0.04, 2, 0.01)),
      accentMat
    );
    needle.position.set(0, 0.34, 0.04);
    rotorGroup.add(needle);

    // Layer 3: Articulated Optical Sensor Bridge
    const layer3 = addLayer(0.2, 0.58);
    const pivotPost = new THREE.Mesh(
      registerGeo(new THREE.CylinderGeometry(0.11, 0.13, 0.12, 32)),
      bezelMat
    );
    pivotPost.rotation.x = Math.PI / 2;
    pivotPost.position.set(1.02, 0.72, 0);
    layer3.add(pivotPost);

    const sensorArm = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(0.68, 0.1, 0.06, 3, 0.02)),
      steelMat
    );
    sensorArm.position.set(0.74, 0.54, 0.03);
    sensorArm.rotation.z = 0.56;
    layer3.add(sensorArm);

    const sensorTip = new THREE.Mesh(
      registerGeo(new RoundedBoxGeometry(0.14, 0.14, 0.08, 3, 0.02)),
      accentMat
    );
    sensorTip.position.set(0.47, 0.37, 0.03);
    sensorTip.rotation.z = 0.56;
    layer3.add(sensorTip);

    // Layer 4: Knurled Retaining Collar & Refractive Crystal Glass Dome
    const layer4 = addLayer(0.26, 0.95);
    const collar = new THREE.Mesh(
      registerGeo(new THREE.TorusGeometry(0.26, 0.035, 20, 64)),
      bezelMat
    );
    collar.position.set(0, 0.12, 0);
    layer4.add(collar);

    const crystalDome = new THREE.Mesh(
      registerGeo(new THREE.SphereGeometry(0.25, 48, 32)),
      crystalGlassMat
    );
    crystalDome.scale.set(1, 1, 0.42);
    crystalDome.position.set(0, 0.12, 0.02);
    layer4.add(crystalDome);

    // Soft Neutral Contact Shadow
    const shadowTex = createSoftShadowTexture();
    const shadowGeo = registerGeo(new THREE.PlaneGeometry(4.6, 4.6));
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.92;
    scene.add(shadowPlane);

    // Live finish switcher hook
    applyFinishRef.current = (next: FinishMode) => {
      const p = FINISH_PALETTES[next];
      bodyMat.color.setHex(p.body);
      bodyMat.roughness = p.bodyRoughness;
      bodyMat.metalness = p.bodyMetalness;

      platterMat.color.setHex(p.platter);
      bezelMat.color.setHex(p.bezel);
      bezelMat.metalness = p.bezelMetalness;
      bezelMat.roughness = p.bezelRoughness;

      accentMat.color.setHex(p.accent);
      accentMat.roughness = p.accentRoughness;
      accentMat.metalness = p.accentMetalness;

      statorMat.color.setHex(p.stator);

      drawPrecisionDialTexture(dialCanvas, p);
      dialTexture.needsUpdate = true;
    };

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
    const startTime = performance.now();
    let lastTime = startTime;

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = (now - startTime) / 1000;
      const motionScale = prefersReducedMotion ? 0 : 1;
      const currentMode = modeRef.current;

      if (!dragging) {
        dragRotY += velY;
        dragRotX = Math.max(-0.85, Math.min(0.85, dragRotX + velX));
        velX *= 0.92;
        velY *= 0.92;
      }

      // Spin inertia flywheel
      boostVelRef.current *= 0.94;
      rotorGroup.rotation.z -=
        (0.45 * motionScale + boostVelRef.current * 14) * dt;

      const floatY = Math.sin(t * 1.1) * 0.055 * motionScale;
      rootGroup.position.y = floatY + 0.06;

      const idleSweepY = Math.sin(t * 0.42) * 0.12 * motionScale;
      const targetRotY = dragRotY + pointerX * 0.24 + idleSweepY;
      const targetRotX =
        dragRotX - pointerY * 0.16 + Math.cos(t * 0.38) * 0.03 * motionScale;

      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

      for (const layer of layers) {
        const targetZ =
          currentMode === "exploded" ? layer.zExploded : layer.zAssembled;
        layer.group.position.z += (targetZ - layer.group.position.z) * 0.09;
      }

      const shadowScale = 1 - floatY * 0.35;
      shadowPlane.scale.setScalar(shadowScale);
      shadowMat.opacity = 0.9 - floatY * 0.45;

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      applyFinishRef.current = null;
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);

      for (const g of geometries) g.dispose();
      dialTexture.dispose();
      shadowTex.dispose();
      bodyMat.dispose();
      platterMat.dispose();
      bezelMat.dispose();
      accentMat.dispose();
      statorMat.dispose();
      steelMat.dispose();
      darkRecessMat.dispose();
      crystalGlassMat.dispose();
      dialMat.dispose();
      shadowMat.dispose();
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const uiByLocale: Record<
    Locale,
    {
      assembled: string;
      exploded: string;
      hint: string;
      finishes: Record<FinishMode, string>;
      aria: string;
      layerGroupAria: string;
      finishGroupAria: string;
    }
  > = {
    en: {
      assembled: "Assembled",
      exploded: "Exploded",
      hint: "Drag to rotate · Click to expand",
      finishes: { silver: "Silver", carbon: "Carbon", titanium: "Titanium" },
      aria: "Interactive 3D precision rotor assembly in Three.js",
      layerGroupAria: "3D Assembly View",
      finishGroupAria: "3D Material Finish",
    },
    de: {
      assembled: "Montiert",
      exploded: "Explodiert",
      hint: "Ziehen · Klicken für Ansicht",
      finishes: { silver: "Silber", carbon: "Carbon", titanium: "Titan" },
      aria: "Interaktive 3D-Rotor-Baugruppe in Three.js",
      layerGroupAria: "3D-Baugruppenansicht",
      finishGroupAria: "3D-Materialwahl",
    },
    es: {
      assembled: "Ensamblado",
      exploded: "Despiece",
      hint: "Arrastra · Clic para despiece",
      finishes: { silver: "Plata", carbon: "Carbono", titanium: "Titanio" },
      aria: "Conjunto mecánico 3D interactivo en Three.js",
      layerGroupAria: "Vista de capas 3D",
      finishGroupAria: "Acabado de material 3D",
    },
    tr: {
      assembled: "Birleşik",
      exploded: "Katmanlı",
      hint: "Sürükle · Tıkla katman aç",
      finishes: { silver: "Gümüş", carbon: "Karbon", titanium: "Titanyum" },
      aria: "Three.js ile etkileşimli 3D mekanik rotor modeli",
      layerGroupAria: "3D Katman Görünümü",
      finishGroupAria: "3D Malzeme Seçimi",
    },
  };

  const labels = uiByLocale[locale];

  return (
    <div className="rounded-lg border border-[#DFDCD4] bg-gradient-to-b from-white to-[#EFECE5] p-3 shadow-2xs">
      <div className="flex items-center justify-between gap-2 px-1 pb-1">
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#827F78]">
          Three.js · Interactive PBR
        </span>

        <div
          role="group"
          aria-label={labels.layerGroupAria}
          className="inline-flex items-center rounded-md border border-[#DFDCD4] bg-white p-0.5"
        >
          <button
            type="button"
            onClick={() => selectMode("assembled")}
            aria-pressed={mode === "assembled"}
            className={`rounded-sm px-2 py-0.5 font-mono text-[10.5px] font-medium transition-colors ${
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
            className={`rounded-sm px-2 py-0.5 font-mono text-[10.5px] font-medium transition-colors ${
              mode === "exploded"
                ? "bg-[#161615] text-[#F7F6F2]"
                : "text-[#6E6C66] hover:text-[#161615]"
            }`}
          >
            {labels.exploded}
          </button>
        </div>
      </div>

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

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DFD7]/80 px-1 pt-2.5">
        <div
          role="group"
          aria-label={labels.finishGroupAria}
          className="inline-flex items-center gap-1"
        >
          {(["silver", "carbon", "titanium"] as FinishMode[]).map((f) => {
            const active = finish === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => selectFinish(f)}
                aria-pressed={active}
                className={`rounded-sm border px-2 py-0.5 font-mono text-[10.5px] font-medium transition-colors ${
                  active
                    ? "border-[#161615] bg-[#161615] text-[#F7F6F2]"
                    : "border-[#DFDCD4] bg-white text-[#52504C] hover:border-[#161615]"
                }`}
              >
                {labels.finishes[f]}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10.5px] text-[#827F78]">
          {labels.hint}
        </span>
      </div>
    </div>
  );
}

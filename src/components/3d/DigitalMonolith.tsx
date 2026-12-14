import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MonolithFallback } from './MonolithFallback';

interface DigitalMonolithProps {
  className?: string;
}

/**
 * Constructs the monumental open-channel geometric capital "R" matching the
 * reference glass-and-dark-chrome sculpture:
 * - Overhanging top horizontal bar with sleek open notch on the left
 * - Generous curved upper-right bowl
 * - Bold vertical left stem and diagonal right leg standing flush at y = -1.65
 */
function createSculptedRShape(): THREE.Shape {
  const s = new THREE.Shape();

  // Start at bottom-left of vertical stem (with subtle corner rounding)
  s.moveTo(-1.12, -1.65);
  // Bottom flat foot of vertical stem
  s.lineTo(-0.52, -1.65);
  s.quadraticCurveTo(-0.46, -1.65, -0.46, -1.58);
  // Inner right face of vertical stem up to junction with diagonal leg
  s.lineTo(-0.46, -0.36);
  // Smooth inner crotch into diagonal right leg
  s.quadraticCurveTo(-0.46, -0.26, -0.39, -0.36);
  // Inner edge of diagonal right leg down to pedestal
  s.lineTo(0.45, -1.59);
  s.quadraticCurveTo(0.49, -1.65, 0.56, -1.65);
  // Bottom flat foot of diagonal right leg
  s.lineTo(1.22, -1.65);
  s.quadraticCurveTo(1.3, -1.65, 1.26, -1.58);
  // Outer edge of diagonal right leg up to bowl waist
  s.lineTo(0.44, -0.14);
  s.quadraticCurveTo(0.4, -0.06, 0.5, -0.02);

  // Outer sweeping upper-right bowl curve
  s.bezierCurveTo(1.16, 0.16, 1.36, 0.54, 1.36, 0.88);
  s.bezierCurveTo(1.36, 1.4, 0.94, 1.66, 0.24, 1.66);

  // Top horizontal bar extending left
  s.lineTo(-1.12, 1.66);
  s.quadraticCurveTo(-1.18, 1.66, -1.18, 1.6);
  // Left face of top overhanging bar
  s.lineTo(-1.18, 1.06);
  s.quadraticCurveTo(-1.18, 1.0, -1.12, 1.0);

  // Inner channel underside of top bar into inner bowl curve
  s.lineTo(0.14, 1.0);
  s.bezierCurveTo(0.56, 1.0, 0.68, 0.84, 0.68, 0.67);
  s.bezierCurveTo(0.68, 0.49, 0.54, 0.34, 0.14, 0.34);

  // Horizontal mid-bridge back to left edge of vertical stem
  s.lineTo(-1.12, 0.34);
  s.quadraticCurveTo(-1.18, 0.34, -1.18, 0.28);

  // Outer left vertical face down to pedestal
  s.lineTo(-1.18, -1.59);
  s.quadraticCurveTo(-1.18, -1.65, -1.12, -1.65);

  return s;
}

/**
 * Generates a soft volumetric beam / radial atmospheric glow texture on an
 * offscreen canvas for smooth additive studio illumination with zero hard edges.
 */
function createGlowTexture(
  stops: Array<[number, string]>,
  size = 512,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a subtle radial brushed-metal roughness/bump feel for the circular
 * dark chrome pedestal top deck.
 */
function createBrushedPedestalTexture(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#242933';
    ctx.fillRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;
    for (let r = 8; r < size / 2; r += 2) {
      const shade = 26 + Math.floor(Math.sin(r * 0.45) * 10 + (r / size) * 28);
      ctx.strokeStyle = `rgb(${shade}, ${shade + 4}, ${shade + 10})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function DigitalMonolith({ className = '' }: DigitalMonolithProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      setWebglFailed(true);
      return;
    }

    // Detect software WebGL (SwiftShader / llvmpipe) to optimize shaders & pacing
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
      : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererStr,
    );

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1.25 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    // Scene & Studio IBL Environment
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.035);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Camera framed slightly off-center for dramatic monumental sculpture presence
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.set(0.55, 0.28, 8.75);
    camera.lookAt(0.05, -0.18, 0);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // --- 1. VOLUMETRIC BACKGROUND STUDIO LIGHT BEAMS ---
    const beamGroup = new THREE.Group();
    scene.add(beamGroup);

    const emeraldBeamTex = trackTex(
      createGlowTexture([
        [0, 'rgba(200, 255, 22, 0.42)'],
        [0.24, 'rgba(62, 232, 82, 0.30)'],
        [0.54, 'rgba(16, 170, 96, 0.12)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]),
    );
    const emeraldBeamGeo = trackGeo(new THREE.PlaneGeometry(8.6, 2.9));
    const emeraldBeamMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: emeraldBeamTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const emeraldBeamMesh = new THREE.Mesh(emeraldBeamGeo, emeraldBeamMat);
    emeraldBeamMesh.position.set(0.35, 0.45, -2.2);
    emeraldBeamMesh.rotation.z = 0.68; // Sweeping diagonal beam from top-right to bottom-left
    beamGroup.add(emeraldBeamMesh);

    const cyanHaloTex = trackTex(
      createGlowTexture([
        [0, 'rgba(42, 205, 255, 0.34)'],
        [0.32, 'rgba(22, 132, 255, 0.20)'],
        [0.65, 'rgba(12, 60, 160, 0.06)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]),
    );
    const cyanHaloGeo = trackGeo(new THREE.PlaneGeometry(6.4, 5.4));
    const cyanHaloMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: cyanHaloTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const cyanHaloMesh = new THREE.Mesh(cyanHaloGeo, cyanHaloMat);
    cyanHaloMesh.position.set(1.65, -0.35, -2.5);
    beamGroup.add(cyanHaloMesh);

    // --- 2. MONUMENTAL SCULPTURE ASSEMBLY (R + TWO-TIERED PEDESTAL) ---
    const assemblyGroup = new THREE.Group();
    assemblyGroup.position.set(0.08, -0.04, 0);
    // Dramatic three-quarter sculptural hero angle matching reference
    const baseYaw = -0.32;
    const basePitch = 0.04;
    assemblyGroup.rotation.set(basePitch, baseYaw, 0);
    scene.add(assemblyGroup);

    const rShape = createSculptedRShape();

    // 2A. Outer Crystal Optical Glass Shell
    const glassExtrude = trackGeo(
      new THREE.ExtrudeGeometry(rShape, {
        depth: 0.72,
        bevelEnabled: true,
        bevelThickness: 0.13,
        bevelSize: 0.095,
        bevelSegments: isSoftwareGl ? 5 : 10,
        curveSegments: isSoftwareGl ? 28 : 48,
      }),
    );
    // Center strictly on Z while preserving exact Y pedestal contact plane (y = -1.65 - bevelSize)
    glassExtrude.computeBoundingBox();
    if (glassExtrude.boundingBox) {
      const zCenter =
        (glassExtrude.boundingBox.min.z + glassExtrude.boundingBox.max.z) / 2;
      glassExtrude.translate(0, 0, -zCenter);
    }

    const glassMaterial = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0xeaf8ff),
        metalness: isSoftwareGl ? 0.22 : 0.06,
        roughness: 0.045,
        transmission: isSoftwareGl ? 0 : 0.92,
        transparent: isSoftwareGl,
        opacity: isSoftwareGl ? 0.5 : 1.0,
        ior: 1.58,
        thickness: 1.9,
        attenuationColor: new THREE.Color(0x8fffe0),
        attenuationDistance: 2.8,
        clearcoat: 1.0,
        clearcoatRoughness: 0.025,
        specularIntensity: 1.0,
        specularColor: new THREE.Color(0xffffff),
        envMapIntensity: 2.75,
        reflectivity: 1.0,
      }),
    );
    const glassRMesh = new THREE.Mesh(glassExtrude, glassMaterial);
    assemblyGroup.add(glassRMesh);

    // 2B. Inner Smoked Liquid-Chrome Sculpted Core (gives deep dark reflections inside crystal)
    const coreExtrude = trackGeo(
      new THREE.ExtrudeGeometry(rShape, {
        depth: 0.42,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.035,
        bevelSegments: 4,
        curveSegments: isSoftwareGl ? 24 : 40,
      }),
    );
    coreExtrude.computeBoundingBox();
    if (coreExtrude.boundingBox) {
      const zCenter =
        (coreExtrude.boundingBox.min.z + coreExtrude.boundingBox.max.z) / 2;
      coreExtrude.translate(0, 0, -zCenter);
    }
    const smokedChromeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0x091018),
        metalness: 0.96,
        roughness: 0.13,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 2.2,
      }),
    );
    const coreRMesh = new THREE.Mesh(coreExtrude, smokedChromeMat);
    coreRMesh.scale.set(0.955, 0.96, 0.9);
    assemblyGroup.add(coreRMesh);

    // 2C. Internal Neon-Lime Caustic Prism Glow inside the Diagonal Right Leg
    const legCausticShape = new THREE.Shape();
    legCausticShape.moveTo(-0.32, -0.52);
    legCausticShape.lineTo(0.48, -1.58);
    legCausticShape.lineTo(1.1, -1.58);
    legCausticShape.lineTo(0.32, -0.34);
    legCausticShape.closePath();

    const legCausticGeo = trackGeo(
      new THREE.ExtrudeGeometry(legCausticShape, {
        depth: 0.46,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
      }),
    );
    legCausticGeo.computeBoundingBox();
    if (legCausticGeo.boundingBox) {
      const zCenter =
        (legCausticGeo.boundingBox.min.z + legCausticGeo.boundingBox.max.z) / 2;
      legCausticGeo.translate(0, 0, -zCenter);
    }
    const legCausticMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0xc8ff16),
        emissive: new THREE.Color(0x78e812),
        emissiveIntensity: 0.55,
        metalness: 0.15,
        roughness: 0.12,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const legCausticMesh = new THREE.Mesh(legCausticGeo, legCausticMat);
    assemblyGroup.add(legCausticMesh);

    // 2D. Crisp Optical Glass Edge Bevel Highlights
    const edgeGeo = trackGeo(new THREE.EdgesGeometry(glassExtrude, 24));
    const edgeMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0xdff6ff,
        transparent: true,
        opacity: 0.44,
      }),
    );
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    assemblyGroup.add(edgeLines);

    // 2E. Two-Tiered Circular Dark Brushed-Chrome Pedestal (flush directly under R feet)
    // Bottom of R glass bevel sits at y = -1.65 - 0.095 = -1.745
    const pedestalTopY = -1.742;
    const brushedTex = trackTex(createBrushedPedestalTexture());
    const darkPedestalMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0x0c1017),
        roughnessMap: brushedTex,
        metalness: 0.94,
        roughness: 0.24,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        envMapIntensity: 2.1,
      }),
    );
    const chromeTrimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x9fb8cc),
        metalness: 1.0,
        roughness: 0.12,
        envMapIntensity: 2.6,
      }),
    );

    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0.05, pedestalTopY, 0);
    assemblyGroup.add(pedestalGroup);

    // Upper Tier
    const upperTierGeo = trackGeo(new THREE.CylinderGeometry(1.78, 1.84, 0.16, 72));
    const upperTier = new THREE.Mesh(upperTierGeo, darkPedestalMat);
    upperTier.position.y = -0.08;
    pedestalGroup.add(upperTier);

    // Upper Chrome Specular Bevel Ring
    const upperRingGeo = trackGeo(new THREE.TorusGeometry(1.785, 0.014, 16, 96));
    const upperRing = new THREE.Mesh(upperRingGeo, chromeTrimMat);
    upperRing.rotation.x = Math.PI / 2;
    upperRing.position.y = -0.006;
    pedestalGroup.add(upperRing);

    // Lower Tier
    const lowerTierGeo = trackGeo(new THREE.CylinderGeometry(1.98, 2.05, 0.22, 72));
    const lowerTier = new THREE.Mesh(lowerTierGeo, darkPedestalMat);
    lowerTier.position.y = -0.27;
    pedestalGroup.add(lowerTier);

    // Lower Chrome Specular Bevel Ring
    const lowerRingGeo = trackGeo(new THREE.TorusGeometry(1.985, 0.015, 16, 96));
    const lowerRing = new THREE.Mesh(lowerRingGeo, chromeTrimMat);
    lowerRing.rotation.x = Math.PI / 2;
    lowerRing.position.y = -0.162;
    pedestalGroup.add(lowerRing);

    // Subtle Pedestal Top Emerald & Cyan Reflection Pool directly under the R legs
    const deckGlowTex = trackTex(
      createGlowTexture([
        [0, 'rgba(200, 255, 22, 0.48)'],
        [0.45, 'rgba(22, 214, 160, 0.22)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]),
    );
    const deckGlowGeo = trackGeo(new THREE.PlaneGeometry(2.6, 1.9));
    const deckGlowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: deckGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const deckGlow = new THREE.Mesh(deckGlowGeo, deckGlowMat);
    deckGlow.rotation.x = -Math.PI / 2;
    deckGlow.position.set(0.32, 0.006, 0.1);
    pedestalGroup.add(deckGlow);

    // Floor Reflection Pool underneath the entire pedestal
    const floorLimeTex = trackTex(
      createGlowTexture([
        [0, 'rgba(120, 255, 50, 0.28)'],
        [0.45, 'rgba(22, 180, 90, 0.10)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]),
    );
    const floorLimeGeo = trackGeo(new THREE.PlaneGeometry(5.6, 3.2));
    const floorLimeMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: floorLimeTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const floorLime = new THREE.Mesh(floorLimeGeo, floorLimeMat);
    floorLime.rotation.x = -Math.PI / 2;
    floorLime.position.set(-0.35, -0.39, 0.35);
    pedestalGroup.add(floorLime);

    const floorCyanTex = trackTex(
      createGlowTexture([
        [0, 'rgba(40, 175, 255, 0.34)'],
        [0.45, 'rgba(18, 95, 235, 0.14)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]),
    );
    const floorCyanGeo = trackGeo(new THREE.PlaneGeometry(4.8, 2.8));
    const floorCyanMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: floorCyanTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const floorCyan = new THREE.Mesh(floorCyanGeo, floorCyanMat);
    floorCyan.rotation.x = -Math.PI / 2;
    floorCyan.position.set(1.25, -0.39, 0.25);
    pedestalGroup.add(floorCyan);

    // --- 3. SUBTLE ATMOSPHERIC DUST PARTICLES ---
    const particleCount = isSoftwareGl ? 36 : 72;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const pSpeeds = new Float32Array(particleCount);
    const palette = [
      new THREE.Color(0xc8ff16),
      new THREE.Color(0x16d6a0),
      new THREE.Color(0x39d9ff),
      new THREE.Color(0xdcf7ff),
    ];

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 6.8;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 3.4 - 0.5;
      pSpeeds[i] = 0.08 + Math.random() * 0.16;
      const c = palette[i % palette.length];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const particleTex = trackTex(
      createGlowTexture(
        [
          [0, 'rgba(255,255,255,1)'],
          [0.35, 'rgba(255,255,255,0.65)'],
          [1, 'rgba(255,255,255,0)'],
        ],
        64,
      ),
    );
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.085,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- 4. CINEMATIC STUDIO LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0x162432, 0.9);
    scene.add(ambientLight);

    // Crisp Studio White Specular Key (ignites top chrome bevels)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(2.4, 5.2, 5.5);
    scene.add(keyLight);

    // Dramatic Emerald-Lime Rim Light (sweeping behind & across left/bottom-right)
    const limeRimLight = new THREE.PointLight(0xb8ff1a, 24, 15, 1.5);
    limeRimLight.position.set(-2.4, 2.2, -1.2);
    scene.add(limeRimLight);

    // Lower Lime Bounce Light (caustic kick on the diagonal leg & pedestal)
    const limeBounceLight = new THREE.PointLight(0xc8ff16, 18, 11, 1.6);
    limeBounceLight.position.set(1.2, -1.35, 2.1);
    scene.add(limeBounceLight);

    // Electric Cyan-Blue Right Bowl Light (matches cyan refraction on right curve)
    const cyanRimLight = new THREE.PointLight(0x28c8ff, 26, 14, 1.5);
    cyanRimLight.position.set(3.2, 0.45, 2.0);
    scene.add(cyanRimLight);

    // Deep Cobalt Bottom-Right Backlight
    const cobaltLight = new THREE.PointLight(0x1a75ff, 16, 12, 1.6);
    cobaltLight.position.set(2.4, -1.8, -1.0);
    scene.add(cobaltLight);

    // --- 5. RESIZE, POINTER PARALLAX & VISIBILITY PAUSING ---
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointer.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      targetPointer.x = 0;
      targetPointer.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    visibilityObserver.observe(container);

    // --- 6. ANIMATION LOOP (WITH SOFTWARE-GL FENCE PACING) ---
    let disposed = false;
    let rafId = 0;
    let timeoutId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (next: () => void) => {
      const gl2 = gl as WebGL2RenderingContext;
      const fence = typeof gl2.fenceSync === 'function'
        ? gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      if (fence) {
        gl2.flush();
        const poll = () => {
          if (disposed) {
            gl2.deleteSync(fence);
            return;
          }
          const status = gl2.clientWaitSync(fence, 0, 0);
          if (status === gl2.TIMEOUT_EXPIRED) {
            rafId = requestAnimationFrame(poll);
          } else {
            gl2.deleteSync(fence);
            timeoutId = window.setTimeout(next, 60);
          }
        };
        rafId = requestAnimationFrame(poll);
      } else {
        timeoutId = window.setTimeout(next, 70);
      }
    };

    const renderFrame = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisible) {
        elapsed += dt;

        // Smooth pointer parallax damping
        currentPointer.x = THREE.MathUtils.damp(currentPointer.x, targetPointer.x, 3.6, dt);
        currentPointer.y = THREE.MathUtils.damp(currentPointer.y, targetPointer.y, 3.6, dt);

        // Gentle monumental sway while keeping the R crystal-clear & grounded on its pedestal
        const idleYaw = Math.sin(elapsed * 0.45) * 0.095;
        const idlePitch = Math.cos(elapsed * 0.35) * 0.024;
        assemblyGroup.rotation.y = baseYaw + idleYaw + currentPointer.x * 0.16;
        assemblyGroup.rotation.x = basePitch + idlePitch + currentPointer.y * 0.075;
        assemblyGroup.position.y = -0.04 + Math.sin(elapsed * 0.85) * 0.045;

        // Travelling rim lights create living specular reflections across the optical bevels
        limeRimLight.position.x = -2.3 + Math.sin(elapsed * 0.55) * 0.7;
        limeRimLight.position.y = 2.1 + Math.cos(elapsed * 0.45) * 0.5;
        cyanRimLight.position.y = 0.45 + Math.sin(elapsed * 0.62) * 0.65;
        limeBounceLight.intensity = 16.5 + Math.sin(elapsed * 1.1) * 2.5;

        // Subtle volumetric beam breathing
        emeraldBeamMat.opacity = 0.88 + Math.sin(elapsed * 0.7) * 0.12;
        cyanHaloMat.opacity = 0.86 + Math.cos(elapsed * 0.6) * 0.14;

        // Gentle upward atmospheric particle drift
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) + pSpeeds[i] * dt;
          if (y > 2.6) y = -2.6;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (webglFailed) {
    return <MonolithFallback className={className} />;
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      aria-label="Interactive 3D transparent optical glass and dark chrome R sculpture on a circular reflective pedestal"
      role="img"
    />
  );
}

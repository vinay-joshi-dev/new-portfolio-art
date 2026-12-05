"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  varying float vDisplacement;

  // Compact 3D harmonic noise for living botanical liquid motion
  float organicField(vec3 p, float t) {
    float n1 = sin(p.x * 2.3 + t * 0.9) * cos(p.y * 2.1 - t * 0.7) * sin(p.z * 2.5 + t * 0.6);
    float n2 = sin(p.x * 4.7 - t * 1.2 + p.z * 3.1) * 0.45;
    float n3 = cos(p.y * 5.2 + p.x * 2.9 + t * 1.4) * 0.25;
    return n1 * 0.55 + n2 + n3;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float field = organicField(pos, uTime);
    float pointerPull = (pos.x * uPointer.x + pos.y * uPointer.y) * 0.14;
    float disp = field * 0.26 + pointerPull;

    vec3 displaced = pos + normal * disp;
    vDisplacement = disp;

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  varying float vDisplacement;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec3 viewDir = normalize(vViewPos);
    vec3 normal = normalize(vNormal);
    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.2);

    // MORPHO exhibition pigment palette
    vec3 butter = vec3(0.957, 0.906, 0.698);     // #F4E7B2
    vec3 coral = vec3(0.945, 0.545, 0.475);      // #F18B79
    vec3 lavender = vec3(0.722, 0.663, 0.847);   // #B8A9D8
    vec3 powder = vec3(0.663, 0.788, 0.831);     // #A9C9D4
    vec3 botanical = vec3(0.376, 0.482, 0.337);  // #607B56
    vec3 plum = vec3(0.251, 0.188, 0.278);       // #403047

    float wave = smoothstep(-0.32, 0.36, vDisplacement);
    float band = sin(vUv.y * 9.0 + uTime * 0.45 + vDisplacement * 4.0) * 0.5 + 0.5;

    vec3 baseColor = mix(coral, butter, wave);
    baseColor = mix(baseColor, lavender, band * 0.55);
    baseColor = mix(baseColor, powder, smoothstep(0.25, 0.85, normal.x * 0.5 + 0.5) * 0.45);
    baseColor = mix(baseColor, botanical, smoothstep(0.55, 0.95, -normal.y) * 0.45);

    // Soft gallery directional lighting
    vec3 lightDir = normalize(vec3(0.6, 0.85, 0.7));
    float diff = max(dot(normal, lightDir), 0.0) * 0.45 + 0.55;
    baseColor *= diff;

    // Tactile analog printmaking rim contour in deep plum
    baseColor = mix(baseColor, plum, smoothstep(0.62, 0.96, fresnel) * 0.78);

    // Fine risograph paper grain
    float grain = (hash(gl_FragCoord.xy * 0.5 + fract(uTime) * 10.0) - 0.5) * 0.045;
    baseColor += grain;

    gl_FragColor = vec4(baseColor, 0.98);
  }
`;

const PETAL_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Folded paper curl & botanical breathing along petal length
    float dist = length(uv - vec2(0.5, 0.0));
    float flutter = sin(pos.x * 2.8 + uTime * 1.15 + uOffset) * 0.14 * dist;
    float curl = pow(uv.y, 1.8) * 0.52;
    pos.z += flutter + curl + (uPointer.x * 0.12 * uv.y);
    pos.x *= 1.0 - pow(uv.y - 0.45, 2.0) * 0.45;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PETAL_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453);
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float rim = pow(1.0 - abs(dot(normal, viewDir)), 1.8);

    vec3 plum = vec3(0.251, 0.188, 0.278);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.08, 0.92, vUv.y));

    // Delicate botanical vein lines
    float vein = smoothstep(0.95, 1.0, abs(sin((vUv.x - 0.5) * 28.0 + vUv.y * 4.0)));
    col = mix(col, plum, vein * 0.14);

    // Inked deckle-edge perimeter
    float edge = smoothstep(0.42, 0.495, abs(vUv.x - 0.5)) + smoothstep(0.92, 0.99, vUv.y);
    col = mix(col, plum, clamp(edge, 0.0, 1.0) * 0.42 + rim * 0.22);

    // Subtle paper grain
    col += (hash(gl_FragCoord.xy * 0.35) - 0.5) * 0.035;

    float alpha = 0.86 * (1.0 - smoothstep(0.47, 0.5, abs(vUv.x - 0.5)));
    gl_FragColor = vec4(col, alpha);
  }
`;

export function HeroSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.1, 6.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const pointer = new THREE.Vector2(0, 0);
    const targetPointer = new THREE.Vector2(0, 0);

    // 1. Central liquid pigment core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 28);
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uPointer: { value: pointer },
      },
      transparent: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // 2. Folded botanical paper petals arranged radially
    const petalPalette: Array<[string, string]> = [
      ["#F4E7B2", "#F18B79"],
      ["#A9C9D4", "#B8A9D8"],
      ["#607B56", "#F4E7B2"],
      ["#F18B79", "#B8A9D8"],
      ["#B8A9D8", "#A9C9D4"],
      ["#F4E7B2", "#607B56"],
      ["#A9C9D4", "#F18B79"],
    ];

    const petalGeo = new THREE.PlaneGeometry(1.25, 2.2, 24, 32);
    petalGeo.translate(0, 1.05, 0);

    const petalMaterials: THREE.ShaderMaterial[] = [];
    const petalPivots: THREE.Group[] = [];

    petalPalette.forEach(([hexA, hexB], index) => {
      const pivot = new THREE.Group();
      const angle = (index / petalPalette.length) * Math.PI * 2;
      pivot.rotation.z = angle;
      pivot.rotation.x = 0.42 + (index % 2) * 0.22;
      pivot.rotation.y = (index % 3) * 0.18;

      const mat = new THREE.ShaderMaterial({
        vertexShader: PETAL_VERTEX_SHADER,
        fragmentShader: PETAL_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uOffset: { value: index * 1.15 },
          uPointer: { value: pointer },
          uColorA: { value: new THREE.Color(hexA) },
          uColorB: { value: new THREE.Color(hexB) },
        },
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
      });

      const petal = new THREE.Mesh(petalGeo, mat);
      petal.scale.setScalar(0.85 + (index % 3) * 0.1);
      pivot.add(petal);
      sculptureGroup.add(pivot);

      petalMaterials.push(mat);
      petalPivots.push(pivot);
    });

    // 3. Delicate ink-drawn orbital stems
    const ringGeo1 = new THREE.TorusGeometry(2.08, 0.009, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x403047,
      transparent: true,
      opacity: 0.38,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, 0.28, 0);
    sculptureGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.45, 0.007, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x607b56,
      transparent: true,
      opacity: 0.34,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, -0.45, 0.3);
    sculptureGroup.add(ring2);

    // 4. Floating pollen motes
    const moteCount = 65;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const r = 1.9 + Math.random() * 1.7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      motePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      motePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      motePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(motePositions, 3)
    );
    const moteMat = new THREE.PointsMaterial({
      color: 0x403047,
      size: 0.042,
      transparent: true,
      opacity: 0.55,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    sculptureGroup.add(motes);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const elapsed = prefersReduced ? 0.5 : clock.getElapsedTime();

      pointer.lerp(targetPointer, 0.06);

      coreMat.uniforms.uTime.value = elapsed;
      petalMaterials.forEach((mat, i) => {
        mat.uniforms.uTime.value = elapsed;
        const pivot = petalPivots[i];
        pivot.rotation.x =
          0.42 + (i % 2) * 0.22 + Math.sin(elapsed * 0.65 + i) * 0.08;
      });

      sculptureGroup.rotation.y =
        elapsed * 0.16 + pointer.x * 0.42;
      sculptureGroup.rotation.x =
        Math.sin(elapsed * 0.28) * 0.12 - pointer.y * 0.3;

      ring1.rotation.z = elapsed * 0.11;
      ring2.rotation.z = -elapsed * 0.08;
      motes.rotation.y = -elapsed * 0.06;

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      petalGeo.dispose();
      petalMaterials.forEach((m) => m.dispose());
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        data-cursor="sculpture"
        className="relative flex h-full w-full items-center justify-center"
        aria-label="Organic botanical paper sculpture"
      >
        <svg viewBox="0 0 400 400" className="h-[85%] w-[85%] overflow-visible">
          <defs>
            <radialGradient id="fallbackGrad" cx="40%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#F4E7B2" />
              <stop offset="45%" stopColor="#F18B79" />
              <stop offset="80%" stopColor="#B8A9D8" />
              <stop offset="100%" stopColor="#A9C9D4" />
            </radialGradient>
          </defs>
          <path
            d="M200,48 C272,42 342,104 344,178 C346,256 290,342 208,348 C122,354 52,292 56,204 C60,118 128,54 200,48 Z"
            fill="url(#fallbackGrad)"
            stroke="#403047"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="sculpture"
      className="relative h-full w-full select-none touch-pan-y"
      role="img"
      aria-label="Interactive 3D organic geometric sculpture"
    />
  );
}

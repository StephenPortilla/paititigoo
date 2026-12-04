import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Shaders personalizados para el Halo de Corona del Eclipse Solar 3D
const CORONA_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CORONA_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec3 uColorGold;
  uniform vec3 uColorAccent;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = length(centered) * 2.0;
    float angle = atan(centered.y, centered.x);

    // Rayos solares orgánicos giratorios
    float rays = noise(vec2(angle * 5.0 + uTime * 0.25, dist * 3.5 - uTime * 0.45));
    float rays2 = noise(vec2(angle * 9.0 - uTime * 0.18, dist * 5.0 - uTime * 0.3));
    float flare = mix(rays, rays2, 0.5);

    // Anillo del eclipse justo alrededor de la esfera central (radio ~0.34 en UV)
    float innerMask = smoothstep(0.28, 0.36, dist);
    float outerFade = 1.0 - smoothstep(0.35, 0.98, dist);
    float rimRing = exp(-pow((dist - 0.36) * 13.0, 2.0)) * 1.45;

    float alpha = (outerFade * innerMask * (0.38 + flare * 0.75) + rimRing) * uIntensity;
    alpha *= (1.0 - smoothstep(0.88, 1.0, dist));

    vec3 col = mix(uColorAccent, uColorGold, clamp(rimRing + flare * 0.55, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

// Shaders para las 1,800+ partículas de Oro Líquido y Esporas Amazónicas con física de mouse
const PARTICLE_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uWarp;
  uniform vec2 uMouse3D;
  attribute float aScale;
  attribute float aPhase;
  attribute float aKind;
  varying float vKind;
  varying float vAlpha;

  void main() {
    vKind = aKind;
    vec3 pos = position;

    // Flotación orgánica en gravedad cero
    pos.y += sin(uTime * 0.55 + aPhase) * 0.35;
    pos.x += cos(uTime * 0.42 + aPhase * 1.3) * 0.28;
    pos.z += sin(uTime * 0.38 + aPhase * 0.7) * 0.3;

    // Repulsión / vórtice suave al cursor en espacio XY
    vec2 toMouse = pos.xy - uMouse3D;
    float dMouse = length(toMouse);
    if (dMouse < 4.2) {
      float force = (1.0 - dMouse / 4.2);
      vec2 dir = normalize(toMouse + vec2(0.0001));
      vec2 swirl = vec2(-dir.y, dir.x);
      pos.xy += (dir * 0.85 + swirl * 0.65) * force * force;
      pos.z += force * 0.75;
    }

    // Efecto Warp/Túnel al abrir el portal
    pos.z += sin(aPhase * 3.0) * uWarp * 8.5;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float distScale = 240.0 / max(1.0, -mvPosition.z);
    gl_PointSize = aScale * distScale * (1.0 + uWarp * 1.35);
    gl_Position = projectionMatrix * mvPosition;

    vAlpha = 0.45 + 0.55 * sin(uTime * 1.6 + aPhase * 2.0);
  }
`;

const PARTICLE_FRAGMENT_SHADER = `
  uniform vec3 uGoldColor;
  uniform vec3 uSporeColor;
  varying float vKind;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;

    float core = pow(1.0 - d, 2.2);
    vec3 color = mix(uGoldColor, uSporeColor, vKind);
    gl_FragColor = vec4(color, core * vAlpha * 0.92);
  }
`;

export default function PaititiWorldCanvas({ scrollProgressRef, warpSignal }) {
  const mountRef = useRef(null);
  const warpValueRef = useRef(0);

  // Disparo de animación warp cuando el usuario abre el Portal del Eclipse
  useEffect(() => {
    if (!warpSignal) return;
    warpValueRef.current = 1.0;
  }, [warpSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Escena, Cámara y Renderer GPU-optimizado
    const scene = new THREE.Scene();
    const fogColor = new THREE.Color('#030906');
    scene.fog = new THREE.FogExp2(fogColor, 0.042);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0.4, 13.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const disposableGeometries = [];
    const disposableMaterials = [];

    // 2. Iluminación atmosférica mutable con el scroll
    const ambientLight = new THREE.AmbientLight('#0b2419', 1.4);
    scene.add(ambientLight);

    const solarPointLight = new THREE.PointLight('#FFE27A', 9.5, 42, 1.4);
    solarPointLight.position.set(0, 0.8, -1.5);
    scene.add(solarPointLight);

    const rimLight = new THREE.DirectionalLight('#22C55E', 2.4);
    rimLight.position.set(-8, 6, 8);
    scene.add(rimLight);

    const mysticLight = new THREE.PointLight('#A855F7', 3.5, 30);
    mysticLight.position.set(6, -4, 4);
    scene.add(mysticLight);

    // 3. GRUPO CENTRAL: ECLIPSE SOLAR 3D + ANILLOS GIROSCÓPICOS INCAS
    const eclipseGroup = new THREE.Group();
    eclipseGroup.position.set(0, 0.7, -2.5);
    scene.add(eclipseGroup);

    // Esfera de obsidiana que oculta el sol
    const moonGeo = new THREE.SphereGeometry(1.72, 48, 48);
    const moonMat = new THREE.MeshStandardMaterial({
      color: '#020705',
      roughness: 0.75,
      metalness: 0.35,
    });
    disposableGeometries.push(moonGeo);
    disposableMaterials.push(moonMat);
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    eclipseGroup.add(moonMesh);

    // Halo de Corona Solar Shader
    const coronaGeo = new THREE.PlaneGeometry(10.8, 10.8);
    const coronaUniforms = {
      uTime: { value: 0 },
      uColorGold: { value: new THREE.Color('#FFE27A') },
      uColorAccent: { value: new THREE.Color('#22C55E') },
      uIntensity: { value: 1.05 },
    };
    const coronaMat = new THREE.ShaderMaterial({
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: CORONA_FRAGMENT_SHADER,
      uniforms: coronaUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposableGeometries.push(coronaGeo);
    disposableMaterials.push(coronaMat);
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);
    coronaMesh.position.z = -0.25;
    eclipseGroup.add(coronaMesh);

    // Anillos sagrados concéntricos dorados
    const ringMatGold = new THREE.MeshStandardMaterial({
      color: '#E5B84B',
      emissive: '#E5B84B',
      emissiveIntensity: 0.55,
      metalness: 0.9,
      roughness: 0.2,
    });
    disposableMaterials.push(ringMatGold);

    const rings = [];
    const ringSpecs = [
      { radius: 2.35, tube: 0.022, rx: 0.45, ry: 0.2 },
      { radius: 3.05, tube: 0.016, rx: -0.65, ry: 0.5 },
      { radius: 3.85, tube: 0.012, rx: 1.15, ry: -0.3 },
    ];

    ringSpecs.forEach((spec, idx) => {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 16, 100);
      disposableGeometries.push(rGeo);
      const rMesh = new THREE.Mesh(rGeo, ringMatGold);
      rMesh.rotation.set(spec.rx, spec.ry, idx * 0.6);
      eclipseGroup.add(rMesh);
      rings.push(rMesh);
    });

    // 4. MONOLITOS Y FRAGMENTOS DE RUINAS INCAS FLOTANDO EN GRAVEDAD CERO
    const monolithGroup = new THREE.Group();
    scene.add(monolithGroup);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#07150F',
      roughness: 0.62,
      metalness: 0.28,
      flatShading: true,
    });
    const goldWireMat = new THREE.LineBasicMaterial({
      color: '#E5B84B',
      transparent: true,
      opacity: 0.48,
    });
    disposableMaterials.push(stoneMat, goldWireMat);

    // Geometría trapezoidal estilo monolito inca
    const baseMonolithGeo = new THREE.CylinderGeometry(0.28, 0.46, 2.1, 4, 1);
    const shardGeo = new THREE.OctahedronGeometry(0.45, 0);
    const lintelGeo = new THREE.BoxGeometry(1.4, 0.34, 0.42);
    const monolithEdges = new THREE.EdgesGeometry(baseMonolithGeo);
    const shardEdges = new THREE.EdgesGeometry(shardGeo);
    const lintelEdges = new THREE.EdgesGeometry(lintelGeo);
    disposableGeometries.push(
      baseMonolithGeo,
      shardGeo,
      lintelGeo,
      monolithEdges,
      shardEdges,
      lintelEdges
    );

    const monolithItems = [];
    const MONOLITH_COUNT = 24;

    for (let i = 0; i < MONOLITH_COUNT; i++) {
      const kind = i % 3;
      const geo = kind === 0 ? baseMonolithGeo : kind === 1 ? shardGeo : lintelGeo;
      const edgeGeo = kind === 0 ? monolithEdges : kind === 1 ? shardEdges : lintelEdges;

      const wrapper = new THREE.Group();
      const mesh = new THREE.Mesh(geo, stoneMat);
      const wire = new THREE.LineSegments(edgeGeo, goldWireMat);
      wire.scale.setScalar(1.015);
      wrapper.add(mesh);
      wrapper.add(wire);

      const angle = (i / MONOLITH_COUNT) * Math.PI * 2 + (i % 2) * 0.2;
      const radius = 5.4 + (i % 5) * 1.85;
      const yBase = (Math.sin(i * 2.1) * 4.2);

      wrapper.position.set(
        Math.cos(angle) * radius,
        yBase,
        Math.sin(angle) * radius - 2.5
      );

      const scale = 0.65 + (i % 4) * 0.28;
      wrapper.scale.setScalar(scale);
      wrapper.rotation.set(
        (i * 0.37) % Math.PI,
        angle + Math.PI * 0.5,
        (i * 0.19) % 0.6
      );

      monolithGroup.add(wrapper);
      monolithItems.push({
        wrapper,
        baseY: yBase,
        speed: 0.35 + (i % 5) * 0.12,
        phase: i * 0.85,
        rotSpeedX: (i % 2 === 0 ? 1 : -1) * 0.0018,
        rotSpeedY: 0.0025 + (i % 3) * 0.001,
      });
    }

    // 5. CAMPO DE 1,800 PARTÍCULAS DE ORO LÍQUIDO Y ESPORAS SELVÁTICAS
    const PARTICLE_COUNT = 1800;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const scales = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);
    const kinds = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 2.2 + Math.pow(Math.random(), 0.72) * 20.0;
      const theta = Math.random() * Math.PI * 2;
      const ySpread = (Math.random() - 0.5) * 16.0;

      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = ySpread;
      positions[i * 3 + 2] = Math.sin(theta) * r - 2.0;

      scales[i] = 0.45 + Math.random() * 1.45;
      phases[i] = Math.random() * Math.PI * 2;
      // 68% partículas de oro líquido, 32% esporas bioluminiscentes
      kinds[i] = Math.random() > 0.68 ? 1.0 : 0.0;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    particlesGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    particlesGeo.setAttribute('aKind', new THREE.BufferAttribute(kinds, 1));
    disposableGeometries.push(particlesGeo);

    const particleUniforms = {
      uTime: { value: 0 },
      uWarp: { value: 0 },
      uMouse3D: { value: new THREE.Vector2(999, 999) },
      uGoldColor: { value: new THREE.Color('#FFE27A') },
      uSporeColor: { value: new THREE.Color('#22C55E') },
    };

    const particlesMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposableMaterials.push(particlesMat);

    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // 6. Interacción de Mouse y Paletas de Mutación al Scroll
    const mouseTarget = { x: 0, y: 0 };
    const mouseSmooth = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    // 4 Estados cromáticos al hacer scroll:
    // 0: Selva Esmeralda -> 1: Atardecer Dorado -> 2: Eclipse Místico -> 3: Núcleo Dorado Paititi
    const stages = [
      {
        fog: new THREE.Color('#030906'),
        gold: new THREE.Color('#FFE27A'),
        accent: new THREE.Color('#22C55E'),
        spore: new THREE.Color('#22C55E'),
      },
      {
        fog: new THREE.Color('#091309'),
        gold: new THREE.Color('#FFB838'),
        accent: new THREE.Color('#E5B84B'),
        spore: new THREE.Color('#FFE27A'),
      },
      {
        fog: new THREE.Color('#060510'),
        gold: new THREE.Color('#E5B84B'),
        accent: new THREE.Color('#A855F7'),
        spore: new THREE.Color('#A855F7'),
      },
      {
        fog: new THREE.Color('#090C05'),
        gold: new THREE.Color('#FFF3B0'),
        accent: new THREE.Color('#E5B84B'),
        spore: new THREE.Color('#22C55E'),
      },
    ];

    const tempFog = new THREE.Color();
    const tempGold = new THREE.Color();
    const tempAccent = new THREE.Color();
    const tempSpore = new THREE.Color();

    let rafId = null;
    const clock = new THREE.Clock();
    let smoothScroll = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Interpolación sedosa de mouse y scroll
      mouseSmooth.x += (mouseTarget.x - mouseSmooth.x) * 0.055;
      mouseSmooth.y += (mouseTarget.y - mouseSmooth.y) * 0.055;

      const rawScroll = scrollProgressRef?.current || 0;
      smoothScroll += (rawScroll - smoothScroll) * 0.06;

      // Decaimiento suave del impulso Warp del portal
      if (warpValueRef.current > 0.001) {
        warpValueRef.current *= 0.945;
      } else {
        warpValueRef.current = 0;
      }
      const warp = warpValueRef.current;

      // Mutación cromática según progreso de scroll (4 fases)
      const scaledStage = Math.min(2.999, Math.max(0, smoothScroll * 3.0));
      const idxA = Math.floor(scaledStage);
      const idxB = Math.min(3, idxA + 1);
      const tStage = scaledStage - idxA;

      tempFog.copy(stages[idxA].fog).lerp(stages[idxB].fog, tStage);
      tempGold.copy(stages[idxA].gold).lerp(stages[idxB].gold, tStage);
      tempAccent.copy(stages[idxA].accent).lerp(stages[idxB].accent, tStage);
      tempSpore.copy(stages[idxA].spore).lerp(stages[idxB].spore, tStage);

      scene.fog.color.copy(tempFog);
      coronaUniforms.uTime.value = elapsed;
      coronaUniforms.uColorGold.value.copy(tempGold);
      coronaUniforms.uColorAccent.value.copy(tempAccent);
      coronaUniforms.uIntensity.value = 1.0 + smoothScroll * 0.35 + warp * 0.9;

      solarPointLight.color.copy(tempGold);
      rimLight.color.copy(tempAccent);

      particleUniforms.uTime.value = elapsed;
      particleUniforms.uWarp.value = warp;
      particleUniforms.uGoldColor.value.copy(tempGold);
      particleUniforms.uSporeColor.value.copy(tempSpore);
      particleUniforms.uMouse3D.value.set(mouseSmooth.x * 7.5, mouseSmooth.y * 4.8);

      // Órbita cinematográfica de cámara con el scroll + paralaje 3D + efecto warp
      const orbitAngle = smoothScroll * Math.PI * 1.15;
      const baseRadius = 13.5 - smoothScroll * 3.4 + warp * 11.5;
      const camX = Math.sin(orbitAngle) * 4.8 + mouseSmooth.x * 1.15;
      const camY = 0.45 + Math.sin(smoothScroll * Math.PI * 2.0) * 1.35 + mouseSmooth.y * 0.8;
      const camZ = Math.cos(orbitAngle * 0.45) * baseRadius;

      camera.position.set(camX, camY, camZ);
      const targetFov = 52 + warp * 28;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
      camera.lookAt(mouseSmooth.x * 0.6, 0.55 + mouseSmooth.y * 0.35, -2.5);

      // El halo de corona siempre mira hacia la cámara (billboard limpio)
      coronaMesh.quaternion.copy(camera.quaternion);

      // Rotación de los anillos sagrados del eclipse
      rings[0].rotation.z = elapsed * 0.22 + smoothScroll * 2.0;
      rings[1].rotation.x = -0.65 + elapsed * 0.16;
      rings[1].rotation.y = 0.5 + elapsed * 0.19;
      rings[2].rotation.z = -elapsed * 0.14 - smoothScroll * 1.5;

      // Gravedad cero y rotación lenta de monolitos incas
      monolithGroup.rotation.y = elapsed * 0.035 + smoothScroll * 1.4;
      for (let i = 0; i < monolithItems.length; i++) {
        const m = monolithItems[i];
        m.wrapper.position.y = m.baseY + Math.sin(elapsed * m.speed + m.phase) * 0.45;
        m.wrapper.rotation.x += m.rotSpeedX;
        m.wrapper.rotation.y += m.rotSpeedY;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    />
  );
}

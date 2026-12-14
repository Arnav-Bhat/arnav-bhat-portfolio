"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { QualityTier } from "@/lib/design-tokens";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { scrollState } from "@/lib/scroll-store";
import {
  nucleusFragmentShader,
  nucleusVertexShader,
  particleFragmentShader,
  particleVertexShader,
} from "@/shaders/coreShaders";

interface IntelligenceCoreProps {
  tier: QualityTier;
  reducedMotion: boolean;
  onFrameTimeMs: (ms: number) => void;
}

const BLADE_DIRECTIONS: ReadonlyArray<[number, number, number]> = [
  [1, 0.35, 0],
  [-1, -0.35, 0],
  [0, 1, 0.35],
  [0, -1, -0.35],
  [0.35, 0, 1],
  [-0.35, 0, -1],
];

function createBladeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.32, -0.14);
  shape.lineTo(0.24, -0.18);
  shape.lineTo(0.42, 0);
  shape.lineTo(0.24, 0.18);
  shape.lineTo(-0.32, 0.14);
  shape.lineTo(-0.42, 0);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  geom.center();
  return geom;
}

export function IntelligenceCore({
  tier,
  reducedMotion,
  onFrameTimeMs,
}: IntelligenceCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const opticalShellRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const bladeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const filamentRef = useRef<THREE.LineSegments>(null);
  const nucleusMatRef = useRef<THREE.ShaderMaterial>(null);
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);

  const { camera, gl } = useThree();
  const tierConfig = DESIGN_TOKENS.qualityTiers[tier];

  // Reusable math vectors to guarantee zero per-frame allocations
  const targetCamPos = useMemo(() => new THREE.Vector3(0, 0, 6.2), []);
  const lookAtTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  const bladeGeometry = useMemo(() => createBladeGeometry(), []);
  const ringGeometryA = useMemo(
    () => new THREE.TorusGeometry(1.75, 0.018, 8, 64),
    [],
  );
  const ringGeometryB = useMemo(
    () => new THREE.TorusGeometry(2.12, 0.014, 8, 64),
    [],
  );
  const ringGeometryC = useMemo(
    () => new THREE.TorusGeometry(2.45, 0.011, 8, 64),
    [],
  );
  const nucleusGeo = useMemo(() => new THREE.IcosahedronGeometry(0.66, 1), []);
  const wireCageGeo = useMemo(() => new THREE.OctahedronGeometry(0.95, 1), []);
  const opticalShellGeo = useMemo(
    () => new THREE.IcosahedronGeometry(1.22, 1),
    [],
  );

  // Internal luminous filaments connecting nucleus to the 6 structural blades
  const filamentGeometry = useMemo(() => {
    const positions = new Float32Array(BLADE_DIRECTIONS.length * 6);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geom;
  }, []);

  const particleBundle = useMemo(() => {
    const count = Math.max(tierConfig.particleCount, 1);
    const orbitalPositions = new Float32Array(count * 3);
    const gridPositions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    const gridCols = Math.max(Math.round(Math.cbrt(count)), 4);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle spherical distribution
      const t = i / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.4 + ((i * 73) % 100) * 0.025;

      orbitalPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      orbitalPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.85;
      orbitalPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      // Structured lattice target for Chapter 02
      const gx = (i % gridCols) - gridCols * 0.5;
      const gy = (Math.floor(i / gridCols) % gridCols) - gridCols * 0.5;
      const gz = Math.floor(i / (gridCols * gridCols)) - gridCols * 0.5;
      gridPositions[i * 3] = gx * 0.62;
      gridPositions[i * 3 + 1] = gy * 0.48;
      gridPositions[i * 3 + 2] = gz * 0.55;

      scales[i] = 1.0 + ((i * 19) % 10) * 0.14;
      phases[i] = ((i * 37) % 628) * 0.01;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(orbitalPositions, 3),
    );
    geometry.setAttribute(
      "aGridPos",
      new THREE.BufferAttribute(gridPositions, 3),
    );
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const materialUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), tierConfig.maxDpr) },
      uGridMorph: { value: 0 },
      uDisperse: { value: 0 },
      uConvergence: { value: 0 },
      uColorCyan: { value: new THREE.Color("#67E8F9") },
      uColorIndigo: { value: new THREE.Color("#6366F1") },
    };

    return { geometry, materialUniforms };
  }, [gl, tierConfig.maxDpr, tierConfig.particleCount]);

  const nucleusUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeparation: { value: 0 },
      uEnergy: { value: 1.0 },
      uColorPrimary: { value: new THREE.Color("#67E8F9") },
      uColorSecondary: { value: new THREE.Color("#6366F1") },
    }),
    [],
  );

  // Clean up GPU geometries when unmounting or changing tier
  useEffect(() => {
    return () => {
      bladeGeometry.dispose();
      ringGeometryA.dispose();
      ringGeometryB.dispose();
      ringGeometryC.dispose();
      nucleusGeo.dispose();
      wireCageGeo.dispose();
      opticalShellGeo.dispose();
      filamentGeometry.dispose();
    };
  }, [
    bladeGeometry,
    filamentGeometry,
    nucleusGeo,
    opticalShellGeo,
    ringGeometryA,
    ringGeometryB,
    ringGeometryC,
    wireCageGeo,
  ]);

  useEffect(() => () => particleBundle.geometry.dispose(), [particleBundle]);
  const elapsed = useRef(0);
  useFrame((state, delta) => {
    onFrameTimeMs(delta * 1000);

    const t = reducedMotion ? 0.5 : (elapsed.current += Math.min(delta, 0.055));
    const damping = 1 - Math.exp(-Math.min(delta, 0.06) * 5);
    const originP = scrollState.originProgress;
    const engP = scrollState.engineerProgress;
    const futureP = scrollState.futureProgress;
    const midDisperse = THREE.MathUtils.clamp(
      scrollState.flagshipProgress,
      0,
      1,
    );

    // Core expands during Hero -> Engineer transition, calms during mid sections,
    // and reunites in Chapter 08 (The Future).
    const separation = THREE.MathUtils.clamp(
      originP * 0.95 + engP * 0.45 - futureP * 1.15,
      0,
      1.25,
    );

    if (nucleusMatRef.current) {
      nucleusMatRef.current.uniforms.uTime.value = t;
      nucleusMatRef.current.uniforms.uSeparation.value = separation;
      nucleusMatRef.current.uniforms.uEnergy.value = 0.85 + futureP * 0.4;
    }

    if (tierConfig.particleCount > 0 && particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value = t;
      particleMatRef.current.uniforms.uGridMorph.value = THREE.MathUtils.clamp(
        engP * (1 - futureP),
        0,
        1,
      );
      particleMatRef.current.uniforms.uDisperse.value =
        midDisperse * (1 - futureP);
      particleMatRef.current.uniforms.uConvergence.value = futureP;
    }

    // Subtle pointer parallax on the root core + chapter offsets
    if (rootRef.current) {
      const targetRotY =
        (reducedMotion ? 0.25 : t * 0.14) +
        originP * 1.2 +
        futureP * 0.8 +
        (tierConfig.enablePointerParallax ? scrollState.pointerX * 0.22 : 0);
      const targetRotX =
        0.16 +
        engP * 0.35 +
        (tierConfig.enablePointerParallax ? -scrollState.pointerY * 0.16 : 0);

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        damping,
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        damping,
      );

      // Push core softly right in Hero so left-aligned headline stays crisp,
      // then back to center in Chapter 08.
      const offsetX = THREE.MathUtils.lerp(
        Math.min(state.viewport.width * 0.225, 3.4),
        0,
        THREE.MathUtils.clamp(originP + futureP, 0, 1),
      );
      const offsetY = -midDisperse * 0.25 + futureP * 0.55;
      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        offsetX,
        damping,
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        offsetY,
        damping,
      );
      const coreScale = THREE.MathUtils.lerp(
        Math.min(0.82, state.viewport.width * 0.098) + originP * 0.26,
        0.68,
        midDisperse * (1 - futureP),
      );
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, coreScale, 0.08),
      );
    }

    if (innerCoreRef.current && !reducedMotion) {
      innerCoreRef.current.rotation.y = -t * 0.28;
      innerCoreRef.current.rotation.z = t * 0.18;
    }

    if (opticalShellRef.current) {
      opticalShellRef.current.rotation.y = reducedMotion ? 0.3 : t * 0.1;
      const shellScale = 1 + separation * 0.28;
      opticalShellRef.current.scale.setScalar(shellScale);
    }

    if (ringARef.current && ringBRef.current && ringCRef.current) {
      ringARef.current.rotation.z = t * 0.22 + originP * 0.8;
      ringBRef.current.rotation.x =
        1.05 + Math.sin(t * 0.35) * 0.12 + engP * 0.6;
      ringCRef.current.rotation.y = -t * 0.18 + futureP * 1.1;
      const ringSpread = 1 + separation * 0.22;
      ringARef.current.scale.setScalar(ringSpread);
      ringBRef.current.scale.setScalar(1 + separation * 0.3);
      ringCRef.current.scale.setScalar(1 + separation * 0.36);
    }

    // Articulate the 6 structural titanium blades and update luminous bridge lines
    const lineAttr = filamentGeometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const lineArr = lineAttr.array as Float32Array;

    BLADE_DIRECTIONS.forEach((dir, idx) => {
      const blade = bladeRefs.current[idx];
      if (!blade) return;
      const norm = Math.hypot(dir[0], dir[1], dir[2]) || 1;
      const nx = dir[0] / norm;
      const ny = dir[1] / norm;
      const nz = dir[2] / norm;

      const radialDist = 1.05 + separation * 0.95;
      const bx = nx * radialDist;
      const by = ny * radialDist;
      const bz = nz * radialDist;

      blade.position.set(bx, by, bz);
      blade.lookAt(rootRef.current?.position ?? lookAtTarget);
      blade.rotateZ(idx * 0.52 + separation * 0.4);

      // Connect core center (0,0,0) -> blade inner socket
      lineArr[idx * 6] = nx * 0.42;
      lineArr[idx * 6 + 1] = ny * 0.42;
      lineArr[idx * 6 + 2] = nz * 0.42;
      lineArr[idx * 6 + 3] = bx;
      lineArr[idx * 6 + 4] = by;
      lineArr[idx * 6 + 5] = bz;
    });
    lineAttr.needsUpdate = true;

    // Dolly camera gently closer as Origin progresses, pull back for mid chapters, center on Future
    const camZ = 6.4 - originP * 1.35 + midDisperse * 1.8 - futureP * 1.25;
    targetCamPos.set(
      tierConfig.enablePointerParallax ? scrollState.pointerX * 0.35 : 0,
      tierConfig.enablePointerParallax ? scrollState.pointerY * 0.22 : 0,
      THREE.MathUtils.clamp(camZ, 4.4, 8.2),
    );
    camera.position.lerp(targetCamPos, damping);
    camera.lookAt(lookAtTarget);
  });

  return (
    <>
      <ambientLight intensity={0.42} color="#cbd5e1" />
      <directionalLight position={[5, 6, 5]} intensity={2.1} color="#f8fafc" />
      <pointLight position={[-4, -2, 3]} intensity={2.6} color="#22d3ee" />
      <pointLight position={[3, 4, -3]} intensity={2.2} color="#6366f1" />

      <group ref={rootRef} position={[1.85, 0, 0]} scale={0.76}>
        {/* Volumetric GLSL Nucleus */}
        <mesh geometry={nucleusGeo}>
          <shaderMaterial
            ref={nucleusMatRef}
            vertexShader={nucleusVertexShader}
            fragmentShader={nucleusFragmentShader}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            uniforms={nucleusUniforms}
          />
        </mesh>

        {/* Brushed Titanium Inner Polyhedral Core */}
        <mesh ref={innerCoreRef} geometry={wireCageGeo}>
          <meshStandardMaterial
            wireframe
            color="#67e8f9"
            metalness={0.92}
            roughness={0.22}
            emissive="#3b82f6"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Translucent Optical Containment Shell */}
        <mesh ref={opticalShellRef} geometry={opticalShellGeo}>
          {tier === "high" ? (
            <meshPhysicalMaterial
              color="#67e8f9"
              wireframe
              transparent
              opacity={0.22}
              roughness={0.15}
              metalness={0.6}
            />
          ) : (
            <meshBasicMaterial
              color="#67e8f9"
              wireframe
              transparent
              opacity={0.18}
            />
          )}
        </mesh>

        {/* Six Articulated Titanium Structural Blades */}
        {BLADE_DIRECTIONS.map((dir, index) => (
          <mesh
            key={`blade-${index}`}
            ref={(el) => {
              bladeRefs.current[index] = el;
            }}
            geometry={bladeGeometry}
            position={dir}
          >
            <meshStandardMaterial
              color={index % 2 === 0 ? "#1e293b" : "#101a2b"}
              metalness={0.92}
              roughness={0.2}
              emissive={index % 2 === 0 ? "#0e7490" : "#312e81"}
              emissiveIntensity={0.56}
            />
          </mesh>
        ))}

        {/* Embedded Luminous Filament Bridges */}
        <lineSegments
          frustumCulled={false}
          ref={filamentRef}
          geometry={filamentGeometry}
        >
          <lineBasicMaterial color="#67E8F9" transparent opacity={0.65} />
        </lineSegments>

        {/* Interlocking Orbital Tracks */}
        <mesh
          ref={ringARef}
          geometry={ringGeometryA}
          rotation={[Math.PI / 3, 0.25, 0]}
        >
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.95}
            roughness={0.18}
            emissive="#22d3ee"
            emissiveIntensity={0.22}
          />
        </mesh>
        <mesh
          ref={ringBRef}
          geometry={ringGeometryB}
          rotation={[1.05, 0.85, 0.4]}
        >
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.9}
            roughness={0.24}
            emissive="#6366f1"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh
          ref={ringCRef}
          geometry={ringGeometryC}
          rotation={[-0.65, 0.4, 1.1]}
        >
          <meshStandardMaterial
            color="#475569"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* GPU Shader Particle Constellation */}
      {tierConfig.particleCount > 0 && (
        <points geometry={particleBundle.geometry}>
          <shaderMaterial
            ref={particleMatRef}
            vertexShader={particleVertexShader}
            fragmentShader={particleFragmentShader}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            uniforms={particleBundle.materialUniforms}
          />
        </points>
      )}
    </>
  );
}

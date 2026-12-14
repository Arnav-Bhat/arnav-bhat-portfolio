export const nucleusVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSeparation;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    float harmonic = sin(position.x * 3.5 + uTime * 1.4) *
                     cos(position.y * 3.5 - uTime * 1.1) * 0.035;
    vec3 displaced = position + normal * harmonic * (0.6 + uSeparation * 0.8);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const nucleusFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.4);
    float scan = 0.5 + 0.5 * sin(vLocalPos.y * 8.0 - uTime * 2.2);
    vec3 baseColor = mix(uColorSecondary, uColorPrimary, fresnel * 0.85 + scan * 0.2);
    float alpha = clamp(0.48 + fresnel * 0.72 * uEnergy, 0.08, 0.92);
    gl_FragColor = vec4(baseColor * (0.85 + fresnel * 0.9), alpha);
  }
`;

export const particleVertexShader = /* glsl */ `
  attribute vec3 aGridPos;
  attribute float aScale;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uGridMorph;
  uniform float uDisperse;
  uniform float uConvergence;

  varying float vAlpha;
  varying float vMix;

  void main() {
    // Interpolate from orbital sphere (position) -> structured lattice (aGridPos) -> converged halo
    vec3 orbital = position;
    float angle = uTime * 0.14 + aPhase;
    float cosA = cos(angle);
    float sinA = sin(angle);
    orbital.xz = mat2(cosA, -sinA, sinA, cosA) * orbital.xz;
    orbital.y += sin(uTime * 0.45 + aPhase * 2.0) * 0.12;

    vec3 grid = aGridPos;
    grid.z += sin(uTime * 0.5 + aPhase) * 0.08;

    vec3 blended = mix(orbital, grid, uGridMorph);
    // Mid-page subtle outward drift so UI assembly stays crisp and legible
    blended += normalize(orbital + vec3(0.0001)) * uDisperse * 2.6;
    // Reunite tightly around the core in Chapter 08
    blended = mix(blended, orbital * 0.88, uConvergence);

    vec4 mvPosition = modelViewMatrix * vec4(blended, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 1.0);
    gl_PointSize = aScale * uPixelRatio * (18.0 / dist);

    vMix = fract(aPhase * 0.618);
    vAlpha = clamp((1.0 - uDisperse * 0.55) * (0.45 + 0.4 * sin(uTime + aPhase * 3.0)), 0.12, 0.85);
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform vec3 uColorCyan;
  uniform vec3 uColorIndigo;
  varying float vAlpha;
  varying float vMix;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = 1.0 - smoothstep(0.06, 0.5, d);
    vec3 col = mix(uColorCyan, uColorIndigo, vMix);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;

// Sky, sun and moon (HW-152). A day lasts DAY_MS of real time and follows the server's clock,
// so everyone in the world sees the same dawn. Nights are moonlit rather than black: dark enough
// to feel like night, light enough to play in. The colours here are multipliers for each zone's
// own air (see AIR in game.js), so the Emberwaste still glows and Starfall Reach stays violet.
export const DAY_MS = 48 * 60 * 1000;

// Where in the day: 0 midnight, 0.25 sunrise, 0.5 noon, 0.75 sunset. The world starts at mid-morning.
export const dayPhase = (serverMs) => ((((serverMs / DAY_MS + 0.35) % 1) + 1) % 1);

// Key moments of the day, in order. tint multiplies the zone's sky and fog; sun multiplies its sunlight.
const KEYS = [
  { at: 0.0, tint: [0.1, 0.13, 0.24], zenith: [0.01, 0.02, 0.07], sun: [0.62, 0.72, 1.0], sunI: 0.9, hemiI: 0.8, stars: 1 },
  { at: 0.2, tint: [0.11, 0.14, 0.25], zenith: [0.02, 0.03, 0.09], sun: [0.62, 0.72, 1.0], sunI: 0.85, hemiI: 0.8, stars: 1 },
  { at: 0.26, tint: [1.0, 0.58, 0.38], zenith: [0.16, 0.22, 0.46], sun: [1.0, 0.6, 0.36], sunI: 1.7, hemiI: 1.0, stars: 0 },
  { at: 0.34, tint: [1.0, 0.93, 0.86], zenith: [0.24, 0.46, 0.86], sun: [1.0, 0.92, 0.8], sunI: 3.0, hemiI: 1.5, stars: 0 },
  { at: 0.5, tint: [1.0, 1.0, 1.0], zenith: [0.22, 0.46, 0.9], sun: [1.0, 1.0, 1.0], sunI: 3.4, hemiI: 1.6, stars: 0 },
  { at: 0.66, tint: [1.0, 0.93, 0.84], zenith: [0.24, 0.44, 0.84], sun: [1.0, 0.9, 0.76], sunI: 3.0, hemiI: 1.5, stars: 0 },
  { at: 0.74, tint: [1.0, 0.52, 0.36], zenith: [0.2, 0.18, 0.42], sun: [1.0, 0.52, 0.3], sunI: 1.7, hemiI: 1.0, stars: 0 },
  { at: 0.8, tint: [0.11, 0.14, 0.25], zenith: [0.02, 0.03, 0.09], sun: [0.62, 0.72, 1.0], sunI: 0.85, hemiI: 0.8, stars: 1 },
  { at: 1.0, tint: [0.1, 0.13, 0.24], zenith: [0.01, 0.02, 0.07], sun: [0.62, 0.72, 1.0], sunI: 0.9, hemiI: 0.8, stars: 1 },
];
const mix = (a, b, k) => a + (b - a) * k,
  mix3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k)),
  smooth = (k) => k * k * (3 - 2 * k);

export function skyAt(phase) {
  const p = ((phase % 1) + 1) % 1;
  let i = 0;
  while (KEYS[i + 1].at < p) i++;
  const a = KEYS[i],
    b = KEYS[i + 1],
    k = smooth((p - a.at) / (b.at - a.at));
  // The sun climbs in the east, peaks to the south at noon and sets in the west; at night the
  // moon takes its place on the opposite side, so there is always a light casting shadows.
  const day = p > 0.25 && p < 0.75,
    angle = day ? ((p - 0.25) / 0.5) * Math.PI : ((((p + 0.25) % 1) / 0.5) % 1) * Math.PI,
    height = Math.max(0.18, Math.sin(angle)),
    dir = [Math.cos(angle) * 0.9, height, -0.45];
  const len = Math.hypot(...dir);
  return {
    phase: p,
    day,
    light: dir.map((v) => v / len),
    tint: mix3(a.tint, b.tint, k),
    zenith: mix3(a.zenith, b.zenith, k),
    sun: mix3(a.sun, b.sun, k),
    sunIntensity: mix(a.sunI, b.sunI, k),
    hemiIntensity: mix(a.hemiI, b.hemiI, k),
    stars: mix(a.stars, b.stars, k),
  };
}

// A dome around the camera: horizon colour (matched to the fog so the land fades into it),
// a zenith colour, a glowing sun or moon disc, and stars that come out at night.
export function createSkyDome(THREE, radius = 300) {
  const uniforms = {
    horizon: { value: new THREE.Color() },
    zenith: { value: new THREE.Color() },
    lightDir: { value: new THREE.Vector3(0, 1, 0) },
    lightColor: { value: new THREE.Color() },
    isDay: { value: 1 },
    stars: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: `varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: `uniform vec3 horizon, zenith, lightDir, lightColor; uniform float isDay, stars;
      varying vec3 vDir;
      float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec3 d = normalize(vDir);
        float up = clamp(d.y, 0.0, 1.0);
        vec3 col = mix(horizon, zenith, pow(up, 0.55));
        float facing = max(dot(d, normalize(lightDir)), 0.0);
        float disc = smoothstep(isDay > 0.5 ? 0.9993 : 0.9996, 1.0, facing);
        float glow = pow(facing, isDay > 0.5 ? 64.0 : 200.0) * (isDay > 0.5 ? 0.55 : 0.25);
        col += lightColor * (disc * (isDay > 0.5 ? 2.2 : 1.1) + glow);
        if (stars > 0.01 && d.y > 0.02) {
          vec3 cell = floor(d * 220.0);
          float s = hash(cell);
          float star = step(0.9965, s) * (0.5 + 0.5 * hash(cell + 7.0));
          col += vec3(star) * stars * smoothstep(0.02, 0.25, d.y);
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 16), material);
  dome.frustumCulled = false;
  dome.renderOrder = -1;
  dome.userData.uniforms = uniforms;
  return dome;
}

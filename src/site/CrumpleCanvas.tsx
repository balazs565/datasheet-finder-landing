import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * CrumpleCanvas — the page itself, printed on dark paper stock, beginning as
 * a tightly crumpled ball and unfolding flat as scroll progress rises. The
 * print texture is supplied by the mount (heroPrint.ts measures the live
 * hero DOM), so when the sheet flattens, every headline and button sits at
 * the exact position of its DOM counterpart — the crossfade is invisible.
 *
 * Mechanics: one 160×110-segment plane shaped in the vertex shader. Ridged
 * value noise at four octaves supplies V-fold creases; the ball state wraps
 * the sheet onto a noise-displaced sphere shell (gift-wrap topology — no
 * petal/candy-wrapper structure), fully released by ~58% of the scroll.
 * The remainder is staggered crease relaxation: shallow wrinkles open
 * first, deep folds pop flat last, and the crease shading fades to nothing
 * by 95% so the flat sheet is clean. Facet shading comes from screen-space
 * derivative normals.
 *
 * Budget: ~17.7k vertices / ~35k triangles, ONE draw call, one viewport-
 * sized canvas texture, dpr capped at 1.5. Fixed-seed noise — identical
 * folds every load. Palette: dark ink stock, cyan rim — never purple.
 */

const SHEET_FRACTION = 0.82; // matches the hero card's scale at handoff

const VERT = /* glsl */ `
  uniform float uProgress; // 0 = crumpled ball, 1 = flat sheet
  uniform float uTime;
  uniform vec2 uSize;      // sheet size in world units

  varying vec3 vViewPos;
  varying vec2 vUv;
  varying float vCrease;

  // Fixed-lattice value noise — deterministic, same folds every load.
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  // Ridged noise: folds paper into sharp V-creases instead of smooth hills.
  float ridge(vec2 p) {
    return 1.0 - abs(2.0 * vnoise(p) - 1.0);
  }

  void main() {
    float p = uProgress;
    vec2 c = uv - 0.5;
    vUv = uv;

    // ---- crease field: big dramatic folds down to paper grain -----------
    float macro = ridge(uv * 2.1 + 2.7);
    float meso = ridge(uv * 5.5 + 17.3);
    float fine = ridge(uv * 11.0 + 8.9);
    float micro = vnoise(uv * 26.0 + 5.9);
    vCrease = macro * 0.50 + meso * 0.32 + fine * 0.18;

    // ---- staggered relaxation: shallow folds open first, deep ones pop
    //      open late — the signature of real paper uncrumpling ------------
    float rel = smoothstep(0.0, 1.0, clamp(p * 1.5 - vCrease * 0.5, 0.0, 1.0));
    float amp = pow(1.0 - rel, 1.55);

    // ---- flat sheet, then crumple displacement --------------------------
    vec3 pos = vec3(c * uSize, 0.0);

    float ref = min(uSize.x, uSize.y);
    float h = (macro - 0.5) * 0.95 + (meso - 0.5) * 0.55 + (fine - 0.5) * 0.30 + (micro - 0.5) * 0.16;
    pos.z += h * amp * ref * 0.24;
    // facet shear: creases pull paper sideways, not just out of plane
    pos.xy += (vec2(vnoise(uv * 6.0 + 31.0), vnoise(uv * 6.0 + 47.0)) - 0.5) * amp * ref * 0.09;
    // breathing while balled up, fading away as the sheet opens
    pos.z += sin(uTime * 0.7 + uv.x * 9.0 + uv.y * 7.0) * amp * 0.05;

    // ---- ball state: the sheet wrapped onto a crumpled sphere shell, the
    //      way gift paper wraps a ball — an irregular faceted blob with no
    //      spiral/petal structure (cylindrical bends read as candy wrapper).
    //      The morph is fully released by ~0.58; the rest of the scroll is
    //      pure crease relaxation. Poles are clamped short of ±π/2 so the
    //      sheet pinches without degenerating.
    float theta = (uv.x - 0.5) * 6.2832;
    float phi = (uv.y - 0.5) * 2.8;
    vec3 dir = vec3(cos(phi) * sin(theta), sin(phi), cos(phi) * cos(theta));
    float R = 0.21 * uSize.y;
    vec3 ballPos = dir * R * (1.0 + h * 1.1 * amp + (micro - 0.5) * 0.5 * amp);

    float unfold = smoothstep(0.0, 0.58, p);
    pos = mix(ballPos, pos, unfold);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  uniform float uProgress;
  uniform sampler2D uPrint;

  varying vec3 vViewPos;
  varying vec2 vUv;
  varying float vCrease;

  void main() {
    // Flat-shaded facet normal from screen-space derivatives; flip so the
    // back of the sheet (visible mid-curl) is lit like paper, not a void.
    vec3 N = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));
    if (N.z < 0.0) N = -N;
    vec3 V = normalize(-vViewPos);

    vec3 L = normalize(vec3(-0.38, 0.52, 0.80));
    float dif = clamp(dot(N, L), 0.0, 1.0);
    float lum = dif * 0.50 + 0.55;

    // The page is the paper: dark stock print, lit per facet.
    vec3 col = texture2D(uPrint, vUv).rgb * lum;

    // Crease valleys darken while crumpled, then fade to a perfectly clean
    // sheet by 95% so nothing "scribbly" survives the handoff.
    float creaseVis = 1.0 - smoothstep(0.70, 0.95, uProgress);
    float folds = smoothstep(0.25, 0.85, vCrease);
    col *= mix(1.0, 0.62, folds * creaseVis);

    // cyan rim lifts the dark ball off the black floor
    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
    col += vec3(0.13, 0.55, 0.62) * fres * 0.18 * (1.0 - uProgress * 0.8);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function PaperSheet({
  progressRef,
  printCanvas,
  printVersion,
}: {
  progressRef: MutableRefObject<number>;
  printCanvas: HTMLCanvasElement;
  printVersion: number;
}) {
  const mesh = useRef<THREE.Mesh>(null!);
  const { viewport, size } = useThree();
  const isMobile = size.width < 768;

  const printTex = useMemo(() => {
    const tex = new THREE.CanvasTexture(printCanvas);
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 4;
    return tex;
  }, [printCanvas]);

  useEffect(() => {
    printTex.needsUpdate = true;
  }, [printTex, printVersion]);

  useEffect(() => () => printTex.dispose(), [printTex]);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: new THREE.Vector2(1, 1) },
      uPrint: { value: printTex },
    }),
    [printTex],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const u = uniforms;

    // Ease toward the scrubbed scroll value — responsive but organic.
    u.uProgress.value += (progressRef.current - u.uProgress.value) * Math.min(1, dt * 10);
    u.uTime.value = state.clock.elapsedTime;
    u.uSize.value.set(viewport.width * SHEET_FRACTION, viewport.height * SHEET_FRACTION);

    // Balled-up paper idles low and slowly turning; both settle as it opens.
    const p = u.uProgress.value;
    const ball = 1 - smoothstep01(p / 0.45);
    const m = mesh.current;
    m.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.16 * ball;
    m.rotation.x = Math.cos(state.clock.elapsedTime * 0.17) * 0.09 * ball;
    m.position.y = -viewport.height * 0.08 * ball;
    m.scale.setScalar(1 + 0.15 * ball);
  });

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1, 1, isMobile ? 110 : 160, isMobile ? 76 : 110]} />
      <shaderMaterial
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function smoothstep01(x: number) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

export default function CrumpleCanvas({
  progressRef,
  printCanvas,
  printVersion,
}: {
  progressRef: MutableRefObject<number>;
  printCanvas: HTMLCanvasElement;
  printVersion: number;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      eventSource={document.body}
      eventPrefix="client"
    >
      <PaperSheet progressRef={progressRef} printCanvas={printCanvas} printVersion={printVersion} />
    </Canvas>
  );
}

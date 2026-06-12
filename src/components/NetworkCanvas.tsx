import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Premium 3D knowledge graph: a slowly-evolving network of glowing nodes
 * (documents / products / specs) joined by faint edges, with bright "data
 * packets" travelling along connections and subtle mouse parallax.
 *
 * Budget-conscious by design: ~130 points + ~200 line segments + 16 packets,
 * one draw call each, additive blending, dpr capped at 1.5.
 */

const NODE_COUNT = 130;
const EDGE_DISTANCE = 3.4;
const MAX_EDGES_PER_NODE = 3;
const PACKET_COUNT = 16;

const BLUE = new THREE.Color('#3b82f6');
const CYAN = new THREE.Color('#22d3ee');
const SKY = new THREE.Color('#7dd3fc');

interface GraphData {
  base: Float32Array; // node rest positions
  phase: Float32Array; // per-node drift phase
  speed: Float32Array; // per-node drift speed
  nodeColors: Float32Array;
  nodeSizesSeed: Float32Array; // pulse phase per node
  edges: Array<[number, number]>;
}

function buildGraph(): GraphData {
  const rng = mulberry32(20260612);
  const base = new Float32Array(NODE_COUNT * 3);
  const phase = new Float32Array(NODE_COUNT);
  const speed = new Float32Array(NODE_COUNT);
  const nodeColors = new Float32Array(NODE_COUNT * 3);
  const nodeSizesSeed = new Float32Array(NODE_COUNT);

  for (let i = 0; i < NODE_COUNT; i++) {
    // Flattened ellipsoid cloud — wide, shallow, slightly behind the content.
    base[i * 3] = (rng() - 0.5) * 24;
    base[i * 3 + 1] = (rng() - 0.5) * 13;
    base[i * 3 + 2] = (rng() - 0.5) * 7;
    phase[i] = rng() * Math.PI * 2;
    speed[i] = 0.25 + rng() * 0.5;
    nodeSizesSeed[i] = rng() * Math.PI * 2;

    // Mostly deep blue, some cyan, a few bright sky "hub" nodes.
    const r = rng();
    const c = r > 0.92 ? SKY : r > 0.62 ? CYAN : BLUE;
    const dim = 0.45 + rng() * 0.55;
    nodeColors[i * 3] = c.r * dim;
    nodeColors[i * 3 + 1] = c.g * dim;
    nodeColors[i * 3 + 2] = c.b * dim;
  }

  // Connect close neighbours, capped per node, to form an organic mesh.
  const edges: Array<[number, number]> = [];
  const degree = new Uint8Array(NODE_COUNT);
  const v = new THREE.Vector3();
  const w = new THREE.Vector3();
  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      if (degree[i] >= MAX_EDGES_PER_NODE || degree[j] >= MAX_EDGES_PER_NODE) continue;
      v.fromArray(base, i * 3);
      w.fromArray(base, j * 3);
      if (v.distanceTo(w) < EDGE_DISTANCE) {
        edges.push([i, j]);
        degree[i]++;
        degree[j]++;
      }
    }
  }
  return { base, phase, speed, nodeColors, nodeSizesSeed, edges };
}

/** Soft radial sprite so points render as glowing orbs, not squares. */
function makeGlowTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Tiny seeded PRNG so the graph is identical every load (no layout pop). */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Graph() {
  const graph = useMemo(buildGraph, []);
  const glowMap = useMemo(makeGlowTexture, []);
  const group = useRef<THREE.Group>(null!);
  const pointsGeo = useRef<THREE.BufferGeometry>(null!);
  const linesGeo = useRef<THREE.BufferGeometry>(null!);
  const packetsGeo = useRef<THREE.BufferGeometry>(null!);
  const { size } = useThree();
  const isMobile = size.width < 768;

  // Live (drifting) node positions, recomputed each frame.
  const live = useMemo(() => new Float32Array(graph.base), [graph]);
  const linePositions = useMemo(() => new Float32Array(graph.edges.length * 6), [graph]);

  const packets = useMemo(() => {
    const rng = mulberry32(99);
    return Array.from({ length: PACKET_COUNT }, () => ({
      edge: Math.floor(rng() * graph.edges.length),
      t: rng(),
      speed: 0.12 + rng() * 0.25,
    }));
  }, [graph]);
  const packetPositions = useMemo(() => new Float32Array(PACKET_COUNT * 3), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    // Organic node drift.
    for (let i = 0; i < NODE_COUNT; i++) {
      const p = graph.phase[i];
      const s = graph.speed[i];
      live[i * 3] = graph.base[i * 3] + Math.sin(t * s + p) * 0.45;
      live[i * 3 + 1] = graph.base[i * 3 + 1] + Math.cos(t * s * 0.8 + p * 1.7) * 0.4;
      live[i * 3 + 2] = graph.base[i * 3 + 2] + Math.sin(t * s * 0.6 + p * 2.3) * 0.3;
    }
    pointsGeo.current.attributes.position.needsUpdate = true;

    // Keep edges glued to their drifting endpoints.
    for (let e = 0; e < graph.edges.length; e++) {
      const [a, b] = graph.edges[e];
      linePositions[e * 6] = live[a * 3];
      linePositions[e * 6 + 1] = live[a * 3 + 1];
      linePositions[e * 6 + 2] = live[a * 3 + 2];
      linePositions[e * 6 + 3] = live[b * 3];
      linePositions[e * 6 + 4] = live[b * 3 + 1];
      linePositions[e * 6 + 5] = live[b * 3 + 2];
    }
    linesGeo.current.attributes.position.needsUpdate = true;

    // Data packets stream along edges; when one arrives it hops to a new edge.
    for (let i = 0; i < PACKET_COUNT; i++) {
      const pk = packets[i];
      pk.t += dt * pk.speed;
      if (pk.t >= 1) {
        pk.t = 0;
        pk.edge = (pk.edge + 7 + i) % graph.edges.length;
      }
      const [a, b] = graph.edges[pk.edge];
      packetPositions[i * 3] = live[a * 3] + (live[b * 3] - live[a * 3]) * pk.t;
      packetPositions[i * 3 + 1] = live[a * 3 + 1] + (live[b * 3 + 1] - live[a * 3 + 1]) * pk.t;
      packetPositions[i * 3 + 2] = live[a * 3 + 2] + (live[b * 3 + 2] - live[a * 3 + 2]) * pk.t;
    }
    packetsGeo.current.attributes.position.needsUpdate = true;

    // Slow evolution + mouse-reactive parallax (eased, never jumpy).
    const g = group.current;
    g.rotation.y += dt * 0.02;
    const targetX = state.pointer.y * 0.06;
    const targetY = state.pointer.x * 0.1;
    g.rotation.x += (targetX - g.rotation.x) * 0.04;
    g.position.x += (targetY * 4 - g.position.x) * 0.02;
  });

  return (
    <group ref={group} scale={isMobile ? 0.75 : 1}>
      <points>
        <bufferGeometry ref={pointsGeo}>
          <bufferAttribute attach="attributes-position" args={[live, 3]} />
          <bufferAttribute attach="attributes-color" args={[graph.nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.28}
          map={glowMap}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <lineSegments>
        <bufferGeometry ref={linesGeo}>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#2f6fe0"
          transparent
          opacity={0.13}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      <points>
        <bufferGeometry ref={packetsGeo}>
          <bufferAttribute attach="attributes-position" args={[packetPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#67e8f9"
          size={0.4}
          map={glowMap}
          transparent
          opacity={0.95}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function NetworkCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 13], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      eventSource={document.body}
      eventPrefix="client"
    >
      <fog attach="fog" args={['#04060d', 12, 26]} />
      <Graph />
    </Canvas>
  );
}

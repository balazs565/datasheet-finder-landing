import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Schematic wireframe rig: a server rack with sleds, a network switch and a
 * tower UPS rendered as pure edge geometry — like hardware drawn on a
 * drafting table. Slow rotation, gentle float, subtle pointer parallax.
 */

const LINE_BLUE = '#3b82f6';
const LINE_CYAN = '#22d3ee';

function edges(geo: THREE.BufferGeometry): THREE.EdgesGeometry {
  return new THREE.EdgesGeometry(geo, 12);
}

function Wire({
  geometry,
  color = LINE_BLUE,
  opacity = 0.22,
  ...props
}: {
  geometry: THREE.EdgesGeometry;
  color?: string;
  opacity?: number;
} & JSX.IntrinsicElements['lineSegments']) {
  return (
    <lineSegments geometry={geometry} {...props}>
      <lineBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </lineSegments>
  );
}

function RackGroup() {
  const group = useRef<THREE.Group>(null!);

  const geo = useMemo(() => {
    return {
      rack: edges(new THREE.BoxGeometry(2.2, 4.6, 1.6)),
      sled: edges(new THREE.BoxGeometry(2.0, 0.32, 1.45)),
      sledOut: edges(new THREE.BoxGeometry(2.0, 0.32, 1.45)),
      switchBox: edges(new THREE.BoxGeometry(2.4, 0.3, 1.1)),
      port: edges(new THREE.BoxGeometry(0.14, 0.1, 0.02)),
      ups: edges(new THREE.BoxGeometry(0.9, 1.7, 1.2)),
    };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    // Gentle oscillation only — the hardware must stay in the margins,
    // never swinging in front of the document.
    g.rotation.y = Math.sin(t * 0.12) * 0.16 + state.pointer.x * 0.04;
    g.position.y = Math.sin(t * 0.4) * 0.12;
    g.rotation.x += (state.pointer.y * 0.05 - g.rotation.x) * 0.03;
  });

  const sledYs = [-1.7, -1.25, -0.8, -0.35, 0.55, 1.0, 1.45, 1.9];

  return (
    <group ref={group}>
      {/* Server rack, right of the sheet */}
      <group position={[5.4, 0.2, -2]} rotation={[0.06, -0.5, 0]}>
        <Wire geometry={geo.rack} opacity={0.45} />
        {sledYs.map((y) => (
          <Wire key={y} geometry={geo.sled} position={[0, y, 0]} opacity={0.25} />
        ))}
        {/* One sled pulled out for service */}
        <Wire geometry={geo.sledOut} position={[0, 0.1, 0.85]} color={LINE_CYAN} opacity={0.55} />
      </group>

      {/* Network switch, lower left */}
      <group position={[-5.7, -2.1, -2.5]} rotation={[0.25, 0.45, -0.04]}>
        <Wire geometry={geo.switchBox} opacity={0.4} />
        {Array.from({ length: 8 }, (_, i) => (
          <Wire
            key={i}
            geometry={geo.port}
            position={[-0.95 + i * 0.27, -0.04, 0.56]}
            color={i === 2 ? LINE_CYAN : LINE_BLUE}
            opacity={i === 2 ? 0.6 : 0.35}
          />
        ))}
      </group>

      {/* Tower UPS, upper left */}
      <group position={[-5.3, 2.3, -3]} rotation={[-0.1, 0.6, 0.03]}>
        <Wire geometry={geo.ups} opacity={0.32} />
      </group>
    </group>
  );
}

export default function WireframeRig() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      eventSource={document.body}
      eventPrefix="client"
    >
      <RackGroup />
    </Canvas>
  );
}

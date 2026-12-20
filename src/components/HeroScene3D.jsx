import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function GeometricCluster() {
  const groupRef = useRef();
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetX = mouseRef.current.y * 0.28;
      const targetY = mouseRef.current.x * 0.38 + t * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 3);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, dt * 3);
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.18;
      outerRingRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.24;
      innerRingRef.current.rotation.y = Math.cos(t * 0.35) * 0.25;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
      <group ref={groupRef} scale={1.15}>
        {/* Wireframe outer icosahedron */}
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#2563eb"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Inner faceted glowing core */}
        <mesh>
          <octahedronGeometry args={[0.92, 0]} />
          <meshStandardMaterial
            color="#10172a"
            emissive="#3b82f6"
            emissiveIntensity={0.7}
            metalness={0.85}
            roughness={0.2}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Subtle violet inner wireframe */}
        <mesh>
          <dodecahedronGeometry args={[1.18, 0]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Orbiting cyan ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.35, 0.016, 16, 96]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
        </mesh>

        {/* Orbiting violet ring */}
        <mesh ref={innerRingRef} rotation={[Math.PI / 3.2, Math.PI / 5, 0]}>
          <torusGeometry args={[2.05, 0.012, 16, 96]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
        </mesh>

        {/* Floating accent nodes */}
        {[
          [2.35, 0, 0, '#22d3ee'],
          [-2.35, 0, 0, '#3b82f6'],
          [0, 1.85, 0.9, '#a78bfa'],
          [1.2, -1.6, 1.1, '#38bdf8'],
        ].map(([x, y, z, color], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function ParticleField({ count = 260 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#3b82f6'),
      new THREE.Color('#22d3ee'),
      new THREE.Color('#8b5cf6'),
    ];

    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      pos[i * 3 + 2] = r * Math.cos(phi) - 1.5;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.035;
      pointsRef.current.rotation.x += Math.min(delta, 0.05) * 0.012;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene3D() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 44 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.3} color="#60a5fa" />
        <pointLight position={[-4, -2, 3]} intensity={1.4} color="#22d3ee" />
        <pointLight position={[3, -3, -2]} intensity={1.1} color="#8b5cf6" />
        <GeometricCluster />
        <ParticleField count={260} />
      </Canvas>
    </div>
  );
}

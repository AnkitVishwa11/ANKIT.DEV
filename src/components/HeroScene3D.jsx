import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import HeroFallbackVisual from './HeroFallbackVisual';

function CyberCore({ isDark }) {
  const groupRef = useRef();
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const coreRef = useRef();

  const accentColor = isDark ? '#00ff88' : '#00a35a';
  const violetColor = isDark ? '#8b5cf6' : '#7c3aed';
  const blueColor = isDark ? '#38bdf8' : '#0284c7';

  // Orbiting telemetry node coordinates
  const orbitNodes = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 2.15 + (i % 2) * 0.28;
      return {
        pos: [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.35, Math.sin(angle) * radius],
        size: i % 3 === 0 ? 0.085 : 0.055,
        color: i % 3 === 0 ? accentColor : i % 3 === 1 ? blueColor : violetColor,
      };
    });
  }, [accentColor, blueColor, violetColor]);

  // Precomputed connection line geometry between core and rings
  const icosaGeo = useMemo(() => new THREE.IcosahedronGeometry(1.18, 1), []);
  const wireGeo = useMemo(() => new THREE.EdgesGeometry(icosaGeo), [icosaGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { x, y } = state.pointer;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        x * 0.45 + t * 0.14,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -y * 0.32 + Math.sin(t * 0.4) * 0.08,
        0.04
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.18;
      outerRingRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.12;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.26;
      innerRingRef.current.rotation.y = Math.cos(t * 0.35) * 0.35;
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.06;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Wireframe Geodesic Mesh (Network / Blockchain / Code) */}
        <lineSegments geometry={wireGeo}>
          <lineBasicMaterial color={accentColor} transparent opacity={isDark ? 0.65 : 0.72} />
        </lineSegments>

        {/* Translucent inner facet shell */}
        <mesh geometry={icosaGeo}>
          <meshStandardMaterial
            color={isDark ? '#0b141a' : '#dbe6e1'}
            roughness={0.28}
            metalness={0.82}
            transparent
            opacity={isDark ? 0.45 : 0.3}
          />
        </mesh>

        {/* Pulsing Energy Core (AI / Processing) */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 1.55 : 0.9}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>

        {/* Outer Machined Gimbal Ring (Robotics / Hardware) */}
        <group ref={outerRingRef}>
          <mesh>
            <torusGeometry args={[1.82, 0.022, 12, 96]} />
            <meshStandardMaterial
              color={violetColor}
              emissive={violetColor}
              emissiveIntensity={isDark ? 0.7 : 0.3}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, idx) => (
            <mesh key={idx} position={[Math.cos(a) * 1.82, Math.sin(a) * 1.82, 0]}>
              <boxGeometry args={[0.14, 0.14, 0.14]} />
              <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.6} />
            </mesh>
          ))}
        </group>

        {/* Inner Orthogonal Ring (IoT / Telemetry) */}
        <group ref={innerRingRef}>
          <mesh>
            <torusGeometry args={[1.48, 0.015, 10, 80]} />
            <meshStandardMaterial
              color={blueColor}
              emissive={blueColor}
              emissiveIntensity={isDark ? 0.8 : 0.35}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>

        {/* Orbiting IoT Node Array */}
        {orbitNodes.map((node, i) => (
          <mesh key={i} position={node.pos}>
            <sphereGeometry args={[node.size, 14, 14]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={isDark ? 1.1 : 0.5}
            />
          </mesh>
        ))}

        {/* Ambient particles */}
        <Sparkles
          count={isDark ? 42 : 24}
          scale={5.2}
          size={isDark ? 1.8 : 1.4}
          speed={0.3}
          opacity={isDark ? 0.55 : 0.35}
          color={accentColor}
        />
      </group>
    </Float>
  );
}

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HeroScene3D({ isDark = true }) {
  return (
    <SceneErrorBoundary fallback={<HeroFallbackVisual />}>
      <div className="h-full w-full" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 5.6], fov: 44 }}
          dpr={[1, 1.8]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={isDark ? 0.45 : 0.8} />
          <directionalLight position={[5, 5, 5]} intensity={1.1} color="#ffffff" />
          <pointLight position={[-4, -2, 3]} intensity={1.2} color={isDark ? '#00ff88' : '#0284c7'} />
          <pointLight position={[4, 3, -3]} intensity={0.9} color="#8b5cf6" />
          <CyberCore isDark={isDark} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}

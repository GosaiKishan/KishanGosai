
import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const CyberCore = () => {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<any>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Geometry setup for Dodecahedron and its edges
  const dodecahedronGeom = useMemo(() => new THREE.DodecahedronGeometry(1.5, 0), []);
  const edgesGeom = useMemo(() => new THREE.EdgesGeometry(dodecahedronGeom), [dodecahedronGeom]);

  // Refs for smooth animation (lerping)
  const emissiveRef = useRef(new THREE.Color('#000000'));
  const targetEmissive = useMemo(() => new THREE.Color(isHovered ? '#86198f' : '#000000'), [isHovered]);
  const distortRef = useRef(0.4);
  const targetDistort = isHovered ? 0.7 : 0.4;
  
  useFrame((state, delta) => {
    if (!groupRef.current || !materialRef.current) return;

    const { clock, mouse } = state;

    // 1. Constant Rotation (opposite directions)
    // The inner group containing the dodecahedron and its outline is at index 0
    groupRef.current.children[0].rotation.y += delta * 0.1; // Core
    groupRef.current.children[1].rotation.y -= delta * 0.15; // Shell

    // 2. Ambient 'breathing' effect
    const pulse = Math.sin(clock.getElapsedTime() * 1.5) * 0.05 + 1;
    groupRef.current.scale.set(pulse, pulse, pulse);

    // 3. Interactive tilt system (lerped for smoothness)
    const targetQuaternion = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(
        mouse.y * Math.PI * 0.1,
        mouse.x * Math.PI * 0.1,
        0,
        'YXZ'
      )
    );
    groupRef.current.quaternion.slerp(targetQuaternion, 0.1);

    // Hover state transitions (emissive glow and distortion)
    emissiveRef.current.lerp(targetEmissive, delta * 5);
    materialRef.current.emissive = emissiveRef.current;
    
    distortRef.current = THREE.MathUtils.lerp(distortRef.current, targetDistort, delta * 5);
    materialRef.current.distort = distortRef.current;
  });

  return (
    <group 
      ref={groupRef}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
    >
      {/* Central Core Group */}
      <group>
        {/* Blue fill */}
        <mesh geometry={dodecahedronGeom}>
          <MeshDistortMaterial
            ref={materialRef}
            color="#4338ca" // Solid blue color
            metalness={0.8}
            roughness={0.2}
            speed={2}
            distort={0.4}
            emissive="#000000" // Start with no glow
          />
        </mesh>
        {/* Black outline */}
        <lineSegments geometry={edgesGeom}>
          <lineBasicMaterial color="black" linewidth={2} />
        </lineSegments>
      </group>
      
      {/* Outer Shell: Semi-transparent Icosahedron wireframe */}
      <Icosahedron args={[2.2, 0]}>
        <meshBasicMaterial wireframe color="white" transparent opacity={0.3} />
      </Icosahedron>
    </group>
  );
};

export default CyberCore;

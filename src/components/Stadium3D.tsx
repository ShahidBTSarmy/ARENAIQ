import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, Line } from '@react-three/drei';
import * as THREE from 'three';

// A single tier of the stadium
const StadiumTier = ({ radius, height, y, color, wireframe = false, opacity = 1 }: any) => {
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[radius + 2, radius, height, 64, 1, true]} />
      <meshStandardMaterial 
        color={color} 
        side={THREE.DoubleSide} 
        wireframe={wireframe}
        transparent
        opacity={wireframe ? opacity * 0.3 : opacity}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
};

// The central field
const Field = ({ opacity = 1 }) => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      <circleGeometry args={[10, 64]} />
      <meshStandardMaterial color="#38A169" roughness={0.8} metalness={0.1} transparent opacity={opacity} />
    </mesh>
  );
};

// A defining central structure (e.g., a massive floating holographic core or jumbotron)
const CoreStructure = ({ activeLayer }: { activeLayer: string }) => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5 + 4;
    }
  });

  const getCoreColor = () => {
    switch (activeLayer) {
      case 'hvac': return '#ECC94B';
      case 'network': return '#9F7AEA';
      case 'sensors': return '#48BB78';
      default: return '#63B3ED';
    }
  };

  return (
    <group ref={meshRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh>
          <octahedronGeometry args={[2, 0]} />
          <meshStandardMaterial 
            color={getCoreColor()} 
            wireframe 
            emissive={getCoreColor()} 
            emissiveIntensity={2} 
            transparent 
            opacity={0.8} 
          />
        </mesh>
        <mesh scale={0.8}>
          <octahedronGeometry args={[2, 0]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
        </mesh>
      </Float>
      {/* Light beam */}
      <mesh position={[0, -5, 0]}>
        <cylinderGeometry args={[0.5, 2, 10, 32, 1, true]} />
        <meshBasicMaterial color={getCoreColor()} transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

// Roof structure
const Canopy = ({ opacity = 1 }) => {
  return (
    <mesh position={[0, 8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <torusGeometry args={[18, 1, 16, 64]} />
      <meshStandardMaterial color="#E2E8F0" roughness={0.1} metalness={0.9} transparent opacity={opacity} />
    </mesh>
  );
};

const RoofTies = ({ opacity = 1 }) => {
  return (
    <mesh position={[0, 4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[18, 22, 8, 32, 1, true]} />
      <meshStandardMaterial color="#A0AEC0" wireframe transparent opacity={opacity * 0.2} />
    </mesh>
  );
};

// HVAC Layer Visualization
const HVACLayer = ({ active }: { active: boolean }) => {
  if (!active) return null;
  return (
    <group>
       <mesh position={[0, 5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
         <torusGeometry args={[14, 0.5, 32, 64]} />
         <meshStandardMaterial color="#ECC94B" emissive="#ECC94B" emissiveIntensity={1} transparent opacity={0.6} wireframe />
       </mesh>
       <mesh position={[0, 6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
         <torusGeometry args={[18, 0.5, 32, 64]} />
         <meshStandardMaterial color="#ECC94B" emissive="#ECC94B" emissiveIntensity={1} transparent opacity={0.4} wireframe />
       </mesh>
       <mesh position={[-5, 4, -5]}>
         <cylinderGeometry args={[0.5, 0.5, 8, 16]} />
         <meshStandardMaterial color="#ECC94B" metalness={0.8} />
       </mesh>
       <mesh position={[5, 4, 5]}>
         <cylinderGeometry args={[0.5, 0.5, 8, 16]} />
         <meshStandardMaterial color="#ECC94B" metalness={0.8} />
       </mesh>
       <mesh position={[-5, 4, 5]}>
         <cylinderGeometry args={[0.5, 0.5, 8, 16]} />
         <meshStandardMaterial color="#ECC94B" metalness={0.8} />
       </mesh>
       <mesh position={[5, 4, -5]}>
         <cylinderGeometry args={[0.5, 0.5, 8, 16]} />
         <meshStandardMaterial color="#ECC94B" metalness={0.8} />
       </mesh>
    </group>
  );
};

// Network Nodes Layer
const NetworkLayer = ({ active }: { active: boolean }) => {
  const nodes = useMemo(() => {
    return Array.from({ length: 30 }).map(() => [
      (Math.random() - 0.5) * 35,
      Math.random() * 8 + 2,
      (Math.random() - 0.5) * 35
    ] as [number, number, number]);
  }, []);

  if (!active) return null;

  return (
    <group>
      {nodes.map((pos, i) => (
        <group key={i}>
          <mesh position={pos}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial color="#9F7AEA" emissive="#9F7AEA" emissiveIntensity={2} />
          </mesh>
          {i > 0 && (
            <Line
              points={[nodes[i-1], pos]}
              color="#9F7AEA"
              lineWidth={1}
              transparent
              opacity={0.4}
            />
          )}
        </group>
      ))}
      <Line points={[nodes[nodes.length - 1], nodes[0]]} color="#9F7AEA" lineWidth={1} transparent opacity={0.4} />
    </group>
  );
};

// IoT Sensors Layer
const SensorsLayer = ({ active }: { active: boolean }) => {
  const sensors = useMemo(() => {
    const s = [];
    for(let i=0; i<60; i++) {
       const angle = Math.random() * Math.PI * 2;
       const radius = 5 + Math.random() * 15;
       s.push({
         pos: [Math.cos(angle) * radius, 1 + Math.random() * 8, Math.sin(angle) * radius] as [number, number, number],
         status: Math.random() > 0.85 ? '#E53E3E' : '#48BB78'
       });
    }
    return s;
  }, []);

  if (!active) return null;

  return (
    <group>
      {sensors.map((s, i) => (
        <Float key={i} speed={4} rotationIntensity={2} floatIntensity={1}>
          <mesh position={s.pos}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial color={s.status} emissive={s.status} emissiveIntensity={2} transparent opacity={0.9} />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

export default function Stadium3D({ activeLayer }: { activeLayer: string }) {
  const structureOpacity = activeLayer === 'structure' ? 1 : 0.15;

  return (
    <div className="w-full h-full relative cursor-move rounded-[32px] overflow-hidden bg-gradient-to-b from-[#1A202C] to-[#2D3748]">
      <Canvas camera={{ position: [25, 20, 25], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4299E1" />
        
        {/* Ground plane for shadows */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#1A202C" />
        </mesh>

        <group position={[0, 0, 0]}>
          <Field opacity={structureOpacity} />
          {/* Seating Tiers */}
          <StadiumTier radius={12} height={4} y={2} color="#4A5568" opacity={structureOpacity} />
          <StadiumTier radius={16} height={4} y={5} color="#2D3748" opacity={structureOpacity} />
          <StadiumTier radius={20} height={4} y={8} color="#1A202C" opacity={structureOpacity} />
          
          <Canopy opacity={structureOpacity} />
          <RoofTies opacity={structureOpacity} />
          
          <CoreStructure activeLayer={activeLayer} />

          {/* Overlays */}
          <HVACLayer active={activeLayer === 'hvac'} />
          <NetworkLayer active={activeLayer === 'network'} />
          <SensorsLayer active={activeLayer === 'sensors'} />
        </group>

        <ContactShadows position={[0, -0.05, 0]} opacity={0.4} scale={50} blur={2} far={10} />
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 6} 
          maxPolarAngle={Math.PI / 2.1} 
          minDistance={20} 
          maxDistance={60}
          autoRotate
          autoRotateSpeed={0.5}
        />
        <Environment preset="city" />
      </Canvas>
      
      {/* Overlay UI elements on the 3D canvas */}
      <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
        <div className="bg-white/10 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/20">
          Live Render
        </div>
        <div className="bg-[#48BB78]/20 text-[#48BB78] backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-[#48BB78]/30 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#48BB78] animate-pulse"></span>
          Data Sync Active
        </div>
      </div>
    </div>
  );
}

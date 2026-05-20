import { useRef, useState } from 'react';
import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { useAppState, Section } from '../store';
import { Text, useCursor, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { ThreeDLogo } from './ThreeDLogo';

const SECTIONS: { key: Section; index: string; title: string; color: string }[] = [
  { key: 'intro', index: '01', title: 'APRESENTAÇÃO', color: '#cbd815' }, // Lime Green
  { key: 'agency', index: '02', title: 'BUILD.AGENCY', color: '#7367ce' }, // Brand Purple
  { key: 'design', index: '03', title: 'BUILD.DESIGN', color: '#ffffff' }, // Pure White
  { key: 'studio', index: '04', title: 'BUILD.STUDIO', color: '#cbd815' }, // Lime Green
  { key: 'creative', index: '05', title: 'BUILD.CREATIVE', color: '#7367ce' }, // Brand Purple
];

export function Corridor() {
  const logoRef = useRef<THREE.Group>(null);
  
  // Slow elegant rotation of the monumental B logo at the center
  useFrame((state) => {
    if (logoRef.current) {
      logoRef.current.rotation.y = state.clock.getElapsedTime() * 0.18;
    }
  });

  return (
    <group>
      <CameraRig />
      
      {/* Floating dual-color sparkles to match brand identity (Purple and Lime-Green) */}
      <Sparkles 
        count={80} 
        scale={[15, 8, 15]} 
        position={[0, 2, 0]} 
        color="#cbd815" // Lime/Green particles
        size={2.2} 
        speed={0.3} 
        noise={0.5} 
      />
      <Sparkles 
        count={80} 
        scale={[15, 8, 15]} 
        position={[0, 2, 0]} 
        color="#8c7df0" // Purple particles
        size={2.2} 
        speed={0.25} 
        noise={0.5} 
      />

      {/* --- CENTRAL MONUMENTAL 'B' GEOMETRIC LOGO (EXTRUDED FROM THE BRAND SVG) --- */}
      <group ref={logoRef} position={[0, 2.2, 0]}>
        
        {/* Glow core inside the logo symbol */}
        <pointLight position={[0, 0, 0]} intensity={3.5} color="#8c7df0" distance={8} />
        <pointLight position={[0, -0.8, 0]} intensity={2.5} color="#cbd815" distance={5} />

        {/* Real 3D Extruded Logo Component */}
        <group position={[0, 0, 0]}>
          <ThreeDLogo />
        </group>

      </group>

      {/* --- FLOATING AMBIENT LIGHT RINGS & SHIELDS --- */}

      {/* --- THE GRAND NEON DIAL OBSERVATORY PLATFORM --- */}
      <group position={[0, -0.05, 0]}>
        
        {/* Main circular frosted glass deck */}
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[7.2, 7.2, 0.15, 64]} />
          <meshStandardMaterial 
            color="#141923" 
            transparent
            opacity={0.85}
            roughness={0.2} 
            metalness={0.3} 
          />
        </mesh>

        {/* Outer dark obsidian support rim with brass ticking */}
        <mesh position={[0, -0.055, 0]}>
          <cylinderGeometry args={[7.32, 7.32, 0.22, 64]} />
          <meshStandardMaterial color="#0b0c0f" roughness={0.3} metalness={0.8} />
        </mesh>

        {/* Concentric neon rings projecting on the frosted platform */}
        {/* Inner Lime green neon ring */}
        <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.5, 2.54, 64]} />
          <meshBasicMaterial color={[1.8, 2.2, 0.2]} toneMapped={false} transparent opacity={0.8} />
        </mesh>

        {/* Mid-range Deep Purple neon ring */}
        <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[4.8, 4.85, 64]} />
          <meshBasicMaterial color={[1.1, 0.8, 2.5]} toneMapped={false} transparent opacity={0.7} />
        </mesh>

        {/* Outer White tick/alignment ring */}
        <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[6.4, 6.43, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
        </mesh>

        {/* Elegant brass compass inlays around the edge of the disk */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          return (
            <mesh 
              key={i} 
              position={[Math.sin(angle) * 6.8, 0.09, Math.cos(angle) * 6.8]} 
              rotation={[0, -angle, 0]}
            >
              <boxGeometry args={[0.04, 0.01, 0.3]} />
              <meshStandardMaterial color="#cbd815" metalness={0.9} roughness={0.1} />
            </mesh>
          );
        })}

        {/* Heavy central pedestal holding the logo view */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[1.5, 1.8, 0.2, 32]} />
          <meshStandardMaterial color="#08090d" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Brass trim on the central pedestal */}
        <mesh position={[0, 0.21, 0]}>
          <cylinderGeometry args={[1.4, 1.4, 0.02, 32]} />
          <meshStandardMaterial color="#cbd815" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* --- FIVE FLOATING CRYSTAL MONOLITH PORTALS IN A PERFECT ORBITAL RADIUS --- */}
      {SECTIONS.map((sec, i) => {
        const radius = 3.6; // Position radius
        const angle = (i / 5) * Math.PI * 2;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;

        return (
          <GlassMonolith 
            key={sec.key}
            position={[x, 0.05, z]} 
            rotation={[0, angle, 0]} // Direct orthogonal perpendicular face to the camera
            title={sec.title} 
            section={sec.key} 
            index={sec.index} 
            color={sec.color}
          />
        );
      })}

    </group>
  );
}

// Highly integrated Glass Monolith Card holding the section navigation portal
interface GlassMonolithProps {
  position: [number, number, number];
  rotation: [number, number, number];
  title: string;
  section: Section;
  index: string;
  color: string;
}

function GlassMonolith({ 
  position, 
  rotation, 
  title, 
  section,
  index,
  color,
}: GlassMonolithProps) {
  const { currentSection, setCurrentSection } = useAppState();
  const isActive = currentSection === section;
  const isCorridor = currentSection === 'corridor';
  const [hovered, setHovered] = useState(false);
  
  useCursor(hovered && isCorridor, 'pointer', 'auto');

  const handleClick = (e: any) => {
    e.stopPropagation();
    if (isCorridor) {
      setCurrentSection(section);
      setHovered(false);
    }
  };

  // Dynamically blend the section colors
  const activeColor = color;

  return (
    <group position={position} rotation={rotation}>
      
      {/* Dark Marble Platform under each monolith with shiny metallic trim */}
      <group position={[0, -0.01, 0]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[2.0, 0.1, 0.5]} />
          <meshStandardMaterial color="#0f1116" roughness={0.4} metalness={0.6} />
        </mesh>
        
        {/* Brass plate highlights */}
        <mesh position={[0, 0.05, 0.22]}>
          <boxGeometry args={[1.8, 0.01, 0.03]} />
          <meshStandardMaterial color="#cbd815" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>

      {/* Point light providing back ambient spill matching the item's identity color */}
      <pointLight 
        position={[0, 1.8, -0.3]} 
        intensity={isActive ? 3.5 : hovered && isCorridor ? 2.5 : 0.8} 
        color={activeColor} 
        distance={4.5} 
      />

      {/* Interactive Monolith Panel trigger area */}
      <group 
        onClick={handleClick}
        onPointerOver={(e) => { e.stopPropagation(); if (isCorridor) setHovered(true); }}
        onPointerOut={() => { setHovered(false); }}
        position={[0, 1.45, 0]}
      >
        {/* Physical Heavy Frosted Screen Plate styled flawlessly */}
        <mesh castShadow>
          <boxGeometry args={[1.5, 2.4, 0.04]} />
          <meshStandardMaterial 
            color={hovered && isCorridor ? "#251b3d" : "#10141e"}
            transparent
            opacity={0.8}
            metalness={0.3} 
            roughness={0.2} 
            emissive={isActive ? color : hovered && isCorridor ? "#4e47cf" : "#000000"}
            emissiveIntensity={isActive ? 1.2 : hovered && isCorridor ? 0.6 : 0}
          />
        </mesh>

        {/* Corner alignment anchors (Metallic buttons) */}
        {[-0.68, 0.68].map((cx) => 
          [-1.12, 1.12].map((cy) => (
            <mesh key={`${cx}-${cy}`} position={[cx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.08]} />
              <meshStandardMaterial color={activeColor} metalness={0.9} roughness={0.1} />
            </mesh>
          ))
        )}

        {/* Elegant outline neon frame that lights up based on hovering or focus status */}
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1.505, 2.405, 0.045)]} />
          <lineBasicMaterial 
            color={isActive || (hovered && isCorridor) ? color : "#3d4b5e"} 
            toneMapped={false} 
            transparent 
            opacity={isActive || hovered ? 1 : 0.4}
          />
        </lineSegments>

        {/* Laser-Etched Texturing Information inside glass */}
        {/* Index of the sector */}
        <Text 
          position={[-0.55, 1.0, 0.03]} 
          fontSize={0.09} 
          color={isActive || (hovered && isCorridor) ? activeColor : "#6c7a90"} 
          anchorX="left" 
          anchorY="top"
          fontWeight={600}
        >
          {index}
        </Text>

        {/* Segment Name representation */}
        <Text 
          position={[0, 0.1, 0.03]} 
          fontSize={0.115} 
          color={isActive ? "#ffffff" : hovered && isCorridor ? activeColor : "#b3becc"} 
          anchorX="center" 
          anchorY="middle"
          letterSpacing={0.1}
          fontWeight={500}
        >
          {title}
        </Text>
        
        {/* Explore instructions prompt */}
        <Text 
          position={[0, -0.65, 0.03]} 
          fontSize={0.05} 
          color={isActive ? "#ffffff" : hovered && isCorridor ? activeColor : "#526279"} 
          anchorX="center" 
          letterSpacing={0.35}
          fontWeight={300}
        >
          {isCorridor ? 'ABRIR EXPERIÊNCIA' : 'EXPOSIÇÃO ATIVA'}
        </Text>

        {/* Glowing floating ring underneath the panel during hover */}
        <mesh position={[0, -1.25, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.3, 0.3]} />
          <meshBasicMaterial 
            color={activeColor} 
            transparent 
            opacity={hovered && isCorridor ? 0.35 : isActive ? 0.5 : 0.05} 
            blending={THREE.AdditiveBlending} 
          />
        </mesh>
      </group>

    </group>
  );
}

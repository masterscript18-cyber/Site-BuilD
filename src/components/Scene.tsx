import { ScrollControls } from '@react-three/drei';
import { Corridor } from './Corridor';
import { Environment } from '@react-three/drei';

export function Scene() {
  return (
    <>
      {/* Ambient gradient lighting simulation for royal brand purple hue */}
      <hemisphereLight color="#241e40" groundColor="#06080c" intensity={2.2} />
      
      {/* Majestic, focused architectural keylights to generate glossy reflections on the glass and chrome */}
      <spotLight position={[0, 15, 0]} angle={1.2} penumbra={1} intensity={6} color="#ffffff" castShadow />
      <directionalLight position={[-12, 6, -12]} intensity={4.5} color="#8c7df0" /> {/* Brand Purple backlight */}
      <directionalLight position={[12, 6, -12]} intensity={4} color="#cbd815" />   {/* Brand Lime highlight */}
      <directionalLight position={[0, 8, 12]} intensity={2.5} color="#ffffff" />    {/* Fill light from front */}
      
      {/* Seamless obsidian mist blending with the canvas back-color */}
      <fog attach="fog" args={['#06080c', 5, 25]} />

      <ScrollControls pages={5} damping={0.2}>
        <Corridor />
      </ScrollControls>
    </>
  );
}


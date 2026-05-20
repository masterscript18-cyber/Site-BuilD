import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import { useAppState } from '../store';
import * as THREE from 'three';
import { useRef } from 'react';

const SECTIONS = ['intro', 'agency', 'design', 'studio', 'creative'];
const ORBIT_RADIUS = 7.5; // Overview radius
const FOCUS_RADIUS = 4.8; // Zoomed position radius

export function CameraRig() {
  const scroll = useScroll();
  const { currentSection } = useAppState();
  const currentLookAt = useRef(new THREE.Vector3(0, 1.4, 0));
  const currentCamPos = useRef(new THREE.Vector3(0, 1.8, ORBIT_RADIUS));

  useFrame((state, delta) => {
    const mouse = state.pointer; // Use pointer coordinates for subtle luxury parallax

    if (currentSection === 'corridor') {
      // Rotate camera smoothly in a 360-degree circle based on scroll alignment
      const offset = scroll ? scroll.offset : 0;
      const angle = offset * Math.PI * 2;
      
      const targetX = Math.sin(angle) * ORBIT_RADIUS + mouse.x * 0.4;
      const targetY = 1.8 + mouse.y * 0.3;
      const targetZ = Math.cos(angle) * ORBIT_RADIUS;

      currentCamPos.current.lerp(new THREE.Vector3(targetX, targetY, targetZ), 4 * delta);
      state.camera.position.copy(currentCamPos.current);

      // Target slightly below center to give dramatic scale upward to the central B monument
      const targetLookAt = new THREE.Vector3(0, 1.3, 0);
      currentLookAt.current.lerp(targetLookAt, 4 * delta);
      state.camera.lookAt(currentLookAt.current);
    } else {
      // Zoom into the selected Monolith slot inside the circular array
      const index = SECTIONS.indexOf(currentSection);
      if (index !== -1) {
        const angle = (index / 5) * Math.PI * 2;

        const targetX = Math.sin(angle) * FOCUS_RADIUS + mouse.x * 0.15;
        const targetY = 1.45 + mouse.y * 0.1;
        const targetZ = Math.cos(angle) * FOCUS_RADIUS;

        // Animate camera close up to the monolith screen
        currentCamPos.current.lerp(new THREE.Vector3(targetX, targetY, targetZ), 4 * delta);
        state.camera.position.copy(currentCamPos.current);

        // Center view on this monolith's coordinate card
        const monolithX = Math.sin(angle) * 3.2;
        const monolithZ = Math.cos(angle) * 3.2;
        const targetLookAt = new THREE.Vector3(monolithX, 1.4, monolithZ);
        
        currentLookAt.current.lerp(targetLookAt, 4 * delta);
        state.camera.lookAt(currentLookAt.current);
      }
    }
  });

  return null;
}


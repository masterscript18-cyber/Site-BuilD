/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Canvas } from '@react-three/fiber';
import { Suspense, useState, useEffect } from 'react';
import { AppStateProvider } from './store';
import { Scene } from './components/Scene';
import { Overlay } from './components/Overlay';

export default function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <AppStateProvider>
      <div className="fixed inset-0 w-full h-full overflow-hidden bg-[#06080c] select-none">
        <Canvas 
          gl={{ antialias: true, alpha: false }} 
          camera={{ position: [0, 1.6, 5], fov: 55 }}
          className="w-full h-full touch-none"
        >
          <color attach="background" args={['#06080c']} />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
        <Overlay />
      </div>
    </AppStateProvider>
  );
}

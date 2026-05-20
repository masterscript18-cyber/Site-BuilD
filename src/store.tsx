import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Section = 'corridor' | 'intro' | 'agency' | 'design' | 'studio' | 'creative';

interface AppState {
  currentSection: Section;
  setCurrentSection: (s: Section) => void;
  targetZ: number;
  setTargetZ: (z: number) => void;
}

const Context = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [currentSection, setCurrentSection] = useState<Section>('corridor');
  const [targetZ, setTargetZ] = useState(0);
  
  return (
    <Context.Provider value={{ currentSection, setCurrentSection, targetZ, setTargetZ }}>
      {children}
    </Context.Provider>
  );
}

export function useAppState() {
  const context = useContext(Context);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
}

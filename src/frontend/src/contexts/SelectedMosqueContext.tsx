import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { MosqueId } from '../backend';

interface SelectedMosqueContextType {
  selectedMosqueId: MosqueId | null;
  setSelectedMosqueId: (id: MosqueId | null) => void;
}

const SelectedMosqueContext = createContext<SelectedMosqueContextType | undefined>(undefined);

export function SelectedMosqueProvider({ children }: { children: ReactNode }) {
  const [selectedMosqueId, setSelectedMosqueId] = useState<MosqueId | null>(null);

  // Load selected mosque from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('selectedMosqueId');
    if (saved) {
      setSelectedMosqueId(BigInt(saved));
    }
  }, []);

  // Save to localStorage when changed
  const handleSetSelectedMosqueId = (id: MosqueId | null) => {
    setSelectedMosqueId(id);
    if (id !== null) {
      localStorage.setItem('selectedMosqueId', id.toString());
    } else {
      localStorage.removeItem('selectedMosqueId');
    }
  };

  return (
    <SelectedMosqueContext.Provider value={{ selectedMosqueId, setSelectedMosqueId: handleSetSelectedMosqueId }}>
      {children}
    </SelectedMosqueContext.Provider>
  );
}

export function useSelectedMosque() {
  const context = useContext(SelectedMosqueContext);
  if (context === undefined) {
    throw new Error('useSelectedMosque must be used within a SelectedMosqueProvider');
  }
  return context;
}

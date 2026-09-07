"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { tactileAudio } from "@/utils/audio";

export type ViewMode = "habitable" | "tecnico";

interface ViewModeContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  toggleMode: () => void;
}

const ViewModeContext = createContext<ViewModeContextType>({
  mode: "habitable",
  setMode: () => {},
  toggleMode: () => {},
});

export function ViewModeProvider({ children }: { children: ReactNode }) {
  // Default to 'habitable' (warm, clear, benefit-driven for buyers)
  const [mode, setModeState] = useState<ViewMode>("habitable");

  const setMode = (newMode: ViewMode) => {
    tactileAudio.playMechanicalSnap();
    setModeState(newMode);
  };

  const toggleMode = () => {
    tactileAudio.playMechanicalSnap();
    setModeState((prev) => (prev === "habitable" ? "tecnico" : "habitable"));
  };

  return (
    <ViewModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  return useContext(ViewModeContext);
}

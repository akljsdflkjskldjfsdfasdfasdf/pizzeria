"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Preloader from "@/components/layout/Preloader";

/**
 * Holds a single "the site has finished its first load" flag. The Preloader
 * flips it to `true` the moment its curtain starts lifting, and the Hero /
 * SmoothScroll wait for it so no animation fires before everything is ready.
 */
const ReadyContext = createContext(false);

export const useAppReady = () => useContext(ReadyContext);

export default function LoadingProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  return (
    <ReadyContext.Provider value={ready}>
      {children}
      <Preloader onReveal={() => setReady(true)} />
    </ReadyContext.Provider>
  );
}

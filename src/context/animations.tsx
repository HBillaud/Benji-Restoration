"use client";

import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";

const AnimationsContext = createContext(false);

// Separate component so key changes force a full remount of the subtree.
function Inner({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function AnimationsProvider({ storageKey, children }: { storageKey: string; children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [mountKey, setMountKey] = useState(0);

  useLayoutEffect(() => {
    if (!sessionStorage.getItem(storageKey)) {
      sessionStorage.setItem(storageKey, "1");
      // Batch both updates — React 18 merges them into one synchronous re-render
      // before the browser paints, so children remount with enabled=true already set.
      setEnabled(true);
      setMountKey(k => k + 1);
    }
  }, [storageKey]);

  return (
    <AnimationsContext.Provider value={enabled}>
      <Inner key={mountKey}>{children}</Inner>
    </AnimationsContext.Provider>
  );
}

export const useAnimationsEnabled = () => useContext(AnimationsContext);

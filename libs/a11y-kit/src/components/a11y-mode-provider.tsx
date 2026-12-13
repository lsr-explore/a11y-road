'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

interface A11yModeContextValue {
  isAccessible: boolean;
  toggle: () => void;
}

const A11yModeContext = createContext<A11yModeContextValue>({
  isAccessible: false,
  toggle: () => {},
});

const STORAGE_KEY = 'a11y-kit-mode';

export const A11yModeProvider = ({
  children,
  storageKey = STORAGE_KEY,
  forceBroken = false,
}: {
  children: ReactNode;
  storageKey?: string;
  forceBroken?: boolean;
}) => {
  const [isAccessible, setIsAccessible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (forceBroken) {
      setMounted(true);
      return;
    }
    try {
      setIsAccessible(sessionStorage.getItem(storageKey) === 'true');
    } catch {
      // Storage can be blocked. Keep the current mode in React state.
    }
    setMounted(true);
  }, [storageKey, forceBroken]);

  useEffect(() => {
    if (mounted && !forceBroken) {
      try {
        sessionStorage.setItem(storageKey, String(isAccessible));
      } catch {
        // A failed write must not prevent switching modes.
      }
    }
  }, [isAccessible, mounted, storageKey, forceBroken]);

  const toggle = () => {
    if (!forceBroken) {
      setIsAccessible((prev) => !prev);
    }
  };

  const effectiveAccessible = forceBroken ? false : isAccessible;

  return (
    <A11yModeContext.Provider value={{ isAccessible: effectiveAccessible, toggle }}>
      {children}
    </A11yModeContext.Provider>
  );
};

export const useA11yMode = () => {
  return useContext(A11yModeContext);
};

'use client';

import { createContext, type ReactNode, useCallback, useContext, useState } from 'react';

export interface AnnotationSelection {
  id: string;
  name: string;
  number: number;
}

interface A11yNamesContextValue {
  isOn: boolean;
  selected: AnnotationSelection | null;
  select: (selection: AnnotationSelection | null) => void;
  toggle: () => void;
  setOn: (on: boolean) => void;
}

const A11yNamesContext = createContext<A11yNamesContextValue>({
  isOn: false,
  selected: null,
  select: () => {},
  toggle: () => {},
  setOn: () => {},
});

export const A11yNamesProvider = ({ children }: { children: ReactNode }) => {
  const [selected, select] = useState<AnnotationSelection | null>(null);
  const [isOn, setIsOn] = useState(false);
  const toggle = useCallback(() => setIsOn((prev) => !prev), []);
  const setOn = useCallback((on: boolean) => setIsOn(on), []);

  return (
    <A11yNamesContext.Provider value={{ isOn, toggle, setOn, selected, select }}>
      {children}
    </A11yNamesContext.Provider>
  );
};

export const useA11yNames = () => useContext(A11yNamesContext);

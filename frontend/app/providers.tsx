"use client";

import { createContext, useContext, ReactNode } from "react";

type InitialMockChainsType = Readonly<Record<number, string>>;

const initialMockChains: InitialMockChainsType = {
  31337: "http://localhost:8545",
} as const;

const MockChainsContext = createContext<InitialMockChainsType>(initialMockChains);

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MockChainsContext.Provider value={initialMockChains}>
      {children}
    </MockChainsContext.Provider>
  );
}

export function useMockChains(): InitialMockChainsType {
  return useContext(MockChainsContext);
}






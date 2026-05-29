import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// 1. Define the shape of the context value
interface CounterContextType {
  count: number;
  increment: () => void;
}

// 2. Create the context with a default of undefined
//    (we'll guard against using it outside the provider)
const CounterContext = createContext<CounterContextType | undefined>(undefined);

// 3. Provider component — wraps any subtree that needs counter access
export function CounterProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);

  return (
    <CounterContext.Provider value={{ count, increment }}>
      {children}
    </CounterContext.Provider>
  );
}

// 4. Custom hook — the only way components should read the counter
export function useCounter(): CounterContextType {
  const ctx = useContext(CounterContext);
  if (!ctx) {
    throw new Error("useCounter must be used inside a <CounterProvider>");
  }
  return ctx;
}

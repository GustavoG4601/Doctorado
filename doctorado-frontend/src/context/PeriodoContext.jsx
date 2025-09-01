import { createContext, useState, useContext } from "react";

const PeriodoContext = createContext();

export function PeriodoProvider({ children }) {
  const [periodo, setPeriodo] = useState("2025-2"); // periodo actual por defecto

  return (
    <PeriodoContext.Provider value={{ periodo, setPeriodo }}>
      {children}
    </PeriodoContext.Provider>
  );
}

export function usePeriodo() {
  return useContext(PeriodoContext);
}

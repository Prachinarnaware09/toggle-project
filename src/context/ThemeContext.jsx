import React, { createContext, useContext, useState } from "react";

// Create Context
const ThemeContext = createContext();

// Custom Hook
export const useTheme = () => useContext(ThemeContext);

// Provider Component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleLight = () => setTheme("light");
  const toggleDark = () => setTheme("dark");

  return (
    <ThemeContext.Provider value={{ theme, toggleLight, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

import React from "react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleLight, toggleDark } = useTheme();

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Current Theme: {theme}</h2>

      <button onClick={toggleLight} style={{ marginRight: "10px" }}>
        Light Theme
      </button>

      <button onClick={toggleDark}>
        Dark Theme
      </button>
    </div>
  );
};

export default ThemeToggle;

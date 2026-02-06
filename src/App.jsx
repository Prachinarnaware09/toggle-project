import React from "react";
import ThemeToggle from "./components/ThemeToggle";
import { useTheme } from "./context/ThemeContext";

const App = () => {
  const { theme } = useTheme();

  const appStyle = {
    backgroundColor: theme === "light" ? "#ffffff" : "#1e1e1e",
    color: theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    padding: "40px",
    textAlign: "center"
  };

  return (
    <div style={appStyle}>
      <h1>Theme Context App</h1>
      <p>This app switches between Light and Dark mode using Context.</p>
      <ThemeToggle />
    </div>
  );
};

export default App;

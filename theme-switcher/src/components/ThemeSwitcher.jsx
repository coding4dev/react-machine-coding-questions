import React, { useState } from "react";

const ThemeSwitcher = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const lightTheme = {
    backgroundColor: "#ffffff",
    color: "#000000",
    padding: "2rem",
    texAlign: "center",
    height: "100vh",
  };

  const darkTheme = {
    backgroundColor: "#1e1e1e",
    color: "#ffffff",
    padding: "2rem",
    texAlign: "center",
    height: "100vh",
  };
  return (
    <div style={isDarkMode ? darkTheme : lightTheme}>
      <h1>{isDarkMode ? "Dark Mode" : "Light Mode"}</h1>
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        style={{
          padding: "10px",
          cursor: "pointer",
          backgroundColor: isDarkMode ? "#fff" : "#333",
          color: isDarkMode ? "#000" : "#fff",
          border: "none",
        }}
      >
        ToggleTheme
      </button>
    </div>
  );
};

export default ThemeSwitcher;

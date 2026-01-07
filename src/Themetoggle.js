import React, { useState } from 'react';

function Themetoggle() {
  const [darkMode, setdarkMode] = useState(false);

  const toggletheme = () => {
    setdarkMode(!darkMode);
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: darkMode ? "#000000" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        transition: "all 0.3s ease"
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        {darkMode ? "Dark Mode" : "Light Mode"}
      </h2>

      <button
        onClick={toggletheme}
        style={{
          padding: "12px 25px",
          fontSize: "16px",
          border: "none",
          borderRadius: "20px",
          cursor: "pointer",
          backgroundColor: darkMode ? "#ffffff" : "#000000",
          color: darkMode ? "#000000" : "#ffffff"
        }}
      >
        Switch to {darkMode ? "Light" : "Dark"}
      </button>
    </div>
  );
}

export default Themetoggle;

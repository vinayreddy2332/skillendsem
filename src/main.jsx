import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

function Main() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(t => (t === "light" ? "dark" : "light"));
  };

  return (
    <div className={theme}>
      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? " Dark" : " Light"}
      </button>

      <App />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Main />);
import { useState } from "react";

function Task3ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? "dark" : "light"}>
      <h2>Task 3 – Dark / Light Mode</h2>

      <p>Current Mode: {isDark ? "Dark" : "Light"}</p>

      <button
        className="theme-btn"
        onClick={() => setIsDark(!isDark)}
      >
        Switch to {isDark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default Task3ThemeToggle;

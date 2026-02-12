import React, { useState, useEffect } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // Smooth animation effect
  useEffect(() => {
    let start = displayCount;
    const end = count;

    if (start === end) return;

    const increment = end > start ? 1 : -1;

    const timer = setInterval(() => {
      start += increment;
      setDisplayCount(start);

      if (start === end) clearInterval(timer);
    }, 20);

    return () => clearInterval(timer);
  }, [count]);

  const handleIncrement = () => setCount(count + 1);

  const handleDecrement = () => {
    if (count > 0) setCount(count - 1);
  };

  const handleReset = () => setCount(0);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="glass-card">
        <div className="top-bar">
          <h1>Animated Counter</h1>
          <button
            className="toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="counter-display">
          {displayCount}
        </div>

        {count === 0 && (
          <p className="message">Minimum limit reached</p>
        )}

        <div className="buttons">
          <button className="btn increment" onClick={handleIncrement}>
            + Increment
          </button>

          <button
            className="btn decrement"
            onClick={handleDecrement}
            disabled={count === 0}
          >
            − Decrement
          </button>

          <button className="btn reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;

"use client";
import { useState } from "react";

export default function TogglePanel() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="card">
      <div className="h2">Toggle Panel Example</div>
      <button
        className="btn"
        onClick={() => setVisible(!visible)}
      >
        {visible ? "Hide Details" : "Show Details"}
      </button>

      {visible && (
        <p className="muted">
          This text is conditionally rendered. It only appears when state = true.
        </p>
      )}
    </div>
  );
}

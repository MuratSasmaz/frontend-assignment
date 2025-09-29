"use client";
import { useState } from "react";

export default function FormExample() {
  const [inputValue, setInputValue] = useState("");
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page refresh
    setSubmitted(inputValue);
    setInputValue(""); // clear input after submit
  };

  return (
    <div className="card">
      <div className="h2">Form Example</div>
      <form onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          placeholder="Type your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <div className="spacer"></div>
        <button className="btn" type="submit">Submit</button>
      </form>

      {submitted && (
        <p className="muted">Hello, {submitted}! 🎉</p>
      )}
    </div>
  );
}

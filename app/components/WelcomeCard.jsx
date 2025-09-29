"use client";

export default function WelcomeCard({ name = "Developer" }) {
  // Simple component that receives data via props
  return (
    <div className="card">
      <div className="h2">Welcome, {name}! 👋</div>
      <p className="muted">
        This small app demonstrates components, props, state, event handling, and conditional rendering.
      </p>
    </div>
  );
}

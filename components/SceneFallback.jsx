"use client";

export default function SceneFallback({ title = "Your universe is waiting" }) {
  return (
    <div className="scene-fallback" role="status">
      <div className="fallback-heart" aria-hidden="true">♥</div>
      <p>{title}</p>
    </div>
  );
}

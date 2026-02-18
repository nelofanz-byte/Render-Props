import { useState } from "react";

export default function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const mouseMoviment = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div style={{ height: "100%", width: "100%" }} onMouseMove={mouseMoviment}>
      {render(position)}
    </div>
  );
}

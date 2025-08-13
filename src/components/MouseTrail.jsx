import React, { useRef, useEffect } from "react";

export default function MouseTrail() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const trails = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add new point to trail
      trails.current.push({ x: mouse.current.x, y: mouse.current.y });

      // Limit trail length
      if (trails.current.length > 100) {
        trails.current.shift();
      }

      // Draw trail
      ctx.beginPath();
      ctx.moveTo(trails.current[0]?.x || 0, trails.current[0]?.y || 0);
      for (let i = 1; i < trails.current.length; i++) {
        ctx.lineTo(trails.current[i].x, trails.current[i].y);
      }
      ctx.strokeStyle = "rgba(255, 0, 255, 0.5)";
      ctx.lineWidth = 2;
      ctx.stroke();

      requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 9999,
      }}
      className="mouse-trail w-full h-full"
    />
  );
}

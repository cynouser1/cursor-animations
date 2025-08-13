import React, { useRef, useEffect } from 'react';

const SpringLinesCanvas = () => {
  const canvasRef = useRef(null);
  const points = useRef([]);
  const mouse = useRef(null);
  const animationFrame = useRef(null);

  const numPoints = 50;
  const ptMaxW = 4;
  const ptMinW = 2;
  const spring = 0.419;
  const friction = 0.5;
  const gravity = 0;

  class Point {
    constructor(x, y, w, h) {
      this.x = x;
      this.y = y;
      this.w = w;
      this.h = h;
      this.vx = 0;
      this.vy = 0;
      this.rad = w * 0.55;
      this.mass = 40;
      this.color = this.randomColor();
    }

    move(targetX, targetY) {
      const dx = targetX - this.x;
      const dy = targetY - this.y;

      const ax = dx * spring;
      const ay = dy * spring;

      this.vx += ax;
      this.vy += ay;
      this.vy += gravity * this.mass;

      this.vx *= friction;
      this.vy *= friction;

      this.x += this.vx;
      this.y += this.vy;
    }

    draw(ctx, targetX, targetY) {
      ctx.save();
      ctx.beginPath();
      ctx.fillStyle = this.color;
      ctx.arc(this.x, this.y, this.rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.moveTo(targetX, targetY);
      ctx.lineTo(this.x, this.y);
      ctx.stroke();
      ctx.restore();
    }

    randomColor() {
      const r = Math.floor(Math.random() * 255 + 1);
      const g = Math.floor(Math.random() * 255 + 1);
      const b = Math.floor(Math.random() * 255 + 1);
      return `rgb(${r}, ${g}, ${b})`;
    }
  }

  const initPoints = (width, height) => {
    const newPoints = [];
    for (let i = 0; i < numPoints; i++) {
      const size = Math.floor(Math.random() * (ptMaxW - ptMinW + 1)) + ptMinW;
      newPoints.push(new Point(size * 0.7, size * 0.5, size, size));
    }
    points.current = newPoints;
  };

  const drawFrame = (ctx, width, height) => {
    // Clear canvas with semi-transparent fill (trail effect)
    ctx.fillStyle = 'hsla(0,0%,0%,.25)';
    ctx.fillRect(0, 0, width, height);

    if (!mouse.current) return;

    for (let i = 0; i < points.current.length; i++) {
      const pt = points.current[i];
      if (i === 0) {
        pt.move(mouse.current.x, mouse.current.y);
        pt.draw(ctx, mouse.current.x, mouse.current.y);
      } else {
        const prev = points.current[i - 1];
        pt.move(prev.x, prev.y);
        pt.draw(ctx, prev.x, prev.y);
      }
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    drawFrame(ctx, canvas.width, canvas.height);
    animationFrame.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    initPoints(canvas.width, canvas.height);
    animate();

    const handleMouseMove = (e) => {
      mouse.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrame.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      id="canv"
      ref={canvasRef}
      style={{
        // width: '100%',
        // height: '100%',
        display: 'block',
        cursor: 'move',
      }}
      className="spring-lines-canvas w-full h-full"
    />
  );
};

export default SpringLinesCanvas;

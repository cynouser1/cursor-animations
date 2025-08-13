// src/CustomCursor.jsx
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './CustomCursor.css'; // CSS goes here

const trailLength = 10;

const CustomCursor = () => {
  const [isMoving, setIsMoving] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const cursorRef = useRef(null);
  const trailRefs = useRef([]);
  const mousePosition = useRef({ x: -100, y: -100 });
  const movementTimeout = useRef(null);
  const animationFrameId = useRef(null);

  // Initialize trail refs
  useEffect(() => {
    trailRefs.current = Array(trailLength)
      .fill()
      .map(() => React.createRef());
    return () => {
      trailRefs.current = [];
    };
  }, []);

  // Mouse move handler
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      mousePosition.current = { x, y };

      gsap.to(cursorRef.current, {
        x,
        y,
        duration: 0.8,
        ease: 'power2.out',
      });

      setIsMoving(true);
      if (movementTimeout.current) clearTimeout(movementTimeout.current);
      movementTimeout.current = setTimeout(() => setIsMoving(false), 500);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Mouse down/up handlers
  useEffect(() => {
    const handleMouseDown = () => {
      setIsMouseDown(true);
      gsap.to(cursorRef.current, {
        width: 50,
        height: 50,
        borderColor: 'var(--green)',
        boxShadow: '0 0 25px rgba(255, 255, 255, 0.5)',
        duration: 0.2,
        ease: 'power2.out',
      });
    };

    const handleMouseUp = () => {
      setIsMouseDown(false);
      gsap.to(cursorRef.current, {
        width: 25,
        height: 25,
        borderColor: 'var(--white)',
        boxShadow: 'none',
        duration: 0.2,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Animate trail segments
  useEffect(() => {
    const updateTrail = () => {
      trailRefs.current.forEach((ref, index) => {
        const delay = (index + 1) * 0.05;
        gsap.to(ref.current, {
          x: mousePosition.current.x,
          y: mousePosition.current.y,
          duration: 0.3,
          delay,
          opacity: isMoving || isMouseDown ? 1 - index / trailLength : 0,
          ease: 'power2.out',
          scale: 1 + index / trailLength,
          boxShadow:
            isMoving || isMouseDown
              ? `0 0 10px rgba(255, 255, 255, ${0.2 + index / trailLength})`
              : 'none',
        });
      });
    };

    const animateTrail = () => {
      updateTrail();
      if (isMoving || isMouseDown) {
        animationFrameId.current = requestAnimationFrame(animateTrail);
      } else if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };

    animateTrail();
    return () => cancelAnimationFrame(animationFrameId.current);
  }, [isMoving, isMouseDown]);

  return (
    <>
      {trailRefs.current.map((ref, index) => (
        <div key={index} className="custom-cursor trail-segment" ref={ref}></div>
      ))}
      <div className="custom-cursor" ref={cursorRef}>
        <div className="cursor-dot" />
      </div>
      <div className="display">
        <h1>Animated Cursor with GSAP</h1>
        <p>Move your mouse and experience the effects.</p>
      </div>
    </>
  );
};

export default CustomCursor;

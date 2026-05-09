'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const dot = cursorRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    };

    const onLeave = () => setIsVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animate);
    };

    const addHover = () => setIsHovering(true);
    const removeHover = () => setIsHovering(false);

    const interactives = document.querySelectorAll(
      'a, button, [data-cursor-hover]'
    );
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={cursorRef}
        className='fixed top-0 left-0 pointer-events-none z-[10000] transition-opacity duration-300'
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        <div
          className='rounded-full transition-all duration-200'
          style={{
            width: isHovering ? '8px' : '6px',
            height: isHovering ? '8px' : '6px',
            background: 'var(--accent)'
          }}
        />
      </div>
      {/* Ring */}
      <div
        ref={ringRef}
        className='fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-300'
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        <div
          className='rounded-full border transition-all duration-300'
          style={{
            width: isHovering ? '44px' : '28px',
            height: isHovering ? '44px' : '28px',
            borderColor: 'var(--accent)',
            opacity: isHovering ? 0.6 : 0.35
          }}
        />
      </div>
    </>
  );
}

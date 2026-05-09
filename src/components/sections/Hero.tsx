'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { social, meta, heroRoles } from '@/lib/data';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const nameLetters = meta.name.split('');

  return (
    <section
      id='hero'
      className='relative min-h-screen flex flex-col justify-center overflow-hidden'
      style={{ background: 'var(--cream)' }}
    >
      {/* Background grid decoration */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage: `
            linear-gradient(rgba(196,129,140,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(196,129,140,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Decorative blobs */}
      <motion.div
        className='absolute -top-32 -right-32 rounded-full opacity-10 pointer-events-none'
        style={{
          width: 600,
          height: 600,
          background:
            'radial-gradient(circle, var(--accent-light) 0%, transparent 70%)'
        }}
        animate={{ scale: [1, 1.08, 1], rotate: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className='absolute bottom-0 -left-48 rounded-full opacity-8 pointer-events-none'
        style={{
          width: 500,
          height: 500,
          background:
            'radial-gradient(circle, var(--accent) 0%, transparent 70%)'
        }}
        animate={{ scale: [1, 1.12, 1], rotate: [0, -10, 0] }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2
        }}
      />

      <div className='max-w-6xl mx-auto px-6 relative z-10 pt-20'>
        {/* Eyebrow */}
        <motion.div
          className='flex items-center gap-3 mb-6'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className='w-8 h-px' style={{ background: 'var(--accent)' }} />
          <span
            className='text-sm tracking-widest uppercase font-medium'
            style={{ color: 'var(--accent)' }}
          >
            {meta.title} · {meta.location}
          </span>
        </motion.div>

        {/* Name with staggered letter reveal */}
        <div className='mb-4'>
          <motion.h1
            className='font-bold leading-none tracking-tight'
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
              color: 'var(--charcoal)',
              display: 'flex',
              flexWrap: 'wrap'
            }}
          >
            {nameLetters.map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: 120, opacity: 0, rotateX: -40 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.4 + i * 0.035,
                  ease: [0.22, 1, 0.36, 1]
                }}
                style={{
                  display: 'inline-block',
                  whiteSpace: char === ' ' ? 'pre' : 'normal',
                  width: char === ' ' ? '0.35em' : 'auto'
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        {/* Animated role */}
        <div
          className='flex items-center gap-3 mb-8'
          style={{ height: '2.5rem' }}
        >
          <span
            className='text-2xl md:text-3xl font-light'
            style={{ color: 'var(--muted)' }}
          >
            I&apos;m a
          </span>
          <div className='overflow-hidden' style={{ height: '2.5rem' }}>
            <AnimatePresence mode='wait'>
              <motion.span
                key={roleIndex}
                className='block text-2xl md:text-3xl font-semibold'
                style={{
                  color: 'var(--accent)',
                  fontFamily: 'var(--font-display)'
                }}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {heroRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Tagline */}
        <motion.p
          className='text-base md:text-lg leading-relaxed max-w-2xl mb-12'
          style={{ color: 'var(--muted)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
        >
          {meta.heroTagline.map((seg, i) =>
            seg.highlight ? (
              <span
                key={i}
                style={{ color: 'var(--charcoal)', fontWeight: 500 }}
              >
                {seg.text}
              </span>
            ) : (
              <span key={i}>{seg.text}</span>
            )
          )}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className='flex flex-wrap items-center gap-4'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
        >
          <MagneticButton
            as='a'
            href='#projects'
            className='inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105'
            style={{ background: 'var(--accent)' } as React.CSSProperties}
          >
            View my work
            <span>→</span>
          </MagneticButton>
          <MagneticButton
            as='a'
            href={social.linkedin}
            target='_blank'
            className='inline-flex items-center gap-2 px-7 py-3.5 rounded-full border text-sm font-semibold transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]'
            style={
              {
                borderColor: 'var(--border)',
                color: 'var(--charcoal)'
              } as React.CSSProperties
            }
          >
            LinkedIn
          </MagneticButton>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className='flex flex-wrap gap-10 mt-20 pt-10 border-t'
          style={{ borderColor: 'var(--border)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.7 }}
        >
          {[
            { value: '4+', label: 'Years of Experience' },
            { value: '5', label: 'Companies' },
            { value: '10+', label: 'Projects Built' }
          ].map(({ value, label }) => (
            <div key={label}>
              <div
                className='text-4xl font-bold mb-1'
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--charcoal)'
                }}
              >
                {value}
              </div>
              <div className='text-sm' style={{ color: 'var(--muted)' }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className='absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
      >
        <span
          className='text-xs tracking-widest uppercase'
          style={{ color: 'var(--muted-light)' }}
        >
          scroll
        </span>
        <motion.div
          className='w-px h-12'
          style={{
            background: 'linear-gradient(to bottom, var(--accent), transparent)'
          }}
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}

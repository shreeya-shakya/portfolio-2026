'use client';

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate
} from 'framer-motion';
import { useEffect, useState } from 'react';
import { meta } from '@/lib/data';

const initials = meta.name
  .split(' ')
  .map((w) => w[0])
  .join('');

export function PageLoader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const progress = useMotionValue(0);
  const scaleX = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    // Animate progress counter 0 → 100 over 1.6s
    const controls = animate(progress, 100, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setCount(Math.round(v))
    });

    const t = setTimeout(() => setDone(true), 2200);
    return () => {
      controls.stop();
      clearTimeout(t);
    };
  }, [progress]);

  return (
    <AnimatePresence mode='wait'>
      {!done && (
        <motion.div
          className='fixed inset-0 z-[99999] overflow-hidden'
          style={{ background: 'var(--charcoal)' }}
        >
          {/* ── Grain overlay ── */}
          <div
            className='absolute inset-0 opacity-40 pointer-events-none'
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundSize: '180px 180px'
            }}
          />

          {/* ── Decorative radial glow ── */}
          <motion.div
            className='absolute rounded-full pointer-events-none'
            style={{
              width: 600,
              height: 600,
              top: '50%',
              left: '50%',
              x: '-50%',
              y: '-50%',
              background:
                'radial-gradient(circle, rgba(196,129,140,0.15) 0%, transparent 70%)'
            }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.4, opacity: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />

          {/* ── Orbiting ring ── */}
          <motion.div
            className='absolute rounded-full border pointer-events-none'
            style={{
              width: 280,
              height: 280,
              top: '50%',
              left: '50%',
              x: '-50%',
              y: '-50%',
              borderColor: 'rgba(196,129,140,0.18)'
            }}
            initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 90 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className='absolute rounded-full border pointer-events-none'
            style={{
              width: 380,
              height: 380,
              top: '50%',
              left: '50%',
              x: '-50%',
              y: '-50%',
              borderColor: 'rgba(196,129,140,0.08)'
            }}
            initial={{ scale: 0.5, opacity: 0, rotate: 30 }}
            animate={{ scale: 1, opacity: 1, rotate: -60 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          />

          {/* ── Centre content ── */}
          <div className='absolute inset-0 flex flex-col items-center justify-center'>
            {/* Initials with letter stagger */}
            <div className='overflow-hidden mb-1'>
              <motion.div
                className='flex items-end gap-1'
                initial='hidden'
                animate='visible'
                variants={{
                  visible: { transition: { staggerChildren: 0.12 } }
                }}
              >
                {initials.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    className='font-bold text-white leading-none'
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(4rem, 10vw, 7rem)'
                    }}
                    variants={{
                      hidden: { y: '110%', opacity: 0 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                      }
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
                {/* Accent dot */}
                <motion.span
                  className='font-bold leading-none mb-1'
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(4rem, 10vw, 7rem)',
                    color: 'var(--accent)'
                  }}
                  variants={{
                    hidden: { y: '110%', opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                        delay: 0.1
                      }
                    }
                  }}
                >
                  .
                </motion.span>
              </motion.div>
            </div>

            {/* Subtitle */}
            <motion.p
              className='text-xs tracking-[0.35em] uppercase mb-10'
              style={{ color: 'rgba(255,255,255,0.35)' }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              {meta.title}
            </motion.p>

            {/* Progress bar track */}
            <motion.div
              className='relative overflow-hidden rounded-full'
              style={{
                width: 160,
                height: 1.5,
                background: 'rgba(255,255,255,0.1)'
              }}
              initial={{ opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <motion.div
                className='absolute inset-y-0 left-0 rounded-full origin-left'
                style={{ scaleX, background: 'var(--accent)' }}
              />
            </motion.div>

            {/* Counter */}
            <motion.span
              className='mt-3 text-xs font-medium tabular-nums'
              style={{
                color: 'rgba(255,255,255,0.3)',
                fontVariantNumeric: 'tabular-nums'
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {count}
            </motion.span>
          </div>

          {/* ── Exit curtain (slides up) ── */}
          <motion.div
            className='absolute inset-0 pointer-events-none'
            style={{ background: 'var(--charcoal)', transformOrigin: 'top' }}
            initial={{ scaleY: 0 }}
            exit={{ scaleY: 1 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

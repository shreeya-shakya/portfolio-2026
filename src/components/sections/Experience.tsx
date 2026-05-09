'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { experiences, meta, type Experience } from '@/lib/data';
import { FadeIn } from '@/components/animations/FadeIn';

/* ─── Timeline Dot with Pulse ─── */
function TimelineDot({
  accent,
  isVisible
}: {
  accent: string;
  isVisible: boolean;
}) {
  return (
    <div
      className='relative flex items-center justify-center'
      style={{ width: 20, height: 20 }}
    >
      {/* Pulse rings */}
      {isVisible && (
        <>
          <motion.div
            className='absolute rounded-full timeline-dot-ring'
            style={{ width: 20, height: 20, background: accent, opacity: 0 }}
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.div
            className='absolute rounded-full'
            style={{ width: 20, height: 20, background: accent, opacity: 0 }}
            initial={{ scale: 1, opacity: 0.3 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeOut',
              delay: 0.4
            }}
          />
        </>
      )}
      {/* Core dot */}
      <motion.div
        className='relative rounded-full z-10'
        style={{
          width: 14,
          height: 14,
          background: accent,
          border: '2px solid white'
        }}
        initial={{ scale: 0 }}
        animate={isVisible ? { scale: 1 } : { scale: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, delay: 0.1 }}
      />
    </div>
  );
}

/* ─── 3D Flip Card ─── */
function TimelineCard({ exp, index }: { exp: Experience; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [flipped, setFlipped] = useState(false);
  const isLeft = index % 2 === 0;

  const typeColors: Record<string, string> = {
    'Full-time': '#10B981',
    Freelance: '#6366F1',
    Internship: '#F59E0B'
  };

  return (
    <div ref={ref} className='relative flex items-start gap-0 w-full'>
      {/* === Desktop: alternating layout === */}
      <div
        className={`hidden md:grid grid-cols-[1fr_40px_1fr] w-full items-start gap-0`}
      >
        {/* Left slot */}
        <div className={`${isLeft ? 'pr-8' : ''} flex justify-end`}>
          {isLeft && (
            <motion.div
              className='w-full max-w-md'
              initial={{ opacity: 0, x: -60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1
              }}
            >
              <CardInner exp={exp} flipped={flipped} setFlipped={setFlipped} />
            </motion.div>
          )}
        </div>

        {/* Center: dot */}
        <div className='flex flex-col items-center'>
          <TimelineDot accent={exp.accentColor} isVisible={isInView} />
        </div>

        {/* Right slot */}
        <div className={`${!isLeft ? 'pl-8' : ''} flex justify-start`}>
          {!isLeft && (
            <motion.div
              className='w-full max-w-md'
              initial={{ opacity: 0, x: 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1
              }}
            >
              <CardInner exp={exp} flipped={flipped} setFlipped={setFlipped} />
            </motion.div>
          )}
        </div>
      </div>

      {/* === Mobile: single column === */}
      <div className='flex md:hidden gap-4 w-full'>
        <div className='flex flex-col items-center'>
          <TimelineDot accent={exp.accentColor} isVisible={isInView} />
          <div
            className='w-px flex-1 mt-2'
            style={{ background: 'var(--border)' }}
          />
        </div>
        <motion.div
          className='flex-1 pb-10'
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <CardInner exp={exp} flipped={flipped} setFlipped={setFlipped} />
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Card Inner (flip container) ─── */
function CardInner({
  exp,
  flipped,
  setFlipped
}: {
  exp: Experience;
  flipped: boolean;
  setFlipped: (v: boolean) => void;
}) {
  return (
    <div
      className={`flip-card-container${flipped ? ' flipped' : ''} group`}
      style={{ height: 360, perspective: '1200px', cursor: 'pointer' }}
      onClick={() => setFlipped(!flipped)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      role='button'
      tabIndex={0}
      aria-label={`${exp.company} - ${flipped ? 'showing responsibilities' : 'click to see responsibilities'}`}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped(!flipped)}
    >
      <div className='flip-card-inner w-full h-full relative'>
        {/* FRONT */}
        <div
          className='flip-card-front absolute inset-0 rounded-2xl p-6 flex flex-col justify-between overflow-hidden'
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
          }}
        >
          {/* Company initial badge */}
          <div className='flex items-start justify-between'>
            <div
              className='w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white'
              style={{
                background: exp.accentColor,
                fontFamily: 'var(--font-display)'
              }}
            >
              {exp.companyShort[0]}
            </div>
            <div className='flex flex-col items-end gap-1'>
              <span
                className='text-xs font-semibold px-3 py-1 rounded-full'
                style={{
                  background: `${exp.accentColor}18`,
                  color: exp.accentColor
                }}
              >
                {exp.type}
              </span>
              <span className='text-xs' style={{ color: 'var(--muted-light)' }}>
                {exp.duration}
              </span>
            </div>
          </div>

          <div>
            <h3
              className='text-xl font-bold mb-1'
              style={{
                color: 'var(--charcoal)',
                fontFamily: 'var(--font-display)'
              }}
            >
              {exp.role}
            </h3>
            <p
              className='text-sm font-semibold mb-1'
              style={{ color: exp.accentColor }}
            >
              {exp.companyShort}
            </p>
            <p className='text-xs mb-4' style={{ color: 'var(--muted)' }}>
              {exp.period} · {exp.location}
            </p>

            {/* Duration bar */}
            <div
              className='w-full h-1 rounded-full mb-4'
              style={{ background: 'var(--border)' }}
            >
              <motion.div
                className='h-full rounded-full'
                style={{ background: exp.accentColor }}
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.3
                }}
              />
            </div>

            {/* Skill tags */}
            <div className='flex flex-wrap gap-1.5'>
              {exp.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className='text-xs px-2.5 py-1 rounded-full border font-medium'
                  style={{
                    borderColor: 'var(--border)',
                    color: 'var(--muted)'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Hover hint */}
          <div
            className='absolute bottom-4 right-4 text-xs flex items-center gap-1 transition-opacity group-hover:opacity-0'
            style={{ color: 'var(--muted-light)' }}
          >
            hover to flip
            <span>↗</span>
          </div>
        </div>

        {/* BACK */}
        <div
          className='flip-card-back absolute inset-0 rounded-2xl p-6 flex flex-col'
          style={{
            background: exp.accentColor,
            color: 'white'
          }}
        >
          {/* Decorative circle */}
          <div
            className='absolute -top-16 -right-16 rounded-full opacity-10 pointer-events-none'
            style={{ width: 200, height: 200, background: 'white' }}
          />

          <h4 className='text-sm font-semibold uppercase tracking-widest mb-1 opacity-80'>
            Responsibilities
          </h4>
          <p
            className='text-lg font-bold mb-4'
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {exp.role} @ {exp.companyShort}
          </p>

          <ul className='resp-list flex flex-col gap-1.5 flex-1 overflow-y-auto'>
            {exp.responsibilities.map((resp, i) => (
              <motion.li
                key={i}
                className='flex items-start gap-2 text-xs leading-relaxed'
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 + 0.05, duration: 0.35 }}
              >
                <span className='mt-0.5 opacity-70 shrink-0'>→</span>
                <span style={{ opacity: 0.92 }}>{resp}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ─── Animated SVG spine ─── */
function TimelineSpine() {
  const ref = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <div
      ref={containerRef}
      className='hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px pointer-events-none'
      style={{ zIndex: 0 }}
    >
      <svg
        className='absolute inset-0'
        width='2'
        height='100%'
        preserveAspectRatio='none'
        style={{ overflow: 'visible' }}
      >
        <motion.line
          x1='1'
          y1='0'
          x2='1'
          y2='100%'
          stroke='var(--border)'
          strokeWidth='2'
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}

/* ─── Year Badge ─── */
function YearBadge({ year, isInView }: { year: string; isInView: boolean }) {
  return (
    <div
      className='hidden md:flex absolute left-1/2 -translate-x-1/2 justify-center'
      style={{ zIndex: 2 }}
    >
      <motion.div
        className='px-3 py-1 rounded-full text-xs font-bold tracking-wide'
        style={{
          background: 'var(--cream)',
          border: '1px solid var(--border)',
          color: 'var(--muted)',
          whiteSpace: 'nowrap'
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: 'spring', stiffness: 500, damping: 28, delay: 0.2 }}
      >
        {year}
      </motion.div>
    </div>
  );
}

/* ─── Experience Item (wrapper to safely use hooks per item) ─── */
function ExperienceItem({ exp, index }: { exp: Experience; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const showYear =
    index === 0 ||
    exp.period.split(' ')[0] !== experiences[index - 1]?.period.split(' ')[0];

  return (
    <div ref={ref} className='relative'>
      {showYear && (
        <div className='relative mb-6'>
          <YearBadge year={exp.period.split(' ')[0]} isInView={isInView} />
        </div>
      )}
      <TimelineCard exp={exp} index={index} />
    </div>
  );
}

/* ─── Main Experience Section ─── */
export function Experience() {
  return (
    <section
      id='experience'
      className='section'
      style={{ background: 'var(--cream)' }}
    >
      <div className='max-w-6xl mx-auto px-6'>
        {/* Header */}
        <FadeIn>
          <div className='flex items-center gap-3 mb-4'>
            <span
              className='w-8 h-px'
              style={{ background: 'var(--accent)' }}
            />
            <span
              className='text-xs tracking-widest uppercase font-medium'
              style={{ color: 'var(--accent)' }}
            >
              Experience
            </span>
          </div>
          <h2
            className='text-3xl md:text-5xl font-bold mb-4'
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--charcoal)'
            }}
          >
            {meta.experienceHeading}
          </h2>
          <p
            className='text-base mb-16 max-w-xl'
            style={{ color: 'var(--muted)' }}
          >
            {meta.experienceSubtitle}
          </p>
        </FadeIn>

        {/* Timeline wrapper */}
        <div className='relative'>
          <TimelineSpine />

          <div className='flex flex-col gap-14'>
            {experiences.map((exp, i) => (
              <ExperienceItem key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

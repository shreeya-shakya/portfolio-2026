'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { education } from '@/lib/data';
import { FadeIn } from '@/components/animations/FadeIn';
import { GraduationCap, BookOpen } from 'lucide-react';

const icons = [GraduationCap, BookOpen];

const cardColors = ['#C96442', '#6366F1'];

function EducationCard({
  edu,
  index
}: {
  edu: (typeof education)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = icons[index];
  const color = cardColors[index];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: -20 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        duration: 0.85,
        delay: index * 0.18,
        ease: [0.22, 1, 0.36, 1]
      }}
      style={{ perspective: '800px' }}
    >
      <div
        className='relative rounded-2xl p-8 overflow-hidden h-full card-noise'
        style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
        }}
      >
        {/* Large background year */}
        <div
          className='absolute -bottom-4 -right-4 text-8xl font-black opacity-[0.04] select-none pointer-events-none'
          style={{ fontFamily: 'var(--font-display)', color: color }}
        >
          {edu.period.slice(-4)}
        </div>

        {/* Top accent line */}
        <motion.div
          className='absolute top-0 left-0 h-1 rounded-t-2xl'
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={isInView ? { width: '100%' } : {}}
          transition={{
            duration: 1,
            delay: index * 0.18 + 0.4,
            ease: [0.22, 1, 0.36, 1]
          }}
        />

        {/* Icon */}
        <div
          className='w-12 h-12 rounded-xl flex items-center justify-center mb-6'
          style={{ background: `${color}15` }}
        >
          <Icon size={22} style={{ color }} />
        </div>

        {/* Period badge */}
        <div className='flex items-center gap-2 mb-3'>
          <span
            className='text-xs font-bold px-3 py-1 rounded-full'
            style={{ background: `${color}12`, color }}
          >
            {edu.period}
          </span>
          <span
            className='text-xs font-medium px-2 py-1 rounded-full border'
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            {edu.type === 'Bachelor' ? "Bachelor's" : 'Higher Secondary'}
          </span>
        </div>

        <h3
          className='text-xl font-bold mb-2'
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--charcoal)'
          }}
        >
          {edu.institution}
        </h3>

        <p className='text-sm font-semibold mb-1' style={{ color }}>
          {edu.degree}
        </p>
        <p className='text-sm' style={{ color: 'var(--muted)' }}>
          {edu.field}
        </p>
      </div>
    </motion.div>
  );
}

export function Education() {
  return (
    <section
      id='education'
      className='section'
      style={{ background: 'var(--cream)' }}
    >
      <div className='max-w-6xl mx-auto px-6'>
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
              Education
            </span>
          </div>
          <h2
            className='text-3xl md:text-5xl font-bold mb-4'
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--charcoal)'
            }}
          >
            Academic foundation
          </h2>
          <p
            className='text-base mb-12 max-w-xl'
            style={{ color: 'var(--muted)' }}
          >
            A strong academic background in Information Technology forms the
            foundation of my engineering mindset.
          </p>
        </FadeIn>

        {/* Horizontal connector + cards */}
        <div className='relative'>
          {/* Connector line — desktop only */}
          <div
            className='hidden md:block absolute top-1/2 left-1/4 right-1/4 h-px'
            style={{ background: 'var(--border)', zIndex: 0 }}
          />

          <div className='grid md:grid-cols-2 gap-6 relative z-10'>
            {education.map((edu, i) => (
              <EducationCard key={edu.id} edu={edu} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

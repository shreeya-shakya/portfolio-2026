'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '@/lib/data';
import { FadeIn } from '@/components/animations/FadeIn';

const categoryColors: Record<string, string> = {
  'Core Frameworks': '#C96442',
  Languages: '#6366F1',
  'State & Reactivity': '#10B981',
  'Web3 & Blockchain': '#8B5CF6',
  Testing: '#F59E0B',
  'Tools & Ecosystem': '#EC4899'
};

function SkillChip({
  skill,
  delay,
  accent
}: {
  skill: string;
  delay: number;
  accent: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 10 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06, y: -2 }}
      className='inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium cursor-default transition-colors'
      style={{
        borderColor: 'var(--border)',
        color: 'var(--charcoal)',
        background: 'var(--card-bg)'
      }}
    >
      <span
        className='w-1.5 h-1.5 rounded-full shrink-0'
        style={{ background: accent }}
      />
      {skill}
    </motion.div>
  );
}

function SkillCategory({
  category,
  items,
  index
}: {
  category: string;
  items: string[];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const accent = categoryColors[category] ?? 'var(--accent)';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
      className='rounded-2xl p-6'
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--border)'
      }}
    >
      {/* Category header */}
      <div className='flex items-center gap-2 mb-4'>
        <div className='w-3 h-3 rounded-full' style={{ background: accent }} />
        <span
          className='text-xs font-bold uppercase tracking-widest'
          style={{ color: accent }}
        >
          {category}
        </span>
      </div>

      {/* Chips */}
      <div className='flex flex-wrap gap-2'>
        {items.map((skill, i) => (
          <SkillChip
            key={skill}
            skill={skill}
            delay={index * 0.1 + i * 0.07}
            accent={accent}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section
      id='skills'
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
              Skills
            </span>
          </div>
          <h2
            className='text-3xl md:text-5xl font-bold mb-4'
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--charcoal)'
            }}
          >
            Technologies I work with
          </h2>
          <p
            className='text-base mb-12 max-w-xl'
            style={{ color: 'var(--muted)' }}
          >
            A curated set of tools and frameworks I rely on to build fast,
            scalable, and beautiful products.
          </p>
        </FadeIn>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {skills.map((group, i) => (
            <SkillCategory
              key={group.category}
              category={group.category}
              items={group.items}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

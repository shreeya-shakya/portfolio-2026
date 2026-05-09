'use client';

import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView
} from 'framer-motion';
import { projects, type Project } from '@/lib/data';
import { FadeIn } from '@/components/animations/FadeIn';
import { ExternalLink, GitFork } from 'lucide-react';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-8deg', '8deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.75,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1]
      }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className='relative rounded-2xl overflow-hidden h-full'
        style={{
          rotateX,
          rotateY,
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
          transformStyle: 'preserve-3d'
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ boxShadow: '0 20px 60px rgba(0,0,0,0.14)' }}
      >
        {/* Top color bar */}
        <div className='h-1 w-full' style={{ background: project.color }} />

        {/* Large project number */}
        <div
          className='absolute top-4 right-4 text-7xl font-black opacity-5 select-none'
          style={{ fontFamily: 'var(--font-display)', color: project.color }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>

        <div className='p-6 flex flex-col h-full'>
          {/* Icon placeholder */}
          <div
            className='w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4'
            style={{ background: `${project.color}18` }}
          >
            {['🚀', '⛓️', '🎨', '🌿'][index % 4]}
          </div>

          <h3
            className='text-xl font-bold mb-2'
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--charcoal)'
            }}
          >
            {project.name}
          </h3>

          <p
            className='text-sm leading-relaxed mb-4 flex-1'
            style={{ color: 'var(--muted)' }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div className='flex flex-wrap gap-1.5 mb-5'>
            {project.tech.map((t) => (
              <span
                key={t}
                className='text-xs px-2.5 py-1 rounded-full font-medium'
                style={{
                  background: `${project.color}12`,
                  color: project.color
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className='flex items-center gap-3'>
            {project.link && (
              <a
                href={project.link}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-70'
                style={{ color: project.color }}
              >
                <ExternalLink size={13} />
                Visit site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-70'
                style={{ color: 'var(--muted)' }}
              >
                <GitFork size={13} />
                GitHub
              </a>
            )}
            {!project.link && !project.github && (
              <span className='text-xs' style={{ color: 'var(--muted-light)' }}>
                Private / NDA
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section
      id='projects'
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
              Projects
            </span>
          </div>
          <h2
            className='text-3xl md:text-5xl font-bold mb-4'
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--charcoal)'
            }}
          >
            Selected work
          </h2>
          <p
            className='text-base mb-12 max-w-xl'
            style={{ color: 'var(--muted)' }}
          >
            A curated selection of projects that represent my range — enterprise
            SaaS, Web3, AI, and eCommerce.
          </p>
        </FadeIn>

        <div className='grid sm:grid-cols-2 gap-6'>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

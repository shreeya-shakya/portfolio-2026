'use client';

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { social, meta } from '@/lib/data';
import { GitFork, Link, Mail, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  { label: 'GitHub', href: social.github, icon: GitFork },
  { label: 'LinkedIn', href: social.linkedin, icon: Link },
  { label: 'Email', href: `mailto:${social.email}`, icon: Mail }
];

export function Contact() {
  return (
    <section
      id='contact'
      className='section'
      style={{ background: 'var(--charcoal)' }}
    >
      <div className='max-w-6xl mx-auto px-6'>
        <div className='max-w-2xl mx-auto text-center'>
          <FadeIn>
            <div className='flex items-center justify-center gap-3 mb-6'>
              <span
                className='w-8 h-px'
                style={{ background: 'var(--accent)' }}
              />
              <span
                className='text-xs tracking-widest uppercase font-medium'
                style={{ color: 'var(--accent)' }}
              >
                Contact
              </span>
              <span
                className='w-8 h-px'
                style={{ background: 'var(--accent)' }}
              />
            </div>

            <h2
              className='text-4xl md:text-6xl font-bold mb-6 text-white leading-tight'
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let&apos;s build something{' '}
              <span style={{ color: 'var(--accent-light)' }}>great</span>{' '}
              together.
            </h2>

            <p
              className='text-base md:text-lg mb-10'
              style={{ color: 'rgba(255,255,255,0.55)' }}
            >
              Whether you have a project in mind, want to collaborate, or just
              want to say hello — my inbox is always open.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <MagneticButton
              as='a'
              href={`mailto:${social.email}`}
              className='inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105 mb-12'
              style={{ background: 'var(--accent)' }}
            >
              Say hello
              <ArrowUpRight size={18} />
            </MagneticButton>
          </FadeIn>

          {/* Social icons */}
          <FadeIn delay={0.35}>
            <div className='flex justify-center items-center gap-6'>
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <div
                  key={label}
                  className='relative group flex flex-col items-center'
                >
                  {/* Tooltip */}
                  <span
                    className='absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200'
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.85)',
                      backdropFilter: 'blur(8px)'
                    }}
                  >
                    {label}
                  </span>
                  <motion.a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel='noopener noreferrer'
                    aria-label={label}
                    className='flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300'
                    style={{
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: 'rgba(255,255,255,0.6)'
                    }}
                    whileHover={{
                      scale: 1.15,
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(201,100,66,0.08)'
                    }}
                  >
                    <Icon size={18} />
                  </motion.a>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Footer */}
        <div
          className='mt-20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs'
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.3)'
          }}
        >
          <span>
            Designed & built by{' '}
            <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
              {meta.name}
            </span>
          </span>
          <span>
            © {new Date().getFullYear()} · {meta.location}
          </span>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { social } from '@/lib/data';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' }
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.nav
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-[#FAFAF8]/90 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        )}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className='max-w-6xl mx-auto px-6 flex items-center justify-between h-16'>
          {/* Logo */}
          <motion.a
            href='#'
            className='font-bold text-lg tracking-tight'
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--charcoal)'
            }}
            whileHover={{ color: 'var(--accent)' }}
            transition={{ duration: 0.2 }}
          >
            SS.
          </motion.a>

          {/* Nav links */}
          <ul className='hidden md:flex items-center gap-8'>
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={cn(
                    'text-sm font-medium transition-colors duration-200 relative group',
                    active === href.slice(1)
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--muted)] hover:text-[var(--charcoal)]'
                  )}
                >
                  {label}
                  <span
                    className={cn(
                      'absolute -bottom-0.5 left-0 h-px bg-[var(--accent)] transition-all duration-300',
                      active === href.slice(1)
                        ? 'w-full'
                        : 'w-0 group-hover:w-full'
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href={`mailto:${social.email}`}
            className='hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)]'
            style={{ borderColor: 'var(--border)', color: 'var(--charcoal)' }}
          >
            Hire me
          </a>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          className='absolute bottom-0 left-0 h-[2px] origin-left'
          style={{ scaleX, background: 'var(--accent)', width: '100%' }}
        />
      </motion.nav>
    </>
  );
}

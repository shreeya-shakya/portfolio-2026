'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { CountUp } from '@/components/animations/CountUp';
import { TextReveal } from '@/components/animations/TextReveal';
import { meta, aboutStats, aboutHighlights } from '@/lib/data';

export function About() {
  return (
    <section
      id='about'
      className='section'
      style={{ background: 'var(--cream)' }}
    >
      <div className='max-w-6xl mx-auto px-6'>
        {/* Section label */}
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
              About
            </span>
          </div>
        </FadeIn>

        <div className='grid md:grid-cols-2 gap-16 items-center'>
          {/* Left — Text */}
          <div>
            <TextReveal
              text='Building things that matter, one component at a time.'
              className='text-3xl md:text-4xl font-bold leading-tight mb-6'
              as='h2'
              stagger={0.05}
            />

            <FadeIn delay={0.2}>
              <p
                className='text-base leading-relaxed mb-4'
                style={{ color: 'var(--muted)' }}
              >
                {meta.bio}
              </p>
              <p
                className='text-base leading-relaxed mb-8'
                style={{ color: 'var(--muted)' }}
              >
                {meta.aboutDetailBio.map((seg, i) =>
                  seg.highlight ? (
                    <span
                      key={i}
                      style={{ color: 'var(--charcoal)', fontWeight: 600 }}
                    >
                      {seg.text}
                    </span>
                  ) : (
                    <span key={i}>{seg.text}</span>
                  )
                )}
              </p>

              {/* Highlights */}
              <div className='flex flex-wrap gap-3'>
                {aboutHighlights.map(({ icon, label }) => (
                  <div
                    key={label}
                    className='flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium'
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--charcoal)'
                    }}
                  >
                    <span>{icon}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right — Stats grid */}
          <div className='grid grid-cols-2 gap-4'>
            {aboutStats.map(({ end, suffix, label, sub }, i) => (
              <FadeIn key={label} delay={0.15 * i} direction='up'>
                <div
                  className='rounded-2xl p-6 card-noise'
                  style={{
                    background: i === 0 ? 'var(--charcoal)' : 'var(--card-bg)',
                    border: `1px solid ${i === 0 ? 'transparent' : 'var(--border)'}`
                  }}
                >
                  <div
                    className='text-4xl font-bold mb-1 font-display'
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: i === 0 ? 'white' : 'var(--charcoal)'
                    }}
                  >
                    <CountUp end={end} suffix={suffix} />
                  </div>
                  <div
                    className='text-sm font-semibold mb-0.5'
                    style={{
                      color:
                        i === 0 ? 'rgba(255,255,255,0.9)' : 'var(--charcoal)'
                    }}
                  >
                    {label}
                  </div>
                  <div
                    className='text-xs'
                    style={{
                      color:
                        i === 0 ? 'rgba(255,255,255,0.5)' : 'var(--muted-light)'
                    }}
                  >
                    {sub}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

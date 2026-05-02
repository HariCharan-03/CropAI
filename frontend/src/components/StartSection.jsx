import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import HlsVideo from './HlsVideo';
import BlurText from './BlurText';

const steps = [
  { n: '01', label: 'Upload crop image' },
  { n: '02', label: 'AI analyzes the plant' },
  { n: '03', label: 'Get disease & treatment' },
];

const StartSection = () => {
  const scrollToUpload = () => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="how-it-works" style={{ position: 'relative', overflow: 'hidden', minHeight: 500 }}>
      <HlsVideo
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1 }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 180, background: 'linear-gradient(to bottom,#000,transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 180, background: 'linear-gradient(to top,#000,transparent)', zIndex: 2, pointerEvents: 'none' }} />

      {/* ── Centred column ── */}
      <div style={{
        position: 'relative', zIndex: 10,
        minHeight: 500,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', textAlign: 'center',
        padding: '6rem 1.5rem',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: '1.25rem' }}
        >
          <span className="section-badge">How It Works</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{
            textAlign: 'center',
            fontFamily: 'Instrument Serif, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            color: 'white',
            letterSpacing: '-0.03em',
            lineHeight: 0.9,
            maxWidth: '36rem',
            marginBottom: '1rem',
          }}
        >
          You snap it. AI diagnoses it.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{
            textAlign: 'center',
            color: 'rgba(255,255,255,0.45)',
            fontFamily: 'Barlow, sans-serif',
            fontWeight: 300,
            fontSize: '0.875rem',
            maxWidth: '22rem',
            lineHeight: 1.65,
            marginBottom: '2.5rem',
          }}
        >
          Three steps. From photo to treatment plan.
        </motion.p>

        {/* Step cards row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}
        >
          {steps.map((s, i) => (
            <div
              key={i}
              className="liquid-glass"
              style={{
                borderRadius: '0.875rem',
                padding: '0.75rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                minWidth: '175px',
              }}
            >
              <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.18)', fontSize: '1.35rem', lineHeight: 1, userSelect: 'none', flexShrink: 0 }}>
                {s.n}
              </span>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Barlow, sans-serif', fontWeight: 500, fontSize: '0.82rem' }}>
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>

        <button onClick={scrollToUpload} className="btn-primary">
          Try it now
          <ArrowUpRight size={14} strokeWidth={2.5} />
        </button>
      </div>
    </section>
  );
};

export default StartSection;

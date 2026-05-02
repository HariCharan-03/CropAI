import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import HlsVideo from './HlsVideo';
import BlurText from './BlurText';

const CtaFooter = () => {
  const scrollToUpload = () => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToHIW    = () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section style={{ position: 'relative', overflow: 'hidden' }}>
      <HlsVideo
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(to bottom,#000,transparent)', zIndex: 1, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(to top,#000,transparent)', zIndex: 1, pointerEvents: 'none' }} />

      {/* ── Centred column ── */}
      <div style={{
        position: 'relative', zIndex: 10,
        maxWidth: '720px', margin: '0 auto',
        padding: '9rem 1.5rem',
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: '1.5rem' }}
        >
          <span className="section-badge">Get Started</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{
            textAlign: 'center',
            fontFamily: 'Instrument Serif, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            color: 'white',
            letterSpacing: '-0.03em',
            lineHeight: 0.9,
            marginBottom: '1.25rem',
          }}
        >
          Start analyzing your crops today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.22 }}
          style={{
            textAlign: 'center',
            color: 'rgba(255,255,255,0.45)',
            fontFamily: 'Barlow, sans-serif',
            fontWeight: 300,
            fontSize: '0.875rem',
            lineHeight: 1.65,
            maxWidth: '22rem',
            marginBottom: '2.25rem',
          }}
        >
          Free to use. No sign-up. Just upload and go.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.32 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <button onClick={scrollToUpload} className="btn-primary">
            Analyze Now
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </button>
          <button onClick={scrollToHIW} className="btn-ghost">
            Learn More
          </button>
        </motion.div>

        {/* Footer bar */}
        <div style={{
          marginTop: '5rem', paddingTop: '1.25rem',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          width: '100%',
          display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem',
          flexWrap: 'wrap'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.22)', fontSize: '0.72rem', fontFamily: 'Barlow, sans-serif' }}>
            © 2026 CropAI. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {['Privacy', 'Terms', 'Contact'].map((link) => (
              <a key={link} href="#"
                style={{ color: 'rgba(255,255,255,0.22)', fontSize: '0.72rem', fontFamily: 'Barlow, sans-serif', textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.22)'}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaFooter;

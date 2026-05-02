import { motion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import BlurText from './BlurText';

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" style={{ position: 'relative', overflow: 'hidden', height: '100vh', minHeight: 680 }}>

      {/* Background video */}
      <video autoPlay loop muted playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%', zIndex: 0 }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.42)', zIndex: 1 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%', background: 'linear-gradient(to bottom, transparent, #000)', zIndex: 2, pointerEvents: 'none' }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10,
        height: '100%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        padding: '0 1.5rem',
      }}>

        {/* ── Badge ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ marginBottom: '1.75rem' }}
        >
          <span style={{
            display: 'inline-flex', alignItems: 'center',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.25)',
            borderRadius: 9999,
            padding: '0.35rem 1.1rem',
            fontSize: '0.68rem', fontWeight: 600,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.85)',
            fontFamily: 'Barlow, sans-serif',
          }}>
            AI-Powered Crop Disease Detection
          </span>
        </motion.div>

        {/* ── Heading ── */}
        <BlurText
          text="Detect Crop Diseases Instantly with AI"
          className="section-heading"
          style={{ maxWidth: '780px', marginBottom: '1.375rem', fontSize: 'clamp(2.75rem, 6vw, 5rem)' }}
          delay={80}
          direction="bottom"
          animateBy="words"
        />

        {/* ── Subtext ── */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          style={{
            color: 'rgba(255,255,255,0.55)', fontFamily: 'Barlow, sans-serif',
            fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.65,
            maxWidth: '26rem', marginBottom: '2.25rem', textAlign: 'center',
          }}
        >
          Upload a crop photo. Get disease name, confidence score, and treatment — in seconds.
        </motion.p>

        {/* ── CTA Buttons ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.95 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <button onClick={() => scrollTo('upload')} className="btn-primary">
            Analyze Crop
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </button>

          <button
            onClick={() => scrollTo('how-it-works')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.22)',
              borderRadius: 9999,
              padding: '0.6rem 1.25rem',
              color: 'rgba(255,255,255,0.88)',
              fontFamily: 'Barlow, sans-serif', fontWeight: 400,
              fontSize: '0.82rem', cursor: 'pointer',
              transition: 'background 0.18s ease, border-color 0.18s ease',
              backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)'; }}
          >
            <span style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 22, height: 22, borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)',
              flexShrink: 0,
            }}>
              <Play size={9} fill="white" color="white" />
            </span>
            How it Works
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

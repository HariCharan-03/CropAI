import { motion } from 'motion/react';
import { Zap, Leaf, BarChart3, Wifi } from 'lucide-react';

const cards = [
  { icon: Zap,       title: 'Instant Detection',  desc: 'Results in under 3 seconds.' },
  { icon: Leaf,      title: '38+ Diseases',        desc: 'Across all major crop types.' },
  { icon: BarChart3, title: 'Early Warning',       desc: 'Catch infections before they spread.' },
  { icon: Wifi,      title: 'Farmer-First',        desc: 'Simple on any device, anywhere.' },
];

const FeaturesGrid = () => {
  return (
    <section id="features" style={{ position: 'relative', padding: '5rem 1.5rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* Header — fully explicit centering */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ display: 'inline-flex', marginBottom: '1.25rem' }}
          >
            <span className="section-badge">Features</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{
              textAlign: 'center',
              fontFamily: 'Instrument Serif, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              color: 'white',
              letterSpacing: '-0.03em',
              lineHeight: 0.9,
            }}
          >
            Everything you need.
          </motion.h2>
        </div>

        {/* 4-column card grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
        }}>
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -5, transition: { duration: 0.18 } }}
              className="liquid-glass rounded-2xl"
              style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}
            >
              <div className="liquid-glass-strong"
                style={{ borderRadius: '50%', width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <card.icon size={14} style={{ color: 'rgba(255,255,255,0.5)' }} />
              </div>
              <h3 style={{ color: 'white', fontFamily: 'Barlow, sans-serif', fontWeight: 600, fontSize: '0.82rem' }}>
                {card.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.38)', fontFamily: 'Barlow, sans-serif', fontWeight: 300, fontSize: '0.73rem', lineHeight: 1.55 }}>
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;

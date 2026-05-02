import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import BlurText from './BlurText';
import feature1 from '../assets/feature-1.gif';
import feature2 from '../assets/feature-2.gif';

const rows = [
  {
    title: 'Designed to detect. Built to protect.',
    body: 'Every analysis is precise. Our AI studies thousands of diseased crop images from global datasets—then identifies yours with surgical accuracy, even in early-stage infections.',
    cta: 'Learn more',
    gif: feature1,
    reverse: false,
  },
  {
    title: 'It gets smarter. Automatically.',
    body: 'Our AI evolves with every upload. Models continuously learn from new field data—so your diagnosis is always backed by the latest agricultural research and real-world outcomes.',
    cta: 'See how it works',
    gif: feature2,
    reverse: true,
  },
];

const FeaturesChess = () => {
  return (
    <section id="features" className="relative py-24 px-6">
      {/* Section header */}
      <div className="max-w-5xl mx-auto text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex mb-4"
        >
          <span className="section-badge">Capabilities</span>
        </motion.div>
        <BlurText
          text="Pro features. Zero complexity."
          className="section-heading"
          delay={120}
          direction="bottom"
        />
      </div>

      <div className="max-w-5xl mx-auto space-y-20">
        {rows.map((row, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`flex flex-col ${row.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
          >
            {/* Content */}
            <div className="flex-1 space-y-5">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-tight">
                {row.title}
              </h3>
              <p className="section-body leading-relaxed">{row.body}</p>
              <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-white font-body font-medium text-sm flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
                <span>{row.cta}</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            {/* GIF */}
            <div className="flex-1">
              <div className="liquid-glass rounded-2xl overflow-hidden">
                <img
                  src={row.gif}
                  alt={row.title}
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: '360px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesChess;

import { motion } from 'motion/react';
import HlsVideo from './HlsVideo';
import BlurText from './BlurText';

const stats = [
  { value: '38+', label: 'Diseases detected' },
  { value: '97%', label: 'Detection accuracy' },
  { value: '3s', label: 'Analysis time' },
  { value: '10K+', label: 'Crops analyzed' },
];

const Stats = () => {
  return (
    <section className="relative overflow-hidden py-32">
      {/* HLS video bg - desaturated */}
      <HlsVideo
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'saturate(0)' }}
      />

      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10"
        style={{ height: '200px', background: 'linear-gradient(to bottom, black, transparent)' }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
        style={{ height: '200px', background: 'linear-gradient(to top, black, transparent)' }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="liquid-glass rounded-3xl p-12 md:p-16"
        >
          <div className="text-center mb-12">
            <BlurText
              text="Numbers that matter."
              className="section-heading"
              delay={120}
              direction="bottom"
            />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white mb-2">
                  {s.value}
                </p>
                <p className="text-white/60 font-body font-light text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;

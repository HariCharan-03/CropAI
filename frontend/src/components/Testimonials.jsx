import { motion } from 'motion/react';
import BlurText from './BlurText';

const testimonials = [
  {
    quote: 'Caught a fungal infection in our wheat crop three weeks before it spread. The AI diagnosis matched exactly what the agronomist confirmed. Absolutely remarkable.',
    name: 'Rajesh Patel',
    role: 'Wheat Farmer, Gujarat',
  },
  {
    quote: 'Yield up 40% since we started using CropAI. Early detection plus the treatment suggestions have transformed how we manage our tomato farm.',
    name: 'Meena Krishnan',
    role: 'Farm Owner, Tamil Nadu',
  },
  {
    quote: 'I showed this to my entire farming cooperative. Within a month, everyone was using it. The confidence score alone changed how we make decisions.',
    name: 'David Okonkwo',
    role: 'Agricultural Consultant, Kenya',
  },
];

const Testimonials = () => {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex mb-4"
          >
            <span className="section-badge">What They Say</span>
          </motion.div>
          <BlurText
            text="Don't take our word for it."
            className="section-heading"
            delay={120}
            direction="bottom"
          />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="liquid-glass rounded-2xl p-8 space-y-4"
            >
              <p className="text-white/80 font-body font-light text-sm italic leading-relaxed">
                "{t.quote}"
              </p>
              <div className="pt-2 border-t border-white/10">
                <p className="text-white font-body font-medium text-sm">{t.name}</p>
                <p className="text-white/50 font-body font-light text-xs mt-0.5">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import { motion } from 'motion/react';

const stakeholders = [
  {
    role: "FANS",
    benefit: "HYPER-PERSONALIZED",
    desc: "Zero-wait concession routing, AR seating navigation, and contextual merch drops.",
    color: "clay-blue"
  },
  {
    role: "ORGANIZERS",
    benefit: "GOD-MODE ANALYTICS",
    desc: "A singular dashboard providing unified revenue metrics and predictive attendance.",
    color: "clay-yellow"
  },
  {
    role: "SECURITY",
    benefit: "PRE-EMPTIVE ACTION",
    desc: "AI vision models that detect aggressive crowd dynamics and guide response teams.",
    color: "clay-pink"
  },
  {
    role: "OPERATIONS",
    benefit: "AUTONOMOUS",
    desc: "HVAC and lighting systems that breathe with the crowd, slashing energy waste.",
    color: "clay-green"
  }
];

export default function StakeholdersSection() {
  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 clay-card max-w-4xl mx-auto p-12">
           <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-black uppercase text-[#2D3748]"
          >
            BUILT FOR <span className="text-clay-accent">EVERYONE</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stakeholders.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 h-full flex flex-col relative overflow-hidden ${s.color}`}
            >
              <div className="relative z-10">
                <span className="bg-white/40 text-black px-4 py-2 text-sm font-bold uppercase tracking-widest mb-6 inline-block rounded-full shadow-inner">{s.role}</span>
                <h3 className="text-2xl font-display font-black mb-4 uppercase text-[#2D3748]">{s.benefit}</h3>
                <p className="font-bold text-lg leading-relaxed opacity-90 text-[#4A5568]">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

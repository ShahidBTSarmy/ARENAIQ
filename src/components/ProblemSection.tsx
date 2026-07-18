import { motion } from 'motion/react';
import { Users, Zap, Shield, Activity } from 'lucide-react';

const problems = [
  {
    icon: <Users className="w-10 h-10 text-[#44337A]" />,
    title: "CROWD BOTTLENECKS",
    desc: "Legacy systems fail to predict flow, leading to dangerous concourse congestion during peak times.",
    bg: "clay-purple"
  },
  {
    icon: <Zap className="w-10 h-10 text-[#744210]" />,
    title: "ENERGY INEFFICIENCY",
    desc: "Static HVAC and lighting schedules waste millions in unused zones, ignorant of real-time occupancy.",
    bg: "clay-yellow"
  },
  {
    icon: <Shield className="w-10 h-10 text-[#702459]" />,
    title: "REACTIVE SECURITY",
    desc: "Siloed camera feeds require manual monitoring, causing critical delays in incident response.",
    bg: "clay-pink"
  },
  {
    icon: <Activity className="w-10 h-10 text-[#2A4365]" />,
    title: "FRAGMENTED DATA",
    desc: "Ticketing, retail, and operations exist in disconnected databases, preventing holistic decisions.",
    bg: "clay-blue"
  }
];

export default function ProblemSection() {
  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-black mb-6 uppercase tracking-tighter text-[#2D3748]"
          >
            MODERN STADIUMS <br className="hidden md:block"/> 
            <span className="text-clay-accent">OPERATE IN THE DARK</span>
          </motion.h2>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-[#4A5568] font-bold text-xl"
          >
            Managing 80,000 fans requires millisecond precision. Traditional software stacks are too fragmented and slow to handle the complexities of a World Cup scale event.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 group flex flex-col items-start ${item.bg}`}
            >
              <div className="w-20 h-20 bg-white/40 backdrop-blur-md rounded-3xl flex items-center justify-center mb-6 shadow-inner group-hover:-translate-y-2 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-3xl font-display font-black mb-4 uppercase">{item.title}</h3>
              <p className="font-bold text-lg opacity-90">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

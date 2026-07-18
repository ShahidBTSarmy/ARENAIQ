import { motion } from 'motion/react';
import { Eye, CloudLightning, ShieldAlert, Workflow } from 'lucide-react';

const features = [
  {
    icon: <Eye className="w-12 h-12 text-[#22543D]" />,
    title: "VISION MESH",
    desc: "Ingests feeds from 10,000+ stadium cameras to track crowd density.",
    span: "md:col-span-2",
    bg: "clay-green"
  },
  {
    icon: <CloudLightning className="w-12 h-12 text-[#2A4365]" />,
    title: "ENERGY SYNC",
    desc: "HVAC systems that respond instantly to heat mapping.",
    span: "md:col-span-1",
    bg: "clay-blue"
  },
  {
    icon: <ShieldAlert className="w-12 h-12 text-[#702459]" />,
    title: "SECURITY AI",
    desc: "Flags anomalous behavior and unattended objects.",
    span: "md:col-span-1",
    bg: "clay-pink"
  },
  {
    icon: <Workflow className="w-12 h-12 text-[#44337A]" />,
    title: "AUTO-CONCESSIONS",
    desc: "Reroutes digital signage based on line lengths to balance crowd distribution.",
    span: "md:col-span-2",
    bg: "clay-purple"
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex justify-center">
          <div className="text-center mb-20 clay-card px-12 py-8 inline-block mx-auto text-[#2D3748]">
             <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter"
            >
              CORE CAPABILITIES
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 flex flex-col justify-between ${f.span} ${f.bg} group`}
            >
              <div>
                <div className={`w-24 h-24 bg-white/40 backdrop-blur-md rounded-[28px] shadow-inner flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  {f.icon}
                </div>
                <h3 className="text-4xl font-display font-black mb-4 uppercase">{f.title}</h3>
                <p className="font-bold text-xl leading-relaxed opacity-90">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

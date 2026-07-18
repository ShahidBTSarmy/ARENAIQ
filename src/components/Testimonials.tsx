import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 clay-pink p-12 relative"
        >
          {/* Decorative quote marks */}
          <div className="absolute -top-10 -left-6 text-9xl font-display font-black text-white/30 drop-shadow-md">"</div>
          <p className="text-2xl md:text-4xl font-display font-black leading-tight text-[#702459] uppercase relative z-10">
            ArenaIQ fundamentally changed how we manage high-capacity events. It’s not just software; it’s a nervous system for our infrastructure.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="flex flex-col items-center"
        >
           <div className="w-24 h-24 rounded-full clay-card mb-6 overflow-hidden p-1">
             <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop" alt="Executive" className="w-full h-full object-cover rounded-full mix-blend-multiply opacity-80" />
           </div>
           <div className="font-display font-black text-2xl uppercase clay-green text-[#22543D] px-6 py-2 mb-3 shadow-sm rounded-full">David Chen</div>
           <div className="text-[#4A5568] font-bold uppercase tracking-widest text-sm">Director of Operations // FW26</div>
        </motion.div>
      </div>
    </section>
  );
}

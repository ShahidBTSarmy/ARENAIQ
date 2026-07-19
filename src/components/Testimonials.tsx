import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "ArenaIQ fundamentally changed how we manage high-capacity events. It's not just software; it's a nervous system for our infrastructure.",
    author: "Sarah Jenkins",
    role: "VP of Operations",
    initials: "SJ",
    color: "clay-blue",
    textColor: "text-[#2A4365]",
    bgColor: "bg-[#90CDF4]"
  },
  {
    quote: "The predictive crowd routing prevented three major bottlenecks during our last global summit. The ROI was immediate.",
    author: "Marcus Vance",
    role: "Head of Global Security",
    initials: "MV",
    color: "clay-yellow",
    textColor: "text-[#744210]",
    bgColor: "bg-[#F6E05E]"
  },
  {
    quote: "Finally, an intelligence layer that actually understands spatial dynamics. The 3D telemetry is absolute magic.",
    author: "Elena Rodriguez",
    role: "Chief Technology Officer",
    initials: "ER",
    color: "clay-pink",
    textColor: "text-[#702459]",
    bgColor: "bg-[#FBB6CE]"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 relative z-10 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-100/40 via-purple-100/40 to-emerald-100/40 rounded-full blur-3xl -z-10 mix-blend-multiply pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-black text-[#2D3748] mb-6 uppercase tracking-tight">
              Trusted by the Best
            </h2>
            <p className="text-lg font-bold text-[#718096] max-w-2xl mx-auto uppercase tracking-widest">
              Industry leaders rely on ArenaIQ to secure, manage, and optimize their most critical spaces.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`clay-card p-8 md:p-10 relative flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-300`}
            >
              <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity">
                 <Quote className="w-12 h-12" />
              </div>
              
              <div className="mb-8 relative z-10 pt-4">
                 <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                 </div>
                 <p className="text-lg md:text-xl font-bold text-[#4A5568] leading-relaxed">
                   "{t.quote}"
                 </p>
              </div>
              
              <div className="flex items-center gap-4 relative z-10 border-t border-gray-200 pt-6">
                 <div className={`w-14 h-14 rounded-full flex items-center justify-center font-display font-black text-xl shadow-inner border-2 border-white ${t.bgColor} ${t.textColor}`}>
                    {t.initials}
                 </div>
                 <div>
                    <h4 className="font-display font-black text-[#2D3748] uppercase tracking-wide">{t.author}</h4>
                    <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">{t.role}</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Builder Credit Section */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.4 }}
           className="flex flex-col items-center justify-center max-w-xl mx-auto relative"
        >
           <div className="absolute inset-0 bg-gradient-to-r from-emerald-200/50 via-teal-200/50 to-emerald-200/50 blur-2xl rounded-full"></div>
           
           <div className="clay-card p-8 md:p-12 w-full text-center relative z-10 flex flex-col items-center border border-white">
             <div className="w-28 h-28 rounded-full mb-8 overflow-hidden p-2 bg-gradient-to-br from-emerald-100 to-teal-100 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.1),inset_-4px_-4px_8px_rgba(255,255,255,0.9)]">
               <div className="w-full h-full rounded-full bg-[#C6F6D5] flex items-center justify-center shadow-[4px_4px_10px_rgba(0,0,0,0.1),-4px_-4px_10px_rgba(255,255,255,1)] border border-white">
                 <span className="font-display font-black text-5xl text-[#22543D] tracking-tighter">SP</span>
               </div>
             </div>
             
             <div className="inline-flex flex-col items-center justify-center">
                <span className="text-[10px] font-black text-[#718096] uppercase tracking-[0.3em] mb-2">Architected & Developed By</span>
                <div className="font-display font-black text-3xl md:text-4xl uppercase bg-clip-text text-transparent bg-gradient-to-r from-[#22543D] to-[#285E61] mb-4">
                  SHAHID PASHA
                </div>
                <div className="flex items-center gap-3">
                   <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                   <span className="text-[#4A5568] font-bold uppercase tracking-widest text-xs md:text-sm">Lead Systems Engineer</span>
                   <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
             </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}

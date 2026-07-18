import { motion } from 'motion/react';
import { Cpu, Network, Lock } from 'lucide-react';
import React from 'react';

export default function ArchitectureSection() {
  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="clay-card p-12"
            >
              <h2 className="text-5xl md:text-7xl font-display font-black mb-6 uppercase leading-tight text-[#2D3748]">POWERED BY <br/><span className="text-clay-accent">GEMINI</span></h2>
              <p className="text-[#4A5568] font-bold text-xl mb-10 opacity-90">
                ArenaIQ doesn't just collect data; it understands it. By leveraging multimodal AI, the platform processes visual feeds, audio inputs, and structured data simultaneously.
              </p>
              
              <ul className="space-y-8">
                {[
                  { icon: <Cpu className="text-white w-6 h-6"/>, title: "EDGE PROCESSING", desc: "Low-latency inferencing on local nodes.", color: "clay-pink" },
                  { icon: <Network className="text-white w-6 h-6"/>, title: "MESH ARCHITECTURE", desc: "Resilient sensor network spanning 120+ acres.", color: "clay-purple" },
                  { icon: <Lock className="text-white w-6 h-6"/>, title: "ZERO-TRUST", desc: "End-to-end encryption for all telemetry.", color: "clay-green" }
                ].map((item, i) => (
                   <li key={i} className="flex gap-6 items-start">
                     <div className={`mt-1 p-4 rounded-[20px] shadow-sm flex items-center justify-center ${item.color}`}>
                       {item.icon}
                     </div>
                     <div>
                       <h4 className="text-[#2D3748] font-display font-black text-xl mb-1 uppercase">{item.title}</h4>
                       <p className="text-[#4A5568] font-medium">{item.desc}</p>
                     </div>
                   </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="w-full md:w-1/2 relative min-h-[500px]">
            {/* Conceptual Graphic - Claymorphism Style */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute inset-0 clay-card flex items-center justify-center overflow-hidden border-none"
            >
               {/* Background Elements */}
               <div className="absolute inset-0 bg-[#E0E5EC] rounded-[32px]"></div>
               <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_#2D3748_1px,_transparent_1px)] bg-[size:24px_24px]"></div>
               
               {/* Central Core */}
               <div className="relative z-10 flex flex-col items-center">
                 <div className="w-40 h-40 clay-yellow rounded-full flex items-center justify-center z-20 shadow-inner">
                    <SparklesIcon className="w-16 h-16 text-[#744210]" />
                 </div>
                 <div className="mt-6 clay-blue text-sm px-6 py-2 font-display font-bold uppercase rounded-full shadow-sm text-[#2A4365]">GEMINI CORE</div>
               </div>

               {/* Soft Geometric shapes rotating around */}
               <motion.div
                 animate={{ rotate: 360 }}
                 transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                 className="absolute w-[380px] h-[380px] border-[3px] border-[#BEC3C9]/30 rounded-full flex items-center justify-center"
               >
                 <div className="absolute top-0 w-16 h-16 clay-pink rounded-[24px] -translate-y-1/2"></div>
                 <div className="absolute bottom-0 w-16 h-16 clay-green rounded-full translate-y-1/2"></div>
                 <div className="absolute left-0 w-16 h-16 clay-purple rounded-[24px] -translate-x-1/2" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
               </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
    </svg>
  )
}

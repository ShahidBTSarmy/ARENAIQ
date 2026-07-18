import { motion } from 'motion/react';

const steps = [
  {
    phase: "01 // INGEST",
    title: "MULTI-MODAL SENSOR FUSION",
    desc: "Aggregating millions of data points per second from turnstiles, optical sensors, POS systems, and weather APIs."
  },
  {
    phase: "02 // ANALYZE",
    title: "GEMINI INTELLIGENCE CORE",
    desc: "Processing unstructured data in real-time. Predicting crowd density anomalies 15 minutes before they occur."
  },
  {
    phase: "03 // AUTOMATE",
    title: "AUTONOMOUS ACTION",
    desc: "Dynamically rerouting digital signage, adjusting HVAC loads, and dispatching staff without human intervention."
  },
  {
    phase: "04 // OPTIMIZE",
    title: "CONTINUOUS LEARNING",
    desc: "The system trains on post-match data, improving predictive models for subsequent events automatically."
  }
];

export default function TimelineSection() {
  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center md:text-left clay-yellow p-10 inline-block"
        >
          <h2 className="text-5xl md:text-7xl font-display font-black mb-4 uppercase text-[#744210]">HOW WE SOLVE IT</h2>
          <p className="text-[#744210] font-bold text-xl opacity-90">A UNIFIED PIPELINE FROM DATA INGESTION TO AUTONOMOUS ACTION.</p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-[4px] bg-white shadow-inner transform md:-translate-x-1/2 rounded-full"></div>

          <div className="space-y-16">
            {steps.map((step, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row items-start ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Node */}
                <div className="absolute left-[16px] md:left-1/2 w-6 h-6 rounded-full clay-pink border-4 border-white transform md:-translate-x-1/2 mt-8 z-10"></div>
                
                <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="clay-card p-8"
                  >
                    <span className="clay-blue px-4 py-2 font-display font-bold text-sm mb-6 inline-block uppercase rounded-full shadow-sm">{step.phase}</span>
                    <h3 className="text-2xl md:text-3xl font-display font-black mb-4 uppercase text-[#2D3748]">{step.title}</h3>
                    <p className="text-[#4A5568] font-medium leading-relaxed text-lg">{step.desc}</p>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

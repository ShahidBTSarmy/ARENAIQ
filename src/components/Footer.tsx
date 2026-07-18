export default function Footer() {
  return (
    <footer className="pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="clay-card p-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="text-5xl font-display font-black text-[#2D3748] mb-6 uppercase tracking-tighter">ArenaIQ</div>
              <p className="text-[#4A5568] font-bold max-w-sm mb-8 text-lg">
                The structural backbone for the next generation of hyper-connected athletic environments. Engineered for efficiency, built for scale.
              </p>
              <div className="flex gap-4">
                <span className="text-sm font-bold clay-yellow px-4 py-2 rounded-full shadow-sm uppercase">BUILD_0294</span>
                <span className="text-sm font-bold clay-green px-4 py-2 rounded-full shadow-sm uppercase">SEC_VERIFIED</span>
              </div>
            </div>
            
            <div>
              <h4 className="text-[#2A4365] font-display font-black text-xl mb-6 uppercase">Platform</h4>
              <ul className="space-y-4 font-bold uppercase tracking-wider text-sm text-[#4A5568]">
                <li><a href="#" className="hover:text-clay-accent transition-colors">Sensory Mesh</a></li>
                <li><a href="#" className="hover:text-clay-accent transition-colors">Flow Control</a></li>
                <li><a href="#" className="hover:text-clay-accent transition-colors">Thermal Sync</a></li>
                <li><a href="#" className="hover:text-clay-accent transition-colors">Security AI</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[#702459] font-display font-black text-xl mb-6 uppercase">Company</h4>
              <ul className="space-y-4 font-bold uppercase tracking-wider text-sm text-[#4A5568]">
                <li><a href="#" className="hover:text-clay-accent transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-clay-accent transition-colors">Enterprise Sales</a></li>
                <li><a href="#" className="hover:text-clay-accent transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-clay-accent transition-colors">Legal OS</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t-2 border-[#BEC3C9]/30 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-bold uppercase text-[#4A5568]">
            <p>© {new Date().getFullYear()} ArenaIQ Global. All rights reserved.</p>
            <p className="mt-4 md:mt-0 tracking-widest clay-card px-6 py-3 border-none">Designed for high-performance architecture.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between px-8 py-4 clay-card border-none"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 clay-pink flex items-center justify-center font-display font-black text-xl">A</div>
        <span className="font-display font-black text-2xl tracking-tighter text-[#2D3748] uppercase">ArenaIQ</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="font-bold text-[#4A5568] uppercase tracking-wider hover:text-clay-accent px-2 py-1 transition-colors">Platform</a>
        <a href="#" className="font-bold text-[#4A5568] uppercase tracking-wider hover:text-clay-accent px-2 py-1 transition-colors">Solutions</a>
        <a href="#" className="font-bold text-[#4A5568] uppercase tracking-wider hover:text-clay-accent px-2 py-1 transition-colors">Architecture</a>
        <a href="#" className="font-bold text-[#4A5568] uppercase tracking-wider hover:text-clay-accent px-2 py-1 transition-colors">Customers</a>
      </div>
      
      <div className="flex items-center gap-4">
        <Link to="/login" className="hidden md:block font-bold text-[#4A5568] uppercase tracking-wider hover:text-clay-accent transition-colors">Sign In</Link>
        <Link to="/dashboard" className="clay-btn !py-2 !px-6 text-sm">
          Dashboard
        </Link>
      </div>
    </motion.nav>
  );
}

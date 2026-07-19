import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, Activity, Map, MessageSquare, BarChart2, ShieldAlert, 
  Users, Leaf, Navigation, X, Terminal, ArrowLeft, ChevronRight, Menu, ArrowRight
} from 'lucide-react';

const mobileNavItems = [
  { path: '/dashboard', icon: Home, label: 'Home' },
  { path: '/digital-twin', icon: Map, label: 'Map' },
  { path: '/analytics', icon: BarChart2, label: 'Data' },
  { path: '/incident-ai', icon: ShieldAlert, label: 'Alerts' },
];

export default function Layout() {
  const location = useLocation();
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Close sidebar on mobile, keep open on desktop initially
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { path: '/dashboard', label: 'Command Center' },
    { path: '/digital-twin', label: 'Digital Twin' },
    { path: '/crowd-intelligence', label: 'Crowd Intelligence' },
    { path: '/incident-ai', label: 'Incident AI' },
    { path: '/volunteer-ai', label: 'Volunteer AI' },
    { path: '/accessibility', label: 'Accessibility Center' },
    { path: '/sustainability', label: 'Sustainability' },
    { path: '/transport', label: 'Transport Hub' },
    { path: '/analytics', label: 'Enterprise Analytics' },
    { path: '/mission-control', label: 'Mission Control' },
    { path: '/assistant', label: 'Intelligence Assistant' }
  ];

  return (
    <div className="relative h-screen bg-[#E0E5EC] overflow-hidden flex font-sans text-[#4A5568]">
      
      {/* Sidebar (Desktop) */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.nav
            aria-label="Main Navigation"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="hidden md:flex h-screen bg-[#E0E5EC] border-r border-white/40 flex-col relative z-20 shrink-0 shadow-[10px_0_20px_#BEC3C9]"
          >
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center clay-blue">
                  <Terminal className="w-4 h-4 text-white" />
                </div>
                <span className="font-display font-black text-[#2A4365] tracking-tight text-xl">ARENA_IQ</span>
              </div>
              <button aria-label="Close Sidebar" onClick={() => setSidebarOpen(false)} className="text-[#4A5568] hover:text-[#2A4365] p-2 rounded-full clay-card hover:scale-95 transition-transform focus-visible:ring-2 focus-visible:ring-blue-500">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar space-y-1">
              <Link to="/" className="flex items-center gap-2 px-4 py-3 rounded-2xl hover:bg-white/30 transition-colors text-[#4A5568] mb-4 focus-visible:ring-2 focus-visible:ring-blue-500">
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-bold tracking-wide">EXIT PORTAL</span>
              </Link>

              <div className="px-4 text-xs font-bold text-[#718096] uppercase tracking-widest mb-2 mt-4">Modules</div>
              <div className="space-y-2">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link 
                      key={link.path}
                      to={link.path} 
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all focus-visible:ring-2 focus-visible:ring-blue-500 ${isActive ? 'clay-card text-[#2A4365] font-bold' : 'hover:bg-white/40 text-[#4A5568] hover:translate-x-1 font-medium'}`}
                    >
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#7F9CF5]' : 'opacity-50'}`} />
                      <span className="text-sm">{link.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="px-4 text-xs font-bold text-[#718096] uppercase tracking-widest mb-2 mt-8">System</div>
              <div className="space-y-2">
                {['Network Health', 'Node Config', 'Audit Logs'].map((item, i) => (
                  <a key={i} href="#" className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/40 transition-all hover:translate-x-1 text-[#4A5568] font-medium focus-visible:ring-2 focus-visible:ring-blue-500">
                    <ChevronRight className="w-4 h-4 opacity-50" />
                    <span className="text-sm">{item}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 m-4 clay-card rounded-3xl flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#718096]">
                <span>STATUS</span>
                <span className="text-[#38A169] bg-[#C6F6D5] px-2 py-1 rounded-full">SECURE</span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-[#718096]">
                <span>LATENCY</span>
                <span className="text-[#3182CE]">14ms</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        
        {/* Toggle Sidebar Button for Desktop */}
        <div className="hidden md:flex absolute top-4 left-4 z-40">
          {!sidebarOpen && (
            <button aria-label="Open Sidebar" onClick={() => setSidebarOpen(true)} className="p-3 clay-card rounded-full text-[#4A5568] hover:scale-95 transition-transform focus-visible:ring-2 focus-visible:ring-blue-500">
              <Menu className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto pb-16 md:pb-0 flex flex-col relative h-full">
          <Outlet />
        </div>
      </main>

      {/* Floating AI Assistant (Desktop & Mobile) */}
      <aside className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50">
        <AnimatePresence>
          {isAssistantOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="absolute bottom-20 right-0 w-80 md:w-96 clay-card rounded-3xl overflow-hidden flex flex-col mb-4"
              role="dialog"
              aria-label="AI Assistant Chat"
            >
              <div className="bg-white/30 border-b border-white/40 p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full clay-blue flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-[#2A4365]" />
                  </div>
                  <span className="text-sm font-black text-[#2D3748] tracking-widest uppercase">Arena Assistant</span>
                </div>
                <button aria-label="Close Assistant" onClick={() => setIsAssistantOpen(false)} className="text-[#718096] hover:text-[#2D3748] w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/40 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 h-64 overflow-y-auto flex flex-col gap-4 text-sm font-medium custom-scrollbar">
                <div className="clay-card self-start px-4 py-3 rounded-tr-3xl rounded-br-3xl rounded-tl-3xl text-[#2D3748] max-w-[85%] shadow-sm">
                  System initialized. How can I assist you with operations today?
                </div>
              </div>
              <div className="p-4 bg-white/20 border-t border-white/40">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask ArenaIQ..." 
                    aria-label="Message Input"
                    className="w-full clay-card rounded-full px-5 py-3 text-sm text-[#2D3748] focus:outline-none transition-all placeholder:text-[#A0AEC0] font-bold focus-visible:ring-2 focus-visible:ring-blue-500"
                  />
                  <button aria-label="Send Message" className="absolute right-2 top-2 w-8 h-8 rounded-full clay-blue flex items-center justify-center hover:scale-95 transition-transform focus-visible:ring-2 focus-visible:ring-blue-500">
                    <ArrowRight className="w-4 h-4 text-[#2A4365]" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          aria-label="Toggle AI Assistant"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAssistantOpen(!isAssistantOpen)}
          className="w-14 h-14 bg-[#E0E5EC] rounded-full flex items-center justify-center shadow-[8px_8px_16px_#BEC3C9,-8px_-8px_16px_#FFFFFF] hover:shadow-[inset_6px_6px_12px_#BEC3C9,inset_-6px_-6px_12px_#FFFFFF] transition-all z-50 relative text-[#7F9CF5] focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <MessageSquare className="w-6 h-6" />
        </motion.button>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav aria-label="Mobile Navigation" className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-[#E0E5EC]/80 backdrop-blur-xl border-t border-white/50 flex items-center justify-around px-2 z-40 pb-safe shadow-[0_-10px_20px_rgba(190,195,201,0.3)]">
        {mobileNavItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              aria-label={item.label}
              className={`flex flex-col items-center justify-center w-16 h-full transition-all focus-visible:ring-2 focus-visible:ring-blue-500 ${isActive ? 'text-[#7F9CF5] -translate-y-1' : 'text-[#A0AEC0] hover:text-[#718096]'}`}
            >
              <div className={`p-2 rounded-2xl mb-1 ${isActive ? 'clay-card' : ''}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black tracking-widest uppercase">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

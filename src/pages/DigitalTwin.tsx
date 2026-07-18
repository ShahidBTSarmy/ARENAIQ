import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Box, Maximize, Cpu, Radio, Zap, ArrowLeft, RefreshCw, Layers as LayersIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Stadium3D from '../components/Stadium3D';

export default function DigitalTwin() {
  const [activeLayer, setActiveLayer] = useState('structure');

  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-blue flex items-center justify-center">
            <Box className="w-5 h-5 text-[#2A4365]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Digital Twin</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">3D Spatial Matrix</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col md:flex-row gap-8">
        
        {/* Controls Sidebar */}
        <div className="w-full md:w-80 flex flex-col gap-6 shrink-0">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="clay-card p-6 flex flex-col gap-4">
            <h3 className="font-display font-black text-lg text-[#2A4365]">Overlay Layers</h3>
            <div className="space-y-3">
              {[
                { id: 'structure', icon: Box, label: 'Structure', color: 'clay-blue' },
                { id: 'hvac', icon: Zap, label: 'HVAC & Power', color: 'clay-yellow' },
                { id: 'network', icon: Radio, label: 'Network Nodes', color: 'clay-purple' },
                { id: 'sensors', icon: Cpu, label: 'IoT Sensors', color: 'clay-green' }
              ].map(layer => (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayer(layer.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all ${activeLayer === layer.id ? layer.color + ' scale-105' : 'clay-card hover:scale-105'}`}
                >
                  <layer.icon className="w-5 h-5" />
                  <span className="font-bold text-sm">{layer.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="clay-card p-6">
            <h3 className="font-display font-black text-lg text-[#702459] mb-4">Environment Stats</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Temperature</span>
                  <span>24°C</span>
                </div>
                <div className="h-2 bg-white/40 rounded-full overflow-hidden shadow-inner">
                  <motion.div initial={{ width: 0 }} animate={{ width: '60%' }} className="h-full bg-[#FBB6CE]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Humidity</span>
                  <span>45%</span>
                </div>
                <div className="h-2 bg-white/40 rounded-full overflow-hidden shadow-inner">
                  <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} className="h-full bg-[#90CDF4]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3D Viewport */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="flex-1 clay-card p-2 relative flex items-center justify-center min-h-[400px]"
        >
          <Stadium3D activeLayer={activeLayer} />
        </motion.div>
      </div>
    </div>
  );
}

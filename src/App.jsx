import React, { useState, useEffect } from 'react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid } from 'recharts';

// Mock Veri Seti (Vardiya boyu üretim)
const prodData = [
  { h: '08:00', v: 1200 }, { h: '09:00', v: 2100 }, { h: '10:00', v: 4500 },
  { h: '11:00', v: 3800 }, { h: '12:00', v: 5200 }, { h: '13:00', v: 4100 }
];

const fluxHistory = [
  { t: '10:00', v: 10 }, { t: '11:00', v: 25 }, { t: '12:00', v: 45 }, { t: '13:00', v: 18 }
];

// Tekrarlanan Panel Bileşeni (Anayasa Madde 1: Otonom Yapı)
const GlassPanel = ({ title, children, className = "" }) => (
  <div className={`bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-2xl relative overflow-hidden ${className}`}>
    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
        <span className="w-1 h-3 bg-blue-600 rounded-full shadow-[0_0_10px_#2563eb]"></span>
        {title}
      </h3>
      <div className="flex gap-1">
        <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
        <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
      </div>
    </div>
    {children}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#06080f] text-slate-300 p-4 font-sans antialiased overflow-x-hidden">
      
      {/* Üst Bilgi Katmanı */}
      <header className="flex justify-between items-end mb-6 px-2 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tighter italic uppercase flex items-center gap-3">
            <span className="text-blue-500">PV</span> MODULE STRINGER <span className="text-blue-400/50">MONITOR</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-mono mt-1 italic uppercase">V11.0 Otonom Grid İşletim Sistemi - Bursa/Turkey</p>
        </div>
        <div className="text-right">
          <div className="bg-blue-500/10 border border-blue-500/20 px-4 py-1 rounded-md mb-1">
            <span className="text-blue-400 font-mono text-sm tracking-widest font-bold">12:45:23</span>
          </div>
          <span className="text-[9px] text-slate-600 uppercase font-bold tracking-widest">April 24, 2026 | Shift B</span>
        </div>
      </header>

      {/* Ana Operasyon Paneli */}
      <main className="grid grid-cols-12 gap-4">
        
        {/* Sol Sütun: Durum ve Özetler */}
        <div className="col-span-12 lg:col-span-3 space-y-4">
          <div className="bg-green-500/5 border border-green-500/30 p-6 rounded-xl relative group">
            <div className="absolute top-2 right-2 flex gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
            </div>
            <p className="text-[10px] text-green-500/70 font-bold uppercase tracking-widest mb-1">Machine Status</p>
            <h2 className="text-4xl font-black text-green-400 tracking-tighter italic">RUNNING</h2>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-500">Speed</span>
                <span className="text-white font-mono font-bold">1250 mm/m</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[85%] h-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
              </div>
            </div>
          </div>

          <GlassPanel title="PV String Counts">
            <div className="space-y-3">
              {[
                { label: 'Produced', val: '2,080', color: 'text-white' },
                { label: 'Good', val: '2,030', color: 'text-blue-400' },
                { label: 'Rejected', val: '50', color: 'text-red-500' }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{item.label}</span>
                  <span className={`font-mono font-bold ${item.color}`}>{item.val}</span>
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel title="Reject Details">
             <div className="space-y-2 text-[10px]">
                <div className="flex justify-between bg-white/5 p-2 rounded">
                  <span className="text-slate-400">Ribbon B1 Low Level</span>
                  <span className="text-red-400 font-bold">123</span>
                </div>
                <div className="flex justify-between bg-white/5 p-2 rounded">
                  <span className="text-slate-400">Flux Sensor Error</span>
                  <span className="text-orange-400 font-bold">12</span>
                </div>
             </div>
          </GlassPanel>
        </div>

        {/* Orta Sütun: Ribbon Bank Matrix */}
        <div className="col-span-12 lg:col-span-6">
          <GlassPanel title="Ribbon Bank Matrix (16 Integrated Channels)">
            <div className="grid grid-cols-4 gap-3">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-3 rounded-lg group hover:border-blue-500/50 transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-black text-slate-500 group-hover:text-blue-400 transition-colors uppercase">R{i+1}</span>
                    <span className="text-[8px] bg-blue-500/10 text-blue-400 px-1 rounded border border-blue-500/20 font-mono">RB-{100+i}</span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-lg font-black text-white tracking-tighter">15,872</span>
                    <span className="text-[9px] text-slate-600 font-bold uppercase">mm</span>
                  </div>
                  {/* Segmentli LED Bar */}
                  <div className="flex gap-0.5 h-1.5">
                    {[...Array(10)].map((_, seg) => (
                      <div key={seg} className={`flex-1 rounded-sm ${seg < 7 ? 'bg-blue-500 shadow-[0_0_5px_#3b82f6]' : 'bg-slate-800'}`}></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* Sağ Sütun: Grafikler ve Flux */}
        <div className="col-span-12 lg:col-span-3 space-y-4">
          <GlassPanel title="Flux Consumption">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative w-12 h-16 bg-slate-800 rounded border border-white/10 overflow-hidden">
                <div className="absolute bottom-0 w-full h-3/4 bg-blue-600/40 animate-pulse"></div>
                <div className="absolute bottom-0 w-full h-[65%] bg-blue-500"></div>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Bottle ID: FLX-007</p>
                <p className="text-2xl font-black text-white tracking-tighter">189.6 ml</p>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel title="Ribbon Consumption (Shift)">
             <div className="h-40">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={prodData}>
                   <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#0f172a', border: '1px solid #334155'}} />
                   <Bar dataKey="v" fill="#f97316" radius={[2, 2, 0, 0]} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </GlassPanel>

          <GlassPanel title="Flux Usage (Real-time)">
             <div className="h-40">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={fluxHistory}>
                   <defs>
                     <linearGradient id="fluxGrad" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <Area type="monotone" dataKey="v" stroke="#3b82f6" strokeWidth={2} fill="url(#fluxGrad)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
          </GlassPanel>
        </div>

      </main>

      <footer className="mt-6 text-center">
        <span className="text-[9px] text-slate-700 font-bold uppercase tracking-[0.5em]">Tuba Poe Industrial Solutions © 2026</span>
      </footer>
    </div>
  );
}
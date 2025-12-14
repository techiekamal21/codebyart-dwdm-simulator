import React from 'react';
import { InternalSchematicType } from '../types';

interface InternalSchematicProps {
  type: InternalSchematicType;
}

export const InternalSchematic: React.FC<InternalSchematicProps> = ({ type }) => {
  if (type === 'NONE') return null;

  return (
    <div className="w-full h-64 bg-slate-950 rounded-lg border border-slate-800 relative overflow-hidden flex items-center justify-center p-4">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20" 
           style={{ backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      {type === 'EDFA' && <SchematicEDFA />}
      {type === 'ROADM' && <SchematicROADM />}
      {type === 'TRANSPONDER' && <SchematicTransponder />}
      {type === 'FIBER' && <SchematicFiber />}
      {type === 'RAMAN' && <SchematicRaman />}
      
      <div className="absolute bottom-2 right-2 text-[10px] text-slate-500 font-mono bg-slate-900/80 px-2 py-1 rounded">
        INTERNAL SIMULATION: {type}
      </div>
    </div>
  );
};

// --- Sub-Components for specific schematics ---

const SchematicEDFA = () => (
  <svg viewBox="0 0 400 200" className="w-full h-full">
    <defs>
      <linearGradient id="fiberGlow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2"/>
        <stop offset="50%" stopColor="#4ade80" stopOpacity="0.8"/>
        <stop offset="100%" stopColor="#22d3ee" stopOpacity="1"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    
    {/* Input Line */}
    <path d="M 20 100 L 100 100" stroke="#22d3ee" strokeWidth="3" markerEnd="url(#arrow)" />
    <text x="30" y="90" fill="#94a3b8" fontSize="10">Signal In</text>

    {/* Pump Laser */}
    <rect x="80" y="140" width="40" height="20" rx="4" fill="#ef4444" />
    <text x="85" y="175" fill="#ef4444" fontSize="10">980nm Pump</text>
    <path d="M 100 140 L 100 110" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" className="animate-pulse" />

    {/* WDM Coupler */}
    <rect x="90" y="90" width="20" height="20" fill="#475569" stroke="#94a3b8" />

    {/* Erbium Coil */}
    <path d="M 110 100 C 140 100, 140 60, 170 60 S 200 140, 230 140 S 260 100, 290 100" 
          stroke="url(#fiberGlow)" strokeWidth="4" fill="none" filter="url(#glow)" 
          className="animate-[pulse_3s_ease-in-out_infinite]" />
    <text x="180" y="50" fill="#4ade80" fontSize="10">Er3+ Ions</text>

    {/* Output */}
    <path d="M 290 100 L 380 100" stroke="#22d3ee" strokeWidth="5" />
    <text x="320" y="90" fill="#94a3b8" fontSize="10">Amplified Out</text>
    
    {/* OSC Filter representation */}
    <rect x="30" y="40" width="30" height="30" stroke="#f59e0b" fill="none" strokeDasharray="2 2" />
    <text x="25" y="30" fill="#f59e0b" fontSize="8">OSC Drop</text>
    <path d="M 50 100 L 50 70" stroke="#f59e0b" strokeWidth="1" />

  </svg>
);

const SchematicRaman = () => (
    <svg viewBox="0 0 400 200" className="w-full h-full">
      <defs>
        <filter id="ramanGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Fiber Line from Span */}
      <path d="M 20 100 L 300 100" stroke="#22d3ee" strokeWidth="2" strokeOpacity="0.5" />
      <text x="30" y="90" fill="#94a3b8" fontSize="10">Weak Signal In</text>
  
      {/* Backwards Pumping Animation */}
      <path d="M 300 100 L 20 100" stroke="#f59e0b" strokeWidth="4" strokeDasharray="10 5" opacity="0.4" className="animate-[shimmer_1s_infinite_reverse]">
          <animate attributeName="stroke-opacity" values="0.6;0" dur="2s" repeatCount="indefinite" />
      </path>
  
      {/* Raman Pump Unit */}
      <rect x="300" y="80" width="60" height="40" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
      <text x="305" y="105" fill="#f59e0b" fontSize="10" fontWeight="bold">Raman Unit</text>
  
      {/* High Power Pump Laser */}
      <rect x="310" y="140" width="40" height="20" rx="4" fill="#f59e0b" />
      <text x="290" y="175" fill="#f59e0b" fontSize="10">High Power Pump (1450nm)</text>
      
      {/* Injection Path */}
      <path d="M 330 140 L 330 120" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrow)" />
  
      {/* Amplified Zone in Fiber */}
      <ellipse cx="150" cy="100" rx="100" ry="10" fill="#22d3ee" opacity="0.2" filter="url(#ramanGlow)" />
      <text x="100" y="130" fill="#22d3ee" fontSize="10">Distributed Gain Zone</text>
  
      {/* Output */}
      <path d="M 360 100 L 400 100" stroke="#22d3ee" strokeWidth="4" />
      <text x="370" y="90" fill="#22d3ee" fontSize="10">To Pre-Amp</text>
  
    </svg>
  );

const SchematicROADM = () => (
  <svg viewBox="0 0 400 200" className="w-full h-full">
    {/* WSS Box */}
    <rect x="120" y="40" width="160" height="120" rx="8" fill="#1e293b" stroke="#64748b" />
    <text x="160" y="30" fill="#94a3b8" fontSize="12">Wavelength Selective Switch (WSS)</text>

    {/* Input Common */}
    <path d="M 20 100 L 120 100" stroke="#22d3ee" strokeWidth="4" />
    <text x="40" y="90" fill="#22d3ee" fontSize="10">Composite In</text>

    {/* Mirrors / Prisms inside */}
    <path d="M 140 100 L 180 80" stroke="#22d3ee" strokeWidth="2" />
    <path d="M 140 100 L 180 100" stroke="#a855f7" strokeWidth="2" />
    <path d="M 140 100 L 180 120" stroke="#f59e0b" strokeWidth="2" />

    {/* Micro Mirrors */}
    <rect x="180" y="70" width="10" height="20" fill="#cbd5e1" className="animate-[spin_4s_linear_infinite_reverse]" style={{transformBox: 'fill-box', transformOrigin: 'center'}} />
    <rect x="180" y="90" width="10" height="20" fill="#cbd5e1" />
    <rect x="180" y="110" width="10" height="20" fill="#cbd5e1" className="animate-[spin_5s_linear_infinite]" style={{transformBox: 'fill-box', transformOrigin: 'center'}} />

    {/* Outputs */}
    <path d="M 280 80 L 380 60" stroke="#22d3ee" strokeWidth="2" strokeDasharray="5 5" className="animate-[dash_1s_linear_infinite]" />
    <text x="320" y="55" fill="#22d3ee" fontSize="10">Drop 193.1</text>

    <path d="M 280 100 L 380 100" stroke="#a855f7" strokeWidth="2" />
    <text x="320" y="95" fill="#a855f7" fontSize="10">Express</text>

    <path d="M 280 120 L 380 140" stroke="#f59e0b" strokeWidth="2" />
    <text x="320" y="155" fill="#f59e0b" fontSize="10">Express</text>

    <style>{`@keyframes dash { to { stroke-dashoffset: -10; } }`}</style>
  </svg>
);

const SchematicTransponder = () => (
  <svg viewBox="0 0 400 200" className="w-full h-full">
    {/* Layout: Client -> Gearbox -> DSP -> Laser */}
    
    {/* Client Side */}
    <rect x="20" y="80" width="40" height="40" fill="#334155" rx="4" />
    <text x="20" y="70" fill="#94a3b8" fontSize="10">QSFP28</text>
    
    {/* Digital Stream */}
    <path d="M 60 100 L 120 100" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="2 2" />
    
    {/* DSP Engine */}
    <rect x="120" y="60" width="100" height="80" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
    <text x="145" y="90" fill="#22d3ee" fontSize="14" fontWeight="bold">DSP / FEC</text>
    <text x="135" y="110" fill="#64748b" fontSize="8">Chromatic Comp</text>
    <text x="135" y="120" fill="#64748b" fontSize="8">Soft Decision</text>
    
    {/* Grid visualization inside DSP */}
    <path d="M 190 70 L 210 70 M 190 80 L 210 80" stroke="#0ea5e9" strokeWidth="1" className="animate-pulse" />

    {/* Laser */}
    <circle cx="280" cy="140" r="15" fill="#ef4444" />
    <text x="260" y="170" fill="#ef4444" fontSize="10">Tunable Laser</text>
    <path d="M 280 125 L 280 100" stroke="#ef4444" strokeWidth="2" />

    {/* Modulator */}
    <rect x="260" y="80" width="40" height="40" fill="#475569" stroke="#94a3b8" />
    <text x="265" y="75" fill="#94a3b8" fontSize="10">IQ Mod</text>

    {/* Output */}
    <path d="M 300 100 L 380 100" stroke="#22d3ee" strokeWidth="3" />
    <text x="320" y="90" fill="#22d3ee" fontSize="10">DWDM Out</text>
  </svg>
);

const SchematicFiber = () => (
  <svg viewBox="0 0 400 200" className="w-full h-full">
     {/* Core */}
     <rect x="0" y="80" width="400" height="40" fill="#1e293b" />
     <path d="M 0 100 L 400 100" stroke="#334155" strokeWidth="1" strokeDasharray="10 5" />
     
     {/* Pulse Initial */}
     <path d="M 20 100 C 20 70, 40 70, 40 100" stroke="#22d3ee" strokeWidth="2" fill="none" />
     <text x="20" y="60" fill="#22d3ee" fontSize="10">Tx Pulse</text>

     {/* Pulse Broadening Animation */}
     <path d="M 180 100 C 170 80, 230 80, 220 100" stroke="#818cf8" strokeWidth="2" fill="none" opacity="0.8">
        <animate attributeName="d" values="M 180 100 C 170 80, 230 80, 220 100; M 340 100 C 310 90, 390 90, 380 100" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="1;0.2" dur="3s" repeatCount="indefinite" />
     </path>
     
     <text x="300" y="150" fill="#94a3b8" fontSize="10">Dispersion (Pulse Spreading)</text>
     <text x="300" y="165" fill="#94a3b8" fontSize="10">Attenuation (Power Drop)</text>
  </svg>
);
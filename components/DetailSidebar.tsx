import React, { useState } from 'react';
import { NodeData, SimulationParams, NodeTelemetry } from '../types';
import { InternalSchematic } from './InternalSchematic';
import { Settings, Gauge, ArrowRight, AlertTriangle, CheckCircle, BookOpen, Calculator, HardHat, Cpu, Sliders, Zap } from 'lucide-react';

interface DetailSidebarProps {
  node: NodeData | null;
  telemetry: NodeTelemetry | undefined;
  params: SimulationParams;
  setParams: (p: SimulationParams) => void;
}

export const DetailSidebar: React.FC<DetailSidebarProps> = ({ node, telemetry, params, setParams }) => {
  const [showInternal, setShowInternal] = useState(false);
  // Mobile tab state: 'details' (default) or 'controls'
  const [mobileTab, setMobileTab] = useState<'details' | 'controls'>('details');

  const handleParamChange = (key: keyof SimulationParams, value: any) => {
    setParams({ ...params, [key]: value });
  };

  return (
    <div className="w-full h-full bg-slate-900 flex flex-col md:flex-row overflow-hidden relative">
      
      {/* MOBILE TABS HEADER (Hidden on Desktop) */}
      <div className="md:hidden flex shrink-0 border-b border-slate-800 bg-slate-900 z-20">
        <button
           onClick={() => setMobileTab('details')}
           className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${mobileTab === 'details' ? 'text-cyan-400 border-b-2 border-cyan-400 bg-slate-800/50' : 'text-slate-500 hover:text-slate-300'}`}
        >
           <BookOpen size={14} /> Details
        </button>
        <button
           onClick={() => setMobileTab('controls')}
           className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${mobileTab === 'controls' ? 'text-cyan-400 border-b-2 border-cyan-400 bg-slate-800/50' : 'text-slate-500 hover:text-slate-300'}`}
        >
           <Sliders size={14} /> Settings
        </button>
      </div>

      {/* LEFT COLUMN: SIMULATION CONTROLS */}
      {/* Visible if desktop OR if mobile tab is 'controls' */}
      <div className={`
          w-full md:w-80 lg:w-80 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/50 flex-col
          ${mobileTab === 'controls' ? 'flex' : 'hidden md:flex'}
          h-full overflow-hidden
      `}>
        <div className="p-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-10 shrink-0">
            <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold flex items-center gap-2">
                <Settings size={14} /> Simulation Control
            </h3>
        </div>
        
        <div className="p-4 overflow-y-auto custom-scrollbar space-y-6 flex-1">
             {/* Band Selector */}
             <div>
               <label className="text-xs text-slate-400 mb-1.5 block">Frequency Band</label>
               <div className="grid grid-cols-2 gap-2">
                 <button 
                    onClick={() => handleParamChange('band', 'C-Band')}
                    className={`px-3 py-2 rounded text-xs font-medium border transition-all ${params.band === 'C-Band' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
                 >
                   C-Band
                 </button>
                 <button 
                    onClick={() => handleParamChange('band', 'L-Band')}
                    className={`px-3 py-2 rounded text-xs font-medium border transition-all ${params.band === 'L-Band' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
                 >
                   L-Band
                 </button>
               </div>
             </div>

             {/* Fiber Type Selector */}
             <div>
               <label className="text-xs text-slate-400 mb-1.5 block">Fiber Type</label>
               <select 
                  value={params.fiberType}
                  onChange={(e) => handleParamChange('fiberType', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
               >
                  <option value="G.652.D">G.652.D (Standard SMF)</option>
                  <option value="G.655">G.655 (NZ-DSF Low Dispersion)</option>
               </select>
               <p className="text-[10px] text-slate-500 mt-1">
                 {params.fiberType === 'G.652.D' ? 'Standard telecom fiber. High dispersion, mod attenuation.' : 'Non-Zero Dispersion Shifted. Low dispersion, slightly higher loss.'}
               </p>
             </div>

             {/* Channel Frequency Input */}
             <div>
               <div className="flex justify-between text-xs mb-1.5">
                 <label className="text-slate-400">Channel Frequency (THz)</label>
                 <span className="text-cyan-400 font-mono">{params.channelFrequency} THz</span>
               </div>
               <input
                 type="number"
                 step="0.05"
                 min={params.band === 'C-Band' ? "191.0" : "186.0"}
                 max={params.band === 'C-Band' ? "196.0" : "191.0"}
                 value={params.channelFrequency}
                 onChange={(e) => handleParamChange('channelFrequency', parseFloat(e.target.value))}
                 className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors font-mono"
               />
               <p className="text-[10px] text-slate-500 mt-1">
                 Range: {params.band === 'C-Band' ? '191.0 - 196.0' : '186.0 - 191.0'} THz
               </p>
             </div>

             {/* Span Distance Slider */}
             <div>
               <div className="flex justify-between text-xs mb-1.5">
                 <label className="text-slate-400">Span Distance</label>
                 <span className="text-cyan-400 font-mono">{params.spanDistance} km</span>
               </div>
               <input 
                 type="range" 
                 min="40" 
                 max="120" 
                 step="10"
                 value={params.spanDistance}
                 onChange={(e) => handleParamChange('spanDistance', parseInt(e.target.value))}
                 className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
               />
             </div>

             {/* Tx Power Slider */}
             <div>
               <div className="flex justify-between text-xs mb-1.5">
                 <label className="text-slate-400">Tx Launch Power</label>
                 <span className="text-cyan-400 font-mono">{params.txPower > 0 ? '+' : ''}{params.txPower} dBm</span>
               </div>
               <input 
                 type="range" 
                 min="-5" 
                 max="5" 
                 step="1"
                 value={params.txPower}
                 onChange={(e) => handleParamChange('txPower', parseInt(e.target.value))}
                 className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
               />
             </div>

             {/* Amplifier Gain Adjustment */}
             <div>
               <div className="flex justify-between text-xs mb-1.5">
                 <label className="text-slate-400 flex items-center gap-1"><Zap size={10}/> Amp Gain Offset</label>
                 <span className={`font-mono ${params.ampGain === 0 ? 'text-slate-400' : params.ampGain > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {params.ampGain > 0 ? '+' : ''}{params.ampGain} dB
                 </span>
               </div>
               <input 
                 type="range" 
                 min="-5" 
                 max="5" 
                 step="1"
                 value={params.ampGain}
                 onChange={(e) => handleParamChange('ampGain', parseInt(e.target.value))}
                 className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
               />
               <p className="text-[10px] text-slate-500 mt-1">
                 Simulates aging pumps (negative) or overdrive (positive).
               </p>
             </div>
        </div>
      </div>

      {/* RIGHT COLUMN: COMPONENT DETAILS */}
      {/* Visible if desktop OR if mobile tab is 'details' */}
      <div className={`
          flex-1 flex-col bg-slate-900
          ${mobileTab === 'details' ? 'flex' : 'hidden md:flex'}
          h-full overflow-hidden
      `}>
        
        {/* Header for Details Panel */}
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900 shrink-0">
            <div>
            <h2 className="text-base md:text-lg font-bold text-slate-100 flex items-center gap-2">
                {node ? node.name : 'Select a Component'}
            </h2>
            <p className="text-cyan-400 text-xs font-mono mt-0.5">
                {node ? node.shortName : 'To View Telemetry & Internal Schematics'}
            </p>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 pb-20 md:pb-6">
            {node && telemetry ? (
            <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-5xl mx-auto">
                
                {/* Status Card (Always top) */}
                <div className={`rounded-lg p-3 md:p-4 border ${
                    telemetry.status === 'CRITICAL' ? 'bg-red-900/20 border-red-500/50' : 
                    telemetry.status === 'WARNING' ? 'bg-amber-900/20 border-amber-500/50' : 
                    'bg-emerald-900/20 border-emerald-500/50'
                }`}>
                    <div className="flex items-start gap-3">
                        {telemetry.status === 'CRITICAL' ? <AlertTriangle className="text-red-400 mt-0.5" size={18} /> : 
                        telemetry.status === 'WARNING' ? <AlertTriangle className="text-amber-400 mt-0.5" size={18} /> : 
                        <CheckCircle className="text-emerald-400 mt-0.5" size={18} />}
                        <div>
                            <h4 className={`text-sm font-bold ${
                                telemetry.status === 'CRITICAL' ? 'text-red-400' : 
                                telemetry.status === 'WARNING' ? 'text-amber-400' : 
                                'text-emerald-400'
                            }`}>Signal Status: {telemetry.status}</h4>
                            <p className="text-xs text-slate-300 mt-1">{telemetry.message}</p>
                        </div>
                    </div>
                </div>

                {/* Grid: Telemetry + Internal View */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                    
                    {/* Telemetry Stats */}
                    <div>
                        <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3 flex items-center gap-2">
                            <Gauge size={14} /> Live Telemetry
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-slate-800 p-3 rounded border border-slate-700">
                            <p className="text-[10px] text-slate-400 mb-1">Input Power</p>
                            <p className="text-base md:text-lg font-mono text-white">{telemetry.inputPower} <span className="text-xs text-slate-500">dBm</span></p>
                            </div>
                            <div className="bg-slate-800 p-3 rounded border border-slate-700">
                            <p className="text-[10px] text-slate-400 mb-1">Output Power</p>
                            <p className="text-base md:text-lg font-mono text-cyan-300">{telemetry.outputPower} <span className="text-xs text-slate-500">dBm</span></p>
                            </div>
                            <div className="bg-slate-800 p-3 rounded border border-slate-700">
                            <p className="text-[10px] text-slate-400 mb-1">Dispersion</p>
                            <p className="text-base md:text-lg font-mono text-purple-300">{telemetry.accumulatedDispersion} <span className="text-xs text-slate-500">ps</span></p>
                            </div>
                            <div className="bg-slate-800 p-3 rounded border border-slate-700">
                            <p className="text-[10px] text-slate-400 mb-1">OSNR</p>
                            <p className="text-base md:text-lg font-mono text-amber-300">{telemetry.osnr} <span className="text-xs text-slate-500">dB</span></p>
                            </div>
                        </div>
                    </div>

                    {/* Internal Schematic */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                           <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold flex items-center gap-2">
                              <Cpu size={14} /> Internal View
                           </h3>
                           {node.internalSchematic !== 'NONE' && (
                              <button 
                                 onClick={() => setShowInternal(!showInternal)}
                                 className="text-[10px] text-cyan-400 hover:text-cyan-300 underline"
                              >
                                {showInternal ? 'Hide Schematic' : 'Show Schematic'}
                              </button>
                           )}
                        </div>

                        {node.internalSchematic !== 'NONE' ? (
                            <div className="bg-slate-800/40 rounded-lg p-1 border border-slate-700">
                                {showInternal ? (
                                    <div className="animate-in fade-in duration-300">
                                        <InternalSchematic type={node.internalSchematic} />
                                        <p className="text-[10px] text-slate-400 mt-2 p-2 bg-slate-900 rounded border border-slate-800">
                                            {node.educational.internalDetails}
                                        </p>
                                    </div>
                                ) : (
                                    <button 
                                      onClick={() => setShowInternal(true)}
                                      className="w-full h-32 flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded hover:bg-slate-800/60 transition-colors group"
                                    >
                                        <Cpu size={24} className="text-slate-600 group-hover:text-cyan-400 mb-2 transition-colors" />
                                        <span className="text-xs text-slate-500 group-hover:text-slate-300">Tap to load internal schematic</span>
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="h-full min-h-[100px] flex items-center justify-center bg-slate-800/20 border border-slate-800 rounded text-slate-600 text-xs italic">
                                No internal schematic available for this component.
                            </div>
                        )}
                    </div>
                </div>

                {/* Education Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                        <h3 className="text-[10px] uppercase tracking-wider text-cyan-500 font-bold mb-2 flex items-center gap-1">
                            <BookOpen size={12} /> Functionality
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">{node.educational.functionality}</p>
                    </div>

                    <div className="bg-slate-900 rounded-lg p-3 border-l-2 border-purple-500">
                        <h3 className="text-[10px] uppercase tracking-wider text-purple-400 font-bold mb-2 flex items-center gap-1">
                            <Calculator size={12} /> The Math
                        </h3>
                        <p className="font-mono text-xs text-purple-200">{node.educational.math}</p>
                    </div>

                    <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/30">
                        <h3 className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center gap-1">
                            <HardHat size={12} /> Real World
                        </h3>
                        <p className="text-xs text-slate-400 italic">"{node.educational.realWorld}"</p>
                    </div>
                </div>

                {/* Specs */}
                <div>
                    <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Technical Specs</h3>
                    <div className="bg-slate-800 p-3 rounded-lg grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {Object.entries(node.details).map(([key, value]) => (
                            <div key={key} className="flex flex-col">
                                <span className="text-[10px] text-slate-500 uppercase">{key}</span>
                                <span className="text-xs text-slate-200 font-medium">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4 min-h-[200px] opacity-60">
                    <ArrowRight className="mx-auto opacity-50 rotate-90 md:rotate-0" size={48} />
                    <p className="text-sm text-center px-4">Tap a component in the diagram above <br/> to view live signal telemetry.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
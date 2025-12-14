import React, { useRef, useEffect } from 'react';
import { NodeIcon } from './NodeIcon';
import { NodeData, SimulationParams, NodeTelemetry, NodeType } from '../types';

interface FlowPathProps {
  nodes: NodeData[];
  activeNodeId: string | null;
  onNodeSelect: (node: NodeData) => void;
  simulationActive: boolean;
  activeLayer: SimulationParams['activeLayer'];
  telemetryData?: NodeTelemetry[];
  flowType: 'STANDARD' | 'RAMAN';
}

export const FlowPath: React.FC<FlowPathProps> = ({ nodes, activeNodeId, onNodeSelect, simulationActive, activeLayer, telemetryData, flowType }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    if (activeNodeId && simulationActive && containerRef.current) {
      const activeElement = document.getElementById(`node-${activeNodeId}`);
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }
  }, [activeNodeId, simulationActive]);

  // Logic to highlight nodes based on Layer
  const isNodeInLayer = (node: NodeData) => {
      const id = parseInt(node.id);
      switch (activeLayer) {
          case 'OCH': return id >= 2 && id <= (nodes.length - 1); 
          case 'OMS': return id >= 3 && id <= (nodes.length - 2); 
          case 'OTS': return id >= 4 && id <= (nodes.length - 3); 
          case 'OSC': return (id >= 4 && id <= (nodes.length - 3)); 
          default: return true;
      }
  };

  const getLinkStatusColor = (nodeId: string) => {
      if (!telemetryData) return 'bg-slate-800';
      const telem = telemetryData.find(t => t.nodeId === nodeId);
      if (!telem) return 'bg-slate-800';

      if (telem.status === 'CRITICAL') return 'bg-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
      if (telem.status === 'WARNING') return 'bg-amber-500/50';
      return 'bg-slate-800';
  };

  return (
    <div className="w-full h-full overflow-x-auto overflow-y-hidden bg-slate-950 relative custom-scrollbar touch-pan-x flex items-center" ref={containerRef}>
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none min-w-[1200px] h-full" 
           style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      {/* Layer Label - Floating */}
      <div className="sticky left-4 top-4 z-30 bg-slate-900/90 border border-slate-700 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 backdrop-blur-sm w-max h-min">
          Layer View: <span className="text-white font-bold">{activeLayer}</span>
      </div>

      <div className="min-w-[1200px] px-8 md:px-16 flex items-center justify-start w-full relative h-64">
        
        {/* Layer Background Highlight Strip */}
        {activeLayer !== 'PHYSICAL' && (
             <div className="absolute top-1/2 -translate-y-1/2 h-32 bg-cyan-900/5 border-y border-cyan-500/10 z-0 transition-all duration-500 pointer-events-none"
                  style={{ 
                      left: '120px',
                      right: '120px',
                  }}
             >
                 <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-cyan-500/50 text-[10px] font-bold tracking-widest">{activeLayer} SECTION</div>
             </div>
        )}

        {/* Nodes and Links */}
        <div className="flex w-full items-center relative z-10">
            {nodes.map((node, index) => {
                const isActive = activeNodeId === node.id;
                const isPassed = activeNodeId && parseInt(activeNodeId) > parseInt(node.id);
                const inLayer = isNodeInLayer(node);
                const isLast = index === nodes.length - 1;
                const linkColor = getLinkStatusColor(node.id);
                
                // Identify Links:
                // 1. Entering a Raman Rx Pump (Counter-Prop)
                const nextNode = nodes[index + 1];
                const isRamanRxLink = nextNode && nextNode.type === NodeType.RAMAN_AMP && nextNode.name.includes('Rx');
                
                // 2. Leaving a Raman Tx Pump (Co-Prop)
                const isRamanTxLink = node.type === NodeType.RAMAN_AMP && node.name.includes('Tx');

                return (
                    <React.Fragment key={node.id}>
                        {/* Node Item */}
                        <div 
                            id={`node-${node.id}`}
                            className={`flex flex-col items-center group cursor-pointer transition-opacity duration-300 relative z-20 shrink-0 ${inLayer ? 'opacity-100' : 'opacity-30 blur-[1px]'}`}
                            onClick={() => onNodeSelect(node)}
                        >
                            {/* Circle */}
                            <div 
                                className={`
                                w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border-2 transition-all duration-300 shadow-lg relative bg-slate-900
                                ${isActive 
                                    ? 'border-cyan-400 scale-110 shadow-[0_0_20px_rgba(34,211,238,0.4)]' 
                                    : isPassed 
                                    ? 'border-indigo-500/50 text-indigo-300' 
                                    : 'border-slate-700 hover:border-slate-500 text-slate-500'
                                }
                                ${linkColor.includes('red') ? 'border-red-500' : ''}
                                `}
                            >
                                <NodeIcon iconName={node.icon} isActive={isActive} />
                                
                                {/* OSC Indicator Badge */}
                                {activeLayer === 'OSC' && (parseInt(node.id) >= 4 && parseInt(node.id) <= (nodes.length - 3)) && (
                                    <div className="absolute -bottom-2 bg-amber-500 text-black text-[8px] font-bold px-1 rounded">OSC</div>
                                )}
                            </div>

                            {/* Label */}
                            <div className={`absolute top-full mt-3 w-32 text-center transition-all duration-300 ${isActive ? 'opacity-100 transform translate-y-1' : 'opacity-60'}`}>
                                <p className={`text-[10px] md:text-xs font-bold ${isActive ? 'text-cyan-400' : linkColor.includes('red') ? 'text-red-400' : 'text-slate-300'}`}>{node.shortName}</p>
                            </div>
                        </div>

                        {/* Connecting Line Segment (to next node) */}
                        {!isLast && (
                            <div className="flex-1 h-1 mx-2 relative rounded-full overflow-hidden bg-slate-800/50">
                                {/* Base Health Color */}
                                <div className={`absolute inset-0 transition-colors duration-500 ${linkColor}`}></div>
                                
                                {/* RAMAN RX: Counter-Pump Visual Overlay */}
                                {isRamanRxLink && flowType === 'RAMAN' && (
                                    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                                        <div className="absolute inset-0 bg-gradient-to-l from-amber-500/60 via-transparent to-transparent animate-pulse" />
                                        <div className="absolute inset-0 flex items-center justify-end pr-4">
                                            <span className="text-[9px] font-bold text-amber-400 animate-[shimmer_1.5s_infinite_reverse] drop-shadow-md">
                                                {'<<< BACKWARD PUMP'}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* RAMAN TX: Co-Prop Pump Visual Overlay */}
                                {isRamanTxLink && flowType === 'RAMAN' && (
                                    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/60 via-transparent to-transparent animate-pulse" />
                                        <div className="absolute inset-0 flex items-center justify-start pl-4">
                                            <span className="text-[9px] font-bold text-amber-400 animate-[shimmer_1.5s_infinite] drop-shadow-md">
                                                {'FORWARD PUMP >>>'}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Active Simulation Pulse (Only if link is healthy) */}
                                {simulationActive && !linkColor.includes('red') && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-sm animate-pulse-travel"
                                         style={{ 
                                             opacity: isPassed || isActive ? 1 : 0.1,
                                             animation: 'shimmer 1.5s infinite linear' 
                                         }}
                                    ></div>
                                )}
                            </div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>

        {/* Bi-Directional Return Path Visual - ONLY FOR RAMAN HYBRID */}
        {flowType === 'RAMAN' && (
            <div className="absolute bottom-10 left-32 right-32 h-2 z-0 flex items-center opacity-40 pointer-events-none animate-in fade-in duration-700">
                 {/* Dashed Line */}
                 <div className="w-full h-px border-b border-dashed border-slate-500 relative overflow-hidden">
                    {/* Return Traffic Animation (Right to Left) */}
                    {simulationActive && (
                      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-indigo-400 to-transparent w-full h-full animate-[shimmer_2s_infinite_reverse] opacity-50"></div>
                    )}
                 </div>
                 <div className="absolute -right-12 text-[10px] text-slate-500 font-mono tracking-widest uppercase rotate-180" style={{writingMode: 'vertical-rl'}}>
                     Rx
                 </div>
                 <div className="absolute -left-12 text-[10px] text-slate-500 font-mono tracking-widest uppercase rotate-180" style={{writingMode: 'vertical-rl'}}>
                     Tx
                 </div>
                 <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 text-[9px] text-slate-600 font-mono uppercase tracking-widest">
                    Westbound Traffic (Bi-Directional)
                 </div>
            </div>
        )}

      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};
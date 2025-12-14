import React, { useState, useEffect, useMemo } from 'react';
import { FlowPath } from './components/FlowPath';
import { DetailSidebar } from './components/DetailSidebar';
import { NODES, RAMAN_NODES } from './constants';
import { NodeData, SimulationParams } from './types';
import { calculateTelemetry } from './utils/physics';
import { Play, Pause, RotateCcw, Zap, Activity, Layers, Instagram, Github, GitBranch } from 'lucide-react';

const App: React.FC = () => {
  // Simulation Parameters State
  const [simParams, setSimParams] = useState<SimulationParams>({
    flowType: 'STANDARD',
    band: 'C-Band',
    channelFrequency: 193.1, 
    spanDistance: 80, 
    txPower: 0,
    activeLayer: 'PHYSICAL',
    fiberType: 'G.652.D',
    ampGain: 0
  });

  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(-1);

  // Determine which Node Set to use
  const activeNodeList = useMemo(() => {
     return simParams.flowType === 'RAMAN' ? RAMAN_NODES : NODES;
  }, [simParams.flowType]);

  const simulationSpeed = 12000; // ms per step (increased to 12s)

  // Calculate Real-time Telemetry
  const telemetryData = useMemo(() => calculateTelemetry(simParams, activeNodeList), [simParams, activeNodeList]);

  const handleNodeSelect = (node: NodeData) => {
    setSelectedNode(node);
  };

  const toggleSimulation = () => {
    if (!isSimulationRunning) {
      if (activeNodeIndex >= activeNodeList.length - 1) {
        setActiveNodeIndex(-1);
      }
      setIsSimulationRunning(true);
    } else {
      setIsSimulationRunning(false);
    }
  };

  const resetSimulation = () => {
    setIsSimulationRunning(false);
    setActiveNodeIndex(-1);
    setSelectedNode(null);
  };

  // Flow Toggle Handler
  const toggleFlowType = () => {
    resetSimulation();
    setSimParams(prev => ({
      ...prev,
      flowType: prev.flowType === 'STANDARD' ? 'RAMAN' : 'STANDARD',
      spanDistance: prev.flowType === 'STANDARD' ? 120 : 80 // Default to longer span for Raman
    }));
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSimulationRunning) {
      interval = setInterval(() => {
        setActiveNodeIndex(prev => {
          const next = prev + 1;
          if (next >= activeNodeList.length) {
            setIsSimulationRunning(false); 
            return prev;
          }
          const nextNode = activeNodeList[next];
          setSelectedNode(nextNode);
          return next;
        });
      }, simulationSpeed);
    }
    return () => clearInterval(interval);
  }, [isSimulationRunning, activeNodeList, simulationSpeed]);

  const activeNodeId = activeNodeIndex >= 0 ? activeNodeList[activeNodeIndex].id : null;

  const currentTelemetry = selectedNode 
    ? telemetryData.find(t => t.nodeId === selectedNode.id) 
    : undefined;

  const toggleLayer = () => {
      const layers: SimulationParams['activeLayer'][] = ['PHYSICAL', 'OCH', 'OMS', 'OTS', 'OSC'];
      const currentIndex = layers.indexOf(simParams.activeLayer);
      const nextIndex = (currentIndex + 1) % layers.length;
      setSimParams(prev => ({ ...prev, activeLayer: layers[nextIndex] }));
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-white overflow-hidden font-sans">
      
      {/* --- HEADER --- */}
      <header className="h-14 md:h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur flex items-center justify-between px-3 md:px-6 z-20 shrink-0">
          <div className="flex items-center gap-3">
            <img 
               src="https://codebyart.com/wp-content/uploads/2025/10/cropped-CodeByArt-.png" 
               alt="CodeByArt" 
               className="h-8 md:h-10 w-auto object-contain"
            />
            <div className="flex flex-col">
              <h1 className="font-bold text-base md:text-lg tracking-tight leading-tight text-white">DWDM Simulator</h1>
              <span className="text-[10px] md:text-xs text-slate-500 font-mono hidden sm:block">SIGNAL FLOW VISUALIZER</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Flow Type Toggle */}
            <button 
                onClick={toggleFlowType}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] md:text-xs font-mono transition-all border ${
                    simParams.flowType === 'RAMAN' 
                    ? 'bg-amber-900/20 border-amber-500/50 text-amber-300 hover:bg-amber-900/40' 
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
                title="Switch Signal Flow Topology"
            >
                <GitBranch size={14} />
                <span className="hidden sm:inline">{simParams.flowType === 'RAMAN' ? 'RAMAN HYBRID' : 'STANDARD DWDM'}</span>
            </button>

            {/* Layer Toggle Button */}
            <button 
                onClick={toggleLayer}
                className="flex items-center gap-2 px-2 md:px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-md text-[10px] md:text-xs font-mono text-slate-300 transition-colors border border-slate-700"
                title="Switch Optical Layer View"
            >
                <Layers size={14} className="text-purple-400" />
                <span className="hidden sm:inline">{simParams.activeLayer}</span>
            </button>

            <div className="flex items-center gap-1 md:gap-2 bg-slate-800 rounded-lg p-1">
              <button 
                onClick={toggleSimulation}
                className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  isSimulationRunning 
                    ? 'bg-amber-500/20 text-amber-400' 
                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/20'
                }`}
              >
                {isSimulationRunning ? <Pause size={14} /> : <Play size={14} />}
                <span className="hidden sm:inline">{isSimulationRunning ? 'Pause' : 'Start'}</span>
              </button>
              
              <button 
                onClick={resetSimulation}
                className="p-1.5 md:p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors"
                title="Reset"
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>
      </header>

      {/* --- MAIN CONTENT (SPLIT VIEW) --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
         
         {/* TOP HALF: SIMULATION FLOW 
             Mobile: Fixed ~40% height to ensure graph is usable
             Desktop: Flex grow 
         */}
         <div className="h-[40vh] md:h-auto md:flex-[0.55] relative bg-slate-950 border-b border-slate-800 shadow-lg z-10 shrink-0">
             
             {/* Start Overlay */}
             {!isSimulationRunning && activeNodeIndex === -1 && (
                <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm transition-all animate-in fade-in duration-500">
                  <button 
                    onClick={toggleSimulation}
                    className="group relative flex flex-col items-center justify-center gap-4 bg-slate-900/90 border border-slate-700 p-6 rounded-2xl shadow-2xl hover:scale-105 hover:border-cyan-500 transition-all duration-300 w-48 h-48"
                  >
                    <div className="absolute inset-0 bg-cyan-500/5 rounded-2xl group-hover:bg-cyan-500/10 transition-colors"></div>
                    <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-2 group-hover:bg-cyan-500 text-cyan-400 group-hover:text-white transition-all shadow-[0_0_30px_rgba(34,211,238,0.2)]">
                       <Play size={32} className="ml-1" fill="currentColor" />
                    </div>
                    <div className="text-center z-10">
                      <h2 className="text-lg font-bold text-white mb-1">Start</h2>
                      <p className="text-xs text-slate-400">Trace {simParams.flowType === 'RAMAN' ? 'Raman' : 'DWDM'} Flow</p>
                    </div>
                  </button>
                </div>
              )}

             {/* Dynamic FlowPath Key to force re-render on flow change */}
             <FlowPath 
                key={simParams.flowType} 
                nodes={activeNodeList}
                activeNodeId={activeNodeId} 
                onNodeSelect={handleNodeSelect}
                simulationActive={isSimulationRunning}
                activeLayer={simParams.activeLayer}
                telemetryData={telemetryData}
                flowType={simParams.flowType}
             />
         </div>

         {/* BOTTOM HALF: DETAILS PANEL 
             Mobile: Takes remaining space with tabs
             Desktop: Takes ~45% space
         */}
         <div className="flex-1 md:flex-[0.45] bg-slate-900 relative overflow-hidden">
             <DetailSidebar 
                node={selectedNode} 
                telemetry={currentTelemetry}
                params={simParams}
                setParams={setSimParams}
             />
         </div>
      </div>

      {/* --- FOOTER / CREDITS --- */}
      <footer className="h-8 bg-slate-950 border-t border-slate-800 flex items-center justify-between px-4 text-[10px] text-slate-500 z-20 shrink-0">
          <div className="flex items-center gap-2 md:gap-4 overflow-hidden">
             <span className="flex items-center gap-1 shrink-0">
                <span className={`w-1.5 h-1.5 rounded-full ${isSimulationRunning ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`}></span>
                <span className="hidden xs:inline">{isSimulationRunning ? 'ACTIVE' : 'READY'}</span>
             </span>
             <span className="text-slate-700 hidden xs:inline">|</span>
             <span className="flex items-center gap-1 shrink-0">
                 <Activity size={10} />
                 {simParams.band}
             </span>
             <span className="text-slate-700 hidden xs:inline">|</span>
             <span className="flex items-center gap-1 shrink-0 text-slate-400">
                 <GitBranch size={10} />
                 {simParams.flowType}
             </span>
          </div>

          <div className="flex items-center gap-3">
              <span className="hidden sm:inline">Designed by</span>
              <a href="https://instagram.com/techiekamal" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                  <Instagram size={10} />
                  techiekamal
              </a>
              <span className="text-slate-700">|</span>
              <a href="https://github.com/techiekamal21" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                  <Github size={10} />
                  techiekamal21
              </a>
          </div>
      </footer>
    </div>
  );
};

export default App;
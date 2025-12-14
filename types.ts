
export enum NodeType {
    CLIENT_TX = 'CLIENT_TX',
    TRANSPONDER_TX = 'TRANSPONDER_TX',
    MUX = 'MUX', // Passive Filter
    ROADM = 'ROADM', // Active Switching Node
    BOOSTER_AMP = 'BOOSTER_AMP',
    FIBER_SPAN = 'FIBER_SPAN',
    INLINE_AMP = 'INLINE_AMP',
    PRE_AMP = 'PRE_AMP',
    RAMAN_AMP = 'RAMAN_AMP', 
    DEMUX = 'DEMUX', // Passive Filter
    TRANSPONDER_RX = 'TRANSPONDER_RX',
    CLIENT_RX = 'CLIENT_RX'
}

export type InternalSchematicType = 'EDFA' | 'ROADM' | 'TRANSPONDER' | 'FIBER' | 'RAMAN' | 'NONE';

export interface NodePhysicsSpecs {
    insertionLoss?: number; // dB
    gain?: number; // dB (for amps)
    noiseFigure?: number; // dB (for amps)
    attenuationPerKm?: number; // dB/km (for fiber)
    dispersionPerKm?: number; // ps/nm/km (for fiber)
}

export interface NodeEducationalInfo {
    functionality: string;
    math: string;
    realWorld: string;
    internalDetails?: string; // Description for the internal view
}

export interface NodeData {
    id: string;
    type: NodeType;
    name: string;
    shortName: string;
    description: string;
    details: Record<string, string>;
    specs: NodePhysicsSpecs;
    educational: NodeEducationalInfo;
    icon: string;
    x: number;
    internalSchematic: InternalSchematicType;
}

export interface SimulationParams {
    flowType: 'STANDARD' | 'RAMAN'; // Flow Selection
    band: 'C-Band' | 'L-Band';
    channelFrequency: number; // THz
    spanDistance: number; // km
    txPower: number; // dBm
    activeLayer: 'PHYSICAL' | 'OCH' | 'OMS' | 'OTS' | 'OSC'; // Optical Layers
    fiberType: 'G.652.D' | 'G.655'; // Fiber Type
    ampGain: number; // Global Gain Adjustment (dB)
}

export interface NodeTelemetry {
    nodeId: string;
    inputPower: number; // dBm
    outputPower: number; // dBm
    accumulatedDispersion: number; // ps/nm
    osnr: number; // dB
    status: 'OPTIMAL' | 'WARNING' | 'CRITICAL';
    message: string;
}

import { NodeData, NodeType } from './types';

// Standard DWDM Flow (EDFA based)
export const NODES: NodeData[] = [
    {
        id: '1',
        type: NodeType.CLIENT_TX,
        name: 'Client Router',
        shortName: 'Router',
        description: 'Source of the 100G/400G Ethernet frame.',
        details: {
            'Interface': 'QSFP28 / QSFP-DD',
            'Wavelength': '1310nm (Grey)',
            'Reach': 'LR4 (10km)'
        },
        specs: { insertionLoss: 0 },
        educational: {
            functionality: "Encapsulates IP packets into Ethernet frames. Uses uncooled lasers for short-reach transmission.",
            math: "Launch Power ~ -2 dBm.",
            realWorld: "Connected via yellow SMF patch cords to the Transponder client port."
        },
        icon: 'router',
        x: 0,
        internalSchematic: 'NONE'
    },
    {
        id: '2',
        type: NodeType.TRANSPONDER_TX,
        name: 'Transponder Line Card',
        shortName: 'Transponder',
        description: 'Maps client signals into an OTN container and modulates onto a DWDM carrier.',
        details: {
            'Line Rate': '200G/400G',
            'Modulation': '16QAM / QPSK',
            'FEC': 'Soft-Decision (SD-FEC)'
        },
        specs: { insertionLoss: 0 },
        educational: {
            functionality: "O-E-O Conversion: Optical (Grey) -> Electrical (DSP/FEC) -> Optical (Coherent DWDM). Start of the OCh (Optical Channel).",
            math: "Shannon Limit: C = B * log2(1 + S/N). Coherent modulation maximizes bits per symbol.",
            realWorld: "Modern cards are 'Sliceable', meaning one card can output multiple wavelengths.",
            internalDetails: "Internal View shows the Client-side Rx, the DSP/FEC engine processing the digital stream, and the Coherent Tunable Laser Tx."
        },
        icon: 'cpu',
        x: 10,
        internalSchematic: 'TRANSPONDER'
    },
    {
        id: '3',
        type: NodeType.ROADM,
        name: 'ROADM Ingress (Add)',
        shortName: 'ROADM Add',
        description: 'Reconfigurable Optical Add-Drop Multiplexer. Steers wavelength onto the line.',
        details: {
            'Tech': 'WSS (Wavelength Selective Switch)',
            'Degree': '4-Degree',
            'Insertion Loss': '15dB (Internal)'
        },
        specs: { insertionLoss: 6 }, // Effective loss seen by signal path
        educational: {
            functionality: "The 'Traffic Cop' of the network. Uses mirrors to steer light. Adds the transponder signal to the OMS (Optical Multiplex Section).",
            math: "P_out = P_in - Loss_WSS.",
            realWorld: "Allows remote provisioning of wavelengths without visiting the site.",
            internalDetails: "Simulation of Wavelength Selective Switch (WSS) steering colored channels using micro-mirrors."
        },
        icon: 'merge',
        x: 20,
        internalSchematic: 'ROADM'
    },
    {
        id: '4',
        type: NodeType.BOOSTER_AMP,
        name: 'Booster Amplifier',
        shortName: 'Booster',
        description: 'High-power launch amplifier. Overcomes ROADM loss and launches into fiber.',
        details: {
            'Mode': 'Constant Power',
            'Sat Power': '+23dBm',
            'Tilt': 'Automatic'
        },
        specs: { gain: 18, noiseFigure: 5.5 },
        educational: {
            functionality: "Amplifies the composite signal to overcome the loss of the following fiber span. Ensures Gain Flatness across all channels.",
            math: "Gain = P_out - P_in. Operates in Saturation to maintain per-channel power stability.",
            realWorld: "Includes 'Safety Shutoff' (ALS) - if the fiber is cut, the high-power laser turns off to prevent eye injury.",
            internalDetails: "Diagram showing Pump Lasers exciting Erbium ions to amplify the passing signal."
        },
        icon: 'triangle-right',
        x: 30,
        internalSchematic: 'EDFA'
    },
    {
        id: '5',
        type: NodeType.FIBER_SPAN,
        name: 'Fiber Span 1 (80km)',
        shortName: 'Span 1',
        description: '80km Single Mode Fiber (G.652).',
        details: {
            'Length': '80 km',
            'Loss/km': '0.22 dB',
            'Total Loss': '17.6 dB'
        },
        specs: { attenuationPerKm: 0.22, dispersionPerKm: 17 },
        educational: {
            functionality: "The physical medium transporting the light. Part of a fiber pair (East/West).",
            math: "Loss = 0.22 * 80 = 17.6dB. Chromatic Dispersion = 17 * 80 = 1360ps/nm.",
            realWorld: "Buried underground or aerial. Subject to macro-bends and splice losses.",
            internalDetails: "Visualization of light pulse broadening due to Dispersion."
        },
        icon: 'activity',
        x: 40,
        internalSchematic: 'FIBER'
    },
    {
        id: '6',
        type: NodeType.ROADM,
        name: 'Intermediate ROADM Site',
        shortName: 'ROADM Pass',
        description: 'Mid-stage switching node. Pass-through configuration.',
        details: {
            'Function': 'Express / Optical Pass-Through',
            'Components': 'Pre-Amp + WSS + Booster',
            'OSC': 'Process & Forward'
        },
        specs: { gain: 17.6, noiseFigure: 6.0 }, // Simulating Net Gain of the site (Amps compensating for WSS + Span)
        educational: {
            functionality: "A 'Glass-Through' site. The signal is amplified, passed through a WSS (allowing potential add/drop), and amplified again.",
            math: "Net Gain ~ Span Loss. The WSS adds flexibility to drop channels here if needed.",
            realWorld: "Allows the network to mesh. Wavelengths can be redirected to other spurs.",
            internalDetails: "WSS configured in Express mode passing light through."
        },
        icon: 'git-pull-request', // Visual distinction
        x: 50,
        internalSchematic: 'ROADM'
    },
    {
        id: '7',
        type: NodeType.FIBER_SPAN,
        name: 'Fiber Span 2 (80km)',
        shortName: 'Span 2',
        description: 'Second 80km segment continuing to the receiver.',
        details: {
            'Length': '80 km',
            'Type': 'SMF-28',
            'PMD': '0.1 ps/sqrt(km)'
        },
        specs: { attenuationPerKm: 0.22, dispersionPerKm: 17 },
        educational: {
            functionality: "Transport towards the destination ROADM. Signals are now weaker and have more noise (ASE).",
            math: "Accumulated noise from previous amps reduces OSNR.",
            realWorld: "Often shares a conduit with the Westbound fiber."
        },
        icon: 'activity',
        x: 60,
        internalSchematic: 'FIBER'
    },
    {
        id: '8',
        type: NodeType.PRE_AMP,
        name: 'Pre-Amplifier (Ingress)',
        shortName: 'Pre-Amp',
        description: 'Low-noise input amplifier. Conditions signal for Demux.',
        details: {
            'Mode': 'Constant Gain',
            'Noise Fig': '< 4.5dB',
            'VOA': 'Integrated'
        },
        specs: { gain: 20, noiseFigure: 4.5 },
        educational: {
            functionality: "Amps up the weak incoming signal. Critical for maintaining OSNR before the losses of the ROADM Demux.",
            math: "Uses VOA (Variable Optical Attenuator) to prevent saturating the receiver.",
            realWorld: "Optimized for Low Noise Figure (NF) rather than high output power.",
            internalDetails: "Similar to Booster but optimized for low input power."
        },
        icon: 'triangle-right',
        x: 70,
        internalSchematic: 'EDFA'
    },
    {
        id: '9',
        type: NodeType.ROADM,
        name: 'ROADM Egress (Drop)',
        shortName: 'ROADM Drop',
        description: 'Selects the specific wavelength to drop to the local terminal.',
        details: {
            'Tech': 'WSS',
            'Selectivity': '50GHz',
            'Isolation': '35dB'
        },
        specs: { insertionLoss: 6.0 },
        educational: {
            functionality: "Splits the DWDM beam. The 'Drop' port sends the specific color to the Transponder.",
            math: "Crosstalk rejection is key here.",
            realWorld: "This is the 'Eastbound' Rx port of the destination OLT.",
            internalDetails: "WSS separating the composite beam into individual drops."
        },
        icon: 'split',
        x: 80,
        internalSchematic: 'ROADM'
    },
    {
        id: '10',
        type: NodeType.MUX,
        name: 'Local Drop Mux/Filter',
        shortName: 'Drop Filter',
        description: 'Final passive filter stage for the Transponder.',
        details: {
            'Type': 'Passive AWG',
            'Loss': '3dB',
            'Color': 'Red/Blue'
        },
        specs: { insertionLoss: 3 },
        educational: {
            functionality: "Passive grating that filters the exact channel for the Rx port.",
            math: "Adds ~3dB insertion loss.",
            realWorld: "Often a cassette module in the rack.",
            internalDetails: "Passive grating separating light."
        },
        icon: 'split', 
        x: 90,
        internalSchematic: 'NONE'
    },
    {
        id: '11',
        type: NodeType.TRANSPONDER_RX,
        name: 'Transponder (Receiver)',
        shortName: 'Rx',
        description: 'Coherent Receiver correcting signal distortions.',
        details: {
            'Tech': 'Coherent DSP',
            'LO': 'Tunable',
            'CD Comp': '25000ps/nm'
        },
        specs: { insertionLoss: 0 },
        educational: {
            functionality: "Mixes signal with Local Oscillator. DSP compensates for Dispersion (CD) and Polarization (PMD).",
            math: "BER (Bit Error Rate) is calculated here.",
            realWorld: "The 'Brain' of the system. Can recover signals buried in noise.",
            internalDetails: "DSP Engine visualization removing noise and aligning constellation points."
        },
        icon: 'cpu',
        x: 100,
        internalSchematic: 'TRANSPONDER'
    },
    {
        id: '12',
        type: NodeType.CLIENT_RX,
        name: 'Client Router',
        shortName: 'Router',
        description: 'Destination Equipment.',
        details: { 'Protocol': 'Ethernet' },
        specs: { insertionLoss: 0 },
        educational: {
            functionality: "Receives clean Ethernet frame.",
            math: "Throughput analysis.",
            realWorld: "Handoff to customer."
        },
        icon: 'router',
        x: 110,
        internalSchematic: 'NONE'
    }
];

// Raman Hybrid Flow
export const RAMAN_NODES: NodeData[] = [
    {
        id: '1',
        type: NodeType.CLIENT_TX,
        name: 'Client Router',
        shortName: 'Router',
        description: 'Traffic Source',
        details: { 'Interface': 'QSFP-DD', 'Rate': '400GE' },
        specs: { insertionLoss: 0 },
        educational: { functionality: "Generates IP Traffic.", math: "", realWorld: "" },
        icon: 'router',
        x: 0,
        internalSchematic: 'NONE'
    },
    {
        id: '2',
        type: NodeType.TRANSPONDER_TX,
        name: 'Transponder Line Card',
        shortName: 'Transponder',
        description: 'Converts to DWDM.',
        details: { 'Modulation': '16QAM', 'Baud': '64GBd' },
        specs: { insertionLoss: 0 },
        educational: { functionality: "Generates Optical Carrier.", math: "", realWorld: "", internalDetails: "Laser modulation" },
        icon: 'cpu',
        x: 10,
        internalSchematic: 'TRANSPONDER'
    },
    {
        id: '3',
        type: NodeType.ROADM,
        name: 'ROADM Ingress (Add)',
        shortName: 'ROADM Add',
        description: 'Aggregates signals for the Raman Link.',
        details: { 'Tech': 'WSS', 'Loss': '5dB' },
        specs: { insertionLoss: 5 },
        educational: {
            functionality: "Multiplexes the transponder wavelength onto the fiber system.",
            math: "Insertion Loss ~5dB.",
            realWorld: "Essential for DWDM to combine 96+ channels.",
            internalDetails: "WSS Multiplexing"
        },
        icon: 'merge',
        x: 20,
        internalSchematic: 'ROADM'
    },
    {
        id: '4',
        type: NodeType.BOOSTER_AMP,
        name: 'High Power Booster',
        shortName: 'Booster',
        description: 'High power launch amplifier (>20dBm).',
        details: { 
            'Output': '+23dBm', 
            'Gain': '20dB',
            'Safety': 'Class 1M Laser' 
        },
        specs: { gain: 20, noiseFigure: 5.5 },
        educational: { 
            functionality: "High power launch required for long spans (120km).", 
            math: "Higher output power increases Non-Linear effects (SPM/XPM).", 
            realWorld: "Often includes safety shutdown (ALS) to prevent eye damage if fiber is cut.", 
            internalDetails: "EDFA Schematic" 
        },
        icon: 'triangle-right',
        x: 30,
        internalSchematic: 'EDFA'
    },
    {
        id: '5',
        type: NodeType.RAMAN_AMP,
        name: 'Raman Pump Unit (Tx Side)',
        shortName: 'Raman Tx',
        description: 'Co-propagating Raman Pump. Injects energy forward into span.',
        details: {
            'Pump WL': '1450nm',
            'Direction': 'Co-Prop',
            'Power': '300mW'
        },
        specs: { gain: 2, noiseFigure: -1 }, // Low gain for co-prop, mainly noise improvement
        educational: {
            functionality: "Injects pump light in the same direction as signal. Helps maintain OSNR at the start of span.",
            math: "Co-pumping adds less gain than counter-pumping but reduces non-linearities.",
            realWorld: "Critical for ultra-long haul links to maximize distance.",
            internalDetails: "Shows Forward-propagating pump laser."
        },
        icon: 'zap',
        x: 40,
        internalSchematic: 'RAMAN'
    },
    {
        id: '6',
        type: NodeType.FIBER_SPAN,
        name: 'Long Haul Fiber Span (120km)',
        shortName: 'Span (120km)',
        description: '120km G.652 Fiber Span. Raman Amplification Medium.',
        details: { 'Distance': '120km', 'Type': 'G.652', 'Loss': '26dB' },
        specs: { attenuationPerKm: 0.22, dispersionPerKm: 17 },
        educational: {
            functionality: "The transport medium. Sandwiched between two Raman pumps.",
            math: "Loss ~ 26dB. Gain provided from both ends.",
            realWorld: "Dual-Pump Raman configuration for maximum reach.",
            internalDetails: "Light pulse traversing long distance"
        },
        icon: 'activity',
        x: 55,
        internalSchematic: 'FIBER'
    },
    {
        id: '7',
        type: NodeType.RAMAN_AMP,
        name: 'Raman Pump Unit (Rx Side)',
        shortName: 'Raman Rx',
        description: 'Counter-propagating Raman Pump. Injects energy backwards.',
        details: {
            'Pump WL': '1450nm',
            'Direction': 'Counter-Prop',
            'Power': '500mW'
        },
        specs: { gain: 10, noiseFigure: -1 }, 
        educational: {
            functionality: "Injects pump light backwards. Provides the majority of the Raman gain.",
            math: "Distributed Gain Profile maxes near this end.",
            realWorld: "Completes the Raman===Span===Raman topology.",
            internalDetails: "Shows Counter-propagating pump laser."
        },
        icon: 'zap',
        x: 70,
        internalSchematic: 'RAMAN'
    },
    {
        id: '8',
        type: NodeType.PRE_AMP,
        name: 'Hybrid Pre-Amp (EDFA)',
        shortName: 'Pre-Amp',
        description: 'Standard EDFA working in tandem with Raman.',
        details: { 'Type': 'EDFA', 'Role': 'Final Stage', 'Gain': 'Variable' },
        specs: { gain: 15, noiseFigure: 4.5 },
        educational: {
            functionality: "Provides the remaining gain needed after the Raman stage.",
            math: "Hybrid Gain = Raman(Tx) + Raman(Rx) + EDFA Gain.",
            realWorld: "Raman + EDFA is called a Hybrid Amplifier.",
            internalDetails: "Standard EDFA schematic"
        },
        icon: 'triangle-right',
        x: 80,
        internalSchematic: 'EDFA'
    },
    {
        id: '9',
        type: NodeType.ROADM,
        name: 'ROADM Egress (Drop)',
        shortName: 'ROADM Drop',
        description: 'Separates the wavelength for the receiver.',
        details: { 'Tech': 'WSS', 'Loss': '5dB' },
        specs: { insertionLoss: 4.5 },
        educational: {
            functionality: "Selects the specific wavelength from the multiplexed signal.",
            math: "Passive Loss ~4-5dB.",
            realWorld: "Filters out all other channels, passing only the target lambda to the Rx.",
            internalDetails: "WSS Demultiplexing"
        },
        icon: 'split',
        x: 90,
        internalSchematic: 'ROADM'
    },
    {
        id: '10',
        type: NodeType.MUX,
        name: 'Local Drop Mux/Filter',
        shortName: 'Drop Filter',
        description: 'Passive filter separating the channel for the transponder.',
        details: {
            'Type': 'AWG / Filter',
            'Channels': '40/96',
            'Loss': '3dB'
        },
        specs: { insertionLoss: 3 },
        educational: {
            functionality: "Final stage of optical filtering. Separates the specific wavelength from the drop group to the individual transponder port.",
            math: "Insertion Loss adds to total link loss budget.",
            realWorld: "Often a passive unit connected to the ROADM via MPO cables.",
            internalDetails: "Passive grating separating light."
        },
        icon: 'split',
        x: 100,
        internalSchematic: 'NONE'
    },
    {
        id: '11',
        type: NodeType.TRANSPONDER_RX,
        name: 'Transponder (Receiver)',
        shortName: 'Rx',
        description: 'Detects the signal.',
        details: { 'Sensitivity': '-30dBm' },
        specs: { insertionLoss: 0 },
        educational: { functionality: "Recovers data.", math: "", realWorld: "", internalDetails: "DSP Recovery" },
        icon: 'cpu',
        x: 110,
        internalSchematic: 'TRANSPONDER'
    },
    {
        id: '12',
        type: NodeType.CLIENT_RX,
        name: 'Client Router',
        shortName: 'Router',
        description: 'Destination.',
        details: { 'Status': 'Link Up' },
        specs: { insertionLoss: 0 },
        educational: { functionality: "End of flow.", math: "", realWorld: "" },
        icon: 'router',
        x: 120,
        internalSchematic: 'NONE'
    }
];
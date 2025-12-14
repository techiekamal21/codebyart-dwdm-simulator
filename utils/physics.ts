import { NodeData, NodeTelemetry, SimulationParams, NodeType } from "../types";

// Helper to format numbers
const fmt = (n: number) => Number(n.toFixed(2));

export const calculateTelemetry = (params: SimulationParams, nodes: NodeData[]): NodeTelemetry[] => {
    const telemetry: NodeTelemetry[] = [];
    
    // Physics constants
    let attenCoeff = 0.22; // Standard G.652 C-Band
    let dispCoeff = 17;    // Standard G.652 C-Band

    // Fiber Type Logic
    if (params.fiberType === 'G.655') {
        attenCoeff = 0.23; // NZ-DSF often has slightly higher attenuation
        dispCoeff = 4;     // Low dispersion
    }

    // Band Adjustment
    if (params.band === 'L-Band') {
        attenCoeff += 0.02; // L-Band typically has higher macro-bending loss sensitivity
        dispCoeff += 1;     // Dispersion slope increases with wavelength
    }

    let currentPower = -40; // Start with nothing (Client Tx output is separate)
    let accumDispersion = 0;
    let accumNoise = 0.000001; // Linear noise floor (approx zero)

    nodes.forEach((node) => {
        let inputPower = currentPower;
        let outputPower = currentPower;
        let status: NodeTelemetry['status'] = 'OPTIMAL';
        let message = "Signal nominal.";

        // --- PHYSICS LOGIC ---

        if (node.type === NodeType.CLIENT_TX) {
            // Client Tx usually -2 to +2 dBm for grey optics
            inputPower = -99; // Virtual input
            outputPower = -2; // Standard grey optic output
            message = "Generating standard 1310nm optical signal.";
        } 
        else if (node.type === NodeType.TRANSPONDER_TX) {
            // Converts Grey to DWDM. Sets the launch power based on sim params.
            inputPower = -2; // Receives from Client
            outputPower = params.txPower; // User defined transponder output
            message = `O-E-O Conversion. Generating ${params.band} ${params.channelFrequency}THz signal.`;
        }
        else if (node.type === NodeType.MUX) {
            // Passive loss (Filter)
            const loss = node.specs.insertionLoss || 0;
            outputPower = inputPower - loss;
            if (node.name.toLowerCase().includes('drop')) {
                 message = `Local Drop Filter. Separating channel. Loss: -${loss}dB.`;
            } else {
                 message = `Passive Mux Filter. Loss: -${loss}dB.`;
            }
        }
        else if (node.type === NodeType.ROADM) {
            // Check if it's a "Site" (Pass-Through) which implies amplification, or just a WSS node
            if (node.name.includes('Pass') || node.name.includes('Intermediate')) {
                 // It's a full site with amps. Recover power.
                 // Typical site output target is similar to booster output (~20dBm) or recovers span loss.
                 // Let's assume it recovers the previous span loss + WSS loss.
                 // Effectively, it outputs a constant power.
                 const targetPower = 18 + params.ampGain; 
                 outputPower = targetPower;
                 accumNoise += 0.2; // Add noise for the amps inside
                 message = `ROADM Site (Amp + WSS). Amplified Pass-Through. Output regulated to ${targetPower}dBm.`;
            } else {
                 // Passive ROADM node (Ingress/Egress WSS only)
                 const loss = node.specs.insertionLoss || 6;
                 outputPower = inputPower - loss;
                 message = `WSS Steering. Insertion Loss: -${loss}dB.`;
            }
        }
        else if (node.type === NodeType.BOOSTER_AMP) {
            const baseGain = node.specs.gain || 15;
            const effectiveGain = baseGain + params.ampGain;
            outputPower = inputPower + effectiveGain;
            accumNoise += 0.1; 
            message = `Amplification (+${effectiveGain}dB). Gain adjusted by user: ${params.ampGain > 0 ? '+' : ''}${params.ampGain}dB.`;
        }
        else if (node.type === NodeType.FIBER_SPAN) {
            let distance = params.spanDistance;
            if (node.name.includes('120km')) distance = 120;

            const loss = distance * attenCoeff;
            const disp = distance * dispCoeff;
            
            outputPower = inputPower - loss;
            accumDispersion += disp;
            message = `${distance}km traverse (${params.fiberType}). Attenuation: -${fmt(loss)}dB. Dispersion: +${fmt(disp)}ps/nm.`;
        }
        else if (node.type === NodeType.RAMAN_AMP) {
            const gain = node.specs.gain || 2;
            const effectiveGain = gain + (params.ampGain * 0.5); // Raman gain is less sensitive to knob
            outputPower = inputPower + effectiveGain;
            
            if (node.name.includes('Tx')) {
                 message = `Co-Propagating Raman Pump (Tx). +${effectiveGain}dB forward gain.`;
            } else {
                 message = `Counter-Propagating Raman Pump (Rx). +${effectiveGain}dB backward gain.`;
            }
            // Raman adds very little noise
            accumNoise += 0.01; 
        }
        else if (node.type === NodeType.INLINE_AMP) {
            const previousSpanLoss = params.spanDistance * attenCoeff;
            const targetGain = Math.min(previousSpanLoss + 2, 25); 
            const effectiveGain = targetGain + params.ampGain;
            outputPower = inputPower + effectiveGain;
            accumNoise += 0.2; 
            message = `ILA providing +${fmt(effectiveGain)}dB gain. Adjusted by ${params.ampGain}dB.`;
        }
        else if (node.type === NodeType.PRE_AMP) {
            const baseGain = node.specs.gain || 20;
            const effectiveGain = baseGain + params.ampGain;
            outputPower = inputPower + effectiveGain;
            accumNoise += 0.1;
            message = `Pre-amplification (+${effectiveGain}dB). Preparing for Rx.`;
        }
        else if (node.type === NodeType.DEMUX) {
            const loss = node.specs.insertionLoss || 0;
            outputPower = inputPower - loss;
            message = "Separating wavelengths. Passive loss.";
        }
        else if (node.type === NodeType.TRANSPONDER_RX) {
            const sensitivity = -28; 
            message = "DSP compensating for chromatic dispersion.";
            outputPower = -2; // Handoff to client
        }
        else if (node.type === NodeType.CLIENT_RX) {
            inputPower = -2;
            message = "Data received successfully.";
        }

        // --- OSNR & HEALTH CHECK ---
        
        let osnr = 40; 
        if (node.type === NodeType.BOOSTER_AMP || node.type === NodeType.INLINE_AMP || node.type === NodeType.PRE_AMP || (node.type === NodeType.ROADM && node.name.includes('Pass'))) {
            const inputFactor = Math.max(0, -10 - inputPower); 
            osnr = Math.max(8, 40 - (accumNoise * 10) - inputFactor); 
        } else if (node.type === NodeType.RAMAN_AMP) {
             const prevOsnr = telemetry.length > 0 ? telemetry[telemetry.length - 1].osnr : 40;
             osnr = Math.max(8, prevOsnr - 0.5); 
        } else {
             osnr = telemetry.length > 0 ? telemetry[telemetry.length - 1].osnr : 40;
        }

        // Global Health Check
        if ((node.type as NodeType) !== NodeType.CLIENT_TX) {
            if (inputPower < -40) {
                status = 'CRITICAL';
                message = "CRITICAL: Signal Power too low (<-40dBm). Loss of Signal (LOS).";
            } else if (osnr < 14 && (node.type as NodeType) !== NodeType.CLIENT_RX) {
                status = 'CRITICAL';
                message = "CRITICAL: OSNR too low (<14dB). Bit Error Rate (BER) too high.";
            } else if (osnr < 18 || inputPower < -28) {
                status = 'WARNING';
                message += " Signal quality degraded.";
            }
        }

        if (node.type === NodeType.TRANSPONDER_RX) {
            if (inputPower > 0) {
                status = 'WARNING';
                message = "WARNING: Receiver Saturation Risk (>0dBm).";
            }
            if (status === 'OPTIMAL') {
                message = "Signal Locked. OSNR/Power within range.";
            }
        }

        telemetry.push({
            nodeId: node.id,
            inputPower: fmt(inputPower),
            outputPower: fmt(outputPower),
            accumulatedDispersion: Math.round(accumDispersion),
            osnr: fmt(osnr),
            status,
            message
        });

        currentPower = outputPower;
    });

    return telemetry;
};
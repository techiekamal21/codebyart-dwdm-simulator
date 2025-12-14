# DWDM Network Simulator

An interactive Dense Wavelength Division Multiplexing (DWDM) network simulator built with React and TypeScript. This educational tool helps visualize and understand DWDM network architecture, signal flow, and component interactions.

## Features

- **Interactive Network Visualization**: Visual representation of DWDM network components
- **Real-time Signal Flow**: Animated signal paths through the network
- **Component Details**: Detailed technical information about each network component
- **Educational Content**: Built-in explanations of DWDM concepts and network architecture
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **No External Dependencies**: Completely free to run with no API costs

## Technologies

- React 19
- TypeScript
- Vite
- Lucide React (icons)

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/codebyart-dwdm-simulator.git
cd codebyart-dwdm-simulator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Building for Production

Build the project for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
codebyart-dwdm-simulator/
├── components/          # React components
│   ├── DetailSidebar.tsx
│   ├── FlowPath.tsx
│   ├── InternalSchematic.tsx
│   └── NodeIcon.tsx
├── services/           # Service functions
│   └── geminiService.ts (educational content provider)
├── utils/             # Utility functions
│   └── physics.ts
├── App.tsx            # Main application component
├── constants.ts       # Application constants
├── types.ts           # TypeScript type definitions
└── index.tsx          # Application entry point
```

## Usage

1. **Explore Network Components**: Click on different nodes to view detailed information
2. **Visualize Signal Flow**: Watch animated signal paths through the network
3. **AI Assistance**: Use the AI-powered sidebar for network insights and explanations
4. **Interactive Learning**: Experiment with different network configurations

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

Created by [CodeByArt](https://github.com/yourusername)

## Acknowledgments

- Built with React and TypeScript
- Icons by Lucide React
- Educational content based on optical networking standards

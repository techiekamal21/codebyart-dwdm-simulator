import React from 'react';
import { 
  Router, 
  Cpu, 
  GitMerge, 
  GitPullRequest, 
  Triangle, 
  Activity, 
  Box,
  Zap,
  Route
} from 'lucide-react';

interface NodeIconProps {
  iconName: string;
  isActive: boolean;
  className?: string;
}

export const NodeIcon: React.FC<NodeIconProps> = ({ iconName, isActive, className = '' }) => {
  const colorClass = isActive ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" : "text-slate-400";
  const size = 28;

  switch (iconName) {
    case 'router':
      return <Router size={size} className={`${colorClass} ${className}`} />;
    case 'cpu':
      return <Cpu size={size} className={`${colorClass} ${className}`} />;
    case 'merge':
      return <GitMerge size={size} className={`${colorClass} ${className} rotate-90`} />;
    case 'split':
      return <GitPullRequest size={size} className={`${colorClass} ${className} rotate-90`} />;
    case 'git-pull-request':
      return <GitPullRequest size={size} className={`${colorClass} ${className}`} />;
    case 'triangle-right':
      return <Triangle size={size} className={`${colorClass} ${className} rotate-90`} fill={isActive ? "#22d3ee" : "currentColor"} />;
    case 'triangle':
      return <Triangle size={size} className={`${colorClass} ${className}`} fill={isActive ? "#22d3ee" : "currentColor"} />;
    case 'activity':
      return <Activity size={size} className={`${colorClass} ${className}`} />;
    case 'zap':
      return <Zap size={size} className={`${colorClass} ${className}`} fill={isActive ? "#22d3ee" : "currentColor"} />;
    case 'route':
        return <Route size={size} className={`${colorClass} ${className}`} />;
    default:
      return <Box size={size} className={`${colorClass} ${className}`} />;
  }
};
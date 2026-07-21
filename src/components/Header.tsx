import React from 'react';
import { Activity } from 'lucide-react';

interface HeaderProps {
  fps: number;
  isActive: boolean;
}

export const Header: React.FC<HeaderProps> = ({ fps, isActive }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-surface border-b border-slate-700/50 shadow-md z-10">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Activity className="w-6 h-6 text-primary" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
          Browser Proctoring Playground
        </h1>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-400">Camera Status:</span>
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-700">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-success animate-pulse' : 'bg-danger'}`} />
            <span className="text-sm font-medium">{isActive ? 'Active' : 'Offline'}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-400">FPS:</span>
          <span className="text-sm font-mono font-bold w-8 text-right text-warning">{Math.round(fps)}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-400">Detection:</span>
          <span className="text-sm font-medium text-success">Running</span>
        </div>
      </div>
    </header>
  );
};

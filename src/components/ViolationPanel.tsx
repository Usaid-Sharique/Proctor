import React from 'react';
import { ViolationCard } from './ViolationCard';
import { StatusPanel } from './StatusPanel';
import type { Violation } from '../types/violations';

interface ViolationPanelProps {
  violations: Violation[];
  faceCount: number;
  yaw: number;
  pitch: number;
  roll: number;
  confidence: number;
}

export const ViolationPanel: React.FC<ViolationPanelProps> = ({ 
  violations, 
  faceCount, 
  yaw, 
  pitch, 
  roll, 
  confidence 
}) => {
  return (
    <div className="w-80 bg-surface/50 backdrop-blur-xl border-l border-slate-700/50 flex flex-col h-full shadow-2xl z-10 overflow-hidden">
      <div className="p-4 border-b border-slate-700/50 bg-slate-800/50">
        <h2 className="text-lg font-bold text-slate-100 flex items-center">
          <div className="w-2 h-2 rounded-full bg-danger mr-2 animate-pulse" />
          Dashboard
        </h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 flex flex-col custom-scrollbar">
        <StatusPanel 
          faceCount={faceCount} 
          yaw={yaw} 
          pitch={pitch} 
          roll={roll} 
          confidence={confidence} 
        />
        
        <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Violations
        </div>
        <div className="space-y-3">
          {violations.map((violation) => (
            <ViolationCard key={violation.id} violation={violation} />
          ))}
        </div>
      </div>
    </div>
  );
};

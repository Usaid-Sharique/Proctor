import React from 'react';
import { Users, Crosshair, Target } from 'lucide-react';

interface StatusPanelProps {
  faceCount: number;
  yaw: number;
  pitch: number;
  roll: number;
  confidence: number;
}

export const StatusPanel: React.FC<StatusPanelProps> = ({ faceCount, yaw, pitch, roll, confidence }) => {
  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50">
        <div className="flex items-center space-x-2 text-slate-400 mb-1">
          <Users className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-wider">Faces</span>
        </div>
        <div className="text-xl font-bold text-slate-200">{faceCount}</div>
      </div>
      
      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50">
        <div className="flex items-center space-x-2 text-slate-400 mb-1">
          <Target className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-wider">Confidence</span>
        </div>
        <div className="text-xl font-bold text-slate-200">
          {confidence > 0 ? `${(confidence * 100).toFixed(0)}%` : '--'}
        </div>
      </div>

      <div className="col-span-2 bg-slate-800/80 p-3 rounded-lg border border-slate-700/50">
        <div className="flex items-center space-x-2 text-slate-400 mb-2">
          <Crosshair className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-wider">Head Rotation</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Yaw</div>
            <div className="text-sm font-mono font-bold text-slate-300">
              {yaw ? yaw.toFixed(1) + '°' : '--'}
            </div>
          </div>
          <div className="border-l border-r border-slate-700">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Pitch</div>
            <div className="text-sm font-mono font-bold text-slate-300">
              {pitch ? pitch.toFixed(1) + '°' : '--'}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Roll</div>
            <div className="text-sm font-mono font-bold text-slate-300">
              {roll ? roll.toFixed(1) + '°' : '--'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle } from 'lucide-react';
import type { Violation } from '../types/violations';

interface ViolationCardProps {
  violation: Violation;
}

export const ViolationCard: React.FC<ViolationCardProps> = ({ violation }) => {
  const { title, icon: Icon, count, isActive, confidence, lastTriggered, timer } = violation;

  return (
    <motion.div
      animate={isActive ? { x: [-5, 5, -5, 5, 0] } : {}}
      transition={{ duration: 0.4 }}
      className={`relative overflow-hidden rounded-xl border p-4 transition-all duration-300 ${
        isActive 
          ? 'bg-danger/10 border-danger shadow-[0_0_15px_rgba(239,68,68,0.3)]' 
          : 'bg-surface border-slate-700/50 hover:border-slate-600'
      }`}
    >
      {isActive && (
        <div className="absolute top-0 left-0 w-full h-1 bg-danger animate-pulse" />
      )}
      
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${isActive ? 'bg-danger/20 text-danger' : 'bg-slate-800 text-slate-400'}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`font-semibold ${isActive ? 'text-danger' : 'text-slate-200'}`}>{title}</h3>
            {confidence !== undefined && (
              <div className="text-xs text-slate-400 mt-0.5">
                Conf: {(confidence * 100).toFixed(0)}%
              </div>
            )}
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="text-2xl font-bold font-mono text-slate-200">
            {count}
          </div>
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mt-1">
            Count
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center space-x-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{lastTriggered ? new Date(lastTriggered).toLocaleTimeString() : '--:--:--'}</span>
        </div>
        {timer > 0 && isActive && (
          <div className="flex items-center space-x-1.5 text-warning font-mono">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{(timer / 1000).toFixed(1)}s</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

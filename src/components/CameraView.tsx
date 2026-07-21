import React from 'react';
import type { RefObject } from 'react';

interface CameraViewProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  error?: string | null;
}

export const CameraView: React.FC<CameraViewProps> = ({ videoRef, canvasRef, error }) => {
  return (
    <div className="relative flex-1 flex flex-col bg-slate-900 rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
      {error && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-danger/90 text-white px-4 py-2 rounded-lg z-20 shadow-lg">
          {error}
        </div>
      )}
      
      <div className="absolute top-4 left-4 z-10">
        <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white font-mono text-sm">
          LIVE
        </div>
      </div>

      <div className="relative w-full h-full flex items-center justify-center bg-black">
        <video
          ref={videoRef}
          className="absolute max-w-full max-h-full object-contain mirror-mode"
          playsInline
          muted
          style={{ transform: 'scaleX(-1)' }}
        />
        <canvas
          ref={canvasRef}
          className="absolute max-w-full max-h-full object-contain pointer-events-none"
          style={{ transform: 'scaleX(-1)' }}
        />
      </div>
    </div>
  );
};

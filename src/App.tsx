import { useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { CameraView } from './components/CameraView';
import { ViolationPanel } from './components/ViolationPanel';
import { useCamera } from './hooks/useCamera';
import { useFaceTracking } from './hooks/useFaceTracking';
import { useViolationEngine } from './hooks/useViolationEngine';
import type { DetectionData } from './services/violations/BaseViolation';

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const { isActive, error } = useCamera(videoRef);
  const { isDetectorReady, faceCount, confidence, fps, headPose } = useFaceTracking(videoRef, canvasRef, isActive);

  const detectionDataRef = useRef<DetectionData>({
    faceCount: 0,
    yaw: 0,
    pitch: 0,
    roll: 0,
    ear: 0,
  });

  useEffect(() => {
    detectionDataRef.current = {
      ...detectionDataRef.current,
      faceCount,
      yaw: headPose.yaw,
      pitch: headPose.pitch,
      roll: headPose.roll,
    };
  }, [faceCount, headPose]);

  const { violations } = useViolationEngine(detectionDataRef);

  return (
    <div className="flex flex-col h-screen bg-background text-slate-100 overflow-hidden">
      <Header fps={fps} isActive={isActive && isDetectorReady} />
      
      <main className="flex-1 flex overflow-hidden">
        {/* Main content area */}
        <div className="flex-1 flex flex-col p-6 space-y-4">
          <CameraView 
            videoRef={videoRef} 
            canvasRef={canvasRef} 
            error={error} 
          />
        </div>
        
        {/* Sidebar panel */}
        <ViolationPanel 
          violations={violations}
          faceCount={faceCount}
          yaw={headPose.yaw}
          pitch={headPose.pitch}
          roll={headPose.roll}
          confidence={confidence}
        />
      </main>
    </div>
  );
}

export default App;

import { useRef, useState } from 'react';
import { Header } from './components/Header';
import { CameraView } from './components/CameraView';
import { ViolationPanel } from './components/ViolationPanel';
import { useCamera } from './hooks/useCamera';
import { useFaceTracking } from './hooks/useFaceTracking';
import type { Violation } from './types/violations';
import { UserX, Users } from 'lucide-react';

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const { isActive, error } = useCamera(videoRef);
  const { isDetectorReady, faceCount, confidence, fps } = useFaceTracking(videoRef, canvasRef, isActive);

  // Mock state for Milestone 1 layout
  const [violations] = useState<Violation[]>([
    {
      id: 'no-face',
      title: 'No Face',
      icon: UserX,
      isActive: false,
      count: 0,
      timer: 0,
      threshold: 10000,
    },
    {
      id: 'multiple-faces',
      title: 'Multiple Faces',
      icon: Users,
      isActive: false,
      count: 0,
      timer: 0,
      threshold: 10000,
    }
  ]);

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
          yaw={0}
          pitch={0}
          roll={0}
          confidence={confidence}
        />
      </main>
    </div>
  );
}

export default App;

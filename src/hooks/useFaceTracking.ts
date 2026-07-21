import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { initializeFaceDetector, getFaceDetector } from '../services/faceDetector';
import { computeHeadPose } from '../services/headPose';
import type { FaceLandmarkerResult } from '@mediapipe/tasks-vision';

export const useFaceTracking = (
  videoRef: RefObject<HTMLVideoElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  isActive: boolean
) => {
  const [isDetectorReady, setIsDetectorReady] = useState(false);
  const [faceCount, setFaceCount] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [fps, setFps] = useState(0);
  const [headPose, setHeadPose] = useState({ yaw: 0, pitch: 0, roll: 0 });
  
  const requestRef = useRef<number>(0);
  const lastVideoTimeRef = useRef<number>(-1);
  const frameTimesRef = useRef<number[]>([]);

  useEffect(() => {
    let mounted = true;
    initializeFaceDetector().then(() => {
      if (mounted) setIsDetectorReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isActive || !isDetectorReady || !videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const detector = getFaceDetector();

    if (!ctx || !detector) return;

    const detect = () => {
      if (video.readyState >= 2) {
        // Match canvas dimensions to video
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }

        const startTimeMs = performance.now();
        if (lastVideoTimeRef.current !== video.currentTime) {
          lastVideoTimeRef.current = video.currentTime;
          
          const results = detector.detectForVideo(video, startTimeMs);
          
          processResults(results, ctx, canvas.width, canvas.height);
          calculateFPS(startTimeMs);
        }
      }
      requestRef.current = requestAnimationFrame(detect);
    };

    const processResults = (results: FaceLandmarkerResult, ctx: CanvasRenderingContext2D, width: number, height: number) => {
      ctx.clearRect(0, 0, width, height);
      
      const count = results.faceLandmarks ? results.faceLandmarks.length : 0;
      setFaceCount(count);

      if (count > 0 && results.faceBlendshapes && results.faceBlendshapes.length > 0) {
        setConfidence(1.0);
        const pose = computeHeadPose(results);
        setHeadPose(pose);
      } else {
        setConfidence(0);
        setHeadPose({ yaw: 0, pitch: 0, roll: 0 });
      }

      if (results.faceLandmarks) {
        for (const landmarks of results.faceLandmarks) {
          // Draw mesh
          ctx.fillStyle = '#3b82f6';
          for (const point of landmarks) {
            ctx.beginPath();
            ctx.arc(point.x * width, point.y * height, 1, 0, 2 * Math.PI);
            ctx.fill();
          }
        }
      }
    };

    const calculateFPS = (now: number) => {
      frameTimesRef.current.push(now);
      while (frameTimesRef.current.length > 0 && frameTimesRef.current[0] <= now - 1000) {
        frameTimesRef.current.shift();
      }
      setFps(frameTimesRef.current.length);
    };

    requestRef.current = requestAnimationFrame(detect);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isActive, isDetectorReady, videoRef, canvasRef]);

  return { isDetectorReady, faceCount, confidence, fps, headPose };
};

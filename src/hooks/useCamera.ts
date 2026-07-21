import { useState, useEffect } from 'react';
import type { RefObject } from 'react';

export const useCamera = (videoRef: RefObject<HTMLVideoElement | null>) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [videoInfo, setVideoInfo] = useState<{ width: number; height: number; fps: number }>({
    width: 0,
    height: 0,
    fps: 0,
  });

  useEffect(() => {
    let activeStream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user',
          },
        });
        
        activeStream = mediaStream;
        setStream(mediaStream);
        setIsActive(true);

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.onloadedmetadata = () => {
            if (videoRef.current) {
              videoRef.current.play();
              // Note: Exact FPS is hard to get directly from the track reliably across browsers,
              // but we'll extract resolution.
              setVideoInfo({
                width: videoRef.current.videoWidth,
                height: videoRef.current.videoHeight,
                fps: mediaStream.getVideoTracks()[0].getSettings().frameRate || 30,
              });
            }
          };
        }
      } catch (err: any) {
        setError(err.message || 'Failed to access camera');
        setIsActive(false);
      }
    };

    startCamera();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [videoRef]);

  return { stream, error, isActive, videoInfo };
};

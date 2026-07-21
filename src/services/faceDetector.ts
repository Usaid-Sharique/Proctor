import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';

let faceLandmarker: FaceLandmarker | null = null;
let isInitializing = false;

export const initializeFaceDetector = async (): Promise<FaceLandmarker> => {
  if (faceLandmarker) return faceLandmarker;
  if (isInitializing) {
    // Wait until initialized if called concurrently
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        if (faceLandmarker) {
          clearInterval(interval);
          resolve(faceLandmarker);
        }
      }, 100);
    });
  }

  isInitializing = true;

  try {
    const vision = await FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
    );

    faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
        delegate: 'GPU',
      },
      outputFaceBlendshapes: true,
      outputFacialTransformationMatrixes: true,
      runningMode: 'VIDEO',
      numFaces: 5, // Detect up to 5 faces for the multiple faces violation
    });

    isInitializing = false;
    return faceLandmarker;
  } catch (error) {
    isInitializing = false;
    console.error('Error initializing FaceLandmarker:', error);
    throw error;
  }
};

export const getFaceDetector = (): FaceLandmarker | null => faceLandmarker;

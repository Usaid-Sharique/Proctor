import type { FaceLandmarkerResult } from '@mediapipe/tasks-vision';

export const computeHeadPose = (result: FaceLandmarkerResult) => {
  if (!result.facialTransformationMatrixes || result.facialTransformationMatrixes.length === 0) {
    return { yaw: 0, pitch: 0, roll: 0 };
  }

  // Assuming row-major or column-major 4x4 matrix. MediaPipe's matrix.data is a flat array of 16 elements.
  // We'll treat it as column-major as is standard for WebGL/MediaPipe JS tasks
  // 0  4  8 12
  // 1  5  9 13
  // 2  6 10 14
  // 3  7 11 15
  const matrix = result.facialTransformationMatrixes[0].data;

  const r00 = matrix[0];
  const r10 = matrix[1];
  const r20 = matrix[2];
  const r21 = matrix[6];
  const r22 = matrix[10];

  let pitch = Math.atan2(r21, r22);
  let yaw = Math.atan2(-r20, Math.sqrt(r21 * r21 + r22 * r22));
  let roll = Math.atan2(r10, r00);

  // Convert to degrees
  pitch = pitch * (180 / Math.PI);
  yaw = yaw * (180 / Math.PI);
  roll = roll * (180 / Math.PI);

  // Note: the exact coordinate system might require negating yaw or pitch depending on the mirror mode.
  // We'll negate yaw because the video is mirrored.
  return { 
    yaw: -yaw, 
    pitch: -pitch, 
    roll: -roll 
  };
};

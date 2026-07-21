import { BaseViolation } from './BaseViolation';
import type { DetectionData } from './BaseViolation';
import { RotateCcw } from 'lucide-react';
import { THRESHOLDS } from '../../utils/thresholds';

export class HeadTiltViolation extends BaseViolation {
  constructor() {
    super('head-tilt', 'Head Tilt', RotateCcw, THRESHOLDS.HEAD_POSE_TIMEOUT);
  }

  protected checkCondition(data: DetectionData): boolean {
    return data.faceCount === 1 && Math.abs(data.roll) > THRESHOLDS.HEAD_ROLL;
  }
}

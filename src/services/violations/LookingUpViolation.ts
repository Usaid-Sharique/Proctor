import { BaseViolation } from './BaseViolation';
import type { DetectionData } from './BaseViolation';
import { ArrowUp } from 'lucide-react';
import { THRESHOLDS } from '../../utils/thresholds';

export class LookingUpViolation extends BaseViolation {
  constructor() {
    super('looking-up', 'Looking Up', ArrowUp, THRESHOLDS.HEAD_POSE_TIMEOUT);
  }

  protected checkCondition(data: DetectionData): boolean {
    return data.faceCount === 1 && data.pitch > THRESHOLDS.HEAD_PITCH_UP;
  }
}

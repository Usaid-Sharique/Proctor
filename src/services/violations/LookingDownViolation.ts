import { BaseViolation } from './BaseViolation';
import type { DetectionData } from './BaseViolation';
import { ArrowDown } from 'lucide-react';
import { THRESHOLDS } from '../../utils/thresholds';

export class LookingDownViolation extends BaseViolation {
  constructor() {
    super('looking-down', 'Looking Down', ArrowDown, THRESHOLDS.HEAD_POSE_TIMEOUT);
  }

  protected checkCondition(data: DetectionData): boolean {
    return data.faceCount === 1 && data.pitch < THRESHOLDS.HEAD_PITCH_DOWN;
  }
}

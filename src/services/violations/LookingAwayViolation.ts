import { BaseViolation } from './BaseViolation';
import type { DetectionData } from './BaseViolation';
import { ArrowLeftRight } from 'lucide-react';
import { THRESHOLDS } from '../../utils/thresholds';

export class LookingAwayViolation extends BaseViolation {
  constructor() {
    super('looking-away', 'Looking Away', ArrowLeftRight, THRESHOLDS.HEAD_POSE_TIMEOUT);
  }

  protected checkCondition(data: DetectionData): boolean {
    return data.faceCount === 1 && Math.abs(data.yaw) > THRESHOLDS.HEAD_YAW;
  }
}

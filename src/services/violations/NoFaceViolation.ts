import { BaseViolation } from './BaseViolation';
import type { DetectionData } from './BaseViolation';
import { UserX } from 'lucide-react';
import { THRESHOLDS } from '../../utils/thresholds';

export class NoFaceViolation extends BaseViolation {
  constructor() {
    super('no-face', 'No Face', UserX, THRESHOLDS.NO_FACE_TIMEOUT);
  }

  protected checkCondition(data: DetectionData): boolean {
    return data.faceCount === 0;
  }
}

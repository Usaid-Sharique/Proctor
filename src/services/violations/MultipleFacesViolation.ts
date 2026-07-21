import { BaseViolation } from './BaseViolation';
import type { DetectionData } from './BaseViolation';
import { Users } from 'lucide-react';
import { THRESHOLDS } from '../../utils/thresholds';

export class MultipleFacesViolation extends BaseViolation {
  constructor() {
    super('multiple-faces', 'Multiple Faces', Users, THRESHOLDS.MULTIPLE_FACES_TIMEOUT);
  }

  protected checkCondition(data: DetectionData): boolean {
    return data.faceCount > 1;
  }
}

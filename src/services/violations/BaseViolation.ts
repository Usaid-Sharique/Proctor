import type { Violation } from '../../types/violations';
import type { LucideIcon } from 'lucide-react';

export interface DetectionData {
  faceCount: number;
  yaw: number;
  pitch: number;
  roll: number;
  ear: number; // Eye Aspect Ratio
}

export abstract class BaseViolation {
  public state: Violation;
  protected isConditionMet = false;
  protected conditionStartTime = 0;
  protected hasTriggeredForCurrentCondition = false;
  
  constructor(id: string, title: string, icon: LucideIcon, threshold: number) {
    this.state = {
      id,
      title,
      icon,
      isActive: false,
      count: 0,
      timer: 0,
      threshold,
      confidence: 0,
    };
  }

  // Returns true if the UI state should be updated
  public evaluate(data: DetectionData, now: number): boolean {
    const condition = this.checkCondition(data);
    let stateChanged = false;

    if (condition) {
      if (!this.isConditionMet) {
        this.isConditionMet = true;
        this.conditionStartTime = now;
        this.hasTriggeredForCurrentCondition = false;
        this.state.isActive = true;
        stateChanged = true;
      }

      this.state.timer = now - this.conditionStartTime;
      stateChanged = true; // Timer is updating

      if (this.state.timer >= this.state.threshold && !this.hasTriggeredForCurrentCondition) {
        this.trigger();
        this.hasTriggeredForCurrentCondition = true;
        stateChanged = true;
      }
    } else {
      if (this.isConditionMet) {
        this.isConditionMet = false;
        this.state.isActive = false;
        this.state.timer = 0;
        stateChanged = true;
      }
    }

    return stateChanged;
  }

  protected abstract checkCondition(data: DetectionData): boolean;

  protected trigger() {
    this.state.count++;
    this.state.lastTriggered = Date.now();
    this.playSound();
  }

  protected playSound() {
    // In a real app, this could play a beep.
    // We'll leave it as a hookable method for now, or use a simple HTMLAudioElement.
  }
}

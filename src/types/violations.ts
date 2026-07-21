import type { LucideIcon } from 'lucide-react';

export interface Violation {
  id: string;
  title: string;
  icon: LucideIcon;
  isActive: boolean;
  count: number;
  timer: number; // in milliseconds
  threshold: number; // in milliseconds or other units
  confidence?: number;
  lastTriggered?: number; // timestamp
}

import { useEffect, useState, useRef } from 'react';
import type { DetectionData, BaseViolation } from '../services/violations/BaseViolation';
import type { Violation } from '../types/violations';
import { NoFaceViolation } from '../services/violations/NoFaceViolation';
import { MultipleFacesViolation } from '../services/violations/MultipleFacesViolation';
import { LookingAwayViolation } from '../services/violations/LookingAwayViolation';
import { LookingUpViolation } from '../services/violations/LookingUpViolation';
import { LookingDownViolation } from '../services/violations/LookingDownViolation';
import { HeadTiltViolation } from '../services/violations/HeadTiltViolation';

export const useViolationEngine = (dataRef: React.RefObject<DetectionData>) => {
  const engineRef = useRef<BaseViolation[]>([]);
  const [violations, setViolations] = useState<Violation[]>([]);

  useEffect(() => {
    // Initialize violation modules
    engineRef.current = [
      new NoFaceViolation(),
      new MultipleFacesViolation(),
      new LookingAwayViolation(),
      new LookingUpViolation(),
      new LookingDownViolation(),
      new HeadTiltViolation(),
    ];
    setViolations(engineRef.current.map(v => ({ ...v.state })));
  }, []);

  useEffect(() => {
    let requestRef: number;
    
    const evaluate = () => {
      if (dataRef.current && engineRef.current.length > 0) {
        const now = performance.now();
        let stateChanged = false;

        engineRef.current.forEach(module => {
          if (module.evaluate(dataRef.current!, now)) {
            stateChanged = true;
          }
        });

        if (stateChanged) {
          // Clone the state to trigger re-renders
          setViolations(engineRef.current.map(v => ({ ...v.state })));
        }
      }
      
      // Run evaluation about 10 times a second to save resources and avoid excessive re-renders
      setTimeout(() => {
        requestRef = requestAnimationFrame(evaluate);
      }, 100);
    };

    requestRef = requestAnimationFrame(evaluate);

    return () => {
      cancelAnimationFrame(requestRef);
    };
  }, [dataRef]);

  return { violations };
};

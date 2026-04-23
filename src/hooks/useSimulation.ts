import { useState, useCallback } from 'react';
import { useWorkflowContext } from '../context/WorkflowContext';
import { useValidation } from './useValidation';
import { serializeWorkflow } from '../utils/serialization';
import { simulateWorkflow } from '../services/simulationService';
import type { SimulationState } from '../types/simulation';
import type { ValidationResult } from '../types/validation';

// ─── Simulation Hook ─────────────────────────────────────────────────────────

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const initialSimState: SimulationState = {
  phase: 'idle',
  steps: [],
  currentStepIndex: -1,
  error: null,
};

export function useSimulation() {
  const { nodes, edges } = useWorkflowContext();
  const { validate } = useValidation();
  const [simState, setSimState] = useState<SimulationState>(initialSimState);
  const [lastValidation, setLastValidation] = useState<ValidationResult | null>(null);

  const simulate = useCallback(async () => {
    // Phase 1: Validate
    setSimState({ phase: 'validating', steps: [], currentStepIndex: -1, error: null });

    const validation = validate();
    setLastValidation(validation);

    if (!validation.isValid) {
      setSimState(s => ({
        ...s,
        phase: 'error',
        error: `Workflow has ${validation.totalErrorCount} validation error(s)`,
      }));
      return;
    }

    // Phase 2: Serialize
    setSimState(s => ({ ...s, phase: 'serializing' }));
    const payload = serializeWorkflow(nodes, edges);

    // Phase 3: Execute
    setSimState(s => ({ ...s, phase: 'executing' }));

    try {
      const result = await simulateWorkflow(payload);

      // Progressive reveal
      for (let i = 0; i < result.steps.length; i++) {
        await delay(400);
        setSimState(s => ({
          ...s,
          steps: [...s.steps, result.steps[i]],
          currentStepIndex: i,
        }));
      }

      setSimState(s => ({ ...s, phase: 'complete' }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Simulation failed unexpectedly';
      setSimState(s => ({ ...s, phase: 'error', error: message }));
    }
  }, [nodes, edges, validate]);

  const resetSimulation = useCallback(() => {
    setSimState(initialSimState);
    setLastValidation(null);
  }, []);

  return { simState, lastValidation, simulate, resetSimulation };
}

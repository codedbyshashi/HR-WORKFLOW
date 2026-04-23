// ─── Simulation Types ────────────────────────────────────────────────────────

export type ExecutionStatus = 'success' | 'warning' | 'error' | 'skipped';

export interface ExecutionStep {
  nodeId: string;
  nodeTitle: string;
  nodeType: string;
  status: ExecutionStatus;
  message: string;
  duration: number;
  timestamp: number;
}

export interface SimulationResult {
  success: boolean;
  steps: ExecutionStep[];
  totalDuration: number;
}

export type SimulationPhase =
  | 'idle'
  | 'validating'
  | 'serializing'
  | 'executing'
  | 'complete'
  | 'error';

export interface SimulationState {
  phase: SimulationPhase;
  steps: ExecutionStep[];
  currentStepIndex: number;
  error: string | null;
}

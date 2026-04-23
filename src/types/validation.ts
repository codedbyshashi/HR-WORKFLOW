// ─── Validation Types ────────────────────────────────────────────────────────

export interface FieldError {
  field: string;
  message: string;
}

export interface NodeValidationResult {
  nodeId: string;
  errors: FieldError[];
}

export type GraphErrorCode =
  | 'MISSING_START'
  | 'MISSING_END'
  | 'MULTIPLE_START'
  | 'DISCONNECTED_NODE'
  | 'CYCLE_DETECTED'
  | 'INVALID_EDGE'
  | 'START_HAS_INCOMING'
  | 'END_HAS_OUTGOING';

export interface GraphError {
  code: GraphErrorCode;
  message: string;
  affectedNodeIds?: string[];
}

export interface ValidationResult {
  isValid: boolean;
  graphErrors: GraphError[];
  nodeErrors: NodeValidationResult[];
  errorsByNodeId: Record<string, string[]>;
  totalErrorCount: number;
}

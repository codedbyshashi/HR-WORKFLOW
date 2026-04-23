import { useCallback } from 'react';
import { useWorkflowContext } from '../context/WorkflowContext';
import { validateWorkflow } from '../utils/validation';
import type { ValidationResult } from '../types/validation';

// ─── Validation Hook ─────────────────────────────────────────────────────────

export function useValidation() {
  const { nodes, edges, setValidationErrors, clearValidationErrors } = useWorkflowContext();

  const validate = useCallback((): ValidationResult => {
    const result = validateWorkflow(nodes, edges);

    if (result.isValid) {
      clearValidationErrors();
    } else {
      setValidationErrors(result.errorsByNodeId);
    }

    return result;
  }, [nodes, edges, setValidationErrors, clearValidationErrors]);

  return { validate };
}

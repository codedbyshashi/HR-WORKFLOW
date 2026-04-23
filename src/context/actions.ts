import type { WorkflowNode } from '../types/workflow';
import type { NodeConfig } from '../types/nodes';

// ─── Action Types ────────────────────────────────────────────────────────────

export type WorkflowAction =
  | { type: 'ADD_NODE'; payload: WorkflowNode }
  | { type: 'UPDATE_NODE_CONFIG'; payload: { id: string; config: NodeConfig } }
  | { type: 'DELETE_NODE_WITH_CLEANUP'; payload: string }
  | { type: 'SET_NODES'; payload: WorkflowNode[] }
  | { type: 'SET_EDGES'; payload: import('@xyflow/react').Edge[] }
  | { type: 'SELECT_NODE'; payload: string | null }
  | { type: 'SET_VALIDATION_ERRORS'; payload: Record<string, string[]> }
  | { type: 'CLEAR_VALIDATION_ERRORS' }
  | { type: 'RESET' };

// ─── Action Creators ─────────────────────────────────────────────────────────

export const WorkflowActions = {
  addNode: (node: WorkflowNode) =>
    ({ type: 'ADD_NODE' as const, payload: node }),

  updateNodeConfig: (id: string, config: NodeConfig) =>
    ({ type: 'UPDATE_NODE_CONFIG' as const, payload: { id, config } }),

  deleteNodeWithCleanup: (id: string) =>
    ({ type: 'DELETE_NODE_WITH_CLEANUP' as const, payload: id }),

  setNodes: (nodes: WorkflowNode[]) =>
    ({ type: 'SET_NODES' as const, payload: nodes }),

  setEdges: (edges: import('@xyflow/react').Edge[]) =>
    ({ type: 'SET_EDGES' as const, payload: edges }),

  selectNode: (id: string | null) =>
    ({ type: 'SELECT_NODE' as const, payload: id }),

  setValidationErrors: (errors: Record<string, string[]>) =>
    ({ type: 'SET_VALIDATION_ERRORS' as const, payload: errors }),

  clearValidationErrors: () =>
    ({ type: 'CLEAR_VALIDATION_ERRORS' as const }),

  reset: () =>
    ({ type: 'RESET' as const }),
} as const;

import type { Node, Edge } from '@xyflow/react';
import type { NodeConfig } from './nodes';

// ─── Workflow Node Data ──────────────────────────────────────────────────────
// This is the `data` field on React Flow's Node type.
// Keeps our domain types cleanly separated from React Flow internals.

export interface WorkflowNodeData {
  [key: string]: unknown;
  config: NodeConfig;
  validationErrors?: string[];
}

// ─── Typed Aliases ───────────────────────────────────────────────────────────

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

// ─── Serialized Workflow (for API transport) ─────────────────────────────────

export interface SerializedWorkflow {
  nodes: Array<{
    id: string;
    type: string;
    position: { x: number; y: number };
    config: NodeConfig;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}

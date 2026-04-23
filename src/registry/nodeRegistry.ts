import type { NodeType } from '../types/nodes';
import type { ComponentType } from 'react';
import type { NodeProps } from '@xyflow/react';
import BaseNode from '../components/nodes/BaseNode';

// ─── Node Registry ───────────────────────────────────────────────────────────
// Maps node type → React Flow canvas component.
// BaseNode handles all types by default. Override here for custom visuals.

export const nodeRegistry: Record<NodeType, ComponentType<NodeProps>> = {
  start: BaseNode,
  task: BaseNode,
  approval: BaseNode,
  automated: BaseNode,
  end: BaseNode,
  notification: BaseNode,
};

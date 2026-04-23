import type { WorkflowNode, WorkflowEdge, SerializedWorkflow } from '../types/workflow';

// ─── Serialization ───────────────────────────────────────────────────────────

export function serializeWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): SerializedWorkflow {
  return {
    nodes: nodes.map(n => ({
      id: n.id,
      type: n.type ?? n.data.config.type,
      position: n.position,
      config: n.data.config,
    })),
    edges: edges.map(e => ({
      id: e.id,
      source: e.source,
      target: e.target,
    })),
  };
}

export function deserializeWorkflow(
  data: SerializedWorkflow,
): { nodes: WorkflowNode[]; edges: WorkflowEdge[] } {
  const nodes: WorkflowNode[] = data.nodes.map(n => ({
    id: n.id,
    type: n.config.type,
    position: n.position,
    data: { config: n.config },
  }));

  const edges: WorkflowEdge[] = data.edges.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    type: 'custom',
  }));

  return { nodes, edges };
}

export function exportWorkflowJSON(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): string {
  return JSON.stringify(serializeWorkflow(nodes, edges), null, 2);
}

export function importWorkflowJSON(
  json: string,
): { nodes: WorkflowNode[]; edges: WorkflowEdge[] } | null {
  try {
    const data = JSON.parse(json) as SerializedWorkflow;
    if (!data.nodes || !data.edges) return null;
    return deserializeWorkflow(data);
  } catch {
    return null;
  }
}

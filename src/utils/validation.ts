import type { WorkflowNode, WorkflowEdge } from '../types/workflow';
import type { ValidationResult, GraphError, NodeValidationResult } from '../types/validation';
import { buildAdjacencyList, buildReverseAdjacencyList, getReachableNodes, hasCycle } from './graphUtils';
import { configSchemaRegistry } from '../registry/configSchemaRegistry';

// ─── Graph Structural Validation ─────────────────────────────────────────────

export function validateGraphStructure(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): GraphError[] {
  const errors: GraphError[] = [];
  const nodeIds = nodes.map(n => n.id);

  // 1. Start node checks
  const startNodes = nodes.filter(n => n.data.config.type === 'start');
  if (startNodes.length === 0) {
    errors.push({ code: 'MISSING_START', message: 'Workflow must have a Start node' });
  } else if (startNodes.length > 1) {
    errors.push({
      code: 'MULTIPLE_START',
      message: 'Workflow must have exactly one Start node',
      affectedNodeIds: startNodes.map(n => n.id),
    });
  }

  // 2. End node checks
  const endNodes = nodes.filter(n => n.data.config.type === 'end');
  if (endNodes.length === 0) {
    errors.push({ code: 'MISSING_END', message: 'Workflow must have at least one End node' });
  }

  // 3. Start node should have no incoming edges
  if (startNodes.length === 1) {
    const reverse = buildReverseAdjacencyList(nodeIds, edges);
    const startId = startNodes[0].id;
    if ((reverse[startId] ?? []).length > 0) {
      errors.push({
        code: 'START_HAS_INCOMING',
        message: 'Start node should not have incoming edges',
        affectedNodeIds: [startId],
      });
    }
  }

  // 4. End nodes should have no outgoing edges
  const adjacency = buildAdjacencyList(nodeIds, edges);
  for (const endNode of endNodes) {
    if ((adjacency[endNode.id] ?? []).length > 0) {
      errors.push({
        code: 'END_HAS_OUTGOING',
        message: 'End node should not have outgoing edges',
        affectedNodeIds: [endNode.id],
      });
    }
  }

  // 5. All nodes reachable from start
  if (startNodes.length === 1 && nodes.length > 1) {
    const reachable = getReachableNodes(startNodes[0].id, adjacency);
    const unreachable = nodes.filter(n => !reachable.has(n.id));
    if (unreachable.length > 0) {
      errors.push({
        code: 'DISCONNECTED_NODE',
        message: `${unreachable.length} node(s) not reachable from Start`,
        affectedNodeIds: unreachable.map(n => n.id),
      });
    }
  }

  // 6. Cycle detection
  if (hasCycle(adjacency)) {
    errors.push({ code: 'CYCLE_DETECTED', message: 'Workflow contains a cycle' });
  }

  return errors;
}

// ─── Node Config Validation ──────────────────────────────────────────────────

export function validateNodeConfig(
  node: WorkflowNode,
): { field: string; message: string }[] {
  const schema = configSchemaRegistry[node.data.config.type];
  if (!schema) return [];

  const fieldErrors = schema.validate(node.data.config);
  return Object.entries(fieldErrors).map(([field, message]) => ({ field, message }));
}

// ─── Full Validation ─────────────────────────────────────────────────────────

export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): ValidationResult {
  const graphErrors = validateGraphStructure(nodes, edges);

  const nodeErrors: NodeValidationResult[] = nodes
    .map(node => ({
      nodeId: node.id,
      errors: validateNodeConfig(node),
    }))
    .filter(r => r.errors.length > 0);

  const errorsByNodeId: Record<string, string[]> = {};

  for (const r of nodeErrors) {
    errorsByNodeId[r.nodeId] = r.errors.map(e => e.message);
  }

  for (const e of graphErrors) {
    if (e.affectedNodeIds) {
      for (const id of e.affectedNodeIds) {
        if (!errorsByNodeId[id]) errorsByNodeId[id] = [];
        errorsByNodeId[id].push(e.message);
      }
    }
  }

  const totalErrorCount =
    graphErrors.length +
    nodeErrors.reduce((sum, r) => sum + r.errors.length, 0);

  return {
    isValid: totalErrorCount === 0,
    graphErrors,
    nodeErrors,
    errorsByNodeId,
    totalErrorCount,
  };
}

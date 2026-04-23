import { mockPost } from './api';
import type { SerializedWorkflow } from '../types/workflow';
import type { SimulationResult, ExecutionStep, ExecutionStatus } from '../types/simulation';
import { buildAdjacencyList, bfs } from '../utils/graphUtils';

// ─── Simulation Service ──────────────────────────────────────────────────────

function runSimulation(workflow: SerializedWorkflow): SimulationResult {
  const adjacency = buildAdjacencyList(
    workflow.nodes.map(n => n.id),
    workflow.edges,
  );

  const startNode = workflow.nodes.find(n => n.config.type === 'start');
  if (!startNode) {
    return { success: false, steps: [], totalDuration: 0 };
  }

  const traversalOrder = bfs(startNode.id, adjacency);
  const steps: ExecutionStep[] = [];
  let timestamp = Date.now();

  for (const nodeId of traversalOrder) {
    const node = workflow.nodes.find(n => n.id === nodeId);
    if (!node) continue;

    const duration = 100 + Math.floor(Math.random() * 400);
    let status: ExecutionStatus = 'success';
    let message = '';

    switch (node.config.type) {
      case 'start':
        message = `Workflow started: ${node.config.title || 'Untitled'}`;
        break;
      case 'task':
        message = `Task "${node.config.title}" assigned to ${node.config.assignee || 'unassigned'}`;
        if (!node.config.assignee) status = 'warning';
        break;
      case 'approval':
        message = `Approval requested from ${node.config.approverRole || 'unknown role'}`;
        if (!node.config.approverRole) status = 'warning';
        break;
      case 'automated':
        message = `Executing action: ${node.config.actionId || 'not configured'}`;
        if (!node.config.actionId) status = 'error';
        break;
      case 'notification':
        message = `Sending ${node.config.channel} notification to ${node.config.recipientField || 'unknown'}`;
        break;
      case 'end':
        message = node.config.endMessage || 'Workflow completed';
        break;
    }

    steps.push({
      nodeId,
      nodeTitle: ('title' in node.config ? node.config.title : '') || node.config.type,
      nodeType: node.config.type,
      status,
      message,
      duration,
      timestamp,
    });

    timestamp += duration;
  }

  const totalDuration = steps.reduce((sum, s) => sum + s.duration, 0);
  const success = steps.every(s => s.status !== 'error');

  return { success, steps, totalDuration };
}

export async function simulateWorkflow(
  workflow: SerializedWorkflow,
): Promise<SimulationResult> {
  return mockPost(workflow, runSimulation, 600);
}

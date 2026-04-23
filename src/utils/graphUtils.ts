// ─── Graph Utility Functions ─────────────────────────────────────────────────
// Pure functions for adjacency list construction, BFS traversal, and cycle detection.

export type AdjacencyList = Record<string, string[]>;

interface EdgeLike {
  source: string;
  target: string;
}

export function buildAdjacencyList(
  nodeIds: string[],
  edges: EdgeLike[],
): AdjacencyList {
  const adj: AdjacencyList = {};
  for (const id of nodeIds) {
    adj[id] = [];
  }
  for (const edge of edges) {
    if (adj[edge.source]) {
      adj[edge.source].push(edge.target);
    }
  }
  return adj;
}

export function buildReverseAdjacencyList(
  nodeIds: string[],
  edges: EdgeLike[],
): AdjacencyList {
  const adj: AdjacencyList = {};
  for (const id of nodeIds) {
    adj[id] = [];
  }
  for (const edge of edges) {
    if (adj[edge.target]) {
      adj[edge.target].push(edge.source);
    }
  }
  return adj;
}

export function bfs(startId: string, adjacency: AdjacencyList): string[] {
  const visited = new Set<string>();
  const queue: string[] = [startId];
  const order: string[] = [];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);
    order.push(current);

    const neighbors = adjacency[current] ?? [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        queue.push(neighbor);
      }
    }
  }

  return order;
}

export function getReachableNodes(
  startId: string,
  adjacency: AdjacencyList,
): Set<string> {
  return new Set(bfs(startId, adjacency));
}

export function hasCycle(adjacency: AdjacencyList): boolean {
  const WHITE = 0;
  const GRAY = 1;
  const BLACK = 2;

  const color: Record<string, number> = {};
  for (const node of Object.keys(adjacency)) {
    color[node] = WHITE;
  }

  function dfs(node: string): boolean {
    color[node] = GRAY;
    for (const neighbor of adjacency[node] ?? []) {
      if (color[neighbor] === GRAY) return true;
      if (color[neighbor] === WHITE && dfs(neighbor)) return true;
    }
    color[node] = BLACK;
    return false;
  }

  for (const node of Object.keys(adjacency)) {
    if (color[node] === WHITE) {
      if (dfs(node)) return true;
    }
  }

  return false;
}

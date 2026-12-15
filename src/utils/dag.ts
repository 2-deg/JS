export interface DagNode {
  id: string;
  prerequisites: string[];
}

export interface DagCheckResult {
  valid: boolean;
  order: string[];
  cycles: string[];
  missingPrerequisites: Array<{ nodeId: string; missingId: string }>;
}

export function analyzeDag(nodes: DagNode[]): DagCheckResult {
  const idSet = new Set(nodes.map((n) => n.id));
  const missingPrerequisites: Array<{ nodeId: string; missingId: string }> = [];

  const inDegree = new Map<string, number>();
  const adjacency = new Map<string, string[]>();

  for (const node of nodes) {
    inDegree.set(node.id, 0);
    adjacency.set(node.id, []);
  }

  for (const node of nodes) {
    for (const pre of node.prerequisites) {
      if (!idSet.has(pre)) {
        missingPrerequisites.push({ nodeId: node.id, missingId: pre });
        continue;
      }
      adjacency.get(pre)!.push(node.id);
      inDegree.set(node.id, (inDegree.get(node.id) ?? 0) + 1);
    }
  }

  const queue: string[] = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(id);
  }

  const order: string[] = [];
  while (queue.length > 0) {
    const current = queue.shift()!;
    order.push(current);
    for (const next of adjacency.get(current) ?? []) {
      const updated = (inDegree.get(next) ?? 0) - 1;
      inDegree.set(next, updated);
      if (updated === 0) queue.push(next);
    }
  }

  const cycles = nodes.map((n) => n.id).filter((id) => !order.includes(id));

  return {
    valid: cycles.length === 0 && missingPrerequisites.length === 0,
    order,
    cycles,
    missingPrerequisites,
  };
}

export function getTransitivePrerequisites(nodeId: string, nodes: DagNode[]): string[] {
  const map = new Map(nodes.map((n) => [n.id, n.prerequisites]));
  const visited = new Set<string>();
  const stack = [...(map.get(nodeId) ?? [])];
  while (stack.length > 0) {
    const cur = stack.pop()!;
    if (visited.has(cur)) continue;
    visited.add(cur);
    for (const p of map.get(cur) ?? []) {
      if (!visited.has(p)) stack.push(p);
    }
  }
  return [...visited].sort();
}

export function getDirectDependents(nodeId: string, nodes: DagNode[]): string[] {
  return nodes.filter((n) => n.prerequisites.includes(nodeId)).map((n) => n.id);
}

// ─── Node Configuration Types (Discriminated Union) ─────────────────────────
// Each node type has a distinct config shape, discriminated on the `type` field.
// This enables exhaustive type narrowing in validators, forms, and serializers.

export interface StartNodeConfig {
  type: 'start';
  title: string;
  metadata: Record<string, string>;
}

export interface TaskNodeConfig {
  type: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Record<string, string>;
}

export interface ApprovalNodeConfig {
  type: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedNodeConfig {
  type: 'automated';
  title: string;
  actionId: string;
  parameters: Record<string, string>;
}

export interface EndNodeConfig {
  type: 'end';
  endMessage: string;
  showSummary: boolean;
}

export interface NotificationNodeConfig {
  type: 'notification';
  title: string;
  channel: 'email' | 'slack' | 'sms';
  recipientField: string;
  templateId: string;
  message: string;
}

// ─── Union Type ──────────────────────────────────────────────────────────────

export type NodeConfig =
  | StartNodeConfig
  | TaskNodeConfig
  | ApprovalNodeConfig
  | AutomatedNodeConfig
  | EndNodeConfig
  | NotificationNodeConfig;

export type NodeType = NodeConfig['type'];

export const ALL_NODE_TYPES: NodeType[] = [
  'start',
  'task',
  'approval',
  'automated',
  'end',
  'notification',
];

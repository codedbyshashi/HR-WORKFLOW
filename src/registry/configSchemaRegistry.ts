import type { NodeConfig, NodeType, TaskNodeConfig, ApprovalNodeConfig, AutomatedNodeConfig, StartNodeConfig, EndNodeConfig, NotificationNodeConfig } from '../types/nodes';
import type { NodeFormSchema } from '../types/formSchema';
import { fetchAutomations } from '../services/automationService';

// ─── Config Schema Registry ─────────────────────────────────────────────────
// Single source of truth for each node type:
//   - Visual metadata (label, icon, color)
//   - Default config values
//   - Form field schema (drives FormRenderer)
//   - Validation function (returns per-field errors)

export interface NodeSchemaEntry {
  label: string;
  icon: string;
  color: string;
  defaultConfig: NodeConfig;
  fields: NodeFormSchema;
  validate: (config: NodeConfig) => Record<string, string>;
}

export const configSchemaRegistry: Record<NodeType, NodeSchemaEntry> = {
  start: {
    label: 'Start',
    icon: '▶',
    color: '#22C55E',
    defaultConfig: { type: 'start', title: 'Start', metadata: {} },
    fields: [
      { key: 'title', label: 'Workflow Title', type: 'text', required: true, placeholder: 'e.g. Employee Onboarding' },
      { key: 'metadata', label: 'Metadata', type: 'key-value', keyPlaceholder: 'Key', valuePlaceholder: 'Value' },
    ],
    validate: (config) => {
      const errors: Record<string, string> = {};
      const c = config as StartNodeConfig;
      if (!c.title.trim()) errors.title = 'Workflow title is required';
      return errors;
    },
  },

  task: {
    label: 'Task',
    icon: '📋',
    color: '#3B82F6',
    defaultConfig: { type: 'task', title: '', description: '', assignee: '', dueDate: '', customFields: {} },
    fields: [
      { key: 'title', label: 'Task Title', type: 'text', required: true, placeholder: 'e.g. Review documents' },
      { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Task details...' },
      {
        key: 'assignee',
        label: 'Assignee',
        type: 'select',
        options: [
          { value: '', label: 'Select assignee...' },
          { value: 'hr_manager', label: 'HR Manager' },
          { value: 'team_lead', label: 'Team Lead' },
          { value: 'employee', label: 'Employee' },
          { value: 'department_head', label: 'Department Head' },
        ],
      },
      { key: 'dueDate', label: 'Due Date', type: 'date' },
      { key: 'customFields', label: 'Custom Fields', type: 'key-value', keyPlaceholder: 'Field name', valuePlaceholder: 'Value' },
    ],
    validate: (config) => {
      const errors: Record<string, string> = {};
      const c = config as TaskNodeConfig;
      if (!c.title.trim()) errors.title = 'Title is required';
      return errors;
    },
  },

  approval: {
    label: 'Approval',
    icon: '✅',
    color: '#F59E0B',
    defaultConfig: { type: 'approval', title: '', approverRole: '', autoApproveThreshold: 0 },
    fields: [
      { key: 'title', label: 'Approval Title', type: 'text', required: true, placeholder: 'e.g. Manager Approval' },
      {
        key: 'approverRole',
        label: 'Approver Role',
        type: 'select',
        required: true,
        options: [
          { value: '', label: 'Select role...' },
          { value: 'hr_manager', label: 'HR Manager' },
          { value: 'team_lead', label: 'Team Lead' },
          { value: 'department_head', label: 'Department Head' },
          { value: 'cto', label: 'CTO' },
        ],
      },
      { key: 'autoApproveThreshold', label: 'Auto-approve Threshold (days)', type: 'number', min: 0, max: 30, step: 1, helpText: 'Auto-approve if no response after N days (0 = disabled)' },
    ],
    validate: (config) => {
      const errors: Record<string, string> = {};
      const c = config as ApprovalNodeConfig;
      if (!c.title.trim()) errors.title = 'Title is required';
      if (!c.approverRole) errors.approverRole = 'Approver role is required';
      return errors;
    },
  },

  automated: {
    label: 'Automated',
    icon: '⚡',
    color: '#8B5CF6',
    defaultConfig: { type: 'automated', title: '', actionId: '', parameters: {} },
    fields: [
      { key: 'title', label: 'Step Title', type: 'text', required: true, placeholder: 'e.g. Send welcome email' },
      {
        key: 'actionId',
        label: 'Action',
        type: 'select',
        required: true,
        options: async () => {
          const actions = await fetchAutomations();
          return [
            { value: '', label: 'Select action...' },
            ...actions.map(a => ({ value: a.id, label: a.label })),
          ];
        },
      },
      {
        key: 'parameters',
        label: 'Parameters',
        type: 'dynamic-params',
        dependsOn: 'actionId',
        paramResolver: async (actionId: string) => {
          const actions = await fetchAutomations();
          return actions.find(a => a.id === actionId)?.params ?? [];
        },
      },
    ],
    validate: (config) => {
      const errors: Record<string, string> = {};
      const c = config as AutomatedNodeConfig;
      if (!c.title.trim()) errors.title = 'Title is required';
      if (!c.actionId) errors.actionId = 'Select an action';
      return errors;
    },
  },

  end: {
    label: 'End',
    icon: '⏹',
    color: '#EF4444',
    defaultConfig: { type: 'end', endMessage: 'Workflow complete', showSummary: true },
    fields: [
      { key: 'endMessage', label: 'End Message', type: 'textarea', placeholder: 'Message shown when workflow ends...' },
      { key: 'showSummary', label: 'Show Summary Report', type: 'boolean', helpText: 'Generate a summary of all completed steps' },
    ],
    validate: (config) => {
      const errors: Record<string, string> = {};
      const c = config as EndNodeConfig;
      if (!c.endMessage.trim()) errors.endMessage = 'End message is required';
      return errors;
    },
  },

  notification: {
    label: 'Notification',
    icon: '🔔',
    color: '#EC4899',
    defaultConfig: { type: 'notification', title: '', channel: 'email', recipientField: '', templateId: '', message: '' },
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, placeholder: 'e.g. Welcome notification' },
      {
        key: 'channel',
        label: 'Channel',
        type: 'select',
        required: true,
        options: [
          { value: 'email', label: 'Email' },
          { value: 'slack', label: 'Slack' },
          { value: 'sms', label: 'SMS' },
        ],
      },
      { key: 'recipientField', label: 'Recipient', type: 'text', required: true, placeholder: 'e.g. employee.email' },
      { key: 'templateId', label: 'Template ID', type: 'text', placeholder: 'Optional template ID' },
      {
        key: 'message',
        label: 'Message',
        type: 'textarea',
        placeholder: 'Notification body...',
        visible: (config) => !config.templateId,
      },
    ],
    validate: (config) => {
      const errors: Record<string, string> = {};
      const c = config as NotificationNodeConfig;
      if (!c.title.trim()) errors.title = 'Title is required';
      if (!c.recipientField.trim()) errors.recipientField = 'Recipient is required';
      if (!c.templateId && !c.message.trim()) errors.message = 'Message or template is required';
      return errors;
    },
  },
};

import { mockGet } from './api';

// ─── Automation Action Types ─────────────────────────────────────────────────

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'update_record', label: 'Update HR Record', params: ['recordId', 'field', 'value'] },
  { id: 'slack_notify', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'schedule_meeting', label: 'Schedule Meeting', params: ['attendees', 'date', 'duration'] },
];

// ─── Service ─────────────────────────────────────────────────────────────────

let cachedActions: AutomationAction[] | null = null;

export async function fetchAutomations(): Promise<AutomationAction[]> {
  if (cachedActions) return cachedActions;
  const result = await mockGet(MOCK_AUTOMATIONS, 300);
  cachedActions = result;
  return result;
}

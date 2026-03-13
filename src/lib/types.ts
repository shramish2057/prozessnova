export type LeadStatus =
  | "listed"
  | "emailed"
  | "no_response"
  | "not_interested"
  | "in_discussion"
  | "proposal_sent"
  | "in_work"
  | "processed_paid"
  | "processed_not_paid";

export type LeadSource = "auto_scraped" | "manual" | "imported" | "referral";

export type EmailStatus =
  | "draft"
  | "sent"
  | "delivered"
  | "opened"
  | "replied"
  | "bounced"
  | "follow_up_needed";

export type ProjectStatus =
  | "planning"
  | "in_progress"
  | "review"
  | "completed"
  | "on_hold"
  | "cancelled";

export type ProjectPriority = "low" | "medium" | "high" | "urgent";

export type WorkflowStage =
  | "lead_identified"
  | "outreach_sent"
  | "response_received"
  | "discussion"
  | "proposal_sent"
  | "agreement_reached"
  | "implementation_started"
  | "implementation_completed"
  | "invoice_sent"
  | "paid"
  | "unpaid";

export interface BusinessLead {
  id: string;
  business_name: string;
  domain: string | null;
  industry: string | null;
  city: string | null;
  detected_missing_functionality: string | null;
  suggested_automation: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  lead_score: number;
  lead_source: LeadSource;
  status: LeadStatus;
  workflow_stage: WorkflowStage;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  lead_id: string;
  name: string | null;
  role: string | null;
  email: string | null;
  phone: string | null;
  is_primary: boolean;
  created_at: string;
}

export interface Email {
  id: string;
  lead_id: string | null;
  to_email: string;
  from_email: string;
  subject: string;
  body_html: string | null;
  body_text: string | null;
  status: EmailStatus;
  resend_id: string | null;
  opened_at: string | null;
  replied_at: string | null;
  sent_at: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  project_name: string;
  lead_id: string | null;
  client_business: string;
  service_type: string | null;
  owner: string | null;
  start_date: string | null;
  due_date: string | null;
  priority: ProjectPriority;
  status: ProjectStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectTask {
  id: string;
  project_id: string;
  title: string;
  completed: boolean;
  sort_order: number;
  created_at: string;
}

export interface VoiceAgent {
  id: string;
  name: string;
  provider: string;
  phone_number: string | null;
  system_prompt: string | null;
  voice_id: string | null;
  is_active: boolean;
  config: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface CallLog {
  id: string;
  voice_agent_id: string | null;
  lead_id: string | null;
  phone_number: string | null;
  direction: "inbound" | "outbound";
  duration_seconds: number | null;
  transcript: string | null;
  summary: string | null;
  recording_url: string | null;
  provider_call_id: string | null;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  event_type: string;
  description: string | null;
  entity_type: string | null;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Integration {
  id: string;
  service_name: string;
  api_key_encrypted: string | null;
  config: Record<string, unknown>;
  is_active: boolean;
  last_tested_at: string | null;
  created_at: string;
  updated_at: string;
}

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  listed: "Erfasst",
  emailed: "Kontaktiert",
  no_response: "Keine Antwort",
  not_interested: "Kein Interesse",
  in_discussion: "Im Gespräch",
  proposal_sent: "Angebot gesendet",
  in_work: "In Bearbeitung",
  processed_paid: "Bezahlt",
  processed_not_paid: "Unbezahlt",
};

export const WORKFLOW_STAGE_LABELS: Record<WorkflowStage, string> = {
  lead_identified: "Lead identifiziert",
  outreach_sent: "Outreach gesendet",
  response_received: "Antwort erhalten",
  discussion: "Im Gespräch",
  proposal_sent: "Angebot gesendet",
  agreement_reached: "Vereinbarung",
  implementation_started: "Umsetzung gestartet",
  implementation_completed: "Umsetzung abgeschlossen",
  invoice_sent: "Rechnung gesendet",
  paid: "Bezahlt",
  unpaid: "Unbezahlt",
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  planning: "Planung",
  in_progress: "In Bearbeitung",
  review: "Review",
  completed: "Abgeschlossen",
  on_hold: "Pausiert",
  cancelled: "Abgebrochen",
};

export const DEFAULT_DELIVERABLES = [
  "Requirements gathered",
  "Workflow designed",
  "AI prompts created",
  "Automation built",
  "Integrations connected",
  "Testing completed",
  "Deployed",
  "Handed over",
  "Invoice sent",
  "Payment received",
];

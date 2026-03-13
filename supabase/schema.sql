-- ProzessNova Admin Portal Database Schema

-- ENUMS
CREATE TYPE lead_status AS ENUM (
  'listed',
  'emailed',
  'no_response',
  'not_interested',
  'in_discussion',
  'proposal_sent',
  'in_work',
  'processed_paid',
  'processed_not_paid'
);

CREATE TYPE lead_source AS ENUM (
  'auto_scraped',
  'manual',
  'imported',
  'referral'
);

CREATE TYPE email_status AS ENUM (
  'draft',
  'sent',
  'delivered',
  'opened',
  'replied',
  'bounced',
  'follow_up_needed'
);

CREATE TYPE project_status AS ENUM (
  'planning',
  'in_progress',
  'review',
  'completed',
  'on_hold',
  'cancelled'
);

CREATE TYPE project_priority AS ENUM (
  'low',
  'medium',
  'high',
  'urgent'
);

CREATE TYPE workflow_stage AS ENUM (
  'lead_identified',
  'outreach_sent',
  'response_received',
  'discussion',
  'proposal_sent',
  'agreement_reached',
  'implementation_started',
  'implementation_completed',
  'invoice_sent',
  'paid',
  'unpaid'
);

-- TABLES

CREATE TABLE business_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name TEXT NOT NULL,
  domain TEXT,
  industry TEXT,
  city TEXT,
  detected_missing_functionality TEXT,
  suggested_automation TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  lead_score INTEGER DEFAULT 0 CHECK (lead_score >= 0 AND lead_score <= 100),
  lead_source lead_source DEFAULT 'manual',
  status lead_status DEFAULT 'listed',
  workflow_stage workflow_stage DEFAULT 'lead_identified',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES business_leads(id) ON DELETE CASCADE,
  name TEXT,
  role TEXT,
  email TEXT,
  phone TEXT,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE emails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES business_leads(id) ON DELETE SET NULL,
  to_email TEXT NOT NULL,
  from_email TEXT DEFAULT 'kontakt@prozessnova.de',
  subject TEXT NOT NULL,
  body_html TEXT,
  body_text TEXT,
  status email_status DEFAULT 'draft',
  resend_id TEXT,
  opened_at TIMESTAMPTZ,
  replied_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_name TEXT NOT NULL,
  lead_id UUID REFERENCES business_leads(id) ON DELETE SET NULL,
  client_business TEXT NOT NULL,
  service_type TEXT,
  owner TEXT,
  start_date DATE,
  due_date DATE,
  priority project_priority DEFAULT 'medium',
  status project_status DEFAULT 'planning',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE project_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE voice_agents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  provider TEXT DEFAULT 'vapi',
  phone_number TEXT,
  system_prompt TEXT,
  voice_id TEXT,
  is_active BOOLEAN DEFAULT true,
  config JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE call_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  voice_agent_id UUID REFERENCES voice_agents(id) ON DELETE SET NULL,
  lead_id UUID REFERENCES business_leads(id) ON DELETE SET NULL,
  phone_number TEXT,
  direction TEXT CHECK (direction IN ('inbound', 'outbound')),
  duration_seconds INTEGER,
  transcript TEXT,
  summary TEXT,
  recording_url TEXT,
  provider_call_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL,
  description TEXT,
  entity_type TEXT,
  entity_id UUID,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name TEXT NOT NULL UNIQUE,
  api_key_encrypted TEXT,
  config JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT false,
  last_tested_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- INDEXES
CREATE INDEX idx_leads_status ON business_leads(status);
CREATE INDEX idx_leads_city ON business_leads(city);
CREATE INDEX idx_leads_industry ON business_leads(industry);
CREATE INDEX idx_leads_domain ON business_leads(domain);
CREATE INDEX idx_leads_email ON business_leads(contact_email);
CREATE INDEX idx_leads_phone ON business_leads(contact_phone);
CREATE INDEX idx_leads_created ON business_leads(created_at DESC);
CREATE INDEX idx_emails_lead ON emails(lead_id);
CREATE INDEX idx_emails_status ON emails(status);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_lead ON projects(lead_id);
CREATE INDEX idx_activity_created ON activity_logs(created_at DESC);
CREATE INDEX idx_activity_entity ON activity_logs(entity_type, entity_id);
CREATE INDEX idx_call_logs_agent ON call_logs(voice_agent_id);

-- UPDATED_AT TRIGGER
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_leads_updated BEFORE UPDATE ON business_leads FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER tr_projects_updated BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER tr_voice_agents_updated BEFORE UPDATE ON voice_agents FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER tr_integrations_updated BEFORE UPDATE ON integrations FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- SEED DEFAULT INTEGRATIONS
INSERT INTO integrations (service_name, config) VALUES
  ('gemini', '{"model": "gemini-2.0-flash"}'),
  ('resend', '{}'),
  ('twilio', '{}'),
  ('vapi', '{}'),
  ('elevenlabs', '{}'),
  ('n8n', '{"base_url": ""}');

-- SEED DEFAULT SETTINGS
INSERT INTO settings (key, value) VALUES
  ('target_regions', '["Frankfurt", "Mannheim", "Ludwigshafen", "Frankenthal", "Mainz", "Heidelberg"]'),
  ('target_industries', '["clinics", "dental_clinics", "restaurants", "smes", "local_services", "legal_offices", "real_estate", "trade_businesses"]'),
  ('daily_lead_limit', '20'),
  ('company_info', '{"name": "ProzessNova", "address": "Gutenbergstraße 5, 67227 Frankenthal", "phone": "+491779572891", "email": "kontakt@prozessnova.de"}');

-- DEFAULT PROJECT TASK TEMPLATES
-- These get inserted when a new project is created

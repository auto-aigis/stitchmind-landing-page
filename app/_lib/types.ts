export interface User {
  id: string;
  email: string;
  display_name?: string;
  tier: 'free' | 'maker' | 'pro';
  created_at: string;
}

export interface Subscription {
  tier: string;
  status: string;
  billing_interval?: string;
  current_period_end?: string;
  wip_used: number;
  wip_limit: number;
}

export interface ParsedRow {
  row_number: number;
  instruction: string;
  is_flagged: boolean;
  flag_type?: 'review' | 'sizing';
}

export interface ParsedPattern {
  id: string;
  rows: ParsedRow[];
  has_sizing_notes: boolean;
  created_at: string;
}

export interface Yarn {
  id: string;
  name: string;
  brand: string;
  weight_category: string;
  fiber_content: string;
  care_instructions: string;
  price_range_low: number;
  price_range_high: number;
  is_premium: boolean;
}

export interface Project {
  id: string;
  user_id: string;
  pattern_id: string;
  title: string;
  current_row: number;
  notes: string;
  share_token?: string;
  created_at: string;
  updated_at: string;
  rows: ProjectRow[];
}

export interface ProjectRow {
  id: string;
  row_number: number;
  instruction: string;
  is_flagged: boolean;
  flag_type?: string;
  is_complete: boolean;
}

export interface CheckoutResponse {
  price_id: string;
  client_token: string;
}

export interface VerificationResponse {
  status: string;
  tier: string;
}

export interface ApiKeyStatus {
  has_key: boolean;
  masked_key?: string;
}

export interface ShareResponse {
  share_url: string;
  token: string;
}

export interface ExportResponse {
  content: string;
  content_type: string;
}
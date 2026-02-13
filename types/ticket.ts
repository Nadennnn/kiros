export enum TicketStatus {
  PENDING = "pending",
  PROCESSING = "processing",
  PROCESSED = "processed",
  ERROR = "error",
  RESOLVED = "resolved",
}

export enum TicketCategory {
  BILLING = "Billing",
  TECHNICAL = "Technical",
  FEATURE_REQUEST = "Feature Request",
}

export enum TicketUrgency {
  HIGH = "High",
  MEDIUM = "Medium",
  LOW = "Low",
}

export interface Ticket {
  id: number;
  content: string;
  status: TicketStatus;
  category: TicketCategory | null;
  sentiment_score: number | null;
  urgency: TicketUrgency | null;
  ai_draft: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface CreateTicketRequest {
  content: string;
}

export interface UpdateTicketRequest {
  ai_draft?: string;
  status?: TicketStatus;
}

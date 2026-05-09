import type { MessageType } from "@prisma/client";

export type HermesIntent =
  | "order"
  | "pricing"
  | "complaint"
  | "faq"
  | "delivery_status"
  | "custom_request"
  | "unknown";

export type HermesChannel = "whatsapp" | "telegram" | "dashboard";

export type IncomingHermesMessage = {
  channel: HermesChannel;
  customerPhone: string;
  customerName?: string;
  messageType: MessageType;
  content: string;
  transcript?: string;
  whatsappMessageId?: string;
  mediaId?: string;
  mimeType?: string;
};

export type CustomerMemorySnapshot = {
  customerId: string;
  phone: string;
  name?: string | null;
  preferredLanguage?: string | null;
  memories: Array<{
    key: string;
    value: string;
  }>;
  recentMessages: Array<{
    role: string;
    type: string;
    content: string;
    transcript?: string | null;
    createdAt: Date;
  }>;
};

export type IntentResult = {
  intent: HermesIntent;
  confidence: number;
  language: "english" | "tanglish" | "tamil" | "unknown";
  summary: string;
};

export type OrderItem = {
  item: string;
  quantity?: number;
  notes?: string;
};

export type OrderDraft = {
  hasOrder: boolean;
  items: OrderItem[];
  fulfillment?: "delivery" | "pickup" | "unknown";
  date?: string;
  time?: string;
  missingFields: string[];
  estimatedTotal?: number;
  notes?: string;
};

export type ComplaintSignal = {
  isComplaint: boolean;
  angry: boolean;
  urgent: boolean;
  reason?: string;
};

export type HermesRunResult = {
  customerId: string;
  replyText: string;
  intent: IntentResult;
  order?: OrderDraft;
  complaint: ComplaintSignal;
  shouldAlertOwner: boolean;
};

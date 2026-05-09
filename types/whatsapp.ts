export type WhatsAppWebhookPayload = {
  object?: string;
  entry?: WhatsAppEntry[];
};

export type WhatsAppEntry = {
  id: string;
  changes: WhatsAppChange[];
};

export type WhatsAppChange = {
  field: string;
  value: {
    messaging_product?: "whatsapp";
    metadata?: {
      display_phone_number?: string;
      phone_number_id?: string;
    };
    contacts?: Array<{
      profile?: {
        name?: string;
      };
      wa_id?: string;
    }>;
    messages?: WhatsAppIncomingMessage[];
    statuses?: unknown[];
  };
};

export type WhatsAppIncomingMessage = {
  from: string;
  id: string;
  timestamp: string;
  type: "text" | "audio" | string;
  text?: {
    body: string;
  };
  audio?: {
    id: string;
    mime_type?: string;
    sha256?: string;
    voice?: boolean;
  };
};

export type NormalizedWhatsAppMessage = {
  from: string;
  name?: string;
  id: string;
  type: "text" | "audio";
  text?: string;
  mediaId?: string;
  mimeType?: string;
};

import type {
  NormalizedWhatsAppMessage,
  WhatsAppWebhookPayload
} from "@/types/whatsapp";

export function receiveMessage(
  payload: WhatsAppWebhookPayload
): NormalizedWhatsAppMessage[] {
  const messages: NormalizedWhatsAppMessage[] = [];

  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const contact = change.value.contacts?.[0];

      for (const message of change.value.messages ?? []) {
        if (message.type === "text" && message.text?.body) {
          messages.push({
            from: message.from,
            name: contact?.profile?.name,
            id: message.id,
            type: "text",
            text: message.text.body
          });
        }

        if (message.type === "audio" && message.audio?.id) {
          messages.push({
            from: message.from,
            name: contact?.profile?.name,
            id: message.id,
            type: "audio",
            mediaId: message.audio.id,
            mimeType: message.audio.mime_type
          });
        }
      }
    }
  }

  return messages;
}

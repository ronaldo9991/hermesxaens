import { escapeTelegramHtml, sendOwnerAlert } from "@/lib/telegram/client";
import type { ComplaintSignal, IntentResult, OrderDraft } from "@/types/hermes";

export async function sendHermesOwnerUpdate(input: {
  phone: string;
  type: "TEXT" | "VOICE";
  transcript?: string;
  message: string;
  reply: string;
  intent: IntentResult;
  order?: OrderDraft;
  complaint: ComplaintSignal;
}) {
  const title = input.complaint.urgent
    ? "🚨 Urgent Complaint"
    : input.intent.intent === "order"
      ? "🎂 New Order"
      : "🤖 Hermes Update";

  const lines = [
    `<b>${title}</b>`,
    "",
    `<b>Customer:</b> ${escapeTelegramHtml(input.phone)}`,
    `<b>Type:</b> ${input.type}`,
    `<b>Intent:</b> ${escapeTelegramHtml(input.intent.intent)}`,
    input.transcript
      ? `<b>Transcript:</b> ${escapeTelegramHtml(input.transcript)}`
      : `<b>Message:</b> ${escapeTelegramHtml(input.message)}`,
    input.order?.items.length
      ? `<b>Items:</b> ${escapeTelegramHtml(
          input.order.items.map((item) => `${item.quantity ?? 1} ${item.item}`).join(", ")
        )}`
      : null,
    input.complaint.isComplaint
      ? `<b>Complaint:</b> ${escapeTelegramHtml(input.complaint.reason ?? "Detected")}`
      : null,
    `<b>Hermes:</b> ${escapeTelegramHtml(input.reply)}`
  ].filter(Boolean);

  await sendOwnerAlert(lines.join("\n"));
}

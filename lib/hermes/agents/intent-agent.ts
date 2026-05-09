import { z } from "zod";
import { generateJson } from "@/lib/openai/json";
import type { CustomerMemorySnapshot, IntentResult } from "@/types/hermes";

const intentSchema = z.object({
  intent: z.enum([
    "order",
    "pricing",
    "complaint",
    "faq",
    "delivery_status",
    "custom_request",
    "unknown"
  ]),
  confidence: z.number().min(0).max(1),
  language: z.enum(["english", "tanglish", "tamil", "unknown"]),
  summary: z.string()
});

export async function detectIntent(input: {
  message: string;
  memory: CustomerMemorySnapshot;
}): Promise<IntentResult> {
  return generateJson({
    schema: intentSchema,
    fallback: {
      intent: fallbackIntent(input.message),
      confidence: 0.45,
      language: fallbackLanguage(input.message),
      summary: input.message.slice(0, 180)
    },
    system:
      "You are Hermes Intent Agent. Detect the customer's business intent for an Indian bakery or restaurant WhatsApp conversation.",
    user: JSON.stringify({
      customer: {
        phone: input.memory.phone,
        preferredLanguage: input.memory.preferredLanguage
      },
      recentMessages: input.memory.recentMessages.slice(-4),
      message: input.message,
      allowedIntents: [
        "order",
        "pricing",
        "complaint",
        "faq",
        "delivery_status",
        "custom_request",
        "unknown"
      ]
    })
  });
}

function fallbackIntent(message: string): IntentResult["intent"] {
  const lower = message.toLowerCase();

  if (/(order|book|need|want|cake|pizza|biriyani|biryani|parcel|delivery|pickup)/.test(lower)) {
    return "order";
  }

  if (/(price|rate|cost|menu|evlo|evalo|how much)/.test(lower)) {
    return "pricing";
  }

  if (/(late|bad|angry|refund|wrong|complaint|not received|mosam)/.test(lower)) {
    return "complaint";
  }

  if (/(where|status|track|delivered)/.test(lower)) {
    return "delivery_status";
  }

  return "unknown";
}

function fallbackLanguage(message: string): IntentResult["language"] {
  const lower = message.toLowerCase();

  if (/[அ-ஹ]/.test(message)) return "tamil";
  if (/(enna|evlo|sapadu|venum|illa|iruka|bro|anna|akka)/.test(lower)) return "tanglish";

  return "english";
}

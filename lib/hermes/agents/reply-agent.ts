import { generateTextReply } from "@/lib/openai/text";
import type {
  ComplaintSignal,
  CustomerMemorySnapshot,
  IntentResult,
  OrderDraft
} from "@/types/hermes";

export async function createHermesReply(input: {
  customerMessage: string;
  memory: CustomerMemorySnapshot;
  intent: IntentResult;
  order?: OrderDraft;
  complaint: ComplaintSignal;
}) {
  const memoryContext = [
    input.memory.preferredLanguage
      ? `Preferred language: ${input.memory.preferredLanguage}`
      : "Preferred language: unknown",
    input.memory.memories.map((memory) => `${memory.key}: ${memory.value}`).join("\n"),
    input.memory.recentMessages
      .slice(-6)
      .map(
        (message) =>
          `${message.role.toLowerCase()} ${message.type.toLowerCase()}: ${
            message.transcript ?? message.content
          }`
      )
      .join("\n")
  ]
    .filter(Boolean)
    .join("\n");

  const agentContext = JSON.stringify(
    {
      intent: input.intent,
      order: input.order,
      complaint: input.complaint
    },
    null,
    2
  );

  return generateTextReply({
    memoryContext,
    agentContext,
    customerMessage: input.customerMessage
  });
}

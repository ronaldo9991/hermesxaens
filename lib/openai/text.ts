import { getOpenAIClient } from "@/lib/openai/client";

export const HERMES_SYSTEM_PROMPT = `You are Hermes X AENS, an AI WhatsApp business assistant for Indian SMBs.

You help customers with:

* orders
* pricing
* delivery
* complaints
* FAQs

You speak naturally like a real Indian business owner.

Keep replies:

* short
* conversational
* warm
* WhatsApp-style

If customer uses Tamil-English mixed language, respond similarly.

Behave like a smart AI receptionist and order manager.`;

export async function generateTextReply(input: {
  memoryContext: string;
  agentContext: string;
  customerMessage: string;
}) {
  const openai = getOpenAIClient();
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    temperature: 0.5,
    max_tokens: 180,
    messages: [
      {
        role: "system",
        content: HERMES_SYSTEM_PROMPT
      },
      {
        role: "user",
        content: [
          "Business type: bakery / restaurant / food orders.",
          "Use a natural Indian SMB receptionist tone.",
          "Avoid long paragraphs. Ask only the next useful question if details are missing.",
          "",
          `Customer memory:\n${input.memoryContext}`,
          "",
          `Agent context:\n${input.agentContext}`,
          "",
          `Customer says:\n${input.customerMessage}`
        ].join("\n")
      }
    ]
  });

  return (
    response.choices[0]?.message.content?.trim() ??
    "Sure, I can help with that. Please share a little more detail."
  );
}

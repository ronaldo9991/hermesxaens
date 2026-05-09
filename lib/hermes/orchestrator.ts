import { MessageRole, MessageType, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { logger } from "@/lib/logger";
import { detectComplaint } from "@/lib/hermes/agents/complaint-agent";
import { detectIntent } from "@/lib/hermes/agents/intent-agent";
import { saveCustomerMemory } from "@/lib/hermes/agents/memory-agent";
import { extractOrderDraft, shouldCreateOrder } from "@/lib/hermes/agents/order-agent";
import { createHermesReply } from "@/lib/hermes/agents/reply-agent";
import { receiveCustomer } from "@/lib/hermes/agents/receptionist-agent";
import { sendHermesOwnerUpdate } from "@/lib/hermes/owner-alerts";
import type { HermesRunResult, IncomingHermesMessage } from "@/types/hermes";

export async function processIncomingMessage(
  message: IncomingHermesMessage
): Promise<HermesRunResult> {
  const customerMessage = message.transcript ?? message.content;
  const memory = await receiveCustomer(message);

  await prisma.message.create({
    data: {
      customerId: memory.customerId,
      role: MessageRole.CUSTOMER,
      type: message.messageType,
      content: message.content,
      transcript: message.transcript,
      metadata: {
        channel: message.channel,
        whatsappMessageId: message.whatsappMessageId,
        mediaId: message.mediaId,
        mimeType: message.mimeType
      } satisfies Prisma.InputJsonObject
    }
  });

  const [intent, complaint] = await Promise.all([
    detectIntent({
      message: customerMessage,
      memory
    }),
    detectComplaint(customerMessage)
  ]);

  const order =
    intent.intent === "order" || /order|cake|food|delivery|pickup/i.test(customerMessage)
      ? await extractOrderDraft({
          message: customerMessage,
          memory
        })
      : undefined;

  if (order && shouldCreateOrder(order)) {
    await prisma.order.create({
      data: {
        customerId: memory.customerId,
        items: order.items as unknown as Prisma.InputJsonValue,
        total:
          typeof order.estimatedTotal === "number"
            ? new Prisma.Decimal(order.estimatedTotal)
            : undefined,
        notes: order.notes,
        status: order.missingFields.length === 0 ? "CONFIRMED" : "DRAFT"
      }
    });
  }

  let replyText: string;

  try {
    replyText = await createHermesReply({
      customerMessage,
      memory,
      intent,
      order,
      complaint
    });
  } catch (error) {
    logger.error("Reply generation failed", {
      error: error instanceof Error ? error.message : error
    });
    replyText =
      "Sure, I noted this. I’ll check and update you shortly. Please share any extra details also.";
  }

  await prisma.message.create({
    data: {
      customerId: memory.customerId,
      role: MessageRole.ASSISTANT,
      type: message.messageType === MessageType.VOICE ? MessageType.VOICE : MessageType.TEXT,
      content: replyText,
      metadata: {
        channel: message.channel,
        intent: intent.intent,
        order: order ?? null,
        complaint
      } satisfies Prisma.InputJsonObject
    }
  });

  await saveCustomerMemory({
    customerId: memory.customerId,
    intent,
    order,
    complaint
  });

  const shouldAlertOwner =
    intent.intent === "order" || complaint.isComplaint || complaint.urgent;

  await sendHermesOwnerUpdate({
    phone: message.customerPhone,
    type: message.messageType,
    transcript: message.transcript,
    message: message.content,
    reply: replyText,
    intent,
    order,
    complaint
  });

  return {
    customerId: memory.customerId,
    replyText,
    intent,
    order,
    complaint,
    shouldAlertOwner
  };
}

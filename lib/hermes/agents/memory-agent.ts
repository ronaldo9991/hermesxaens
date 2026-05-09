import { prisma } from "@/lib/db/prisma";
import type { ComplaintSignal, IntentResult, OrderDraft } from "@/types/hermes";

export async function saveCustomerMemory(input: {
  customerId: string;
  intent: IntentResult;
  order?: OrderDraft;
  complaint: ComplaintSignal;
}) {
  const writes: Promise<unknown>[] = [
    prisma.customer.update({
      where: {
        id: input.customerId
      },
      data: {
        preferredLanguage:
          input.intent.language === "unknown" ? undefined : input.intent.language
      }
    }),
    upsertMemory(input.customerId, "last_intent", input.intent.intent),
    upsertMemory(input.customerId, "last_summary", input.intent.summary)
  ];

  if (input.order?.hasOrder && input.order.items.length > 0) {
    writes.push(
      upsertMemory(
        input.customerId,
        "last_order_items",
        input.order.items.map((item) => `${item.quantity ?? 1} ${item.item}`).join(", ")
      )
    );
  }

  if (input.complaint.isComplaint) {
    writes.push(
      upsertMemory(
        input.customerId,
        "last_complaint",
        input.complaint.reason ?? "Customer raised a complaint"
      )
    );
  }

  await Promise.all(writes);
}

function upsertMemory(customerId: string, key: string, value: string) {
  return prisma.memory.upsert({
    where: {
      customerId_key: {
        customerId,
        key
      }
    },
    update: {
      value
    },
    create: {
      customerId,
      key,
      value
    }
  });
}

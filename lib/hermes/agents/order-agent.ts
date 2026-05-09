import { z } from "zod";
import { generateJson } from "@/lib/openai/json";
import type { CustomerMemorySnapshot, OrderDraft } from "@/types/hermes";

const orderSchema = z.object({
  hasOrder: z.boolean(),
  items: z.array(
    z.object({
      item: z.string(),
      quantity: z.number().optional(),
      notes: z.string().optional()
    })
  ),
  fulfillment: z.enum(["delivery", "pickup", "unknown"]).optional(),
  date: z.string().optional(),
  time: z.string().optional(),
  missingFields: z.array(z.string()),
  estimatedTotal: z.number().optional(),
  notes: z.string().optional()
});

export async function extractOrderDraft(input: {
  message: string;
  memory: CustomerMemorySnapshot;
}): Promise<OrderDraft> {
  return generateJson({
    schema: orderSchema,
    fallback: {
      hasOrder: false,
      items: [],
      missingFields: []
    },
    system:
      "You are Hermes Order Agent. Extract food, bakery, restaurant order details from Indian WhatsApp messages. Do not invent prices.",
    user: JSON.stringify({
      message: input.message,
      customerMemory: input.memory.memories,
      recentMessages: input.memory.recentMessages.slice(-6),
      requiredFields: ["item", "quantity", "delivery_or_pickup", "date", "time"]
    })
  });
}

export function shouldCreateOrder(order: OrderDraft) {
  return order.hasOrder && order.items.length > 0;
}

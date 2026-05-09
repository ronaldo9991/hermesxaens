import { prisma } from "@/lib/db/prisma";
import type { CustomerMemorySnapshot, IncomingHermesMessage } from "@/types/hermes";

export async function receiveCustomer(
  message: IncomingHermesMessage
): Promise<CustomerMemorySnapshot> {
  const customer = await prisma.customer.upsert({
    where: {
      phone: message.customerPhone
    },
    update: {
      name: message.customerName
    },
    create: {
      phone: message.customerPhone,
      name: message.customerName
    }
  });

  const [memories, recentMessages] = await Promise.all([
    prisma.memory.findMany({
      where: {
        customerId: customer.id
      },
      orderBy: {
        updatedAt: "desc"
      },
      take: 12
    }),
    prisma.message.findMany({
      where: {
        customerId: customer.id
      },
      orderBy: {
        createdAt: "desc"
      },
      take: 10
    })
  ]);

  return {
    customerId: customer.id,
    phone: customer.phone,
    name: customer.name,
    preferredLanguage: customer.preferredLanguage,
    memories: memories.map((memory) => ({
      key: memory.key,
      value: memory.value
    })),
    recentMessages: recentMessages.reverse().map((item) => ({
      role: item.role,
      type: item.type,
      content: item.content,
      transcript: item.transcript,
      createdAt: item.createdAt
    }))
  };
}

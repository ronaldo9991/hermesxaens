import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { escapeTelegramHtml, sendOwnerAlert } from "@/lib/telegram/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const since = new Date();
  since.setHours(0, 0, 0, 0);

  const [orders, complaints, messages, customers] = await Promise.all([
    prisma.order.count({
      where: {
        createdAt: {
          gte: since
        }
      }
    }),
    prisma.memory.count({
      where: {
        key: "last_complaint",
        updatedAt: {
          gte: since
        }
      }
    }),
    prisma.message.count({
      where: {
        createdAt: {
          gte: since
        }
      }
    }),
    prisma.customer.count()
  ]);

  await sendOwnerAlert(
    [
      "<b>📊 Hermes Daily Summary</b>",
      "",
      `<b>Orders today:</b> ${orders}`,
      `<b>Complaint alerts:</b> ${complaints}`,
      `<b>Messages handled:</b> ${messages}`,
      `<b>Total customers:</b> ${customers}`,
      "",
      escapeTelegramHtml("Hermes is active and watching WhatsApp.")
    ].join("\n")
  );

  return NextResponse.json({
    ok: true,
    orders,
    complaints,
    messages,
    customers
  });
}

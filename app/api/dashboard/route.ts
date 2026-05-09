import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const since = new Date();
  since.setHours(0, 0, 0, 0);

  const [customers, orders, messagesToday, complaints] = await Promise.all([
    prisma.customer.count(),
    prisma.order.count(),
    prisma.message.count({
      where: {
        createdAt: {
          gte: since
        }
      }
    }),
    prisma.memory.count({
      where: {
        key: "last_complaint"
      }
    })
  ]);

  return NextResponse.json({
    customers,
    orders,
    messagesToday,
    complaints
  });
}

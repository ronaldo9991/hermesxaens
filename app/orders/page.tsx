import { AppShell } from "@/components/app-shell";
import { Panel } from "@/components/panel";
import { StatusPill } from "@/components/status-pill";
import { prisma } from "@/lib/db/prisma";
import { formatCurrency, formatDateTime } from "@/utils/format";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      customer: true
    },
    orderBy: {
      createdAt: "desc"
    },
    take: 100
  });

  return (
    <AppShell title="Order Command">
      <Panel title="Orders">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">
                <th className="border-b border-slate-200 px-3 py-3">Customer</th>
                <th className="border-b border-slate-200 px-3 py-3">Items</th>
                <th className="border-b border-slate-200 px-3 py-3">Total</th>
                <th className="border-b border-slate-200 px-3 py-3">Status</th>
                <th className="border-b border-slate-200 px-3 py-3">Notes</th>
                <th className="border-b border-slate-200 px-3 py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="align-top">
                  <td className="border-b border-slate-100 px-3 py-3 font-black">{order.customer.phone}</td>
                  <td className="border-b border-slate-100 px-3 py-3">
                    <pre className="max-w-md whitespace-pre-wrap rounded-lg bg-slate-50 p-2 text-xs text-slate-700">
                      {JSON.stringify(order.items, null, 2)}
                    </pre>
                  </td>
                  <td className="border-b border-slate-100 px-3 py-3">{formatCurrency(order.total?.toString())}</td>
                  <td className="border-b border-slate-100 px-3 py-3">
                    <StatusPill value={order.status} />
                  </td>
                  <td className="border-b border-slate-100 px-3 py-3">{order.notes ?? "None"}</td>
                  <td className="border-b border-slate-100 px-3 py-3 text-slate-500">{formatDateTime(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No orders yet.</p>
          ) : null}
        </div>
      </Panel>
    </AppShell>
  );
}

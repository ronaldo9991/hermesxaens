import { AppShell } from "@/components/app-shell";
import { Panel } from "@/components/panel";
import { prisma } from "@/lib/db/prisma";
import { formatDateTime } from "@/utils/format";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({
    include: {
      _count: {
        select: {
          messages: true,
          orders: true,
          memories: true
        }
      }
    },
    orderBy: {
      createdAt: "desc"
    },
    take: 100
  });

  return (
    <AppShell title="Customer Memory">
      <Panel title="Customers">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">
                <th className="border-b border-slate-200 px-3 py-3">Phone</th>
                <th className="border-b border-slate-200 px-3 py-3">Name</th>
                <th className="border-b border-slate-200 px-3 py-3">Language</th>
                <th className="border-b border-slate-200 px-3 py-3">Messages</th>
                <th className="border-b border-slate-200 px-3 py-3">Orders</th>
                <th className="border-b border-slate-200 px-3 py-3">Memory</th>
                <th className="border-b border-slate-200 px-3 py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="align-top">
                  <td className="border-b border-slate-100 px-3 py-3 font-black">{customer.phone}</td>
                  <td className="border-b border-slate-100 px-3 py-3">{customer.name ?? "Unknown"}</td>
                  <td className="border-b border-slate-100 px-3 py-3">{customer.preferredLanguage ?? "Learning"}</td>
                  <td className="border-b border-slate-100 px-3 py-3">{customer._count.messages}</td>
                  <td className="border-b border-slate-100 px-3 py-3">{customer._count.orders}</td>
                  <td className="border-b border-slate-100 px-3 py-3">{customer._count.memories}</td>
                  <td className="border-b border-slate-100 px-3 py-3 text-slate-500">{formatDateTime(customer.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {customers.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No customers yet.</p>
          ) : null}
        </div>
      </Panel>
    </AppShell>
  );
}

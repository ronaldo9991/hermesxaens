import { AppShell } from "@/components/app-shell";
import { Panel } from "@/components/panel";
import { StatusPill } from "@/components/status-pill";
import { prisma } from "@/lib/db/prisma";
import { formatDateTime } from "@/utils/format";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({
    include: {
      customer: true
    },
    orderBy: {
      createdAt: "desc"
    },
    take: 150
  });

  return (
    <AppShell title="Message Intelligence">
      <Panel title="Messages">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">
                <th className="border-b border-slate-200 px-3 py-3">Time</th>
                <th className="border-b border-slate-200 px-3 py-3">Customer</th>
                <th className="border-b border-slate-200 px-3 py-3">Role</th>
                <th className="border-b border-slate-200 px-3 py-3">Type</th>
                <th className="border-b border-slate-200 px-3 py-3">Content</th>
                <th className="border-b border-slate-200 px-3 py-3">Transcript</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message.id} className="align-top">
                  <td className="border-b border-slate-100 px-3 py-3 text-slate-500">
                    {formatDateTime(message.createdAt)}
                  </td>
                  <td className="border-b border-slate-100 px-3 py-3 font-black">{message.customer.phone}</td>
                  <td className="border-b border-slate-100 px-3 py-3">
                    <StatusPill value={message.role} />
                  </td>
                  <td className="border-b border-slate-100 px-3 py-3">{message.type}</td>
                  <td className="border-b border-slate-100 px-3 py-3">
                    <p className="max-w-md whitespace-pre-wrap leading-6">{message.content}</p>
                  </td>
                  <td className="border-b border-slate-100 px-3 py-3">
                    <p className="max-w-md whitespace-pre-wrap leading-6 text-slate-600">
                      {message.transcript ?? "-"}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {messages.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No messages yet.</p>
          ) : null}
        </div>
      </Panel>
    </AppShell>
  );
}

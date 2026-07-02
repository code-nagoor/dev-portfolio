"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiTrash, HiEnvelopeOpen } from "react-icons/hi2";
import { DataTable } from "@/components/admin/DashboardCards";
import { Loader } from "@/components/ui/Loader";
import { getMessages, markMessageRead, deleteMessage } from "@/services/messages";
import type { ContactMessage } from "@/types";
import { formatDate } from "@/lib/utils";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => getMessages().then(setMessages).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold">Contact Messages</h1>
      <DataTable
        columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "subject", label: "Subject" },
          { key: "date", label: "Date" },
          { key: "status", label: "Status" },
        ]}
        data={messages.map((m) => ({
          ...m,
          date: formatDate(m.createdAt),
          status: m.read ? "Read" : "Unread",
        }))}
        actions={(row) => (
          <div className="flex justify-end gap-2">
            {!row.read && (
              <button
                onClick={async () => {
                  await markMessageRead(row.id as string);
                  toast.success("Marked as read");
                  load();
                }}
                className="rounded-lg p-2 hover:bg-white/5"
                title="Mark as read"
              >
                <HiEnvelopeOpen className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={async () => {
                if (confirm("Delete message?")) {
                  await deleteMessage(row.id as string);
                  toast.success("Deleted");
                  load();
                }
              }}
              className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
            >
              <HiTrash className="h-4 w-4" />
            </button>
          </div>
        )}
      />
    </div>
  );
}

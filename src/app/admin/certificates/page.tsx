"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiPencil, HiTrash } from "react-icons/hi2";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { DataTable } from "@/components/admin/DashboardCards";
import { Loader } from "@/components/ui/Loader";
import { getCertificates, createCertificate, updateCertificate, deleteCertificate } from "@/services/certificates";
import type { Certificate } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminCertificatesPage() {
  const [items, setItems] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Certificate | null>(null);
  const [form, setForm] = useState({ name: "", issuer: "", date: "", url: "" });

  const load = () => getCertificates().then(setItems).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    try {
      if (editing) {
        await updateCertificate(editing.id, form);
        toast.success("Updated");
      } else {
        await createCertificate(form);
        toast.success("Created");
      }
      setModalOpen(false);
      load();
    } catch {
      toast.error("Failed to save");
    }
  };

  const inputClass = cn("w-full rounded-xl glass px-4 py-2.5 text-sm outline-none");
  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Certificates</h1>
        <Button onClick={() => { setEditing(null); setForm({ name: "", issuer: "", date: "", url: "" }); setModalOpen(true); }}>Add Certificate</Button>
      </div>
      <DataTable columns={[{ key: "name", label: "Name" }, { key: "issuer", label: "Issuer" }, { key: "date", label: "Date" }]} data={items as unknown as Record<string, unknown>[]} actions={(row) => (
        <div className="flex justify-end gap-2">
          <button onClick={() => { const c = row as unknown as Certificate; setEditing(c); setForm({ name: c.name, issuer: c.issuer, date: c.date, url: c.url ?? "" }); setModalOpen(true); }} className="rounded-lg p-2 hover:bg-white/5"><HiPencil className="h-4 w-4" /></button>
          <button onClick={async () => { if (confirm("Delete?")) { await deleteCertificate(row.id as string); load(); } }} className="rounded-lg p-2 text-red-400"><HiTrash className="h-4 w-4" /></button>
        </div>
      )} />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Certificate" : "Add Certificate"}>
        <div className="space-y-4">
          <div><label className="mb-1 block text-sm">Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} /></div>
          <div><label className="mb-1 block text-sm">Issuer</label><input value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} className={inputClass} /></div>
          <div><label className="mb-1 block text-sm">Date</label><input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass} placeholder="2024-06" /></div>
          <div><label className="mb-1 block text-sm">Verification URL</label><input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className={inputClass} /></div>
          <Button onClick={handleSave}>Save</Button>
        </div>
      </Modal>
    </div>
  );
}

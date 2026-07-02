"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { HiPencil, HiTrash } from "react-icons/hi2";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { DataTable } from "@/components/admin/DashboardCards";
import { Loader } from "@/components/ui/Loader";
import { experienceSchema, type ExperienceFormData } from "@/lib/validations";
import { getExperience, createExperience, updateExperience, deleteExperience } from "@/services/experience";
import type { Experience } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminExperiencePage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ExperienceFormData>({
    resolver: zodResolver(experienceSchema),
    defaultValues: { current: false },
  });

  const load = () => getExperience().then(setItems).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const onSubmit = async (data: ExperienceFormData) => {
    const payload = {
      ...data,
      technologies: (data.technologies ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editing) { await updateExperience(editing.id, payload); toast.success("Updated"); }
      else { await createExperience(payload); toast.success("Created"); }
      setModalOpen(false);
      load();
    } catch { toast.error("Failed to save"); }
  };

  const inputClass = cn("w-full rounded-xl glass px-4 py-2.5 text-sm outline-none");
  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Experience</h1>
        <Button onClick={() => { setEditing(null); reset({ company: "", role: "", description: "", startDate: "", endDate: "", current: false, technologies: "" }); setModalOpen(true); }}>Add Experience</Button>
      </div>
      <DataTable columns={[{ key: "role", label: "Role" }, { key: "company", label: "Company" }, { key: "startDate", label: "Start" }]} data={items as unknown as Record<string, unknown>[]} actions={(row) => (
        <div className="flex justify-end gap-2">
          <button onClick={() => { const exp = row as unknown as Experience; setEditing(exp); reset({ ...exp, technologies: exp.technologies.join(", "), endDate: exp.endDate ?? "" }); setModalOpen(true); }} className="rounded-lg p-2 hover:bg-white/5"><HiPencil className="h-4 w-4" /></button>
          <button onClick={async () => { if (confirm("Delete?")) { await deleteExperience(row.id as string); load(); } }} className="rounded-lg p-2 text-red-400"><HiTrash className="h-4 w-4" /></button>
        </div>
      )} />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit" : "Add"} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="mb-1 block text-sm">Company</label><input {...register("company")} className={inputClass} />{errors.company && <p className="text-xs text-red-400">{errors.company.message}</p>}</div>
            <div><label className="mb-1 block text-sm">Role</label><input {...register("role")} className={inputClass} /></div>
          </div>
          <div><label className="mb-1 block text-sm">Description</label><textarea {...register("description")} rows={3} className={cn(inputClass, "resize-none")} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="mb-1 block text-sm">Start Date</label><input {...register("startDate")} className={inputClass} placeholder="2022-01" /></div>
            <div><label className="mb-1 block text-sm">End Date</label><input {...register("endDate")} className={inputClass} placeholder="2024-06" /></div>
          </div>
          <div><label className="mb-1 block text-sm">Technologies</label><input {...register("technologies")} className={inputClass} placeholder="React, Node.js" /></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register("current")} /> Current position</label>
          <Button type="submit" loading={isSubmitting}>Save</Button>
        </form>
      </Modal>
    </div>
  );
}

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
import { skillSchema, type SkillFormData } from "@/lib/validations";
import { getSkills, createSkill, updateSkill, deleteSkill } from "@/services/skills";
import { SKILL_CATEGORIES } from "@/types";
import type { Skill } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Skill | null>(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
  });

  const load = () => getSkills().then(setSkills).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const onSubmit = async (data: SkillFormData) => {
    try {
      if (editing) {
        await updateSkill(editing.id, data);
        toast.success("Skill updated");
      } else {
        await createSkill(data);
        toast.success("Skill created");
      }
      setModalOpen(false);
      load();
    } catch {
      toast.error("Failed to save skill");
    }
  };

  const inputClass = cn("w-full rounded-xl glass px-4 py-2.5 text-sm outline-none");

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Skills</h1>
        <Button onClick={() => { setEditing(null); reset({ name: "", category: "frontend", proficiency: 50 }); setModalOpen(true); }}>Add Skill</Button>
      </div>
      <DataTable
        columns={[
          { key: "name", label: "Name" },
          { key: "category", label: "Category" },
          { key: "proficiency", label: "Proficiency" },
        ]}
        data={skills.map((s) => ({ ...s, proficiency: `${s.proficiency}%` }))}
        actions={(row) => (
          <div className="flex justify-end gap-2">
            <button onClick={() => { setEditing(row as unknown as Skill); reset(row as unknown as SkillFormData); setModalOpen(true); }} className="rounded-lg p-2 hover:bg-white/5"><HiPencil className="h-4 w-4" /></button>
            <button onClick={async () => { if (confirm("Delete?")) { await deleteSkill(row.id as string); toast.success("Deleted"); load(); } }} className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"><HiTrash className="h-4 w-4" /></button>
          </div>
        )}
      />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Skill" : "Add Skill"}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div><label className="mb-1 block text-sm">Name</label><input {...register("name")} className={inputClass} />{errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}</div>
          <div><label className="mb-1 block text-sm">Category</label><select {...register("category")} className={inputClass}>{SKILL_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</select></div>
          <div><label className="mb-1 block text-sm">Proficiency (0-100)</label><input type="number" {...register("proficiency", { valueAsNumber: true })} className={inputClass} /></div>
          <Button type="submit" loading={isSubmitting}>{editing ? "Update" : "Create"}</Button>
        </form>
      </Modal>
    </div>
  );
}

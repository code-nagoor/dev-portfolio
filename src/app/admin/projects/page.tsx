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
import { projectSchema, type ProjectFormData } from "@/lib/validations";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "@/services/projects";
import { PROJECT_CATEGORIES } from "@/types";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: { featured: false },
  });

  const loadProjects = () =>
    getProjects().then(setProjects).finally(() => setLoading(false));

  useEffect(() => {
    loadProjects();
  }, []);

  const openCreate = () => {
    setEditing(null);
    reset({ title: "", description: "", techStack: "", github: "", demo: "", category: "", tags: "", featured: false });
    setModalOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    reset({
      title: project.title,
      description: project.description,
      techStack: project.techStack.join(", "),
      github: project.github ?? "",
      demo: project.demo ?? "",
      category: project.category,
      tags: project.tags.join(", "),
      featured: project.featured,
    });
    setModalOpen(true);
  };

  const onSubmit = async (data: ProjectFormData) => {
    const payload = {
      title: data.title,
      description: data.description,
      techStack: data.techStack.split(",").map((s) => s.trim()).filter(Boolean),
      github: data.github || undefined,
      demo: data.demo || undefined,
      category: data.category,
      tags: (data.tags ?? "").split(",").map((s) => s.trim()).filter(Boolean),
      featured: data.featured,
      images: editing?.images ?? ["/projects/project-1.svg"],
    };

    try {
      if (editing) {
        await updateProject(editing.id, payload);
        toast.success("Project updated");
      } else {
        await createProject(payload);
        toast.success("Project created");
      }
      setModalOpen(false);
      loadProjects();
    } catch {
      toast.error("Failed to save project");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    try {
      await deleteProject(id);
      toast.success("Project deleted");
      loadProjects();
    } catch {
      toast.error("Failed to delete project");
    }
  };

  const inputClass = cn("w-full rounded-xl glass px-4 py-2.5 text-sm outline-none focus:border-indigo-500/50");

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Projects</h1>
        <Button onClick={openCreate}>Add Project</Button>
      </div>

      <DataTable
        columns={[
          { key: "title", label: "Title" },
          { key: "category", label: "Category" },
          { key: "featured", label: "Featured" },
        ]}
        data={projects.map((p) => ({
          ...p,
          featured: p.featured ? "Yes" : "No",
        }))}
        actions={(row) => (
          <div className="flex justify-end gap-2">
            <button onClick={() => openEdit(row as unknown as Project)} className="rounded-lg p-2 hover:bg-white/5">
              <HiPencil className="h-4 w-4" />
            </button>
            <button onClick={() => handleDelete(row.id as string)} className="rounded-lg p-2 hover:bg-red-500/10 text-red-400">
              <HiTrash className="h-4 w-4" />
            </button>
          </div>
        )}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Project" : "Add Project"} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm">Title</label>
            <input {...register("title")} className={inputClass} />
            {errors.title && <p className="mt-1 text-xs text-red-400">{errors.title.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm">Description</label>
            <textarea {...register("description")} rows={3} className={cn(inputClass, "resize-none")} />
            {errors.description && <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm">Tech Stack (comma-separated)</label>
              <input {...register("techStack")} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Category</label>
              <select {...register("category")} className={inputClass}>
                <option value="">Select...</option>
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm">GitHub URL</label>
              <input {...register("github")} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Demo URL</label>
              <input {...register("demo")} className={inputClass} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm">Tags (comma-separated)</label>
            <input {...register("tags")} className={inputClass} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("featured")} className="rounded" />
            Featured project
          </label>
          <Button type="submit" loading={isSubmitting}>
            {editing ? "Update" : "Create"}
          </Button>
        </form>
      </Modal>
    </div>
  );
}

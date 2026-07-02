import type { Project } from "@/types";
import { sampleProjects } from "@/lib/sample-data";
import { isFirebaseConfigured } from "@/lib/utils";
import * as firestore from "./firestore";

const COLLECTION = "projects";

export async function getProjects(): Promise<Project[]> {
  if (!isFirebaseConfigured()) return sampleProjects;
  return firestore.getAll<Project>(COLLECTION);
}

export async function getProject(id: string): Promise<Project | null> {
  if (!isFirebaseConfigured()) {
    return sampleProjects.find((p) => p.id === id) ?? null;
  }
  return firestore.getById<Project>(COLLECTION, id);
}

export async function createProject(
  data: Omit<Project, "id" | "createdAt" | "updatedAt">,
): Promise<string> {
  return firestore.create(COLLECTION, data);
}

export async function updateProject(
  id: string,
  data: Partial<Project>,
): Promise<void> {
  const { id: _, createdAt, updatedAt, ...rest } = data;
  await firestore.update(COLLECTION, id, rest);
}

export async function deleteProject(id: string): Promise<void> {
  await firestore.remove(COLLECTION, id);
}

export function filterProjects(
  projects: Project[],
  search: string,
  category: string,
  featured: boolean | null,
): Project[] {
  return projects.filter((p) => {
    const matchesSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = !category || p.category === category;
    const matchesFeatured = featured === null || p.featured === featured;
    return matchesSearch && matchesCategory && matchesFeatured;
  });
}

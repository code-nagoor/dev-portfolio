import type { Skill } from "@/types";
import { sampleSkills } from "@/lib/sample-data";
import { isFirebaseConfigured } from "@/lib/utils";
import * as firestore from "./firestore";

const COLLECTION = "skills";

export async function getSkills(): Promise<Skill[]> {
  if (!isFirebaseConfigured()) return sampleSkills;
  return firestore.getAll<Skill>(COLLECTION, "category");
}

export async function createSkill(
  data: Omit<Skill, "id" | "createdAt" | "updatedAt">,
): Promise<string> {
  return firestore.create(COLLECTION, data);
}

export async function updateSkill(
  id: string,
  data: Partial<Skill>,
): Promise<void> {
  const { id: _, createdAt, updatedAt, ...rest } = data;
  await firestore.update(COLLECTION, id, rest);
}

export async function deleteSkill(id: string): Promise<void> {
  await firestore.remove(COLLECTION, id);
}

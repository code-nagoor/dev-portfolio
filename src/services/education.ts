import type { Education } from "@/types";
import { sampleEducation } from "@/lib/sample-data";
import { isFirebaseConfigured } from "@/lib/utils";
import * as firestore from "./firestore";

const COLLECTION = "education";

export async function getEducation(): Promise<Education[]> {
  if (!isFirebaseConfigured()) return sampleEducation;
  return firestore.getAll<Education>(COLLECTION);
}

export async function createEducation(
  data: Omit<Education, "id" | "createdAt" | "updatedAt">,
): Promise<string> {
  return firestore.create(COLLECTION, data);
}

export async function updateEducation(
  id: string,
  data: Partial<Education>,
): Promise<void> {
  const { id: _, createdAt, updatedAt, ...rest } = data;
  await firestore.update(COLLECTION, id, rest);
}

export async function deleteEducation(id: string): Promise<void> {
  await firestore.remove(COLLECTION, id);
}

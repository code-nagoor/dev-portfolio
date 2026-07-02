import type { Experience } from "@/types";
import { sampleExperience } from "@/lib/sample-data";
import { isFirebaseConfigured } from "@/lib/utils";
import * as firestore from "./firestore";

const COLLECTION = "experience";

export async function getExperience(): Promise<Experience[]> {
  if (!isFirebaseConfigured()) return sampleExperience;
  return firestore.getAll<Experience>(COLLECTION, "startDate");
}

export async function createExperience(
  data: Omit<Experience, "id" | "createdAt" | "updatedAt">,
): Promise<string> {
  return firestore.create(COLLECTION, data);
}

export async function updateExperience(
  id: string,
  data: Partial<Experience>,
): Promise<void> {
  const { id: _, createdAt, updatedAt, ...rest } = data;
  await firestore.update(COLLECTION, id, rest);
}

export async function deleteExperience(id: string): Promise<void> {
  await firestore.remove(COLLECTION, id);
}

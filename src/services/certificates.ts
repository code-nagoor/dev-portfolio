import type { Certificate } from "@/types";
import { sampleCertificates } from "@/lib/sample-data";
import { isFirebaseConfigured } from "@/lib/utils";
import * as firestore from "./firestore";

const COLLECTION = "certificates";

export async function getCertificates(): Promise<Certificate[]> {
  if (!isFirebaseConfigured()) return sampleCertificates;
  return firestore.getAll<Certificate>(COLLECTION, "date");
}

export async function createCertificate(
  data: Omit<Certificate, "id" | "createdAt" | "updatedAt">,
): Promise<string> {
  return firestore.create(COLLECTION, data);
}

export async function updateCertificate(
  id: string,
  data: Partial<Certificate>,
): Promise<void> {
  const { id: _, createdAt, updatedAt, ...rest } = data;
  await firestore.update(COLLECTION, id, rest);
}

export async function deleteCertificate(id: string): Promise<void> {
  await firestore.remove(COLLECTION, id);
}

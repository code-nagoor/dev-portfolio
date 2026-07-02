import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { getFirebaseStorage } from "@/lib/firebase/config";

export async function uploadFile(
  path: string,
  file: File,
): Promise<string> {
  const storage = getFirebaseStorage();
  if (!storage) throw new Error("Firebase Storage not configured");
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export async function deleteFile(path: string): Promise<void> {
  const storage = getFirebaseStorage();
  if (!storage) throw new Error("Firebase Storage not configured");
  await deleteObject(ref(storage, path));
}

export function getStoragePath(
  folder: string,
  filename: string,
): string {
  const timestamp = Date.now();
  const safeName = filename.replace(/[^a-zA-Z0-9.-]/g, "_");
  return `${folder}/${timestamp}-${safeName}`;
}

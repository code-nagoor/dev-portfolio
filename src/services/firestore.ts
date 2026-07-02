import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  type DocumentData,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/config";
import { isFirebaseConfigured } from "@/lib/utils";

function getCollectionRef(name: string) {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase not configured");
  return collection(db, name);
}

function mapDoc<T extends { id: string }>(
  id: string,
  data: DocumentData,
): T {
  return { id, ...data } as T;
}

export async function getAll<T extends { id: string }>(
  collectionName: string,
  orderField = "createdAt",
): Promise<T[]> {
  if (!isFirebaseConfigured()) return [];
  const ref = getCollectionRef(collectionName);
  const q = query(ref, orderBy(orderField, "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => mapDoc<T>(d.id, d.data()));
}

export async function getById<T extends { id: string }>(
  collectionName: string,
  id: string,
): Promise<T | null> {
  if (!isFirebaseConfigured()) return null;
  const db = getFirebaseDb();
  if (!db) return null;
  const docRef = doc(db, collectionName, id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return mapDoc<T>(snapshot.id, snapshot.data());
}

export async function create<T extends Record<string, unknown>>(
  collectionName: string,
  data: T,
): Promise<string> {
  const ref = getCollectionRef(collectionName);
  const docRef = await addDoc(ref, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function update<T extends Record<string, unknown>>(
  collectionName: string,
  id: string,
  data: Partial<T>,
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase not configured");
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

export async function remove(
  collectionName: string,
  id: string,
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase not configured");
  await deleteDoc(doc(db, collectionName, id));
}

export async function getSettings<T extends { id: string }>(
  docId = "site",
): Promise<T | null> {
  return getById<T>("settings", docId);
}

export async function updateSettings<T extends Record<string, unknown>>(
  data: Partial<T>,
  docId = "site",
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase not configured");
  const docRef = doc(db, "settings", docId);
  await setDoc(
    docRef,
    { ...data, updatedAt: serverTimestamp() },
    { merge: true },
  );
}

import type { BlogPost, ContactMessage } from "@/types";
import { sampleBlogPosts, sampleMessages } from "@/lib/sample-data";
import { isFirebaseConfigured, sanitizeInput } from "@/lib/utils";
import * as firestore from "./firestore";

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!isFirebaseConfigured()) return sampleBlogPosts;
  const posts = await firestore.getAll<BlogPost>("blog");
  return posts.filter((p) => p.published);
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!isFirebaseConfigured()) return sampleBlogPosts;
  return firestore.getAll<BlogPost>("blog");
}

export async function createBlogPost(
  data: Omit<BlogPost, "id" | "createdAt" | "updatedAt">,
): Promise<string> {
  return firestore.create("blog", data);
}

export async function updateBlogPost(
  id: string,
  data: Partial<BlogPost>,
): Promise<void> {
  const { id: _, createdAt, updatedAt, ...rest } = data;
  await firestore.update("blog", id, rest);
}

export async function deleteBlogPost(id: string): Promise<void> {
  await firestore.remove("blog", id);
}

export async function getMessages(): Promise<ContactMessage[]> {
  if (!isFirebaseConfigured()) return sampleMessages;
  return firestore.getAll<ContactMessage>("messages");
}

export async function submitMessage(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<string> {
  const sanitized = {
    name: sanitizeInput(data.name),
    email: sanitizeInput(data.email),
    subject: sanitizeInput(data.subject),
    message: sanitizeInput(data.message),
    read: false,
  };

  if (!isFirebaseConfigured()) {
    console.info("Contact form submission (demo mode):", sanitized);
    return "demo";
  }

  return firestore.create("messages", sanitized);
}

export async function markMessageRead(id: string): Promise<void> {
  await firestore.update("messages", id, { read: true });
}

export async function deleteMessage(id: string): Promise<void> {
  await firestore.remove("messages", id);
}

import type { SiteSettings } from "@/types";
import { sampleSettings } from "@/lib/sample-data";
import { isFirebaseConfigured } from "@/lib/utils";
import * as firestore from "./firestore";

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isFirebaseConfigured()) return sampleSettings;
  const settings = await firestore.getSettings<SiteSettings & { id: string }>("site");
  return settings ?? sampleSettings;
}

export async function updateSiteSettings(
  data: Partial<SiteSettings>,
): Promise<void> {
  await firestore.updateSettings(data, "site");
}

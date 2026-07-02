"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Loader } from "@/components/ui/Loader";
import { getSiteSettings, updateSiteSettings } from "@/services/settings";
import type { SiteSettings } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSiteSettings().then(setSettings).finally(() => setLoading(false));
  }, []);

  const inputClass = cn("w-full rounded-xl glass px-4 py-2.5 text-sm outline-none focus:border-indigo-500/50");

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      await updateSiteSettings(settings);
      toast.success("Settings saved");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) return <Loader />;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Site Settings</h1>
        <Button onClick={handleSave} loading={saving}>Save Changes</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Hero Section</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm">Headline</label>
              <input value={settings.hero.headline} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero, headline: e.target.value } })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Subheadline</label>
              <input value={settings.hero.subheadline} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero, subheadline: e.target.value } })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Bio</label>
              <textarea value={settings.hero.bio} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero, bio: e.target.value } })} rows={3} className={cn(inputClass, "resize-none")} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Resume URL</label>
              <input value={settings.hero.resumeUrl} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero, resumeUrl: e.target.value } })} className={inputClass} />
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold">About Section</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm">Summary</label>
              <textarea value={settings.about.summary} onChange={(e) => setSettings({ ...settings, about: { ...settings.about, summary: e.target.value } })} rows={4} className={cn(inputClass, "resize-none")} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Site Name</label>
              <input value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Email</label>
              <input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className={inputClass} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

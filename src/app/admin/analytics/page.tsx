"use client";

import { useEffect, useState } from "react";
import { HiChartBar, HiEye, HiFolder, HiEnvelope } from "react-icons/hi2";
import { DashboardCard } from "@/components/admin/DashboardCards";
import { Card } from "@/components/ui/Card";
import { Loader } from "@/components/ui/Loader";
import { getSiteSettings } from "@/services/settings";
import { getProjects } from "@/services/projects";
import { getMessages } from "@/services/messages";

export default function AdminAnalyticsPage() {
  const [data, setData] = useState({
    pageViews: 0,
    projectViews: 0,
    messages: 0,
    projects: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getSiteSettings(), getProjects(), getMessages()]).then(
      ([settings, projects, messages]) => {
        setData({
          pageViews: settings.analytics?.pageViews ?? 0,
          projectViews: settings.analytics?.projectViews ?? 0,
          messages: messages.length,
          projects: projects.length,
        });
        setLoading(false);
      },
    );
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold">Analytics</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <DashboardCard title="Page Views" value={data.pageViews.toLocaleString()} icon={<HiEye className="h-6 w-6" />} />
        <DashboardCard title="Project Views" value={data.projectViews.toLocaleString()} icon={<HiFolder className="h-6 w-6" />} />
        <DashboardCard title="Total Messages" value={data.messages} icon={<HiEnvelope className="h-6 w-6" />} />
        <DashboardCard title="Total Projects" value={data.projects} icon={<HiChartBar className="h-6 w-6" />} />
      </div>
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Overview</h2>
        <p className="text-sm text-muted leading-relaxed">
          Connect Firebase Analytics for real-time tracking. Update analytics values in Firestore settings document or integrate Google Analytics via NEXT_PUBLIC_GA_ID.
        </p>
      </Card>
    </div>
  );
}

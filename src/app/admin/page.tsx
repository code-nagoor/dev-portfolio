"use client";

import { useEffect, useState } from "react";
import {
  HiFolder,
  HiEnvelope,
  HiCog6Tooth,
  HiChartBar,
} from "react-icons/hi2";
import { DashboardCard } from "@/components/admin/DashboardCards";
import { getProjects } from "@/services/projects";
import { getMessages } from "@/services/messages";
import { getSkills } from "@/services/skills";
import { getSiteSettings } from "@/services/settings";
import { Loader } from "@/components/ui/Loader";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    messages: 0,
    skills: 0,
    pageViews: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getProjects(),
      getMessages(),
      getSkills(),
      getSiteSettings(),
    ]).then(([projects, messages, skills, settings]) => {
      setStats({
        projects: projects.length,
        messages: messages.filter((m) => !m.read).length,
        skills: skills.length,
        pageViews: settings.analytics?.pageViews ?? 0,
      });
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Projects"
          value={stats.projects}
          icon={<HiFolder className="h-6 w-6" />}
        />
        <DashboardCard
          title="Unread Messages"
          value={stats.messages}
          icon={<HiEnvelope className="h-6 w-6" />}
        />
        <DashboardCard
          title="Skills"
          value={stats.skills}
          icon={<HiCog6Tooth className="h-6 w-6" />}
        />
        <DashboardCard
          title="Page Views"
          value={stats.pageViews.toLocaleString()}
          icon={<HiChartBar className="h-6 w-6" />}
        />
      </div>
    </div>
  );
}

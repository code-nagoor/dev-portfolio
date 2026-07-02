import type { Metadata } from "next";
import { ProjectsPageClient } from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse my portfolio of web applications, mobile apps, and open source projects.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}

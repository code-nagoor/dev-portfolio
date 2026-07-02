"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Section, FadeIn } from "@/components/ui/Section";
import { ProjectsGrid, ProjectModal } from "@/components/sections/Projects";
import { Button } from "@/components/ui/Button";
import { Loader } from "@/components/ui/Loader";
import { getProjects } from "@/services/projects";
import type { Project } from "@/types";

export function HomeProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    getProjects()
      .then((data) => setProjects(data.filter((p) => p.featured).slice(0, 3)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Section id="projects" subtitle="Portfolio" title="Featured Projects">
      {loading ? (
        <Loader />
      ) : (
        <>
          <ProjectsGrid
            projects={projects}
            onProjectClick={setSelected}
          />
          <FadeIn>
            <div className="mt-12 text-center">
              <Link href="/projects">
                <Button variant="secondary" size="lg">
                  View All Projects
                </Button>
              </Link>
            </div>
          </FadeIn>
        </>
      )}
      <ProjectModal
        project={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </Section>
  );
}

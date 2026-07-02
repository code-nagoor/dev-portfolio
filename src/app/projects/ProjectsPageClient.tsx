"use client";

import { useEffect, useState, useMemo } from "react";
import { Section } from "@/components/ui/Section";
import { ProjectsGrid, ProjectModal } from "@/components/sections/Projects";
import { SearchBar } from "@/components/ui/SearchBar";
import { FilterDropdown } from "@/components/ui/FilterDropdown";
import { Pagination } from "@/components/ui/Pagination";
import { Loader } from "@/components/ui/Loader";
import { getProjects, filterProjects } from "@/services/projects";
import { paginate } from "@/lib/utils";
import { PROJECT_CATEGORIES } from "@/types";
import type { Project } from "@/types";

const PER_PAGE = 6;

export function ProjectsPageClient() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [featured, setFeatured] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    getProjects().then(setProjects).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () =>
      filterProjects(
        projects,
        search,
        category,
        featured === "" ? null : featured === "true",
      ),
    [projects, search, category, featured],
  );

  const { data, totalPages } = useMemo(
    () => paginate(filtered, page, PER_PAGE),
    [filtered, page],
  );

  useEffect(() => {
    setPage(1);
  }, [search, category, featured]);

  return (
    <div className="pt-24 pb-12">
      <Section subtitle="Portfolio" title="All Projects">
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search projects..."
            className="md:col-span-1"
          />
          <FilterDropdown
            value={category}
            onChange={setCategory}
            label="Category"
            options={[
              { value: "", label: "All Categories" },
              ...PROJECT_CATEGORIES.map((c) => ({ value: c, label: c })),
            ]}
          />
          <FilterDropdown
            value={featured}
            onChange={setFeatured}
            label="Featured"
            options={[
              { value: "", label: "All Projects" },
              { value: "true", label: "Featured Only" },
              { value: "false", label: "Non-Featured" },
            ]}
          />
        </div>

        {loading ? (
          <Loader />
        ) : data.length === 0 ? (
          <div className="py-20 text-center text-muted">
            No projects found matching your criteria.
          </div>
        ) : (
          <>
            <ProjectsGrid projects={data} onProjectClick={setSelected} />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
              className="mt-12"
            />
          </>
        )}
      </Section>

      <ProjectModal
        project={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const image = project.images[0] ?? "/projects/project-1.svg";

  return (
    <Card hover glass className="group cursor-pointer overflow-hidden p-0" onClick={onClick}>
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <Badge variant="gradient" className="absolute top-4 left-4">
            Featured
          </Badge>
        )}
      </div>
      <div className="p-6">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <Badge variant="outline">{project.category}</Badge>
        </div>
        <p className="mb-4 line-clamp-2 text-sm text-muted">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  const [imageIndex, setImageIndex] = useState(0);

  if (!project) return null;

  const images = project.images.length
    ? project.images
    : ["/projects/project-1.svg"];

  return (
    <Modal open={open} onClose={onClose} title={project.title} size="lg">
      <div className="relative mb-6 aspect-video overflow-hidden rounded-xl">
        <Image
          src={images[imageIndex]}
          alt={project.title}
          fill
          className="object-cover"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={() =>
                setImageIndex((i) => (i - 1 + images.length) % images.length)
              }
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full glass p-2"
              aria-label="Previous image"
            >
              <HiChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setImageIndex((i) => (i + 1) % images.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full glass p-2"
              aria-label="Next image"
            >
              <HiChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <p className="mb-4 text-muted leading-relaxed">{project.description}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <Badge key={tech} variant="gradient">
            {tech}
          </Badge>
        ))}
      </div>

      <div className="flex gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2 text-sm hover:border-indigo-500/30 transition-colors"
          >
            <FaGithub className="h-4 w-4" />
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm text-white"
          >
            <FaExternalLinkAlt className="h-3 w-3" />
            Live Demo
          </a>
        )}
      </div>
    </Modal>
  );
}

interface ProjectsGridProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

export function ProjectsGrid({ projects, onProjectClick }: ProjectsGridProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {projects.map((project, i) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <ProjectCard
            project={project}
            onClick={() => onProjectClick(project)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

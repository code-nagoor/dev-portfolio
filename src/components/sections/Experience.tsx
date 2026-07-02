"use client";

import { Card } from "@/components/ui/Card";
import { FadeIn, Section } from "@/components/ui/Section";
import { formatDate } from "@/lib/utils";
import type { Experience } from "@/types";
import { motion } from "framer-motion";

interface ExperienceTimelineProps {
  experience: Experience[];
}

export function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  return (
    <Section
      id="experience"
      subtitle="Career"
      title="Professional Experience"
    >
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 md:left-1/2" />

        {experience.map((exp, i) => (
          <FadeIn key={exp.id} delay={i * 0.15}>
            <div
              className={`relative mb-12 flex flex-col md:flex-row ${
                i % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="hidden md:block md:w-1/2" />
              <motion.div
                whileInView={{ scale: [0, 1.2, 1] }}
                viewport={{ once: true }}
                className="absolute left-4 md:left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 ring-4 ring-background"
              />
              <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                <Card>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-indigo-400">
                      {formatDate(exp.startDate)} —{" "}
                      {exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                    {exp.current && (
                      <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs text-green-400">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold">{exp.role}</h3>
                  <p className="mb-3 text-sm text-indigo-400">{exp.company}</p>
                  <p className="mb-4 text-sm text-muted leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/5 px-2.5 py-1 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

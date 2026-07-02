"use client";

import { Card } from "@/components/ui/Card";
import { FadeIn, Section } from "@/components/ui/Section";
import type { Education } from "@/types";
import { HiAcademicCap } from "react-icons/hi2";

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <Section id="education" subtitle="Education" title="Academic Background">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {education.map((edu, i) => (
          <FadeIn key={edu.id} delay={i * 0.1}>
            <Card className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20">
                <HiAcademicCap className="h-6 w-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-semibold">
                  {edu.degree} in {edu.field}
                </h3>
                <p className="text-sm text-indigo-400">{edu.institution}</p>
                <p className="mt-1 text-xs text-muted">
                  {edu.startDate} — {edu.endDate}
                </p>
                {edu.description && (
                  <p className="mt-2 text-sm text-muted">{edu.description}</p>
                )}
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { FadeIn, Section } from "@/components/ui/Section";
import type { Skill, SkillCategory } from "@/types";
import { SKILL_CATEGORIES } from "@/types";

interface SkillsProps {
  skills: Skill[];
}

export function Skills({ skills }: SkillsProps) {
  const grouped = SKILL_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.value] = skills.filter((s) => s.category === cat.value);
      return acc;
    },
    {} as Record<SkillCategory, Skill[]>,
  );

  return (
    <Section id="skills" subtitle="Expertise" title="Skills & Technologies">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((cat, catIndex) => {
          const categorySkills = grouped[cat.value];
          if (!categorySkills?.length) return null;

          return (
            <FadeIn key={cat.value} delay={catIndex * 0.1}>
              <Card>
                <h3 className="mb-4 text-lg font-semibold">{cat.label}</h3>
                <div className="space-y-4">
                  {categorySkills.map((skill) => (
                    <div key={skill.id}>
                      <div className="mb-1.5 flex justify-between text-sm">
                        <span>{skill.name}</span>
                        <span className="text-muted">{skill.proficiency}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}

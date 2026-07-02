"use client";

import { Card } from "@/components/ui/Card";
import { FadeIn, Section } from "@/components/ui/Section";
import type { AboutSettings } from "@/types";
import { HiCheckCircle } from "react-icons/hi2";

interface AboutProps {
  settings: AboutSettings;
}

export function About({ settings }: AboutProps) {
  return (
    <Section id="about" subtitle="About Me" title="Crafting Digital Excellence">
      <div className="grid gap-12 lg:grid-cols-2">
        <FadeIn>
          <p className="text-lg leading-relaxed text-muted">
            {settings.summary}
          </p>
          <ul className="mt-8 space-y-4">
            {settings.achievements.map((achievement, i) => (
              <li key={i} className="flex items-start gap-3">
                <HiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                <span className="text-muted">{achievement}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 gap-4">
            {settings.stats.map((stat, i) => (
              <Card key={i} className="text-center">
                <p className="text-3xl font-bold gradient-text md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </Card>
            ))}
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

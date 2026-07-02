"use client";

import { Card } from "@/components/ui/Card";
import { FadeIn, Section } from "@/components/ui/Section";
import { formatDate } from "@/lib/utils";
import type { Certificate } from "@/types";
import { HiShieldCheck } from "react-icons/hi2";
import { FaExternalLinkAlt } from "react-icons/fa";

interface CertificatesSectionProps {
  certificates: Certificate[];
}

export function CertificatesSection({
  certificates,
}: CertificatesSectionProps) {
  return (
    <Section id="certificates" subtitle="Credentials" title="Certifications">
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => (
          <FadeIn key={cert.id} delay={i * 0.1}>
            <Card className="flex flex-col">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20">
                <HiShieldCheck className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold">{cert.name}</h3>
              <p className="text-sm text-indigo-400">{cert.issuer}</p>
              <p className="mt-1 text-xs text-muted">{formatDate(cert.date)}</p>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-4 inline-flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Verify <FaExternalLinkAlt className="h-3 w-3" />
                </a>
              )}
            </Card>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

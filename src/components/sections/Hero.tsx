"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaDownload,
} from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi2";
import { Button } from "@/components/ui/Button";
import type { HeroSettings } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
};

interface HeroProps {
  settings: HeroSettings;
  siteName: string;
}

export function Hero({ settings, siteName }: HeroProps) {
  return (
    <section className="relative flex min-h-screen items-center pt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400"
            >
              Hello, I&apos;m {siteName}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            >
              {settings.headline}
              <span className="block gradient-text mt-2">
                {settings.subheadline}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8 max-w-lg text-lg text-muted leading-relaxed"
            >
              {settings.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-8 flex flex-wrap gap-4"
            >
              <Link href="/projects">
                <Button size="lg">{settings.ctaPrimary}</Button>
              </Link>
              <Link href="/#contact">
                <Button variant="secondary" size="lg">
                  {settings.ctaSecondary}
                </Button>
              </Link>
              {settings.resumeUrl && (
                <a href={settings.resumeUrl} download>
                  <Button variant="ghost" size="lg">
                    <FaDownload className="h-4 w-4" />
                    Resume
                  </Button>
                </a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4"
            >
              {settings.socialLinks.map((link) => {
                const Icon = iconMap[link.icon] ?? FaGithub;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    className="flex h-11 w-11 items-center justify-center rounded-xl glass hover:border-indigo-500/30 hover:text-indigo-400 transition-all"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mx-auto"
          >
            <div className="relative h-72 w-72 md:h-96 md:w-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 opacity-20 blur-2xl animate-pulse" />
              <div className="relative h-full w-full overflow-hidden rounded-full glass p-2">
                <Image
                  src={settings.profileImage}
                  alt={siteName}
                  fill
                  className="rounded-full object-cover"
                  priority
                />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-full border border-dashed border-indigo-500/20"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 flex justify-center"
        >
          <a href="#about" aria-label="Scroll to about section">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <HiArrowDown className="h-6 w-6 text-muted" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

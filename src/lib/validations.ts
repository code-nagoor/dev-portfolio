import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const projectSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().min(10, "Description is required"),
  techStack: z.string().min(1, "Add at least one technology"),
  github: z.string().url().optional().or(z.literal("")),
  demo: z.string().url().optional().or(z.literal("")),
  category: z.string().min(1, "Category is required"),
  tags: z.string().optional(),
  featured: z.boolean(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.enum([
    "frontend",
    "backend",
    "mobile",
    "database",
    "cloud",
    "devops",
    "tools",
  ]),
  proficiency: z.number().min(0).max(100),
});

export type SkillFormData = z.infer<typeof skillSchema>;

export const experienceSchema = z.object({
  company: z.string().min(1, "Company is required"),
  role: z.string().min(1, "Role is required"),
  description: z.string().min(10, "Description is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  current: z.boolean(),
  technologies: z.string().optional(),
});

export type ExperienceFormData = z.infer<typeof experienceSchema>;

export const loginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

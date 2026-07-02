import type {
  AboutSettings,
  BlogPost,
  Certificate,
  ContactMessage,
  Education,
  Experience,
  HeroSettings,
  Project,
  SiteSettings,
  Skill,
} from "@/types";

export const sampleHero: HeroSettings = {
  headline: "Senior Software Engineer",
  subheadline: "Building elegant, scalable digital experiences",
  bio: "Full-stack developer with 8+ years crafting performant web applications, leading engineering teams, and shipping products used by millions.",
  profileImage: "/profile.svg",
  resumeUrl: "/resume.pdf",
  ctaPrimary: "View Projects",
  ctaSecondary: "Get in Touch",
  socialLinks: [
    { platform: "GitHub", url: "https://github.com", icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
    { platform: "Twitter", url: "https://twitter.com", icon: "twitter" },
  ],
};

export const sampleAbout: AboutSettings = {
  summary:
    "I'm a passionate software engineer specializing in React, Node.js, and cloud architecture. I thrive at the intersection of design and engineering — building products that are both beautiful and robust.",
  achievements: [
    "Led migration of monolith to microservices serving 2M+ users",
    "Reduced page load time by 60% through performance optimization",
    "Mentored 12 junior developers into senior roles",
    "Open source contributor with 500+ GitHub stars",
  ],
  stats: [
    { label: "Years Experience", value: "8+" },
    { label: "Projects Delivered", value: "50+" },
    { label: "Happy Clients", value: "30+" },
    { label: "Code Commits", value: "10K+" },
  ],
};

export const sampleSettings: SiteSettings = {
  hero: sampleHero,
  about: sampleAbout,
  siteName: "Alex Morgan",
  siteDescription:
    "Senior Software Engineer portfolio — React, Next.js, TypeScript, and cloud-native development.",
  email: "hello@alexmorgan.dev",
  analytics: { pageViews: 12450, projectViews: 8320, messages: 156 },
};

export const sampleProjects: Project[] = [
  {
    id: "1",
    title: "CloudSync Platform",
    description:
      "Enterprise SaaS platform for real-time file synchronization across devices with end-to-end encryption.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "AWS", "Redis"],
    github: "https://github.com",
    demo: "https://example.com",
    images: ["/projects/project-1.svg"],
    featured: true,
    category: "SaaS",
    tags: ["full-stack", "cloud", "enterprise"],
    createdAt: "2025-06-01",
  },
  {
    id: "2",
    title: "DevMetrics Dashboard",
    description:
      "Analytics dashboard for engineering teams with DORA metrics, sprint insights, and custom reporting.",
    techStack: ["React", "D3.js", "Node.js", "MongoDB"],
    github: "https://github.com",
    demo: "https://example.com",
    images: ["/projects/project-2.svg"],
    featured: true,
    category: "Web App",
    tags: ["analytics", "dashboard"],
    createdAt: "2025-03-15",
  },
  {
    id: "3",
    title: "FitTrack Mobile",
    description:
      "Cross-platform fitness tracking app with AI-powered workout recommendations and social features.",
    techStack: ["React Native", "Firebase", "TensorFlow Lite"],
    demo: "https://example.com",
    images: ["/projects/project-3.svg"],
    featured: false,
    category: "Mobile App",
    tags: ["mobile", "health", "ai"],
    createdAt: "2024-11-20",
  },
  {
    id: "4",
    title: "API Gateway Service",
    description:
      "High-performance API gateway with rate limiting, authentication, and observability built in Go.",
    techStack: ["Go", "Kubernetes", "Prometheus", "gRPC"],
    github: "https://github.com",
    images: ["/projects/project-4.svg"],
    featured: false,
    category: "API",
    tags: ["backend", "infrastructure"],
    createdAt: "2024-08-10",
  },
  {
    id: "5",
    title: "Design System Kit",
    description:
      "Open-source component library with 60+ accessible React components and comprehensive documentation.",
    techStack: ["React", "Storybook", "Tailwind CSS", "TypeScript"],
    github: "https://github.com",
    demo: "https://example.com",
    images: ["/projects/project-5.svg"],
    featured: true,
    category: "Open Source",
    tags: ["design-system", "open-source"],
    createdAt: "2024-05-01",
  },
  {
    id: "6",
    title: "E-Commerce Engine",
    description:
      "Headless commerce platform with multi-tenant support, payment integrations, and inventory management.",
    techStack: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    demo: "https://example.com",
    images: ["/projects/project-6.svg"],
    featured: false,
    category: "Web App",
    tags: ["e-commerce", "payments"],
    createdAt: "2024-01-15",
  },
];

export const sampleSkills: Skill[] = [
  { id: "1", name: "React / Next.js", category: "frontend", proficiency: 95 },
  { id: "2", name: "TypeScript", category: "frontend", proficiency: 92 },
  { id: "3", name: "Tailwind CSS", category: "frontend", proficiency: 90 },
  { id: "4", name: "Vue.js", category: "frontend", proficiency: 75 },
  { id: "5", name: "Node.js", category: "backend", proficiency: 90 },
  { id: "6", name: "Python", category: "backend", proficiency: 82 },
  { id: "7", name: "Go", category: "backend", proficiency: 70 },
  { id: "8", name: "GraphQL", category: "backend", proficiency: 85 },
  { id: "9", name: "React Native", category: "mobile", proficiency: 78 },
  { id: "10", name: "Flutter", category: "mobile", proficiency: 65 },
  { id: "11", name: "PostgreSQL", category: "database", proficiency: 88 },
  { id: "12", name: "MongoDB", category: "database", proficiency: 85 },
  { id: "13", name: "Redis", category: "database", proficiency: 80 },
  { id: "14", name: "AWS", category: "cloud", proficiency: 85 },
  { id: "15", name: "GCP", category: "cloud", proficiency: 72 },
  { id: "16", name: "Firebase", category: "cloud", proficiency: 88 },
  { id: "17", name: "Docker", category: "devops", proficiency: 88 },
  { id: "18", name: "Kubernetes", category: "devops", proficiency: 75 },
  { id: "19", name: "CI/CD", category: "devops", proficiency: 85 },
  { id: "20", name: "Git", category: "tools", proficiency: 95 },
  { id: "21", name: "Figma", category: "tools", proficiency: 70 },
];

export const sampleExperience: Experience[] = [
  {
    id: "1",
    company: "TechCorp Inc.",
    role: "Senior Software Engineer",
    description:
      "Lead frontend architecture for enterprise SaaS platform. Built design system adopted by 5 teams. Reduced bundle size by 40%.",
    startDate: "2022-01",
    current: true,
    technologies: ["React", "Next.js", "TypeScript", "AWS"],
  },
  {
    id: "2",
    company: "StartupXYZ",
    role: "Full Stack Developer",
    description:
      "Founding engineer building MVP to product-market fit. Implemented payment system processing $2M+ annually.",
    startDate: "2019-06",
    endDate: "2021-12",
    current: false,
    technologies: ["Node.js", "React", "PostgreSQL", "Stripe"],
  },
  {
    id: "3",
    company: "Digital Agency Co.",
    role: "Frontend Developer",
    description:
      "Delivered 20+ client projects. Specialized in responsive design and performance optimization.",
    startDate: "2017-03",
    endDate: "2019-05",
    current: false,
    technologies: ["JavaScript", "Vue.js", "Sass", "WordPress"],
  },
];

export const sampleEducation: Education[] = [
  {
    id: "1",
    institution: "Stanford University",
    degree: "M.S.",
    field: "Computer Science",
    startDate: "2015",
    endDate: "2017",
    description: "Focus on distributed systems and machine learning.",
  },
  {
    id: "2",
    institution: "UC Berkeley",
    degree: "B.S.",
    field: "Computer Science",
    startDate: "2011",
    endDate: "2015",
    description: "Dean's List, ACM Programming Competition finalist.",
  },
];

export const sampleCertificates: Certificate[] = [
  {
    id: "1",
    name: "AWS Solutions Architect Professional",
    issuer: "Amazon Web Services",
    date: "2024-06",
    url: "https://aws.amazon.com",
  },
  {
    id: "2",
    name: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    date: "2023-11",
    url: "https://cloud.google.com",
  },
  {
    id: "3",
    name: "Certified Kubernetes Administrator",
    issuer: "CNCF",
    date: "2023-03",
  },
];

export const sampleBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Scalable React Applications",
    slug: "building-scalable-react-applications",
    excerpt:
      "Patterns and practices for structuring large React codebases that remain maintainable as your team grows.",
    content: "Full article content here...",
    tags: ["react", "architecture"],
    published: true,
    createdAt: "2025-05-10",
  },
  {
    id: "2",
    title: "The Future of Server Components",
    slug: "future-of-server-components",
    excerpt:
      "How React Server Components are changing the way we think about data fetching and rendering.",
    content: "Full article content here...",
    tags: ["react", "nextjs"],
    published: true,
    createdAt: "2025-02-20",
  },
];

export const sampleMessages: ContactMessage[] = [
  {
    id: "1",
    name: "Jane Doe",
    email: "jane@company.com",
    subject: "Freelance Opportunity",
    message: "Hi, we'd love to discuss a project with you.",
    read: false,
    createdAt: "2025-06-28",
  },
];

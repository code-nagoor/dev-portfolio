"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiHome,
  HiFolder,
  HiCog6Tooth,
  HiEnvelope,
  HiChartBar,
  HiAcademicCap,
  HiBriefcase,
  HiShieldCheck,
  HiArrowLeftOnRectangle,
} from "react-icons/hi2";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const links = [
  { href: "/admin", label: "Dashboard", icon: HiHome },
  { href: "/admin/projects", label: "Projects", icon: HiFolder },
  { href: "/admin/skills", label: "Skills", icon: HiCog6Tooth },
  { href: "/admin/experience", label: "Experience", icon: HiBriefcase },
  { href: "/admin/certificates", label: "Certificates", icon: HiShieldCheck },
  { href: "/admin/messages", label: "Messages", icon: HiEnvelope },
  { href: "/admin/settings", label: "Settings", icon: HiAcademicCap },
  { href: "/admin/analytics", label: "Analytics", icon: HiChartBar },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-full w-64 flex-col glass border-r border-white/5">
      <div className="p-6">
        <Link href="/admin" className="text-lg font-bold gradient-text">
          Admin Panel
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
              pathname === href
                ? "bg-indigo-600/20 text-indigo-400"
                : "text-muted hover:bg-white/5 hover:text-foreground",
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-white/5 p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted hover:bg-white/5 transition-colors"
        >
          View Site
        </Link>
        <button
          onClick={() => logout()}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <HiArrowLeftOnRectangle className="h-5 w-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}

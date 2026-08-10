"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Activity,
  BarChart3,
  Settings,
  Shield,
  Video,
  UserCircle,
  Mail,
} from "lucide-react";

const MOCK_ROLE = "admin";

const items = [
  {
    href: "/",
    label: "Overview",
    icon: LayoutDashboard,
    roles: ["hr", "interviewer", "viewer"],
  },
  {
    href: "/interview",
    label: "Interview",
    icon: Video,
    roles: ["interviewer"],
  },
  {
    href: "/sessions",
    label: "Sessions",
    icon: Activity,
    roles: ["hr", "interviewer", "viewer"],
  },
  {
    href: "/candidates",
    label: "Candidates",
    icon: UserCircle,
    roles: ["hr", "viewer"],
  },
  { href: "/workers", label: "Workers", icon: Users, roles: [] },
  { href: "/analytics", label: "Analytics", icon: BarChart3, roles: ["hr"] },
  { href: "/settings", label: "Settings", icon: Settings, roles: [] },
  {
    href: "http://localhost:8080",
    label: "Digest Control",
    icon: Mail,
    external: true,
    roles: [],
  },
];

function canSee(role, item) {
  if (role === "admin") return true;
  return item.roles.includes(role);
}

function Sidebar({ mobile = false, onNavigate, role = MOCK_ROLE }) {
  const pathname = usePathname();
  const visibleItems = items.filter(function (it) {
    return canSee(role, it);
  });

  return (
    <aside
      className={cn(
        mobile
          ? "flex w-full flex-col"
          : "hidden w-60 shrink-0 border-r border-border bg-bg-panel md:flex md:flex-col",
      )}
    >
      <div className="flex h-14 items-center gap-2 border-b border-border px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-white">
          <Shield size={16} />
        </div>
        <div>
          <div className="text-sm font-semibold text-zinc-100">
            AI-Intelliview
          </div>
          <div className="text-[10px] uppercase tracking-wider text-muted">
            Orchestrator
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {visibleItems.map(function (it) {
          const active =
            pathname === it.href ||
            (it.href !== "/" && pathname.startsWith(it.href));
          const Icon = it.icon;

          if (it.external) {
            return (
              <a
                key={it.href}
                href={it.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm transition text-zinc-400 hover:bg-bg-card hover:text-zinc-100"
              >
                <Icon size={16} />
                <span>{it.label}</span>
              </a>
            );
          }

          return (
            <Link
              key={it.href}
              href={it.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition",
                active
                  ? "bg-accent/15 text-accent-light"
                  : "text-zinc-400 hover:bg-bg-card hover:text-zinc-100",
              )}
            >
              <Icon size={16} />
              <span>{it.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4 text-[10px] text-muted">
        v0.2.0 · © Mukta Redij
      </div>
    </aside>
  );
}

export { Sidebar };

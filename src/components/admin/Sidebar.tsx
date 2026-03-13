"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  Mail,
  Users,
  GitBranch,
  FolderKanban,
  Phone,
  Activity,
  Plug,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/clients", label: "Client Finder", icon: Search },
  { href: "/admin/outreach", label: "Outreach", icon: Mail },
  { href: "/admin/crm", label: "Leads & CRM", icon: Users },
  { href: "/admin/workflows", label: "Workflows", icon: GitBranch },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/voice-agents", label: "Voice Agents", icon: Phone },
  { href: "/admin/activity", label: "Activity", icon: Activity },
  { href: "/admin/integrations", label: "Integrations", icon: Plug },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-[68px]" : "w-[240px]"
      } h-screen bg-[#111] text-white flex flex-col shrink-0 transition-all duration-200`}
    >
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-white/8">
        {!collapsed && (
          <span className="text-sm font-bold tracking-tight">ProzessNova</span>
        )}
        {collapsed && <span className="text-sm font-bold mx-auto">PN</span>}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 mx-2 px-3 py-2 rounded text-[13px] transition-colors ${
                active
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} strokeWidth={1.6} className="shrink-0" />
              {!collapsed && item.label}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="h-10 flex items-center justify-center border-t border-white/8 text-white/40 hover:text-white/70 transition-colors"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, DollarSign, Calendar, Users, Package,
  ClipboardList, FileText, CheckSquare, BarChart3,
  ChevronLeft, ChevronRight, HardHat, X
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Budget", href: "/budget", icon: DollarSign },
  { label: "Schedule", href: "/schedule", icon: Calendar },
  { label: "Contractors", href: "/contractors", icon: Users },
  { label: "Materials", href: "/materials", icon: Package },
  { label: "Daily Progress", href: "/progress", icon: ClipboardList },
  { label: "Permits", href: "/permits", icon: FileText },
  { label: "Quality", href: "/quality", icon: CheckSquare },
  { label: "Resources", href: "/resources", icon: BarChart3 },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onMobileClose} />
      )}
      <aside className={`sidebar fixed top-0 left-0 z-50 flex flex-col ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <HardHat size={20} className="text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-white font-bold text-sm leading-tight">ConstructPM</p>
              <p className="text-blue-300 text-xs truncate">Summer 2026 Retail</p>
            </div>
          )}
          <button
            onClick={onMobileClose}
            className="ml-auto text-white/50 hover:text-white md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <p className={`text-xs font-semibold text-blue-400/60 uppercase tracking-wider px-2 mb-2 ${collapsed ? "hidden" : ""}`}>
            Navigation
          </p>
          {navItems.map(({ label, href, icon: Icon }) => {
            const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`nav-link mb-1 ${isActive ? "active" : ""}`}
                title={collapsed ? label : undefined}
                onClick={onMobileClose}
              >
                <Icon size={18} className="nav-icon" />
                {!collapsed && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle (desktop) */}
        <div className="p-3 border-t border-white/10 hidden md:block">
          <button
            onClick={onToggle}
            className="w-full flex items-center justify-center gap-2 text-blue-300 hover:text-white text-sm py-2 px-3 rounded-lg hover:bg-white/10 transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span>Collapse</span></>}
          </button>
        </div>
      </aside>
    </>
  );
}

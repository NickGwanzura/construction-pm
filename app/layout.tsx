"use client";
import "./globals.css";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/budget": "Budget Management",
  "/schedule": "Schedule & Timeline",
  "/contractors": "Contractors & Vendors",
  "/materials": "Materials & Inventory",
  "/progress": "Daily Progress",
  "/permits": "Permits & Compliance",
  "/quality": "Quality & Inspections",
  "/resources": "Resource Allocation",
};

function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "ConstructPM";

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className={`flex-1 flex flex-col min-w-0 main-content ${collapsed ? "sidebar-collapsed" : ""}`}>
        <Header title={title} onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>ConstructPM · Summer 2026 Retail Complex</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

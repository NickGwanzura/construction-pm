"use client";
import Link from "next/link";
import {
  DollarSign, Calendar, Users, Package, ClipboardList,
  FileText, CheckSquare, BarChart3, AlertTriangle, TrendingUp,
  TrendingDown, CheckCircle2, Clock, ArrowRight
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { project, budgetItems, milestones, contractors, budgetChartData, changeOrders, dailyLogs } from "@/data/mockData";

const totalSpent = budgetItems.reduce((s, i) => s + i.spent, 0);
const totalBudget = project.totalBudget;
const budgetUsedPct = Math.round((totalSpent / totalBudget) * 100);
const avgPerformance = (contractors.reduce((s, c) => s + c.performance, 0) / contractors.length).toFixed(1);
const pendingCOs = changeOrders.filter(c => c.status === "Pending").length;

const quickLinks = [
  { label: "Budget", href: "/budget", icon: DollarSign, color: "bg-blue-50 text-blue-700" },
  { label: "Schedule", href: "/schedule", icon: Calendar, color: "bg-purple-50 text-purple-700" },
  { label: "Contractors", href: "/contractors", icon: Users, color: "bg-green-50 text-green-700" },
  { label: "Materials", href: "/materials", icon: Package, color: "bg-orange-50 text-orange-700" },
  { label: "Progress", href: "/progress", icon: ClipboardList, color: "bg-teal-50 text-teal-700" },
  { label: "Permits", href: "/permits", icon: FileText, color: "bg-red-50 text-red-700" },
  { label: "Quality", href: "/quality", icon: CheckSquare, color: "bg-yellow-50 text-yellow-700" },
  { label: "Resources", href: "/resources", icon: BarChart3, color: "bg-indigo-50 text-indigo-700" },
];

function MetricCard({ label, value, sub, icon: Icon, iconBg, trend }: {
  label: string; value: string; sub: string; icon: React.ElementType;
  iconBg: string; trend?: "up" | "down" | "neutral";
}) {
  return (
    <div className="card card-metric p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p className="text-xs text-gray-400 mt-1">{sub}</p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}>
          <Icon size={22} />
        </div>
      </div>
      {trend && (
        <div className={`flex items-center gap-1 mt-3 text-xs font-medium ${trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-gray-500"}`}>
          {trend === "up" ? <TrendingUp size={13} /> : trend === "down" ? <TrendingDown size={13} /> : null}
          {trend === "up" ? "Favorable" : trend === "down" ? "Needs attention" : "On track"}
        </div>
      )}
    </div>
  );
}

const formatCurrency = (v: number) => `$${(v / 1000).toFixed(0)}K`;

export default function DashboardPage() {
  const activePhase = milestones.find(m => m.status === "In Progress");
  const atRiskPhase = milestones.find(m => m.status === "At Risk");

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Alerts */}
      <div className="space-y-2">
        <div className="alert-banner alert-yellow">
          <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Material Delivery Delay</p>
            <p className="text-sm opacity-90">Electrical wiring (12 AWG) delayed 3 days by supplier Wesco Electric. MEP rough-in may be impacted.</p>
          </div>
          <Link href="/materials" className="ml-auto text-xs font-semibold underline opacity-80 hover:opacity-100 flex-shrink-0">View</Link>
        </div>
        <div className="alert-banner alert-red">
          <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Contractor Behind Schedule</p>
            <p className="text-sm opacity-90">HVAC Solutions LLC is behind schedule. MEP Rough-In phase is flagged At Risk. Corrective action in progress.</p>
          </div>
          <Link href="/contractors" className="ml-auto text-xs font-semibold underline opacity-80 hover:opacity-100 flex-shrink-0">View</Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          label="Total Budget" value="$2.5M" sub={`$${((totalBudget - totalSpent) / 1000).toFixed(0)}K remaining`}
          icon={DollarSign} iconBg="bg-blue-100 text-blue-700" trend="up"
        />
        <MetricCard
          label="Budget Used" value={`${budgetUsedPct}%`} sub={`$${(totalSpent / 1000).toFixed(0)}K of $2,500K`}
          icon={TrendingUp} iconBg="bg-green-100 text-green-700" trend="up"
        />
        <MetricCard
          label="Schedule" value="8 Days Ahead" sub="Phase 2: 55% complete"
          icon={Calendar} iconBg="bg-purple-100 text-purple-700" trend="up"
        />
        <MetricCard
          label="Contractor Score" value={`${avgPerformance}/5`} sub="Average across 6 contractors"
          icon={Users} iconBg="bg-orange-100 text-orange-700" trend="neutral"
        />
      </div>

      {/* Project Progress + Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Project Health */}
        <div className="card p-5 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-900">Project Health</h2>
            <span className="badge badge-blue">In Progress</span>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-gray-600 font-medium">Overall Completion</span>
              <span className="font-bold text-blue-700">{project.progress}%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar bg-blue-600" style={{ width: `${project.progress}%` }} />
            </div>
          </div>
          <div className="space-y-3">
            {milestones.map(m => (
              <div key={m.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-700 font-medium">{m.phase}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">{m.complete}%</span>
                    <span className={`badge text-xs ${
                      m.status === "Completed" ? "badge-green" :
                      m.status === "In Progress" ? "badge-blue" :
                      m.status === "At Risk" ? "badge-red" : "badge-gray"
                    }`}>{m.status}</span>
                  </div>
                </div>
                <div className="progress-bar-bg" style={{ height: 6 }}>
                  <div className={`progress-bar ${
                    m.status === "Completed" ? "bg-green-500" :
                    m.status === "In Progress" ? "bg-blue-500" :
                    m.status === "At Risk" ? "bg-red-400" : "bg-gray-300"
                  }`} style={{ width: `${m.complete}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 text-green-600 mb-0.5">
                <CheckCircle2 size={14} />
                <span className="text-xs font-semibold">On Budget</span>
              </div>
              <p className="text-xs text-gray-400">-$245K variance</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 text-green-600 mb-0.5">
                <Clock size={14} />
                <span className="text-xs font-semibold">Ahead of Schedule</span>
              </div>
              <p className="text-xs text-gray-400">8 days ahead</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 text-yellow-600 mb-0.5">
                <AlertTriangle size={14} />
                <span className="text-xs font-semibold">{pendingCOs} Change Orders</span>
              </div>
              <p className="text-xs text-gray-400">Awaiting approval</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="card p-5">
          <h2 className="text-base font-bold text-gray-900 mb-4">Quick Navigation</h2>
          <div className="grid grid-cols-2 gap-2">
            {quickLinks.map(({ label, href, icon: Icon, color }) => (
              <Link key={href} href={href}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl ${color} hover:opacity-80 transition-opacity`}
              >
                <Icon size={20} />
                <span className="text-xs font-semibold">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Budget Chart + Activity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-5 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-900">Budget vs. Actual by Category</h2>
            <Link href="/budget" className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
              Full Report <ArrowRight size={12} />
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={budgetChartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`$${(v as number).toLocaleString()}`, ""]} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="budgeted" name="Budgeted" fill="#dbeafe" stroke="#1e40af" strokeWidth={1} radius={[3,3,0,0]} />
              <Bar dataKey="spent" name="Spent" fill="#1e40af" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-900">Recent Activity</h2>
            <Link href="/progress" className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
              All logs <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {dailyLogs.slice(0, 5).map(log => (
              <div key={log.id} className="flex gap-3 items-start">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-700 truncate">{log.contractor}</p>
                  <p className="text-xs text-gray-500 truncate">{log.tasksCompleted}</p>
                  <p className="text-xs text-gray-400">{log.date} · {log.crewSize} crew</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span>Today&apos;s Crew on Site</span>
              <span className="font-bold text-gray-800">45 workers</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Active Contractors</span>
              <span className="font-bold text-gray-800">5 of 6</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

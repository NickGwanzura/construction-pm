"use client";
import { useState } from "react";
import { Calendar, AlertTriangle, CheckCircle2, Clock, ChevronRight } from "lucide-react";
import { milestones } from "@/data/mockData";

const GANTT_START = new Date("2026-04-15");
const GANTT_END = new Date("2026-07-30");
const TOTAL_DAYS = Math.ceil((GANTT_END.getTime() - GANTT_START.getTime()) / 86400000);

function dayOffset(dateStr: string) {
  return Math.ceil((new Date(dateStr).getTime() - GANTT_START.getTime()) / 86400000);
}
function dayWidth(start: string, end: string) {
  return Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / 86400000);
}

const statusColors: Record<string, string> = {
  Completed: "bg-green-500",
  "In Progress": "bg-blue-500",
  "At Risk": "bg-red-400",
  "Not Started": "bg-gray-300",
};

const months = ["Apr", "May", "Jun", "Jul"];
const monthOffsets = [0, 15, 46, 76];

export default function SchedulePage() {
  const [selected, setSelected] = useState<typeof milestones[0] | null>(null);

  const delayLog = [
    { date: "2026-05-09", phase: "Structure", cause: "Rain delay — 2 hours lost", impact: "Minor (0.5 days)", status: "Recovered" },
    { date: "2026-05-14", phase: "MEP Rough-In", cause: "HVAC supplier delayed ductwork shipment", impact: "3-5 days risk", status: "Active" },
  ];

  const upcomingDeadlines = [
    { date: "2026-05-20", item: "Structural steel erection inspection", phase: "Structure" },
    { date: "2026-05-25", item: "Roof structure completion", phase: "Structure" },
    { date: "2026-06-05", item: "Phase 2 (Structure) final sign-off", phase: "Structure" },
    { date: "2026-06-06", item: "MEP Rough-In phase start", phase: "MEP Rough-In" },
    { date: "2026-06-10", item: "Electrical rough-in inspection", phase: "MEP Rough-In" },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Phase Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {milestones.map(m => (
          <div
            key={m.id}
            className="card card-metric p-4 cursor-pointer"
            onClick={() => setSelected(m)}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`badge text-xs ${
                m.status === "Completed" ? "badge-green" :
                m.status === "In Progress" ? "badge-blue" :
                m.status === "At Risk" ? "badge-red" : "badge-gray"
              }`}>{m.status}</span>
              <ChevronRight size={14} className="text-gray-400" />
            </div>
            <p className="font-bold text-gray-900 text-sm">{m.phase}</p>
            <p className="text-xs text-gray-500 mb-2">{m.startDate} → {m.endDate}</p>
            <div className="progress-bar-bg" style={{ height: 6 }}>
              <div className={`progress-bar ${statusColors[m.status]}`} style={{ width: `${m.complete}%` }} />
            </div>
            <p className="text-xs text-gray-500 mt-1">{m.complete}% complete</p>
          </div>
        ))}
      </div>

      {/* Gantt Chart */}
      <div className="card p-5 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-gray-900">Project Gantt Chart</h2>
          <div className="flex gap-3 text-xs">
            {Object.entries(statusColors).map(([label, color]) => (
              <div key={label} className="flex items-center gap-1">
                <div className={`w-3 h-3 rounded-sm ${color}`} />
                <span className="text-gray-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <div style={{ minWidth: 700 }}>
            {/* Month Header */}
            <div className="flex mb-2 pl-40">
              {months.map((m, i) => (
                <div
                  key={m}
                  className="text-xs font-semibold text-gray-500 uppercase"
                  style={{ width: `${(30 / TOTAL_DAYS) * 100}%`, minWidth: 60 }}
                >
                  {m}
                </div>
              ))}
            </div>
            {/* Timeline ruler */}
            <div className="flex pl-40 mb-4 relative">
              <div className="flex-1 h-px bg-gray-200 relative">
                {[0, 25, 50, 75, 100].map(pct => (
                  <div key={pct} className="absolute top-0 w-px h-3 bg-gray-300" style={{ left: `${pct}%` }} />
                ))}
              </div>
            </div>

            {milestones.map(m => {
              const left = (dayOffset(m.startDate) / TOTAL_DAYS) * 100;
              const width = (dayWidth(m.startDate, m.endDate) / TOTAL_DAYS) * 100;
              const doneWidth = (width * m.complete) / 100;
              return (
                <div
                  key={m.id}
                  className="flex items-center mb-3 cursor-pointer hover:bg-gray-50 rounded-lg -mx-1 px-1"
                  onClick={() => setSelected(m)}
                >
                  <div className="w-40 pr-4 flex-shrink-0">
                    <p className="font-semibold text-sm text-gray-800 truncate">{m.phase}</p>
                    <p className="text-xs text-gray-400">{m.complete}%</p>
                  </div>
                  <div className="flex-1 relative h-8">
                    {/* Background bar */}
                    <div
                      className="absolute top-1 h-6 rounded-md opacity-20"
                      style={{
                        left: `${left}%`, width: `${width}%`,
                        backgroundColor: m.status === "At Risk" ? "#ef4444" : m.status === "Completed" ? "#22c55e" : "#3b82f6"
                      }}
                    />
                    {/* Progress fill */}
                    <div
                      className={`absolute top-1 h-6 rounded-md ${statusColors[m.status]}`}
                      style={{ left: `${left}%`, width: `${doneWidth}%` }}
                    />
                    {/* Label */}
                    <div
                      className="absolute top-1 h-6 flex items-center px-2 z-10"
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <span className="text-white text-xs font-semibold truncate drop-shadow">{m.phase}</span>
                    </div>
                    {/* Today marker */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-red-500 opacity-60"
                      style={{ left: `${(dayOffset("2026-05-19") / TOTAL_DAYS) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="pl-40 mt-2 flex items-center gap-1 text-xs text-red-500">
              <div className="w-3 h-0.5 bg-red-500" />
              <span>Today (May 19)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Delay Log */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-base font-bold text-gray-900">Delay Log</h2>
          </div>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Phase</th>
                  <th>Cause</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {delayLog.map((d, i) => (
                  <tr key={i}>
                    <td className="text-gray-500 text-sm">{d.date}</td>
                    <td className="font-medium">{d.phase}</td>
                    <td className="text-gray-600 text-sm">{d.cause}</td>
                    <td>
                      <span className={`badge ${d.status === "Active" ? "badge-red" : "badge-green"}`}>{d.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="card p-5">
          <h2 className="text-base font-bold text-gray-900 mb-4">Upcoming Deadlines</h2>
          <div className="space-y-3">
            {upcomingDeadlines.map((d, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar size={16} className="text-blue-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{d.item}</p>
                  <p className="text-xs text-gray-500">{d.date} · {d.phase}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phase Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">{selected.phase}</h3>
              <span className={`badge ${
                selected.status === "Completed" ? "badge-green" :
                selected.status === "In Progress" ? "badge-blue" :
                selected.status === "At Risk" ? "badge-red" : "badge-gray"
              }`}>{selected.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Start Date</p>
                <p className="font-semibold">{selected.startDate}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">End Date</p>
                <p className="font-semibold">{selected.endDate}</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">Completion</span>
                <span className="font-bold text-blue-700">{selected.complete}%</span>
              </div>
              <div className="progress-bar-bg">
                <div className={`progress-bar ${statusColors[selected.status]}`} style={{ width: `${selected.complete}%` }} />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Phase Tasks</p>
              <div className="space-y-2">
                {selected.tasks.map((task, i) => {
                  const done = (i / selected.tasks.length) * 100 < selected.complete;
                  return (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      {done ? <CheckCircle2 size={16} className="text-green-500" /> : <Clock size={16} className="text-gray-300" />}
                      <span className={done ? "text-gray-700" : "text-gray-400"}>{task}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            {selected.status === "At Risk" && (
              <div className="alert-banner alert-red mt-4">
                <AlertTriangle size={16} className="flex-shrink-0" />
                <p className="text-sm">This phase is at risk due to supplier delays. Corrective action in progress with HVAC Solutions LLC.</p>
              </div>
            )}
            <button className="btn-primary mt-4 w-full" onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

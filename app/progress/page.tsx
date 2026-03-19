"use client";
import { useState } from "react";
import { Camera, Users, Cloud, AlertTriangle, ClipboardList } from "lucide-react";
import { dailyLogs } from "@/data/mockData";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const photos = [
  { id: 1, date: "2026-05-15", caption: "Steel erection - columns grid B2-D4", phase: "Structure", contractor: "BuildRight" },
  { id: 2, date: "2026-05-15", caption: "3rd floor decking east section installed", phase: "Structure", contractor: "SteelFrame" },
  { id: 3, date: "2026-05-14", caption: "Roof purlins north half complete", phase: "Structure", contractor: "SteelFrame" },
  { id: 4, date: "2026-05-13", caption: "2nd floor decking overview from crane", phase: "Structure", contractor: "BuildRight" },
  { id: 5, date: "2026-05-12", caption: "Conduit runs floors 1-2 roughed in", phase: "Electrical", contractor: "PowerTech" },
  { id: 6, date: "2026-05-10", caption: "Steel columns A1-B4 with cross bracing", phase: "Structure", contractor: "BuildRight" },
  { id: 7, date: "2026-05-08", caption: "North side backfill complete", phase: "Foundation", contractor: "BuildRight" },
  { id: 8, date: "2026-05-05", caption: "Concrete pour south section - crew of 30", phase: "Foundation", contractor: "BuildRight" },
  { id: 9, date: "2026-05-05", caption: "Ready-mix truck unloading at pour site", phase: "Foundation", contractor: "BuildRight" },
];

const progressTrend = dailyLogs.slice().reverse().map(l => ({ date: l.date.slice(5), progress: l.progress }));

const bgColors = [
  "bg-blue-200", "bg-green-200", "bg-purple-200", "bg-orange-200",
  "bg-teal-200", "bg-pink-200", "bg-yellow-200", "bg-indigo-200", "bg-red-200"
];

export default function ProgressPage() {
  const [selectedLog, setSelectedLog] = useState<typeof dailyLogs[0] | null>(null);

  const safetyLogs = dailyLogs.filter(l => l.safetyNotes !== "None");

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Daily Logs", value: dailyLogs.length.toString(), sub: "Past 2 weeks", icon: ClipboardList, color: "bg-blue-100 text-blue-700" },
          { label: "Photos Captured", value: dailyLogs.reduce((s, l) => s + l.photos, 0).toString(), sub: "Site documentation", icon: Camera, color: "bg-purple-100 text-purple-700" },
          { label: "Total Crew Hours", value: `${(dailyLogs.reduce((s, l) => s + l.crewSize * 8, 0)).toLocaleString()}`, sub: "Across all logs", icon: Users, color: "bg-green-100 text-green-700" },
          { label: "Safety Notes", value: safetyLogs.length.toString(), sub: "Requiring review", icon: AlertTriangle, color: "bg-yellow-100 text-yellow-700" },
        ].map(c => (
          <div key={c.label} className="card card-metric p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{c.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{c.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.color}`}>
                <c.icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Trend Chart */}
      <div className="card p-5">
        <h2 className="text-base font-bold text-gray-900 mb-4">Project Progress Trend (Past 2 Weeks)</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={progressTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis domain={[30, 60]} tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => [`${v}%`, "Progress"]} />
            <Line type="monotone" dataKey="progress" stroke="#1e40af" strokeWidth={2.5} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Photo Gallery */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-gray-900">Site Photo Documentation</h2>
          <span className="text-sm text-gray-500">{photos.length} photos</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {photos.map((p, i) => (
            <div key={p.id} className={`rounded-xl overflow-hidden ${bgColors[i % bgColors.length]} aspect-video flex flex-col items-center justify-center p-3 cursor-pointer hover:opacity-90 transition-opacity`}>
              <Camera size={28} className="text-white/70 mb-2" />
              <p className="text-xs font-semibold text-gray-800 text-center">{p.caption}</p>
              <p className="text-xs text-gray-500 mt-1">{p.date}</p>
              <span className="badge badge-blue text-xs mt-1">{p.phase}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Logs Table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Daily Site Logs</h2>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Contractor</th>
                <th>Crew</th>
                <th>Tasks Completed</th>
                <th>Weather</th>
                <th>Photos</th>
                <th>Safety</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {dailyLogs.map(log => (
                <tr key={log.id}>
                  <td className="text-gray-500 text-sm whitespace-nowrap">{log.date}</td>
                  <td className="font-medium text-gray-800 text-sm">{log.contractor}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Users size={13} className="text-gray-400" />
                      <span className="text-sm">{log.crewSize}</span>
                    </div>
                  </td>
                  <td className="text-sm text-gray-600 max-w-xs truncate">{log.tasksCompleted}</td>
                  <td>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Cloud size={13} />
                      {log.weather}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1 text-sm">
                      <Camera size={13} className="text-gray-400" />
                      {log.photos}
                    </div>
                  </td>
                  <td>
                    {log.safetyNotes === "None"
                      ? <span className="badge badge-green">Clear</span>
                      : <span className="badge badge-yellow">Note</span>
                    }
                  </td>
                  <td>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium" onClick={() => setSelectedLog(log)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Safety Log */}
      {safetyLogs.length > 0 && (
        <div className="card p-5">
          <h2 className="text-base font-bold text-gray-900 mb-4">Safety Incident Log</h2>
          <div className="space-y-3">
            {safetyLogs.map(log => (
              <div key={log.id} className="alert-banner alert-yellow">
                <AlertTriangle size={16} className="flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">{log.date} · {log.contractor}</p>
                  <p className="text-sm opacity-90">{log.safetyNotes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Log Detail Modal */}
      {selectedLog && (
        <div className="modal-overlay" onClick={() => setSelectedLog(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Daily Log — {selectedLog.date}</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Contractor</p>
                <p className="font-semibold text-sm">{selectedLog.contractor}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Crew Size</p>
                <p className="font-semibold text-sm">{selectedLog.crewSize} workers</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Weather</p>
                <p className="font-semibold text-sm">{selectedLog.weather}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Photos Taken</p>
                <p className="font-semibold text-sm">{selectedLog.photos} photos</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mb-3">
              <p className="text-xs font-semibold text-blue-700 mb-1">Tasks Completed</p>
              <p className="text-sm text-gray-700">{selectedLog.tasksCompleted}</p>
            </div>
            <div className={`rounded-xl p-4 mb-4 ${selectedLog.safetyNotes === "None" ? "bg-green-50" : "bg-yellow-50"}`}>
              <p className={`text-xs font-semibold mb-1 ${selectedLog.safetyNotes === "None" ? "text-green-700" : "text-yellow-700"}`}>
                Safety Notes
              </p>
              <p className="text-sm text-gray-700">{selectedLog.safetyNotes}</p>
            </div>
            <button className="btn-primary w-full" onClick={() => setSelectedLog(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

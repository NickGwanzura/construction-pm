"use client";
import { useState } from "react";
import { CheckSquare, XCircle, AlertTriangle, Clock } from "lucide-react";
import { inspections, nonConformances } from "@/data/mockData";

function InspStatus({ s }: { s: string }) {
  const m: Record<string, string> = { Passed: "badge-green", Failed: "badge-red", Scheduled: "badge-blue", Pending: "badge-yellow" };
  return <span className={`badge ${m[s] ?? "badge-gray"}`}>{s}</span>;
}

function NCStatus({ s }: { s: string }) {
  const m: Record<string, string> = { Resolved: "badge-green", Open: "badge-red", "In Progress": "badge-yellow" };
  return <span className={`badge ${m[s] ?? "badge-gray"}`}>{s}</span>;
}

function Severity({ s }: { s: string }) {
  const m: Record<string, string> = { Minor: "badge-yellow", Major: "badge-orange", Critical: "badge-red" };
  return <span className={`badge ${m[s] ?? "badge-gray"}`}>{s}</span>;
}

export default function QualityPage() {
  const [selectedInsp, setSelectedInsp] = useState<typeof inspections[0] | null>(null);
  const [selectedNC, setSelectedNC] = useState<typeof nonConformances[0] | null>(null);

  const passed = inspections.filter(i => i.status === "Passed").length;
  const totalNCs = nonConformances.length;
  const resolvedNCs = nonConformances.filter(n => n.status === "Resolved").length;

  const qualityStandards = [
    { area: "Concrete Work", standard: "ACI 318 - Structural Concrete Building Code", status: "Applied" },
    { area: "Structural Steel", standard: "AISC 360 - Specification for Structural Steel Buildings", status: "Applied" },
    { area: "Electrical", standard: "NFPA 70 - National Electrical Code (NEC)", status: "Applied" },
    { area: "Plumbing", standard: "IPC - International Plumbing Code", status: "Applied" },
    { area: "Accessibility", standard: "ADA Standards for Accessible Design", status: "Applied" },
    { area: "Fire Safety", standard: "NFPA 13 - Sprinkler System Standard", status: "Pending" },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Inspections", value: inspections.filter(i => i.status !== "Scheduled").length.toString(), sub: "Completed to date", icon: CheckSquare, color: "bg-blue-100 text-blue-700" },
          { label: "Pass Rate", value: `${Math.round(passed / inspections.filter(i=>i.status!=="Scheduled").length * 100)}%`, sub: `${passed} of ${inspections.filter(i=>i.status!=="Scheduled").length} passed`, icon: CheckSquare, color: "bg-green-100 text-green-700" },
          { label: "Non-Conformances", value: `${totalNCs}`, sub: `${resolvedNCs} resolved`, icon: XCircle, color: "bg-red-100 text-red-700" },
          { label: "Pending", value: inspections.filter(i => i.status === "Scheduled" || i.status === "Pending").length.toString(), sub: "Upcoming inspections", icon: Clock, color: "bg-yellow-100 text-yellow-700" },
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

      {/* Inspection Log */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Inspection Log</h2>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Inspection Type</th>
                <th>Phase</th>
                <th>Inspector</th>
                <th>Date</th>
                <th>NCs Found</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {inspections.map(i => (
                <tr key={i.id}>
                  <td className="font-semibold text-gray-800">{i.type}</td>
                  <td><span className="badge badge-blue text-xs">{i.phase}</span></td>
                  <td className="text-gray-500 text-sm">{i.inspector}</td>
                  <td className="text-gray-500 text-sm">{i.date}</td>
                  <td>
                    {i.nonConformances > 0
                      ? <span className="text-yellow-600 font-semibold">{i.nonConformances}</span>
                      : <span className="text-green-600">0</span>
                    }
                  </td>
                  <td><InspStatus s={i.status} /></td>
                  <td>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium" onClick={() => setSelectedInsp(i)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Non-Conformance Log */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Non-Conformance Log</h2>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="badge badge-green">{resolvedNCs} Resolved</span>
            <span className="badge badge-red">{totalNCs - resolvedNCs} Open</span>
          </div>
        </div>
        <div className="divide-y divide-gray-50">
          {nonConformances.map(nc => (
            <div key={nc.id} className="p-5 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedNC(nc)}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Severity s={nc.severity} />
                    <NCStatus s={nc.status} />
                    <span className="text-xs text-gray-400">{nc.date} · {nc.phase}</span>
                  </div>
                  <p className="font-semibold text-sm text-gray-800">{nc.description}</p>
                  <p className="text-xs text-gray-500 mt-1">Assigned to: {nc.assignedTo}</p>
                </div>
                <AlertTriangle size={18} className={nc.status === "Resolved" ? "text-gray-300" : "text-yellow-500"} />
              </div>
            </div>
          ))}
          {nonConformances.length === 0 && (
            <div className="p-10 text-center text-gray-400">
              <CheckSquare size={32} className="mx-auto mb-2 text-green-400" />
              <p>No non-conformances recorded</p>
            </div>
          )}
        </div>
      </div>

      {/* Quality Standards */}
      <div className="card p-5">
        <h2 className="text-base font-bold text-gray-900 mb-4">Quality Standards Library</h2>
        <div className="space-y-3">
          {qualityStandards.map((s, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                s.status === "Applied" ? "bg-green-100" : "bg-yellow-100"
              }`}>
                <CheckSquare size={16} className={s.status === "Applied" ? "text-green-600" : "text-yellow-600"} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-gray-800">{s.area}</p>
                <p className="text-xs text-gray-500 truncate">{s.standard}</p>
              </div>
              <span className={`badge text-xs ${s.status === "Applied" ? "badge-green" : "badge-yellow"}`}>
                {s.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Inspection Modal */}
      {selectedInsp && (
        <div className="modal-overlay" onClick={() => setSelectedInsp(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">{selectedInsp.type}</h3>
              <InspStatus s={selectedInsp.status} />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Inspector</p>
                <p className="font-semibold text-sm">{selectedInsp.inspector}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Date</p>
                <p className="font-semibold text-sm">{selectedInsp.date}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Phase</p>
                <p className="font-semibold text-sm">{selectedInsp.phase}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Non-Conformances</p>
                <p className={`font-bold text-xl ${selectedInsp.nonConformances > 0 ? "text-yellow-600" : "text-green-600"}`}>
                  {selectedInsp.nonConformances}
                </p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mb-4">
              <p className="text-xs font-semibold text-blue-700 mb-1">Inspector Notes</p>
              <p className="text-sm text-gray-700">{selectedInsp.notes}</p>
            </div>
            <button className="btn-primary w-full" onClick={() => setSelectedInsp(null)}>Close</button>
          </div>
        </div>
      )}

      {/* NC Detail Modal */}
      {selectedNC && (
        <div className="modal-overlay" onClick={() => setSelectedNC(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <Severity s={selectedNC.severity} />
              <NCStatus s={selectedNC.status} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">{selectedNC.description}</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Date</p>
                <p className="font-semibold text-sm">{selectedNC.date}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Phase</p>
                <p className="font-semibold text-sm">{selectedNC.phase}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                <p className="text-xs text-gray-500">Assigned To</p>
                <p className="font-semibold text-sm">{selectedNC.assignedTo}</p>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 mb-4">
              <p className="text-xs font-semibold text-green-700 mb-1">Corrective Action</p>
              <p className="text-sm text-gray-700">{selectedNC.correctiveAction}</p>
            </div>
            <button className="btn-primary w-full" onClick={() => setSelectedNC(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

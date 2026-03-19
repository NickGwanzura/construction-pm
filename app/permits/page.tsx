"use client";
import { useState } from "react";
import { FileText, CheckCircle2, Clock, AlertCircle, Download, ExternalLink } from "lucide-react";
import { permits, complianceItems } from "@/data/mockData";

function PermitStatus({ s }: { s: string }) {
  const map: Record<string, string> = {
    Approved: "badge-green", Pending: "badge-yellow", Expired: "badge-red", "Under Review": "badge-blue"
  };
  return <span className={`badge ${map[s] ?? "badge-gray"}`}>{s}</span>;
}

function ComplianceStatus({ s }: { s: string }) {
  const map: Record<string, string> = {
    Complete: "badge-green", "In Progress": "badge-blue", "Not Started": "badge-gray", Failed: "badge-red"
  };
  return <span className={`badge ${map[s] ?? "badge-gray"}`}>{s}</span>;
}

export default function PermitsPage() {
  const [selectedPermit, setSelectedPermit] = useState<typeof permits[0] | null>(null);

  const completeCount = complianceItems.filter(c => c.status === "Complete").length;
  const inProgressCount = complianceItems.filter(c => c.status === "In Progress").length;

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Permits", value: permits.length.toString(), sub: "On file", icon: FileText, color: "bg-blue-100 text-blue-700" },
          { label: "Active Permits", value: permits.filter(p => p.status === "Approved").length.toString(), sub: "Currently valid", icon: CheckCircle2, color: "bg-green-100 text-green-700" },
          { label: "Pending", value: permits.filter(p => p.status === "Pending").length.toString(), sub: "Awaiting issuance", icon: Clock, color: "bg-yellow-100 text-yellow-700" },
          { label: "Compliance", value: `${completeCount}/${complianceItems.length}`, sub: "Items complete", icon: AlertCircle, color: "bg-purple-100 text-purple-700" },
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

      {/* Permit Registry */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Permit Registry</h2>
          <button className="btn-primary text-sm no-print">
            <FileText size={14} /> Add Permit
          </button>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Permit Type</th>
                <th>Issuing Authority</th>
                <th>Application Date</th>
                <th>Issued Date</th>
                <th>Expiration</th>
                <th>Status</th>
                <th>Documents</th>
              </tr>
            </thead>
            <tbody>
              {permits.map(p => (
                <tr key={p.id}>
                  <td className="font-semibold text-gray-800">{p.type}</td>
                  <td className="text-gray-500 text-sm">{p.issuer}</td>
                  <td className="text-gray-500 text-sm">{p.applicationDate}</td>
                  <td className="text-sm">{p.issuedDate}</td>
                  <td className={`text-sm ${p.status === "Expired" ? "text-red-600 font-semibold" : ""}`}>
                    {p.expirationDate}
                  </td>
                  <td><PermitStatus s={p.status} /></td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        onClick={() => setSelectedPermit(p)}
                      >
                        View
                      </button>
                      <button className="text-gray-500 hover:text-gray-700" onClick={() => alert("Downloading...")}>
                        <Download size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Compliance Checklist */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900">Compliance Checklist</h2>
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-500">
                <span className="font-bold text-green-600">{completeCount}</span> / {complianceItems.length} Complete
              </div>
              <div className="w-24 progress-bar-bg">
                <div className="progress-bar bg-green-500" style={{ width: `${(completeCount / complianceItems.length) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
        <div className="divide-y divide-gray-50">
          {complianceItems.map(item => (
            <div key={item.id} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                item.status === "Complete" ? "bg-green-100" :
                item.status === "In Progress" ? "bg-blue-100" : "bg-gray-100"
              }`}>
                {item.status === "Complete"
                  ? <CheckCircle2 size={16} className="text-green-600" />
                  : item.status === "In Progress"
                  ? <Clock size={16} className="text-blue-600" />
                  : <AlertCircle size={16} className="text-gray-400" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm text-gray-800">{item.item}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.notes}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs text-gray-400">Due: {item.dueDate}</span>
                    <ComplianceStatus s={item.status} />
                    <span className={`badge badge-gray text-xs`}>{item.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inspection Schedule */}
      <div className="card p-5">
        <h2 className="text-base font-bold text-gray-900 mb-4">Upcoming Inspections</h2>
        <div className="space-y-3">
          {[
            { date: "2026-05-20", type: "Steel erection inspection — Phase 2", agency: "Structural Engineer", status: "Scheduled" },
            { date: "2026-06-10", type: "Electrical rough-in inspection", agency: "City Electrical Inspector", status: "Pending" },
            { date: "2026-06-25", type: "Plumbing rough-in inspection", agency: "City Building Dept", status: "Pending" },
            { date: "2026-07-15", type: "Fire suppression rough-in", agency: "Fire Marshal", status: "Pending" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText size={18} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-gray-800">{item.type}</p>
                <p className="text-xs text-gray-500">{item.agency}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-700">{item.date}</p>
                <span className={`badge text-xs ${item.status === "Scheduled" ? "badge-blue" : "badge-gray"}`}>{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Permit Detail Modal */}
      {selectedPermit && (
        <div className="modal-overlay" onClick={() => setSelectedPermit(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{selectedPermit.type}</h3>
                <p className="text-sm text-gray-500 mt-1">{selectedPermit.issuer}</p>
              </div>
              <PermitStatus s={selectedPermit.status} />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Application Date</p>
                <p className="font-semibold">{selectedPermit.applicationDate}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Issued Date</p>
                <p className="font-semibold">{selectedPermit.issuedDate}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                <p className="text-xs text-gray-500">Expiration Date</p>
                <p className="font-semibold">{selectedPermit.expirationDate}</p>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button className="btn-secondary" onClick={() => setSelectedPermit(null)}>Close</button>
              <button className="btn-primary" onClick={() => alert("Downloading permit document...")}>
                <Download size={14} /> Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import { Search, Star, Phone, Mail, Shield, DollarSign } from "lucide-react";
import { contractors, communications } from "@/data/mockData";
import type { Contractor } from "@/types";

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={13} className={s <= Math.round(value) ? "text-yellow-400 fill-yellow-400" : "text-gray-200"} />
      ))}
      <span className="text-xs text-gray-500 ml-1">{value.toFixed(1)}</span>
    </div>
  );
}

function PayBadge({ s }: { s: string }) {
  return <span className={`badge ${s === "Current" ? "badge-green" : s === "Overdue" ? "badge-red" : "badge-yellow"}`}>{s}</span>;
}

function TypeBadge({ t }: { t: string }) {
  const colors: Record<string, string> = {
    Email: "badge-blue", RFI: "badge-purple", "Change Order": "badge-yellow",
    Meeting: "badge-green", Notice: "badge-orange"
  };
  return <span className={`badge ${colors[t] ?? "badge-gray"}`}>{t}</span>;
}

export default function ContractorsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Contractor | null>(null);

  const filtered = contractors.filter(c =>
    c.company.toLowerCase().includes(search.toLowerCase()) ||
    c.trade.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Contractors", value: contractors.length.toString(), sub: "Active on project" },
          { label: "Avg Performance", value: `${(contractors.reduce((s,c)=>s+c.performance,0)/contractors.length).toFixed(1)}/5`, sub: "Across all contractors" },
          { label: "Total Invoiced", value: `$${(contractors.reduce((s,c)=>s+c.invoiceTotal,0)/1000).toFixed(0)}K`, sub: "All contractors" },
          { label: "Total Paid", value: `$${(contractors.reduce((s,c)=>s+c.paid,0)/1000).toFixed(0)}K`, sub: "Payments processed" },
        ].map(c => (
          <div key={c.label} className="card card-metric p-5">
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{c.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Contractor Directory */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Contractor Directory</h2>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search contractors..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Trade</th>
                <th>Contact</th>
                <th>Performance</th>
                <th>Invoiced</th>
                <th>Payment</th>
                <th>Insurance</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td>
                    <div>
                      <p className="font-semibold text-gray-800">{c.company}</p>
                      <p className="text-xs text-gray-400">{c.contract} contract</p>
                    </div>
                  </td>
                  <td><span className="badge badge-blue">{c.trade}</span></td>
                  <td>
                    <p className="text-sm font-medium text-gray-700">{c.contact}</p>
                    <p className="text-xs text-gray-400">{c.email}</p>
                  </td>
                  <td><StarRating value={c.performance} /></td>
                  <td>
                    <p className="font-medium">${c.invoiceTotal.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">Paid: ${c.paid.toLocaleString()}</p>
                  </td>
                  <td><PayBadge s={c.paymentStatus} /></td>
                  <td>
                    <span className={`badge ${c.insurance === "Active" ? "badge-green" : "badge-red"}`}>
                      {c.insurance}
                    </span>
                  </td>
                  <td>
                    <button
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      onClick={() => setSelected(c)}
                    >
                      Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Communication Log */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Communication Log</h2>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>From</th>
                <th>To</th>
                <th>Type</th>
                <th>Subject</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {communications.map(c => (
                <tr key={c.id}>
                  <td className="text-gray-500 text-sm whitespace-nowrap">{c.date}</td>
                  <td className="text-sm text-gray-700 max-w-xs truncate">{c.from}</td>
                  <td className="text-sm text-gray-700 max-w-xs truncate">{c.to}</td>
                  <td><TypeBadge t={c.type} /></td>
                  <td className="text-sm text-gray-700 max-w-xs truncate">{c.subject}</td>
                  <td>
                    <span className={`badge ${c.status === "Closed" ? "badge-gray" : c.status === "Pending" ? "badge-yellow" : "badge-blue"}`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contractor Profile Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Shield size={26} className="text-blue-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">{selected.company}</h3>
                <p className="text-sm text-gray-500">{selected.trade}</p>
                <StarRating value={selected.performance} />
              </div>
              <PayBadge s={selected.paymentStatus} />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Primary Contact</p>
                <p className="font-semibold text-sm">{selected.contact}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Insurance Status</p>
                <span className={`badge ${selected.insurance === "Active" ? "badge-green" : "badge-red"}`}>{selected.insurance}</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex gap-2 items-center">
                <Phone size={14} className="text-gray-400" />
                <p className="text-sm">{selected.phone}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex gap-2 items-center">
                <Mail size={14} className="text-gray-400" />
                <p className="text-sm truncate">{selected.email}</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 mb-4">
              <p className="text-xs font-semibold text-blue-700 mb-2">Payment Summary</p>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Contract Value</span>
                <span className="font-bold">{selected.contract}</span>
              </div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Total Invoiced</span>
                <span className="font-semibold">${selected.invoiceTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm mb-3">
                <span className="text-gray-600">Total Paid</span>
                <span className="font-semibold text-green-600">${selected.paid.toLocaleString()}</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar bg-blue-500" style={{ width: `${Math.round(selected.paid/selected.invoiceTotal*100)}%` }} />
              </div>
              <p className="text-xs text-gray-500 mt-1">{Math.round(selected.paid/selected.invoiceTotal*100)}% of invoiced amount paid</p>
            </div>

            <div className="flex gap-3 justify-end">
              <button className="btn-secondary" onClick={() => setSelected(null)}>Close</button>
              <button className="btn-primary">Send Message</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

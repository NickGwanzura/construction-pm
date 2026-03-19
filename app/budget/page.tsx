"use client";
import { useState } from "react";
import { Download, Plus, DollarSign, TrendingDown, AlertCircle, CheckCircle } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line
} from "recharts";
import { budgetItems, changeOrders, project, spendingTrendData } from "@/data/mockData";

const totalBudget = project.totalBudget;
const totalSpent = budgetItems.reduce((s, i) => s + i.spent, 0);
const totalBudgeted = budgetItems.reduce((s, i) => s + i.budgeted, 0);
const remaining = totalBudget - totalSpent;

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Pending: "badge-yellow", Approved: "badge-green", Rejected: "badge-red"
  };
  return <span className={`badge ${map[status] ?? "badge-gray"}`}>{status}</span>;
}

export default function BudgetPage() {
  const [selectedCO, setSelectedCO] = useState<typeof changeOrders[0] | null>(null);

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Budget", value: `$${(totalBudget / 1000000).toFixed(2)}M`, sub: "Approved contract value", color: "bg-blue-100 text-blue-700", icon: DollarSign },
          { label: "Total Spent", value: `$${(totalSpent / 1000).toFixed(0)}K`, sub: `${Math.round(totalSpent/totalBudget*100)}% of budget`, color: "bg-green-100 text-green-700", icon: TrendingDown },
          { label: "Remaining", value: `$${(remaining / 1000).toFixed(0)}K`, sub: "Uncommitted funds", color: "bg-purple-100 text-purple-700", icon: CheckCircle },
          { label: "Pending COs", value: `$${changeOrders.filter(c=>c.status==="Pending").reduce((s,c)=>s+c.amount,0).toLocaleString()}`, sub: `${changeOrders.filter(c=>c.status==="Pending").length} change orders pending`, color: "bg-yellow-100 text-yellow-700", icon: AlertCircle },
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="text-base font-bold text-gray-900 mb-4">Budget vs. Actual by Category</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={budgetItems.map(i => ({ name: i.category, Budgeted: i.budgeted, Spent: i.spent }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tickFormatter={v => `$${v/1000}K`} tick={{ fontSize: 10 }} />
              <Tooltip formatter={(v) => [`$${(v as number).toLocaleString()}`, ""]} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Budgeted" fill="#dbeafe" stroke="#93c5fd" strokeWidth={1} radius={[3,3,0,0]} />
              <Bar dataKey="Spent" fill="#1e40af" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="text-base font-bold text-gray-900 mb-4">Weekly Spending Trend</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={spendingTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={v => `$${v/1000}K`} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`$${(v as number).toLocaleString()}`, ""]} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="spent" name="Actual" stroke="#1e40af" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="projected" name="Projected" stroke="#93c5fd" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Budget Line Items Table */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Budget Line Items</h2>
          <div className="flex gap-2">
            <button className="btn-secondary text-sm no-print" onClick={() => alert("Exporting CSV...")}>
              <Download size={14} /> Export CSV
            </button>
            <button className="btn-primary text-sm no-print">
              <Plus size={14} /> Add Item
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Budgeted</th>
                <th>Spent</th>
                <th>Variance</th>
                <th>% Used</th>
              </tr>
            </thead>
            <tbody>
              {budgetItems.map(item => {
                const pct = Math.round(item.spent / item.budgeted * 100);
                const over = pct > 95;
                return (
                  <tr key={item.id}>
                    <td className="font-semibold text-gray-800">{item.category}</td>
                    <td className="text-gray-500">{item.description}</td>
                    <td>${item.budgeted.toLocaleString()}</td>
                    <td className={over ? "text-red-600 font-semibold" : ""}>${item.spent.toLocaleString()}</td>
                    <td className="text-green-600 font-medium">{item.variance}%</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="progress-bar-bg flex-1 min-w-16">
                          <div className={`progress-bar ${over ? "bg-red-400" : pct > 80 ? "bg-yellow-400" : "bg-blue-500"}`} style={{ width: `${Math.min(pct,100)}%` }} />
                        </div>
                        <span className={`text-xs font-medium ${over ? "text-red-600" : "text-gray-500"}`}>{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-blue-50">
                <td colSpan={2} className="font-bold text-blue-800">TOTALS</td>
                <td className="font-bold">${totalBudgeted.toLocaleString()}</td>
                <td className="font-bold">${totalSpent.toLocaleString()}</td>
                <td className="font-bold text-green-600">{((totalSpent-totalBudgeted)/totalBudgeted*100).toFixed(1)}%</td>
                <td className="font-bold">{Math.round(totalSpent/totalBudgeted*100)}%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Change Orders */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Change Orders</h2>
          <button className="btn-primary text-sm no-print"><Plus size={14} /> New Change Order</button>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Requested By</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {changeOrders.map(co => (
                <tr key={co.id}>
                  <td className="font-mono text-xs text-gray-500">{co.id.toUpperCase()}</td>
                  <td className="font-medium text-gray-800">{co.title}</td>
                  <td className="text-gray-500 text-sm">{co.requestedBy}</td>
                  <td className="text-gray-500 text-sm">{co.date}</td>
                  <td className="font-semibold">${co.amount.toLocaleString()}</td>
                  <td><StatusBadge status={co.status} /></td>
                  <td>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium" onClick={() => setSelectedCO(co)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Change Order Modal */}
      {selectedCO && (
        <div className="modal-overlay" onClick={() => setSelectedCO(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-gray-400 font-mono mb-1">{selectedCO.id.toUpperCase()}</p>
                <h3 className="text-xl font-bold text-gray-900">{selectedCO.title}</h3>
              </div>
              <StatusBadge status={selectedCO.status} />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Requested By</p>
                <p className="font-semibold text-gray-800">{selectedCO.requestedBy}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Amount</p>
                <p className="font-bold text-2xl text-gray-900">${selectedCO.amount.toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Date Submitted</p>
                <p className="font-semibold text-gray-800">{selectedCO.date}</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mb-5">
              <p className="text-xs font-semibold text-blue-700 mb-1">Description</p>
              <p className="text-sm text-gray-700">{selectedCO.description}</p>
            </div>
            <div className="flex gap-3 justify-end">
              <button className="btn-secondary" onClick={() => setSelectedCO(null)}>Close</button>
              {selectedCO.status === "Pending" && (
                <>
                  <button className="btn-danger" onClick={() => setSelectedCO(null)}>Reject</button>
                  <button className="btn-primary" onClick={() => setSelectedCO(null)}>Approve</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

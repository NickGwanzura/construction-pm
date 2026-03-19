"use client";
import { useState } from "react";
import { Search, Package, AlertTriangle, Truck, CheckCircle } from "lucide-react";
import { materials } from "@/data/mockData";

const statusColor: Record<string, string> = {
  "In Stock": "badge-green",
  "In Transit": "badge-blue",
  "Delayed": "badge-red",
  "Ordered": "badge-yellow",
  "Delivered": "badge-green",
};

const categoryColors: Record<string, string> = {
  Structural: "bg-blue-100 text-blue-800",
  Electrical: "bg-yellow-100 text-yellow-800",
  Mechanical: "bg-purple-100 text-purple-800",
  Roofing: "bg-orange-100 text-orange-800",
  Exterior: "bg-teal-100 text-teal-800",
  Insulation: "bg-green-100 text-green-800",
  Finishes: "bg-pink-100 text-pink-800",
};

export default function MaterialsPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const statusCounts = {
    All: materials.length,
    Delayed: materials.filter(m => m.status === "Delayed").length,
    "In Transit": materials.filter(m => m.status === "In Transit").length,
    Ordered: materials.filter(m => m.status === "Ordered").length,
  };

  const filtered = materials.filter(m => {
    const matchSearch = m.item.toLowerCase().includes(search.toLowerCase()) ||
      m.supplier.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || m.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Items", value: materials.length.toString(), icon: Package, color: "bg-blue-100 text-blue-700", sub: "Tracked materials" },
          { label: "Delayed", value: statusCounts.Delayed.toString(), icon: AlertTriangle, color: "bg-red-100 text-red-700", sub: "Require attention" },
          { label: "In Transit", value: statusCounts["In Transit"].toString(), icon: Truck, color: "bg-blue-100 text-blue-700", sub: "On the way" },
          { label: "On Order", value: statusCounts.Ordered.toString(), icon: CheckCircle, color: "bg-yellow-100 text-yellow-700", sub: "Purchase orders issued" },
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

      {/* Alert for delayed items */}
      {materials.some(m => m.status === "Delayed") && (
        <div className="alert-banner alert-red">
          <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Material Delay Alert</p>
            <p className="text-sm opacity-90">
              {materials.filter(m => m.status === "Delayed").map(m => m.item).join(", ")} — supplier delivery delay detected. Review schedule impact.
            </p>
          </div>
        </div>
      )}

      {/* Material Inventory Table */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Material Inventory</h2>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Search materials..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 text-sm py-2"
              />
            </div>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="text-sm py-2"
            >
              {Object.entries(statusCounts).map(([k, v]) => (
                <option key={k} value={k}>{k} ({v})</option>
              ))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Supplier</th>
                <th>Expected Delivery</th>
                <th>Unit Cost</th>
                <th>Total Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id} className={m.status === "Delayed" ? "bg-red-50/50" : ""}>
                  <td className="font-semibold text-gray-800">{m.item}</td>
                  <td>
                    <span className={`badge text-xs ${categoryColors[m.category] ?? "badge-gray"}`}>
                      {m.category}
                    </span>
                  </td>
                  <td>{m.quantity.toLocaleString()} {m.unit}</td>
                  <td className="text-gray-600 text-sm">{m.supplier}</td>
                  <td className={`text-sm ${m.status === "Delayed" ? "text-red-600 font-semibold" : "text-gray-500"}`}>
                    {m.expectedDelivery}
                    {m.status === "Delayed" && <span className="ml-1 text-xs">(Delayed)</span>}
                  </td>
                  <td className="text-sm">${m.unitCost.toFixed(2)}</td>
                  <td className="font-medium">${(m.unitCost * m.quantity).toLocaleString()}</td>
                  <td><span className={`badge ${statusColor[m.status]}`}>{m.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
          <span className="text-sm text-gray-500">{filtered.length} of {materials.length} items shown</span>
          <span className="text-sm font-semibold text-gray-700">
            Total Value: ${filtered.reduce((s, m) => s + m.unitCost * m.quantity, 0).toLocaleString()}
          </span>
        </div>
      </div>

      {/* Delivery Schedule */}
      <div className="card p-5">
        <h2 className="text-base font-bold text-gray-900 mb-4">Upcoming Deliveries</h2>
        <div className="space-y-3">
          {materials
            .filter(m => ["In Transit", "Ordered", "Delayed"].includes(m.status))
            .sort((a, b) => a.expectedDelivery.localeCompare(b.expectedDelivery))
            .map(m => (
              <div key={m.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  m.status === "Delayed" ? "bg-red-100" : m.status === "In Transit" ? "bg-blue-100" : "bg-yellow-100"
                }`}>
                  <Truck size={18} className={
                    m.status === "Delayed" ? "text-red-600" : m.status === "In Transit" ? "text-blue-600" : "text-yellow-600"
                  } />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-800 truncate">{m.item}</p>
                  <p className="text-xs text-gray-500">{m.quantity} {m.unit} from {m.supplier}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`text-sm font-semibold ${m.status === "Delayed" ? "text-red-600" : "text-gray-700"}`}>
                    {m.expectedDelivery}
                  </p>
                  <span className={`badge text-xs ${statusColor[m.status]}`}>{m.status}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

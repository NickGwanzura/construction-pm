"use client";
import { Users, Wrench, TrendingUp, Activity } from "lucide-react";
import { laborEntries, equipment } from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";

function EquipStatus({ s }: { s: string }) {
  const m: Record<string, string> = { Active: "badge-green", Idle: "badge-yellow", Maintenance: "badge-red" };
  return <span className={`badge ${m[s] ?? "badge-gray"}`}>{s}</span>;
}

const utilizationData = laborEntries.map(l => ({
  trade: l.trade.split(" ")[0],
  utilization: l.utilization,
  onSite: l.onSite,
  allocated: l.allocated,
}));

function UtilBar({ pct }: { pct: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="progress-bar-bg flex-1">
        <div
          className={`progress-bar ${pct >= 90 ? "bg-green-500" : pct >= 70 ? "bg-blue-500" : "bg-yellow-400"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={`text-xs font-semibold w-8 text-right ${pct >= 90 ? "text-green-600" : pct >= 70 ? "text-blue-600" : "text-yellow-600"}`}>{pct}%</span>
    </div>
  );
}

export default function ResourcesPage() {
  const totalAllocated = laborEntries.reduce((s, l) => s + l.allocated, 0);
  const totalOnSite = laborEntries.reduce((s, l) => s + l.onSite, 0);
  const avgUtilization = Math.round(laborEntries.reduce((s, l) => s + l.utilization, 0) / laborEntries.length);
  const activeEquipment = equipment.filter(e => e.status === "Active").length;

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Workers", value: totalAllocated.toString(), sub: `${totalOnSite} on site today`, icon: Users, color: "bg-blue-100 text-blue-700" },
          { label: "Labor Utilization", value: `${avgUtilization}%`, sub: "Avg across all trades", icon: TrendingUp, color: "bg-green-100 text-green-700" },
          { label: "Equipment Items", value: equipment.length.toString(), sub: `${activeEquipment} currently active`, icon: Wrench, color: "bg-purple-100 text-purple-700" },
          { label: "Equip. Utilization", value: `${Math.round(equipment.filter(e=>e.status==="Active").reduce((s,e)=>s+e.utilization,0)/equipment.filter(e=>e.status==="Active").length)}%`, sub: "Active equipment avg", icon: Activity, color: "bg-orange-100 text-orange-700" },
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
          <h2 className="text-base font-bold text-gray-900 mb-4">Labor Utilization by Trade</h2>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={utilizationData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" domain={[0, 100]} tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="trade" tick={{ fontSize: 11 }} width={70} />
              <Tooltip formatter={(v) => [`${v}%`, "Utilization"]} />
              <Bar dataKey="utilization" radius={[0, 4, 4, 0]}>
                {utilizationData.map((entry, i) => (
                  <Cell key={i} fill={entry.utilization >= 90 ? "#16a34a" : entry.utilization >= 70 ? "#1e40af" : "#d97706"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-bold text-gray-900 mb-4">Allocated vs. On Site</h2>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={utilizationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="trade" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="allocated" name="Allocated" fill="#dbeafe" stroke="#93c5fd" radius={[3,3,0,0]} />
              <Bar dataKey="onSite" name="On Site" fill="#1e40af" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Labor Schedule Table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Labor Allocation by Trade</h2>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Trade</th>
                <th>Contractor</th>
                <th>Allocated</th>
                <th>On Site</th>
                <th>Phase</th>
                <th>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {laborEntries.map(l => (
                <tr key={l.id}>
                  <td className="font-semibold text-gray-800">{l.trade}</td>
                  <td className="text-gray-500 text-sm">{l.contractor}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Users size={13} className="text-gray-400" />
                      <span className="font-medium">{l.allocated}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`font-semibold ${l.onSite < l.allocated ? "text-yellow-600" : "text-green-600"}`}>
                      {l.onSite}
                    </span>
                  </td>
                  <td><span className="badge badge-blue text-xs">{l.phase}</span></td>
                  <td className="w-40"><UtilBar pct={l.utilization} /></td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-blue-50">
                <td colSpan={2} className="font-bold text-blue-800">TOTAL</td>
                <td className="font-bold">{totalAllocated}</td>
                <td className="font-bold">{totalOnSite}</td>
                <td />
                <td className="font-bold text-blue-700">{avgUtilization}% avg</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Equipment Table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Equipment Tracking</h2>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Equipment</th>
                <th>Type</th>
                <th>Assigned To</th>
                <th>Status</th>
                <th>Daily Rate</th>
                <th>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {equipment.map(e => (
                <tr key={e.id} className={e.status === "Maintenance" ? "bg-red-50/30" : ""}>
                  <td className="font-semibold text-gray-800">{e.name}</td>
                  <td><span className="badge badge-gray text-xs">{e.type}</span></td>
                  <td className="text-gray-500 text-sm">{e.assignedTo}</td>
                  <td><EquipStatus s={e.status} /></td>
                  <td className="font-medium">${e.dailyRate.toLocaleString()}/day</td>
                  <td className="w-36">
                    {e.status === "Maintenance"
                      ? <span className="text-xs text-red-500 font-medium">In maintenance</span>
                      : <UtilBar pct={e.utilization} />
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
          <span className="text-sm text-gray-500">Daily equipment cost</span>
          <span className="text-sm font-bold text-gray-800">
            ${equipment.filter(e => e.status === "Active").reduce((s, e) => s + e.dailyRate, 0).toLocaleString()}/day
          </span>
        </div>
      </div>
    </div>
  );
}

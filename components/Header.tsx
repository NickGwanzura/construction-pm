"use client";
import { Bell, Menu, Settings, User, Search } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  title: string;
  onMenuClick?: () => void;
}

export default function Header({ title, onMenuClick }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, type: "warning", text: "Electrical wire delivery delayed 3 days", time: "2h ago" },
    { id: 2, type: "alert", text: "HVAC sub-contractor behind schedule", time: "4h ago" },
    { id: 3, type: "info", text: "Change Order CO#001 awaiting approval", time: "1d ago" },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 sticky top-0 z-30 no-print">
      <button
        onClick={onMenuClick}
        className="md:hidden text-gray-500 hover:text-gray-800 p-1"
      >
        <Menu size={22} />
      </button>

      <div className="flex-1">
        <h1 className="text-xl font-bold text-gray-900">{title}</h1>
        <p className="text-xs text-gray-500">Summer 2026 Retail Complex · Downtown Commercial District</p>
      </div>

      <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-56">
        <Search size={15} className="text-gray-400" />
        <input
          type="search"
          placeholder="Search project..."
          className="bg-transparent border-none outline-none text-sm text-gray-600 w-full"
          style={{ border: "none", boxShadow: "none", padding: 0 }}
        />
      </div>

      <div className="relative">
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">2</span>
        </button>
        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="font-semibold text-sm text-gray-800">Notifications</p>
            </div>
            {notifications.map(n => (
              <div key={n.id} className="px-4 py-3 hover:bg-gray-50 border-b border-gray-50 flex gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.type === "warning" ? "bg-yellow-400" : n.type === "alert" ? "bg-red-500" : "bg-blue-500"}`} />
                <div>
                  <p className="text-sm text-gray-700">{n.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
            <div className="px-4 py-2 text-center">
              <button className="text-xs text-blue-600 hover:text-blue-800 font-medium" onClick={() => setShowNotifications(false)}>
                View all notifications
              </button>
            </div>
          </div>
        )}
      </div>

      <button className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
        <Settings size={20} />
      </button>

      <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors">
        <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
          <User size={16} className="text-white" />
        </div>
        <div className="hidden md:block">
          <p className="text-sm font-medium text-gray-800">Alexandra Chen</p>
          <p className="text-xs text-gray-500">Project Owner</p>
        </div>
      </div>
    </header>
  );
}

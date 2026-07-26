import { useState } from "react";

const navItems = [
  { icon: "pi pi-home", label: "Dashboard", id: "dashboard" },
  { icon: "pi pi-chart-line", label: "Analytics", id: "analytics" },
  { icon: "pi pi-users", label: "Users", id: "users" },
  { icon: "pi pi-credit-card", label: "Transactions", id: "transactions" },
  { icon: "pi pi-cog", label: "Settings", id: "settings" },
];

export default function Sidebar({ active, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className="flex flex-column surface-900 text-white transition-all transition-duration-300"
      style={{ width: collapsed ? 64 : 220, minHeight: "100vh", flexShrink: 0 }}
    >
      <div className="flex align-items-center justify-content-between p-3 border-bottom-1" style={{ borderColor: "#ffffff20" }}>
        {!collapsed && (
          <span className="font-bold text-lg flex align-items-center gap-2">
            <i className="pi pi-bolt text-yellow-400" /> AI Dashboard
          </span>
        )}
        <button
          className="p-button p-button-text p-button-sm text-white ml-auto"
          onClick={() => setCollapsed(!collapsed)}
          style={{ background: "transparent", border: "none", cursor: "pointer" }}
        >
          <i className={`pi ${collapsed ? "pi-angle-right" : "pi-angle-left"}`} />
        </button>
      </div>

      <nav className="flex flex-column gap-1 p-2 flex-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="flex align-items-center gap-3 p-3 border-round-lg text-white w-full text-left transition-colors transition-duration-200"
            style={{
              background: active === item.id ? "#ffffff20" : "transparent",
              border: "none",
              cursor: "pointer",
              justifyContent: collapsed ? "center" : "flex-start",
            }}
          >
            <i className={`${item.icon} text-lg`} />
            {!collapsed && <span className="text-sm">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-3 border-top-1" style={{ borderColor: "#ffffff20" }}>
        <div className="flex align-items-center gap-2">
          <div
            className="border-circle bg-primary flex align-items-center justify-content-center text-white font-bold"
            style={{ width: 36, height: 36, flexShrink: 0 }}
          >
            A
          </div>
          {!collapsed && (
            <div>
              <div className="text-sm font-semibold">Admin User</div>
              <div className="text-xs text-400">admin@ai.com</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

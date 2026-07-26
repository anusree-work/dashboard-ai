import StatCard from "../components/StatCard";
import AIChat from "../components/AIChat";
import { aiInsights, revenueData, trafficData, userActivityData, recentTransactions } from "../data/mockData";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];

const stats = [
  { icon: "pi pi-dollar", label: "Total Revenue", value: "$477K", change: 18, color: "#6366f1", bg: "#6366f115" },
  { icon: "pi pi-users", label: "Active Users", value: "14,820", change: 12, color: "#22c55e", bg: "#22c55e15" },
  { icon: "pi pi-shopping-cart", label: "Orders", value: "3,241", change: -4, color: "#f59e0b", bg: "#f59e0b15" },
  { icon: "pi pi-chart-pie", label: "Conversion", value: "5.8%", change: 7, color: "#8b5cf6", bg: "#8b5cf615" },
];

export default function Dashboard() {
  return (
    <div className="flex flex-column gap-4 p-4" style={{ background: "#f8fafc", minHeight: "100vh" }}>

      {/* Header */}
      <div className="flex align-items-center justify-content-between">
        <div>
          <h1 className="text-900 font-bold text-3xl m-0">AI Dashboard</h1>
          <p className="text-500 text-sm mt-1 mb-0">Welcome back, Admin · {new Date().toDateString()}</p>
        </div>
        <div className="flex align-items-center gap-2">
          <span className="p-badge p-badge-success text-xs px-2 py-1 border-round-xl">● Live</span>
          <button className="p-button p-button-outlined p-button-sm">
            <i className="pi pi-download mr-2" /> Export
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid">
        {stats.map((s, i) => (
          <div key={i} className="col-12 md:col-6 lg:col-3">
            <StatCard {...s} />
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid">
        <div className="col-12 lg:col-8">
          <div className="surface-card border-round-xl p-4 shadow-1">
            <h3 className="text-900 font-semibold mt-0 mb-3">Revenue vs Target</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#rev)" strokeWidth={2} />
                <Area type="monotone" dataKey="target" stroke="#22c55e" fill="none" strokeDasharray="5 5" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-12 lg:col-4">
          <div className="surface-card border-round-xl p-4 shadow-1">
            <h3 className="text-900 font-semibold mt-0 mb-3">Traffic Sources</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={trafficData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {trafficData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid">
        <div className="col-12 lg:col-7">
          <div className="surface-card border-round-xl p-4 shadow-1">
            <h3 className="text-900 font-semibold mt-0 mb-3">User Activity (This Week)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={userActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="active" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="new" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-12 lg:col-5">
          <div className="surface-card border-round-xl p-4 shadow-1 h-full">
            <h3 className="text-900 font-semibold mt-0 mb-3">
              <i className="pi pi-bolt text-yellow-400 mr-2" />AI Assistant
            </h3>
            <AIChat />
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="surface-card border-round-xl p-4 shadow-1">
        <h3 className="text-900 font-semibold mt-0 mb-3">
          <i className="pi pi-lightbulb text-yellow-400 mr-2" />AI Insights
        </h3>
        <div className="grid">
          {aiInsights.map((ins, i) => (
            <div key={i} className="col-12 md:col-6 lg:col-3">
              <div className="flex align-items-start gap-3 p-3 border-round-lg surface-50">
                <i className={`${ins.icon} text-xl mt-1`} style={{ color: ins.color }} />
                <p className="text-700 text-sm m-0 line-height-3">{ins.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="surface-card border-round-xl p-4 shadow-1">
        <h3 className="text-900 font-semibold mt-0 mb-3">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr className="surface-100">
                {["ID", "User", "Amount", "Status", "Date"].map((h) => (
                  <th key={h} className="text-left text-500 text-sm font-semibold p-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="border-top-1 surface-border hover:surface-50">
                  <td className="p-3 text-sm text-600 font-mono">{tx.id}</td>
                  <td className="p-3 text-sm text-900 font-semibold">{tx.user}</td>
                  <td className="p-3 text-sm text-900 font-bold">{tx.amount}</td>
                  <td className="p-3">
                    <span
                      className="px-2 py-1 border-round-xl text-xs font-semibold"
                      style={{
                        background:
                          tx.status === "Completed" ? "#22c55e20" :
                          tx.status === "Pending" ? "#f59e0b20" : "#ef444420",
                        color:
                          tx.status === "Completed" ? "#16a34a" :
                          tx.status === "Pending" ? "#d97706" : "#dc2626",
                      }}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-500">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

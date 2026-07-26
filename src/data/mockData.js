export const revenueData = [
  { month: "Jan", revenue: 42000, target: 38000 },
  { month: "Feb", revenue: 48000, target: 42000 },
  { month: "Mar", revenue: 55000, target: 50000 },
  { month: "Apr", revenue: 51000, target: 53000 },
  { month: "May", revenue: 63000, target: 58000 },
  { month: "Jun", revenue: 71000, target: 65000 },
  { month: "Jul", revenue: 68000, target: 70000 },
  { month: "Aug", revenue: 79000, target: 74000 },
];

export const trafficData = [
  { name: "Organic", value: 4200 },
  { name: "Paid", value: 3100 },
  { name: "Social", value: 2400 },
  { name: "Referral", value: 1800 },
];

export const userActivityData = [
  { day: "Mon", active: 1200, new: 340 },
  { day: "Tue", active: 1900, new: 420 },
  { day: "Wed", active: 1600, new: 380 },
  { day: "Thu", active: 2100, new: 510 },
  { day: "Fri", active: 2400, new: 620 },
  { day: "Sat", active: 1800, new: 290 },
  { day: "Sun", active: 1400, new: 210 },
];

export const recentTransactions = [
  { id: "#TXN-001", user: "Alice Johnson", amount: "$1,240", status: "Completed", date: "2025-05-20" },
  { id: "#TXN-002", user: "Bob Smith", amount: "$890", status: "Pending", date: "2025-05-20" },
  { id: "#TXN-003", user: "Carol White", amount: "$3,200", status: "Completed", date: "2025-05-19" },
  { id: "#TXN-004", user: "David Lee", amount: "$560", status: "Failed", date: "2025-05-19" },
  { id: "#TXN-005", user: "Eva Martinez", amount: "$2,100", status: "Completed", date: "2025-05-18" },
];

export const aiInsights = [
  { icon: "pi pi-trending-up", color: "#22c55e", text: "Revenue is up 18% compared to last month. Peak sales on Fridays." },
  { icon: "pi pi-users", color: "#3b82f6", text: "User retention improved by 12%. New signups highest on Thursdays." },
  { icon: "pi pi-exclamation-triangle", color: "#f59e0b", text: "3 failed transactions detected. Investigate payment gateway issues." },
  { icon: "pi pi-chart-bar", color: "#8b5cf6", text: "Organic traffic leads all channels. Consider boosting social campaigns." },
];

export const aiChatResponses = {
  revenue: "📈 Revenue has grown 18% MoM. Your best performing month was August with $79K. I recommend focusing on Q4 campaigns to maintain this trajectory.",
  users: "👥 You have 2,400 active users on Fridays — your peak day. New user acquisition is strongest mid-week. Consider targeted onboarding emails on Thursdays.",
  traffic: "🌐 Organic search drives 38% of your traffic. Paid ads contribute 28%. I suggest increasing social media budget by 15% to close the gap.",
  transactions: "💳 4 out of 5 recent transactions succeeded (80% success rate). The failed transaction from David Lee needs manual review.",
  default: "🤖 I'm your AI assistant. Ask me about revenue, users, traffic, or transactions for instant insights!",
};

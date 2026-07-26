export default function StatCard({ icon, label, value, change, color, bg }) {
  const isPositive = change >= 0;
  return (
    <div className="surface-card border-round-xl p-4 flex align-items-center gap-3 shadow-1">
      <div
        className="border-round-xl flex align-items-center justify-content-center"
        style={{ width: 52, height: 52, background: bg }}
      >
        <i className={`${icon} text-2xl`} style={{ color }} />
      </div>
      <div className="flex-1">
        <div className="text-500 text-sm mb-1">{label}</div>
        <div className="text-900 font-bold text-2xl">{value}</div>
      </div>
      <div className={`text-sm font-semibold ${isPositive ? "text-green-500" : "text-red-500"}`}>
        <i className={`pi ${isPositive ? "pi-arrow-up" : "pi-arrow-down"} mr-1`} />
        {Math.abs(change)}%
      </div>
    </div>
  );
}

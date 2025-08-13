export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ocean-900">Dashboard</h1>
        <p className="text-sm text-ocean-500">Tổng quan hệ thống hôm nay</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="rounded-2xl p-5 h-36 bg-white/60 border border-ocean-100/60 shadow-[var(--shadow-soft)]">
          <div className="text-sm text-ocean-500">New Users</div>
          <div className="mt-2 text-2xl font-semibold text-ocean-900">128</div>
          <div className="mt-1 text-xs text-ocean-500">+12%</div>
        </div>
        <div className="rounded-2xl p-5 h-36 bg-white/60 border border-ocean-100/60 shadow-[var(--shadow-soft)]">
          <div className="text-sm text-ocean-500">Orders</div>
          <div className="mt-2 text-2xl font-semibold text-ocean-900">312</div>
          <div className="mt-1 text-xs text-ocean-500">+8%</div>
        </div>
        <div className="rounded-2xl p-5 h-36 bg-white/60 border border-ocean-100/60 shadow-[var(--shadow-soft)]">
          <div className="text-sm text-ocean-500">Revenue</div>
          <div className="mt-2 text-2xl font-semibold text-ocean-900">$12,480</div>
          <div className="mt-1 text-xs text-ocean-500">+5%</div>
        </div>
        <div className="rounded-2xl p-5 h-36 bg-white/60 border border-ocean-100/60 shadow-[var(--shadow-soft)]">
          <div className="text-sm text-ocean-500">Active Now</div>
          <div className="mt-2 text-2xl font-semibold text-ocean-900">64</div>
          <div className="mt-1 text-xs text-ocean-500">+3%</div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, ShoppingCart, BarChart3, Settings } from "lucide-react";

const Item = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `
      flex items-center gap-3 px-4 py-2.5 rounded-xl transition
      text-ocean-50/90 hover:text-ocean-50
      ${isActive ? "bg-ocean-500/40" : "hover:bg-ocean-500/25"}
      `
    }
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium">{label}</span>
  </NavLink>
);

export default function BotAdmin() {
  const [open, setOpen] = useState(true);

  return (
    <aside
      className={`h-screen sticky top-0 shadow-[var(--shadow-soft)]
      ${open ? "w-60" : "w-18"} transition-[width] duration-300
      bg-ocean-900`}
    >
      <div className="p-4 flex items-center gap-3 text-ocean-50">
        <button
          aria-label="Toggle sidebar"
          onClick={() => setOpen(o => !o)}
          className="p-2 rounded-lg bg-ocean-500/30 hover:bg-ocean-500/50"
        >
          ☰
        </button>
        {open && <span className="text-lg font-semibold">Admin</span>}
      </div>

      <nav className="px-3 space-y-1">
        <Item to="/admin" icon={LayoutDashboard} label="Dashboard" />
        <Item to="/admin/users" icon={Users} label="Users" />
        <Item to="/admin/orders" icon={ShoppingCart} label="Orders" />
        <Item to="/admin/analytics" icon={BarChart3} label="Analytics" />
        <div className="h-px bg-ocean-500/40 my-2" />
        <Item to="/admin/settings" icon={Settings} label="Settings" />
      </nav>

      {open && (
        <div className="absolute bottom-4 left-0 right-0 px-4 text-ocean-100/80">
          <div className="rounded-xl bg-ocean-500/20 p-3 text-xs leading-relaxed">
            Tip: Sidebar dùng #0A1931, thẻ dùng #4A7FA7/#B3CFE5.
          </div>
        </div>
      )}
    </aside>
  );
}

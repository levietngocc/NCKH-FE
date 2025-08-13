import { Bell, Search, UserCircle } from "lucide-react";

export default function TopAdmin() {
  return (
    <header className="sticky top-0 z-40 bg-ocean-500/10 backdrop-blur border-b border-ocean-100/50">
      <div className="h-14 flex items-center justify-between px-6">
        <div className="hidden md:block w-full max-w-xl">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ocean-500/70" />
            <input
              placeholder="Search…"
              className="w-full pl-9 pr-3 py-2 rounded-[var(--radius-pill)]
                         bg-ocean-100/50 text-ocean-900 placeholder-ocean-500/70
                         outline-none focus:ring-2 ring-ocean-300/70"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg hover:bg-ocean-100/40 text-ocean-900">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-9 h-9 rounded-full bg-ocean-300/30 grid place-items-center text-ocean-900">
            <UserCircle className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
}

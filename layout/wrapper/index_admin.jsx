import TopAdmin from "../components/TopAdmin.jsx";
import BotAdmin from "../components/BotAdmin.jsx";
import { Outlet } from "react-router-dom";

export default function IndexAdminLayout() {
  return (
    <div className="min-h-screen bg-ocean-50 text-ocean-900">
      {/* Top gradient */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(800px_400px_at_50%_-100px,rgba(26,61,99,.15),transparent)]" />

      <div className="relative flex">
        <BotAdmin />
        <main className="flex-1 min-h-screen ml-0 md:ml-64">
          <TopAdmin />
          <div className="mx-auto max-w-7xl px-6 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

import { Outlet } from "react-router";
import { Sidebar } from "../components/Sidebar";
import { SOSButton } from "../components/SOSButton";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-900 text-white">
      <Sidebar />
      
      <main className="md:ml-72 min-h-screen p-6 pt-20 md:pt-6">
        <Outlet />
      </main>

      {/* Floating SOS Button */}
      <div className="fixed bottom-8 right-8 z-30">
        <SOSButton size="small" onClick={() => alert("Emergency services contacted!")} />
      </div>
    </div>
  );
}

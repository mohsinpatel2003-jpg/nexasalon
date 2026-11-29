import type { Metadata } from "next";
import Link from "next/link";
import { LayoutDashboard, Users, Calendar, Settings, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Workspace",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const upcomingSections = [
    { name: "Appointments", icon: Calendar },
    { name: "Customers", icon: Users },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row font-sans text-slate-800">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200 shrink-0 flex flex-col">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <Link
            href="/"
            className="font-bold text-xl tracking-wide no-underline"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-rose-gold)" }}
          >
            NEXA <span className="text-slate-800">Admin</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1" aria-label="Admin navigation">
          <Link
            href="/admin/analytics"
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-semibold no-underline"
            style={{
              color: "var(--color-rose-gold-dark)",
              backgroundColor: "rgba(183, 110, 121, 0.1)",
            }}
          >
            <LayoutDashboard size={18} />
            Analytics
          </Link>

          {upcomingSections.map((item) => (
            <div
              key={item.name}
              aria-disabled="true"
              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-slate-400 cursor-not-allowed select-none"
            >
              <span className="flex items-center gap-3">
                <item.icon size={18} />
                {item.name}
              </span>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                Soon
              </span>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors no-underline"
          >
            <ArrowLeft size={16} />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}

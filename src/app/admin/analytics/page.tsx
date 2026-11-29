"use client";

import { useState, useSyncExternalStore, useMemo } from "react";
import {
  Users,
  Clock,
  MousePointerClick,
  CalendarDays,
  Trash2,
  Info,
  type LucideIcon,
} from "lucide-react";
import { getStoredAnalyticsEvents, type AnalyticsEvent } from "@/lib/analytics";

type DateRangeKey = "today" | "7days" | "30days";

const emptySubscribe = () => () => {};

function useIsHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface ChartPoint {
  name: string;
  value: number;
}

const SimpleBarChart = ({ data, color }: { data: ChartPoint[]; color: string }) => {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="space-y-4 mt-4">
      {data.map((item) => (
        <div key={item.name} className="flex items-center gap-4">
          <div className="w-36 text-xs font-medium text-slate-600 truncate" title={item.name}>
            {item.name}
          </div>
          <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${Math.max(item.value > 0 ? 6 : 0, (item.value / max) * 100)}%`,
                backgroundColor: color,
              }}
            />
          </div>
          <div className="w-10 text-xs font-semibold text-right text-slate-700">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
}

function StatCard({ title, value, subtitle, icon: Icon }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
      <div className="flex items-center justify-between text-slate-500 mb-3">
        <span className="text-sm font-medium">{title}</span>
        <Icon size={18} />
      </div>
      <div className="mt-auto">
        <div className="text-3xl font-bold text-slate-900">{value}</div>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

function filterEventsByRange(events: AnalyticsEvent[], range: DateRangeKey): AnalyticsEvent[] {
  const now = Date.now();
  const windowMs =
    range === "today"
      ? 24 * 60 * 60 * 1000
      : range === "7days"
      ? 7 * 24 * 60 * 60 * 1000
      : 30 * 24 * 60 * 60 * 1000;

  return events.filter((evt) => {
    const ts = Date.parse(evt.timestamp);
    return !Number.isNaN(ts) && now - ts <= windowMs;
  });
}

export default function AnalyticsDashboard() {
  const isHydrated = useIsHydrated();
  const [filter, setFilter] = useState<DateRangeKey>("30days");
  const [clearVersion, setClearVersion] = useState(0);

  const rawEvents = useMemo(() => {
    void clearVersion;
    if (!isHydrated) return [];
    return getStoredAnalyticsEvents();
  }, [isHydrated, clearVersion]);

  const filteredEvents = useMemo(
    () => filterEventsByRange(rawEvents, filter),
    [rawEvents, filter]
  );

  const summary = useMemo(() => {
    const pageViews = filteredEvents.filter((e) => e.category === "page_view");
    const buttonClicks = filteredEvents.filter((e) => e.category === "button_click");
    const formSubmits = filteredEvents.filter((e) => e.category === "form_submit");

    const countByName = (items: AnalyticsEvent[], fallback: ChartPoint[]): ChartPoint[] => {
      if (items.length === 0) return fallback;
      const counts = new Map<string, number>();
      for (const item of items) {
        counts.set(item.eventName, (counts.get(item.eventName) || 0) + 1);
      }
      return Array.from(counts.entries())
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);
    };

    const topButtons = countByName(buttonClicks, [
      { name: "No button clicks recorded yet", value: 0 },
    ]);
    const topBookings = countByName(formSubmits, [
      { name: "No booking submissions yet", value: 0 },
    ]);

    return {
      totalEvents: filteredEvents.length,
      pageViewCount: pageViews.length,
      clickCount: buttonClicks.length,
      bookingCount: formSubmits.length,
      topButtons,
      topBookings,
    };
  }, [filteredEvents]);

  if (!isHydrated) return null;

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-6">
      {/* Scope Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
        <Info size={18} className="shrink-0 mt-0.5 text-amber-700" />
        <div>
          <strong className="font-semibold">Local Browser Telemetry Preview:</strong> This
          view displays real interaction events recorded on this browser (<code>localStorage</code>). For
          full multi-visitor cloud traffic, configure <code>NEXT_PUBLIC_GA_ID</code> in your Vercel
          project environment variables.
        </div>
      </div>

      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Website Analytics</h1>
          <p className="text-slate-600 mt-1">
            Inspect live recorded clicks, visits, and booking submissions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
            {(["today", "7days", "30days"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  filter === f
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {f === "today" ? "Last 24 Hours" : f === "7days" ? "Last 7 Days" : "Last 30 Days"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              localStorage.removeItem("nexa_analytics_events");
              setClearVersion((v) => v + 1);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-gray-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Trash2 size={14} />
            Reset Browser Log
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Page Views Logged"
          value={String(summary.pageViewCount)}
          subtitle={`Within selected range (${filter})`}
          icon={Users}
        />
        <StatCard
          title="Total Events Tracked"
          value={String(summary.totalEvents)}
          subtitle="Stored in local session history"
          icon={Clock}
        />
        <StatCard
          title="CTA Button Clicks"
          value={String(summary.clickCount)}
          subtitle="Navbar, Hero, Footer & Floating CTAs"
          icon={MousePointerClick}
        />
        <StatCard
          title="Booking Requests"
          value={String(summary.bookingCount)}
          subtitle="Completed modal reservation forms"
          icon={CalendarDays}
        />
      </div>

      {/* Breakdown Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-slate-800">Top Clicked Actions</h2>
          <SimpleBarChart data={summary.topButtons} color="var(--color-rose-gold)" />
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-slate-800">Top Requested Services</h2>
          <SimpleBarChart data={summary.topBookings} color="#2C3E50" />
        </div>
      </div>

      {/* Recent Event Stream */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h2 className="font-semibold text-slate-800 mb-4">Recent Event Stream</h2>
        {filteredEvents.length === 0 ? (
          <p className="text-sm text-slate-500">
            No events recorded in this timeframe yet. Browse the homepage or open a booking
            modal to generate live events.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-slate-500">
                  <th className="py-2 pr-4 font-semibold">Category</th>
                  <th className="py-2 pr-4 font-semibold">Event</th>
                  <th className="py-2 font-semibold">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {[...filteredEvents]
                  .reverse()
                  .slice(0, 12)
                  .map((evt, idx) => (
                    <tr key={`${evt.timestamp}-${idx}`} className="border-b border-gray-50">
                      <td className="py-2.5 pr-4 font-medium text-slate-600">{evt.category}</td>
                      <td className="py-2.5 pr-4 text-slate-900">{evt.eventName}</td>
                      <td className="py-2.5 text-slate-500">
                        {new Date(evt.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

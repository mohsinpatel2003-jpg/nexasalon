"use client";

import { useState, useEffect } from "react";
import { Users, Clock, MousePointerClick, Smartphone, Globe, ArrowUpRight, ArrowDownRight, CalendarDays } from "lucide-react";

/**
 * Custom Simple Bar Chart Component
 */
const SimpleBarChart = ({ data, color }: { data: { name: string; value: number }[], color: string }) => {
  const max = Math.max(...data.map(d => d.value));
  
  return (
    <div className="space-y-4 mt-4">
      {data.map((item) => (
        <div key={item.name} className="flex items-center gap-4">
          <div className="w-24 text-xs font-medium text-slate-500 truncate">{item.name}</div>
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${(item.value / max) * 100}%`, backgroundColor: color }}
            />
          </div>
          <div className="w-12 text-xs font-semibold text-right text-slate-700">{item.value}</div>
        </div>
      ))}
    </div>
  );
};

export default function AnalyticsDashboard() {
  const [filter, setFilter] = useState("30days");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mocked Data tailored to the Salon context
  const stats = {
    visits: { value: "12,450", trend: "+14.5%", isPositive: true },
    avgTime: { value: "2m 45s", trend: "+12.1%", isPositive: true },
    clicks: { value: "3,820", trend: "-2.4%", isPositive: false },
    conversions: { value: "482", trend: "+28.4%", isPositive: true },
  };

  const topPages = [
    { name: "Home Page", value: 8450 },
    { name: "Bridal Portfolio", value: 3200 },
    { name: "Service Menu", value: 2840 },
    { name: "About Us", value: 1200 },
  ];

  const topButtons = [
    { name: "Book Appointment", value: 1450 },
    { name: "WhatsApp Chat", value: 890 },
    { name: "View Bridal Pics", value: 650 },
    { name: "Learn More (Services)", value: 420 },
  ];

  const trafficSources = [
    { name: "Instagram Referral", value: 45 },
    { name: "Direct", value: 30 },
    { name: "Google Search", value: 20 },
    { name: "Facebook", value: 5 },
  ];

  if (!mounted) return null;

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Website Analytics</h1>
          <p className="text-slate-500 mt-1">Track visitor behavior and conversion metrics.</p>
        </div>
        
        <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
          {["today", "7days", "30days"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                filter === f 
                  ? "bg-slate-100 text-slate-900 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {f === "today" ? "Today" : f === "7days" ? "Last 7 Days" : "Last 30 Days"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Website Visits" value={stats.visits.value} trend={stats.visits.trend} isPositive={stats.visits.isPositive} icon={Users} />
        <StatCard title="Average Time on Site" value={stats.avgTime.value} trend={stats.avgTime.trend} isPositive={stats.avgTime.isPositive} icon={Clock} />
        <StatCard title="Total Button Clicks" value={stats.clicks.value} trend={stats.clicks.trend} isPositive={stats.clicks.isPositive} icon={MousePointerClick} />
        <StatCard title="Booking Conversions" value={stats.conversions.value} trend={stats.conversions.trend} isPositive={stats.conversions.isPositive} icon={CalendarDays} />
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Most Viewed Sections */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-800">Most Viewed Sections</h3>
            <Globe size={18} className="text-slate-400" />
          </div>
          <SimpleBarChart data={topPages} color="var(--color-rose-gold)" />
        </div>

        {/* Most Clicked CTAs */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-800">Top Clicked Buttons</h3>
            <MousePointerClick size={18} className="text-slate-400" />
          </div>
          <SimpleBarChart data={topButtons} color="#3B82F6" />
        </div>

        {/* Device Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800">Device Breakdown</h3>
            <Smartphone size={18} className="text-slate-400" />
          </div>
          <div className="flex items-center gap-4">
            {/* Visual Donut representation using CSS */}
            <div className="w-24 h-24 rounded-full border-[12px] border-slate-100 relative flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 rounded-full border-[12px] border-rose-400" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 70%)" }} />
               <div className="absolute inset-0 rounded-full border-[12px] border-blue-400" style={{ clipPath: "polygon(0 70%, 100% 100%, 0 100%)" }} />
               <div className="w-full h-full bg-white rounded-full absolute inset-2" />
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-400"/> Mobile</div>
                <span className="font-semibold">78%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-200"/> Desktop</div>
                <span className="font-semibold">18%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-400"/> Tablet</div>
                <span className="font-semibold">4%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-800">Traffic Sources (%)</h3>
            <Users size={18} className="text-slate-400" />
          </div>
          <SimpleBarChart data={trafficSources} color="#10B981" />
        </div>

      </div>
    </div>
  );
}

function StatCard({ title, value, trend, isPositive, icon: Icon }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
      <div className="flex items-center justify-between text-slate-500 mb-4">
        <span className="text-sm font-medium">{title}</span>
        <Icon size={18} />
      </div>
      <div className="flex items-end justify-between mt-auto">
        <span className="text-3xl font-bold text-slate-900">{value}</span>
        <div className={`flex items-center text-xs font-semibold ${isPositive ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"} px-2 py-1 rounded-full`}>
          {isPositive ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
          {trend}
        </div>
      </div>
    </div>
  );
}

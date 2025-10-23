// src/app/(dashboard)/dashboard/page.js
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Users,
  Target,
  CheckSquare,
  XSquare,
  Trophy,
  Star,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

const STATUS_COLORS = {
  new: "#f59e0b", // amber-500
  "in-progress": "#3b82f6", // blue-500
  converted: "#10b981", // emerald-500
  rejected: "#ef4444", // red-500
};

const FALLBACK_COLOR = "#9ca3af"; // gray-400

const AGENT_BAR_COLORS = [
  "#60a5fa",
  "#34d399",
  "#fbbf24",
  "#f472b6",
  "#a78bfa",
  "#f87171",
  "#22d3ee",
  "#c084fc",
];

// Register Chart.js pieces
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// --- Small UI helpers ---
const KpiCard = ({ title, value, icon, color = "bg-gray-100" }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
    <div className={`p-3 rounded-full ${color}`}>{icon}</div>
    <div>
      <p className="text-xs uppercase tracking-wide text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const Section = ({ title, right, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      {right}
    </div>
    {children}
  </div>
);

const ErrorBanner = ({ message }) => (
  <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center space-x-3">
    <AlertTriangle className="shrink-0" size={18} />
    <div className="text-sm">{message}</div>
  </div>
);

// --- Main Page ---
function DashboardPage() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Environment (safe fallbacks) - remove trailing slash
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL ||
    (typeof window !== "undefined" ? window.location.origin : "")).replace(/\/$/, '');
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY || "";

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${baseUrl}/api/analytics/lead-summary`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
          },
          cache: "no-store",
        });

        // Network/HTTP errors
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(
            `Request failed (${res.status})${text ? `: ${text}` : ""}`
          );
        }

        const json = await res.json();

        if (!json?.success) {
          throw new Error(json?.message || "Failed to fetch analytics data.");
        }

        setAnalyticsData(json.data);
        setLastUpdated(new Date());
      } catch (e) {
        setError(e?.message || "Failed to fetch analytics data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [baseUrl, apiKey]);

  // ---- Derived metrics / safe parsing ----
  const {
    totalLeads = 0,
    statusCounts: rawStatus = {},
    agentPerformance: rawAgents = [],
  } = analyticsData || {};

  const statusCounts = useMemo(() => {
    // Normalize unknown statuses gracefully
    const normalized = { ...rawStatus };
    // Ensure keys exist for UI consistency (optional)
    ["new", "in-progress", "converted", "rejected"].forEach((k) => {
      if (normalized[k] == null) normalized[k] = 0;
    });
    return normalized;
  }, [rawStatus]);

  const converted = statusCounts.converted || 0;
  const conversionRate =
    totalLeads > 0 ? Math.round((converted / totalLeads) * 1000) / 10 : 0; // 1 decimal

  const activeAgents = rawAgents.filter((a) => (a?.totalLeads || 0) > 0).length;
  const bestAgent =
    rawAgents.length > 0
      ? [...rawAgents].sort(
          (a, b) =>
            b.conversionRate - a.conversionRate ||
            b.convertedLeads - a.convertedLeads ||
            b.totalLeads - a.totalLeads
        )[0]
      : null;

  // ---- Charts ----
  const statusLabels = Object.keys(statusCounts).map(
    (s) => s.charAt(0).toUpperCase() + s.slice(1)
  );
  const statusKeys = Object.keys(statusCounts);

  const statusDoughnutData = {
    labels: statusLabels,
    datasets: [
      {
        label: "Leads",
        data: Object.values(statusCounts),
        backgroundColor: statusKeys.map(
          (k) => STATUS_COLORS[k] ?? FALLBACK_COLOR
        ),
        borderColor: statusKeys.map((k) => STATUS_COLORS[k] ?? FALLBACK_COLOR),
        borderWidth: 1,
        hoverOffset: 4,
      },
    ],
  };

  const agentsSorted = useMemo(
    () =>
      [...rawAgents]
        .sort(
          (a, b) =>
            b.convertedLeads - a.convertedLeads ||
            b.conversionRate - a.conversionRate ||
            b.totalLeads - a.totalLeads
        )
        .slice(0, 8),
    [rawAgents]
  );

  const topAgentsBar = {
    labels: agentsSorted.map((a) => a.agentName || "Unknown"),
    datasets: [
      {
        label: "Converted Leads",
        data: agentsSorted.map((a) => a.convertedLeads || 0),
        backgroundColor: agentsSorted.map(
          (_, i) => AGENT_BAR_COLORS[i % AGENT_BAR_COLORS.length]
        ),
        borderColor: agentsSorted.map(
          (_, i) => AGENT_BAR_COLORS[i % AGENT_BAR_COLORS.length]
        ),
        borderWidth: 1,
      },
    ],
  };

  // ---- Table sort state ----
  const [sortKey, setSortKey] = useState("conversionRate");
  const [sortDir, setSortDir] = useState("desc");
  const sortedTableAgents = useMemo(() => {
    const key = sortKey;
    const dir = sortDir === "asc" ? 1 : -1;
    return [...rawAgents].sort((a, b) => {
      const av = a?.[key] ?? 0;
      const bv = b?.[key] ?? 0;
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      // Tie-breakers
      const t1 = (a.convertedLeads ?? 0) - (b.convertedLeads ?? 0);
      if (t1 !== 0) return -t1 * dir;
      return ((a.totalLeads ?? 0) - (b.totalLeads ?? 0)) * -dir;
    });
  }, [rawAgents, sortKey, sortDir]);

  const onSort = (k) => {
    if (k === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(k);
      setSortDir("desc");
    }
  };

  // ---- Loading / Errors ----
  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-xl bg-gray-100 border border-gray-200"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="h-80 rounded-xl bg-gray-100 border border-gray-200 lg:col-span-2" />
          <div className="h-80 rounded-xl bg-gray-100 border border-gray-200" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <ErrorBanner message={error} />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Analytics Dashboard
        </h1>
        {lastUpdated && (
          <span className="text-xs text-gray-500">
            Last updated: {lastUpdated.toLocaleString()}
          </span>
        )}  
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <KpiCard
          title="Total Leads"
          value={totalLeads}
          icon={<Users size={22} className="text-blue-600" />}
          color="bg-blue-100"
        />
        <KpiCard
          title="New"
          value={statusCounts.new || 0}
          icon={<Target size={22} className="text-amber-600" />}
          color="bg-amber-100"
        />
        <KpiCard
          title="Converted"
          value={converted}
          icon={<CheckSquare size={22} className="text-green-600" />}
          color="bg-green-100"
        />
        <KpiCard
          title="Rejected"
          value={statusCounts.rejected || 0}
          icon={<XSquare size={22} className="text-red-600" />}
          color="bg-red-100"
        />
        <KpiCard
          title="Conversion Rate"
          value={`${conversionRate.toFixed(1)}%`}
          icon={<TrendingUp size={22} className="text-indigo-600" />}
          color="bg-indigo-100"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Status Distribution */}
        <Section title="Lead Status Distribution">
          {totalLeads === 0 ? (
            <div className="text-gray-500 text-sm">No data available.</div>
          ) : (
            <div className="max-w-[520px] mx-auto">
              <Doughnut
                data={statusDoughnutData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: { position: "bottom" },
                    title: { display: false },
                  },
                }}
              />
            </div>
          )}
        </Section>

        {/* Top Agents by Converted Leads */}
        <Section
          title="Top Agents (by Converted Leads)"
          right={
            bestAgent ? (
              <span className="inline-flex items-center text-xs text-gray-500">
                <Star size={16} className="mr-1 text-yellow-400" />
                Best: {bestAgent.agentName} •{" "}
                {(bestAgent.conversionRate * 100).toFixed(1)}%
              </span>
            ) : null
          }
        >
          {agentsSorted.length === 0 ? (
            <div className="text-gray-500 text-sm">No agent data.</div>
          ) : (
            <Bar
              data={topAgentsBar}
              options={{
                responsive: true,
                indexAxis: "y",
                scales: { x: { beginAtZero: true } },
                plugins: {
                  legend: { display: false },
                  title: { display: false },
                },
              }}
            />
          )}
        </Section>

        {/* Overview */}
        <Section title="Team Overview">
          <ul className="text-sm text-gray-700 space-y-3">
            <li className="flex justify-between">
              <span>Active Agents (with at least 1 lead)</span>
              <span className="font-semibold">{activeAgents}</span>
            </li>
            <li className="flex justify-between">
              <span>Agents in leaderboard payload</span>
              <span className="font-semibold">{rawAgents.length}</span>
            </li>
            <li className="flex justify-between">
              <span>Unconverted Leads</span>
              <span className="font-semibold">
                {Math.max(totalLeads - converted, 0)}
              </span>
            </li>
          </ul>
        </Section>
      </div>

      {/* Agent Performance Table */}
      <div className="mt-8">
        <Section
          title="Agent Performance"
          right={
            <div className="text-xs text-gray-500">
              Click headers to sort • {sortedTableAgents.length} agents
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-600 border-b">
                  <Th label="#" disabled />
                  <Th
                    label="Agent"
                    sortKey="agentName"
                    sortKeyActive={sortKey}
                    sortDir={sortDir}
                    onSort={onSort}
                  />
                  <Th
                    label="Total Leads"
                    sortKey="totalLeads"
                    sortKeyActive={sortKey}
                    sortDir={sortDir}
                    onSort={onSort}
                  />
                  <Th
                    label="Converted"
                    sortKey="convertedLeads"
                    sortKeyActive={sortKey}
                    sortDir={sortDir}
                    onSort={onSort}
                  />
                  <Th
                    label="Conversion Rate"
                    sortKey="conversionRate"
                    sortKeyActive={sortKey}
                    sortDir={sortDir}
                    onSort={onSort}
                  />
                </tr>
              </thead>
              <tbody>
                {sortedTableAgents.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-gray-500">
                      No performance data available.
                    </td>
                  </tr>
                )}
                {sortedTableAgents.map((a, idx) => (
                  <tr
                    key={a.agentId || idx}
                    className="border-b last:border-0 hover:bg-gray-50"
                  >
                    <td className="py-3 pr-3 text-gray-400">{idx + 1}</td>
                    <td className="py-3 pr-3 font-medium">
                      {a.agentName || "Unknown"}
                    </td>
                    <td className="py-3 pr-3">{a.totalLeads || 0}</td>
                    <td className="py-3 pr-3">{a.convertedLeads || 0}</td>
                    <td className="py-3 pr-3">
                      {((a.conversionRate || 0) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </div>
    </div>
  );
}

const Th = ({
  label,
  sortKey,
  sortKeyActive,
  sortDir,
  onSort,
  disabled = false,
}) => {
  const isActive = sortKey && sortKey === sortKeyActive;
  return (
    <th
      className={`py-3 pr-3 text-xs font-semibold ${
        disabled ? "text-gray-400" : "cursor-pointer hover:text-gray-900"
      }`}
      onClick={() => (!disabled && sortKey ? onSort(sortKey) : null)}
    >
      <span className="inline-flex items-center">
        {label}
        {!disabled && isActive && (
          <span className="ml-1 text-gray-400">
            {sortDir === "asc" ? "▲" : "▼"}
          </span>
        )}
      </span>
    </th>
  );
};

export default DashboardPage;
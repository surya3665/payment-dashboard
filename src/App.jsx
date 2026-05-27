import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  Download,
  Eye,
  Filter,
  Layers3,
  LineChart,
  MonitorSmartphone,
  RefreshCcw,
  Search,
  ShieldAlert,
  Smartphone,
  TrendingDown,
  WalletCards,
  XCircle,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart as ReLineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const BRAND = {
  primary: "#4f46e5",
  dark: "#101828",
  muted: "#667085",
  green: "#039855",
  red: "#d92d20",
  amber: "#dc6803",
  blue: "#2563eb",
};

const platforms = ["All", "Android App", "iOS App", "Mobile Web", "Desktop Web"];
const methods = ["All", "UPI", "Credit Card", "Debit Card", "Net Banking", "Wallet"];
const ranges = ["Today", "7 Days", "30 Days", "90 Days"];

const kpis = [
  {
    id: "attempts",
    title: "Total Payment Attempts",
    value: "18,420",
    delta: "+12.4%",
    trend: "up",
    icon: CreditCard,
    note: "Total users who reached payment initiation.",
    visual: "Trend + source split",
  },
  {
    id: "successRate",
    title: "Payment Success Rate",
    value: "84.7%",
    delta: "+2.1%",
    trend: "up",
    icon: CheckCircle2,
    note: "Successful payments divided by total attempts.",
    visual: "Line trend with benchmark",
  },
  {
    id: "failureRate",
    title: "Payment Failure Rate",
    value: "15.3%",
    delta: "-2.1%",
    trend: "goodDown",
    icon: XCircle,
    note: "Failed payments divided by total attempts.",
    visual: "Platform heatmap",
  },
  {
    id: "failedValue",
    title: "Failed Payment Value",
    value: "₹42.6L",
    delta: "+₹5.8L",
    trend: "down",
    icon: TrendingDown,
    note: "Gross order value blocked by payment failures.",
    visual: "Revenue leakage bar",
  },
  {
    id: "recoveredValue",
    title: "Recovered Failed Value",
    value: "₹11.2L",
    delta: "+18.5%",
    trend: "up",
    icon: RefreshCcw,
    note: "Failed payments later recovered through retry or support.",
    visual: "Recovery funnel",
  },
  {
    id: "netLost",
    title: "Net Lost Failed Value",
    value: "₹31.4L",
    delta: "+₹2.7L",
    trend: "down",
    icon: AlertTriangle,
    note: "Failed value minus recovered value. This is the real loss estimate.",
    visual: "Lost revenue waterfall",
  },
  {
    id: "reason",
    title: "Failure Reason Breakdown",
    value: "UPI Timeout",
    delta: "32% of failures",
    trend: "neutral",
    icon: ShieldAlert,
    note: "Top technical, bank, customer, and gateway failure causes.",
    visual: "Pie + ranked table",
  },
  {
    id: "method",
    title: "Method-wise Failure",
    value: "UPI 19.8%",
    delta: "Highest risk",
    trend: "down",
    icon: WalletCards,
    note: "Failure rate by UPI, card, net banking, and wallet.",
    visual: "Grouped bar chart",
  },
  {
    id: "platform",
    title: "Platform-wise Failure",
    value: "Mobile Web 21.4%",
    delta: "Worst source",
    trend: "down",
    icon: MonitorSmartphone,
    note: "Failure rate by Android app, iOS app, mobile web, and desktop web.",
    visual: "Source comparison",
  },
  {
    id: "appBrowser",
    title: "App / Browser Version Failure",
    value: "Android v3.8.1",
    delta: "24.2% failure",
    trend: "down",
    icon: Smartphone,
    note: "Identifies release, OS, browser, and device-specific issues.",
    visual: "Version diagnostics table",
  },
  {
    id: "gateway",
    title: "Gateway / Error Code Failure",
    value: "UPI_504",
    delta: "412 cases",
    trend: "neutral",
    icon: Layers3,
    note: "Gateway error codes mapped to platform and method.",
    visual: "Error code matrix",
  },
  {
    id: "retry",
    title: "Retry Success Rate",
    value: "38.6%",
    delta: "+6.4%",
    trend: "up",
    icon: RefreshCcw,
    note: "How many failed users succeed after retrying.",
    visual: "Retry funnel",
  },
  {
    id: "mismatch",
    title: "Paid But Order Not Created",
    value: "37",
    delta: "Critical",
    trend: "down",
    icon: Banknote,
    note: "Customer paid but order did not get created or confirmed.",
    visual: "Incident queue",
  },
  {
    id: "pending",
    title: "Pending Payment Ageing",
    value: "126",
    delta: "18 > 30 mins",
    trend: "down",
    icon: Clock3,
    note: "Payments stuck in pending status requiring reconciliation.",
    visual: "Ageing buckets",
  },
];

const revenueByPlatform = [
  { platform: "Mobile Web", attempts: 6420, failure: 21.4, failed: 18.9, recovered: 4.1, lost: 14.8 },
  { platform: "Android App", attempts: 4980, failure: 16.8, failed: 10.7, recovered: 3.6, lost: 7.1 },
  { platform: "iOS App", attempts: 2860, failure: 13.2, failed: 5.4, recovered: 1.7, lost: 3.7 },
  { platform: "Desktop Web", attempts: 4160, failure: 8.6, failed: 7.6, recovered: 1.8, lost: 5.8 },
];

const failureReasons = [
  { name: "UPI Timeout", value: 32 },
  { name: "User Cancelled", value: 21 },
  { name: "Bank Declined", value: 17 },
  { name: "OTP Failed", value: 13 },
  { name: "Gateway Error", value: 10 },
  { name: "Platform Error", value: 7 },
];

const methodPlatform = [
  { platform: "Android", UPI: 18.9, Card: 7.4, NetBanking: 10.8, Wallet: 6.2 },
  { platform: "iOS", UPI: 14.2, Card: 9.1, NetBanking: 11.4, Wallet: 5.7 },
  { platform: "Mobile Web", UPI: 24.8, Card: 8.8, NetBanking: 15.3, Wallet: 7.1 },
  { platform: "Desktop Web", UPI: 7.2, Card: 5.9, NetBanking: 9.5, Wallet: 4.3 },
];

const dailyTrend = [
  { day: "Mon", attempts: 2100, success: 83.2, failure: 16.8, lost: 3.8 },
  { day: "Tue", attempts: 2380, success: 84.1, failure: 15.9, lost: 4.1 },
  { day: "Wed", attempts: 2600, success: 81.4, failure: 18.6, lost: 5.2 },
  { day: "Thu", attempts: 2480, success: 85.3, failure: 14.7, lost: 3.7 },
  { day: "Fri", attempts: 2980, success: 86.8, failure: 13.2, lost: 3.4 },
  { day: "Sat", attempts: 3220, success: 84.9, failure: 15.1, lost: 5.6 },
  { day: "Sun", attempts: 2660, success: 87.1, failure: 12.9, lost: 5.6 },
];

const retryFunnel = [
  { step: "Failed", users: 2820 },
  { step: "Retry Clicked", users: 1640 },
  { step: "Retry Initiated", users: 1360 },
  { step: "Recovered", users: 1088 },
];

const errorMatrix = [
  { code: "UPI_504", owner: "Bank / UPI", platform: "Mobile Web", method: "UPI", cases: 412, failedValue: "₹6.8L", priority: "High" },
  { code: "USER_CANCELLED", owner: "Customer / UX", platform: "Android App", method: "UPI", cases: 326, failedValue: "₹4.2L", priority: "High" },
  { code: "OTP_EXPIRED", owner: "Customer / Bank", platform: "Desktop Web", method: "Card", cases: 214, failedValue: "₹3.1L", priority: "Medium" },
  { code: "WEBHOOK_DELAY", owner: "Platform", platform: "All", method: "All", cases: 37, failedValue: "₹1.9L", priority: "Critical" },
  { code: "GATEWAY_500", owner: "Gateway", platform: "iOS App", method: "Wallet", cases: 92, failedValue: "₹1.1L", priority: "Medium" },
];

const versionDiagnostics = [
  { source: "Android App", version: "v3.8.1", attempts: 1460, failure: "24.2%", issue: "UPI intent timeout", action: "Hotfix payment SDK" },
  { source: "iOS App", version: "v3.7.9", attempts: 820, failure: "15.8%", issue: "Safari redirect drop", action: "Deep-link fallback" },
  { source: "Mobile Web", version: "Chrome 125", attempts: 2380, failure: "22.1%", issue: "In-app browser failure", action: "Open external browser prompt" },
  { source: "Desktop Web", version: "Safari 18", attempts: 760, failure: "10.4%", issue: "OTP page abandoned", action: "Improve reassurance copy" },
];

const pendingAgeing = [
  { bucket: "0-5 min", count: 51 },
  { bucket: "5-15 min", count: 34 },
  { bucket: "15-30 min", count: 23 },
  { bucket: "30+ min", count: 18 },
];

function formatTrend(trend) {
  if (trend === "up") return { icon: ArrowUpRight, className: "text-emerald-600 bg-emerald-50" };
  if (trend === "goodDown") return { icon: ArrowDownRight, className: "text-emerald-600 bg-emerald-50" };
  if (trend === "down") return { icon: ArrowUpRight, className: "text-red-600 bg-red-50" };
  return { icon: ChevronRight, className: "text-slate-600 bg-slate-100" };
}

function Pill({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
        active ? "bg-slate-950 text-white shadow-sm" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
      }`}
    >
      {children}
    </button>
  );
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function KpiCard({ item, active, onClick }) {
  const Icon = item.icon;
  const TrendIcon = formatTrend(item.trend).icon;
  const trendClass = formatTrend(item.trend).className;

  return (
    <motion.button
      whileHover={{ y: -3 }}
      onClick={onClick}
      className={`group w-full rounded-2xl border bg-white p-4 text-left shadow-sm transition ${
        active ? "border-indigo-500 ring-4 ring-indigo-100" : "border-slate-200 hover:border-indigo-200 hover:shadow-md"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-2xl bg-slate-100 p-3 text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-700">
          <Icon className="h-5 w-5" />
        </div>
        <div className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${trendClass}`}>
          <TrendIcon className="h-3.5 w-3.5" />
          {item.delta}
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm font-medium text-slate-500">{item.title}</p>
        <p className="mt-1 text-2xl font-bold text-slate-950">{item.value}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-500">{item.note}</p>
      </div>
    </motion.button>
  );
}

function MetricDetail({ item }) {
  return (
    <Card className="overflow-hidden rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-0">
        <div className="border-b border-slate-200 bg-white p-6">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Selected Metric</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-950">{item.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{item.note}</p>
            </div>
            <div className="hidden rounded-2xl bg-indigo-50 p-4 text-indigo-700 sm:block">
              <item.icon className="h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="grid gap-0 md:grid-cols-3">
          <div className="border-b border-slate-200 p-6 md:border-b-0 md:border-r">
            <p className="text-sm font-medium text-slate-500">Current value</p>
            <p className="mt-2 text-4xl font-black tracking-tight text-slate-950">{item.value}</p>
          </div>
          <div className="border-b border-slate-200 p-6 md:border-b-0 md:border-r">
            <p className="text-sm font-medium text-slate-500">Best visualization</p>
            <p className="mt-2 text-lg font-bold text-slate-950">{item.visual}</p>
          </div>
          <div className="p-6">
            <p className="text-sm font-medium text-slate-500">Decision it supports</p>
            <p className="mt-2 text-lg font-bold text-slate-950">Find leakage, assign owner, recover revenue.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ExecutiveSummary() {
  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <Card className="rounded-3xl border-slate-200 bg-slate-950 text-white shadow-sm lg:col-span-2">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/10 p-3">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-300">Revenue leakage this period</p>
              <h1 className="text-4xl font-black tracking-tight">₹31.4L</h1>
            </div>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-6 text-slate-300">
            Net failed payment value after recovery. Priority should be Mobile Web UPI failures and payment/order mismatch incidents.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-slate-300">Failed Value</p>
              <p className="mt-1 text-xl font-bold">₹42.6L</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-slate-300">Recovered</p>
              <p className="mt-1 text-xl font-bold">₹11.2L</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-slate-300">Critical Mismatch</p>
              <p className="mt-1 text-xl font-bold">37</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="rounded-2xl bg-red-50 p-3 text-red-600">
              <XCircle className="h-6 w-6" />
            </div>
            <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">Needs action</span>
          </div>
          <p className="mt-5 text-sm font-medium text-slate-500">Worst platform</p>
          <p className="mt-1 text-2xl font-black text-slate-950">Mobile Web</p>
          <p className="mt-2 text-sm text-slate-600">21.4% failure rate and ₹14.8L net lost value.</p>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="rounded-2xl bg-amber-50 p-3 text-amber-600">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">Top cause</span>
          </div>
          <p className="mt-5 text-sm font-medium text-slate-500">Failure reason</p>
          <p className="mt-1 text-2xl font-black text-slate-950">UPI Timeout</p>
          <p className="mt-2 text-sm text-slate-600">32% of failures. Highest concentration on mobile web.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function PlatformRevenueChart() {
  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-950">Revenue Leakage by Platform</h3>
            <p className="mt-1 text-sm text-slate-500">Best view to decide what to fix first.</p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">Failed vs recovered vs lost</span>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByPlatform} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="platform" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}L`} />
              <Tooltip formatter={(value) => [`₹${value}L`, ""]} />
              <Legend />
              <Bar dataKey="failed" name="Failed Value" radius={[10, 10, 0, 0]} fill={BRAND.red} />
              <Bar dataKey="recovered" name="Recovered" radius={[10, 10, 0, 0]} fill={BRAND.green} />
              <Bar dataKey="lost" name="Net Lost" radius={[10, 10, 0, 0]} fill={BRAND.dark} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function FailureReasonChart() {
  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-950">Failure Reason Breakdown</h3>
          <p className="mt-1 text-sm text-slate-500">Use this to separate customer, bank, gateway, and platform issues.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={failureReasons} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={2}>
                  {failureReasons.map((entry, index) => (
                    <Cell key={entry.name} fill={[BRAND.red, BRAND.amber, BRAND.blue, BRAND.primary, "#7c3aed", "#475569"][index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {failureReasons.map((reason, index) => (
              <div key={reason.name} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-slate-700 shadow-sm">{index + 1}</span>
                  <span className="font-semibold text-slate-800">{reason.name}</span>
                </div>
                <span className="font-black text-slate-950">{reason.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MethodPlatformChart() {
  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-950">Payment Method × Platform Failure Rate</h3>
          <p className="mt-1 text-sm text-slate-500">The most useful diagnostic view for product and engineering.</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={methodPlatform} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="platform" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
              <Tooltip formatter={(value) => [`${value}%`, "Failure rate"]} />
              <Legend />
              <Bar dataKey="UPI" radius={[10, 10, 0, 0]} fill={BRAND.primary} />
              <Bar dataKey="Card" radius={[10, 10, 0, 0]} fill={BRAND.blue} />
              <Bar dataKey="NetBanking" radius={[10, 10, 0, 0]} fill={BRAND.amber} />
              <Bar dataKey="Wallet" radius={[10, 10, 0, 0]} fill={BRAND.green} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function TrendChart() {
  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-950">Payment Health Trend</h3>
            <p className="mt-1 text-sm text-slate-500">Track whether success rate is improving while lost value comes down.</p>
          </div>
          <LineChart className="h-5 w-5 text-slate-400" />
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ReLineChart data={dailyTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}%`} domain={[75, 90]} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}L`} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="success" name="Success Rate" stroke={BRAND.green} strokeWidth={3} dot={{ r: 4 }} />
              <Line yAxisId="left" type="monotone" dataKey="failure" name="Failure Rate" stroke={BRAND.red} strokeWidth={3} dot={{ r: 4 }} />
              <Line yAxisId="right" type="monotone" dataKey="lost" name="Lost Value ₹L" stroke={BRAND.dark} strokeWidth={3} dot={{ r: 4 }} />
            </ReLineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function RetryFunnel() {
  const max = retryFunnel[0].users;
  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-950">Retry & Recovery Funnel</h3>
          <p className="mt-1 text-sm text-slate-500">Shows how much failed revenue can still be saved.</p>
        </div>
        <div className="space-y-4">
          {retryFunnel.map((item, index) => {
            const width = Math.max((item.users / max) * 100, 18);
            return (
              <div key={item.step}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700">{item.step}</span>
                  <span className="font-bold text-slate-950">{item.users.toLocaleString()}</span>
                </div>
                <div className="h-12 rounded-2xl bg-slate-100 p-1">
                  <div
                    className="flex h-full items-center rounded-xl px-4 text-sm font-bold text-white"
                    style={{ width: `${width}%`, background: [BRAND.red, BRAND.amber, BRAND.blue, BRAND.green][index] }}
                  >
                    {Math.round((item.users / max) * 100)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function DiagnosticsTables() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-950">Gateway Error Code Matrix</h3>
              <p className="mt-1 text-sm text-slate-500">Assign every failure to an owner.</p>
            </div>
            <Button variant="outline" className="rounded-full">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="p-3">Code</th>
                  <th className="p-3">Owner</th>
                  <th className="p-3">Source</th>
                  <th className="p-3">Cases</th>
                  <th className="p-3">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {errorMatrix.map((row) => (
                  <tr key={row.code} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-950">{row.code}</td>
                    <td className="p-3 text-slate-600">{row.owner}</td>
                    <td className="p-3 text-slate-600">{row.platform}</td>
                    <td className="p-3 font-semibold text-slate-950">{row.cases}</td>
                    <td className="p-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          row.priority === "Critical"
                            ? "bg-red-100 text-red-700"
                            : row.priority === "High"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {row.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-slate-950">App / Browser Version Diagnostics</h3>
            <p className="mt-1 text-sm text-slate-500">Find bugs introduced by app releases, OS, browser, or device source.</p>
          </div>
          <div className="space-y-3">
            {versionDiagnostics.map((row) => (
              <div key={`${row.source}-${row.version}`} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-slate-950">{row.source} · {row.version}</p>
                    <p className="mt-1 text-sm text-slate-500">{row.issue}</p>
                  </div>
                  <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-700">{row.failure}</span>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                  <span className="text-slate-500">Recommended action</span>
                  <span className="font-semibold text-slate-950">{row.action}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PendingMismatch() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-slate-950">Pending Payment Ageing</h3>
            <p className="mt-1 text-sm text-slate-500">Stuck transactions should trigger reconciliation and customer communication.</p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={pendingAgeing} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="bucket" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="count" name="Pending payments" fill={BRAND.primary} stroke={BRAND.primary} fillOpacity={0.18} strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-red-200 bg-red-50 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="rounded-2xl bg-white p-3 text-red-600 shadow-sm">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">Critical queue</span>
          </div>
          <h3 className="mt-5 text-2xl font-black text-slate-950">Paid But Order Not Created</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            This is the highest-trust-risk metric. It should not be buried inside normal payment failures because the customer may have already lost money from their bank account.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500">Open</p>
              <p className="mt-1 text-2xl font-black text-red-600">37</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500">Value</p>
              <p className="mt-1 text-2xl font-black text-slate-950">₹1.9L</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs text-slate-500">SLA</p>
              <p className="mt-1 text-2xl font-black text-slate-950">15m</p>
            </div>
          </div>
          <Button className="mt-6 w-full rounded-full bg-slate-950 text-white hover:bg-slate-800">
            <Eye className="mr-2 h-4 w-4" /> Open incident queue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function PaymentFailureMetricsPrototype() {
  const [selectedRange, setSelectedRange] = useState("30 Days");
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [selectedMethod, setSelectedMethod] = useState("All");
  const [selectedMetric, setSelectedMetric] = useState(kpis[5]);
  const [view, setView] = useState("Executive");

  const filteredTitle = useMemo(() => {
    const parts = [selectedRange];
    if (selectedPlatform !== "All") parts.push(selectedPlatform);
    if (selectedMethod !== "All") parts.push(selectedMethod);
    return parts.join(" · ");
  }, [selectedRange, selectedPlatform, selectedMethod]);

  const views = ["Executive", "Diagnostics", "Recovery", "Incidents"];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-indigo-600">SuperCommerce Analytics</p>
              <h1 className="text-xl font-black tracking-tight text-slate-950">Payment Failure Metrics</h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {views.map((item) => (
              <Pill key={item} active={view === item} onClick={() => setView(item)}>
                {item}
              </Pill>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Current filter</p>
              <h2 className="mt-1 text-2xl font-black text-slate-950">{filteredTitle}</h2>
            </div>
            <div className="grid gap-3 md:grid-cols-3 xl:min-w-[760px]">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <Clock3 className="h-3.5 w-3.5" /> Date Range
                </div>
                <div className="flex flex-wrap gap-2">
                  {ranges.map((range) => (
                    <button
                      key={range}
                      onClick={() => setSelectedRange(range)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                        selectedRange === range ? "bg-slate-950 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <MonitorSmartphone className="h-3.5 w-3.5" /> Platform
                </div>
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus:ring-4 focus:ring-indigo-100"
                >
                  {platforms.map((platform) => (
                    <option key={platform}>{platform}</option>
                  ))}
                </select>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <Filter className="h-3.5 w-3.5" /> Payment Method
                </div>
                <select
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus:ring-4 focus:ring-indigo-100"
                >
                  {methods.map((method) => (
                    <option key={method}>{method}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {view === "Executive" && (
          <div className="space-y-8">
            <ExecutiveSummary />

            <section>
              <SectionHeader eyebrow="Essential 12" title="Core metrics leadership should monitor" />
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {kpis.slice(0, 12).map((item) => (
                  <KpiCard key={item.id} item={item} active={selectedMetric.id === item.id} onClick={() => setSelectedMetric(item)} />
                ))}
              </div>
            </section>

            <MetricDetail item={selectedMetric} />

            <div className="grid gap-6 xl:grid-cols-2">
              <PlatformRevenueChart />
              <TrendChart />
            </div>
          </div>
        )}

        {view === "Diagnostics" && (
          <div className="space-y-8">
            <SectionHeader eyebrow="Root cause" title="Visualise failures by source, method, reason, and error code">
              <div className="flex max-w-sm items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
                <Search className="h-4 w-4 text-slate-400" />
                <input placeholder="Search error code, version, platform..." className="w-full bg-transparent text-sm outline-none" />
              </div>
            </SectionHeader>
            <div className="grid gap-6 xl:grid-cols-2">
              <FailureReasonChart />
              <MethodPlatformChart />
            </div>
            <DiagnosticsTables />
          </div>
        )}

        {view === "Recovery" && (
          <div className="space-y-8">
            <SectionHeader eyebrow="Recovery" title="Track how much failed revenue can be recovered" />
            <div className="grid gap-6 xl:grid-cols-2">
              <RetryFunnel />
              <Card className="rounded-3xl border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-5">
                    <h3 className="text-lg font-bold text-slate-950">Recovery Actions by Segment</h3>
                    <p className="mt-1 text-sm text-slate-500">Prioritise the highest recoverable value first.</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      ["Mobile Web · UPI Timeout", "₹8.4L recoverable", "Add retry + alternate UPI app prompt"],
                      ["Android App · User Cancelled", "₹4.2L recoverable", "Improve payment reassurance and retry copy"],
                      ["Desktop Web · OTP Failed", "₹2.8L recoverable", "Send 10-min payment retry link"],
                      ["iOS App · Redirect Drop", "₹2.1L recoverable", "Deep-link fallback to browser"],
                    ].map(([segment, value, action]) => (
                      <div key={segment} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-bold text-slate-950">{segment}</p>
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">{value}</span>
                        </div>
                        <p className="mt-2 text-sm text-slate-600">{action}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            <PlatformRevenueChart />
          </div>
        )}

        {view === "Incidents" && (
          <div className="space-y-8">
            <SectionHeader eyebrow="Trust risk" title="Pending payments and paid-but-order-not-created incidents" />
            <PendingMismatch />
          </div>
        )}
      </main>
    </div>
  );
}

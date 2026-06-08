"use client";

import { useState } from "react";
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Home,
  Calendar,
  Download,
  Filter,
  Search,
  Users,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { FastWorkSyncBanner } from "@/components/hr/fastwork-sync-banner";
import {
  HR_ATTENDANCE,
  HR_ATTENDANCE_TREND,
  type HrAttendanceCell,
  type AttendanceStatus,
} from "@/lib/mock-data";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  AttendanceStatus,
  { label: string; color: string; bgClass: string; symbol: string }
> = {
  present: { label: "Đi làm", color: "#16A34A", bgClass: "bg-success", symbol: "✓" },
  late: { label: "Trễ", color: "#F59E0B", bgClass: "bg-warning", symbol: "L" },
  absent: { label: "Vắng", color: "#DC2626", bgClass: "bg-danger", symbol: "X" },
  leave: { label: "Phép", color: "#0EA5E9", bgClass: "bg-info", symbol: "P" },
  wfh: { label: "WFH", color: "#A855F7", bgClass: "bg-[#A855F7]", symbol: "W" },
  weekend: { label: "T7/CN", color: "#94A3B8", bgClass: "bg-surface-3", symbol: "—" },
};

export default function HrAttendancePage() {
  const [query, setQuery] = useState("");
  const filtered = HR_ATTENDANCE.filter((r) =>
    !query || r.employeeName.toLowerCase().includes(query.toLowerCase())
  );

  // Total stats for today
  const todayCells = HR_ATTENDANCE.map((r) => r.cells[r.cells.length - 1]);
  const todayPresent = todayCells.filter((c) => c.status === "present").length;
  const todayLate = todayCells.filter((c) => c.status === "late").length;
  const todayAbsent = todayCells.filter((c) => c.status === "absent").length;
  const todayLeave = todayCells.filter((c) => c.status === "leave").length;

  // Get day headers from first row
  const dayHeaders = HR_ATTENDANCE[0]?.cells.map((c) => {
    const d = new Date(c.date);
    return {
      date: c.date,
      day: d.getDate(),
      weekday: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()],
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
    };
  }) ?? [];

  return (
    <div>
      {/* FastWork sync banner */}
      <FastWorkSyncBanner />

      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Chấm công 30 ngày qua
          </h1>
          <p className="text-md text-text-muted mt-1">
            12/{HR_ATTENDANCE.length} nhân viên · Dữ liệu đồng bộ từ{" "}
            <span className="font-bold text-info">FastWork</span> + chấm vân tay + GPS
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/hr/attendance/config"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded text-md font-medium bg-info-bg text-info hover:bg-info/15"
          >
            <Filter size={16} />
            Quy định chấm công
          </a>
          <Button variant="ghost">
            <Download size={16} />
            Xuất Excel
          </Button>
          <Button>
            <Clock size={16} />
            Chốt sổ tháng
          </Button>
        </div>
      </div>

      {/* Today stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={CheckCircle2}
          label="Đi làm hôm nay"
          value={todayPresent}
          unit={`/ ${HR_ATTENDANCE.length}`}
          color="#16A34A"
        />
        <Stat
          icon={AlertCircle}
          label="Đi trễ"
          value={todayLate}
          unit="người"
          color="#F59E0B"
        />
        <Stat
          icon={XCircle}
          label="Vắng không phép"
          value={todayAbsent}
          unit="người"
          color="#DC2626"
          alert={todayAbsent > 0}
        />
        <Stat
          icon={Calendar}
          label="Nghỉ phép"
          value={todayLeave}
          unit="người"
          color="#0EA5E9"
        />
      </div>

      {/* Trend chart */}
      <Card variant="luxury" className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Xu hướng 14 ngày</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Số NV đi làm mỗi ngày · stack theo trạng thái
            </p>
          </div>
        </CardHeader>
        <div className="p-5 pt-0">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={HR_ATTENDANCE_TREND}
              margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                stroke="var(--color-text-muted)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                dy={6}
              />
              <YAxis
                stroke="var(--color-text-muted)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={30}
              />
              <Tooltip
                cursor={{ fill: "var(--color-surface-2)" }}
                content={<ChartTooltip />}
              />
              <Bar dataKey="present" stackId="a" fill="#16A34A" />
              <Bar dataKey="late" stackId="a" fill="#F59E0B" />
              <Bar dataKey="absent" stackId="a" fill="#DC2626" />
              <Bar
                dataKey="leave"
                stackId="a"
                fill="#3B82F6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Filter */}
      <div className="mb-4 flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[260px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="text"
            placeholder="Tìm nhân viên..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
          />
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
            Chú thích:
          </span>
          {(Object.keys(STATUS_CONFIG) as AttendanceStatus[]).map((k) => {
            const cfg = STATUS_CONFIG[k];
            return (
              <span
                key={k}
                className="inline-flex items-center gap-1"
              >
                <span
                  className="w-4 h-4 rounded grid place-items-center text-white text-[9px] font-bold"
                  style={{ background: cfg.color }}
                >
                  {cfg.symbol}
                </span>
                <span className="text-text-secondary">{cfg.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Grid table */}
      <Card variant="luxury" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" style={{ minWidth: 1400 }}>
            <thead>
              <tr className="border-b border-border bg-bg-subtle sticky top-0 z-10">
                <th
                  className="sticky left-0 z-20 bg-bg-subtle text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2 border-r border-border"
                  style={{ minWidth: 220 }}
                >
                  Nhân viên
                </th>
                {dayHeaders.map((h) => (
                  <th
                    key={h.date}
                    className={cn(
                      "text-center text-[10px] font-bold px-1 py-2",
                      h.isWeekend
                        ? "bg-surface-3/50 text-text-muted"
                        : "text-text-muted"
                    )}
                    style={{ minWidth: 30 }}
                  >
                    <div className="font-mono leading-none">{h.day}</div>
                    <div className="text-[8px] mt-0.5">{h.weekday}</div>
                  </th>
                ))}
                <th
                  className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2 border-l border-border bg-bg-subtle"
                  style={{ minWidth: 140 }}
                >
                  Tổng tháng
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr
                  key={r.employeeId}
                  className="border-b border-border last:border-0 hover:bg-surface-2/40"
                >
                  <td className="sticky left-0 z-10 bg-surface px-4 py-2 border-r border-border">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={r.employeeName} size="sm" />
                      <div>
                        <div className="text-sm font-bold text-text leading-tight truncate">
                          {r.employeeName}
                        </div>
                        <div className="text-[10px] text-text-muted">
                          {r.department}
                        </div>
                      </div>
                    </div>
                  </td>
                  {r.cells.map((c) => (
                    <AttendanceCell key={c.date} cell={c} />
                  ))}
                  <td className="px-3 py-2 border-l border-border bg-bg-subtle/30 text-center">
                    <div className="flex items-center justify-center gap-1 text-[10px]">
                      <span className="font-bold num text-success">
                        {r.totalPresent + r.totalLate}
                      </span>
                      <span className="text-text-muted">/</span>
                      <span className="font-bold num text-text-muted">22</span>
                    </div>
                    <div className="text-[9px] text-text-muted mt-0.5">
                      {r.totalLate}L · {r.totalAbsent}V · {r.totalLeave}P
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Bottom legend */}
      <div className="mt-4 p-3 rounded-lg bg-info-bg/40 border border-info/20 text-xs text-text-secondary flex items-center gap-2">
        <AlertCircle size={14} className="text-info flex-shrink-0" />
        <span>
          Dữ liệu chấm công tự động đồng bộ từ máy chấm công tầng 4 + máy GPS tại
          công trường. Mọi điều chỉnh thủ công yêu cầu phê duyệt Trưởng phòng.
        </span>
      </div>
    </div>
  );
}

function AttendanceCell({ cell }: { cell: HrAttendanceCell }) {
  const cfg = STATUS_CONFIG[cell.status];
  const tooltip = `${cell.date.split("-").reverse().slice(0, 2).join("/")}: ${cfg.label}${cell.checkIn ? ` · ${cell.checkIn}→${cell.checkOut}` : ""}${cell.note ? ` · ${cell.note}` : ""}`;
  return (
    <td className="px-0.5 py-1 text-center">
      <div
        className={cn(
          "mx-auto w-6 h-6 rounded grid place-items-center text-white text-[10px] font-bold cursor-pointer transition-transform hover:scale-125",
          cfg.bgClass
        )}
        title={tooltip}
        style={
          cell.status === "weekend"
            ? { background: "var(--color-surface-3)", color: "var(--color-text-muted)" }
            : undefined
        }
      >
        {cfg.symbol}
      </div>
    </td>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  unit,
  color,
  alert,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  unit: string;
  color: string;
  alert?: boolean;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            alert && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            {label}
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span
              className="num text-2xl font-bold leading-none"
              style={{ color }}
            >
              {value}
            </span>
            <span className="text-[10px] text-text-muted font-bold">
              {unit}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

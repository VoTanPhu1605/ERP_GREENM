"use client";

import {
  Users,
  UserPlus,
  Clock,
  Wallet,
  CalendarCheck,
  Cake,
  TrendingUp,
  GraduationCap,
  Building2,
  Award,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  HR_KPIS,
  HR_EMPLOYEES,
  HR_ATTENDANCE_TREND,
  HR_HEADCOUNT_BY_DEPT,
  HR_HEADCOUNT_TREND,
  HR_LEAVE_REQUESTS,
  HR_TASKS,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { Sparkline } from "@/components/charts/sparkline";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { cn } from "@/lib/utils";

export default function HrOverviewPage() {
  // Upcoming birthdays this month
  const birthdays = HR_EMPLOYEES.filter((e) => {
    // mock — use a few employees
    return ["e-004", "e-007", "e-016", "e-013"].includes(e.id);
  });

  const todayHrTasks = HR_TASKS.filter(
    (t) => t.dueDate === "2026-05-11" && t.status !== "done"
  );

  const pendingLeaves = HR_LEAVE_REQUESTS.filter((l) => l.status === "pending");

  return (
    <div>
      {/* ============ Hero header ============ */}
      <div className="relative mb-6 rounded-2xl overflow-hidden">
        <div
          className="relative p-6"
          style={{
            background:
              "linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #3B82F6 100%)",
          }}
        >
          {/* Decorative orbs */}
          <span
            aria-hidden
            className="absolute -top-10 -right-10 w-64 h-64 rounded-full blur-3xl opacity-30"
            style={{ background: "#60A5FA" }}
          />
          <span
            aria-hidden
            className="absolute -bottom-10 left-1/3 w-48 h-48 rounded-full blur-3xl opacity-20"
            style={{ background: "#FCD34D" }}
          />

          <div className="relative flex items-start justify-between gap-4 flex-wrap text-white">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] bg-white/15 backdrop-blur">
                  <Users size={10} strokeWidth={2.5} />
                  HR DASHBOARD
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">
                Tổng quan Nhân sự
              </h1>
              <p className="text-md mt-1 text-white/85">
                {HR_KPIS.totalEmployees} nhân viên ·{" "}
                {HR_KPIS.active} đang làm việc ·{" "}
                <span className="font-bold text-warning-300">
                  {HR_KPIS.pendingLeaves} đơn chờ duyệt
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="bg-white/10 text-white hover:bg-white/20">
                <CalendarCheck size={16} />
                Báo cáo tháng
              </Button>
              <Button className="bg-white text-primary-700 hover:bg-white/95">
                <UserPlus size={16} />
                Thêm nhân viên
              </Button>
            </div>
          </div>

          {/* Quick stats inline */}
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            <HeroStat label="Tổng NV" value={HR_KPIS.totalEmployees.toString()} />
            <HeroStat
              label="Đang làm việc"
              value={HR_KPIS.active.toString()}
              hint={`${HR_KPIS.probation} thử việc · ${HR_KPIS.onLeave} nghỉ phép`}
            />
            <HeroStat
              label="Thâm niên TB"
              value={`${HR_KPIS.avgYears} năm`}
            />
            <HeroStat
              label="Quỹ lương tháng 5"
              value={`${(HR_KPIS.totalPayroll / 1_000_000_000).toFixed(2)} tỷ`}
              hint="Chờ BOD duyệt"
            />
          </div>
        </div>
      </div>

      {/* ============ KPI Cards Row ============ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          icon={UserPlus}
          label="Tuyển mới T5"
          value={HR_KPIS.newThisMonth.toString()}
          delta="+1 vs T4"
          positive
          color="#16A34A"
          sparkline={[1, 1, 1, 1, 2, 2]}
        />
        <KpiCard
          icon={CalendarCheck}
          label="Đơn chờ duyệt"
          value={HR_KPIS.pendingLeaves.toString()}
          delta="cần xử lý hôm nay"
          color="#F59E0B"
          alert={HR_KPIS.pendingLeaves > 2}
        />
        <KpiCard
          icon={Cake}
          label="Sinh nhật tháng"
          value={HR_KPIS.birthdaysThisMonth.toString()}
          delta="4 NV trong T5"
          positive
          color="#EC4899"
        />
        <KpiCard
          icon={GraduationCap}
          label="Đào tạo Q2"
          value="3"
          delta="khóa đang chạy"
          positive
          color="#A855F7"
        />
      </div>

      {/* ============ Charts row 1 ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Attendance trend 14d (2/3) */}
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Chấm công 14 ngày qua</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Trung bình{" "}
                <span className="font-bold text-success num">22.5</span>{" "}
                NV/ngày · Nghỉ lễ 1-2/5
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Legend2 color="#16A34A" label="Đi làm" />
              <Legend2 color="#F59E0B" label="Trễ" />
              <Legend2 color="#DC2626" label="Vắng" />
              <Legend2 color="#3B82F6" label="Phép" />
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={260}>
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
                <Bar dataKey="present" stackId="a" fill="#16A34A" radius={[0, 0, 0, 0]} />
                <Bar dataKey="late" stackId="a" fill="#F59E0B" />
                <Bar dataKey="absent" stackId="a" fill="#DC2626" />
                <Bar dataKey="leave" stackId="a" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Headcount by dept (1/3) */}
        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Theo phòng ban</CardTitle>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={HR_HEADCOUNT_BY_DEPT}
                  dataKey="count"
                  nameKey="dept"
                  innerRadius={40}
                  outerRadius={75}
                  paddingAngle={2}
                  stroke="var(--color-surface)"
                  strokeWidth={2}
                >
                  {HR_HEADCOUNT_BY_DEPT.map((d) => (
                    <Cell key={d.dept} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 space-y-1.5">
              {HR_HEADCOUNT_BY_DEPT.map((d) => (
                <div
                  key={d.dept}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-sm flex-shrink-0"
                      style={{ background: d.color }}
                    />
                    <span className="text-text-secondary truncate">
                      {d.dept}
                    </span>
                  </div>
                  <span className="font-bold text-text num">{d.count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* ============ Headcount growth + Quick info ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Tăng trưởng nhân sự 6 tháng</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                <ArrowUpRight size={12} className="inline text-success" />{" "}
                +6 NV so T12/2025 ·{" "}
                <span className="font-bold text-success">+31.6%</span>
              </p>
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart
                data={HR_HEADCOUNT_TREND}
                margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
              >
                <defs>
                  <linearGradient id="hcGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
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
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#3B82F6"
                  strokeWidth={2.5}
                  fill="url(#hcGrad)"
                  dot={{ r: 4, strokeWidth: 2, fill: "#fff", stroke: "#3B82F6" }}
                  activeDot={{ r: 7, strokeWidth: 2, fill: "#3B82F6", stroke: "#fff" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Birthdays */}
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Cake size={17} className="text-pink-500" />
              <CardTitle>Sinh nhật tháng 5</CardTitle>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-1.5 py-0.5 rounded">
              4 NV
            </span>
          </CardHeader>
          <div className="divide-y divide-border">
            {birthdays.map((e, i) => (
              <div
                key={e.id}
                className="px-5 py-3 flex items-center gap-3 hover:bg-surface-2/40"
              >
                <Avatar name={e.name} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-text truncate leading-tight">
                    {e.name}
                  </div>
                  <div className="text-[11px] text-text-muted">
                    {e.position}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-pink-600">
                    {[11, 16, 22, 28][i]}/5
                  </div>
                  <div className="text-[10px] text-text-muted">
                    {2026 - e.birthYear} tuổi
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ============ Tasks today + Pending leaves ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today HR tasks */}
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div>
              <CardTitle>Việc HR hôm nay</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                {todayHrTasks.length} việc · phòng HCNS
              </p>
            </div>
            <a
              href="/hr/tasks"
              className="text-xs font-bold text-primary-700 hover:underline"
            >
              Xem todolist →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[360px] overflow-y-auto">
            {todayHrTasks.length === 0 ? (
              <div className="p-6 text-center text-sm text-text-muted">
                Hôm nay không có việc đang chờ
              </div>
            ) : (
              todayHrTasks.map((t) => (
                <div
                  key={t.id}
                  className="px-5 py-3 flex items-start gap-3 hover:bg-surface-2/40"
                >
                  <span
                    className={cn(
                      "w-1 self-stretch rounded-full",
                      t.priority === "high"
                        ? "bg-danger"
                        : t.priority === "medium"
                        ? "bg-warning"
                        : "bg-info"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-text leading-tight">
                      {t.title}
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5">
                      {t.dueTime && (
                        <>
                          <Clock size={9} className="inline" /> {t.dueTime}
                          {t.endTime && ` – ${t.endTime}`} ·{" "}
                        </>
                      )}
                      {t.assignee}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center px-1.5 h-5 rounded text-[10px] font-bold",
                      t.status === "doing"
                        ? "bg-warning-bg text-warning"
                        : t.status === "review"
                        ? "bg-info-bg text-info"
                        : "bg-surface-2 text-text-muted"
                    )}
                  >
                    {t.status === "doing"
                      ? "Đang làm"
                      : t.status === "review"
                      ? "Chờ duyệt"
                      : "Chưa làm"}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Pending leaves */}
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CalendarCheck size={17} className="text-warning" />
              <CardTitle>Đơn nghỉ chờ duyệt</CardTitle>
            </div>
            <a
              href="/hr/leaves"
              className="text-xs font-bold text-primary-700 hover:underline"
            >
              Xem tất cả →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[360px] overflow-y-auto">
            {pendingLeaves.length === 0 ? (
              <div className="p-6 text-center text-sm text-text-muted">
                Không có đơn chờ duyệt
              </div>
            ) : (
              pendingLeaves.map((l) => (
                <div
                  key={l.id}
                  className="px-5 py-3 flex items-start gap-3 hover:bg-surface-2/40"
                >
                  <Avatar name={l.employeeName} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-text">
                        {l.employeeName}
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-warning-bg text-warning">
                        {l.type === "annual"
                          ? "Phép năm"
                          : l.type === "sick"
                          ? "Ốm"
                          : l.type === "personal"
                          ? "Việc riêng"
                          : l.type === "business"
                          ? "Công tác"
                          : l.type}
                      </span>
                      <span className="text-[10px] text-text-muted">
                        {l.days} ngày
                      </span>
                    </div>
                    <div className="text-xs text-text-secondary mt-0.5 line-clamp-1">
                      {l.reason}
                    </div>
                    <div className="text-[10px] text-text-muted mt-0.5">
                      {l.fromDate.split("-").reverse().slice(0, 2).join("/")} –{" "}
                      {l.toDate.split("-").reverse().slice(0, 2).join("/")} ·{" "}
                      {l.department}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 flex-shrink-0">
                    <button className="px-2 h-6 rounded text-[10px] font-bold text-success bg-success-bg hover:bg-success/15">
                      Duyệt
                    </button>
                    <button className="px-2 h-6 rounded text-[10px] font-bold text-danger bg-danger-bg hover:bg-danger/15">
                      Từ chối
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ============ Sub-components ============
function HeroStat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl bg-white/10 backdrop-blur border border-white/15 p-3">
      <div className="text-[10px] uppercase tracking-wider font-bold text-white/70">
        {label}
      </div>
      <div className="num text-2xl font-bold leading-none mt-1">{value}</div>
      {hint && (
        <div className="text-[10px] text-white/60 mt-1">{hint}</div>
      )}
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  positive,
  color,
  sparkline,
  alert,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
  color: string;
  sparkline?: number[];
  alert?: boolean;
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border p-4 luxury-edge transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-15 group-hover:opacity-30 transition-opacity"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3 mb-2">
        <div
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            alert && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 6px 14px -3px ${color}50`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] uppercase font-bold tracking-[0.12em] text-text-muted leading-tight">
          {label}
        </span>
      </div>
      <div className="relative">
        <span
          className="num text-[28px] font-bold tracking-tight leading-none"
          style={{
            backgroundImage: `linear-gradient(135deg, ${color} 0%, var(--color-text) 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {value}
        </span>
        {delta && (
          <div
            className={cn(
              "mt-1 text-[11px] font-bold",
              positive ? "text-success" : "text-warning"
            )}
          >
            {delta}
          </div>
        )}
        {sparkline && (
          <div className="mt-2 -mx-1">
            <Sparkline data={sparkline} color={color} height={26} />
          </div>
        )}
      </div>
    </div>
  );
}

function Legend2({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="w-2.5 h-2.5 rounded-sm"
        style={{ background: color }}
      />
      <span className="font-bold text-text-secondary">{label}</span>
    </span>
  );
}

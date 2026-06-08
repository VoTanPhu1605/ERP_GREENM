"use client";

import Link from "next/link";
import {
  CheckSquare,
  Clock,
  AlertCircle,
  Calendar,
  Mail,
  Bell,
  Plus,
  ArrowRight,
  TrendingUp,
  Target,
  Sparkles,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { ModuleHero } from "@/components/ui/module-hero";
import {
  TYPE_CONFIG,
  ProgressBar,
  formatTimeRange,
} from "@/components/kinh-doanh/tasks/task-helpers";
import { Sparkline } from "@/components/charts/sparkline";
import {
  TASKS,
  CURRENT_USER,
  DASHBOARD_ACTIVITIES,
} from "@/lib/mock-data";
import { dateString, parseDate, isSameDay } from "@/lib/calendar-utils";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function WorkspacePage() {
  const todayStr = dateString(new Date());
  const myTasks = TASKS.filter(
    (t) => t.assignee === CURRENT_USER.name || t.assignee === "Vũ Thu Hà"
  );
  const todayTasks = myTasks
    .filter((t) => t.dueDate === todayStr && t.status !== "done")
    .sort((a, b) => (a.dueTime || "00:00").localeCompare(b.dueTime || "00:00"));
  const overdueTasks = myTasks.filter(
    (t) => t.dueDate < todayStr && t.status !== "done"
  );
  const upcomingMeetings = TASKS.filter(
    (t) =>
      t.type === "meeting" &&
      t.dueDate >= todayStr &&
      t.status !== "done"
  )
    .sort((a, b) => (a.dueDate + (a.dueTime || "00:00")).localeCompare(b.dueDate + (b.dueTime || "00:00")))
    .slice(0, 4);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Chào buổi sáng" : hour < 18 ? "Chào buổi chiều" : "Chào buổi tối";

  return (
    <div>
      {/* ============== HERO ============== */}
      <ModuleHero
        title="Bàn làm việc"
        description={`${greeting}, ${CURRENT_USER.name.split(" ").slice(-1)[0]}! Trung tâm cá nhân — việc cần làm, lịch hẹn, email và thông báo từ tất cả module.`}
        icon={CheckSquare}
        gradient={{ from: "#FB923C", to: "#C2410C" }}
        tint="#F97316"
        actions={
          <>
            <Link href="/kinh-doanh/tasks">
              <Button variant="secondary">
                <Calendar size={16} />
                Mở lịch đầy đủ
              </Button>
            </Link>
            <Button>
              <Plus size={16} />
              Thêm việc nhanh
            </Button>
          </>
        }
      />

      {/* ============== STATS ROW ============== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <PersonalStatCard
          icon={Clock}
          label="Hôm nay"
          value={todayTasks.length}
          unit="việc"
          color="#F59E0B"
          sparkline={[3, 4, 5, 4, 6, 5, 7]}
        />
        <PersonalStatCard
          icon={AlertCircle}
          label="Quá hạn"
          value={overdueTasks.length}
          unit="việc"
          color="#EF4444"
          alert={overdueTasks.length > 0}
        />
        <PersonalStatCard
          icon={Calendar}
          label="Cuộc họp tuần"
          value={upcomingMeetings.length}
          unit="buổi"
          color="#3B82F6"
        />
        <PersonalStatCard
          icon={TrendingUp}
          label="Hoàn thành tuần"
          value={12}
          unit="việc"
          color="#16A34A"
          sparkline={[2, 1, 3, 2, 1, 2, 1]}
        />
      </div>

      {/* ============== MAIN GRID ============== */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
        {/* ------- LEFT: Today's tasks ------- */}
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles size={16} className="text-amber-500" />
                Việc cần làm hôm nay
              </CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                {todayTasks.length} việc · Sắp xếp theo giờ
              </p>
            </div>
            <Link href="/kinh-doanh/tasks">
              <Button variant="ghost" size="sm">
                Xem tất cả →
              </Button>
            </Link>
          </CardHeader>

          {todayTasks.length === 0 ? (
            <div className="text-center py-16 px-6">
              <div className="text-5xl mb-3">🎉</div>
              <h3 className="text-lg font-bold text-text mb-1">
                Hôm nay không còn việc!
              </h3>
              <p className="text-sm text-text-muted">
                Tận hưởng ngày làm việc nhẹ nhàng. Hoặc lên kế hoạch cho tuần.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {todayTasks.map((task) => {
                const typeCfg = task.type ? TYPE_CONFIG[task.type] : null;
                const Icon = typeCfg?.icon;
                const accent = typeCfg?.color ?? "#16A34A";
                return (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 px-5 py-4 hover:bg-surface-2/50 transition-colors group cursor-pointer"
                  >
                    {/* Time block */}
                    <div className="flex flex-col items-center gap-0.5 flex-shrink-0 pt-0.5 w-14">
                      {task.dueTime ? (
                        <>
                          <span className="num text-md font-bold text-text">
                            {task.dueTime}
                          </span>
                          {task.endTime && (
                            <span className="num text-[10px] text-text-muted">
                              → {task.endTime}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-[10px] uppercase font-bold text-text-muted">
                          Cả ngày
                        </span>
                      )}
                    </div>

                    {/* Vertical gradient bar */}
                    <div
                      className="w-1 self-stretch rounded-full flex-shrink-0"
                      style={{
                        background: `linear-gradient(180deg, ${accent}, ${accent}80)`,
                      }}
                    />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {Icon && (
                          <span
                            className="inline-flex items-center gap-1 px-1.5 h-5 rounded text-[10px] font-bold"
                            style={{
                              background: `${accent}15`,
                              color: accent,
                            }}
                          >
                            <Icon size={10} />
                            {typeCfg?.label}
                          </span>
                        )}
                        <h4 className="text-md font-semibold text-text leading-snug">
                          {task.title}
                        </h4>
                      </div>
                      {task.description && (
                        <p className="text-sm text-text-muted mb-2 line-clamp-1">
                          {task.description}
                        </p>
                      )}

                      {task.progress !== undefined && task.progress > 0 && (
                        <div className="flex items-center gap-2 mb-2">
                          <ProgressBar
                            value={task.progress}
                            status={task.status}
                            className="flex-1 max-w-[200px]"
                          />
                          <span className="num text-xs font-bold text-text-secondary">
                            {task.progress}%
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-xs text-text-muted flex-wrap">
                        {task.location && (
                          <span className="text-text-secondary">
                            📍 {task.location}
                          </span>
                        )}
                        {task.linkedTo && (
                          <span className="mono px-1.5 py-0.5 bg-primary-50 text-primary-700 rounded text-[10px] font-semibold">
                            {task.linkedTo.code}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* ------- RIGHT: Upcoming meetings + Activity ------- */}
        <div className="space-y-6">
          {/* Upcoming meetings */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md flex items-center gap-2">
                <Calendar size={16} className="text-info" />
                Cuộc họp sắp tới
              </CardTitle>
            </CardHeader>
            <div className="px-3 py-2 space-y-1">
              {upcomingMeetings.length === 0 ? (
                <div className="text-center py-6 text-sm text-text-muted">
                  Không có cuộc họp nào sắp tới
                </div>
              ) : (
                upcomingMeetings.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-2 transition-colors cursor-pointer group"
                  >
                    {/* Date block */}
                    <div className="flex flex-col items-center gap-0.5 flex-shrink-0 pt-0.5 w-12">
                      <span className="text-[10px] uppercase font-bold text-text-muted">
                        {(() => {
                          const d = parseDate(m.dueDate);
                          const days = ["CN","T2","T3","T4","T5","T6","T7"];
                          return days[d.getDay()];
                        })()}
                      </span>
                      <span className="num text-lg font-bold text-info leading-none">
                        {parseDate(m.dueDate).getDate()}
                      </span>
                      {m.dueTime && (
                        <span className="num text-[10px] font-bold text-text-muted">
                          {m.dueTime}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-text leading-snug line-clamp-2">
                        {m.title}
                      </div>
                      {m.location && (
                        <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                          📍 {m.location}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Notifications */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md flex items-center gap-2">
                <Bell size={16} className="text-warning" />
                Thông báo gần đây
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-border">
              {DASHBOARD_ACTIVITIES.slice(0, 5).map((a) => (
                <div
                  key={a.id}
                  className="flex items-start gap-2.5 px-4 py-2.5 hover:bg-surface-2/50 transition-colors cursor-pointer"
                >
                  <div
                    className="w-7 h-7 rounded-full grid place-items-center text-white text-xs font-bold flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${a.moduleColor}, ${a.moduleColor}CC)`,
                      boxShadow: `0 2px 6px -1px ${a.moduleColor}40`,
                    }}
                  >
                    {a.type === "approval" && "✓"}
                    {a.type === "warning" && "⚠"}
                    {a.type === "create" && "+"}
                    {a.type === "milestone" && "🏁"}
                    {a.type === "update" && "↻"}
                    {a.type === "info" && "i"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-text leading-snug line-clamp-2">
                      <strong className="font-semibold">{a.actor}</strong>{" "}
                      {a.message}
                    </div>
                    <div className="text-[10px] text-text-muted mt-0.5">
                      {formatRelative(a.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick links */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md">Truy cập nhanh</CardTitle>
            </CardHeader>
            <div className="p-3 grid grid-cols-2 gap-2">
              <QuickLinkBtn
                href="/kinh-doanh/tasks"
                label="Lịch đầy đủ"
                icon={Calendar}
                color="#F97316"
              />
              <QuickLinkBtn
                href="/kinh-doanh/customers"
                label="Khách hàng"
                icon={Target}
                color="#16A34A"
              />
              <QuickLinkBtn
                href="/social"
                label="Mạng nội bộ"
                icon={Mail}
                color="#A855F7"
              />
              <QuickLinkBtn
                href="/dashboard"
                label="Dashboard CEO"
                icon={TrendingUp}
                color="#0EA5E9"
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ========== Sub-components ==========

function PersonalStatCard({
  icon: Icon,
  label,
  value,
  unit,
  color,
  sparkline,
  alert,
}: {
  icon: typeof Clock;
  label: string;
  value: number;
  unit: string;
  color: string;
  sparkline?: number[];
  alert?: boolean;
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border p-4 luxury-edge transition-all duration-300 ease-out-snap hover:-translate-y-1 hover:shadow-luxury"
      style={{
        background: `
          radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%),
          linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)
        `,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-15 group-hover:opacity-30 transition-opacity"
        style={{ background: color }}
      />

      <div className="relative flex items-center gap-3">
        <div className="relative flex-shrink-0">
          <div
            aria-hidden
            className="absolute inset-0 rounded-xl blur-md opacity-50 group-hover:opacity-70 transition-opacity"
            style={{ background: color }}
          />
          <div
            className={cn(
              "relative w-11 h-11 rounded-xl grid place-items-center text-white",
              alert && "animate-pulse"
            )}
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}CC)`,
              boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 6px 14px -3px ${color}50`,
            }}
          >
            <Icon size={18} strokeWidth={2.2} />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[10px] uppercase font-bold tracking-[0.12em] text-text-muted">
            {label}
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className="num text-2xl font-bold leading-none tracking-tight"
              style={{
                backgroundImage: `linear-gradient(135deg, ${color} 0%, var(--color-text) 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {value}
            </span>
            <span className="text-xs text-text-muted font-medium">{unit}</span>
          </div>
        </div>
      </div>
      {sparkline && (
        <div className="mt-3 -mx-1">
          <Sparkline data={sparkline} color={color} height={26} />
        </div>
      )}
    </div>
  );
}

function QuickLinkBtn({
  href,
  label,
  icon: Icon,
  color,
}: {
  href: string;
  label: string;
  icon: typeof Calendar;
  color: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:border-border-strong transition-all hover:-translate-y-0.5"
      style={{
        background: `${color}05`,
      }}
    >
      <div
        className="w-7 h-7 rounded grid place-items-center text-white flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}CC)`,
          boxShadow: `0 2px 6px -1px ${color}40`,
        }}
      >
        <Icon size={13} strokeWidth={2.2} />
      </div>
      <span className="text-xs font-semibold text-text flex-1">{label}</span>
      <ArrowRight
        size={11}
        className="text-text-muted group-hover:translate-x-0.5 transition-transform"
      />
    </Link>
  );
}

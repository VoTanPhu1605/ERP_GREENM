"use client";

import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type Task } from "@/lib/mock-data";
import {
  parseDate,
  startOfMonth,
  endOfMonth,
  isSameDay,
  VN_MONTH,
  VN_DAY_SHORT,
  getMonthDays,
  startOfWeek,
  addDays,
} from "@/lib/calendar-utils";
import { TYPE_CONFIG } from "../task-helpers";

interface YearViewProps {
  tasks: Task[];
  current: Date;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onSelectMonth: (date: Date) => void;
}

export function YearView({
  tasks,
  current,
  onPrev,
  onNext,
  onToday,
  onSelectMonth,
}: YearViewProps) {
  const year = current.getFullYear();
  const today = new Date();

  const yearTasks = tasks.filter((t) => parseDate(t.dueDate).getFullYear() === year);

  return (
    <div className="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-bg-subtle">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="icon" onClick={onPrev} aria-label="Năm trước">
            <ChevronLeft size={16} />
          </Button>
          <Button variant="secondary" size="sm" onClick={onToday}>
            Năm nay
          </Button>
          <Button variant="secondary" size="icon" onClick={onNext} aria-label="Năm sau">
            <ChevronRight size={16} />
          </Button>
          <h3 className="text-md font-bold text-text ml-2">Năm {year}</h3>
        </div>
        <span className="text-xs text-text-muted">
          {yearTasks.length} sự kiện trong năm
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-5">
        {Array.from({ length: 12 }).map((_, m) => {
          const monthDate = new Date(year, m, 1);
          const monthTasks = tasks.filter((t) => {
            const d = parseDate(t.dueDate);
            return d.getFullYear() === year && d.getMonth() === m;
          });
          const highlights = monthTasks
            .filter((t) => t.priority === "high")
            .sort((a, b) => (a.dueDate < b.dueDate ? -1 : 1))
            .slice(0, 3);
          const isCurrentMonth =
            today.getFullYear() === year && today.getMonth() === m;

          return (
            <button
              key={m}
              onClick={() => onSelectMonth(monthDate)}
              className={cn(
                "text-left bg-surface border rounded-lg p-3 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group",
                isCurrentMonth
                  ? "border-primary-300 ring-2 ring-primary-100"
                  : "border-border hover:border-border-strong"
              )}
            >
              {/* Month name */}
              <div className="flex items-center justify-between mb-2">
                <h4
                  className={cn(
                    "text-sm font-bold",
                    isCurrentMonth ? "text-primary-700" : "text-text"
                  )}
                >
                  {VN_MONTH[m]}
                </h4>
                {monthTasks.length > 0 && (
                  <span className="text-[10px] font-semibold text-text-muted bg-surface-2 px-1.5 py-0.5 rounded">
                    {monthTasks.length} sự kiện
                  </span>
                )}
              </div>

              {/* Mini calendar */}
              <MiniMonth month={monthDate} tasks={monthTasks} today={today} />

              {/* Highlights */}
              {highlights.length > 0 ? (
                <div className="mt-3 pt-2 border-t border-border space-y-1">
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-amber-700">
                    <Sparkles size={9} />
                    Sự kiện nổi bật
                  </div>
                  {highlights.map((t) => {
                    const typeCfg = t.type ? TYPE_CONFIG[t.type] : null;
                    const Icon = typeCfg?.icon;
                    return (
                      <div
                        key={t.id}
                        className="flex items-start gap-1.5 text-[11px]"
                      >
                        <span className="num font-bold text-text-muted flex-shrink-0 mt-0.5">
                          {parseDate(t.dueDate).getDate()}/{m + 1}
                        </span>
                        {Icon && (
                          <Icon
                            size={10}
                            className="mt-1 flex-shrink-0"
                            style={{ color: typeCfg?.color }}
                          />
                        )}
                        <span className="text-text-secondary line-clamp-1 flex-1">
                          {t.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : monthTasks.length === 0 ? (
                <div className="mt-3 pt-2 border-t border-border text-center">
                  <span className="text-[10px] text-text-muted/70">
                    Không có sự kiện
                  </span>
                </div>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MiniMonth({
  month,
  tasks,
  today,
}: {
  month: Date;
  tasks: Task[];
  today: Date;
}) {
  // Build 6×7 grid for mini calendar
  const start = startOfWeek(startOfMonth(month));
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i));

  // Set of dates that have events (for fast lookup)
  const eventDays = new Set(tasks.map((t) => t.dueDate));

  return (
    <div>
      {/* Day labels */}
      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {VN_DAY_SHORT.slice(1)
          .concat(VN_DAY_SHORT[0])
          .map((d) => (
            <div
              key={d}
              className="text-[9px] font-bold text-center text-text-muted/70 uppercase"
            >
              {d.slice(1)}
            </div>
          ))}
      </div>
      {/* Days */}
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day) => {
          const inMonth = day.getMonth() === month.getMonth();
          const isToday = isSameDay(day, today);
          const dateStr = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
          const hasEvent = eventDays.has(dateStr);

          return (
            <div
              key={day.toISOString()}
              className={cn(
                "aspect-square text-[10px] grid place-items-center relative",
                isToday
                  ? "bg-primary-600 text-white font-bold rounded"
                  : inMonth
                  ? hasEvent
                    ? "text-text font-semibold"
                    : "text-text-secondary"
                  : "text-text-muted/30"
              )}
            >
              {day.getDate()}
              {hasEvent && !isToday && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-600" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

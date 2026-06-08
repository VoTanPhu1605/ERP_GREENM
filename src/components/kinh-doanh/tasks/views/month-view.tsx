"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type Task } from "@/lib/mock-data";
import {
  getMonthGrid,
  isSameDay,
  isSameMonth,
  parseDate,
  VN_DAY_SHORT,
  VN_MONTH,
} from "@/lib/calendar-utils";
import { TYPE_CONFIG } from "../task-helpers";

interface MonthViewProps {
  tasks: Task[];
  current: Date;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onSelectTask: (task: Task) => void;
  onAddOnDay: (date: Date) => void;
}

export function MonthView({
  tasks,
  current,
  onPrev,
  onNext,
  onToday,
  onSelectTask,
  onAddOnDay,
}: MonthViewProps) {
  const days = getMonthGrid(current);
  const today = new Date();

  const monthTasks = tasks.filter((t) => {
    const d = parseDate(t.dueDate);
    return isSameMonth(d, current);
  });

  return (
    <div className="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-bg-subtle">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="icon" onClick={onPrev} aria-label="Tháng trước">
            <ChevronLeft size={16} />
          </Button>
          <Button variant="secondary" size="sm" onClick={onToday}>
            Hôm nay
          </Button>
          <Button variant="secondary" size="icon" onClick={onNext} aria-label="Tháng sau">
            <ChevronRight size={16} />
          </Button>
          <h3 className="text-md font-bold text-text ml-2">
            {VN_MONTH[current.getMonth()]} / {current.getFullYear()}
          </h3>
        </div>
        <span className="text-xs text-text-muted">
          {monthTasks.length} sự kiện trong tháng
        </span>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 border-b border-border bg-bg-subtle">
        {VN_DAY_SHORT.slice(1).concat(VN_DAY_SHORT[0]).map((d, idx) => (
          <div
            key={d}
            className={cn(
              "px-3 py-2.5 text-center text-xs font-bold uppercase tracking-wider",
              idx >= 5 ? "text-text-muted/70" : "text-text-secondary"
            )}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const dayTasks = tasks
            .filter((t) => isSameDay(parseDate(t.dueDate), day))
            .sort((a, b) => (a.dueTime || "00:00").localeCompare(b.dueTime || "00:00"));
          const inCurrentMonth = isSameMonth(day, current);
          const isToday = isSameDay(day, today);
          const isLastRow = i >= 35;
          const isWeekend = day.getDay() === 0 || day.getDay() === 6;

          return (
            <div
              key={day.toISOString()}
              className={cn(
                "min-h-[112px] border-r border-border p-1.5 flex flex-col gap-1 group hover:bg-surface-2/50 transition-colors",
                !isLastRow && "border-b",
                !inCurrentMonth && "bg-bg-subtle/60",
                isToday && "bg-primary-50/60"
              )}
            >
              {/* Day number */}
              <div className="flex items-center justify-between">
                <button
                  className={cn(
                    "w-6 h-6 rounded-full grid place-items-center text-xs font-semibold transition-colors",
                    isToday
                      ? "bg-primary-600 text-white"
                      : !inCurrentMonth
                      ? "text-text-muted/60"
                      : isWeekend
                      ? "text-text-muted"
                      : "text-text"
                  )}
                  onClick={() => onAddOnDay(day)}
                  title="Click để thêm việc"
                >
                  {day.getDate()}
                </button>
                {dayTasks.length > 0 && (
                  <span className="text-[9px] font-bold text-text-muted">
                    {dayTasks.length}
                  </span>
                )}
              </div>

              {/* Event chips (max 3) */}
              <div className="flex-1 space-y-1">
                {dayTasks.slice(0, 3).map((task) => (
                  <EventChip
                    key={task.id}
                    task={task}
                    onClick={() => onSelectTask(task)}
                  />
                ))}
                {dayTasks.length > 3 && (
                  <button
                    className="w-full text-[10px] font-semibold text-primary-700 hover:bg-primary-50 rounded px-1 py-0.5 text-left"
                    onClick={() => onSelectTask(dayTasks[3])}
                  >
                    +{dayTasks.length - 3} việc khác
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EventChip({ task, onClick }: { task: Task; onClick: () => void }) {
  const typeCfg = task.type ? TYPE_CONFIG[task.type] : null;
  const accent = typeCfg?.color ?? "#16A34A";
  const done = task.status === "done";

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold leading-tight text-left hover:shadow-sm transition-all overflow-hidden",
        done && "line-through opacity-60"
      )}
      style={{
        background: `${accent}15`,
        color: accent,
      }}
    >
      {task.dueTime && (
        <span className="num text-[9px] font-bold flex-shrink-0">{task.dueTime}</span>
      )}
      <span className="truncate">{task.title}</span>
    </button>
  );
}

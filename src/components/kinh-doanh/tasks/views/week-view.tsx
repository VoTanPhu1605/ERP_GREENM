"use client";

import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type Task } from "@/lib/mock-data";
import {
  getWeekDays,
  isSameDay,
  parseDate,
  dateString,
  VN_DAY_SHORT,
  formatMonthRange,
  addDays,
} from "@/lib/calendar-utils";
import { TYPE_CONFIG, ProgressBar } from "../task-helpers";

interface WeekViewProps {
  tasks: Task[];
  current: Date;
  completed: Set<string>;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onSelectTask: (task: Task) => void;
  onAddOnDay: (date: Date) => void;
}

export function WeekView({
  tasks,
  current,
  completed,
  onPrev,
  onNext,
  onToday,
  onSelectTask,
  onAddOnDay,
}: WeekViewProps) {
  const days = getWeekDays(current);
  const today = new Date();

  return (
    <div className="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-bg-subtle">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="icon" onClick={onPrev} aria-label="Tuần trước">
            <ChevronLeft size={16} />
          </Button>
          <Button variant="secondary" size="sm" onClick={onToday}>
            Hôm nay
          </Button>
          <Button variant="secondary" size="icon" onClick={onNext} aria-label="Tuần sau">
            <ChevronRight size={16} />
          </Button>
          <h3 className="text-md font-bold text-text ml-2">
            {formatMonthRange(days[0], days[6])}
          </h3>
        </div>
        <span className="text-xs text-text-muted">
          {tasks.length} sự kiện trong tuần
        </span>
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 divide-x divide-border min-h-[500px]">
        {days.map((day) => {
          const dayTasks = tasks
            .filter((t) => isSameDay(parseDate(t.dueDate), day))
            .sort((a, b) => (a.dueTime || "00:00").localeCompare(b.dueTime || "00:00"));
          const isToday = isSameDay(day, today);
          const isWeekend = day.getDay() === 0 || day.getDay() === 6;

          return (
            <div key={day.toISOString()} className={cn(isWeekend && "bg-bg-subtle/40")}>
              {/* Day header */}
              <div
                className={cn(
                  "px-3 py-3 border-b border-border text-center",
                  isToday && "bg-primary-50"
                )}
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                  {VN_DAY_SHORT[day.getDay()]}
                </div>
                <div
                  className={cn(
                    "text-2xl font-bold mt-0.5 leading-none",
                    isToday ? "text-primary-700" : "text-text"
                  )}
                >
                  {day.getDate()}
                </div>
                {isToday && (
                  <div className="text-[10px] text-primary-700 font-semibold mt-0.5">
                    Hôm nay
                  </div>
                )}
                {dayTasks.length > 0 && !isToday && (
                  <div className="text-[10px] text-text-muted mt-0.5">
                    {dayTasks.length} việc
                  </div>
                )}
              </div>

              {/* Task cards stacked */}
              <div className="p-2 space-y-1.5">
                {dayTasks.length === 0 ? (
                  <button
                    onClick={() => onAddOnDay(day)}
                    className="w-full text-xs text-text-muted text-center py-3 rounded border border-dashed border-border hover:border-primary-300 hover:bg-primary-50/30 hover:text-primary-700 transition-colors"
                  >
                    + Thêm
                  </button>
                ) : (
                  <>
                    {dayTasks.map((task) => (
                      <TaskMiniCard
                        key={task.id}
                        task={task}
                        done={completed.has(task.id) || task.status === "done"}
                        onClick={() => onSelectTask(task)}
                      />
                    ))}
                    <button
                      onClick={() => onAddOnDay(day)}
                      className="w-full text-[11px] text-text-muted text-center py-1.5 rounded hover:bg-surface-2 hover:text-primary-700 transition-colors"
                    >
                      + Thêm
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TaskMiniCard({
  task,
  done,
  onClick,
}: {
  task: Task;
  done: boolean;
  onClick: () => void;
}) {
  const typeCfg = task.type ? TYPE_CONFIG[task.type] : null;
  const accent = typeCfg?.color ?? "#16A34A";
  const Icon = typeCfg?.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left rounded-md border-l-[3px] bg-surface border border-border px-2 py-1.5 hover:shadow-md hover:border-border-strong transition-all duration-150 group",
        done && "opacity-50"
      )}
      style={{ borderLeftColor: accent }}
    >
      {/* Time */}
      {task.dueTime && (
        <div className="flex items-center gap-1 text-[10px] font-bold text-text-muted mb-0.5">
          <Clock size={9} />
          {task.dueTime}
          {task.endTime && ` – ${task.endTime}`}
        </div>
      )}

      {/* Type + Title */}
      <div className="flex items-start gap-1">
        {Icon && (
          <Icon
            size={11}
            className="mt-0.5 flex-shrink-0"
            style={{ color: accent }}
          />
        )}
        <div
          className={cn(
            "text-[11px] font-semibold text-text leading-snug line-clamp-2 flex-1",
            done && "line-through"
          )}
        >
          {task.title}
        </div>
      </div>

      {/* Location for site-visit/meeting */}
      {task.location && (
        <div className="flex items-start gap-1 mt-1 text-[10px] text-text-muted">
          <MapPin size={9} className="mt-0.5 flex-shrink-0" />
          <span className="line-clamp-1">{task.location}</span>
        </div>
      )}

      {/* Progress */}
      {task.progress !== undefined && task.progress > 0 && task.status !== "done" && (
        <div className="mt-1.5 flex items-center gap-1">
          <ProgressBar
            value={task.progress}
            status={task.status}
            className="flex-1 !h-1"
          />
          <span className="num text-[9px] font-bold text-text-muted">
            {task.progress}%
          </span>
        </div>
      )}
    </button>
  );
}

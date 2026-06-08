"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckSquare,
  Square,
  Clock,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TASKS, type Task } from "@/lib/mock-data";

const PRIORITY_COLOR: Record<Task["priority"], string> = {
  high: "bg-danger",
  medium: "bg-warning",
  low: "bg-info",
};

const PRIORITY_LABEL: Record<Task["priority"], string> = {
  high: "Cao",
  medium: "TB",
  low: "Thấp",
};

export function TodayFocus() {
  // Tasks hôm nay + quá hạn (todo/doing only)
  const todayStr = new Date().toISOString().split("T")[0];
  const focusTasks = TASKS.filter(
    (t) => t.status !== "done" && t.dueDate <= todayStr
  ).sort((a, b) => {
    if (a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });

  const [completed, setCompleted] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setCompleted((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const overdue = focusTasks.filter((t) => t.dueDate < todayStr).length;
  const todayCount = focusTasks.filter((t) => t.dueDate === todayStr).length;

  return (
    <div className="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      {/* Header gradient */}
      <div
        className="px-5 py-4 border-b border-border"
        style={{
          background:
            "linear-gradient(135deg, #FEF3C7 0%, #FECACA 100%)",
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <CheckSquare size={18} className="text-amber-700" />
              <h3 className="text-md font-bold text-amber-900">
                Tập trung hôm nay
              </h3>
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs">
              {overdue > 0 && (
                <span className="flex items-center gap-1 text-red-700 font-semibold">
                  <AlertCircle size={11} />
                  {overdue} quá hạn
                </span>
              )}
              <span className="flex items-center gap-1 text-amber-800">
                <Clock size={11} />
                {todayCount} hôm nay
              </span>
            </div>
          </div>
          <Link
            href="/kinh-doanh/tasks"
            className="text-xs font-semibold text-amber-800 hover:text-amber-900 hover:underline flex items-center gap-1"
          >
            Tất cả <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Task list */}
      <div className="divide-y divide-border max-h-[340px] overflow-y-auto">
        {focusTasks.length === 0 ? (
          <div className="text-center py-8 text-sm text-text-muted">
            🎉 Hôm nay không còn việc gì! Nghỉ ngơi đi.
          </div>
        ) : (
          focusTasks.slice(0, 6).map((task) => {
            const done = completed.has(task.id);
            const isOverdue = task.dueDate < todayStr;
            return (
              <div
                key={task.id}
                className={cn(
                  "flex items-start gap-3 px-4 py-3 hover:bg-surface-2 transition-colors duration-150 cursor-pointer group",
                  done && "opacity-50"
                )}
                onClick={() => toggle(task.id)}
              >
                {/* Checkbox */}
                <button
                  className="mt-0.5 flex-shrink-0 transition-transform duration-150 active:scale-90"
                  aria-label={done ? "Đánh dấu chưa xong" : "Đánh dấu xong"}
                >
                  {done ? (
                    <div className="w-4 h-4 rounded bg-primary-600 grid place-items-center">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12L10 17L20 7"
                          stroke="white"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  ) : (
                    <Square
                      size={16}
                      className="text-text-muted group-hover:text-primary-600 transition-colors"
                    />
                  )}
                </button>

                {/* Priority dot */}
                <div
                  className={cn(
                    "w-1.5 mt-2 rounded-full self-stretch flex-shrink-0",
                    PRIORITY_COLOR[task.priority]
                  )}
                  aria-label={`Ưu tiên ${PRIORITY_LABEL[task.priority]}`}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div
                    className={cn(
                      "text-sm font-medium text-text leading-snug",
                      done && "line-through"
                    )}
                  >
                    {task.title}
                  </div>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {task.linkedTo && (
                      <span className="mono text-[10px] text-primary-700 bg-primary-50 px-1.5 py-0.5 rounded">
                        {task.linkedTo.code}
                      </span>
                    )}
                    {isOverdue ? (
                      <span className="text-[11px] font-semibold text-danger flex items-center gap-1">
                        <AlertCircle size={10} />
                        Quá hạn
                      </span>
                    ) : (
                      <span className="text-[11px] text-text-muted">
                        Hôm nay
                      </span>
                    )}
                    <span className="text-[11px] text-text-muted">
                      • {task.assignee.split(" ").slice(-1)[0]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 bg-bg-subtle border-t border-border flex items-center justify-between">
        <span className="text-xs text-text-muted">
          {completed.size} / {focusTasks.length} hoàn thành
        </span>
        <Link
          href="/kinh-doanh/tasks"
          className="text-xs font-semibold text-primary-700 hover:underline"
        >
          + Thêm việc
        </Link>
      </div>
    </div>
  );
}

"use client";

import { Calendar, Clock, MapPin, AlertCircle, MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { type Task } from "@/lib/mock-data";
import { formatDate, formatRelative } from "@/lib/format";
import { dateString } from "@/lib/calendar-utils";
import {
  PRIORITY_CONFIG,
  ProgressBar,
  StatusPill,
  TypePill,
  TYPE_CONFIG,
  formatTimeRange,
} from "../task-helpers";

interface ListViewProps {
  tasks: Task[];
  completed: Set<string>;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const LINK_TYPE_LABEL: Record<string, string> = {
  customer: "KH",
  lead: "Cơ hội",
  quotation: "Báo giá",
};

export function ListView({ tasks, completed, onToggleComplete, onEdit }: ListViewProps) {
  const todayStr = dateString(new Date());

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 px-6">
        <div className="text-5xl mb-3">📋</div>
        <h3 className="text-lg font-semibold text-text mb-1">Không có việc nào</h3>
        <p className="text-sm text-text-muted">
          Thử đổi bộ lọc hoặc bấm "+ Thêm việc" để tạo mới.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border">
      {tasks.map((task) => (
        <TaskRow
          key={task.id}
          task={task}
          done={completed.has(task.id) || task.status === "done"}
          onToggle={() => onToggleComplete(task.id)}
          onEdit={() => onEdit(task)}
          todayStr={todayStr}
        />
      ))}
    </div>
  );
}

function TaskRow({
  task,
  done,
  onToggle,
  onEdit,
  todayStr,
}: {
  task: Task;
  done: boolean;
  onToggle: () => void;
  onEdit: () => void;
  todayStr: string;
}) {
  const isOverdue = task.dueDate < todayStr && !done;
  const isToday = task.dueDate === todayStr;
  const cfg = PRIORITY_CONFIG[task.priority];
  const typeCfg = task.type ? TYPE_CONFIG[task.type] : null;

  return (
    <div
      className={cn(
        "flex items-start gap-3 px-5 py-4 hover:bg-surface-2 transition-colors duration-150 group",
        done && "opacity-60"
      )}
    >
      {/* Checkbox */}
      <button
        onClick={onToggle}
        className="mt-0.5 flex-shrink-0 transition-transform duration-150 active:scale-90"
        aria-label={done ? "Đánh dấu chưa xong" : "Đánh dấu xong"}
      >
        {done ? (
          <div className="w-5 h-5 rounded bg-primary-600 grid place-items-center shadow-sm">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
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
          <div className="w-5 h-5 rounded border-2 border-border-strong group-hover:border-primary-600 transition-colors" />
        )}
      </button>

      {/* Priority bar */}
      <div
        className={cn(
          "w-1.5 self-stretch rounded-full mt-1 mb-1 flex-shrink-0",
          cfg.dot
        )}
      />

      {/* Content */}
      <div className="flex-1 min-w-0 cursor-pointer" onClick={onEdit}>
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            {typeCfg && <TypePill type={task.type} />}
            <h4
              className={cn(
                "text-md font-semibold text-text leading-snug",
                done && "line-through text-text-muted"
              )}
            >
              {task.title}
            </h4>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-surface-3 rounded text-text-muted flex-shrink-0"
            aria-label="Tùy chọn"
          >
            <MoreHorizontal size={16} />
          </button>
        </div>

        {task.description && (
          <p className="text-sm text-text-muted mb-2 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Progress bar — nếu doing/review */}
        {task.progress !== undefined &&
          task.progress > 0 &&
          task.status !== "done" && (
            <div className="flex items-center gap-2 mb-2">
              <ProgressBar
                value={task.progress}
                status={task.status}
                className="flex-1 max-w-[200px]"
              />
              <span className="num text-xs font-semibold text-text-secondary">
                {task.progress}%
              </span>
            </div>
          )}

        <div className="flex items-center gap-2 flex-wrap">
          <StatusPill status={task.status} />

          <span
            className={cn(
              "inline-flex items-center gap-1 px-2 h-5 rounded text-[11px] font-semibold",
              cfg.bg,
              cfg.color
            )}
          >
            <span className={cn("w-1 h-1 rounded-full", cfg.dot)} />
            {cfg.label}
          </span>

          {task.linkedTo && (
            <span className="inline-flex items-center gap-1 px-2 h-5 rounded text-[11px] font-medium bg-primary-50 text-primary-700">
              <span className="opacity-70">{LINK_TYPE_LABEL[task.linkedTo.type]}:</span>
              <span className="mono">{task.linkedTo.code}</span>
            </span>
          )}

          {task.location && (
            <span className="inline-flex items-center gap-1 text-[11px] text-text-muted truncate max-w-[200px]">
              <MapPin size={10} />
              {task.location}
            </span>
          )}

          {task.tags?.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-1.5 h-5 rounded text-[10px] font-medium bg-surface-2 text-text-muted"
            >
              #{tag}
            </span>
          ))}

          {/* Date + time */}
          <span
            className={cn(
              "inline-flex items-center gap-1 text-[11px] font-medium ml-auto",
              isOverdue
                ? "text-danger"
                : isToday
                ? "text-warning"
                : "text-text-muted"
            )}
          >
            {isOverdue ? <AlertCircle size={11} /> : <Calendar size={11} />}
            {isOverdue
              ? `Quá hạn ${formatRelative(task.dueDate)}`
              : isToday
              ? "Hôm nay"
              : formatDate(task.dueDate)}
            {task.dueTime && (
              <>
                <Clock size={10} className="ml-1" />
                {formatTimeRange(task.dueTime, task.endTime)}
              </>
            )}
          </span>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <Avatar name={task.assignee} size="sm" />
            <span className="text-xs text-text-secondary">
              {task.assignee.split(" ").slice(-1)[0]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

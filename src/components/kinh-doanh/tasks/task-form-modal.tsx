"use client";

import { useState, useEffect } from "react";
import { X, Calendar, Clock, MapPin, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  type Task,
  type TaskPriority,
  type TaskStatus,
  type TaskType,
} from "@/lib/mock-data";
import {
  TYPE_CONFIG,
  STATUS_CONFIG,
  PRIORITY_CONFIG,
} from "./task-helpers";
import { dateString } from "@/lib/calendar-utils";

interface TaskFormModalProps {
  open: boolean;
  initial?: Partial<Task>;
  onClose: () => void;
  onSave: (task: Task) => void;
}

export function TaskFormModal({ open, initial, onClose, onSave }: TaskFormModalProps) {
  const [form, setForm] = useState<Partial<Task>>({});

  // Reset form when modal opens with new initial values
  useEffect(() => {
    if (open) {
      setForm({
        title: "",
        description: "",
        type: "task",
        dueDate: dateString(new Date()),
        dueTime: "",
        endTime: "",
        location: "",
        priority: "medium",
        status: "todo",
        progress: 0,
        assignee: "Võ Tấn Phú",
        tags: [],
        ...initial,
      });
    }
  }, [open, initial]);

  if (!open) return null;

  function set<K extends keyof Task>(key: K, value: Task[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title?.trim() || !form.dueDate) return;
    const task: Task = {
      id: form.id ?? `task-${Date.now()}`,
      title: form.title.trim(),
      description: form.description || undefined,
      type: form.type,
      dueDate: form.dueDate,
      dueTime: form.dueTime || undefined,
      endTime: form.endTime || undefined,
      location: form.location || undefined,
      priority: form.priority ?? "medium",
      status: form.status ?? "todo",
      progress: form.progress ?? 0,
      assignee: form.assignee ?? "Võ Tấn Phú",
      linkedTo: form.linkedTo,
      tags: form.tags,
      createdAt: form.createdAt ?? dateString(new Date()),
      completedAt: form.status === "done" ? dateString(new Date()) : undefined,
    };
    onSave(task);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-surface rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-bold text-text">
              {initial?.id ? "Chỉnh sửa việc" : "Thêm việc mới"}
            </h2>
            <p className="text-xs text-text-muted mt-0.5">
              Lập lịch họp, gọi điện, khảo sát, deadline với thời gian chi tiết
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
            aria-label="Đóng"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Title */}
          <div>
            <Label htmlFor="title" required>
              Tiêu đề
            </Label>
            <Input
              id="title"
              value={form.title || ""}
              onChange={(e) => set("title", e.target.value)}
              placeholder="VD: Gặp khách hàng Vietcombank đàm phán giá"
              autoFocus
              required
            />
          </div>

          {/* Type pills */}
          <div>
            <Label>Loại</Label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(TYPE_CONFIG) as TaskType[]).map((t) => {
                const cfg = TYPE_CONFIG[t];
                const Icon = cfg.icon;
                const active = form.type === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => set("type", t)}
                    className={cn(
                      "inline-flex items-center gap-2 px-3 h-9 rounded-lg border text-sm font-medium transition-all",
                      active
                        ? "border-primary-300 shadow-sm"
                        : "border-border bg-surface text-text-secondary hover:bg-surface-2"
                    )}
                    style={
                      active
                        ? { background: `${cfg.color}15`, color: cfg.color }
                        : undefined
                    }
                  >
                    <Icon size={14} />
                    {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date + Time row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <Label htmlFor="dueDate" required>
                <Calendar size={12} className="inline -mt-0.5 mr-1" />
                Ngày
              </Label>
              <Input
                id="dueDate"
                type="date"
                value={form.dueDate || ""}
                onChange={(e) => set("dueDate", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="dueTime">
                <Clock size={12} className="inline -mt-0.5 mr-1" />
                Giờ bắt đầu
              </Label>
              <Input
                id="dueTime"
                type="time"
                value={form.dueTime || ""}
                onChange={(e) => set("dueTime", e.target.value)}
                placeholder="14:50"
              />
            </div>
            <div>
              <Label htmlFor="endTime">
                <Clock size={12} className="inline -mt-0.5 mr-1" />
                Giờ kết thúc
              </Label>
              <Input
                id="endTime"
                type="time"
                value={form.endTime || ""}
                onChange={(e) => set("endTime", e.target.value)}
                disabled={!form.dueTime}
              />
            </div>
          </div>

          {/* Location */}
          {(form.type === "meeting" || form.type === "site-visit") && (
            <div>
              <Label htmlFor="location">
                <MapPin size={12} className="inline -mt-0.5 mr-1" />
                Địa điểm
              </Label>
              <Input
                id="location"
                value={form.location || ""}
                onChange={(e) => set("location", e.target.value)}
                placeholder="VD: Tầng 12, Vietcombank Tower, Q.1"
              />
            </div>
          )}

          {/* Priority + Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label>Mức ưu tiên</Label>
              <div className="flex gap-2">
                {(Object.keys(PRIORITY_CONFIG) as TaskPriority[]).map((p) => {
                  const cfg = PRIORITY_CONFIG[p];
                  const active = form.priority === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => set("priority", p)}
                      className={cn(
                        "flex-1 inline-flex items-center justify-center gap-1.5 px-3 h-9 rounded-lg border text-sm font-medium transition-all",
                        active
                          ? `${cfg.bg} ${cfg.color} border-current`
                          : "border-border bg-surface text-text-secondary hover:bg-surface-2"
                      )}
                    >
                      <span className={cn("w-1.5 h-1.5 rounded-full", cfg.dot)} />
                      {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <Label>Trạng thái</Label>
              <select
                value={form.status || "todo"}
                onChange={(e) => set("status", e.target.value as TaskStatus)}
                className="w-full h-9 px-3 bg-surface border border-border-strong rounded text-md text-text focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
              >
                {(Object.keys(STATUS_CONFIG) as TaskStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {STATUS_CONFIG[s].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Progress slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <Label className="!mb-0">Tiến độ</Label>
              <span className="num text-sm font-bold text-primary-700">
                {form.progress ?? 0}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={form.progress ?? 0}
              onChange={(e) => set("progress", Number(e.target.value))}
              className="w-full h-2 bg-surface-3 rounded-full appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-[10px] text-text-muted mt-1">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="desc">Mô tả</Label>
            <textarea
              id="desc"
              value={form.description || ""}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Ghi chú thêm: nội dung họp, hồ sơ cần mang, người tham dự…"
              rows={3}
              className="w-full px-3 py-2 bg-surface border border-border-strong rounded text-md text-text placeholder:text-text-muted resize-none focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
            />
          </div>

          {/* Tags */}
          <div>
            <Label>
              <Tag size={12} className="inline -mt-0.5 mr-1" />
              Tags (cách nhau bởi dấu phẩy)
            </Label>
            <Input
              value={(form.tags || []).join(", ")}
              onChange={(e) =>
                set(
                  "tags",
                  e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean)
                )
              }
              placeholder="VD: meeting, negotiation, vip"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border bg-bg-subtle">
          <Button variant="secondary" onClick={onClose}>
            Hủy
          </Button>
          <Button onClick={handleSubmit} disabled={!form.title?.trim() || !form.dueDate}>
            {initial?.id ? "Lưu thay đổi" : "Tạo việc"}
          </Button>
        </div>
      </div>
    </div>
  );
}

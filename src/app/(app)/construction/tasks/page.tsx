"use client";

import { useState, useMemo } from "react";
import {
  CheckSquare,
  Plus,
  Search,
  AlertCircle,
  Calendar,
  Clock,
  CheckCircle2,
  Filter,
  Inbox,
  LayoutList,
  CalendarDays,
  CalendarRange,
  CalendarClock,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ModuleHero } from "@/components/ui/module-hero";
import { cn } from "@/lib/utils";
import { CONSTRUCTION_TASKS, type Task } from "@/lib/mock-data";
import { addDays, addMonths, addYears, dateString } from "@/lib/calendar-utils";
import { TaskFormModal } from "@/components/kinh-doanh/tasks/task-form-modal";
import { ListView } from "@/components/kinh-doanh/tasks/views/list-view";
import { WeekView } from "@/components/kinh-doanh/tasks/views/week-view";
import { MonthView } from "@/components/kinh-doanh/tasks/views/month-view";
import { YearView } from "@/components/kinh-doanh/tasks/views/year-view";
import { TYPE_CONFIG } from "@/components/kinh-doanh/tasks/task-helpers";

type ViewMode = "list" | "week" | "month" | "year";
type ListFilter = "today" | "week" | "overdue" | "all" | "done" | "incident";

const VIEW_MODES: { id: ViewMode; label: string; icon: LucideIcon }[] = [
  { id: "list", label: "Danh sách", icon: LayoutList },
  { id: "week", label: "Tuần", icon: CalendarDays },
  { id: "month", label: "Tháng", icon: CalendarRange },
  { id: "year", label: "Năm", icon: CalendarClock },
];

const LIST_FILTERS: { id: ListFilter; label: string; icon: LucideIcon; color?: string }[] = [
  { id: "today", label: "Hôm nay", icon: Clock },
  { id: "week", label: "Tuần này", icon: Calendar },
  { id: "overdue", label: "Quá hạn", icon: AlertCircle, color: "#DC2626" },
  { id: "incident", label: "Sự cố", icon: AlertCircle, color: "#DC2626" },
  { id: "all", label: "Tất cả", icon: Inbox },
  { id: "done", label: "Đã xong", icon: CheckCircle2 },
];

export default function ConstructionTasksPage() {
  const [localTasks, setLocalTasks] = useState<Task[]>(CONSTRUCTION_TASKS);
  const [completed, setCompleted] = useState<Set<string>>(
    new Set(CONSTRUCTION_TASKS.filter((t) => t.status === "done").map((t) => t.id))
  );

  const [view, setView] = useState<ViewMode>("week");
  const [current, setCurrent] = useState<Date>(new Date());
  const [listFilter, setListFilter] = useState<ListFilter>("today");
  const [search, setSearch] = useState("");
  const [quickAdd, setQuickAdd] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitial, setModalInitial] = useState<Partial<Task> | undefined>();

  const todayStr = dateString(new Date());
  const weekEnd = dateString(addDays(new Date(), 7));

  const stats = useMemo(() => {
    const today = localTasks.filter(
      (t) => t.dueDate === todayStr && !completed.has(t.id)
    ).length;
    const overdue = localTasks.filter(
      (t) => t.dueDate < todayStr && !completed.has(t.id)
    ).length;
    const week = localTasks.filter(
      (t) => t.dueDate >= todayStr && t.dueDate <= weekEnd && !completed.has(t.id)
    ).length;
    const incident = localTasks.filter(
      (t) => t.type === "incident" && !completed.has(t.id)
    ).length;
    const installation = localTasks.filter(
      (t) =>
        (t.type === "installation" || t.type === "tc") &&
        t.dueDate === todayStr &&
        !completed.has(t.id)
    ).length;
    const handover = localTasks.filter(
      (t) =>
        t.type === "handover" &&
        t.dueDate >= todayStr &&
        t.dueDate <= weekEnd &&
        !completed.has(t.id)
    ).length;
    const done = completed.size;
    return { today, overdue, week, incident, installation, handover, done };
  }, [localTasks, completed, todayStr, weekEnd]);

  const filteredForList = useMemo(() => {
    let list = localTasks;
    if (listFilter === "today")
      list = list.filter((t) => t.dueDate === todayStr && !completed.has(t.id));
    else if (listFilter === "overdue")
      list = list.filter((t) => t.dueDate < todayStr && !completed.has(t.id));
    else if (listFilter === "week")
      list = list.filter(
        (t) => t.dueDate >= todayStr && t.dueDate <= weekEnd && !completed.has(t.id)
      );
    else if (listFilter === "incident")
      list = list.filter((t) => t.type === "incident" && !completed.has(t.id));
    else if (listFilter === "done") list = list.filter((t) => completed.has(t.id));
    else list = list.filter((t) => !completed.has(t.id));

    if (search) {
      const s = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(s) ||
          t.linkedTo?.label.toLowerCase().includes(s) ||
          t.assignee.toLowerCase().includes(s) ||
          t.location?.toLowerCase().includes(s)
      );
    }

    return list.sort((a, b) => {
      if (a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
      const ta = a.dueTime || "00:00";
      const tb = b.dueTime || "00:00";
      if (ta !== tb) return ta < tb ? -1 : 1;
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.priority] - order[b.priority];
    });
  }, [localTasks, completed, listFilter, search, todayStr, weekEnd]);

  function toggleComplete(id: string) {
    setCompleted((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleQuickAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!quickAdd.trim()) return;
    const newTask: Task = {
      id: `ct-new-${Date.now()}`,
      title: quickAdd.trim(),
      type: "installation",
      dueDate: todayStr,
      priority: "medium",
      status: "todo",
      progress: 0,
      assignee: "Đặng Quốc Hùng",
      createdAt: todayStr,
    };
    setLocalTasks([newTask, ...localTasks]);
    setQuickAdd("");
  }

  function openCreateModal(presetDate?: Date) {
    setModalInitial({
      type: "installation",
      dueDate: presetDate ? dateString(presetDate) : todayStr,
    });
    setModalOpen(true);
  }

  function openEditModal(task: Task) {
    setModalInitial(task);
    setModalOpen(true);
  }

  function handleSave(task: Task) {
    setLocalTasks((prev) => {
      const idx = prev.findIndex((t) => t.id === task.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = task;
        return next;
      }
      return [task, ...prev];
    });
    if (task.status === "done") {
      setCompleted((prev) => new Set(prev).add(task.id));
    }
  }

  function navigate(direction: "prev" | "next" | "today") {
    if (direction === "today") {
      setCurrent(new Date());
      return;
    }
    const sign = direction === "prev" ? -1 : 1;
    if (view === "week") setCurrent((d) => addDays(d, 7 * sign));
    else if (view === "month") setCurrent((d) => addMonths(d, sign));
    else if (view === "year") setCurrent((d) => addYears(d, sign));
  }

  return (
    <div>
      <ModuleHero
        title="Việc cần làm — Công trường"
        description="Quản lý đầu việc thi công, T&C, nghiệm thu, sự cố, vật tư cho 4 dự án đang chạy. Theo dõi tiến độ realtime — gắn với dự án + công trường."
        icon={CheckSquare}
        gradient={{ from: "#FB923C", to: "#C2410C" }}
        tint="#F97316"
        actions={
          <>
            <Button variant="secondary">
              <Wrench size={16} />
              Phân công nhân lực
            </Button>
            <Button onClick={() => openCreateModal()}>
              <Plus size={16} />
              Thêm việc
            </Button>
          </>
        }
      />

      {/* ============= STATS — 6 tiles ============= */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <StatTile
          label="Hôm nay"
          value={stats.today}
          icon={Clock}
          gradient={{ from: "#F59E0B", to: "#B45309" }}
          active={view === "list" && listFilter === "today"}
          onClick={() => {
            setView("list");
            setListFilter("today");
          }}
        />
        <StatTile
          label="Quá hạn"
          value={stats.overdue}
          icon={AlertCircle}
          gradient={{ from: "#EF4444", to: "#B91C1C" }}
          active={view === "list" && listFilter === "overdue"}
          onClick={() => {
            setView("list");
            setListFilter("overdue");
          }}
          alert={stats.overdue > 0}
        />
        <StatTile
          label="Sự cố"
          value={stats.incident}
          icon={AlertCircle}
          gradient={{ from: "#F87171", to: "#DC2626" }}
          active={view === "list" && listFilter === "incident"}
          onClick={() => {
            setView("list");
            setListFilter("incident");
          }}
          alert={stats.incident > 0}
        />
        <StatTile
          label="Thi công + T&C"
          value={stats.installation}
          icon={Wrench}
          gradient={{ from: "#FB923C", to: "#C2410C" }}
        />
        <StatTile
          label="Nghiệm thu tuần"
          value={stats.handover}
          icon={CheckSquare}
          gradient={{ from: "#FCD34D", to: "#D97706" }}
        />
        <StatTile
          label="Đã xong"
          value={stats.done}
          icon={CheckCircle2}
          gradient={{ from: "#16A34A", to: "#15803D" }}
          active={view === "list" && listFilter === "done"}
          onClick={() => {
            setView("list");
            setListFilter("done");
          }}
        />
      </div>

      {/* ============= QUICK ADD ============= */}
      <form onSubmit={handleQuickAdd} className="mb-6">
        <div className="relative">
          <Wrench
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-warning"
          />
          <Input
            value={quickAdd}
            onChange={(e) => setQuickAdd(e.target.value)}
            placeholder="Thêm nhanh việc thi công — Enter để lưu (vd: 'Lắp van điều khiển tầng 8 — Vietcombank')"
            className="!h-12 pl-12 pr-32 text-md font-medium border-border-strong bg-surface shadow-sm focus:shadow-md transition-shadow"
          />
          {quickAdd && (
            <Button
              type="submit"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2"
            >
              Thêm việc
            </Button>
          )}
        </div>
      </form>

      {/* ============= VIEW SWITCHER + SEARCH ============= */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="flex bg-surface border border-border rounded-lg p-1">
          {VIEW_MODES.map((m) => {
            const Icon = m.icon;
            const isActive = view === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setView(m.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 h-8 rounded text-sm font-medium whitespace-nowrap transition-all",
                  isActive
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-text-secondary hover:bg-surface-2 hover:text-text"
                )}
              >
                <Icon size={14} />
                {m.label}
              </button>
            );
          })}
        </div>

        {view === "list" && (
          <div className="flex bg-surface border border-border rounded-lg p-1 overflow-x-auto">
            {LIST_FILTERS.map((f) => {
              const Icon = f.icon;
              const isActive = listFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setListFilter(f.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 h-8 rounded text-sm font-medium whitespace-nowrap transition-all",
                    isActive
                      ? "bg-primary-100 text-primary-700"
                      : "text-text-secondary hover:bg-surface-2"
                  )}
                  style={
                    isActive && f.color
                      ? { background: `${f.color}15`, color: f.color }
                      : undefined
                  }
                >
                  <Icon size={13} />
                  {f.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            size={16}
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm việc, dự án, công trường, người phụ trách..."
            className="pl-9"
          />
        </div>

        <Button variant="ghost" size="md">
          <Filter size={16} />
          Lọc
        </Button>
      </div>

      {/* ============= MAIN VIEW ============= */}
      {view === "list" && (
        <Card className="overflow-hidden">
          <ListView
            tasks={filteredForList}
            completed={completed}
            onToggleComplete={toggleComplete}
            onEdit={openEditModal}
          />
        </Card>
      )}

      {view === "week" && (
        <WeekView
          tasks={localTasks}
          current={current}
          completed={completed}
          onPrev={() => navigate("prev")}
          onNext={() => navigate("next")}
          onToday={() => navigate("today")}
          onSelectTask={openEditModal}
          onAddOnDay={(d) => openCreateModal(d)}
        />
      )}

      {view === "month" && (
        <MonthView
          tasks={localTasks}
          current={current}
          onPrev={() => navigate("prev")}
          onNext={() => navigate("next")}
          onToday={() => navigate("today")}
          onSelectTask={openEditModal}
          onAddOnDay={(d) => openCreateModal(d)}
        />
      )}

      {view === "year" && (
        <YearView
          tasks={localTasks}
          current={current}
          onPrev={() => navigate("prev")}
          onNext={() => navigate("next")}
          onToday={() => navigate("today")}
          onSelectMonth={(d) => {
            setCurrent(d);
            setView("month");
          }}
        />
      )}

      {/* ============= LEGEND — Construction-specific types ============= */}
      {(view === "week" || view === "month" || view === "year") && (
        <div className="mt-4 flex flex-wrap items-center gap-3 px-4 py-3 bg-surface border border-border rounded-lg text-xs">
          <span className="font-bold text-text-secondary uppercase tracking-wider">
            Loại sự kiện công trường:
          </span>
          {(["installation", "tc", "handover", "site-visit", "meeting", "report", "incident", "material"] as const).map(
            (t) => {
              const cfg = TYPE_CONFIG[t];
              const Icon = cfg.icon;
              return (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5"
                >
                  <span
                    className="w-5 h-5 rounded grid place-items-center text-white"
                    style={{ background: cfg.color }}
                  >
                    <Icon size={11} />
                  </span>
                  <span className="text-text-secondary">{cfg.label}</span>
                </span>
              );
            }
          )}
        </div>
      )}

      <TaskFormModal
        open={modalOpen}
        initial={modalInitial}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}

function StatTile({
  label,
  value,
  icon: Icon,
  gradient,
  active,
  alert,
  onClick,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  gradient: { from: string; to: string };
  active?: boolean;
  alert?: boolean;
  onClick?: () => void;
}) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-xl text-left p-3 border transition-all duration-200 ease-out-snap group",
        active
          ? "border-primary-300 shadow-md ring-2 ring-primary-100"
          : "border-border bg-surface",
        onClick && "hover:shadow-md hover:-translate-y-0.5"
      )}
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${gradient.from}10, ${gradient.to}05)`,
            }
          : undefined
      }
    >
      <div className="flex items-center gap-2.5">
        <div
          className={cn(
            "w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0 transition-transform duration-200",
            active ? "scale-110" : "group-hover:scale-105",
            alert && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
            boxShadow: `0 4px 12px -2px ${gradient.from}50`,
          }}
        >
          <Icon size={16} strokeWidth={2.2} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[9px] uppercase font-bold tracking-[0.1em] text-text-muted leading-tight">
            {label}
          </div>
          <div className="num text-xl font-bold text-text leading-tight tracking-tight">
            {value}
          </div>
        </div>
      </div>
    </Comp>
  );
}

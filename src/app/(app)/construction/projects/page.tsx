"use client";

import { useState, useMemo } from "react";
import {
  Building2,
  Plus,
  Search,
  Filter,
  MapPin,
  User,
  Calendar,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { ModuleHero } from "@/components/ui/module-hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { CONSTRUCTION_PROJECTS, type ConstructionProject } from "@/lib/mock-data";
import { formatDate, formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_FILTERS: {
  id: ConstructionProject["status"] | "all";
  label: string;
  color: string;
}[] = [
  { id: "all", label: "Tất cả", color: "#64748B" },
  { id: "bidding", label: "Đấu thầu", color: "#A855F7" },
  { id: "construction", label: "Đang TC", color: "#F97316" },
  { id: "tc", label: "T&C", color: "#22C55E" },
  { id: "maintenance", label: "Bảo trì", color: "#0EA5E9" },
  { id: "done", label: "Đã xong", color: "#94A3B8" },
];

const TYPE_LABEL: Record<ConstructionProject["type"], string> = {
  tower: "Tòa cao tầng",
  office: "Văn phòng",
  factory: "Nhà máy",
  hotel: "Khách sạn",
  retail: "Bán lẻ",
};

export default function ProjectsListPage() {
  const [filter, setFilter] = useState<typeof STATUS_FILTERS[number]["id"]>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return CONSTRUCTION_PROJECTS.filter((p) => {
      if (filter !== "all" && p.status !== filter) return false;
      if (
        search &&
        !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.customer.toLowerCase().includes(search.toLowerCase()) &&
        !p.code.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      return true;
    });
  }, [filter, search]);

  return (
    <div>
      <ModuleHero
        title="Danh sách dự án"
        description="Quản lý toàn bộ dự án thi công — từ đấu thầu đến bàn giao và bảo trì."
        icon={Building2}
        gradient={{ from: "#FB923C", to: "#C2410C" }}
        tint="#F97316"
        actions={
          <Button>
            <Plus size={16} />
            Tạo dự án mới
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <div className="flex bg-surface border border-border rounded-lg p-1 overflow-x-auto">
          {STATUS_FILTERS.map((f) => {
            const isActive = filter === f.id;
            const count =
              f.id === "all"
                ? CONSTRUCTION_PROJECTS.length
                : CONSTRUCTION_PROJECTS.filter((p) => p.status === f.id).length;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-3 h-8 rounded text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5",
                  isActive
                    ? "text-white shadow-sm"
                    : "text-text-secondary hover:bg-surface-2 hover:text-text"
                )}
                style={
                  isActive
                    ? {
                        background: `linear-gradient(135deg, ${f.color}, ${f.color}DD)`,
                      }
                    : undefined
                }
              >
                {f.label}
                <span
                  className={cn(
                    "text-[10px] num font-bold px-1.5 rounded-full",
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-surface-2 text-text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            size={16}
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm dự án theo tên, mã, khách hàng..."
            className="pl-9"
          />
        </div>
        <Button variant="ghost" size="md">
          <Filter size={16} />
          Lọc nâng cao
        </Button>
      </div>

      {/* Results count */}
      <div className="text-sm text-text-muted mb-3">
        Tìm thấy <strong className="text-text">{filtered.length}</strong> dự án
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project: p }: { project: ConstructionProject }) {
  const isOverBudget = p.cost > p.value * 0.95 && p.cost > 0;
  const statusColors: Record<ConstructionProject["status"], string> = {
    bidding: "#A855F7",
    construction: "#F97316",
    tc: "#22C55E",
    maintenance: "#0EA5E9",
    done: "#94A3B8",
  };
  const color = statusColors[p.status];
  const statusLabels: Record<ConstructionProject["status"], string> = {
    bidding: "Đấu thầu",
    construction: "Đang thi công",
    tc: "Đang T&C",
    maintenance: "Bảo trì",
    done: "Hoàn thành",
  };

  return (
    <Card
      variant="luxury"
      className="group cursor-pointer hover:-translate-y-0.5 hover:shadow-luxury transition-all duration-300"
    >
      {/* Top accent bar */}
      <div
        className="h-1"
        style={{
          background: `linear-gradient(90deg, ${color}, ${color}CC)`,
        }}
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <span className="mono text-[10px] text-text-muted">{p.code}</span>
            <h3 className="text-md font-bold text-text leading-tight mt-0.5">
              {p.name}
            </h3>
          </div>
          <span
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider whitespace-nowrap flex-shrink-0"
            style={{
              background: `${color}15`,
              color: color,
            }}
          >
            <span className="w-1 h-1 rounded-full bg-current" />
            {statusLabels[p.status]}
          </span>
        </div>

        {/* Meta */}
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <User size={11} />
            <span>{p.customer}</span>
            <span className="text-text-subtle">·</span>
            <span className="text-primary-700 font-semibold">PM: {p.pm}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <MapPin size={11} />
            {p.location}
            <span className="text-text-subtle">·</span>
            <span className="font-semibold">{TYPE_LABEL[p.type]}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Calendar size={11} />
            {formatDate(p.startDate)} → {formatDate(p.endDate)}
          </div>
        </div>

        {/* Progress */}
        {p.status !== "bidding" && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-text-secondary">Tiến độ</span>
              <span className="num font-bold text-primary-700">{p.progress}%</span>
            </div>
            <div className="h-2 bg-surface-3 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${p.progress}%`,
                  background:
                    p.progress >= 80
                      ? "linear-gradient(90deg, #22C55E, #15803D)"
                      : p.progress >= 50
                      ? "linear-gradient(90deg, #FB923C, #F97316)"
                      : "linear-gradient(90deg, #94A3B8, #64748B)",
                }}
              />
            </div>
          </div>
        )}

        {/* Footer: value + cost */}
        <div className="flex items-end justify-between gap-2 pt-3 border-t border-border">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
              Giá trị
            </div>
            <div className="num text-md font-bold text-text">
              {(p.value / 1_000_000_000).toFixed(2)} tỷ
            </div>
          </div>
          {p.cost > 0 && (
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Đã chi
              </div>
              <div
                className={cn(
                  "num text-sm font-bold",
                  isOverBudget ? "text-danger" : "text-success"
                )}
              >
                {(p.cost / 1_000_000_000).toFixed(2)} tỷ
                {isOverBudget && <AlertTriangle size={11} className="inline ml-1" />}
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

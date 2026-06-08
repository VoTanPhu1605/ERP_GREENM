"use client";

import { useState, useMemo } from "react";
import {
  ClipboardCheck,
  Plus,
  CheckCircle2,
  XCircle,
  MinusCircle,
  CloudSun,
  CloudRain,
  Cloud,
  Sun,
  Users,
  Clock,
  TrendingUp,
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  Award,
  AlertCircle,
  Camera,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  HSE_CHECKLISTS,
  HSE_CHECKLIST_TEMPLATE,
  type HseChecklist,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const WEATHER_CONFIG = {
  sunny: { icon: Sun, label: "Nắng", color: "#F59E0B" },
  rainy: { icon: CloudRain, label: "Mưa", color: "#0EA5E9" },
  cloudy: { icon: Cloud, label: "Nhiều mây", color: "#94A3B8" },
};

const STATUS_CONFIG = {
  draft: { label: "Nháp", color: "#94A3B8", bg: "bg-surface-2" },
  submitted: { label: "Đã nộp", color: "#0EA5E9", bg: "bg-info-bg" },
  approved: { label: "Đã duyệt", color: "#16A34A", bg: "bg-success-bg" },
};

export default function HseChecklistPage() {
  const [query, setQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<string>("2026-05-11");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string>(HSE_CHECKLISTS[0].id);

  const filtered = useMemo(() => {
    return HSE_CHECKLISTS.filter((c) => {
      if (dateFilter !== "all" && c.date !== dateFilter) return false;
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          c.project.toLowerCase().includes(q) ||
          c.performedBy.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, dateFilter, statusFilter]);

  const selected = HSE_CHECKLISTS.find((c) => c.id === selectedId);

  const stats = useMemo(() => {
    const todayChecklists = HSE_CHECKLISTS.filter(
      (c) => c.date === "2026-05-11"
    );
    const avgScore = todayChecklists.length
      ? Math.round(
          todayChecklists.reduce((s, c) => s + c.score, 0) /
            todayChecklists.length
        )
      : 0;
    const totalFails = HSE_CHECKLISTS.reduce((s, c) => s + c.itemsFail, 0);
    return {
      todayCount: todayChecklists.length,
      avgScore,
      totalFails,
      perfect: HSE_CHECKLISTS.filter((c) => c.score === 100).length,
    };
  }, []);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Checklist an toàn hằng ngày
          </h1>
          <p className="text-md text-text-muted mt-1">
            {HSE_CHECKLISTS.length} báo cáo · 18 hạng mục/lần · 4 công trường ·
            Mỗi sáng trước khi bắt đầu ca
          </p>
        </div>
        <Button>
          <Plus size={16} />
          Tạo checklist mới
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={ClipboardCheck}
          label="Hôm nay"
          value={`${stats.todayCount}/4`}
          color="#F59E0B"
        />
        <Stat
          icon={TrendingUp}
          label="Điểm TB hôm nay"
          value={`${stats.avgScore}%`}
          color={
            stats.avgScore >= 95
              ? "#16A34A"
              : stats.avgScore >= 85
                ? "#F59E0B"
                : "#DC2626"
          }
        />
        <Stat
          icon={Award}
          label="Đạt 100%"
          value={stats.perfect}
          color="#16A34A"
        />
        <Stat
          icon={AlertCircle}
          label="Tổng fail"
          value={stats.totalFails}
          color="#DC2626"
        />
      </div>

      {/* Filter bar */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm dự án, người thực hiện..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <Select
            label="Ngày"
            value={dateFilter}
            onChange={setDateFilter}
            options={[
              { value: "all", label: "Tất cả" },
              { value: "2026-05-11", label: "Hôm nay (11/5)" },
              { value: "2026-05-10", label: "Hôm qua (10/5)" },
            ]}
          />
          <Select
            label="Trạng thái"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: "all", label: "Tất cả" },
              { value: "draft", label: "Nháp" },
              { value: "submitted", label: "Đã nộp" },
              { value: "approved", label: "Đã duyệt" },
            ]}
          />
        </div>
      </Card>

      {/* Main: List + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-6">
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <CardTitle>Danh sách báo cáo</CardTitle>
            <span className="text-sm text-text-muted">
              {filtered.length} / {HSE_CHECKLISTS.length}
            </span>
          </CardHeader>
          {filtered.length === 0 ? (
            <div className="p-12 text-center">
              <ClipboardCheck
                size={32}
                className="mx-auto mb-2 text-text-muted"
              />
              <p className="text-sm text-text-muted">
                Không có báo cáo nào khớp.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filtered.map((c) => (
                <ChecklistRow
                  key={c.id}
                  checklist={c}
                  active={selectedId === c.id}
                  onClick={() => setSelectedId(c.id)}
                />
              ))}
            </div>
          )}
        </Card>

        {selected && (
          <div className="lg:sticky lg:top-6 self-start">
            <ChecklistDetailPanel checklist={selected} />
          </div>
        )}
      </div>
    </div>
  );
}

function ChecklistRow({
  checklist: c,
  active,
  onClick,
}: {
  checklist: HseChecklist;
  active: boolean;
  onClick: () => void;
}) {
  const weather = WEATHER_CONFIG[c.weather];
  const status = STATUS_CONFIG[c.status];
  const WeatherIcon = weather.icon;

  const scoreColor =
    c.score >= 95 ? "#16A34A" : c.score >= 85 ? "#F59E0B" : "#DC2626";

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left px-5 py-4 transition-colors flex items-center gap-3",
        active ? "bg-primary-50/40 border-l-4 border-primary-500" : "hover:bg-surface-2/40"
      )}
    >
      {/* Score circle */}
      <div className="relative flex-shrink-0">
        <svg width="56" height="56" viewBox="0 0 56 56">
          <circle
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke="var(--color-surface-3)"
            strokeWidth="4"
          />
          <circle
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke={scoreColor}
            strokeWidth="4"
            strokeDasharray={`${(c.score / 100) * 150.8} 150.8`}
            strokeDashoffset="0"
            strokeLinecap="round"
            transform="rotate(-90 28 28)"
          />
        </svg>
        <div
          className="absolute inset-0 grid place-items-center num text-md font-bold"
          style={{ color: scoreColor }}
        >
          {c.score}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-md font-bold text-text leading-tight">
            {c.project}
          </h3>
          <span
            className={cn(
              "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold",
              status.bg
            )}
            style={{ color: status.color }}
          >
            {status.label}
          </span>
        </div>
        <div className="text-[11px] text-text-muted mt-1 flex items-center gap-3 flex-wrap">
          <span>{c.performedBy}</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={10} />
            {c.startTime}–{c.endTime}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users size={10} />
            {c.workersCount} CN
          </span>
          <span
            className="inline-flex items-center gap-1"
            style={{ color: weather.color }}
          >
            <WeatherIcon size={11} />
            {weather.label}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-[10px]">
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-success-bg text-success font-bold">
            <CheckCircle2 size={10} /> {c.itemsOk}
          </span>
          {c.itemsFail > 0 && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-danger-bg text-danger font-bold">
              <XCircle size={10} /> {c.itemsFail}
            </span>
          )}
          {c.itemsNa > 0 && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-surface-3 text-text-muted font-bold">
              <MinusCircle size={10} /> {c.itemsNa}
            </span>
          )}
        </div>
      </div>

      <ChevronRight size={16} className="text-text-muted flex-shrink-0" />
    </button>
  );
}

function ChecklistDetailPanel({ checklist: c }: { checklist: HseChecklist }) {
  const scoreColor =
    c.score >= 95 ? "#16A34A" : c.score >= 85 ? "#F59E0B" : "#DC2626";

  // Generate mock items from template (deterministic by score)
  const mockItems = HSE_CHECKLIST_TEMPLATE.map((q, i) => {
    let status: "ok" | "fail" | "na" = "ok";
    if (c.itemsFail > 0 && i % Math.ceil(18 / c.itemsFail) === 0 && i < c.itemsFail * Math.ceil(18 / c.itemsFail))
      status = "fail";
    else if (c.itemsNa > 0 && i === 17) status = "na";
    return { ...q, status };
  });

  // Group by category
  const byCategory = mockItems.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof mockItems>
  );

  return (
    <Card variant="luxury" className="overflow-hidden">
      <div
        className="relative p-5 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${scoreColor}, ${scoreColor}DD)`,
        }}
      >
        <span
          aria-hidden
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30"
          style={{ background: "white" }}
        />
        <div className="relative text-white">
          <div className="flex items-center gap-2 mb-1">
            <ClipboardCheck size={14} className="opacity-80" />
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
              Checklist {c.date.split("-").reverse().slice(0, 2).join("/")}
            </span>
          </div>
          <h2 className="text-lg font-bold leading-tight">{c.project}</h2>
          <p className="text-xs text-white/85 mt-0.5">
            {c.performedBy} ({c.performedByRole})
          </p>

          <div className="mt-4 flex items-end gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-white/70">
                Điểm tổng
              </div>
              <div className="num text-5xl font-bold leading-none mt-1">
                {c.score}
                <span className="text-2xl opacity-80">%</span>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-3 gap-1.5 text-[10px]">
              <div className="rounded bg-white/15 px-2 py-1">
                <div className="opacity-70">OK</div>
                <div className="font-bold text-md leading-tight">
                  {c.itemsOk}
                </div>
              </div>
              <div className="rounded bg-white/15 px-2 py-1">
                <div className="opacity-70">FAIL</div>
                <div className="font-bold text-md leading-tight">
                  {c.itemsFail}
                </div>
              </div>
              <div className="rounded bg-white/15 px-2 py-1">
                <div className="opacity-70">N/A</div>
                <div className="font-bold text-md leading-tight">
                  {c.itemsNa}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items by category */}
      <div className="max-h-[460px] overflow-y-auto p-4 space-y-3">
        {Object.entries(byCategory).map(([category, items]) => (
          <div key={category}>
            <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-1.5 px-1">
              {category}
            </div>
            <div className="space-y-1">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex items-start gap-2 p-2 rounded-lg",
                    item.status === "fail"
                      ? "bg-danger-bg/50 border border-danger/20"
                      : "bg-surface-2"
                  )}
                >
                  <span className="flex-shrink-0 mt-0.5">
                    {item.status === "ok" ? (
                      <CheckCircle2 size={14} className="text-success" />
                    ) : item.status === "fail" ? (
                      <XCircle size={14} className="text-danger" />
                    ) : (
                      <MinusCircle size={14} className="text-text-muted" />
                    )}
                  </span>
                  <span className="text-xs text-text-secondary leading-snug">
                    {item.question}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-border bg-bg-subtle flex items-center gap-2">
        <Button variant="ghost" className="flex-1">
          <Camera size={13} />
          Xem ảnh ({c.itemsFail * 2})
        </Button>
        <Button className="flex-1">Phê duyệt</Button>
      </div>
    </Card>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            {label}
          </div>
          <div
            className="num text-2xl font-bold leading-none mt-1"
            style={{ color }}
          >
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-xs font-bold text-text focus:outline-none focus:border-primary-500 appearance-none cursor-pointer"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={12}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
        />
      </div>
    </div>
  );
}

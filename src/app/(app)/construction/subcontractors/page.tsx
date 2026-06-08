"use client";

import { Users2, Star, Plus, Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { ModuleHero } from "@/components/ui/module-hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SUBCONTRACTORS, type Subcontractor } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  Subcontractor["status"],
  { label: string; color: string; bg: string; icon: typeof Shield }
> = {
  preferred: {
    label: "Ưu tiên",
    color: "#16A34A",
    bg: "bg-success-bg",
    icon: ShieldCheck,
  },
  active: {
    label: "Đang dùng",
    color: "#0EA5E9",
    bg: "bg-info-bg",
    icon: Shield,
  },
  blacklisted: {
    label: "Loại danh sách",
    color: "#DC2626",
    bg: "bg-danger-bg",
    icon: ShieldAlert,
  },
};

export default function SubcontractorsPage() {
  const preferred = SUBCONTRACTORS.filter((s) => s.status === "preferred");
  const active = SUBCONTRACTORS.filter((s) => s.status === "active");
  const blacklisted = SUBCONTRACTORS.filter((s) => s.status === "blacklisted");

  return (
    <div>
      <ModuleHero
        title="Nhà thầu phụ"
        description={`${SUBCONTRACTORS.length} NTP đã đánh giá — ${preferred.length} ưu tiên, ${active.length} đang dùng, ${blacklisted.length} loại danh sách. Click để xem lịch sử dự án.`}
        icon={Users2}
        gradient={{ from: "#A855F7", to: "#7E22CE" }}
        tint="#A855F7"
        actions={
          <Button>
            <Plus size={16} />
            Thêm NTP mới
          </Button>
        }
      />

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard
          label="NTP ưu tiên"
          count={preferred.length}
          status="preferred"
          description="Reliability ≥ 90%, đã hợp tác > 10 dự án"
        />
        <SummaryCard
          label="Đang dùng"
          count={active.length}
          status="active"
          description="Đáp ứng yêu cầu, đang theo dõi đánh giá"
        />
        <SummaryCard
          label="Loại danh sách"
          count={blacklisted.length}
          status="blacklisted"
          description="Reliability thấp / có sự cố nghiêm trọng"
        />
      </div>

      {/* Subcontractors grid */}
      <Card variant="luxury">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
          {SUBCONTRACTORS.map((sc) => (
            <SubcontractorCard key={sc.id} sc={sc} />
          ))}
        </div>
      </Card>
    </div>
  );
}

function SummaryCard({
  label,
  count,
  status,
  description,
}: {
  label: string;
  count: number;
  status: Subcontractor["status"];
  description: string;
}) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <div
      className="rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${cfg.color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${cfg.color}, ${cfg.color}CC)`,
            boxShadow: `0 4px 10px -2px ${cfg.color}50`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] uppercase font-bold tracking-[0.12em] text-text-muted">
          {label}
        </span>
      </div>
      <div
        className="num text-[28px] font-bold tracking-tight leading-none mb-1"
        style={{
          backgroundImage: `linear-gradient(135deg, ${cfg.color} 0%, var(--color-text) 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {count}
      </div>
      <p className="text-xs text-text-muted leading-snug">{description}</p>
    </div>
  );
}

function SubcontractorCard({ sc }: { sc: Subcontractor }) {
  const cfg = STATUS_CONFIG[sc.status];
  const Icon = cfg.icon;
  return (
    <div
      className={cn(
        "relative rounded-xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md cursor-pointer",
        sc.status === "blacklisted"
          ? "border-danger/30 bg-danger-bg/20"
          : "border-border bg-surface hover:border-border-strong"
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
              style={{ background: `${cfg.color}15`, color: cfg.color }}
            >
              <Icon size={10} />
              {cfg.label}
            </span>
          </div>
          <h3 className="text-md font-bold text-text leading-tight">
            {sc.name}
          </h3>
          <p className="text-xs text-text-muted mt-0.5">{sc.specialty}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1.5 mb-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={13}
            fill={i <= Math.round(sc.rating) ? "#FCD34D" : "transparent"}
            stroke={i <= Math.round(sc.rating) ? "#F59E0B" : "#94A3B8"}
            strokeWidth={1.5}
          />
        ))}
        <span className="num text-xs font-bold text-text ml-1">
          {sc.rating.toFixed(1)}
        </span>
        <span className="text-[10px] text-text-muted">
          · {sc.projects} dự án
        </span>
      </div>

      {/* Reliability bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-[11px] mb-1">
          <span className="font-bold text-text-secondary">
            Độ tin cậy
          </span>
          <span
            className={cn(
              "num font-bold",
              sc.reliability >= 90
                ? "text-success"
                : sc.reliability >= 70
                ? "text-warning"
                : "text-danger"
            )}
          >
            {sc.reliability}%
          </span>
        </div>
        <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${sc.reliability}%`,
              background:
                sc.reliability >= 90
                  ? "linear-gradient(90deg, #22C55E, #15803D)"
                  : sc.reliability >= 70
                  ? "linear-gradient(90deg, #FB923C, #F97316)"
                  : "linear-gradient(90deg, #EF4444, #B91C1C)",
            }}
          />
        </div>
      </div>

      {/* Price */}
      <div className="text-xs pt-2 border-t border-border">
        <span className="text-text-muted">Giá: </span>
        <span className="font-semibold text-text-secondary">{sc.avgPrice}</span>
      </div>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import {
  Kanban,
  Plus,
  Search,
  Filter,
  TrendingUp,
  Target,
  AlertTriangle,
  Calendar,
  Phone,
  Building2,
  User,
  Clock,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  PIPELINE_DEALS,
  PIPELINE_STAGES,
  CRM_REPORT_KPIS,
  type PipelineDeal,
  type DealStage,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function PipelinePage() {
  const [query, setQuery] = useState("");
  const [ownerFilter, setOwnerFilter] = useState<string>("all");
  const [selectedDeal, setSelectedDeal] = useState<PipelineDeal | null>(null);

  const filtered = useMemo(() => {
    return PIPELINE_DEALS.filter((d) => {
      if (ownerFilter !== "all" && d.ownerName !== ownerFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          d.title.toLowerCase().includes(q) ||
          d.customer.toLowerCase().includes(q) ||
          d.code.toLowerCase().includes(q) ||
          d.ownerName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, ownerFilter]);

  const owners = Array.from(new Set(PIPELINE_DEALS.map((d) => d.ownerName)));

  const stageStats = PIPELINE_STAGES.map((s) => {
    const deals = filtered.filter((d) => d.stage === s.id);
    return {
      stage: s,
      count: deals.length,
      value: deals.reduce((sum, d) => sum + d.value, 0),
    };
  });

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Pipeline bán hàng
          </h1>
          <p className="text-md text-text-muted mt-1">
            {filtered.length} cơ hội · Tổng giá trị{" "}
            <span className="font-bold text-text num">
              {(filtered.reduce((s, d) => s + d.value, 0) / 1_000_000_000).toFixed(2)} tỷ ₫
            </span>{" "}
            · Weighted{" "}
            <span className="font-bold text-success num">
              {(CRM_REPORT_KPIS.weightedPipeline / 1_000_000_000).toFixed(2)} tỷ
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Filter size={16} />
            Lọc nâng cao
          </Button>
          <Button>
            <Plus size={16} />
            Cơ hội mới
          </Button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Kpi
          icon={Target}
          label="Cơ hội đang theo"
          value={CRM_REPORT_KPIS.activeDeals.toString()}
          hint={`Weighted ${(CRM_REPORT_KPIS.weightedPipeline / 1_000_000_000).toFixed(2)} tỷ`}
          color="#0EA5E9"
        />
        <Kpi
          icon={CheckCircle2}
          label="Trúng thầu T5"
          value={CRM_REPORT_KPIS.wonDealsMTD.toString()}
          hint="Conversion 9.8%"
          color="#16A34A"
        />
        <Kpi
          icon={TrendingUp}
          label="Avg deal size"
          value={`${(CRM_REPORT_KPIS.avgDealSize / 1_000_000).toFixed(0)}M`}
          hint={`Avg ${CRM_REPORT_KPIS.avgDaysToClose} ngày để chốt`}
          color="#A855F7"
        />
        <Kpi
          icon={AlertTriangle}
          label="Risk cao"
          value={PIPELINE_DEALS.filter((d) => d.riskLevel === "high" && !["won", "lost"].includes(d.stage)).length.toString()}
          hint="cần can thiệp"
          color="#DC2626"
          alert
        />
      </div>

      {/* Filter */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Tìm theo tên, mã, KH, owner..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill active={ownerFilter === "all"} onClick={() => setOwnerFilter("all")} label="Tất cả owner" />
            {owners.map((o) => (
              <FilterPill key={o} active={ownerFilter === o} onClick={() => setOwnerFilter(o)} label={o} />
            ))}
          </div>
        </div>
      </Card>

      {/* Kanban board */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {stageStats.map(({ stage, count, value }) => (
          <KanbanColumn
            key={stage.id}
            stage={stage}
            count={count}
            value={value}
            deals={filtered.filter((d) => d.stage === stage.id)}
            onSelectDeal={setSelectedDeal}
          />
        ))}
      </div>

      {/* Deal detail modal */}
      {selectedDeal && (
        <DealDetailModal deal={selectedDeal} onClose={() => setSelectedDeal(null)} />
      )}
    </div>
  );
}

function KanbanColumn({
  stage,
  count,
  value,
  deals,
  onSelectDeal,
}: {
  stage: typeof PIPELINE_STAGES[0];
  count: number;
  value: number;
  deals: PipelineDeal[];
  onSelectDeal: (d: PipelineDeal) => void;
}) {
  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col"
      style={{ background: `${stage.color}08`, border: `1px solid ${stage.color}25` }}
    >
      {/* Column header */}
      <div
        className="px-3 py-2.5 border-b"
        style={{
          background: `linear-gradient(135deg, ${stage.color}, ${stage.color}DD)`,
          borderColor: stage.color,
        }}
      >
        <div className="flex items-center justify-between text-white">
          <h3 className="text-sm font-bold leading-tight">{stage.label}</h3>
          <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[11px] font-bold bg-white/25 backdrop-blur">
            {count}
          </span>
        </div>
        <div className="text-[10px] text-white/85 mt-0.5 num font-bold">
          {(value / 1_000_000_000).toFixed(2)} tỷ ₫
        </div>
      </div>

      {/* Deal cards */}
      <div className="flex-1 p-2 space-y-2 min-h-[400px] max-h-[700px] overflow-y-auto">
        {deals.length === 0 ? (
          <div className="text-center text-[10px] text-text-muted py-8">
            Không có cơ hội
          </div>
        ) : (
          deals.map((d) => (
            <DealCard
              key={d.id}
              deal={d}
              stageColor={stage.color}
              onClick={() => onSelectDeal(d)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function DealCard({
  deal: d,
  stageColor,
  onClick,
}: {
  deal: PipelineDeal;
  stageColor: string;
  onClick: () => void;
}) {
  const isHighRisk = d.riskLevel === "high";
  const isOverdueAction = d.nextActionDue && new Date(d.nextActionDue) < new Date("2026-05-12");

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-lg bg-surface border border-border p-2.5 hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="flex items-start gap-2 mb-1.5">
        <div className="flex-1 min-w-0">
          <div className="text-[9px] mono font-bold text-text-muted">{d.code}</div>
          <h4 className="text-xs font-bold text-text leading-tight line-clamp-2 mt-0.5">
            {d.title}
          </h4>
        </div>
        {isHighRisk && (
          <AlertTriangle size={11} className="text-danger flex-shrink-0 mt-0.5" />
        )}
      </div>

      {/* Customer */}
      <div className="flex items-center gap-1 text-[10px] text-text-muted mb-1.5">
        <Building2 size={9} />
        <span className="truncate font-semibold">{d.customer}</span>
      </div>

      {/* Value + probability */}
      <div className="flex items-center justify-between mb-1.5">
        <div
          className="text-sm font-bold num"
          style={{ color: stageColor }}
        >
          {(d.value / 1_000_000).toFixed(0)}M ₫
        </div>
        <span
          className="text-[9px] font-bold px-1 py-0.5 rounded"
          style={{ background: `${stageColor}20`, color: stageColor }}
        >
          {d.probability}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-surface-3 rounded-full overflow-hidden mb-1.5">
        <div
          className="h-full rounded-full"
          style={{ width: `${d.probability}%`, background: stageColor }}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1 text-text-muted truncate">
          <User size={9} />
          <span className="truncate">{d.ownerName.split(" ").slice(-1)[0]}</span>
        </div>
        <div
          className={cn(
            "flex items-center gap-0.5 text-[9px]",
            isOverdueAction ? "text-danger font-bold" : "text-text-muted"
          )}
        >
          <Calendar size={9} />
          {d.expectedClose.split("-").reverse().slice(0, 2).join("/")}
        </div>
      </div>

      {/* Next action */}
      {d.nextAction && (
        <div
          className={cn(
            "mt-1.5 pt-1.5 border-t border-border text-[10px] line-clamp-1",
            isOverdueAction ? "text-danger font-semibold" : "text-text-secondary"
          )}
        >
          {isOverdueAction && "⚠ "}
          {d.nextAction}
        </div>
      )}

      {/* Tags */}
      {d.tags.length > 0 && (
        <div className="flex items-center gap-0.5 mt-1.5 flex-wrap">
          {d.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="inline-flex items-center px-1 py-0.5 rounded text-[8px] font-bold bg-surface-2 text-text-secondary"
            >
              {t}
            </span>
          ))}
          {d.tags.length > 2 && (
            <span className="text-[8px] text-text-muted">+{d.tags.length - 2}</span>
          )}
        </div>
      )}
    </button>
  );
}

function DealDetailModal({ deal, onClose }: { deal: PipelineDeal; onClose: () => void }) {
  const stage = PIPELINE_STAGES.find((s) => s.id === deal.stage)!;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="bg-surface rounded-2xl shadow-luxury border border-border max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="relative p-5"
          style={{
            background: `linear-gradient(135deg, ${stage.color}, ${stage.color}DD)`,
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded grid place-items-center text-white hover:bg-white/15"
          >
            <XCircle size={16} />
          </button>
          <div className="text-white">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[10px] mono font-bold opacity-80">{deal.code}</span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur">
                {stage.label}
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-white/20 backdrop-blur">
                {deal.probability}% probability
              </span>
            </div>
            <h2 className="text-xl font-bold leading-tight">{deal.title}</h2>
            <p className="text-sm text-white/85 mt-1">
              <Building2 size={12} className="inline mr-1" />
              {deal.customer} · {deal.contactName} · <Phone size={11} className="inline mr-0.5" />{deal.contactPhone}
            </p>
          </div>

          {/* Big value */}
          <div className="relative mt-4 flex items-end gap-4 text-white">
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold opacity-70">
                Giá trị deal
              </div>
              <div className="num text-4xl font-bold leading-none mt-1">
                {(deal.value / 1_000_000).toFixed(0)}{" "}
                <span className="text-lg opacity-70">triệu ₫</span>
              </div>
            </div>
            <div className="text-right ml-auto">
              <div className="text-[10px] uppercase tracking-wider font-bold opacity-70">
                Dự kiến chốt
              </div>
              <div className="text-md font-bold mt-1 num">
                {deal.expectedClose.split("-").reverse().join("/")}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <DetailField label="Owner" value={`${deal.ownerName} (${deal.ownerRole})`} />
            <DetailField label="Nguồn" value={
              deal.source === "website" ? "Website" :
              deal.source === "referral" ? "Giới thiệu" :
              deal.source === "cold-call" ? "Cold call" :
              deal.source === "event" ? "Sự kiện" :
              deal.source === "linkedin" ? "LinkedIn" : "Khách cũ"
            } />
            <DetailField label="Sản phẩm" value={deal.productCategory} />
            <DetailField label="Risk level" value={
              deal.riskLevel === "high" ? "🔴 Cao" : deal.riskLevel === "medium" ? "🟡 Trung bình" : "🟢 Thấp"
            } />
            <DetailField label="Ngày trong stage" value={`${deal.daysInStage} ngày`} />
            <DetailField label="Cập nhật gần nhất" value={deal.lastActivity ?? "—"} />
          </div>

          {/* Competitors */}
          {deal.competitors && deal.competitors.length > 0 && (
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1.5">
                Đối thủ cạnh tranh
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {deal.competitors.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-danger-bg text-danger"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Next action */}
          {deal.nextAction && (
            <div
              className="rounded-xl p-4 border"
              style={{
                background: `${stage.color}08`,
                borderColor: `${stage.color}30`,
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <ArrowUpRight size={14} style={{ color: stage.color }} />
                <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: stage.color }}>
                  Bước tiếp theo
                </span>
                {deal.nextActionDue && (
                  <span className="text-[10px] ml-auto text-text-muted">
                    <Calendar size={10} className="inline mr-0.5" />
                    {deal.nextActionDue.split("-").reverse().join("/")}
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-text">{deal.nextAction}</p>
            </div>
          )}

          {/* Tags */}
          {deal.tags.length > 0 && (
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1.5">
                Tags
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {deal.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-surface-2 text-text-secondary"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="px-5 py-3 border-t border-border bg-bg-subtle flex items-center gap-2">
          <Button variant="ghost">
            <Phone size={14} />
            Gọi KH
          </Button>
          <Button variant="ghost">
            <Calendar size={14} />
            Đặt lịch
          </Button>
          <Button variant="ghost" className="ml-auto">Chỉnh sửa</Button>
          {deal.stage !== "won" && deal.stage !== "lost" && (
            <Button>
              <ArrowUpRight size={14} />
              Chuyển stage
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">{label}</div>
      <div className="text-sm font-semibold text-text mt-0.5">{value}</div>
    </div>
  );
}

function Kpi({
  icon: Icon,
  label,
  value,
  hint,
  color,
  alert,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint: string;
  color: string;
  alert?: boolean;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div aria-hidden className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15" style={{ background: color }} />
      <div className="relative flex items-center gap-3">
        <div
          className={cn("w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0", alert && "animate-pulse")}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">{label}</div>
          <div className="num text-2xl font-bold leading-none mt-1" style={{ color }}>{value}</div>
          <div className="text-[10px] text-text-muted mt-0.5">{hint}</div>
        </div>
      </div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  label,
  color = "#16A34A",
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-8 px-2.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
        active
          ? "text-white shadow-sm"
          : "bg-surface-2 text-text-secondary hover:bg-surface-3 hover:text-text border border-border"
      )}
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${color}, ${color}DD)`,
              boxShadow: `0 4px 10px -2px ${color}55`,
            }
          : undefined
      }
    >
      {label}
    </button>
  );
}

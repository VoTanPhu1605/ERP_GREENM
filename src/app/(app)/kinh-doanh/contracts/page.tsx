"use client";

import { useState, useMemo } from "react";
import {
  FileSignature,
  Plus,
  Search,
  Download,
  Calendar,
  Paperclip,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Building2,
  User,
  ChevronDown,
  ChevronRight,
  Banknote,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CRM_CONTRACTS, type CrmContract, type ContractStatus, type PaymentScheduleStatus } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  ContractStatus,
  { label: string; color: string; icon: LucideIcon }
> = {
  draft: { label: "Nháp", color: "#94A3B8", icon: Clock },
  "pending-sign": { label: "Chờ ký", color: "#F59E0B", icon: Clock },
  active: { label: "Đang triển khai", color: "#16A34A", icon: CheckCircle2 },
  completed: { label: "Đã hoàn thành", color: "#0EA5E9", icon: CheckCircle2 },
  terminated: { label: "Đã hủy", color: "#DC2626", icon: XCircle },
};

const PAYMENT_STATUS_CONFIG: Record<
  PaymentScheduleStatus,
  { label: string; color: string }
> = {
  scheduled: { label: "Theo lịch", color: "#94A3B8" },
  due: { label: "Đến hạn", color: "#F59E0B" },
  paid: { label: "Đã thu", color: "#16A34A" },
  overdue: { label: "Quá hạn", color: "#DC2626" },
};

export default function ContractsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(CRM_CONTRACTS[0].id);

  const filtered = useMemo(() => {
    return CRM_CONTRACTS.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          c.code.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.customer.toLowerCase().includes(q) ||
          c.ownerName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, statusFilter]);

  const stats = {
    total: CRM_CONTRACTS.length,
    active: CRM_CONTRACTS.filter((c) => c.status === "active").length,
    pending: CRM_CONTRACTS.filter((c) => c.status === "pending-sign").length,
    totalValue: CRM_CONTRACTS.filter((c) => c.status === "active").reduce((s, c) => s + c.totalValue, 0),
    totalPaid: CRM_CONTRACTS.reduce((s, c) => s + c.paidValue, 0),
    totalUnpaid: CRM_CONTRACTS.filter((c) => c.status === "active").reduce((s, c) => s + (c.totalValue - c.paidValue), 0),
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Hợp đồng đã ký
          </h1>
          <p className="text-md text-text-muted mt-1">
            {CRM_CONTRACTS.length} hợp đồng · Tổng giá trị đang triển khai{" "}
            <span className="font-bold text-text num">
              {(stats.totalValue / 1_000_000_000).toFixed(2)} tỷ ₫
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Download size={16} />
            Xuất Excel
          </Button>
          <Button>
            <Plus size={16} />
            Soạn HĐ mới
          </Button>
        </div>
      </div>

      {/* Big revenue card */}
      <Card variant="luxury" className="mb-6 overflow-hidden">
        <div
          className="relative p-5"
          style={{
            background: "linear-gradient(135deg, #15803D 0%, #16A34A 50%, #22C55E 100%)",
          }}
        >
          <span aria-hidden className="absolute -top-12 -right-12 w-64 h-64 rounded-full blur-3xl opacity-25" style={{ background: "#FCD34D" }} />
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4 text-white">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 mb-1">
                Đã thu
              </div>
              <div className="num text-3xl font-bold leading-none">
                {(stats.totalPaid / 1_000_000_000).toFixed(2)}{" "}
                <span className="text-md opacity-80">tỷ</span>
              </div>
              <div className="text-xs text-white/70 mt-1">tất cả HĐ</div>
            </div>
            <div className="md:border-l border-white/20 md:pl-4">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 mb-1">
                Còn phải thu
              </div>
              <div className="num text-3xl font-bold leading-none text-warning-300">
                {(stats.totalUnpaid / 1_000_000_000).toFixed(2)}{" "}
                <span className="text-md opacity-80">tỷ</span>
              </div>
              <div className="text-xs text-white/70 mt-1">HĐ đang triển khai</div>
            </div>
            <div className="md:border-l border-white/20 md:pl-4">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 mb-1">
                HĐ đang chạy
              </div>
              <div className="num text-3xl font-bold leading-none">{stats.active}</div>
              <div className="text-xs text-white/70 mt-1">
                {stats.pending} chờ ký
              </div>
            </div>
            <div className="md:border-l border-white/20 md:pl-4">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 mb-1">
                Tỷ lệ thu hồi
              </div>
              <div className="num text-3xl font-bold leading-none">
                {Math.round((stats.totalPaid / (stats.totalPaid + stats.totalUnpaid)) * 100)}%
              </div>
              <div className="text-xs text-white/70 mt-1">tiến độ thu</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="relative mt-5">
            <div className="text-[10px] uppercase tracking-wider font-bold text-white/70 mb-1.5">
              Tiến độ thu tiền các HĐ active
            </div>
            <div className="h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-warning-300 to-success rounded-full"
                style={{ width: `${(stats.totalPaid / (stats.totalPaid + stats.totalUnpaid)) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Filter */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Tìm mã HĐ, tên dự án, khách hàng, owner..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill active={statusFilter === "all"} onClick={() => setStatusFilter("all")} label="Tất cả" />
            {(Object.keys(STATUS_CONFIG) as ContractStatus[]).map((k) => {
              const c = STATUS_CONFIG[k];
              return (
                <FilterPill
                  key={k}
                  active={statusFilter === k}
                  onClick={() => setStatusFilter(k)}
                  label={c.label}
                  color={c.color}
                />
              );
            })}
          </div>
        </div>
      </Card>

      {/* Contracts list */}
      <div className="space-y-3">
        {filtered.map((c) => (
          <ContractCard
            key={c.id}
            contract={c}
            expanded={expandedId === c.id}
            onToggle={() => setExpandedId(expandedId === c.id ? null : c.id)}
          />
        ))}
      </div>
    </div>
  );
}

function ContractCard({
  contract: c,
  expanded,
  onToggle,
}: {
  contract: CrmContract;
  expanded: boolean;
  onToggle: () => void;
}) {
  const status = STATUS_CONFIG[c.status];
  const StatusIcon = status.icon;
  const paidPct = (c.paidValue / c.totalValue) * 100;
  const isActive = c.status === "active";

  return (
    <Card variant="luxury" className="overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left px-5 py-4 hover:bg-surface-2/40 flex items-start gap-3"
      >
        <div
          className="w-12 h-12 rounded-xl grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${status.color}, ${status.color}CC)`,
            boxShadow: `0 4px 12px -3px ${status.color}55`,
          }}
        >
          <FileSignature size={18} strokeWidth={2.3} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-[10px] mono font-bold text-text-muted">{c.code}</span>
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{ background: `${status.color}15`, color: status.color }}
            >
              <StatusIcon size={10} strokeWidth={2.5} />
              {status.label}
            </span>
            {c.warrantyMonths > 0 && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-info-bg text-info">
                <ShieldCheck size={10} />
                BH {c.warrantyMonths}t
              </span>
            )}
          </div>
          <h3 className="text-md font-bold text-text leading-tight">{c.title}</h3>
          <div className="text-[11px] text-text-muted mt-0.5 flex items-center gap-3 flex-wrap">
            <span><Building2 size={10} className="inline mr-0.5" />{c.customer}</span>
            <span>·</span>
            <span><User size={10} className="inline mr-0.5" />{c.ownerName}</span>
            <span>·</span>
            <span><Calendar size={10} className="inline mr-0.5" />
              {c.startDate.split("-").reverse().slice(0, 2).join("/")} → {c.endDate.split("-").reverse().slice(0, 2).join("/")}
            </span>
            {c.attachments > 0 && (
              <>
                <span>·</span>
                <span><Paperclip size={10} className="inline mr-0.5" />{c.attachments} đính kèm</span>
              </>
            )}
          </div>
        </div>

        {/* Right: value + progress */}
        <div className="text-right flex-shrink-0 min-w-[180px]">
          <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
            Giá trị HĐ
          </div>
          <div className="num text-lg font-bold text-text">
            {formatVND(c.totalValue)}
          </div>
          {isActive && (
            <>
              <div className="text-[10px] mt-1">
                <span className="text-success font-bold num">{formatVND(c.paidValue)}</span>{" "}
                <span className="text-text-muted">/ {formatVND(c.totalValue)}</span>
              </div>
              <div className="h-1 bg-surface-3 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${paidPct}%`, background: status.color }}
                />
              </div>
              <div className="text-[9px] text-text-muted mt-0.5">{Math.round(paidPct)}% đã thu</div>
            </>
          )}
        </div>

        <div className="text-text-muted flex-shrink-0 mt-2">
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-2 bg-bg-subtle/40 border-t border-border">
          <div className="mb-3">
            <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1">
              Điều khoản thanh toán
            </div>
            <p className="text-sm text-text">{c.paymentTerms}</p>
          </div>

          {/* Payment milestones */}
          <div>
            <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-2">
              Lịch thanh toán ({c.paymentMilestones.length} đợt)
            </div>
            <div className="space-y-2">
              {c.paymentMilestones.map((m, i) => {
                const pmStatus = PAYMENT_STATUS_CONFIG[m.status];
                return (
                  <div
                    key={m.id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border",
                      m.status === "paid"
                        ? "border-success/30 bg-success-bg/30"
                        : m.status === "due"
                          ? "border-warning/40 bg-warning-bg/20"
                          : m.status === "overdue"
                            ? "border-danger/40 bg-danger-bg/20"
                            : "border-border bg-surface"
                    )}
                  >
                    <div
                      className="w-8 h-8 rounded-lg grid place-items-center text-white flex-shrink-0 text-xs font-bold"
                      style={{
                        background: `linear-gradient(135deg, ${pmStatus.color}, ${pmStatus.color}CC)`,
                      }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-text">{m.name}</span>
                        <span
                          className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
                          style={{ background: `${pmStatus.color}15`, color: pmStatus.color }}
                        >
                          {pmStatus.label}
                        </span>
                      </div>
                      <div className="text-[11px] text-text-muted mt-0.5">
                        {m.percent}% · Hạn:{" "}
                        <span className="font-bold text-text">
                          {m.dueDate.split("-").reverse().slice(0, 2).join("/")}
                        </span>
                        {m.paidDate && (
                          <span className="text-success ml-2 font-bold">
                            ✓ Thu {m.paidDate.split("-").reverse().slice(0, 2).join("/")}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="num text-md font-bold text-text">
                        {formatVND(m.amount)}
                      </div>
                    </div>
                    {m.status === "due" && (
                      <Button>
                        <Banknote size={13} />
                        Ghi nhận thu
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action bar */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border">
            <Button variant="ghost">
              <Paperclip size={14} />
              Xem {c.attachments} file đính kèm
            </Button>
            {c.warrantyEnd && (
              <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                <ShieldCheck size={12} />
                Bảo hành đến {c.warrantyEnd.split("-").reverse().join("/")}
              </span>
            )}
            <div className="ml-auto flex items-center gap-2">
              <Button variant="ghost">Xem HĐ gốc</Button>
              <Button>In HĐ</Button>
            </div>
          </div>
        </div>
      )}
    </Card>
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

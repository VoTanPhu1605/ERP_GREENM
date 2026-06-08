"use client";

import { useState, useMemo } from "react";
import {
  Wallet,
  Calculator,
  Search,
  Download,
  FileCheck,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  Banknote,
  ChevronDown,
  ArrowUpRight,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { HR_PAYROLL, type HrPayrollRow } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  HrPayrollRow["status"],
  { label: string; color: string; bg: string; icon: LucideIcon }
> = {
  draft: { label: "Nháp", color: "#94A3B8", bg: "bg-surface-2", icon: Clock },
  "pending-bod": { label: "Chờ BOD duyệt", color: "#F59E0B", bg: "bg-warning-bg", icon: AlertCircle },
  approved: { label: "Đã duyệt", color: "#0EA5E9", bg: "bg-info-bg", icon: CheckCircle2 },
  paid: { label: "Đã chi", color: "#16A34A", bg: "bg-success-bg", icon: Banknote },
};

export default function HrPayrollPage() {
  const [query, setQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return HR_PAYROLL.filter((p) => {
      if (deptFilter !== "all" && p.department !== deptFilter) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          p.employeeName.toLowerCase().includes(q) ||
          p.employeeCode.toLowerCase().includes(q) ||
          p.position.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, deptFilter, statusFilter]);

  const totals = useMemo(() => {
    const base = HR_PAYROLL.reduce((s, p) => s + p.baseSalary, 0);
    const allowance = HR_PAYROLL.reduce((s, p) => s + p.allowance, 0);
    const overtime = HR_PAYROLL.reduce((s, p) => s + p.overtime, 0);
    const bonus = HR_PAYROLL.reduce((s, p) => s + p.bonus, 0);
    const deductions = HR_PAYROLL.reduce((s, p) => s + p.deductions, 0);
    const net = HR_PAYROLL.reduce((s, p) => s + p.netSalary, 0);
    const paid = HR_PAYROLL.filter((p) => p.status === "paid").reduce(
      (s, p) => s + p.netSalary,
      0
    );
    const pending = HR_PAYROLL.filter(
      (p) => p.status === "pending-bod"
    ).length;
    return { base, allowance, overtime, bonus, deductions, net, paid, pending };
  }, []);

  const departments = Array.from(new Set(HR_PAYROLL.map((p) => p.department)));

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Bảng lương tháng 5/2026
          </h1>
          <p className="text-md text-text-muted mt-1">
            {HR_PAYROLL.length} nhân viên · Tổng quỹ{" "}
            <span className="font-bold text-text">
              {(totals.net / 1_000_000_000).toFixed(2)} tỷ ₫
            </span>{" "}
            · Chu kỳ 01/05 – 31/05
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Calculator size={16} />
            Tính lại
          </Button>
          <Button variant="ghost">
            <Download size={16} />
            Xuất bảng lương
          </Button>
          <Button>
            <Send size={16} />
            Gửi BOD duyệt
          </Button>
        </div>
      </div>

      {/* Big totals card */}
      <Card variant="luxury" className="mb-6 overflow-hidden">
        <div
          className="relative p-6"
          style={{
            background:
              "linear-gradient(135deg, #16A34A 0%, #15803D 50%, #166534 100%)",
          }}
        >
          <span
            aria-hidden
            className="absolute -top-12 -right-12 w-64 h-64 rounded-full blur-3xl opacity-25"
            style={{ background: "#FCD34D" }}
          />
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4 text-white">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 mb-1">
                Tổng quỹ lương ròng
              </div>
              <div className="num text-3xl font-bold leading-none">
                {(totals.net / 1_000_000).toFixed(0)}{" "}
                <span className="text-lg opacity-80">triệu ₫</span>
              </div>
              <div className="text-xs text-white/70 mt-1">
                {HR_PAYROLL.length} nhân viên
              </div>
            </div>

            <BreakdownItem
              label="Lương cơ bản"
              value={totals.base}
              color="rgba(255,255,255,0.95)"
            />
            <BreakdownItem
              label="Phụ cấp + Tăng ca + Thưởng"
              value={totals.allowance + totals.overtime + totals.bonus}
              color="rgba(252,211,77,0.95)"
            />
            <BreakdownItem
              label="Khấu trừ (BHXH + TNCN)"
              value={-totals.deductions}
              color="rgba(254,202,202,0.95)"
            />
          </div>

          {/* Progress bar payment status */}
          <div className="relative mt-5">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-bold text-white/70 mb-1">
              <span>Tiến độ chi lương</span>
              <span>
                {Math.round((totals.paid / totals.net) * 100)}% đã chi
              </span>
            </div>
            <div className="h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-warning-300 to-warning-500 rounded-full transition-all"
                style={{ width: `${(totals.paid / totals.net) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Status pills */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {(Object.keys(STATUS_CONFIG) as HrPayrollRow["status"][]).map((k) => {
          const cfg = STATUS_CONFIG[k];
          const count = HR_PAYROLL.filter((p) => p.status === k).length;
          const Icon = cfg.icon;
          return (
            <button
              key={k}
              onClick={() =>
                setStatusFilter(statusFilter === k ? "all" : k)
              }
              className={cn(
                "rounded-xl border p-3 text-left transition-all",
                statusFilter === k
                  ? "border-border-strong shadow-md"
                  : "border-border hover:-translate-y-0.5"
              )}
              style={{
                background:
                  statusFilter === k
                    ? `linear-gradient(135deg, ${cfg.color}15, transparent)`
                    : "var(--color-surface)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg grid place-items-center text-white"
                  style={{
                    background: `linear-gradient(135deg, ${cfg.color}, ${cfg.color}CC)`,
                    boxShadow: `0 4px 10px -2px ${cfg.color}55`,
                  }}
                >
                  <Icon size={17} strokeWidth={2.3} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                    {cfg.label}
                  </div>
                  <div className="num text-xl font-bold" style={{ color: cfg.color }}>
                    {count}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm NV, mã, chức danh..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <Select
            label="Phòng ban"
            value={deptFilter}
            onChange={setDeptFilter}
            options={[
              { value: "all", label: "Tất cả" },
              ...departments.map((d) => ({ value: d, label: d })),
            ]}
          />
        </div>
      </Card>

      {/* Payroll table */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div>
            <CardTitle>Chi tiết bảng lương</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              {filtered.length} / {HR_PAYROLL.length} dòng · sort theo Net lương
            </p>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2.5">
                  Nhân viên
                </th>
                <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Ngày công
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Lương cơ bản
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Phụ cấp
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Tăng ca
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Thưởng
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Khấu trừ
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Net lương
                </th>
                <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Trạng thái
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const status = STATUS_CONFIG[p.status];
                const StatusIcon = status.icon;
                return (
                  <tr
                    key={p.employeeId}
                    className="border-b border-border last:border-0 hover:bg-surface-2/40"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={p.employeeName} size="sm" />
                        <div>
                          <div className="text-sm font-bold text-text leading-tight">
                            {p.employeeName}
                          </div>
                          <div className="text-[10px] text-text-muted">
                            <span className="mono font-bold">
                              {p.employeeCode}
                            </span>{" "}
                            · {p.position}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span
                        className={cn(
                          "inline-flex items-center justify-center min-w-[36px] px-1.5 py-0.5 rounded text-[11px] font-bold num",
                          p.workDays >= 22
                            ? "bg-success-bg text-success"
                            : "bg-warning-bg text-warning"
                        )}
                      >
                        {p.workDays}/22
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right num text-sm text-text">
                      {formatVND(p.baseSalary)}
                    </td>
                    <td className="px-3 py-3 text-right num text-sm text-text-secondary">
                      {formatVND(p.allowance)}
                    </td>
                    <td className="px-3 py-3 text-right num text-sm text-text-secondary">
                      {p.overtime > 0 ? (
                        <span className="text-warning font-bold">
                          +{formatVND(p.overtime)}
                        </span>
                      ) : (
                        <span className="text-text-muted">—</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right num text-sm text-text-secondary">
                      {p.bonus > 0 ? (
                        <span className="text-success font-bold">
                          +{formatVND(p.bonus)}
                        </span>
                      ) : (
                        <span className="text-text-muted">—</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right num text-sm text-danger">
                      −{formatVND(p.deductions)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <div className="num text-sm font-bold text-success">
                        {formatVND(p.netSalary)}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold whitespace-nowrap",
                          status.bg
                        )}
                        style={{ color: status.color }}
                      >
                        <StatusIcon size={10} strokeWidth={2.5} />
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-bg-subtle border-t-2 border-border-strong font-bold">
                <td className="px-4 py-3 text-sm text-text">
                  TỔNG ({filtered.length} NV)
                </td>
                <td className="px-3 py-3 text-center text-xs text-text-muted">
                  TB{" "}
                  {Math.round(
                    filtered.reduce((s, p) => s + p.workDays, 0) /
                      Math.max(filtered.length, 1)
                  )}
                </td>
                <td className="px-3 py-3 text-right num text-sm text-text">
                  {formatVND(filtered.reduce((s, p) => s + p.baseSalary, 0))}
                </td>
                <td className="px-3 py-3 text-right num text-sm text-text">
                  {formatVND(filtered.reduce((s, p) => s + p.allowance, 0))}
                </td>
                <td className="px-3 py-3 text-right num text-sm text-warning">
                  +{formatVND(filtered.reduce((s, p) => s + p.overtime, 0))}
                </td>
                <td className="px-3 py-3 text-right num text-sm text-success">
                  +{formatVND(filtered.reduce((s, p) => s + p.bonus, 0))}
                </td>
                <td className="px-3 py-3 text-right num text-sm text-danger">
                  −{formatVND(filtered.reduce((s, p) => s + p.deductions, 0))}
                </td>
                <td className="px-3 py-3 text-right num text-md font-bold text-success">
                  {formatVND(filtered.reduce((s, p) => s + p.netSalary, 0))}
                </td>
                <td className="px-3 py-3" />
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  );
}

function BreakdownItem({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="border-l border-white/20 pl-3">
      <div className="text-[10px] uppercase tracking-wider font-bold text-white/70 mb-1">
        {label}
      </div>
      <div
        className="num text-xl font-bold leading-none"
        style={{ color }}
      >
        {value >= 0 ? "" : "−"}
        {Math.round(Math.abs(value) / 1_000_000)}{" "}
        <span className="text-sm opacity-80">tr</span>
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

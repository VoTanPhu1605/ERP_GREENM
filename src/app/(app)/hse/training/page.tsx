"use client";

import { useState, useMemo } from "react";
import {
  GraduationCap,
  Package,
  Award,
  AlertCircle,
  Calendar,
  Users,
  Plus,
  Search,
  Download,
  HardHat,
  Glasses,
  Hand,
  Footprints,
  Shirt,
  Wind,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  HSE_CERTIFICATIONS,
  HSE_TRAINING_COURSES,
  HSE_PPE_INVENTORY,
  type HsePpeItem,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

type Tab = "training" | "ppe";

const PPE_CATEGORY_CONFIG: Record<
  HsePpeItem["category"],
  { label: string; icon: LucideIcon; color: string }
> = {
  head: { label: "Bảo vệ đầu", icon: HardHat, color: "#F59E0B" },
  eye: { label: "Bảo vệ mắt", icon: Glasses, color: "#0EA5E9" },
  hand: { label: "Bảo vệ tay", icon: Hand, color: "#16A34A" },
  foot: { label: "Bảo vệ chân", icon: Footprints, color: "#A855F7" },
  body: { label: "Bảo hộ thân", icon: Shirt, color: "#EC4899" },
  respiratory: { label: "Hô hấp", icon: Wind, color: "#0EA5E9" },
  fall: { label: "Chống rơi ngã", icon: ShieldCheck, color: "#DC2626" },
};

export default function HseTrainingPage() {
  const [tab, setTab] = useState<Tab>("training");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
          Đào tạo, chứng chỉ & PPE
        </h1>
        <p className="text-md text-text-muted mt-1">
          Quản lý chứng chỉ ATLĐ nhân viên, khóa đào tạo định kỳ, kho PPE
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6 inline-flex items-center gap-1 p-1 bg-surface-2 rounded-xl border border-border">
        <TabButton
          icon={GraduationCap}
          label="Đào tạo & Chứng chỉ"
          active={tab === "training"}
          onClick={() => setTab("training")}
          color="#A855F7"
        />
        <TabButton
          icon={Package}
          label="Kho PPE"
          active={tab === "ppe"}
          onClick={() => setTab("ppe")}
          color="#DC2626"
        />
      </div>

      {tab === "training" && <TrainingTab />}
      {tab === "ppe" && <PpeTab />}
    </div>
  );
}

// ============ TRAINING TAB ============
function TrainingTab() {
  const expiringCerts = HSE_CERTIFICATIONS.filter(
    (c) => c.status === "expiring-soon"
  );
  const expiredCerts = HSE_CERTIFICATIONS.filter(
    (c) => c.status === "expired"
  );
  const validCerts = HSE_CERTIFICATIONS.filter((c) => c.status === "valid");

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={Award}
          label="Tổng chứng chỉ"
          value={HSE_CERTIFICATIONS.length}
          color="#A855F7"
        />
        <Stat
          icon={CheckCircle2}
          label="Còn hiệu lực"
          value={validCerts.length}
          color="#16A34A"
        />
        <Stat
          icon={AlertCircle}
          label="Sắp hết hạn"
          value={expiringCerts.length}
          color="#F59E0B"
          pulse={expiringCerts.length > 0}
        />
        <Stat
          icon={AlertTriangle}
          label="Đã hết hạn"
          value={expiredCerts.length}
          color="#DC2626"
          pulse={expiredCerts.length > 0}
        />
      </div>

      {/* Upcoming training */}
      <Card variant="luxury" className="mb-6 overflow-hidden">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calendar size={17} className="text-purple-500" />
            <CardTitle>Khóa đào tạo sắp tới</CardTitle>
          </div>
          <Button variant="ghost">
            <Plus size={14} />
            Tạo khóa mới
          </Button>
        </CardHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-5 pt-0">
          {HSE_TRAINING_COURSES.map((tr) => {
            const isUpcoming = tr.status === "upcoming";
            const isFull = tr.status === "full";
            const isCompleted = tr.status === "completed";
            const statusColor = isFull
              ? "#F59E0B"
              : isCompleted
                ? "#94A3B8"
                : "#A855F7";
            const statusLabel = isFull
              ? "Đã đầy"
              : isCompleted
                ? "Đã hoàn thành"
                : "Đang mở";
            return (
              <div
                key={tr.id}
                className="relative rounded-xl border border-border bg-surface p-3 overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, ${statusColor}, ${statusColor}CC)`,
                  }}
                />
                <div className="mt-1.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
                      style={{
                        background: `${statusColor}15`,
                        color: statusColor,
                      }}
                    >
                      {statusLabel}
                    </span>
                    {tr.required && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-danger-bg text-danger">
                        Bắt buộc
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-text leading-tight">
                    {tr.name}
                  </h3>
                  <p className="text-[11px] text-text-muted mt-0.5">
                    Giảng viên: {tr.trainer}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-1.5 text-text-muted">
                      <Calendar size={10} />
                      <span className="font-bold">
                        {tr.date.split("-").reverse().slice(0, 2).join("/")}
                      </span>
                      <Clock size={10} />
                      {tr.duration}
                    </div>
                    <div className="flex items-center gap-1 text-text-muted">
                      <Users size={10} />
                      <span
                        className={cn(
                          "font-bold num",
                          tr.registered === tr.capacity
                            ? "text-warning"
                            : "text-text"
                        )}
                      >
                        {tr.registered}/{tr.capacity}
                      </span>
                    </div>
                  </div>
                  {/* Capacity bar */}
                  <div className="mt-1.5 h-1 bg-surface-3 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(tr.registered / tr.capacity) * 100}%`,
                        background:
                          tr.registered === tr.capacity
                            ? "#F59E0B"
                            : "#A855F7",
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Certifications table */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div>
            <CardTitle>Chứng chỉ nhân viên</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Sắp xếp theo ngày hết hạn — sắp hết hạn lên đầu
            </p>
          </div>
          <Button variant="ghost">
            <Download size={14} />
            Xuất Excel
          </Button>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-3">
                  Nhân viên
                </th>
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                  Chứng chỉ
                </th>
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                  Đơn vị cấp
                </th>
                <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                  Ngày cấp
                </th>
                <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                  Hết hạn
                </th>
                <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                  Trạng thái
                </th>
              </tr>
            </thead>
            <tbody>
              {[...HSE_CERTIFICATIONS]
                .sort((a, b) => a.daysToExpiry - b.daysToExpiry)
                .map((c) => {
                  const isExpired = c.status === "expired";
                  const isExpiring = c.status === "expiring-soon";
                  const statusColor = isExpired
                    ? "#DC2626"
                    : isExpiring
                      ? "#F59E0B"
                      : "#16A34A";
                  return (
                    <tr
                      key={c.id}
                      className="border-b border-border last:border-0 hover:bg-surface-2/40"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={c.employeeName} size="sm" />
                          <div>
                            <div className="text-sm font-bold text-text leading-tight">
                              {c.employeeName}
                            </div>
                            <div className="text-[10px] text-text-muted">
                              {c.department}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <div className="text-sm font-semibold text-text">
                          {c.certName}
                        </div>
                        <div className="text-[10px] mono text-text-muted">
                          {c.certCode}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs text-text-secondary">
                        {c.issuer}
                      </td>
                      <td className="px-3 py-3 text-center text-xs num text-text-secondary">
                        {c.issuedDate.split("-").reverse().join("/")}
                      </td>
                      <td className="px-3 py-3 text-center">
                        <div
                          className="text-xs num font-bold"
                          style={{ color: statusColor }}
                        >
                          {c.expiryDate.split("-").reverse().join("/")}
                        </div>
                        <div className="text-[10px] text-text-muted mt-0.5">
                          {isExpired
                            ? `Đã quá ${Math.abs(c.daysToExpiry)} ngày`
                            : `Còn ${c.daysToExpiry} ngày`}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-center">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold",
                            isExpired && "animate-pulse"
                          )}
                          style={{
                            background: `${statusColor}15`,
                            color: statusColor,
                          }}
                        >
                          {isExpired ? (
                            <AlertTriangle size={11} strokeWidth={2.5} />
                          ) : isExpiring ? (
                            <AlertCircle size={11} strokeWidth={2.5} />
                          ) : (
                            <CheckCircle2 size={11} strokeWidth={2.5} />
                          )}
                          {isExpired
                            ? "Hết hạn"
                            : isExpiring
                              ? "Sắp hết"
                              : "Còn hạn"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============ PPE TAB ============
function PpeTab() {
  const [query, setQuery] = useState("");
  const filtered = HSE_PPE_INVENTORY.filter((p) =>
    !query || p.name.toLowerCase().includes(query.toLowerCase())
  );

  const totalValue = HSE_PPE_INVENTORY.reduce(
    (s, p) => s + p.inStock * p.unitPrice,
    0
  );
  const issued = HSE_PPE_INVENTORY.reduce(
    (s, p) => s + p.issuedThisMonth,
    0
  );

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={Package}
          label="SKU"
          value={HSE_PPE_INVENTORY.length}
          color="#0EA5E9"
        />
        <Stat
          icon={AlertCircle}
          label="Sắp hết / Hết"
          value={HSE_PPE_INVENTORY.filter((p) => p.status !== "ok").length}
          color="#DC2626"
          pulse
        />
        <Stat
          icon={ShieldCheck}
          label="Cấp phát T5"
          value={issued}
          color="#16A34A"
        />
        <Stat
          icon={Award}
          label="Giá trị kho"
          value={`${(totalValue / 1_000_000).toFixed(1)}M`}
          color="#A855F7"
        />
      </div>

      {/* Search */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3">
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm PPE theo tên..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <Button>
            <Plus size={14} />
            Đặt hàng PPE
          </Button>
        </div>
      </Card>

      {/* PPE grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((p) => (
          <PpeCard key={p.id} item={p} />
        ))}
      </div>
    </div>
  );
}

function PpeCard({ item: p }: { item: HsePpeItem }) {
  const cat = PPE_CATEGORY_CONFIG[p.category];
  const Icon = cat.icon;
  const statusColor =
    p.status === "out"
      ? "#DC2626"
      : p.status === "low"
        ? "#F59E0B"
        : "#16A34A";
  const statusLabel =
    p.status === "out" ? "Hết hàng" : p.status === "low" ? "Sắp hết" : "Đủ";
  const stockPct = Math.min((p.inStock / Math.max(p.minStock * 2, 1)) * 100, 100);

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border bg-surface p-4 transition-all hover:shadow-md"
      style={{
        background: `radial-gradient(ellipse 100% 60% at 0% 0%, ${cat.color}08 0%, transparent 60%), var(--color-surface)`,
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, ${cat.color}, ${cat.color}CC)`,
        }}
      />

      <div className="relative flex items-start gap-3 mt-1">
        <div
          className="w-11 h-11 rounded-xl grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${cat.color}, ${cat.color}CC)`,
            boxShadow: `0 4px 12px -3px ${cat.color}55`,
          }}
        >
          <Icon size={17} strokeWidth={2.3} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-text leading-tight">
            {p.name}
          </h3>
          <div className="text-[10px] text-text-muted mt-0.5 mono">
            {p.id} · {cat.label}
          </div>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold flex-shrink-0",
            p.status === "out" && "animate-pulse"
          )}
          style={{
            background: `${statusColor}15`,
            color: statusColor,
          }}
        >
          {statusLabel}
        </span>
      </div>

      {/* Stock bar */}
      <div className="mt-3">
        <div className="flex items-end justify-between mb-1">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
              Tồn kho
            </div>
            <div
              className="num text-2xl font-bold leading-none mt-0.5"
              style={{ color: statusColor }}
            >
              {p.inStock}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-text-muted">Min</div>
            <div className="num text-sm font-bold text-text-secondary">
              {p.minStock}
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${stockPct}%`,
              background: `linear-gradient(90deg, ${statusColor}, ${statusColor}CC)`,
            }}
          />
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-3 pt-3 border-t border-border grid grid-cols-2 gap-2 text-[10px]">
        <div>
          <div className="uppercase font-bold tracking-wider text-text-muted">
            Cấp T5
          </div>
          <div className="num font-bold text-text mt-0.5">
            {p.issuedThisMonth}
          </div>
        </div>
        <div className="text-right">
          <div className="uppercase font-bold tracking-wider text-text-muted">
            Đơn giá
          </div>
          <div className="num font-bold text-text mt-0.5">
            {formatVND(p.unitPrice)}
          </div>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  icon: Icon,
  label,
  active,
  onClick,
  color,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
  onClick: () => void;
  color: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-bold transition-all"
      )}
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${color}, ${color}DD)`,
              color: "white",
              boxShadow: `0 4px 12px -2px ${color}55`,
            }
          : { color: "var(--color-text-secondary)" }
      }
    >
      <Icon size={15} strokeWidth={2.3} />
      {label}
    </button>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
  pulse,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  color: string;
  pulse?: boolean;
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
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            pulse && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div className="min-w-0">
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

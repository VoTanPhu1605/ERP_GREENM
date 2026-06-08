"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import {
  UserSquare2,
  Search,
  Plus,
  Download,
  Phone,
  Mail,
  MapPin,
  Building2,
  Briefcase,
  HardHat,
  FileSignature,
  Activity,
  TrendingUp,
  ChevronRight,
  Filter,
  Users,
  Star,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CUSTOMERS,
  PIPELINE_DEALS,
  CRM_CONTRACTS,
  CONSTRUCTION_PROJECTS,
  CRM_ACTIVITIES,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

// Customer 360 — merge data từ kinh-doanh + construction + contracts + activities
function getCustomerData(customerName: string) {
  // Match by name (some are exact, some fuzzy)
  const deals = PIPELINE_DEALS.filter((d) =>
    d.customer.toLowerCase().includes(customerName.toLowerCase().split(" ")[0]) ||
    customerName.toLowerCase().includes(d.customer.toLowerCase().split(" ")[0])
  );
  const contracts = CRM_CONTRACTS.filter((c) =>
    c.customer.toLowerCase().includes(customerName.toLowerCase().split(" ")[0]) ||
    customerName.toLowerCase().includes(c.customer.toLowerCase().split(" ")[0])
  );
  const projects = CONSTRUCTION_PROJECTS.filter((p) =>
    p.customer && (
      p.customer.toLowerCase().includes(customerName.toLowerCase().split(" ")[0]) ||
      customerName.toLowerCase().includes(p.customer.toLowerCase().split(" ")[0])
    )
  );
  const activities = CRM_ACTIVITIES.filter((a) =>
    a.customer.toLowerCase().includes(customerName.toLowerCase().split(" ")[0]) ||
    customerName.toLowerCase().includes(a.customer.toLowerCase().split(" ")[0])
  );
  return { deals, contracts, projects, activities };
}

export default function SharedCustomersPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");

  const customersWithData = useMemo(() => {
    return CUSTOMERS.map((c) => {
      const d = getCustomerData(c.name);
      const tier: "vip" | "key" | "normal" =
        c.totalRevenue >= 5_000_000_000 ? "vip" :
        c.totalRevenue >= 2_000_000_000 ? "key" : "normal";
      return { ...c, ...d, tier };
    });
  }, []);

  const filtered = useMemo(() => {
    return customersWithData.filter((c) => {
      if (typeFilter !== "all" && c.type !== typeFilter) return false;
      if (tierFilter !== "all" && c.tier !== tierFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.contactPerson.toLowerCase().includes(q) ||
          c.taxCode.includes(query)
        );
      }
      return true;
    });
  }, [customersWithData, query, typeFilter, tierFilter]);

  const stats = useMemo(() => {
    const total = CUSTOMERS.length;
    const vip = customersWithData.filter((c) => c.tier === "vip").length;
    const totalRevenue = CUSTOMERS.reduce((s, c) => s + c.totalRevenue, 0);
    const totalActiveDeals = PIPELINE_DEALS.filter((d) => !["won", "lost"].includes(d.stage)).length;
    const totalActiveContracts = CRM_CONTRACTS.filter((c) => c.status === "active").length;
    return { total, vip, totalRevenue, totalActiveDeals, totalActiveContracts };
  }, [customersWithData]);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-white"
              style={{ background: "linear-gradient(135deg, #16A34A, #0F766E)" }}
            >
              <Users size={10} strokeWidth={2.5} />
              SHARED CRM
            </span>
            <span className="text-[10px] text-text-muted">
              Truy cập từ mọi module · Kinh doanh / Construction / HSE / Admin
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Khách hàng & Đối tác
          </h1>
          <p className="text-md text-text-muted mt-1">
            Database KH chung — view 360° gồm deals, dự án thi công, hợp đồng, hoạt động
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Download size={16} />
            Xuất Excel
          </Button>
          <Button>
            <Plus size={16} />
            Thêm KH mới
          </Button>
        </div>
      </div>

      {/* Stats — cross-module */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <StatTile icon={UserSquare2} label="Tổng KH" value={stats.total} color="#16A34A" />
        <StatTile icon={Star} label="VIP" value={stats.vip} color="#F59E0B" />
        <StatTile icon={Briefcase} label="Deal đang theo" value={stats.totalActiveDeals} color="#0EA5E9" />
        <StatTile icon={HardHat} label="Dự án thi công" value={CONSTRUCTION_PROJECTS.length} color="#F97316" />
        <StatTile icon={FileSignature} label="HĐ active" value={stats.totalActiveContracts} color="#A855F7" />
      </div>

      {/* Big revenue card */}
      <Card variant="luxury" className="mb-6 overflow-hidden">
        <div
          className="relative p-5"
          style={{
            background:
              "linear-gradient(135deg, #15803D 0%, #16A34A 50%, #22C55E 100%)",
          }}
        >
          <span aria-hidden className="absolute -top-12 -right-12 w-56 h-56 rounded-full blur-3xl opacity-25" style={{ background: "#FCD34D" }} />
          <div className="relative flex items-center justify-between flex-wrap gap-4 text-white">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70">
                Tổng doanh thu tích lũy từ {stats.total} KH
              </div>
              <div className="num text-4xl font-bold leading-none mt-1">
                {(stats.totalRevenue / 1_000_000_000).toFixed(1)}{" "}
                <span className="text-lg opacity-80">tỷ ₫</span>
              </div>
              <p className="text-sm text-white/85 mt-2">
                {stats.vip} KH VIP đóng góp ~{Math.round(
                  (customersWithData.filter((c) => c.tier === "vip").reduce((s, c) => s + c.totalRevenue, 0) / stats.totalRevenue) * 100
                )}% doanh thu
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(["vip", "key", "normal"] as const).map((tier) => {
                const count = customersWithData.filter((c) => c.tier === tier).length;
                const labels = { vip: "VIP", key: "Key Accounts", normal: "Thường" };
                const colors = { vip: "#FCD34D", key: "#FFFFFF", normal: "rgba(255,255,255,0.7)" };
                return (
                  <div key={tier} className="rounded-xl bg-white/10 backdrop-blur border border-white/15 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wider font-bold text-white/70">
                      {labels[tier]}
                    </div>
                    <div className="num text-2xl font-bold mt-1" style={{ color: colors[tier] }}>
                      {count}
                    </div>
                  </div>
                );
              })}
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
              placeholder="Tìm KH theo tên, mã, người liên hệ, MST..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill active={tierFilter === "all"} onClick={() => setTierFilter("all")} label="Mọi hạng" />
            <FilterPill active={tierFilter === "vip"} onClick={() => setTierFilter("vip")} label="⭐ VIP" color="#F59E0B" />
            <FilterPill active={tierFilter === "key"} onClick={() => setTierFilter("key")} label="Key Account" color="#0EA5E9" />
          </div>
          <div className="flex items-center gap-1.5">
            <FilterPill active={typeFilter === "all"} onClick={() => setTypeFilter("all")} label="Mọi loại" />
            <FilterPill active={typeFilter === "corporate"} onClick={() => setTypeFilter("corporate")} label="Doanh nghiệp" color="#16A34A" />
            <FilterPill active={typeFilter === "investor"} onClick={() => setTypeFilter("investor")} label="Nhà đầu tư" color="#A855F7" />
          </div>
        </div>
      </Card>

      {/* Customer 360 cards */}
      <div className="space-y-3">
        {filtered.map((c) => (
          <CustomerCard360 key={c.id} customer={c} />
        ))}

        {filtered.length === 0 && (
          <Card variant="luxury" className="p-12 text-center">
            <Users size={32} className="mx-auto mb-2 text-text-muted" />
            <p className="text-sm text-text-muted">Không có KH nào khớp bộ lọc.</p>
          </Card>
        )}
      </div>
    </div>
  );
}

function CustomerCard360({ customer: c }: { customer: ReturnType<typeof getCustomerData> & typeof CUSTOMERS[0] & { tier: "vip" | "key" | "normal" } }) {
  const tierColor = c.tier === "vip" ? "#F59E0B" : c.tier === "key" ? "#0EA5E9" : "#94A3B8";
  const tierLabel = c.tier === "vip" ? "⭐ VIP" : c.tier === "key" ? "Key Account" : "Thường";

  const totalDealsValue = c.deals.reduce((s, d) => s + d.value, 0);
  const activeDeals = c.deals.filter((d) => !["won", "lost"].includes(d.stage));
  const wonDeals = c.deals.filter((d) => d.stage === "won");

  return (
    <Card variant="luxury" className="overflow-hidden hover:shadow-md transition-shadow">
      {/* Top accent */}
      <div
        className="h-1"
        style={{ background: `linear-gradient(90deg, ${tierColor}, ${tierColor}DD)` }}
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start gap-4 flex-wrap mb-4">
          <div
            className="w-14 h-14 rounded-2xl grid place-items-center text-white text-md font-bold flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${tierColor}, ${tierColor}CC)`,
              boxShadow: `0 6px 16px -4px ${tierColor}55`,
            }}
          >
            {c.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[10px] mono font-bold text-text-muted">{c.code}</span>
              <span
                className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
                style={{ background: `${tierColor}15`, color: tierColor }}
              >
                {tierLabel}
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-2 text-text-secondary">
                {c.type === "corporate" ? "Doanh nghiệp" : c.type === "investor" ? "Nhà đầu tư" : "Cá nhân"}
              </span>
            </div>
            <h3 className="text-lg font-bold text-text leading-tight">{c.name}</h3>
            <p className="text-xs text-text-muted mt-0.5">
              MST: <span className="mono font-bold">{c.taxCode}</span> · PT:{" "}
              <span className="font-bold text-text">{c.assignee}</span>
            </p>
            <div className="flex items-center gap-3 mt-2 text-[11px] text-text-secondary flex-wrap">
              <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1 hover:text-primary-700">
                <Mail size={11} />
                {c.email}
              </a>
              <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1 hover:text-primary-700">
                <Phone size={11} />
                {c.phone}
              </a>
              <span className="inline-flex items-center gap-1 text-text-muted">
                <MapPin size={11} />
                <span className="truncate max-w-[300px]">{c.address}</span>
              </span>
            </div>
          </div>

          {/* Revenue */}
          <div className="text-right flex-shrink-0">
            <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
              Doanh thu tích lũy
            </div>
            <div className="num text-2xl font-bold text-text">
              {(c.totalRevenue / 1_000_000_000).toFixed(2)} <span className="text-sm">tỷ</span>
            </div>
            <div className="text-[10px] text-text-muted mt-0.5">
              KH từ {c.createdAt.split("-").reverse().join("/")}
            </div>
          </div>
        </div>

        {/* Cross-module 360° view */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-border">
          {/* Sales (Kinh doanh) */}
          <ModuleViewCard
            icon={Briefcase}
            color="#16A34A"
            module="Kinh doanh"
            primary={`${activeDeals.length} deal đang theo`}
            secondary={
              activeDeals.length > 0
                ? `${(activeDeals.reduce((s, d) => s + d.value, 0) / 1_000_000_000).toFixed(1)} tỷ pipeline`
                : `${wonDeals.length} deal đã thắng`
            }
            href={`/kinh-doanh/leads?customer=${encodeURIComponent(c.name)}`}
          />

          {/* Construction */}
          <ModuleViewCard
            icon={HardHat}
            color="#F97316"
            module="Construction"
            primary={
              c.projects.length > 0
                ? `${c.projects.length} dự án`
                : "Chưa có dự án"
            }
            secondary={
              c.projects.length > 0
                ? `${c.projects.filter((p) => p.status === "construction" || p.status === "tc").length} đang triển khai`
                : "—"
            }
            href={`/construction/projects?customer=${encodeURIComponent(c.name)}`}
          />

          {/* Contracts */}
          <ModuleViewCard
            icon={FileSignature}
            color="#EC4899"
            module="Hợp đồng"
            primary={
              c.contracts.length > 0
                ? `${c.contracts.length} HĐ`
                : "Chưa có HĐ"
            }
            secondary={
              c.contracts.length > 0
                ? `${(c.contracts.reduce((s, ct) => s + ct.totalValue, 0) / 1_000_000_000).toFixed(1)} tỷ tổng`
                : "—"
            }
            href={`/kinh-doanh/contracts?customer=${encodeURIComponent(c.name)}`}
          />

          {/* Activities */}
          <ModuleViewCard
            icon={Activity}
            color="#0F766E"
            module="Hoạt động"
            primary={`${c.activities.length} tương tác`}
            secondary={
              c.activities.length > 0
                ? `Mới nhất ${c.activities[0].timestamp.split("T")[0].split("-").reverse().slice(0, 2).join("/")}`
                : "—"
            }
            href={`/kinh-doanh/activities?customer=${encodeURIComponent(c.name)}`}
          />
        </div>

        {/* Latest deal preview */}
        {activeDeals.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1.5 flex items-center gap-1">
              <TrendingUp size={11} />
              Cơ hội mới nhất
            </div>
            <div className="flex items-center gap-2 text-sm flex-wrap">
              <span className="font-bold text-text">{activeDeals[0].title}</span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-info-bg text-info">
                {activeDeals[0].probability}%
              </span>
              <span className="ml-auto num font-bold text-success">
                {formatVND(activeDeals[0].value)}
              </span>
            </div>
          </div>
        )}

        {c.notes && (
          <div className="mt-3 pt-3 border-t border-border text-xs text-text-secondary leading-snug italic">
            📝 {c.notes}
          </div>
        )}
      </div>
    </Card>
  );
}

function ModuleViewCard({
  icon: Icon,
  color,
  module,
  primary,
  secondary,
  href,
}: {
  icon: LucideIcon;
  color: string;
  module: string;
  primary: string;
  secondary: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-lg border border-border p-2.5 transition-all hover:-translate-y-0.5 hover:shadow-md"
      style={{
        background: `radial-gradient(ellipse 100% 60% at 0% 0%, ${color}08 0%, transparent 60%), var(--color-surface)`,
      }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <div
            className="w-7 h-7 rounded grid place-items-center text-white"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}CC)`,
              boxShadow: `0 2px 8px -2px ${color}55`,
            }}
          >
            <Icon size={13} strokeWidth={2.4} />
          </div>
          <span
            className="text-[9px] uppercase tracking-wider font-bold"
            style={{ color }}
          >
            {module}
          </span>
        </div>
        <ChevronRight size={12} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="text-sm font-bold text-text leading-tight">{primary}</div>
      <div className="text-[10px] text-text-muted mt-0.5">{secondary}</div>
    </Link>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-3 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div aria-hidden className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-3xl opacity-15" style={{ background: color }} />
      <div className="relative flex items-center gap-2.5">
        <div
          className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 10px -3px ${color}55`,
          }}
        >
          <Icon size={15} strokeWidth={2.3} />
        </div>
        <div>
          <div className="text-[9px] uppercase font-bold tracking-wider text-text-muted">{label}</div>
          <div className="num text-xl font-bold leading-none mt-0.5" style={{ color }}>{value}</div>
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

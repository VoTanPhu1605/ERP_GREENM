"use client";

import { useState, useMemo } from "react";
import {
  Boxes,
  Plus,
  Search,
  Download,
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Edit2,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Package,
  Wind,
  Settings2,
  Cable,
  Cog,
  Wrench,
  Cylinder,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  OPS_INVENTORY,
  OPS_INV_MOVEMENTS,
  type InventoryItem,
  type InvCategory,
  type InvMovement,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

type Tab = "stock" | "movements";

const CATEGORY_CONFIG: Record<
  InvCategory,
  { label: string; icon: LucideIcon; color: string }
> = {
  "ac-unit": { label: "Dàn lạnh/nóng", icon: Wind, color: "#0EA5E9" },
  duct: { label: "Ống gió", icon: Cylinder, color: "#A855F7" },
  pipe: { label: "Ống đồng", icon: Settings2, color: "#16A34A" },
  wire: { label: "Cáp điện", icon: Cable, color: "#F59E0B" },
  valve: { label: "Van", icon: Cog, color: "#DC2626" },
  fitting: { label: "Phụ kiện", icon: Wrench, color: "#EC4899" },
  consumable: { label: "Tiêu hao", icon: Package, color: "#0F766E" },
  "spare-part": { label: "Phụ tùng", icon: Wrench, color: "#7C3AED" },
};

export default function InventoryPage() {
  const [tab, setTab] = useState<Tab>("stock");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [warehouseFilter, setWarehouseFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return OPS_INVENTORY.filter((i) => {
      if (statusFilter !== "all" && i.status !== statusFilter) return false;
      if (warehouseFilter !== "all" && i.warehouse !== warehouseFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          i.name.toLowerCase().includes(q) ||
          i.sku.toLowerCase().includes(q) ||
          i.location.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, statusFilter, warehouseFilter]);

  const stats = {
    total: OPS_INVENTORY.length,
    out: OPS_INVENTORY.filter((i) => i.status === "out").length,
    low: OPS_INVENTORY.filter((i) => i.status === "low").length,
    totalValue: OPS_INVENTORY.reduce((s, i) => s + i.inStock * i.unitPrice, 0),
    movements30d: OPS_INVENTORY.reduce((s, i) => s + i.movements30d, 0),
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Kho vật tư
          </h1>
          <p className="text-md text-text-muted mt-1">
            {OPS_INVENTORY.length} SKU · Giá trị{" "}
            <span className="font-bold text-text num">
              {(stats.totalValue / 1_000_000_000).toFixed(2)} tỷ ₫
            </span>{" "}
            · {stats.movements30d.toLocaleString("vi-VN")} lượt giao dịch/30d
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Download size={16} />
            Báo cáo kho
          </Button>
          <Button>
            <Plus size={16} />
            Tạo phiếu IO
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat icon={Boxes} label="Tổng SKU" value={stats.total} color="#16A34A" />
        <Stat
          icon={AlertCircle}
          label="Sắp hết"
          value={stats.low}
          color="#F59E0B"
          pulse={stats.low > 0}
        />
        <Stat
          icon={AlertTriangle}
          label="Hết hàng"
          value={stats.out}
          color="#DC2626"
          pulse={stats.out > 0}
        />
        <Stat
          icon={Package}
          label="Giao dịch 30d"
          value={stats.movements30d}
          color="#0EA5E9"
          large
        />
      </div>

      {/* Tabs */}
      <div className="mb-6 inline-flex items-center gap-1 p-1 bg-surface-2 rounded-xl border border-border">
        <TabButton
          icon={Boxes}
          label="Tồn kho"
          active={tab === "stock"}
          onClick={() => setTab("stock")}
          color="#16A34A"
        />
        <TabButton
          icon={ArrowRight}
          label="Giao dịch (IO)"
          active={tab === "movements"}
          onClick={() => setTab("movements")}
          color="#0EA5E9"
        />
      </div>

      {tab === "stock" && (
        <>
          {/* Filter */}
          <Card variant="luxury" className="mb-6">
            <div className="p-4 flex items-center gap-3 flex-wrap">
              <div className="relative flex-1 min-w-[240px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  placeholder="Tìm theo SKU, tên, vị trí..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
                />
              </div>
              <Select
                label="Trạng thái"
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: "all", label: "Tất cả" },
                  { value: "ok", label: "Đủ" },
                  { value: "low", label: "Sắp hết" },
                  { value: "out", label: "Hết hàng" },
                  { value: "excess", label: "Dư thừa" },
                ]}
              />
              <Select
                label="Kho"
                value={warehouseFilter}
                onChange={setWarehouseFilter}
                options={[
                  { value: "all", label: "Tất cả" },
                  { value: "HCM", label: "TP.HCM" },
                  { value: "HN", label: "Hà Nội" },
                  { value: "Cong-truong", label: "Công trường" },
                ]}
              />
            </div>
          </Card>

          {/* Table */}
          <Card variant="luxury" className="overflow-hidden">
            <CardHeader>
              <CardTitle>Tồn kho</CardTitle>
              <span className="text-sm text-text-muted">
                {filtered.length}/{OPS_INVENTORY.length}
              </span>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-bg-subtle">
                    <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2.5">
                      SKU & Tên
                    </th>
                    <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                      Vị trí
                    </th>
                    <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                      Tồn
                    </th>
                    <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                      Reserved
                    </th>
                    <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                      Available
                    </th>
                    <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                      Đơn giá
                    </th>
                    <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                      Giá trị
                    </th>
                    <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                      Trạng thái
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <InventoryRow key={p.id} item={p} />
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {tab === "movements" && <MovementsTab />}
    </div>
  );
}

function InventoryRow({ item: p }: { item: InventoryItem }) {
  const cat = CATEGORY_CONFIG[p.category];
  const CatIcon = cat.icon;
  const statusColor =
    p.status === "out"
      ? "#DC2626"
      : p.status === "low"
        ? "#F59E0B"
        : p.status === "excess"
          ? "#0EA5E9"
          : "#16A34A";
  const statusLabel =
    p.status === "out"
      ? "Hết"
      : p.status === "low"
        ? "Sắp hết"
        : p.status === "excess"
          ? "Dư thừa"
          : "Đủ";

  return (
    <tr className="border-b border-border last:border-0 hover:bg-surface-2/40">
      <td className="px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-md grid place-items-center text-white flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${cat.color}, ${cat.color}CC)` }}
          >
            <CatIcon size={14} strokeWidth={2.3} />
          </div>
          <div>
            <div className="text-[10px] mono font-bold text-text-muted">
              {p.sku}
            </div>
            <div className="text-sm font-bold text-text leading-tight">
              {p.name}
            </div>
          </div>
        </div>
      </td>
      <td className="px-3 py-3 text-xs text-text-secondary">
        <div>{p.location}</div>
        <div className="text-[10px] text-text-muted">
          Kho {p.warehouse}
        </div>
      </td>
      <td className="px-3 py-3 text-right">
        <div className="num text-sm font-bold text-text">
          {p.inStock}
        </div>
        <div className="text-[10px] text-text-muted">{p.unit}</div>
      </td>
      <td className="px-3 py-3 text-right num text-sm text-warning font-bold">
        {p.reserved}
      </td>
      <td className="px-3 py-3 text-right">
        <span
          className={cn(
            "num text-sm font-bold",
            p.available < 0
              ? "text-danger"
              : p.available <= p.minStock
                ? "text-warning"
                : "text-success"
          )}
        >
          {p.available}
        </span>
      </td>
      <td className="px-3 py-3 text-right num text-xs text-text-secondary">
        {formatVND(p.unitPrice)}
      </td>
      <td className="px-3 py-3 text-right num text-sm font-bold text-text">
        {formatVND(p.inStock * p.unitPrice)}
      </td>
      <td className="px-3 py-3 text-center">
        <span
          className={cn(
            "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold",
            p.status === "out" && "animate-pulse"
          )}
          style={{ background: `${statusColor}15`, color: statusColor }}
        >
          {statusLabel}
        </span>
      </td>
    </tr>
  );
}

function MovementsTab() {
  return (
    <Card variant="luxury" className="overflow-hidden">
      <CardHeader>
        <div>
          <CardTitle>Giao dịch nhập / xuất / chuyển kho</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            {OPS_INV_MOVEMENTS.length} giao dịch gần đây
          </p>
        </div>
      </CardHeader>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-bg-subtle">
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2.5">
                Thời điểm
              </th>
              <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                Loại
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                Vật tư
              </th>
              <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                SL
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                Từ / Tới
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                Người thực hiện
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                Chứng từ
              </th>
            </tr>
          </thead>
          <tbody>
            {OPS_INV_MOVEMENTS.map((m) => (
              <MovementRow key={m.id} movement={m} />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function MovementRow({ movement: m }: { movement: InvMovement }) {
  const isIn = m.type === "in";
  const isOut = m.type === "out";
  const isTransfer = m.type === "transfer";
  const color = isIn
    ? "#16A34A"
    : isOut
      ? "#F97316"
      : isTransfer
        ? "#0EA5E9"
        : "#94A3B8";
  const ArrowIcon = isIn ? ArrowDownRight : isOut ? ArrowUpRight : isTransfer ? ArrowRight : Edit2;
  const label = isIn ? "NHẬP" : isOut ? "XUẤT" : isTransfer ? "CHUYỂN" : "ĐIỀU CHỈNH";

  return (
    <tr className="border-b border-border last:border-0 hover:bg-surface-2/40">
      <td className="px-4 py-3 text-xs">
        <div className="font-bold text-text num">
          {m.date.split("-").reverse().slice(0, 2).join("/")}
        </div>
        <div className="text-[10px] text-text-muted mono">{m.time}</div>
      </td>
      <td className="px-3 py-3 text-center">
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
          style={{ background: `${color}15`, color: color }}
        >
          <ArrowIcon size={11} strokeWidth={2.5} />
          {label}
        </span>
      </td>
      <td className="px-3 py-3">
        <div className="text-sm font-bold text-text leading-tight">
          {m.itemName}
        </div>
        <div className="text-[10px] mono text-text-muted">{m.sku}</div>
      </td>
      <td className="px-3 py-3 text-right">
        <div
          className="num text-sm font-bold"
          style={{ color: m.qty < 0 ? "#DC2626" : "var(--color-text)" }}
        >
          {m.qty > 0 ? "+" : ""}
          {m.qty}
        </div>
        <div className="text-[10px] text-text-muted">{m.unit}</div>
      </td>
      <td className="px-3 py-3 text-xs text-text-secondary">
        {m.fromLocation && (
          <div className="text-[11px]">
            <span className="text-text-muted">Từ:</span>{" "}
            <span className="font-semibold">{m.fromLocation}</span>
          </div>
        )}
        {m.toLocation && (
          <div className="text-[11px]">
            <span className="text-text-muted">Tới:</span>{" "}
            <span className="font-semibold">{m.toLocation}</span>
          </div>
        )}
        {m.project && (
          <div className="text-[10px] text-primary-700 font-bold mt-0.5">
            ▸ {m.project}
          </div>
        )}
      </td>
      <td className="px-3 py-3 text-xs font-semibold text-text">
        {m.performer}
      </td>
      <td className="px-3 py-3 text-xs mono font-bold text-primary-700">
        {m.refDoc ?? "—"}
      </td>
    </tr>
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
  large,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  color: string;
  pulse?: boolean;
  large?: boolean;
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
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            {label}
          </div>
          <div className="num text-2xl font-bold leading-none mt-1" style={{ color }}>
            {large ? value.toLocaleString("vi-VN") : value}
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
        <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
      </div>
    </div>
  );
}

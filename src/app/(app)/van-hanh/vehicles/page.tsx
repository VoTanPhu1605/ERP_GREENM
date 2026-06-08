"use client";

import { useState, useMemo } from "react";
import {
  Truck,
  Plus,
  Search,
  MapPin,
  User,
  Fuel,
  Gauge,
  AlertCircle,
  CheckCircle2,
  Phone,
  Calendar,
  Activity,
  ChevronDown,
  type LucideIcon,
  Car,
  Bike,
  Wrench,
  Pause,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  OPS_VEHICLES,
  type Vehicle,
  type VehicleStatus,
  type VehicleType,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const TYPE_CONFIG: Record<VehicleType, { label: string; icon: LucideIcon }> = {
  pickup: { label: "Bán tải", icon: Truck },
  van: { label: "Van", icon: Truck },
  truck: { label: "Tải nặng", icon: Truck },
  motorbike: { label: "Xe máy", icon: Bike },
  sedan: { label: "Sedan", icon: Car },
};

const STATUS_CONFIG: Record<
  VehicleStatus,
  { label: string; color: string; icon: LucideIcon }
> = {
  active: { label: "Sẵn sàng", color: "#16A34A", icon: CheckCircle2 },
  "in-trip": { label: "Đang chạy", color: "#0EA5E9", icon: Activity },
  maintenance: { label: "Bảo dưỡng", color: "#F59E0B", icon: Wrench },
  garage: { label: "Trong garage", color: "#94A3B8", icon: Pause },
  "out-of-service": { label: "Ngừng KD", color: "#DC2626", icon: AlertCircle },
};

export default function VehiclesPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return OPS_VEHICLES.filter((v) => {
      if (statusFilter !== "all" && v.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          v.plate.toLowerCase().includes(q) ||
          v.name.toLowerCase().includes(q) ||
          v.brand.toLowerCase().includes(q) ||
          (v.driver?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [query, statusFilter]);

  const stats = {
    total: OPS_VEHICLES.length,
    active: OPS_VEHICLES.filter((v) => v.status === "active").length,
    inTrip: OPS_VEHICLES.filter((v) => v.status === "in-trip").length,
    maintenance: OPS_VEHICLES.filter((v) => v.status === "maintenance").length,
    totalKm: OPS_VEHICLES.reduce((s, v) => s + v.monthlyKm, 0),
    totalFuel: OPS_VEHICLES.reduce((s, v) => s + v.monthlyFuelCost, 0),
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Phương tiện
          </h1>
          <p className="text-md text-text-muted mt-1">
            {OPS_VEHICLES.length} xe ·{" "}
            <span className="font-bold">{stats.totalKm.toLocaleString("vi-VN")}</span>{" "}
            km/tháng · Nhiên liệu{" "}
            <span className="font-bold">{(stats.totalFuel / 1_000_000).toFixed(1)}M ₫</span>
          </p>
        </div>
        <Button>
          <Plus size={16} />
          Thêm phương tiện
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat icon={Truck} label="Tổng xe" value={stats.total} color="#16A34A" />
        <Stat icon={Activity} label="Đang chạy" value={stats.inTrip} color="#0EA5E9" />
        <Stat icon={Wrench} label="Bảo dưỡng" value={stats.maintenance} color="#F59E0B" pulse={stats.maintenance > 0} />
        <Stat
          icon={Gauge}
          label="KM tháng"
          value={`${(stats.totalKm / 1000).toFixed(1)}k`}
          color="#A855F7"
          textValue
        />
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
              placeholder="Tìm theo biển số, tên xe, tài xế..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill active={statusFilter === "all"} onClick={() => setStatusFilter("all")} label="Tất cả" />
            {(Object.keys(STATUS_CONFIG) as VehicleStatus[]).map((k) => {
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

      {/* Vehicle grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((v) => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
    </div>
  );
}

function VehicleCard({ vehicle: v }: { vehicle: Vehicle }) {
  const type = TYPE_CONFIG[v.type];
  const status = STATUS_CONFIG[v.status];
  const TypeIcon = type.icon;
  const StatusIcon = status.icon;
  const fuelColor =
    v.fuelLevel < 30 ? "#DC2626" : v.fuelLevel < 50 ? "#F59E0B" : "#16A34A";

  // Days until insurance expires
  const insuranceDate = new Date(v.insuranceEnd);
  const insuranceDays = Math.ceil(
    (insuranceDate.getTime() - new Date("2026-05-12").getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const insuranceWarning = insuranceDays < 60;

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border bg-surface p-4 transition-all hover:-translate-y-1 hover:shadow-luxury"
      style={{
        background: `radial-gradient(ellipse 100% 60% at 0% 0%, ${status.color}08 0%, transparent 60%), var(--color-surface)`,
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, ${status.color}, ${status.color}CC)`,
        }}
      />

      {/* Header */}
      <div className="relative flex items-start gap-3 mt-1">
        <div
          className="w-12 h-12 rounded-xl grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${status.color}, ${status.color}CC)`,
            boxShadow: `0 4px 12px -3px ${status.color}55`,
          }}
        >
          <TypeIcon size={20} strokeWidth={2.3} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
            <span className="text-[10px] mono font-bold px-1.5 py-0.5 bg-text/85 text-white rounded">
              {v.plate}
            </span>
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{ background: `${status.color}15`, color: status.color }}
            >
              <StatusIcon size={10} strokeWidth={2.6} />
              {status.label}
            </span>
          </div>
          <h3 className="text-md font-bold text-text leading-tight truncate">
            {v.name}
          </h3>
          <p className="text-[11px] text-text-muted truncate">
            {v.brand} {v.model} · {v.year} · {type.label}
          </p>
        </div>
      </div>

      {/* Current location */}
      <div className="mt-3 flex items-start gap-2 text-xs">
        <MapPin
          size={13}
          className="text-text-muted flex-shrink-0 mt-0.5"
        />
        <div className="flex-1 min-w-0">
          <div className="text-text font-semibold leading-tight">
            {v.destination ?? v.currentLocation}
          </div>
          {v.destination && (
            <div className="text-[10px] text-text-muted mt-0.5 truncate">
              Vị trí: {v.currentLocation}
            </div>
          )}
        </div>
      </div>

      {/* Driver */}
      {v.driver && (
        <div className="mt-2 flex items-center gap-2 text-xs">
          <User size={13} className="text-text-muted flex-shrink-0" />
          <span className="text-text font-semibold flex-1 truncate">
            {v.driver}
          </span>
          {v.driverPhone && (
            <a
              href={`tel:${v.driverPhone}`}
              className="inline-flex items-center gap-1 text-[10px] mono font-bold text-primary-700 hover:underline"
            >
              <Phone size={10} />
              {v.driverPhone}
            </a>
          )}
        </div>
      )}

      {/* Fuel + Odo */}
      <div className="mt-3 pt-3 border-t border-border grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-text-muted mb-0.5">
            <Fuel size={10} />
            Nhiên liệu
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-surface-3 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${v.fuelLevel}%`,
                  background: `linear-gradient(90deg, ${fuelColor}, ${fuelColor}CC)`,
                }}
              />
            </div>
            <span className="num text-sm font-bold" style={{ color: fuelColor }}>
              {v.fuelLevel}%
            </span>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-text-muted mb-0.5">
            <Gauge size={10} />
            Odo
          </div>
          <div className="text-sm font-bold text-text num">
            {v.odoKm.toLocaleString("vi-VN")} km
          </div>
        </div>
      </div>

      {/* Monthly + Service */}
      <div className="mt-3 pt-3 border-t border-border grid grid-cols-2 gap-3 text-[10px]">
        <div>
          <div className="uppercase font-bold tracking-wider text-text-muted">
            KM/tháng
          </div>
          <div className="num text-sm font-bold text-text">
            {v.monthlyKm.toLocaleString("vi-VN")}
          </div>
        </div>
        <div className="text-right">
          <div className="uppercase font-bold tracking-wider text-text-muted">
            Nhiên liệu/T
          </div>
          <div className="num text-sm font-bold text-text">
            {formatVND(v.monthlyFuelCost)}
          </div>
        </div>
      </div>

      {/* Warnings */}
      {insuranceWarning && (
        <div className="mt-3 p-2 rounded-lg bg-warning-bg/60 border border-warning/30 flex items-center gap-2">
          <AlertCircle size={12} className="text-warning flex-shrink-0" />
          <span className="text-[11px] text-text-secondary">
            Bảo hiểm hết hạn{" "}
            <span className="font-bold">
              {v.insuranceEnd.split("-").reverse().join("/")}
            </span>{" "}
            ({insuranceDays} ngày)
          </span>
        </div>
      )}
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
  pulse,
  textValue,
}: {
  icon: LucideIcon;
  label: string;
  value: number | string;
  color: string;
  pulse?: boolean;
  textValue?: boolean;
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
          <div
            className={cn("font-bold leading-none mt-1", textValue ? "text-xl" : "num text-2xl")}
            style={{ color }}
          >
            {value}
          </div>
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

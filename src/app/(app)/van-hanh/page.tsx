"use client";

import {
  Workflow,
  Wrench,
  Truck,
  Boxes,
  Settings,
  AlertTriangle,
  TrendingUp,
  Activity,
  Fuel,
  Package,
  Clock,
  CheckCircle2,
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Line,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  OPS_KPIS,
  OPS_EQUIPMENT,
  OPS_VEHICLES,
  OPS_MAINTENANCE,
  OPS_INVENTORY,
  OPS_INV_MOVEMENTS,
  OPS_EQUIPMENT_UTILIZATION,
  OPS_FUEL_TREND,
  OPS_INV_BY_CATEGORY,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function VanHanhOverviewPage() {
  const overdueMaintenance = OPS_MAINTENANCE.filter((m) => m.status === "overdue");
  const inProgressMaint = OPS_MAINTENANCE.filter((m) => m.status === "in-progress");
  const lowStock = OPS_INVENTORY.filter((i) => i.status === "low" || i.status === "out");
  const inTripVehicles = OPS_VEHICLES.filter((v) => v.status === "in-trip");
  const recentMovements = OPS_INV_MOVEMENTS.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <div className="relative mb-6 rounded-2xl overflow-hidden">
        <div
          className="relative p-6"
          style={{
            background:
              "linear-gradient(135deg, #C2410C 0%, #EA580C 50%, #FB923C 100%)",
          }}
        >
          <span
            aria-hidden
            className="absolute -top-10 -right-10 w-72 h-72 rounded-full blur-3xl opacity-25"
            style={{ background: "#FCD34D" }}
          />
          <span
            aria-hidden
            className="absolute -bottom-10 left-1/3 w-56 h-56 rounded-full blur-3xl opacity-15"
            style={{ background: "#F87171" }}
          />

          <div className="relative flex items-start justify-between gap-4 flex-wrap text-white">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] bg-white/15 backdrop-blur">
                  <Workflow size={10} strokeWidth={2.5} />
                  OPERATIONS
                </span>
                {(OPS_KPIS.maintOverdue + OPS_KPIS.invLowStock) > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-warning-300/30 text-warning-100 border border-warning-300/40">
                    <AlertTriangle size={10} strokeWidth={2.5} />
                    {OPS_KPIS.maintOverdue + OPS_KPIS.invLowStock} cảnh báo
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold tracking-tight">
                Tổng quan Vận hành
              </h1>
              <p className="text-md mt-1 text-white/85">
                Thiết bị · Phương tiện · Bảo trì · Kho vật tư — giám sát realtime
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="bg-white/10 text-white hover:bg-white/20 border border-white/15">
                <TrendingUp size={16} />
                Báo cáo tháng
              </Button>
              <Button className="bg-white text-warning hover:bg-white/95 shadow-md">
                <Settings size={16} />
                Lên lịch bảo trì
              </Button>
            </div>
          </div>

          {/* Hero stats inline */}
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            <HeroStat
              label="Thiết bị đang dùng"
              value={`${OPS_KPIS.equipmentInUse}/${OPS_KPIS.totalEquipment}`}
              hint={`Utilization TB ${OPS_KPIS.avgUtilization}%`}
            />
            <HeroStat
              label="Xe đang vận hành"
              value={`${OPS_KPIS.vehiclesInTrip}/${OPS_KPIS.totalVehicles}`}
              hint={`${OPS_KPIS.totalKm.toLocaleString("vi-VN")} km / tháng`}
            />
            <HeroStat
              label="Quỹ kho vật tư"
              value={`${(OPS_KPIS.invValue / 1_000_000_000).toFixed(2)} tỷ ₫`}
              hint={`${OPS_KPIS.invItems} SKU · ${OPS_KPIS.invLowStock} cần đặt`}
              alert={OPS_KPIS.invLowStock > 0}
            />
            <HeroStat
              label="Nhiên liệu T5"
              value={`${(OPS_KPIS.fuelCostMonth / 1_000_000).toFixed(1)}M ₫`}
              hint="6 xe diesel + 2 xăng"
            />
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          icon={Wrench}
          label="Thiết bị tổng"
          value={OPS_KPIS.totalEquipment.toString()}
          delta={`${OPS_KPIS.equipmentBroken} cần xử lý`}
          color="#0EA5E9"
        />
        <KpiCard
          icon={Truck}
          label="Phương tiện"
          value={OPS_KPIS.totalVehicles.toString()}
          delta={`${OPS_KPIS.vehiclesMaintenance} đang bảo dưỡng`}
          color="#16A34A"
        />
        <KpiCard
          icon={Settings}
          label="Bảo trì sắp tới"
          value={OPS_KPIS.maintScheduled.toString()}
          delta={`${OPS_KPIS.maintOverdue} quá hạn`}
          color="#A855F7"
          alert={OPS_KPIS.maintOverdue > 0}
        />
        <KpiCard
          icon={Package}
          label="SKU cảnh báo"
          value={OPS_KPIS.invLowStock.toString()}
          delta="cần đặt thêm"
          color="#DC2626"
          alert={OPS_KPIS.invLowStock > 0}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Equipment utilization 7d */}
        <Card variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>Tỷ lệ sử dụng thiết bị 7 ngày</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Đỉnh{" "}
                <span className="font-bold text-success num">81%</span> hôm
                qua
              </p>
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={OPS_EQUIPMENT_UTILIZATION}
                margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  dy={6}
                />
                <YAxis
                  stroke="var(--color-text-muted)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={30}
                  unit="%"
                />
                <Tooltip cursor={{ fill: "var(--color-surface-2)" }} content={<ChartTooltip />} />
                <Bar dataKey="utilization" radius={[4, 4, 0, 0]} barSize={28}>
                  {OPS_EQUIPMENT_UTILIZATION.map((d, i) => (
                    <Cell
                      key={i}
                      fill={
                        d.utilization >= 70
                          ? "#16A34A"
                          : d.utilization >= 40
                            ? "#F59E0B"
                            : "#94A3B8"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Fuel + KM 6 months */}
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Chi phí nhiên liệu vs KM lăn bánh</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                T5/2026:{" "}
                <span className="font-bold text-text num">
                  {formatVND(OPS_KPIS.fuelCostMonth)}
                </span>{" "}
                · {OPS_KPIS.totalKm.toLocaleString("vi-VN")} km
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Legend2 color="#F97316" label="Chi phí (M₫)" />
              <Legend2 color="#0EA5E9" label="KM (ngàn)" />
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={200}>
              <ComposedChart
                data={OPS_FUEL_TREND}
                margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  dy={6}
                />
                <YAxis
                  yAxisId="left"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Bar
                  yAxisId="left"
                  dataKey="cost"
                  fill="#F97316"
                  radius={[4, 4, 0, 0]}
                  barSize={24}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="km"
                  stroke="#0EA5E9"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#0EA5E9", stroke: "#fff", strokeWidth: 2 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Inventory composition + alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Giá trị kho theo nhóm</CardTitle>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={OPS_INV_BY_CATEGORY}
                  dataKey="value"
                  nameKey="category"
                  innerRadius={40}
                  outerRadius={75}
                  paddingAngle={2}
                  stroke="var(--color-surface)"
                  strokeWidth={2}
                >
                  {OPS_INV_BY_CATEGORY.map((d) => (
                    <Cell key={d.category} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 space-y-1.5">
              {OPS_INV_BY_CATEGORY.map((d) => (
                <div key={d.category} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-sm flex-shrink-0"
                      style={{ background: d.color }}
                    />
                    <span className="text-text-secondary truncate">{d.category}</span>
                  </div>
                  <span className="font-bold text-text num text-[11px]">
                    {(d.value / 1_000_000).toFixed(0)}M
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Alerts panel */}
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle size={17} className="text-warning" />
              <CardTitle>Cảnh báo cần xử lý</CardTitle>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-danger bg-danger-bg px-2 py-0.5 rounded">
              {overdueMaintenance.length + lowStock.length} mục
            </span>
          </CardHeader>
          <div className="divide-y divide-border max-h-[300px] overflow-y-auto">
            {overdueMaintenance.map((m) => (
              <AlertRow
                key={m.id}
                icon={Settings}
                color="#A855F7"
                title={`Bảo trì quá hạn: ${m.assetName}`}
                description={m.description}
                meta={`${m.code} · Lịch ${m.scheduledDate.split("-").reverse().join("/")}`}
                action="Lên lịch lại"
              />
            ))}
            {lowStock.map((p) => (
              <AlertRow
                key={p.id}
                icon={Package}
                color={p.status === "out" ? "#DC2626" : "#F59E0B"}
                title={`${p.status === "out" ? "HẾT" : "Sắp hết"}: ${p.name}`}
                description={`Tồn: ${p.inStock} ${p.unit} · Min: ${p.minStock} · Reserved: ${p.reserved}`}
                meta={`${p.sku} · Kho ${p.warehouse}`}
                action="Đặt hàng"
              />
            ))}
          </div>
        </Card>
      </div>

      {/* Live ops feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vehicles in trip */}
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Truck size={17} className="text-success" />
              <CardTitle>Xe đang vận hành</CardTitle>
            </div>
            <a href="/van-hanh/vehicles" className="text-xs font-bold text-primary-700 hover:underline">
              Xem tất cả →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[360px] overflow-y-auto">
            {inTripVehicles.map((v) => (
              <div key={v.id} className="px-5 py-3 flex items-center gap-3 hover:bg-surface-2/40">
                <div
                  className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #16A34A, #15803D)",
                  }}
                >
                  <Truck size={16} strokeWidth={2.3} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-text">{v.name}</span>
                    <span className="text-[10px] mono font-bold bg-surface-2 px-1.5 py-0.5 rounded">
                      {v.plate}
                    </span>
                  </div>
                  <div className="text-[11px] text-text-muted mt-0.5 flex items-center gap-1 truncate">
                    <ArrowRight size={9} />
                    {v.destination ?? v.currentLocation}
                  </div>
                  <div className="text-[10px] text-text-muted mt-0.5">
                    Tài xế: <span className="font-semibold">{v.driver}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="flex items-center gap-1 text-xs">
                    <Fuel size={10} className="text-text-muted" />
                    <span
                      className={cn(
                        "num font-bold",
                        v.fuelLevel < 30 ? "text-danger" : v.fuelLevel < 50 ? "text-warning" : "text-success"
                      )}
                    >
                      {v.fuelLevel}%
                    </span>
                  </div>
                  <div className="text-[10px] text-text-muted mt-0.5 num">
                    {v.odoKm.toLocaleString("vi-VN")} km
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Inventory movements */}
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity size={17} className="text-primary-700" />
              <CardTitle>Hoạt động kho gần đây</CardTitle>
            </div>
            <a href="/van-hanh/inventory" className="text-xs font-bold text-primary-700 hover:underline">
              Xem kho →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[360px] overflow-y-auto">
            {recentMovements.map((m) => {
              const isIn = m.type === "in";
              const isOut = m.type === "out";
              const color = isIn ? "#16A34A" : isOut ? "#F97316" : m.type === "transfer" ? "#0EA5E9" : "#94A3B8";
              const ArrowIcon = isIn ? ArrowDownRight : isOut ? ArrowUpRight : ArrowRight;
              const label = isIn ? "NHẬP" : isOut ? "XUẤT" : m.type === "transfer" ? "CHUYỂN" : "ĐIỀU CHỈNH";
              return (
                <div key={m.id} className="px-5 py-3 flex items-center gap-3 hover:bg-surface-2/40">
                  <div
                    className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${color}, ${color}CC)` }}
                  >
                    <ArrowIcon size={15} strokeWidth={2.4} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                        style={{ background: `${color}15`, color: color }}
                      >
                        {label}
                      </span>
                      <span className="text-sm font-bold text-text">
                        {Math.abs(m.qty)} {m.unit} {m.itemName}
                      </span>
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5 truncate">
                      {m.toLocation && <>→ {m.toLocation} · </>}
                      <span className="mono">{m.refDoc}</span>
                      {m.performer && <> · {m.performer}</>}
                    </div>
                  </div>
                  <div className="text-[10px] text-text-muted whitespace-nowrap">
                    {m.time}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ============ Sub-components ============
function HeroStat({
  label,
  value,
  hint,
  alert,
}: {
  label: string;
  value: string;
  hint?: string;
  alert?: boolean;
}) {
  return (
    <div className="rounded-xl bg-white/10 backdrop-blur border border-white/15 p-3 relative overflow-hidden">
      {alert && (
        <span
          aria-hidden
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-warning-300 animate-pulse"
        />
      )}
      <div className="text-[10px] uppercase tracking-wider font-bold text-white/70">
        {label}
      </div>
      <div className="num text-2xl font-bold leading-none mt-1">{value}</div>
      {hint && <div className="text-[10px] text-white/60 mt-1">{hint}</div>}
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  color,
  alert,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  delta: string;
  color: string;
  alert?: boolean;
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border p-4 luxury-edge transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            alert && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 6px 14px -3px ${color}50`,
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
          <div className="text-[10px] text-text-muted mt-0.5">{delta}</div>
        </div>
      </div>
    </div>
  );
}

function AlertRow({
  icon: Icon,
  color,
  title,
  description,
  meta,
  action,
}: {
  icon: LucideIcon;
  color: string;
  title: string;
  description: string;
  meta: string;
  action: string;
}) {
  return (
    <div className="px-5 py-3 flex items-start gap-3 hover:bg-surface-2/40">
      <div
        className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${color}, ${color}CC)` }}
      >
        <Icon size={15} strokeWidth={2.3} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-bold text-text leading-tight">{title}</div>
        <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
          {description}
        </div>
        <div className="text-[10px] text-text-muted mt-0.5 mono">{meta}</div>
      </div>
      <button
        className="px-2 h-7 rounded text-[11px] font-bold text-white whitespace-nowrap flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}DD)`,
        }}
      >
        {action}
      </button>
    </div>
  );
}

function Legend2({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
      <span className="font-bold text-text-secondary">{label}</span>
    </span>
  );
}

"use client";

import { useState } from "react";
import {
  Briefcase,
  HardHat,
  Users,
  ShieldCheck,
  MessageCircle,
  LayoutGrid,
  Settings,
  Crown,
  UserPlus,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowUpDown,
  Database,
  Activity,
  HardDrive,
  Power,
  ChevronRight,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  ADMIN_MODULE_CONFIGS,
  ADMIN_USERS,
  type AdminModuleConfig,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase,
  HardHat,
  Users,
  ShieldCheck,
  MessageCircle,
};

const HEALTH_CONFIG = {
  healthy: { label: "Tốt", color: "#16A34A", icon: CheckCircle2 },
  warning: { label: "Cảnh báo", color: "#F59E0B", icon: AlertCircle },
  issue: { label: "Sự cố", color: "#DC2626", icon: XCircle },
};

export default function AdminModulesPage() {
  const [selectedId, setSelectedId] = useState<string>(
    ADMIN_MODULE_CONFIGS[0].moduleId
  );

  const selected = ADMIN_MODULE_CONFIGS.find(
    (m) => m.moduleId === selectedId
  )!;

  const enabledCount = ADMIN_MODULE_CONFIGS.filter((m) => m.enabled).length;
  const totalUsers = ADMIN_MODULE_CONFIGS.reduce(
    (s, m) => s + m.activeUsers,
    0
  );
  const totalRecords = ADMIN_MODULE_CONFIGS.reduce(
    (s, m) => s + m.totalRecords,
    0
  );
  const totalStorage = ADMIN_MODULE_CONFIGS.reduce(
    (s, m) => s + m.storageGb,
    0
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Module nghiệp vụ
          </h1>
          <p className="text-md text-text-muted mt-1">
            {enabledCount}/{ADMIN_MODULE_CONFIGS.length} module đang hoạt động ·
            Cấu hình runtime, người phụ trách, tính năng
          </p>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiTile
          icon={LayoutGrid}
          label="Module bật"
          value={`${enabledCount}/${ADMIN_MODULE_CONFIGS.length}`}
          color="#16A34A"
        />
        <KpiTile
          icon={Activity}
          label="User đang dùng"
          value={totalUsers.toString()}
          color="#0EA5E9"
        />
        <KpiTile
          icon={Database}
          label="Tổng records"
          value={totalRecords.toLocaleString("vi-VN")}
          color="#A855F7"
        />
        <KpiTile
          icon={HardDrive}
          label="Dung lượng"
          value={`${totalStorage.toFixed(1)} GB`}
          color="#F59E0B"
        />
      </div>

      {/* Main: cards grid + detail */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_440px] gap-6">
        {/* Module cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ADMIN_MODULE_CONFIGS.map((m) => {
            const Icon = ICON_MAP[m.icon] ?? LayoutGrid;
            const isActive = selectedId === m.moduleId;
            const health = HEALTH_CONFIG[m.health];
            const HealthIcon = health.icon;

            return (
              <button
                key={m.moduleId}
                onClick={() => setSelectedId(m.moduleId)}
                className={cn(
                  "relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-300",
                  isActive
                    ? "border-border-strong shadow-luxury"
                    : "border-border hover:-translate-y-1 hover:shadow-md"
                )}
                style={{
                  background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${m.color}10 0%, transparent 60%), var(--color-surface)`,
                }}
              >
                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, ${m.color}, ${m.color}DD)`,
                  }}
                />

                {/* Header row */}
                <div className="flex items-start justify-between gap-2 mb-3 mt-1">
                  <div
                    className="w-11 h-11 rounded-xl grid place-items-center text-white relative"
                    style={{
                      background: `linear-gradient(135deg, ${m.color}, ${m.color}CC)`,
                      boxShadow: `0 4px 14px -3px ${m.color}55`,
                    }}
                  >
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                  <div className="flex items-center gap-1">
                    {/* Enabled toggle */}
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                        m.enabled
                          ? "bg-success-bg text-success"
                          : "bg-surface-2 text-text-muted"
                      )}
                    >
                      <Power size={9} strokeWidth={2.6} />
                      {m.enabled ? "Bật" : "Tắt"}
                    </span>
                  </div>
                </div>

                <h3 className="text-md font-bold text-text leading-tight">
                  {m.moduleName}
                </h3>
                <p className="text-[11px] text-text-muted mt-0.5">
                  {m.primaryDeptName} · v{m.version}
                </p>

                {/* Mini stats */}
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border">
                  <MiniStat label="Users" value={m.activeUsers} />
                  <MiniStat
                    label="Records"
                    value={
                      m.totalRecords > 1000
                        ? `${(m.totalRecords / 1000).toFixed(1)}k`
                        : m.totalRecords.toString()
                    }
                  />
                  <MiniStat label="GB" value={m.storageGb.toFixed(1)} />
                </div>

                {/* Footer: health + select indicator */}
                <div className="flex items-center justify-between mt-3">
                  <span
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
                    style={{
                      background: `${health.color}15`,
                      color: health.color,
                    }}
                  >
                    <HealthIcon size={11} strokeWidth={2.5} />
                    {health.label}
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wider transition-opacity",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                    style={{ color: m.color }}
                  >
                    ▸ Đang xem
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <div className="xl:sticky xl:top-6 self-start">
          <ModuleDetailPanel module={selected} />
        </div>
      </div>
    </div>
  );
}

// ============ Detail panel ============
function ModuleDetailPanel({ module: m }: { module: AdminModuleConfig }) {
  const Icon = ICON_MAP[m.icon] ?? LayoutGrid;
  const managers = m.managerIds
    .map((id) => ADMIN_USERS.find((u) => u.id === id))
    .filter(Boolean) as typeof ADMIN_USERS;
  const coManagers = m.coManagerIds
    .map((id) => ADMIN_USERS.find((u) => u.id === id))
    .filter(Boolean) as typeof ADMIN_USERS;

  return (
    <Card variant="luxury" className="overflow-hidden">
      {/* Banner */}
      <div
        className="relative p-5 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${m.color}, ${m.color}DD)`,
        }}
      >
        <span
          aria-hidden
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30"
          style={{ background: "white" }}
        />
        <div className="relative flex items-center gap-3 text-white">
          <div
            className="w-12 h-12 rounded-xl grid place-items-center bg-white/20 backdrop-blur"
            style={{ boxShadow: "0 1px 0 0 rgba(255,255,255,0.3) inset" }}
          >
            <Icon size={22} strokeWidth={2.2} />
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight">{m.moduleName}</h2>
            <p className="text-xs text-white/85 mt-0.5">
              {m.primaryDeptName} · v{m.version}
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5 max-h-[calc(100vh-280px)] overflow-y-auto">
        {/* Status toggle */}
        <div className="rounded-lg border border-border bg-surface-2 p-3">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-sm font-bold text-text">
                Trạng thái module
              </div>
              <div className="text-[11px] text-text-muted">
                Tắt sẽ ẩn module khỏi sidebar mọi user
              </div>
            </div>
            <Toggle enabled={m.enabled} color={m.color} />
          </div>
        </div>

        {/* Managers */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
              Người phụ trách chính
            </div>
            <button
              className="text-[10px] font-bold uppercase tracking-wider hover:underline"
              style={{ color: m.color }}
            >
              + Thêm
            </button>
          </div>
          <div className="space-y-1.5">
            {managers.map((u) => (
              <UserRow
                key={u.id}
                user={u}
                badge="Manager"
                badgeColor={m.color}
                icon={Crown}
              />
            ))}
          </div>
        </div>

        {/* Co-managers */}
        {coManagers.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Đồng quản lý
              </div>
              <button
                className="text-[10px] font-bold uppercase tracking-wider hover:underline"
                style={{ color: m.color }}
              >
                + Cấp quyền
              </button>
            </div>
            <div className="space-y-1.5">
              {coManagers.map((u) => (
                <UserRow
                  key={u.id}
                  user={u}
                  badge="Co-manager"
                  badgeColor="#F59E0B"
                  icon={UserPlus}
                />
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-2 flex items-center gap-1">
            <Sparkles size={11} />
            Tính năng nâng cao
          </div>
          <div className="space-y-2">
            {m.features.map((f) => (
              <div
                key={f.code}
                className="flex items-start gap-3 p-2.5 rounded-lg border border-border bg-surface-2"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-text leading-tight">
                    {f.label}
                  </div>
                  <div className="text-[11px] text-text-muted mt-0.5 line-clamp-2">
                    {f.description}
                  </div>
                </div>
                <Toggle enabled={f.enabled} color={m.color} />
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-2 flex items-center gap-1">
            <Settings size={11} />
            Cấu hình runtime
          </div>
          <div className="space-y-2">
            {m.settings.autoApproveLimit && (
              <SettingRow
                label="Tự duyệt khi giá trị ≤"
                value={`${(m.settings.autoApproveLimit / 1_000_000).toFixed(0)} triệu ₫`}
              />
            )}
            {m.settings.requireBODOver && (
              <SettingRow
                label="Yêu cầu BOD duyệt khi >"
                value={`${(m.settings.requireBODOver / 1_000_000).toFixed(0)} triệu ₫`}
              />
            )}
            {m.settings.notifyEmail !== undefined && (
              <SettingRow
                label="Thông báo email"
                value={m.settings.notifyEmail ? "Bật" : "Tắt"}
                positive={m.settings.notifyEmail}
              />
            )}
            {m.settings.notifyZalo !== undefined && (
              <SettingRow
                label="Thông báo Zalo OA"
                value={m.settings.notifyZalo ? "Bật" : "Tắt"}
                positive={m.settings.notifyZalo}
              />
            )}
            {m.settings.mobileApp !== undefined && (
              <SettingRow
                label="Mobile app"
                value={m.settings.mobileApp ? "Bật" : "Tắt"}
                positive={m.settings.mobileApp}
              />
            )}
            {m.settings.aiAssist !== undefined && (
              <SettingRow
                label="AI Assistant"
                value={m.settings.aiAssist ? "Bật" : "Tắt"}
                positive={m.settings.aiAssist}
              />
            )}
            {m.settings.autoArchiveAfterDays && (
              <SettingRow
                label="Tự lưu kho sau"
                value={`${m.settings.autoArchiveAfterDays} ngày`}
              />
            )}
          </div>
        </div>

        {/* Action footer */}
        <div className="flex gap-2 pt-2 border-t border-border">
          <Button variant="ghost" className="flex-1">
            <ArrowUpDown size={14} />
            Migration
          </Button>
          <Button className="flex-1">
            <Settings size={14} />
            Mở cấu hình đầy đủ
          </Button>
        </div>
      </div>
    </Card>
  );
}

// ============ Sub-components ============
function KpiTile({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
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
        <div className="min-w-0">
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            {label}
          </div>
          <div
            className="num text-xl font-bold leading-none mt-1"
            style={{ color }}
          >
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="text-center">
      <div className="text-[9px] uppercase font-bold tracking-wider text-text-muted">
        {label}
      </div>
      <div className="num text-sm font-bold text-text leading-none mt-0.5">
        {value}
      </div>
    </div>
  );
}

function Toggle({ enabled, color }: { enabled: boolean; color: string }) {
  return (
    <div
      className={cn(
        "relative w-9 h-5 rounded-full transition-colors flex-shrink-0",
        enabled ? "" : "bg-surface-3"
      )}
      style={{
        background: enabled
          ? `linear-gradient(135deg, ${color}, ${color}CC)`
          : undefined,
      }}
    >
      <span
        className={cn(
          "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform",
          enabled ? "translate-x-[18px]" : "translate-x-0.5"
        )}
      />
    </div>
  );
}

function UserRow({
  user,
  badge,
  badgeColor,
  icon: Icon,
}: {
  user: { id: string; name: string; role: string; email: string };
  badge: string;
  badgeColor: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-2.5 p-2 rounded-lg border border-border bg-surface-2 hover:bg-surface-3 cursor-pointer">
      <Avatar name={user.name} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-bold text-text truncate leading-tight">
          {user.name}
        </div>
        <div className="text-[10px] text-text-muted truncate">
          {user.role} · {user.email}
        </div>
      </div>
      <span
        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider"
        style={{
          background: `${badgeColor}15`,
          color: badgeColor,
        }}
      >
        <Icon size={9} strokeWidth={2.6} />
        {badge}
      </span>
    </div>
  );
}

function SettingRow({
  label,
  value,
  positive,
}: {
  label: string;
  value: string;
  positive?: boolean;
}) {
  return (
    <div className="flex items-center justify-between text-sm py-1.5 px-2.5 rounded border border-border bg-surface-2">
      <span className="text-text-secondary">{label}</span>
      <span
        className={cn(
          "font-bold num inline-flex items-center gap-1",
          positive === true && "text-success",
          positive === false && "text-text-muted",
          positive === undefined && "text-text"
        )}
      >
        {value}
        {positive !== undefined && <ChevronRight size={12} />}
      </span>
    </div>
  );
}

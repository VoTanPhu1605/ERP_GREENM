"use client";

import { useState, useMemo } from "react";
import {
  KeyRound,
  Plus,
  Search,
  Eye,
  Pencil,
  X,
  Calendar,
  ShieldCheck,
  ChevronDown,
  Filter,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Ban,
  Hourglass,
  Crown,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  ADMIN_MODULE_GRANTS,
  ADMIN_MODULE_CONFIGS,
  ACCESS_LEVELS,
  ADMIN_USERS,
  type AdminModuleGrant,
  type ModuleAccessLevel,
} from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  AdminModuleGrant["status"],
  { label: string; color: string; icon: LucideIcon }
> = {
  active: { label: "Đang hiệu lực", color: "#16A34A", icon: CheckCircle2 },
  pending: { label: "Chờ duyệt", color: "#F59E0B", icon: Hourglass },
  expired: { label: "Hết hạn", color: "#94A3B8", icon: Clock },
  revoked: { label: "Đã thu hồi", color: "#DC2626", icon: Ban },
};

export default function AdminGrantsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [showWizard, setShowWizard] = useState(false);

  const filtered = useMemo(() => {
    return ADMIN_MODULE_GRANTS.filter((g) => {
      if (statusFilter !== "all" && g.status !== statusFilter) return false;
      if (levelFilter !== "all" && g.accessLevel !== levelFilter) return false;
      if (moduleFilter !== "all" && g.moduleId !== moduleFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          g.userName.toLowerCase().includes(q) ||
          g.moduleName.toLowerCase().includes(q) ||
          g.userDept.toLowerCase().includes(q) ||
          g.reason.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, statusFilter, levelFilter, moduleFilter]);

  const stats = useMemo(() => {
    const total = ADMIN_MODULE_GRANTS.length;
    const active = ADMIN_MODULE_GRANTS.filter((g) => g.status === "active").length;
    const pending = ADMIN_MODULE_GRANTS.filter((g) => g.status === "pending").length;
    const expiring = ADMIN_MODULE_GRANTS.filter((g) => {
      if (!g.expiresAt || g.status !== "active") return false;
      const days = Math.ceil(
        (new Date(g.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      );
      return days > 0 && days <= 30;
    }).length;
    return { total, active, pending, expiring };
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Phân quyền module
          </h1>
          <p className="text-md text-text-muted mt-1">
            Cấp quyền chéo cho user truy cập module ngoài phòng ban — ví dụ BDD
            tham gia điều phối Construction.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Filter size={16} />
            Lọc nâng cao
          </Button>
          <Button onClick={() => setShowWizard(true)}>
            <Plus size={16} />
            Cấp quyền mới
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={KeyRound}
          label="Tổng cấp quyền"
          value={stats.total}
          color="#F59E0B"
        />
        <Stat
          icon={CheckCircle2}
          label="Đang hiệu lực"
          value={stats.active}
          color="#16A34A"
        />
        <Stat
          icon={Hourglass}
          label="Chờ duyệt"
          value={stats.pending}
          color="#F59E0B"
          pulse={stats.pending > 0}
        />
        <Stat
          icon={AlertCircle}
          label="Sắp hết hạn (30d)"
          value={stats.expiring}
          color="#DC2626"
        />
      </div>

      {/* Featured spotlight: BDD → Construction example */}
      <FeaturedExampleCard />

      {/* Filter bar */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm theo user, module, phòng ban, lý do..."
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
              { value: "active", label: "Đang hiệu lực" },
              { value: "pending", label: "Chờ duyệt" },
              { value: "expired", label: "Hết hạn" },
              { value: "revoked", label: "Đã thu hồi" },
            ]}
          />

          <Select
            label="Mức quyền"
            value={levelFilter}
            onChange={setLevelFilter}
            options={[
              { value: "all", label: "Tất cả" },
              ...ACCESS_LEVELS.map((a) => ({ value: a.id, label: a.label })),
            ]}
          />

          <Select
            label="Module"
            value={moduleFilter}
            onChange={setModuleFilter}
            options={[
              { value: "all", label: "Tất cả" },
              ...ADMIN_MODULE_CONFIGS.map((m) => ({
                value: m.moduleId,
                label: m.moduleName,
              })),
            ]}
          />
        </div>
      </Card>

      {/* Access levels legend */}
      <Card variant="luxury" className="mb-6">
        <CardHeader>
          <CardTitle>4 mức quyền truy cập module</CardTitle>
        </CardHeader>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-5 pt-0">
          {ACCESS_LEVELS.map((lv) => (
            <div
              key={lv.id}
              className="rounded-lg border p-3"
              style={{
                background: `linear-gradient(135deg, ${lv.color}08, transparent)`,
                borderColor: `${lv.color}30`,
              }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: lv.color }}
                />
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: lv.color }}
                >
                  {lv.label}
                </span>
              </div>
              <p className="text-xs text-text-secondary leading-snug">
                {lv.description}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Grants table */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div>
            <CardTitle>Danh sách cấp quyền</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              {filtered.length} / {ADMIN_MODULE_GRANTS.length} bản ghi
            </p>
          </div>
        </CardHeader>

        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-3 grid place-items-center">
              <Search size={22} className="text-text-muted" />
            </div>
            <p className="text-sm text-text-muted">
              Không có cấp quyền nào khớp bộ lọc hiện tại.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((g) => (
              <GrantRow key={g.id} grant={g} />
            ))}
          </div>
        )}
      </Card>

      {/* Wizard modal */}
      {showWizard && <GrantWizardModal onClose={() => setShowWizard(false)} />}
    </div>
  );
}

// ============ Featured spotlight ============
function FeaturedExampleCard() {
  const bddGrant = ADMIN_MODULE_GRANTS.find((g) => g.id === "g-001");
  if (!bddGrant) return null;

  const level = ACCESS_LEVELS.find((a) => a.id === bddGrant.accessLevel)!;

  return (
    <Card variant="luxury" className="mb-6 overflow-hidden">
      <div
        className="relative p-5"
        style={{
          background:
            "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(249,115,22,0.06) 50%, rgba(220,38,38,0.04) 100%)",
        }}
      >
        <span
          aria-hidden
          className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-25"
          style={{ background: "#F59E0B" }}
        />
        <div className="relative">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-white bg-gradient-to-r from-warning to-danger">
              <Sparkles size={10} strokeWidth={2.5} />
              Ví dụ điển hình
            </span>
          </div>

          <h3 className="text-lg font-bold text-text leading-tight mb-3">
            Phó Giám đốc Kinh doanh tham gia điều phối Construction
          </h3>

          <div className="flex items-center gap-4 flex-wrap">
            {/* User */}
            <div className="flex items-center gap-2.5">
              <Avatar name={bddGrant.userName} size="md" />
              <div>
                <div className="text-sm font-bold text-text">
                  {bddGrant.userName}
                </div>
                <div className="text-[11px] text-text-muted">
                  <span className="font-mono font-bold text-success">
                    {bddGrant.userRole}
                  </span>{" "}
                  · {bddGrant.userDept}
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex items-center gap-2 px-3">
              <ArrowRight size={20} className="text-warning" />
              <span
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold text-white"
                style={{
                  background: `linear-gradient(135deg, ${level.color}, ${level.color}DD)`,
                  boxShadow: `0 4px 10px -2px ${level.color}55`,
                }}
              >
                <ShieldCheck size={11} strokeWidth={2.5} />
                {level.label}
              </span>
              <ArrowRight size={20} className="text-warning" />
            </div>

            {/* Module */}
            <div className="flex items-center gap-2.5">
              <div
                className="w-10 h-10 rounded-xl grid place-items-center text-white"
                style={{
                  background: `linear-gradient(135deg, ${bddGrant.moduleColor}, ${bddGrant.moduleColor}CC)`,
                  boxShadow: `0 4px 12px -2px ${bddGrant.moduleColor}55`,
                }}
              >
                <Crown size={16} strokeWidth={2.3} />
              </div>
              <div>
                <div className="text-sm font-bold text-text">
                  Module {bddGrant.moduleName}
                </div>
                <div className="text-[11px] text-text-muted">
                  Quản lý + duyệt thanh toán đợt 1
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm text-text-secondary mt-3 leading-snug">
            <span className="font-semibold">Lý do:</span> {bddGrant.reason}
          </p>

          <div className="flex items-center gap-3 mt-3 text-xs">
            <span className="inline-flex items-center gap-1 text-text-muted">
              <Calendar size={12} />
              Có hiệu lực đến:{" "}
              <span className="font-bold text-text">
                {formatDate(bddGrant.expiresAt!)}
              </span>
            </span>
            <span className="text-text-muted">·</span>
            <span className="text-text-muted">
              Cấp bởi{" "}
              <span className="font-bold text-text">{bddGrant.grantedByName}</span>{" "}
              ({formatDate(bddGrant.grantedAt)})
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ============ Grant row ============
function GrantRow({ grant: g }: { grant: AdminModuleGrant }) {
  const level = ACCESS_LEVELS.find((a) => a.id === g.accessLevel)!;
  const status = STATUS_CONFIG[g.status];
  const StatusIcon = status.icon;

  const daysLeft = g.expiresAt
    ? Math.ceil(
        (new Date(g.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <div className="px-5 py-4 hover:bg-surface-2/40 transition-colors">
      <div className="flex items-start gap-4 flex-wrap">
        {/* User */}
        <div className="flex items-center gap-2.5 min-w-[200px]">
          <Avatar name={g.userName} size="sm" />
          <div className="min-w-0">
            <div className="text-sm font-bold text-text truncate">
              {g.userName}
            </div>
            <div className="text-[10px] text-text-muted truncate">
              <span className="font-mono font-bold">{g.userRole}</span> ·{" "}
              {g.userDept}
            </div>
          </div>
        </div>

        {/* Arrow + Level */}
        <div className="flex items-center gap-2">
          <ArrowRight size={14} className="text-text-muted" />
          <span
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
            style={{
              background: `${level.color}15`,
              color: level.color,
              border: `1px solid ${level.color}30`,
            }}
          >
            <ShieldCheck size={10} strokeWidth={2.6} />
            {level.label}
          </span>
          <ArrowRight size={14} className="text-text-muted" />
        </div>

        {/* Module */}
        <div className="flex items-center gap-2 min-w-[180px]">
          <div
            className="w-8 h-8 rounded-md grid place-items-center text-white"
            style={{
              background: `linear-gradient(135deg, ${g.moduleColor}, ${g.moduleColor}CC)`,
            }}
          >
            <Crown size={13} strokeWidth={2.3} />
          </div>
          <div>
            <div className="text-sm font-bold text-text leading-tight">
              {g.moduleName}
            </div>
            <div className="text-[10px] text-text-muted">Module</div>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1 min-w-[200px]">
          <div className="text-xs text-text-secondary line-clamp-2 leading-snug">
            {g.reason}
          </div>
          <div className="text-[10px] text-text-muted mt-1">
            Cấp bởi{" "}
            <span className="font-semibold text-text">{g.grantedByName}</span> ·{" "}
            {formatDate(g.grantedAt)}
            {g.expiresAt && (
              <>
                {" · "}
                Hết hạn{" "}
                <span
                  className={cn(
                    "font-semibold",
                    daysLeft !== null && daysLeft < 30 && daysLeft > 0
                      ? "text-warning"
                      : "text-text"
                  )}
                >
                  {formatDate(g.expiresAt)}
                </span>
                {daysLeft !== null && daysLeft > 0 && daysLeft <= 30 && (
                  <span className="text-warning ml-1">
                    (còn {daysLeft} ngày)
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Status + actions */}
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold whitespace-nowrap"
            style={{
              background: `${status.color}15`,
              color: status.color,
            }}
          >
            <StatusIcon size={10} strokeWidth={2.6} />
            {status.label}
          </span>
          <button
            className="w-7 h-7 rounded grid place-items-center text-text-muted hover:bg-surface-3 hover:text-text"
            title="Xem"
          >
            <Eye size={13} />
          </button>
          {g.status === "active" && (
            <button
              className="w-7 h-7 rounded grid place-items-center text-text-muted hover:bg-surface-3 hover:text-text"
              title="Sửa"
            >
              <Pencil size={13} />
            </button>
          )}
          {(g.status === "active" || g.status === "pending") && (
            <button
              className="w-7 h-7 rounded grid place-items-center text-danger hover:bg-danger-bg"
              title="Thu hồi"
            >
              <Ban size={13} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============ Wizard Modal ============
function GrantWizardModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [userId, setUserId] = useState<string>("");
  const [moduleId, setModuleId] = useState<string>("");
  const [level, setLevel] = useState<ModuleAccessLevel>("observer");
  const [reason, setReason] = useState<string>("");

  const user = ADMIN_USERS.find((u) => u.id === userId);
  const module = ADMIN_MODULE_CONFIGS.find((m) => m.moduleId === moduleId);
  const levelInfo = ACCESS_LEVELS.find((a) => a.id === level)!;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-surface rounded-2xl shadow-luxury border border-border max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-text">
              Cấp quyền module mới
            </h2>
            <p className="text-xs text-text-muted mt-0.5">
              Bước {step}/4 ·{" "}
              {step === 1
                ? "Chọn user"
                : step === 2
                  ? "Chọn module"
                  : step === 3
                    ? "Chọn mức quyền"
                    : "Xác nhận"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress */}
        <div className="px-5 py-3 bg-bg-subtle border-b border-border">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={cn(
                  "flex-1 h-1.5 rounded-full transition-colors",
                  s <= step ? "bg-primary-500" : "bg-surface-3"
                )}
              />
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 1 && (
            <div>
              <h3 className="text-md font-bold text-text mb-3">
                Chọn user nhận quyền
              </h3>
              <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto">
                {ADMIN_USERS.filter((u) => u.status === "active").map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setUserId(u.id)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border text-left transition-all",
                      userId === u.id
                        ? "border-primary-500 bg-primary-50 shadow-sm"
                        : "border-border hover:bg-surface-2"
                    )}
                  >
                    <Avatar name={u.name} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-text">
                        {u.name}
                      </div>
                      <div className="text-xs text-text-muted">
                        <span className="font-mono font-bold">{u.role}</span> ·{" "}
                        {u.department} · {u.email}
                      </div>
                    </div>
                    {userId === u.id && (
                      <CheckCircle2
                        size={18}
                        className="text-primary-700 flex-shrink-0"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-md font-bold text-text mb-3">
                Chọn module cấp quyền cho{" "}
                <span style={{ color: "var(--color-primary-700)" }}>
                  {user?.name}
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {ADMIN_MODULE_CONFIGS.map((m) => (
                  <button
                    key={m.moduleId}
                    onClick={() => setModuleId(m.moduleId)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border text-left transition-all"
                    )}
                    style={{
                      borderColor:
                        moduleId === m.moduleId ? m.color : "var(--color-border)",
                      background:
                        moduleId === m.moduleId
                          ? `${m.color}10`
                          : "var(--color-surface)",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg grid place-items-center text-white"
                      style={{
                        background: `linear-gradient(135deg, ${m.color}, ${m.color}CC)`,
                      }}
                    >
                      <Crown size={16} strokeWidth={2.3} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-text">
                        {m.moduleName}
                      </div>
                      <div className="text-[11px] text-text-muted">
                        {m.activeUsers} users · {m.primaryDeptName}
                      </div>
                    </div>
                    {moduleId === m.moduleId && (
                      <CheckCircle2
                        size={18}
                        className="flex-shrink-0"
                        style={{ color: m.color }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="text-md font-bold text-text mb-3">
                Mức quyền cho{" "}
                <span style={{ color: module?.color }}>
                  {module?.moduleName}
                </span>
              </h3>
              <div className="space-y-2">
                {ACCESS_LEVELS.map((lv) => (
                  <button
                    key={lv.id}
                    onClick={() => setLevel(lv.id)}
                    className="w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-all"
                    style={{
                      borderColor:
                        level === lv.id ? lv.color : "var(--color-border)",
                      background:
                        level === lv.id ? `${lv.color}10` : undefined,
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${lv.color}, ${lv.color}CC)`,
                      }}
                    >
                      <ShieldCheck size={15} strokeWidth={2.3} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-text">
                        {lv.label}
                      </div>
                      <div className="text-xs text-text-secondary mt-0.5">
                        {lv.description}
                      </div>
                    </div>
                    {level === lv.id && (
                      <CheckCircle2
                        size={18}
                        className="flex-shrink-0 mt-1"
                        style={{ color: lv.color }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <label className="block text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1.5">
                  Lý do cấp quyền (bắt buộc)
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="VD: Phó GĐ tham gia điều phối dự án Vietcombank Bonday..."
                  rows={3}
                  className="w-full p-2.5 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="text-md font-bold text-text mb-3">
                Xác nhận cấp quyền
              </h3>
              <div className="rounded-xl border border-border p-4 space-y-3">
                <SummaryRow label="User" value={`${user?.name} (${user?.role})`} />
                <SummaryRow label="Module" value={module?.moduleName ?? ""} />
                <SummaryRow
                  label="Mức quyền"
                  value={levelInfo.label}
                  color={levelInfo.color}
                />
                <SummaryRow label="Lý do" value={reason || "—"} />
                <SummaryRow
                  label="Người cấp"
                  value="Phan Thế Hoàng (BOD)"
                />
              </div>
              <div className="mt-4 p-3 rounded-lg bg-warning-bg border border-warning/30">
                <p className="text-xs text-text-secondary leading-snug">
                  <span className="font-bold">⚠ Lưu ý:</span> Cấp quyền sẽ có hiệu
                  lực ngay. Mọi thao tác của user trên module này sẽ được ghi
                  vào audit log riêng.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border bg-bg-subtle flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => (step > 1 ? setStep((step - 1) as 1 | 2 | 3) : onClose())}
          >
            {step === 1 ? "Hủy" : "← Quay lại"}
          </Button>
          {step < 4 ? (
            <Button
              onClick={() => setStep((step + 1) as 2 | 3 | 4)}
              disabled={
                (step === 1 && !userId) ||
                (step === 2 && !moduleId) ||
                (step === 3 && !reason.trim())
              }
            >
              Tiếp tục →
            </Button>
          ) : (
            <Button onClick={onClose}>
              <CheckCircle2 size={14} />
              Cấp quyền
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============ Mini comps ============
function Stat({
  icon: Icon,
  label,
  value,
  color,
  pulse,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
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

function SummaryRow({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted w-24 flex-shrink-0 mt-0.5">
        {label}
      </span>
      <span
        className="flex-1 font-semibold"
        style={{ color: color ?? "var(--color-text)" }}
      >
        {value}
      </span>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Plus,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Grid3X3,
  List,
  Download,
  ChevronDown,
  TrendingUp,
  Building2,
  Award,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { HR_EMPLOYEES, type HrEmployee } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  HrEmployee["status"],
  { label: string; color: string; bg: string }
> = {
  active: { label: "Đang làm", color: "#16A34A", bg: "bg-success-bg" },
  probation: { label: "Thử việc", color: "#F59E0B", bg: "bg-warning-bg" },
  leave: { label: "Nghỉ phép", color: "#0EA5E9", bg: "bg-info-bg" },
  resigned: { label: "Nghỉ việc", color: "#94A3B8", bg: "bg-surface-2" },
};

const LOCATION_LABEL: Record<HrEmployee["location"], string> = {
  HCM: "TP.HCM",
  HN: "Hà Nội",
  "Cong-truong": "Công trường",
};

const DEPARTMENTS = [
  "Ban Giám đốc",
  "Kinh doanh",
  "Công trình",
  "Kế toán",
  "Mua hàng",
  "Nhân sự",
  "HSE",
];

export default function HrEmployeesPage() {
  const [query, setQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [view, setView] = useState<"grid" | "table">("grid");

  const filtered = useMemo(() => {
    return HR_EMPLOYEES.filter((e) => {
      if (deptFilter !== "all" && e.department !== deptFilter) return false;
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          e.name.toLowerCase().includes(q) ||
          e.code.toLowerCase().includes(q) ||
          e.position.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, deptFilter, statusFilter]);

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Danh sách nhân viên
          </h1>
          <p className="text-md text-text-muted mt-1">
            {HR_EMPLOYEES.length} nhân viên · Quản lý hồ sơ, thông tin liên hệ,
            hợp đồng
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Download size={16} />
            Xuất Excel
          </Button>
          <Button>
            <Plus size={16} />
            Thêm nhân viên
          </Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatTile
          icon={Briefcase}
          label="Tổng NV"
          value={HR_EMPLOYEES.length}
          color="#3B82F6"
        />
        <StatTile
          icon={TrendingUp}
          label="Đang làm"
          value={HR_EMPLOYEES.filter((e) => e.status === "active").length}
          color="#16A34A"
        />
        <StatTile
          icon={Award}
          label="Thử việc"
          value={HR_EMPLOYEES.filter((e) => e.status === "probation").length}
          color="#F59E0B"
        />
        <StatTile
          icon={Building2}
          label="Phòng ban"
          value={DEPARTMENTS.length}
          color="#A855F7"
        />
      </div>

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
              placeholder="Tìm theo tên, mã NV, chức danh, email..."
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
              ...DEPARTMENTS.map((d) => ({ value: d, label: d })),
            ]}
          />

          <Select
            label="Trạng thái"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: "all", label: "Tất cả" },
              { value: "active", label: "Đang làm" },
              { value: "probation", label: "Thử việc" },
              { value: "leave", label: "Nghỉ phép" },
            ]}
          />

          <div className="inline-flex items-center bg-surface-2 rounded-lg border border-border p-0.5">
            <button
              onClick={() => setView("grid")}
              className={cn(
                "w-8 h-8 rounded grid place-items-center transition-colors",
                view === "grid"
                  ? "bg-surface shadow-sm text-primary-700"
                  : "text-text-muted hover:text-text"
              )}
              title="Lưới"
            >
              <Grid3X3 size={14} />
            </button>
            <button
              onClick={() => setView("table")}
              className={cn(
                "w-8 h-8 rounded grid place-items-center transition-colors",
                view === "table"
                  ? "bg-surface shadow-sm text-primary-700"
                  : "text-text-muted hover:text-text"
              )}
              title="Bảng"
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </Card>

      {/* Content */}
      {filtered.length === 0 ? (
        <Card variant="luxury" className="p-12 text-center">
          <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-3 grid place-items-center">
            <Search size={22} className="text-text-muted" />
          </div>
          <p className="text-sm text-text-muted">
            Không tìm thấy nhân viên nào khớp bộ lọc.
          </p>
        </Card>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((e) => (
            <EmployeeCard key={e.id} employee={e} />
          ))}
        </div>
      ) : (
        <EmployeeTable employees={filtered} />
      )}
    </div>
  );
}

// ============ Employee Card ============
function EmployeeCard({ employee: e }: { employee: HrEmployee }) {
  const status = STATUS_CONFIG[e.status];
  const hue = e.avatarHue ?? 200;
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border bg-surface p-4 transition-all hover:-translate-y-1 hover:shadow-luxury cursor-pointer"
      style={{
        background: `radial-gradient(ellipse 100% 60% at 0% 0%, hsl(${hue}, 70%, 95%) 0%, transparent 60%), var(--color-surface)`,
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, hsl(${hue}, 70%, 50%), hsl(${(hue + 40) % 360}, 70%, 55%))`,
        }}
      />

      <div className="relative flex items-start gap-3 mt-1">
        <div
          className="w-14 h-14 rounded-2xl grid place-items-center text-white font-bold flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, hsl(${hue}, 70%, 55%), hsl(${(hue + 40) % 360}, 65%, 45%))`,
            boxShadow: `0 6px 18px -4px hsl(${hue}, 60%, 50%, 0.5)`,
            fontSize: 18,
          }}
        >
          {e.name
            .split(" ")
            .slice(-2)
            .map((p) => p[0])
            .join("")}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-mono font-bold text-text-muted">
              {e.code}
            </span>
            <span
              className={cn(
                "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider",
                status.bg
              )}
              style={{ color: status.color }}
            >
              {status.label}
            </span>
          </div>
          <h3 className="text-md font-bold text-text leading-tight mt-0.5 truncate">
            {e.name}
          </h3>
          <p className="text-[11px] text-text-muted truncate">{e.position}</p>
        </div>
      </div>

      {/* Body */}
      <div className="mt-3 space-y-1.5 text-xs">
        <Row icon={Building2} label={e.department} />
        <Row icon={MapPin} label={LOCATION_LABEL[e.location]} />
        <Row
          icon={Calendar}
          label={`${e.yearsOfService} năm · ${e.level}`}
        />
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-border flex items-center gap-1">
        <a
          href={`mailto:${e.email}`}
          className="flex-1 h-7 rounded text-[10px] font-bold text-text-secondary bg-surface-2 hover:bg-surface-3 inline-flex items-center justify-center gap-1"
          title={e.email}
        >
          <Mail size={11} />
          Email
        </a>
        <a
          href={`tel:${e.phone}`}
          className="flex-1 h-7 rounded text-[10px] font-bold text-text-secondary bg-surface-2 hover:bg-surface-3 inline-flex items-center justify-center gap-1"
          title={e.phone}
        >
          <Phone size={11} />
          Gọi
        </a>
        <button className="flex-1 h-7 rounded text-[10px] font-bold text-primary-700 bg-primary-50 hover:bg-primary-100 inline-flex items-center justify-center gap-1">
          Xem
        </button>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-text-secondary">
      <Icon size={11} className="text-text-muted flex-shrink-0" />
      <span className="truncate">{label}</span>
    </div>
  );
}

// ============ Employee Table ============
function EmployeeTable({ employees }: { employees: HrEmployee[] }) {
  return (
    <Card variant="luxury" className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-bg-subtle">
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-3">
                Mã NV
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                Nhân viên
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                Phòng ban
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                Vị trí
              </th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                Liên hệ
              </th>
              <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                Lương gốc
              </th>
              <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-3">
                Trạng thái
              </th>
            </tr>
          </thead>
          <tbody>
            {employees.map((e) => {
              const status = STATUS_CONFIG[e.status];
              return (
                <tr
                  key={e.id}
                  className="border-b border-border last:border-0 hover:bg-surface-2/40 cursor-pointer"
                >
                  <td className="px-4 py-3 mono text-xs font-bold text-text-secondary">
                    {e.code}
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={e.name} size="sm" />
                      <div>
                        <div className="text-sm font-bold text-text leading-tight">
                          {e.name}
                        </div>
                        <div className="text-[10px] text-text-muted">
                          {e.level} · {LOCATION_LABEL[e.location]}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-sm text-text-secondary">
                    {e.department}
                    {e.team && (
                      <div className="text-[10px] text-text-muted">{e.team}</div>
                    )}
                  </td>
                  <td className="px-3 py-3 text-sm text-text-secondary">
                    {e.position}
                  </td>
                  <td className="px-3 py-3 text-[11px] text-text-muted">
                    <div className="truncate max-w-[160px]">{e.email}</div>
                    <div className="mono">{e.phone}</div>
                  </td>
                  <td className="px-3 py-3 text-right num text-sm font-bold text-text">
                    {formatVND(e.baseSalary)}
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span
                      className={cn(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold",
                        status.bg
                      )}
                      style={{ color: status.color }}
                    >
                      {status.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

// ============ Mini ============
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

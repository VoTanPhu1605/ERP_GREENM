"use client";

import { useState, useMemo } from "react";
import {
  Users,
  Plus,
  Search,
  Filter,
  Download,
  ShieldCheck,
  ShieldOff,
  MoreVertical,
  Mail,
  Phone,
  CheckCircle2,
  Clock,
  Ban,
  Pause,
  UserPlus,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  ADMIN_USERS,
  type AdminUser,
  type AdminUserStatus,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  AdminUserStatus,
  { label: string; color: string; bg: string; icon: typeof CheckCircle2 }
> = {
  active: {
    label: "Hoạt động",
    color: "text-success",
    bg: "bg-success-bg",
    icon: CheckCircle2,
  },
  pending: {
    label: "Chờ xác minh",
    color: "text-warning",
    bg: "bg-warning-bg",
    icon: Clock,
  },
  inactive: {
    label: "Không hoạt động",
    color: "text-text-muted",
    bg: "bg-surface-2",
    icon: Pause,
  },
  blocked: {
    label: "Đã khóa",
    color: "text-danger",
    bg: "bg-danger-bg",
    icon: Ban,
  },
};

const FILTERS: { id: AdminUserStatus | "all"; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "active", label: "Hoạt động" },
  { id: "pending", label: "Chờ xác minh" },
  { id: "inactive", label: "Không hoạt động" },
  { id: "blocked", label: "Đã khóa" },
];

export default function AdminUsersPage() {
  const [filter, setFilter] = useState<AdminUserStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return ADMIN_USERS.filter((u) => {
      if (filter !== "all" && u.status !== filter) return false;
      if (search) {
        const s = search.toLowerCase();
        if (
          !u.name.toLowerCase().includes(s) &&
          !u.email.toLowerCase().includes(s) &&
          !u.role.toLowerCase().includes(s)
        )
          return false;
      }
      return true;
    });
  }, [filter, search]);

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Quản lý người dùng
          </h1>
          <p className="text-md text-text-muted mt-1">
            Quản lý {ADMIN_USERS.length} tài khoản · Thêm mới · Cấp quyền · Khóa /
            mở khóa
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">
            <Download size={16} />
            Xuất Excel
          </Button>
          <Button>
            <UserPlus size={16} />
            Thêm người dùng
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {(["active", "pending", "inactive", "blocked"] as AdminUserStatus[]).map(
          (s) => {
            const cfg = STATUS_CONFIG[s];
            const count = ADMIN_USERS.filter((u) => u.status === s).length;
            const Icon = cfg.icon;
            return (
              <div
                key={s}
                className="bg-surface border border-border rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={cn(
                      "w-7 h-7 rounded-md grid place-items-center",
                      cfg.bg,
                      cfg.color
                    )}
                  >
                    <Icon size={13} />
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                    {cfg.label}
                  </span>
                </div>
                <div className="num text-2xl font-bold text-text">{count}</div>
              </div>
            );
          }
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="flex bg-surface border border-border rounded-lg p-1">
          {FILTERS.map((f) => {
            const isActive = filter === f.id;
            const count =
              f.id === "all"
                ? ADMIN_USERS.length
                : ADMIN_USERS.filter((u) => u.status === f.id).length;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-3 h-8 rounded text-sm font-semibold transition-all whitespace-nowrap",
                  isActive
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-text-secondary hover:bg-surface-2"
                )}
              >
                {f.label}{" "}
                <span
                  className={cn(
                    "ml-1 num text-[10px] font-bold px-1.5 rounded-full",
                    isActive ? "bg-white/25 text-white" : "bg-surface-2 text-text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            size={16}
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên, email, vai trò..."
            className="pl-9"
          />
        </div>
        <Button variant="ghost" size="md">
          <Filter size={16} />
          Lọc nâng cao
        </Button>
      </div>

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 mb-4 rounded-lg bg-primary-50 border border-primary-200">
          <span className="text-sm font-semibold text-primary-700">
            Đã chọn {selected.size} người dùng
          </span>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">
              <Mail size={13} />
              Gửi mail
            </Button>
            <Button variant="secondary" size="sm">
              <Pause size={13} />
              Tạm khóa
            </Button>
            <Button variant="danger" size="sm">
              <Ban size={13} />
              Khóa vĩnh viễn
            </Button>
          </div>
        </div>
      )}

      {/* Users table */}
      <Card variant="luxury" className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-bg-subtle">
              <th className="px-4 py-3 text-left w-10">
                <input
                  type="checkbox"
                  className="rounded"
                  onChange={(e) =>
                    setSelected(
                      e.target.checked
                        ? new Set(filtered.map((u) => u.id))
                        : new Set()
                    )
                  }
                  checked={selected.size === filtered.length && filtered.length > 0}
                />
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Người dùng
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Vai trò
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Phòng ban
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Trạng thái
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-text-muted">
                2FA
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Lần cuối hoạt động
              </th>
              <th className="px-4 py-3 w-12" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => {
              const cfg = STATUS_CONFIG[u.status];
              const Icon = cfg.icon;
              const isSelected = selected.has(u.id);
              return (
                <tr
                  key={u.id}
                  className={cn(
                    "border-b border-border last:border-0 hover:bg-surface-2/50 transition-colors",
                    isSelected && "bg-primary-50/50"
                  )}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(u.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={u.name}
                        size="md"
                        online={u.status === "active"}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-text">{u.name}</div>
                        <div className="text-xs text-text-muted truncate">
                          {u.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-primary-50 text-primary-700">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">
                    {u.department}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-bold",
                        cfg.bg,
                        cfg.color
                      )}
                    >
                      <Icon size={10} />
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {u.twoFA ? (
                      <span className="inline-flex items-center gap-1 text-success">
                        <ShieldCheck size={13} />
                        <span className="text-xs font-bold">Bật</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-warning">
                        <ShieldOff size={13} />
                        <span className="text-xs font-semibold">Tắt</span>
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-text-muted">
                    {u.lastLogin}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      className="w-8 h-8 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
                      aria-label="Tùy chọn"
                    >
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-muted">
            <Users size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-semibold">Không có người dùng nào</p>
          </div>
        )}
      </Card>

      <div className="mt-3 text-sm text-text-muted">
        Hiển thị <strong className="text-text">{filtered.length}</strong> /{" "}
        {ADMIN_USERS.length} người dùng
      </div>
    </div>
  );
}

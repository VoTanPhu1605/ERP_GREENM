"use client";

import { Fragment } from "react";
import { Plus, ShieldCheck, Users, Edit, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ADMIN_ROLES, type AdminRole } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// Permission groups for the matrix view
const PERMISSION_GROUPS = [
  {
    name: "Người dùng & Vai trò",
    permissions: [
      { code: "user.view", label: "Xem danh sách" },
      { code: "user.create", label: "Tạo mới" },
      { code: "user.edit", label: "Chỉnh sửa" },
      { code: "user.delete", label: "Xóa / Khóa" },
    ],
  },
  {
    name: "Kinh doanh",
    permissions: [
      { code: "sales.view", label: "Xem KH / cơ hội" },
      { code: "sales.quote", label: "Lập báo giá" },
      { code: "sales.approve", label: "Phê duyệt" },
    ],
  },
  {
    name: "Tài chính",
    permissions: [
      { code: "fin.view", label: "Xem báo cáo" },
      { code: "fin.export", label: "Xuất dữ liệu" },
      { code: "fin.approve", label: "Phê duyệt thanh toán" },
    ],
  },
];

// Mock permission matrix
const ROLE_PERMISSIONS: Record<string, Set<string>> = {
  "r-bod": new Set([
    "user.view", "user.create", "user.edit", "user.delete",
    "sales.view", "sales.quote", "sales.approve",
    "fin.view", "fin.export", "fin.approve",
  ]),
  "r-gdd": new Set([
    "user.view", "user.edit",
    "sales.view", "sales.approve",
    "fin.view", "fin.approve",
  ]),
  "r-bdd": new Set([
    "user.view",
    "sales.view", "sales.quote", "sales.approve",
    "fin.view",
  ]),
  "r-acc": new Set([
    "user.view",
    "fin.view", "fin.export", "fin.approve",
  ]),
  "r-pm": new Set(["user.view", "sales.view", "fin.view"]),
  "r-bds": new Set(["sales.view", "sales.quote"]),
  "r-hrs": new Set(["user.view", "user.create", "user.edit"]),
  "r-supvr": new Set(["sales.view"]),
};

export default function AdminRolesPage() {
  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Vai trò & Phân quyền
          </h1>
          <p className="text-md text-text-muted mt-1">
            {ADMIN_ROLES.length} vai trò · 6 cấp độ · Tổng cộng{" "}
            {ADMIN_ROLES.reduce((s, r) => s + r.permissions, 0)} quyền hạn
          </p>
        </div>
        <Button>
          <Plus size={16} />
          Tạo vai trò mới
        </Button>
      </div>

      {/* Role cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {ADMIN_ROLES.map((r) => (
          <RoleCard key={r.id} role={r} />
        ))}
      </div>

      {/* Permission matrix */}
      <Card variant="luxury" className="overflow-hidden">
        <div className="px-5 py-4 border-b border-border bg-bg-subtle">
          <h2 className="text-md font-bold text-text">Ma trận quyền hạn</h2>
          <p className="text-sm text-text-muted mt-0.5">
            ✓ = có quyền · ✗ = không · Click để toggle (BOD chỉnh được)
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg-subtle/50">
                <th
                  className="sticky left-0 bg-bg-subtle px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-text-muted z-10"
                  style={{ minWidth: 220 }}
                >
                  Quyền
                </th>
                {ADMIN_ROLES.map((r) => (
                  <th
                    key={r.id}
                    className="px-3 py-3 text-center"
                    style={{ minWidth: 90 }}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className="w-7 h-7 rounded-md grid place-items-center text-white text-[10px] font-bold"
                        style={{
                          background: `linear-gradient(135deg, ${r.color}, ${r.color}DD)`,
                        }}
                      >
                        {r.code.slice(0, 2)}
                      </span>
                      <span className="text-[10px] font-bold text-text">
                        {r.code}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSION_GROUPS.map((group) => (
                <Fragment key={group.name}>
                  <tr className="bg-bg-subtle">
                    <td
                      colSpan={ADMIN_ROLES.length + 1}
                      className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-primary-700"
                    >
                      {group.name}
                    </td>
                  </tr>
                  {group.permissions.map((p) => (
                    <tr
                      key={p.code}
                      className="border-b border-border hover:bg-surface-2/30 last:border-0"
                    >
                      <td className="sticky left-0 bg-surface px-4 py-2.5 text-sm text-text">
                        <div className="font-semibold">{p.label}</div>
                        <div className="text-[10px] font-mono text-text-muted">
                          {p.code}
                        </div>
                      </td>
                      {ADMIN_ROLES.map((r) => {
                        const has = ROLE_PERMISSIONS[r.id]?.has(p.code);
                        return (
                          <td key={r.id} className="px-3 py-2.5 text-center">
                            {has ? (
                              <span
                                className="inline-flex items-center justify-center w-6 h-6 rounded-full text-white text-[10px] font-bold"
                                style={{
                                  background: `linear-gradient(135deg, ${r.color}, ${r.color}CC)`,
                                  boxShadow: `0 2px 6px -1px ${r.color}40`,
                                }}
                              >
                                ✓
                              </span>
                            ) : (
                              <span className="text-text-muted/40 text-sm">·</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function RoleCard({ role: r }: { role: AdminRole }) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury cursor-pointer"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${r.color}10 0%, transparent 60%), var(--color-surface)`,
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: `linear-gradient(90deg, ${r.color}, ${r.color}CC)` }}
      />

      <div className="flex items-start justify-between gap-2 mb-2 mt-2">
        <div
          className="w-11 h-11 rounded-xl grid place-items-center text-white"
          style={{
            background: `linear-gradient(135deg, ${r.color}, ${r.color}CC)`,
            boxShadow: `0 4px 12px -2px ${r.color}55`,
          }}
        >
          <ShieldCheck size={18} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
          Cấp {r.level}
        </span>
      </div>

      <div className="mb-1">
        <span
          className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
          style={{ background: `${r.color}15`, color: r.color }}
        >
          {r.code}
        </span>
      </div>
      <h3 className="text-md font-bold text-text leading-tight">{r.name}</h3>
      <p className="text-xs text-text-muted mt-1 line-clamp-2 leading-snug">
        {r.description}
      </p>

      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-border">
        <div>
          <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-text-muted">
            <Users size={9} />
            Người dùng
          </div>
          <div className="num text-lg font-bold text-text">{r.members}</div>
        </div>
        <div>
          <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-text-muted">
            <ShieldCheck size={9} />
            Quyền
          </div>
          <div className="num text-lg font-bold text-text">{r.permissions}</div>
        </div>
      </div>

      <div className="flex gap-2 mt-3">
        <button className="flex-1 h-7 rounded text-[11px] font-bold text-text-secondary bg-surface-2 hover:bg-surface-3 transition-colors inline-flex items-center justify-center gap-1">
          <Eye size={11} />
          Xem
        </button>
        <button className="flex-1 h-7 rounded text-[11px] font-bold text-primary-700 bg-primary-50 hover:bg-primary-100 transition-colors inline-flex items-center justify-center gap-1">
          <Edit size={11} />
          Sửa
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { MegaKpiRow } from "@/components/dashboard/mega-kpi";
import { ModuleHealthGrid } from "@/components/dashboard/module-health-grid";
import { TopPerformers } from "@/components/dashboard/top-performers";
import { CommandPalette } from "@/components/dashboard/command-palette";
import { RevenueCostChart } from "@/components/charts/revenue-cost-chart";
import { DepartmentBar } from "@/components/charts/department-bar";
import { ProjectStatusDonut } from "@/components/charts/project-status-donut";
import { HeadcountStack } from "@/components/charts/headcount-stack";
import { REVENUE_COST_TIMELINE, DASHBOARD_ACTIVITIES } from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [period, setPeriod] = useState("month");
  const [searchOpen, setSearchOpen] = useState(false);

  // Cmd+K hotkey
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div>
      {/* ========== HERO ========== */}
      <DashboardHero
        period={period}
        onPeriodChange={setPeriod}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* ========== MEGA KPI ROW ========== */}
      <MegaKpiRow />

      {/* ========== REVENUE / COST CHART ========== */}
      <Card className="mb-6" variant="luxury">
        <CardHeader>
          <div>
            <CardTitle className="text-lg">
              Doanh thu · Chi phí · Lợi nhuận — 6 tháng gần nhất
            </CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Composed chart đa trục — Doanh thu (area xanh) · Chi phí (cột cam) ·
              Lợi nhuận (đường vàng) · Tỷ suất LN % (đường tím dashed)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              ⤓ Excel
            </Button>
            <Button variant="ghost" size="sm">
              📊 PDF
            </Button>
          </div>
        </CardHeader>
        <div className="p-5 pt-0">
          <RevenueCostChart data={REVENUE_COST_TIMELINE} />
        </div>
      </Card>

      {/* ========== Department perf + Project status ========== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2" variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>Hiệu suất phòng ban T4/2026</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Doanh thu thực tế vs target — % đạt hiển thị bên phải
              </p>
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <DepartmentBar />
          </div>
        </Card>

        <Card variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>Trạng thái dự án</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Toàn bộ dự án đang theo dõi
              </p>
            </div>
          </CardHeader>
          <div className="p-4 pt-2">
            <ProjectStatusDonut />
          </div>
        </Card>
      </div>

      {/* ========== Headcount + Top Performers ========== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>Nhân sự 6 tháng</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Văn phòng (xanh) + Công trường (xanh lá)
              </p>
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <HeadcountStack />
          </div>
        </Card>

        <Card className="lg:col-span-2" variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>🏆 Top performers tháng này</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Nhân viên xuất sắc dựa trên KPI cá nhân
              </p>
            </div>
            <Button variant="ghost" size="sm">
              Xem BXH đầy đủ →
            </Button>
          </CardHeader>
          <TopPerformers />
        </Card>
      </div>

      {/* ========== Module Health Grid ========== */}
      <div className="mb-6">
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="text-lg font-bold text-gradient-luxury inline-block">
              Sức khỏe các module
            </h2>
            <p className="text-sm text-text-muted mt-0.5">
              Click để vào module — health score 0-100 dựa trên KPI module
            </p>
          </div>
        </div>
        <ModuleHealthGrid />
      </div>

      {/* ========== Activity Timeline (full width) ========== */}
      <Card variant="luxury">
        <CardHeader>
          <div>
            <CardTitle>Hoạt động gần đây — toàn hệ thống</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Cross-module activity stream — cập nhật real-time
            </p>
          </div>
          <Button variant="ghost" size="sm">
            Xem tất cả →
          </Button>
        </CardHeader>
        <div className="divide-y divide-border">
          {DASHBOARD_ACTIVITIES.map((a) => (
            <div
              key={a.id}
              className="flex items-start gap-4 px-5 py-3.5 hover:bg-surface-2/50 transition-colors group"
            >
              {/* Icon */}
              <div className="relative flex-shrink-0 mt-0.5">
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-full blur-sm opacity-40"
                  style={{ background: a.moduleColor }}
                />
                <div
                  className={cn(
                    "relative w-9 h-9 rounded-full grid place-items-center text-white text-sm font-bold",
                    a.type === "approval" && "bg-success",
                    a.type === "warning" && "bg-warning",
                    a.type === "create" && "bg-info",
                    a.type === "milestone" && "bg-primary-600",
                    a.type === "update" && "bg-text-muted",
                    a.type === "info" && "bg-info"
                  )}
                  style={{
                    background: `linear-gradient(135deg, ${a.moduleColor}, ${a.moduleColor}CC)`,
                    boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 4px 10px -2px ${a.moduleColor}55`,
                  }}
                >
                  {a.type === "approval" && "✓"}
                  {a.type === "warning" && "⚠"}
                  {a.type === "create" && "+"}
                  {a.type === "milestone" && "🏁"}
                  {a.type === "update" && "↻"}
                  {a.type === "info" && "i"}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="text-md text-text leading-snug">
                  <strong className="font-semibold">{a.actor}</strong>{" "}
                  <span className="text-text-secondary">{a.message}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      background: `${a.moduleColor}15`,
                      color: a.moduleColor,
                    }}
                  >
                    <span
                      className="w-1 h-1 rounded-full"
                      style={{ background: a.moduleColor }}
                    />
                    {a.module}
                  </span>
                  <span className="text-xs text-text-muted">
                    {formatRelative(a.timestamp)}
                  </span>
                </div>
              </div>

              <Avatar name={a.actor} size="sm" />
            </div>
          ))}
        </div>
      </Card>

      {/* ========== Footer disclaimer ========== */}
      <div className="mt-6 text-center text-xs text-text-muted">
        <span className="text-gradient-gold font-semibold">
          ★ Green Mark Engineering ERP ★
        </span>
        {" — "}
        Dữ liệu cập nhật mỗi 5 phút · Báo cáo cuối cùng:{" "}
        <span className="num font-semibold">29/04/2026 09:42</span>
      </div>

      {/* ========== Command Palette ========== */}
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

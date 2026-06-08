import Link from "next/link";
import {
  Users,
  TrendingUp,
  FileText,
  ArrowUpRight,
  Plus,
  Target,
  Download,
  ArrowUp,
  ArrowDown,
  Flame,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/table";
import { ModuleHero } from "@/components/ui/module-hero";
import { Avatar } from "@/components/ui/avatar";
import { RevenueAreaChart } from "@/components/charts/revenue-area-chart";
import { PipelineFunnelChart } from "@/components/charts/pipeline-funnel-chart";
import { QuotationStatusDonut } from "@/components/charts/quotation-status-donut";
import { TopCustomersBar } from "@/components/charts/top-customers-bar";
import { Sparkline } from "@/components/charts/sparkline";
import { AchievementBanner } from "@/components/kinh-doanh/achievement-banner";
import { QuickActions } from "@/components/kinh-doanh/quick-actions";
import { TodayFocus } from "@/components/kinh-doanh/today-focus";
import {
  CUSTOMERS,
  LEADS,
  QUOTATIONS,
  REVENUE_TIMELINE,
  SPARKLINE_DATA,
} from "@/lib/mock-data";
import { findModuleByPath } from "@/lib/modules";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/kinh-doanh")!;

function StatCardEnhanced({
  icon: Icon,
  label,
  value,
  detail,
  delta,
  positive,
  href,
  sparkline,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  detail: string;
  delta?: string;
  positive?: boolean;
  href?: string;
  sparkline?: number[];
  color: string;
}) {
  const Wrapper = href ? Link : "div";
  return (
    <Wrapper
      href={href as string}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border p-5 luxury-edge",
        "transition-all duration-300 ease-out-snap",
        href &&
          "cursor-pointer hover:-translate-y-1 hover:border-border-strong hover:shadow-luxury"
      )}
      style={{
        background: `
          radial-gradient(ellipse 100% 80% at 0% 0%, ${color}08 0%, transparent 60%),
          linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)
        `,
      }}
    >
      {/* Glow blob — animated on hover */}
      <div
        aria-hidden
        className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-500"
        style={{ background: color }}
      />

      {/* Subtle bottom shine */}
      <div
        aria-hidden
        className="absolute -bottom-8 left-1/3 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700"
        style={{ background: "#FCD34D" }}
      />

      <div className="relative flex items-start justify-between mb-3">
        {/* Premium icon — glow ring */}
        <div className="relative flex-shrink-0">
          <div
            aria-hidden
            className="absolute inset-0 rounded-xl blur-md opacity-50 group-hover:opacity-70 transition-opacity duration-300"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}AA)`,
            }}
          />
          <div
            className="relative w-12 h-12 rounded-xl grid place-items-center text-white transition-transform duration-300 ease-out-snap group-hover:scale-110 group-hover:rotate-3"
            style={{
              background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`,
              boxShadow: `
                0 1px 0 0 rgba(255,255,255,0.3) inset,
                0 8px 20px -4px ${color}60,
                0 2px 4px -1px ${color}40
              `,
            }}
          >
            {/* Inner shine */}
            <div
              aria-hidden
              className="absolute top-0.5 left-0.5 right-0.5 h-1/2 rounded-t-xl opacity-30"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.6), transparent)",
              }}
            />
            <Icon size={20} strokeWidth={2.2} className="relative" />
          </div>
        </div>
        {href && (
          <ArrowUpRight
            size={16}
            className="text-text-muted group-hover:text-primary-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
          />
        )}
      </div>

      <div className="relative">
        <div className="text-[10px] uppercase font-bold tracking-[0.15em] text-text-muted mb-1.5">
          {label}
        </div>
        <div
          className="num text-[32px] font-bold tracking-tight leading-none text-gradient-luxury"
          style={{
            backgroundImage: `linear-gradient(135deg, ${color} 0%, var(--color-text) 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {value}
        </div>
        <div className="flex items-center justify-between mt-2.5">
          <span className="text-sm text-text-muted">{detail}</span>
          {delta && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full shadow-sm",
                positive
                  ? "text-white"
                  : "text-white"
              )}
              style={{
                background: positive
                  ? "linear-gradient(135deg, #22C55E, #15803D)"
                  : "linear-gradient(135deg, #EF4444, #B91C1C)",
              }}
            >
              {positive ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
              {delta}
            </span>
          )}
        </div>

        {/* Sparkline trend */}
        {sparkline && (
          <div className="mt-3 -mx-1">
            <Sparkline data={sparkline} color={color} height={32} />
          </div>
        )}
      </div>
    </Wrapper>
  );
}

export default function KinhDoanhOverview() {
  const totalLeadValue = LEADS.filter(
    (l) => !["lost", "won"].includes(l.status)
  ).reduce((sum, l) => sum + l.estimatedValue, 0);
  const wonValue = LEADS.filter((l) => l.status === "won").reduce(
    (sum, l) => sum + l.estimatedValue,
    0
  );
  const pendingQuotes = QUOTATIONS.filter((q) => q.status === "pending").length;
  const activeCustomers = CUSTOMERS.filter((c) => c.status === "active").length;
  const lastRevenue = REVENUE_TIMELINE[REVENUE_TIMELINE.length - 1].revenue;
  const lastTarget = REVENUE_TIMELINE[REVENUE_TIMELINE.length - 1].target;
  const targetPct = ((lastRevenue / lastTarget) * 100).toFixed(1);

  // Hot deals — leads quan trọng sắp đóng
  const hotDeals = LEADS.filter(
    (l) => l.priority === "high" && !["won", "lost"].includes(l.status)
  ).slice(0, 3);

  return (
    <div>
      <ModuleHero
        title={MODULE.label}
        description={MODULE.description}
        icon={MODULE.icon}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <>
            <Button variant="secondary">
              <Download size={16} />
              Xuất báo cáo
            </Button>
            <Button>
              <Plus size={16} />
              Tạo cơ hội mới
            </Button>
          </>
        }
      />

      {/* ============== ACHIEVEMENT BANNER ============== */}
      <AchievementBanner
        title="🎉 Doanh thu T4/2026 vượt target"
        description="Đội Kinh doanh đã hoàn thành xuất sắc — chốt 7 deal trị giá 12,45 tỷ ₫. Tiếp tục giữ phong độ!"
        highlight={`+${targetPct}%`}
      />

      {/* ============== QUICK ACTIONS ============== */}
      <QuickActions />

      {/* ============== KPI CARDS với sparkline ============== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCardEnhanced
          icon={Users}
          label="Khách hàng hoạt động"
          value={activeCustomers}
          detail={`/ ${CUSTOMERS.length} tổng số`}
          href="/kinh-doanh/customers"
          color="#16A34A"
          sparkline={SPARKLINE_DATA.customers}
        />
        <StatCardEnhanced
          icon={Target}
          label="Pipeline mở"
          value={LEADS.filter((l) => !["won", "lost"].includes(l.status)).length}
          detail={`${(totalLeadValue / 1_000_000_000).toFixed(1)} tỷ ₫`}
          href="/kinh-doanh/leads"
          color="#0EA5E9"
          sparkline={SPARKLINE_DATA.pipeline}
        />
        <StatCardEnhanced
          icon={TrendingUp}
          label="Đã trúng thầu T4"
          value={LEADS.filter((l) => l.status === "won").length}
          detail={`${(wonValue / 1_000_000_000).toFixed(1)} tỷ ₫`}
          delta={`+${targetPct}%`}
          positive
          color="#22C55E"
          sparkline={SPARKLINE_DATA.won}
        />
        <StatCardEnhanced
          icon={FileText}
          label="Báo giá chờ duyệt"
          value={pendingQuotes}
          detail={`${QUOTATIONS.length} báo giá tổng`}
          href="/kinh-doanh/quotations"
          color="#F59E0B"
          sparkline={SPARKLINE_DATA.quotations}
        />
      </div>

      {/* ============== HOT DEALS BAND ============== */}
      <Card className="mb-6 overflow-hidden">
        <div
          className="px-5 py-3 border-b border-border flex items-center justify-between"
          style={{
            background:
              "linear-gradient(135deg, #FEF3C7 0%, #FFEDD5 100%)",
          }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-orange-500 grid place-items-center text-white shadow-sm">
              <Flame size={15} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-md font-bold text-orange-900">
                Cơ hội nóng — cần chú ý ngay
              </h3>
              <p className="text-xs text-orange-800/80">
                {hotDeals.length} deal ưu tiên cao đang trong pipeline
              </p>
            </div>
          </div>
          <Link href="/kinh-doanh/leads">
            <Button variant="ghost" size="sm">
              Xem tất cả →
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-x divide-border">
          {hotDeals.map((deal) => (
            <div
              key={deal.id}
              className="p-4 hover:bg-surface-2 transition-colors cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="mono text-xs text-text-muted">{deal.code}</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-danger bg-danger-bg px-1.5 py-0.5 rounded">
                  🔥 HOT
                </span>
              </div>
              <h4 className="text-md font-semibold text-text leading-snug mb-2 group-hover:text-primary-700 transition-colors">
                {deal.customerName}
              </h4>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-muted">{deal.source}</span>
                <span className="num text-md font-bold text-primary-700">
                  {(deal.estimatedValue / 1_000_000_000).toFixed(1)} tỷ
                </span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Avatar name={deal.assignee} size="sm" />
                <span className="text-xs text-text-secondary">
                  {deal.assignee}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* ============== REVENUE CHART (full width) ============== */}
      <Card className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Doanh thu 6 tháng gần nhất</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Xu hướng doanh thu vs target — đã đạt target 4/6 tháng
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-sm font-medium px-3 py-1.5 rounded text-text-muted hover:bg-surface-2">
              6T
            </button>
            <button className="text-sm font-medium px-3 py-1.5 rounded bg-primary-100 text-primary-700">
              12T
            </button>
            <button className="text-sm font-medium px-3 py-1.5 rounded text-text-muted hover:bg-surface-2">
              YTD
            </button>
          </div>
        </CardHeader>
        <div className="p-4 pt-0">
          <RevenueAreaChart data={REVENUE_TIMELINE} />
        </div>
      </Card>

      {/* ============== Pipeline + Today Focus + Donut ============== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Phân bố pipeline theo giai đoạn</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                {LEADS.length} cơ hội — tổng giá trị{" "}
                {formatVND(LEADS.reduce((s, l) => s + l.estimatedValue, 0))}
              </p>
            </div>
            <Link href="/kinh-doanh/leads">
              <Button variant="ghost" size="sm">
                Xem kanban →
              </Button>
            </Link>
          </CardHeader>
          <div className="p-4 pt-0">
            <PipelineFunnelChart />
          </div>
        </Card>

        <TodayFocus />
      </div>

      {/* ============== Top KH bar + Status donut ============== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Top 5 khách hàng theo doanh thu</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Lifetime revenue — VIP customers
              </p>
            </div>
            <Link href="/kinh-doanh/customers">
              <Button variant="ghost" size="sm">
                Xem tất cả →
              </Button>
            </Link>
          </CardHeader>
          <div className="p-4 pt-0">
            <TopCustomersBar />
          </div>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Báo giá theo trạng thái</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">Tỷ lệ duyệt T4</p>
            </div>
          </CardHeader>
          <div className="p-4 pt-2">
            <QuotationStatusDonut />
          </div>
        </Card>
      </div>

      {/* ============== Recent leads ============== */}
      <Card>
        <CardHeader>
          <CardTitle>Cơ hội mới nhất</CardTitle>
          <Link href="/kinh-doanh/leads">
            <Button variant="ghost" size="sm">
              Xem tất cả →
            </Button>
          </Link>
        </CardHeader>
        <Table>
          <Thead>
            <Tr>
              <Th>Mã</Th>
              <Th>Khách hàng</Th>
              <Th>Nguồn</Th>
              <Th className="text-right">Giá trị ước tính</Th>
              <Th>Phụ trách</Th>
              <Th>Đóng dự kiến</Th>
            </Tr>
          </Thead>
          <Tbody>
            {LEADS.slice(0, 6).map((l) => (
              <Tr key={l.id}>
                <Td className="mono text-text-secondary">{l.code}</Td>
                <Td className="font-medium">{l.customerName}</Td>
                <Td className="text-text-secondary">{l.source}</Td>
                <Td className="num text-right font-semibold">
                  {formatVND(l.estimatedValue)}
                </Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <Avatar name={l.assignee} size="sm" />
                    <span className="text-sm text-text-secondary">
                      {l.assignee}
                    </span>
                  </div>
                </Td>
                <Td className="text-text-secondary">{l.expectedCloseDate}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Card>
    </div>
  );
}

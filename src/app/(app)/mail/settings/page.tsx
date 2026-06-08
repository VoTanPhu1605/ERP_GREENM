"use client";

import { useState } from "react";
import {
  Cloud,
  CheckCircle2,
  RefreshCw,
  Unplug,
  Shield,
  Sparkles,
  Bell,
  Plus,
  Edit,
  Trash2,
  ChevronDown,
  Mail,
  Calendar,
  AlertTriangle,
  FileEdit,
  Wand2,
  Power,
  Lock,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MAIL_ACCOUNT,
  MAIL_AI_RULES,
  type MailAiRule,
} from "@/lib/mock-data";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

type Tab = "connection" | "rules" | "notifications" | "advanced";

export default function MailSettingsPage() {
  const [tab, setTab] = useState<Tab>("connection");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
          Cài đặt Microsoft 365
        </h1>
        <p className="text-md text-text-muted mt-1">
          Quản lý kết nối M365, quy tắc AI bóc tách, thông báo
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6 inline-flex items-center gap-1 p-1 bg-surface-2 rounded-xl border border-border overflow-x-auto">
        <TabButton icon={Cloud} label="Kết nối M365" active={tab === "connection"} onClick={() => setTab("connection")} color="#0078D4" />
        <TabButton icon={Sparkles} label="AI Rules" active={tab === "rules"} onClick={() => setTab("rules")} color="#A855F7" />
        <TabButton icon={Bell} label="Thông báo" active={tab === "notifications"} onClick={() => setTab("notifications")} color="#F59E0B" />
        <TabButton icon={Shield} label="Nâng cao" active={tab === "advanced"} onClick={() => setTab("advanced")} color="#DC2626" />
      </div>

      {tab === "connection" && <ConnectionTab />}
      {tab === "rules" && <RulesTab />}
      {tab === "notifications" && <NotificationsTab />}
      {tab === "advanced" && <AdvancedTab />}
    </div>
  );
}

// ============ CONNECTION TAB ============
function ConnectionTab() {
  return (
    <div className="space-y-6">
      {/* Connection status */}
      <Card variant="luxury" className="overflow-hidden">
        <div
          className="relative p-5"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,120,212,0.08), rgba(0,120,212,0.02))",
          }}
        >
          <div className="relative flex items-start gap-4 flex-wrap">
            <div
              className="w-16 h-16 rounded-2xl bg-white grid place-items-center flex-shrink-0 shadow-lg"
              style={{ boxShadow: "0 8px 24px -6px rgba(0,0,0,0.2)" }}
            >
              <svg viewBox="0 0 32 32" width="32" height="32">
                <rect x="2" y="2" width="13" height="13" fill="#F25022" />
                <rect x="17" y="2" width="13" height="13" fill="#7FBA00" />
                <rect x="2" y="17" width="13" height="13" fill="#00A4EF" />
                <rect x="17" y="17" width="13" height="13" fill="#FFB900" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h2 className="text-lg font-bold text-text">
                  Microsoft 365 Business
                </h2>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-success-bg text-success">
                  <CheckCircle2 size={11} strokeWidth={2.5} />
                  Đã kết nối
                </span>
              </div>
              <p className="text-sm text-text-secondary mono">{MAIL_ACCOUNT.email}</p>
              <p className="text-xs text-text-muted mt-1">
                Tenant: <span className="mono font-bold">{MAIL_ACCOUNT.tenantId}</span>
              </p>
              <p className="text-[11px] text-text-muted mt-2">
                Kết nối từ:{" "}
                <span className="font-bold text-text">
                  {MAIL_ACCOUNT.syncSince.split("-").reverse().join("/")}
                </span>{" "}
                · Sync gần nhất:{" "}
                <span className="font-bold text-text">
                  {formatDateTime(MAIL_ACCOUNT.lastSyncAt)}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost">
                <RefreshCw size={14} />
                Sync lại
              </Button>
              <Button variant="ghost" className="text-danger hover:bg-danger-bg">
                <Unplug size={14} />
                Ngắt kết nối
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* OAuth scopes */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock size={17} className="text-success" />
            <CardTitle>Quyền OAuth được cấp</CardTitle>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-success bg-success-bg px-2 py-0.5 rounded">
            {MAIL_ACCOUNT.scopes.length} scope
          </span>
        </CardHeader>
        <div className="divide-y divide-border">
          {[
            { scope: "Mail.Read", label: "Đọc email", description: "Đọc inbox, sent, archive, drafts" },
            { scope: "Mail.Send", label: "Gửi email", description: "Gửi email thay mặt user" },
            { scope: "Calendars.ReadWrite", label: "Lịch (đọc + ghi)", description: "Đọc lịch + tạo sự kiện từ AI extract" },
            { scope: "Contacts.Read", label: "Đọc danh bạ", description: "Tự fill tên/email khi soạn mail" },
            { scope: "offline_access", label: "Truy cập offline", description: "Refresh token để duy trì kết nối lâu dài" },
          ].map((s) => (
            <div key={s.scope} className="px-5 py-3 flex items-center gap-3">
              <CheckCircle2
                size={16}
                className="text-success flex-shrink-0"
                strokeWidth={2.4}
              />
              <div className="flex-1">
                <div className="text-sm font-bold text-text">{s.label}</div>
                <div className="text-[11px] text-text-muted">
                  <span className="mono font-bold">{s.scope}</span> · {s.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Sync settings */}
      <Card variant="luxury">
        <CardHeader>
          <div className="flex items-center gap-2">
            <RefreshCw size={17} className="text-info" />
            <CardTitle>Cấu hình đồng bộ</CardTitle>
          </div>
        </CardHeader>
        <div className="p-5 pt-0 space-y-4">
          <SettingRow
            label="Tần suất sync"
            description="Chu kỳ kiểm tra email mới từ M365"
            control={
              <select className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-sm font-bold text-text focus:outline-none focus:border-primary-500 appearance-none cursor-pointer">
                <option>Mỗi 1 phút (real-time)</option>
                <option selected>Mỗi 5 phút</option>
                <option>Mỗi 15 phút</option>
                <option>Mỗi 30 phút</option>
                <option>Mỗi 1 giờ</option>
              </select>
            }
          />
          <SettingRow
            label="Sync lịch sử từ"
            description={`Hiện đang sync ${MAIL_ACCOUNT.totalEmails.toLocaleString("vi-VN")} email từ ${MAIL_ACCOUNT.syncSince}`}
            control={
              <select className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-sm font-bold text-text focus:outline-none focus:border-primary-500 appearance-none cursor-pointer">
                <option>3 tháng gần nhất</option>
                <option>6 tháng gần nhất</option>
                <option>1 năm gần nhất</option>
                <option selected>2 năm (từ T8/2024)</option>
                <option>Toàn bộ</option>
              </select>
            }
          />
          <SettingRow
            label="Folder sync"
            description="Chọn folder cần đồng bộ về hệ thống"
            control={
              <Button variant="ghost">
                <FileEdit size={13} />
                Chọn (5/7 folder)
              </Button>
            }
          />
          <SettingRow
            label="Webhook Microsoft Graph"
            description={`https://erp.greenmark.vn/api/webhook/m365 · ${MAIL_ACCOUNT.syncIntervalMin}p refresh`}
            control={
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-success-bg text-success">
                <CheckCircle2 size={11} />
                Active
              </span>
            }
          />
        </div>
      </Card>
    </div>
  );
}

// ============ RULES TAB ============
function RulesTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-sm text-text-secondary max-w-2xl">
          AI tự động phân tích mỗi email mới đến và áp dụng các quy tắc dưới đây.
          Bạn có thể bật/tắt từng rule hoặc tạo rule mới.
        </p>
        <Button>
          <Plus size={14} />
          Tạo rule mới
        </Button>
      </div>

      <div className="space-y-3">
        {MAIL_AI_RULES.map((r) => (
          <RuleCard key={r.id} rule={r} />
        ))}
      </div>

      {/* Try AI playground */}
      <Card variant="luxury" className="overflow-hidden">
        <div
          className="relative p-5"
          style={{
            background:
              "linear-gradient(135deg, rgba(168,85,247,0.08), rgba(168,85,247,0.02))",
          }}
        >
          <div className="relative flex items-start gap-4">
            <div
              className="w-12 h-12 rounded-xl grid place-items-center text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #A855F7, #7E22CE)" }}
            >
              <Wand2 size={20} strokeWidth={2.3} />
            </div>
            <div className="flex-1">
              <h3 className="text-md font-bold text-text">
                Thử nghiệm AI extraction
              </h3>
              <p className="text-sm text-text-secondary mt-1 leading-snug">
                Dán nội dung email mẫu vào để xem AI sẽ bóc tách thông tin gì
                trước khi áp dụng rule.
              </p>
              <textarea
                rows={4}
                placeholder="VD: Anh Phú, mời anh họp duyệt thanh toán đợt 1 vào 14h00 thứ 5 ngày 15/05/2026 tại VCB Bonday tầng 12..."
                className="w-full mt-3 p-3 rounded-lg bg-surface border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500 resize-y"
              />
              <Button className="mt-3">
                <Sparkles size={14} />
                Phân tích bằng AI
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function RuleCard({ rule: r }: { rule: MailAiRule }) {
  return (
    <Card
      variant="luxury"
      className={cn("p-4 transition-opacity", !r.enabled && "opacity-60")}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-11 h-11 rounded-xl grid place-items-center text-white flex-shrink-0"
          style={{
            background: r.enabled
              ? "linear-gradient(135deg, #A855F7, #7E22CE)"
              : "linear-gradient(135deg, #94A3B8, #64748B)",
            boxShadow: r.enabled
              ? "0 4px 12px -3px rgba(168,85,247,0.4)"
              : undefined,
          }}
        >
          <Sparkles size={17} strokeWidth={2.3} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="text-md font-bold text-text">{r.name}</h3>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-info-bg text-info uppercase tracking-wider">
              {r.category}
            </span>
            <span
              className="text-[10px] font-bold ml-auto px-1.5 py-0.5 rounded"
              style={{
                background: r.confidence >= 90 ? "rgba(22,163,74,0.10)" : "rgba(245,158,11,0.10)",
                color: r.confidence >= 90 ? "#16A34A" : "#F59E0B",
              }}
            >
              {r.confidence}% accuracy
            </span>
          </div>
          <p className="text-sm text-text-secondary leading-snug">
            {r.description}
          </p>
          <p className="text-xs text-text-muted mt-1 leading-snug">
            <ArrowRight />
            {r.action}
          </p>

          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
              Keywords:
            </span>
            {r.keywords.slice(0, 6).map((k) => (
              <span
                key={k}
                className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-surface-2 text-text-secondary"
              >
                {k}
              </span>
            ))}
            {r.keywords.length > 6 && (
              <span className="text-[10px] text-text-muted">
                +{r.keywords.length - 6}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
            <span className="text-[11px] text-text-muted">
              <span className="font-bold num text-text">{r.triggeredCount30d}</span>{" "}
              email khớp trong 30 ngày
            </span>
            <div className="ml-auto flex items-center gap-1">
              <Toggle enabled={r.enabled} />
              <button className="w-8 h-8 rounded grid place-items-center text-text-muted hover:bg-surface-2">
                <Edit size={13} />
              </button>
              <button className="w-8 h-8 rounded grid place-items-center text-text-muted hover:bg-danger-bg hover:text-danger">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function ArrowRight() {
  return <span className="inline-block mr-1 text-text-muted">→</span>;
}

// ============ NOTIFICATIONS TAB ============
function NotificationsTab() {
  return (
    <div className="space-y-6">
      <Card variant="luxury">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell size={17} className="text-warning" />
            <CardTitle>Kênh thông báo</CardTitle>
          </div>
        </CardHeader>
        <div className="p-5 pt-0 space-y-3">
          <NotificationChannel
            icon={Globe}
            label="Push notification web"
            description="Hiện popup trên trình duyệt khi sắp đến giờ"
            enabled
            color="#0EA5E9"
          />
          <NotificationChannel
            icon={Mail}
            label="Email reminder M365"
            description="Gửi email nhắc lại trước 30p"
            enabled
            color="#0078D4"
          />
          <NotificationChannel
            icon={Bell}
            label="Zalo OA"
            description="Gửi tin nhắn Zalo OA của công ty"
            enabled={false}
            color="#0084FF"
          />
          <NotificationChannel
            icon={Bell}
            label="SMS"
            description="Gửi SMS (chỉ cho lịch ưu tiên cao)"
            enabled={false}
            color="#16A34A"
          />
        </div>
      </Card>

      <Card variant="luxury">
        <CardHeader>
          <CardTitle>Thời điểm thông báo mặc định</CardTitle>
        </CardHeader>
        <div className="p-5 pt-0 space-y-3">
          <SettingRow
            label="Cuộc họp / gặp gỡ"
            description="Nhắc trước giờ họp"
            control={
              <select className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-sm font-bold text-text focus:outline-none">
                <option>15 phút trước</option>
                <option>30 phút trước</option>
                <option selected>1 giờ trước</option>
                <option>2 giờ trước</option>
              </select>
            }
          />
          <SettingRow
            label="Khảo sát hiện trường"
            description="Nhắc trước giờ xuống công trình"
            control={
              <select className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-sm font-bold text-text focus:outline-none">
                <option>30 phút</option>
                <option selected>1 giờ</option>
                <option>2 giờ</option>
              </select>
            }
          />
          <SettingRow
            label="Deadline"
            description="Nhắc trước hạn chót"
            control={
              <select className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-sm font-bold text-text focus:outline-none">
                <option>1 ngày trước</option>
                <option selected>2 ngày trước</option>
                <option>3 ngày trước</option>
                <option>1 tuần trước</option>
              </select>
            }
          />
        </div>
      </Card>
    </div>
  );
}

function NotificationChannel({
  icon: Icon,
  label,
  description,
  enabled,
  color,
}: {
  icon: LucideIcon;
  label: string;
  description: string;
  enabled: boolean;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface-2">
      <div
        className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${color}, ${color}CC)` }}
      >
        <Icon size={17} strokeWidth={2.3} />
      </div>
      <div className="flex-1">
        <div className="text-sm font-bold text-text">{label}</div>
        <div className="text-[11px] text-text-muted">{description}</div>
      </div>
      <Toggle enabled={enabled} />
    </div>
  );
}

// ============ ADVANCED TAB ============
function AdvancedTab() {
  return (
    <div className="space-y-6">
      <Card variant="luxury">
        <CardHeader>
          <CardTitle>API & Webhooks</CardTitle>
        </CardHeader>
        <div className="p-5 pt-0 space-y-3">
          <SettingRow
            label="Microsoft Graph endpoint"
            description="https://graph.microsoft.com/v1.0/me/messages"
            control={
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-success-bg text-success mono">
                v1.0
              </span>
            }
          />
          <SettingRow
            label="Webhook subscription"
            description="Lifetime: 71 giờ (tự renew) · Resource: /me/mailFolders('Inbox')/messages"
            control={
              <Button variant="ghost">
                <RefreshCw size={13} />
                Renew now
              </Button>
            }
          />
        </div>
      </Card>

      <Card variant="luxury">
        <CardHeader>
          <CardTitle>Lưu trữ & GDPR</CardTitle>
        </CardHeader>
        <div className="p-5 pt-0 space-y-3">
          <SettingRow
            label="Thời gian lưu trữ"
            description="Email được lưu trong hệ thống bao lâu"
            control={
              <select className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-sm font-bold text-text focus:outline-none">
                <option>6 tháng</option>
                <option>1 năm</option>
                <option selected>2 năm</option>
                <option>5 năm</option>
                <option>Vĩnh viễn</option>
              </select>
            }
          />
          <SettingRow
            label="Mã hóa nội dung"
            description="Mã hóa AES-256 ở mức database"
            control={
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-success-bg text-success">
                <Lock size={11} />
                Đang bật
              </span>
            }
          />
          <SettingRow
            label="Xuất dữ liệu (GDPR)"
            description="Tải toàn bộ email + metadata"
            control={
              <Button variant="ghost">Yêu cầu xuất</Button>
            }
          />
          <SettingRow
            label="Xóa toàn bộ dữ liệu"
            description="Xóa tất cả email đã sync khỏi hệ thống (M365 không bị ảnh hưởng)"
            control={
              <Button variant="ghost" className="text-danger hover:bg-danger-bg">
                <Trash2 size={13} />
                Xóa
              </Button>
            }
          />
        </div>
      </Card>

      <Card variant="luxury">
        <div className="p-5 flex items-start gap-3 bg-warning-bg/40 border border-warning/20 rounded-lg">
          <AlertTriangle size={20} className="text-warning flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-md font-bold text-text">Cảnh báo về quyền</h3>
            <p className="text-sm text-text-secondary mt-1 leading-snug">
              Mọi thao tác trên email (đọc, gửi, xóa, tạo lịch) đều được log
              audit. Tài khoản admin BOD có thể xem nhật ký truy cập.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ============ Shared components ============
function SettingRow({
  label,
  description,
  control,
}: {
  label: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-3 border-b border-border last:border-0">
      <div className="flex-1">
        <div className="text-sm font-bold text-text">{label}</div>
        <div className="text-[11px] text-text-muted mt-0.5">
          {description}
        </div>
      </div>
      <div className="flex-shrink-0">{control}</div>
    </div>
  );
}

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <div
      className={cn(
        "relative w-10 h-5 rounded-full transition-colors flex-shrink-0 cursor-pointer",
        enabled ? "bg-success" : "bg-surface-3"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform",
          enabled ? "translate-x-[22px]" : "translate-x-0.5"
        )}
      />
    </div>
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
        "inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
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

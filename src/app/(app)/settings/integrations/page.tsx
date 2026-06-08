"use client";

import { useState } from "react";
import {
  Plug,
  CheckCircle2,
  ExternalLink,
  Receipt,
  Building2,
  MessageSquare,
  Database,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  SettingSection,
  SettingRow,
} from "@/components/settings/setting-row";
import { cn } from "@/lib/utils";

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  category: "finance" | "comms" | "data" | "calendar";
  status: "connected" | "available" | "premium";
  lastSync?: string;
}

const INTEGRATIONS: Integration[] = [
  {
    id: "vnpt-einvoice",
    name: "VNPT eInvoice",
    description: "Phát hành hóa đơn điện tử theo TT 78/2021/TT-BTC",
    icon: Receipt,
    color: "#DC2626",
    category: "finance",
    status: "connected",
    lastSync: "Đồng bộ 5 phút trước",
  },
  {
    id: "vietcombank",
    name: "Vietcombank Connect",
    description: "Đối soát sao kê tự động qua API ngân hàng",
    icon: Building2,
    color: "#16A34A",
    category: "finance",
    status: "connected",
    lastSync: "Đồng bộ 12 phút trước",
  },
  {
    id: "misa",
    name: "MISA AMIS",
    description: "Đồng bộ kế toán + hóa đơn 2 chiều với MISA",
    icon: Database,
    color: "#F97316",
    category: "data",
    status: "available",
  },
  {
    id: "google-cal",
    name: "Google Calendar",
    description: "Đồng bộ lịch họp 2 chiều với Google Workspace",
    icon: Plug,
    color: "#0EA5E9",
    category: "calendar",
    status: "connected",
    lastSync: "Realtime",
  },
  {
    id: "slack",
    name: "Slack",
    description: "Push thông báo từ ERP vào kênh Slack của team",
    icon: MessageSquare,
    color: "#A855F7",
    category: "comms",
    status: "available",
  },
  {
    id: "outlook",
    name: "Microsoft Outlook",
    description: "Đồng bộ lịch + email với Microsoft 365",
    icon: Mail,
    color: "#3B82F6",
    category: "comms",
    status: "premium",
  },
  {
    id: "zalo-oa",
    name: "Zalo OA",
    description: "Gửi thông báo đến KH qua Zalo Official Account",
    icon: MessageSquare,
    color: "#0EA5E9",
    category: "comms",
    status: "available",
  },
  {
    id: "viettel-einvoice",
    name: "Viettel SInvoice",
    description: "Hóa đơn điện tử qua Viettel — backup cho VNPT",
    icon: Receipt,
    color: "#EF4444",
    category: "finance",
    status: "available",
  },
];

const CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "finance", label: "Tài chính" },
  { id: "comms", label: "Giao tiếp" },
  { id: "data", label: "Dữ liệu" },
  { id: "calendar", label: "Lịch" },
];

export default function IntegrationsSettings() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = INTEGRATIONS.filter(
    (i) => filter === "all" || i.category === filter
  );

  const connected = INTEGRATIONS.filter((i) => i.status === "connected").length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gradient-luxury inline-block">
          Tích hợp
        </h1>
        <p className="text-md text-text-muted mt-1">
          Kết nối Greenmark ERP với các dịch vụ bên ngoài —{" "}
          <strong className="text-success num">{connected}</strong>/
          <span className="num">{INTEGRATIONS.length}</span> đã kết nối.
        </p>
      </div>

      {/* Filter */}
      <div className="flex gap-1 bg-surface border border-border rounded-lg p-1 mb-5">
        {CATEGORIES.map((c) => {
          const isActive = filter === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                "px-3 h-8 rounded text-sm font-semibold transition-all",
                isActive
                  ? "bg-primary-600 text-white shadow-sm"
                  : "text-text-secondary hover:bg-surface-2 hover:text-text"
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Connected integrations summary */}
      <SettingSection
        title="Đang kết nối"
        description={`${connected} dịch vụ đang hoạt động — đồng bộ realtime`}
        icon={<CheckCircle2 size={18} />}
        accent="#16A34A"
      >
        {filtered.filter((i) => i.status === "connected").length === 0 ? (
          <div className="text-center py-8 text-sm text-text-muted">
            Không có dịch vụ nào trong danh mục này đang kết nối.
          </div>
        ) : (
          filtered
            .filter((i) => i.status === "connected")
            .map((i) => <IntegrationRow key={i.id} integration={i} />)
        )}
      </SettingSection>

      {/* Available */}
      <SettingSection
        title="Có sẵn để kết nối"
        description="Click 'Kết nối' để cài đặt OAuth + chọn quyền"
        icon={<Plug size={18} />}
        accent="#0EA5E9"
      >
        {filtered
          .filter((i) => i.status !== "connected")
          .map((i) => (
            <IntegrationRow key={i.id} integration={i} />
          ))}
      </SettingSection>

      {/* Webhook + API */}
      <SettingSection
        title="API & Webhook"
        description="Tự xây dựng tích hợp riêng — hỗ trợ developer team"
        icon={<Database size={18} />}
        accent="#A855F7"
      >
        <SettingRow
          label="API Personal Token"
          description="Tạo token để gọi API thay mặt bạn — KHÔNG share với ai"
        >
          <Button variant="secondary" size="sm">
            Tạo token
          </Button>
        </SettingRow>
        <SettingRow
          label="Webhook URL"
          description="Nhận event realtime từ ERP qua POST request"
        >
          <Button variant="secondary" size="sm">
            <ExternalLink size={13} />
            Cấu hình webhook
          </Button>
        </SettingRow>
        <SettingRow
          label="API Documentation"
          description="Hướng dẫn sử dụng REST API + GraphQL"
        >
          <Button variant="ghost" size="sm">
            Xem docs →
          </Button>
        </SettingRow>
      </SettingSection>
    </div>
  );
}

function IntegrationRow({ integration: i }: { integration: Integration }) {
  const Icon = i.icon;

  return (
    <div className="px-5 py-4 flex items-start gap-4">
      <div className="relative flex-shrink-0">
        <div
          aria-hidden
          className="absolute inset-0 rounded-xl blur-sm opacity-40"
          style={{ background: i.color }}
        />
        <div
          className="relative w-12 h-12 rounded-xl grid place-items-center text-white"
          style={{
            background: `linear-gradient(135deg, ${i.color}, ${i.color}CC)`,
            boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 4px 10px -2px ${i.color}40`,
          }}
        >
          <Icon size={20} strokeWidth={2.2} />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-md font-bold text-text">{i.name}</span>
          {i.status === "connected" && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-success bg-success-bg px-1.5 py-0.5 rounded inline-flex items-center gap-1">
              <CheckCircle2 size={10} />
              Đã kết nối
            </span>
          )}
          {i.status === "premium" && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-warning bg-warning-bg px-1.5 py-0.5 rounded">
              ★ Premium
            </span>
          )}
        </div>
        <p className="text-sm text-text-muted mt-0.5">{i.description}</p>
        {i.lastSync && (
          <p className="text-xs text-success font-semibold mt-1">
            ● {i.lastSync}
          </p>
        )}
      </div>

      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        {i.status === "connected" ? (
          <>
            <Switch defaultChecked />
            <Button variant="ghost" size="sm" className="text-text-muted">
              Cấu hình
            </Button>
          </>
        ) : i.status === "premium" ? (
          <Button variant="gold" size="sm">
            ★ Nâng cấp
          </Button>
        ) : (
          <Button size="sm">
            <Plug size={13} />
            Kết nối
          </Button>
        )}
      </div>
    </div>
  );
}

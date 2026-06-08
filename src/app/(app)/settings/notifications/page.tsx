"use client";

import { useState } from "react";
import { Bell, Mail, MonitorSmartphone, Volume2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  SettingSection,
  SettingRow,
} from "@/components/settings/setting-row";

interface ChannelState {
  email: boolean;
  inapp: boolean;
  push: boolean;
}

const CATEGORIES = [
  {
    id: "tasks",
    label: "Việc cần làm",
    description: "Việc được giao, sắp đến hạn, quá hạn",
    icon: "📋",
  },
  {
    id: "approvals",
    label: "Phê duyệt",
    description: "Yêu cầu duyệt báo giá, đơn hàng, công nợ",
    icon: "✅",
  },
  {
    id: "messages",
    label: "Tin nhắn",
    description: "Chat 1-1 và nhóm trong Mạng nội bộ",
    icon: "💬",
  },
  {
    id: "social",
    label: "Mạng nội bộ",
    description: "Like, comment, mention từ đồng nghiệp",
    icon: "👥",
  },
  {
    id: "kpi",
    label: "Báo cáo & KPI",
    description: "Báo cáo tuần, KPI cá nhân, milestone đạt được",
    icon: "📊",
  },
  {
    id: "system",
    label: "Hệ thống",
    description: "Bảo trì, cập nhật, cảnh báo bảo mật",
    icon: "⚙️",
  },
];

export default function NotificationsSettings() {
  const [channels, setChannels] = useState<Record<string, ChannelState>>(() =>
    Object.fromEntries(
      CATEGORIES.map((c) => [
        c.id,
        { email: c.id !== "social", inapp: true, push: c.id !== "kpi" },
      ])
    )
  );

  const [doNotDisturb, setDoNotDisturb] = useState(false);
  const [sound, setSound] = useState(true);

  function toggleChannel(catId: string, ch: keyof ChannelState) {
    setChannels((prev) => ({
      ...prev,
      [catId]: { ...prev[catId], [ch]: !prev[catId][ch] },
    }));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gradient-luxury inline-block">
          Thông báo
        </h1>
        <p className="text-md text-text-muted mt-1">
          Chọn cách bạn nhận thông báo cho từng loại sự kiện.
        </p>
      </div>

      {/* Master controls */}
      <SettingSection
        title="Tùy chọn chung"
        description="Cài đặt chung áp dụng cho mọi thông báo"
        icon={<Bell size={18} />}
        accent="#F59E0B"
      >
        <SettingRow
          label="Chế độ Không làm phiền"
          description="Tạm tắt mọi thông báo trong giờ làm việc tập trung. Vẫn nhận thông báo khẩn cấp."
        >
          <Switch checked={doNotDisturb} onChange={setDoNotDisturb} />
        </SettingRow>
        <SettingRow
          label="Âm thanh thông báo"
          description="Phát chuông khi có thông báo mới (in-app)"
        >
          <Switch checked={sound} onChange={setSound} />
        </SettingRow>
      </SettingSection>

      {/* Per-category */}
      <SettingSection
        title="Theo loại thông báo"
        description="Chọn kênh nhận cho từng nhóm sự kiện"
        icon={<Volume2 size={18} />}
        accent="#A855F7"
      >
        {/* Header row */}
        <div className="hidden md:grid md:grid-cols-[1fr_80px_80px_80px] gap-3 px-5 py-2 bg-bg-subtle border-b border-border text-[10px] font-bold uppercase tracking-wider text-text-muted">
          <div>Loại</div>
          <div className="text-center flex items-center gap-1 justify-center">
            <Mail size={11} />
            Email
          </div>
          <div className="text-center flex items-center gap-1 justify-center">
            <Bell size={11} />
            In-app
          </div>
          <div className="text-center flex items-center gap-1 justify-center">
            <MonitorSmartphone size={11} />
            Push
          </div>
        </div>

        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="grid grid-cols-1 md:grid-cols-[1fr_80px_80px_80px] gap-3 px-5 py-3 items-center"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">{cat.icon}</span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-text">{cat.label}</div>
                <div className="text-xs text-text-muted line-clamp-1">
                  {cat.description}
                </div>
              </div>
            </div>
            <div className="flex md:justify-center gap-2 md:gap-0 items-center">
              <span className="md:hidden text-xs font-semibold text-text-muted w-16">
                Email
              </span>
              <Switch
                size="sm"
                checked={channels[cat.id].email}
                onChange={() => toggleChannel(cat.id, "email")}
              />
            </div>
            <div className="flex md:justify-center gap-2 md:gap-0 items-center">
              <span className="md:hidden text-xs font-semibold text-text-muted w-16">
                In-app
              </span>
              <Switch
                size="sm"
                checked={channels[cat.id].inapp}
                onChange={() => toggleChannel(cat.id, "inapp")}
              />
            </div>
            <div className="flex md:justify-center gap-2 md:gap-0 items-center">
              <span className="md:hidden text-xs font-semibold text-text-muted w-16">
                Push
              </span>
              <Switch
                size="sm"
                checked={channels[cat.id].push}
                onChange={() => toggleChannel(cat.id, "push")}
              />
            </div>
          </div>
        ))}
      </SettingSection>

      {/* Email digest */}
      <SettingSection
        title="Email tổng hợp"
        description="Nhận bản tóm tắt định kỳ qua email — bớt thông báo lẻ tẻ"
        icon={<Mail size={18} />}
        accent="#0EA5E9"
      >
        <SettingRow
          label="Tần suất"
          description="Tần suất gửi email tổng hợp"
        >
          <select
            defaultValue="daily"
            className="h-9 px-3 bg-surface border border-border-strong rounded text-sm text-text focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
          >
            <option value="off">Tắt</option>
            <option value="daily">Hằng ngày — 8:00 sáng</option>
            <option value="weekly">Hằng tuần — Thứ 2 sáng</option>
            <option value="instant">Ngay khi có sự kiện</option>
          </select>
        </SettingRow>
      </SettingSection>
    </div>
  );
}

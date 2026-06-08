"use client";

import { useState } from "react";
import { ShieldCheck, Eye, Database, History, FileDown, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  SettingSection,
  SettingRow,
} from "@/components/settings/setting-row";

const AUDIT_LOG = [
  {
    id: "a1",
    action: "Đăng nhập từ thiết bị mới",
    detail: "Chrome 130 · TP.HCM, VN",
    time: "Hôm nay, 09:15",
    type: "info" as const,
  },
  {
    id: "a2",
    action: "Đổi mật khẩu",
    detail: "Mật khẩu được cập nhật thành công",
    time: "12/02/2026, 14:30",
    type: "success" as const,
  },
  {
    id: "a3",
    action: "Bật xác thực 2 lớp",
    detail: "Kết nối Google Authenticator",
    time: "08/01/2026, 10:22",
    type: "success" as const,
  },
  {
    id: "a4",
    action: "Cảnh báo: đăng nhập thất bại",
    detail: "Sai mật khẩu 3 lần · IP: 113.161.5.78",
    time: "20/12/2025, 23:45",
    type: "warning" as const,
  },
  {
    id: "a5",
    action: "Cập nhật thông tin cá nhân",
    detail: "Đổi số điện thoại",
    time: "15/12/2025, 11:08",
    type: "info" as const,
  },
];

export default function PrivacySettings() {
  const [profileVisibility, setProfileVisibility] = useState("colleagues");
  const [showOnline, setShowOnline] = useState(true);
  const [showLastSeen, setShowLastSeen] = useState(true);
  const [searchable, setSearchable] = useState(true);
  const [analytics, setAnalytics] = useState(true);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gradient-luxury inline-block">
          Quyền riêng tư
        </h1>
        <p className="text-md text-text-muted mt-1">
          Kiểm soát ai thấy gì, dữ liệu của bạn và lịch sử hoạt động.
        </p>
      </div>

      {/* Profile visibility */}
      <SettingSection
        title="Hiển thị hồ sơ"
        description="Ai có thể xem trang cá nhân và thông tin của bạn"
        icon={<Eye size={18} />}
        accent="#0EA5E9"
      >
        <SettingRow
          label="Trang cá nhân"
          description="Ai có thể xem trang cá nhân, bài đăng và ảnh của bạn"
        >
          <select
            value={profileVisibility}
            onChange={(e) => setProfileVisibility(e.target.value)}
            className="h-9 px-3 bg-surface border border-border-strong rounded text-sm text-text focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
          >
            <option value="all">🌍 Toàn công ty</option>
            <option value="colleagues">👥 Đồng nghiệp cùng phòng ban</option>
            <option value="connections">🤝 Chỉ người tôi kết nối</option>
            <option value="onlyme">🔒 Chỉ mình tôi</option>
          </select>
        </SettingRow>
        <SettingRow
          label="Hiển thị trạng thái online"
          description="Đồng nghiệp thấy khi bạn đang hoạt động"
        >
          <Switch checked={showOnline} onChange={setShowOnline} />
        </SettingRow>
        <SettingRow
          label="Hiển thị 'lần cuối hoạt động'"
          description="Khác có thể thấy 'Hoạt động 2 giờ trước' khi bạn offline"
        >
          <Switch checked={showLastSeen} onChange={setShowLastSeen} />
        </SettingRow>
        <SettingRow
          label="Cho phép tìm kiếm"
          description="Đồng nghiệp có thể tìm bạn qua tên, email, số điện thoại"
        >
          <Switch checked={searchable} onChange={setSearchable} />
        </SettingRow>
      </SettingSection>

      {/* Data & analytics */}
      <SettingSection
        title="Dữ liệu & phân tích"
        description="Cách Greenmark thu thập và sử dụng dữ liệu"
        icon={<Database size={18} />}
        accent="#A855F7"
      >
        <SettingRow
          label="Phân tích sử dụng"
          description="Cho phép thu thập số liệu ẩn danh để cải thiện sản phẩm"
        >
          <Switch checked={analytics} onChange={setAnalytics} />
        </SettingRow>
        <SettingRow
          label="Tải xuống dữ liệu cá nhân"
          description="Yêu cầu bản sao toàn bộ dữ liệu của bạn (JSON + CSV)"
        >
          <Button variant="secondary" size="sm">
            <FileDown size={13} />
            Yêu cầu tải về
          </Button>
        </SettingRow>
      </SettingSection>

      {/* Audit log */}
      <SettingSection
        title="Lịch sử hoạt động"
        description="Audit log — mọi thay đổi quan trọng trên tài khoản"
        icon={<History size={18} />}
        accent="#16A34A"
      >
        {AUDIT_LOG.map((a) => (
          <div key={a.id} className="px-5 py-3 flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-full grid place-items-center text-white text-xs font-bold flex-shrink-0"
              style={{
                background:
                  a.type === "success"
                    ? "linear-gradient(135deg, #22C55E, #15803D)"
                    : a.type === "warning"
                    ? "linear-gradient(135deg, #F59E0B, #B45309)"
                    : "linear-gradient(135deg, #0EA5E9, #0369A1)",
              }}
            >
              {a.type === "success" && "✓"}
              {a.type === "warning" && "!"}
              {a.type === "info" && "i"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-text">{a.action}</div>
              <div className="text-xs text-text-muted mt-0.5">{a.detail}</div>
            </div>
            <span className="text-xs text-text-muted flex-shrink-0">
              {a.time}
            </span>
          </div>
        ))}
        <div className="px-5 py-3 bg-bg-subtle">
          <Button variant="ghost" size="sm" className="text-primary-700">
            Xem toàn bộ audit log →
          </Button>
        </div>
      </SettingSection>

      {/* Danger zone */}
      <div className="mt-6 rounded-xl border-2 border-danger/30 bg-danger-bg/30 overflow-hidden">
        <div className="px-5 py-4 border-b border-danger/20 bg-danger-bg/50">
          <h3 className="text-md font-bold text-danger flex items-center gap-2">
            <ShieldCheck size={16} />
            Vùng nguy hiểm
          </h3>
          <p className="text-sm text-text-secondary mt-1">
            Các thao tác không thể hoàn tác. Hãy chắc chắn trước khi thực hiện.
          </p>
        </div>
        <div className="divide-y divide-danger/20">
          <SettingRow
            label="Vô hiệu hóa tài khoản tạm thời"
            description="Tài khoản sẽ ẩn khỏi danh bạ. Có thể kích hoạt lại bất cứ lúc nào."
          >
            <Button variant="secondary" size="sm">
              Vô hiệu hóa
            </Button>
          </SettingRow>
          <SettingRow
            label="Xóa tài khoản vĩnh viễn"
            description="Xóa toàn bộ dữ liệu cá nhân. Không thể khôi phục. Yêu cầu xác nhận của HR."
          >
            <Button variant="danger" size="sm">
              <Trash2 size={13} />
              Yêu cầu xóa
            </Button>
          </SettingRow>
        </div>
      </div>
    </div>
  );
}

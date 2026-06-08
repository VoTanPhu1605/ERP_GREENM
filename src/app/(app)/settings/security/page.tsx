"use client";

import { useState } from "react";
import {
  Lock,
  KeyRound,
  Smartphone,
  ShieldCheck,
  AlertTriangle,
  LogOut,
  Monitor,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  SettingSection,
  SettingRow,
} from "@/components/settings/setting-row";

const SESSIONS = [
  {
    id: "s1",
    device: "Chrome trên Windows",
    browser: "Chrome 130",
    location: "TP.HCM, Việt Nam",
    ip: "171.245.10.42",
    lastActive: "Đang hoạt động",
    current: true,
  },
  {
    id: "s2",
    device: "Safari trên iPhone 15",
    browser: "Safari Mobile",
    location: "TP.HCM, Việt Nam",
    ip: "115.74.221.18",
    lastActive: "2 giờ trước",
    current: false,
  },
  {
    id: "s3",
    device: "Edge trên Windows",
    browser: "Edge 130",
    location: "Hà Nội, Việt Nam",
    ip: "203.205.45.12",
    lastActive: "3 ngày trước",
    current: false,
  },
];

export default function SecuritySettings() {
  const [twoFA, setTwoFA] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [loginNotify, setLoginNotify] = useState(false);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gradient-luxury inline-block">
          Bảo mật
        </h1>
        <p className="text-md text-text-muted mt-1">
          Mật khẩu, xác thực 2 lớp, phiên đăng nhập và cảnh báo bảo mật.
        </p>
      </div>

      {/* Password */}
      <SettingSection
        title="Mật khẩu"
        description="Mật khẩu mạnh — ít nhất 12 ký tự, có chữ hoa, số và ký tự đặc biệt"
        icon={<KeyRound size={18} />}
        accent="#DC2626"
      >
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Label htmlFor="curpwd" required>
              Mật khẩu hiện tại
            </Label>
            <Input id="curpwd" type="password" placeholder="••••••••" />
          </div>
          <div>
            <Label htmlFor="newpwd" required>
              Mật khẩu mới
            </Label>
            <Input id="newpwd" type="password" placeholder="••••••••" />
          </div>
          <div>
            <Label htmlFor="confpwd" required>
              Xác nhận mật khẩu mới
            </Label>
            <Input id="confpwd" type="password" placeholder="••••••••" />
          </div>
          <div className="md:col-span-2">
            <Button>
              <Save size={14} />
              Đổi mật khẩu
            </Button>
            <p className="text-xs text-text-muted mt-2">
              💡 Lần cuối đổi mật khẩu: <span className="num font-semibold">12/02/2026</span> · Khuyến nghị đổi mỗi 90 ngày
            </p>
          </div>
        </div>
      </SettingSection>

      {/* 2FA */}
      <SettingSection
        title="Xác thực 2 lớp (2FA)"
        description="Lớp bảo vệ thứ 2 — yêu cầu mã từ điện thoại khi đăng nhập"
        icon={<Smartphone size={18} />}
        accent="#16A34A"
      >
        <SettingRow
          label="Bật xác thực 2 lớp"
          description="Sử dụng Google Authenticator, Microsoft Authenticator hoặc Authy"
        >
          <Switch checked={twoFA} onChange={setTwoFA} />
        </SettingRow>
        {twoFA && (
          <>
            <SettingRow
              label="Phương thức"
              description="Hiện đang dùng: ứng dụng xác thực"
            >
              <span className="text-sm font-semibold text-success bg-success-bg px-2 py-1 rounded">
                ✓ Đã kết nối
              </span>
            </SettingRow>
            <SettingRow
              label="Mã dự phòng"
              description="10 mã có thể dùng nếu mất điện thoại"
            >
              <Button variant="secondary" size="sm">
                Tạo mã dự phòng
              </Button>
            </SettingRow>
          </>
        )}
      </SettingSection>

      {/* Login alerts */}
      <SettingSection
        title="Cảnh báo bảo mật"
        description="Nhận thông báo khi có hoạt động đáng ngờ"
        icon={<ShieldCheck size={18} />}
        accent="#0EA5E9"
      >
        <SettingRow
          label="Email cảnh báo đăng nhập"
          description="Nhận email khi có thiết bị mới đăng nhập vào tài khoản"
        >
          <Switch checked={emailAlerts} onChange={setEmailAlerts} />
        </SettingRow>
        <SettingRow
          label="Thông báo realtime"
          description="Push notification khi đăng nhập từ địa điểm/thiết bị lạ"
        >
          <Switch checked={loginNotify} onChange={setLoginNotify} />
        </SettingRow>
      </SettingSection>

      {/* Active sessions */}
      <SettingSection
        title="Phiên đăng nhập"
        description="Các thiết bị đang đăng nhập tài khoản này"
        icon={<Monitor size={18} />}
        accent="#A855F7"
      >
        {SESSIONS.map((s) => (
          <div
            key={s.id}
            className="px-5 py-4 flex items-start gap-3"
          >
            <div className="w-10 h-10 rounded-lg bg-surface-2 grid place-items-center text-text-secondary flex-shrink-0">
              <Monitor size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-md font-semibold text-text">
                  {s.device}
                </span>
                {s.current && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-success bg-success-bg px-1.5 py-0.5 rounded">
                    ★ Hiện tại
                  </span>
                )}
              </div>
              <div className="text-xs text-text-muted mt-0.5 flex items-center gap-2 flex-wrap">
                <span>{s.location}</span>
                <span>·</span>
                <span className="mono">{s.ip}</span>
                <span>·</span>
                <span>{s.lastActive}</span>
              </div>
            </div>
            {!s.current && (
              <Button variant="ghost" size="sm" className="text-danger flex-shrink-0">
                <LogOut size={13} />
                Đăng xuất
              </Button>
            )}
          </div>
        ))}
        <div className="px-5 py-3 bg-bg-subtle">
          <Button variant="danger" size="sm">
            <AlertTriangle size={13} />
            Đăng xuất tất cả thiết bị khác
          </Button>
        </div>
      </SettingSection>
    </div>
  );
}

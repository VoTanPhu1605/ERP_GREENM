"use client";

import { useState } from "react";
import { Camera, UserCircle, Mail, Phone, Briefcase, Globe, Save } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import {
  SettingSection,
  SettingRow,
} from "@/components/settings/setting-row";
import { CURRENT_USER } from "@/lib/mock-data";

export default function AccountSettings() {
  const [name, setName] = useState(CURRENT_USER.name);
  const [email, setEmail] = useState(CURRENT_USER.email);
  const [phone, setPhone] = useState("0901 234 567");
  const [bio, setBio] = useState(
    "Marketing Executive tại Greenmark Engineering. Đam mê content, branding và growth."
  );
  const [language, setLanguage] = useState("vi");
  const [timezone, setTimezone] = useState("Asia/Ho_Chi_Minh");

  return (
    <div>
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gradient-luxury inline-block">
          Tài khoản
        </h1>
        <p className="text-md text-text-muted mt-1">
          Cập nhật thông tin cá nhân và tùy chọn ngôn ngữ.
        </p>
      </div>

      {/* Profile photo */}
      <SettingSection
        title="Ảnh đại diện"
        description="Hiển thị trên bài đăng, comment và sidebar"
        icon={<Camera size={18} />}
        accent="#22C55E"
      >
        <div className="px-5 py-5 flex items-center gap-5">
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-0 rounded-full blur-md opacity-50"
              style={{ background: "rgba(34,197,94,0.5)" }}
            />
            <div
              className="relative w-24 h-24 rounded-full ring-4 ring-surface grid place-items-center text-white text-2xl font-bold"
              style={{
                background:
                  "linear-gradient(135deg, #22C55E 0%, #15803D 50%, #064E27 100%)",
                boxShadow:
                  "0 1px 0 0 rgba(255,255,255,0.4) inset, 0 8px 16px -4px rgba(34,197,94,0.4)",
              }}
            >
              {CURRENT_USER.name
                .split(" ")
                .slice(-2)
                .map((s) => s[0])
                .join("")
                .toUpperCase()}
            </div>
          </div>
          <div className="flex-1">
            <div className="text-md font-bold text-text">{CURRENT_USER.name}</div>
            <div className="text-sm text-text-muted">{CURRENT_USER.roleLabel}</div>
            <div className="flex gap-2 mt-3">
              <Button variant="secondary" size="sm">
                <Camera size={14} />
                Đổi ảnh
              </Button>
              <Button variant="ghost" size="sm">
                Xóa ảnh
              </Button>
            </div>
            <p className="text-xs text-text-muted mt-2">
              Đề xuất: ảnh vuông, tối thiểu 200×200px, định dạng JPG/PNG
            </p>
          </div>
        </div>
      </SettingSection>

      {/* Personal info */}
      <SettingSection
        title="Thông tin cá nhân"
        description="Hiển thị trong trang cá nhân và danh bạ công ty"
        icon={<UserCircle size={18} />}
        accent="#16A34A"
      >
        <div className="p-5 space-y-4">
          <div>
            <Label htmlFor="name" required>
              Họ và tên
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email" required>
                <Mail size={12} className="inline -mt-0.5 mr-1" />
                Email công ty
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="phone">
                <Phone size={12} className="inline -mt-0.5 mr-1" />
                Số điện thoại
              </Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="bio">Giới thiệu bản thân</Label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              maxLength={200}
              className="w-full px-3 py-2 bg-surface border border-border-strong rounded text-md text-text placeholder:text-text-muted resize-none focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
            />
            <p className="text-xs text-text-muted mt-1">
              Hiển thị trong trang cá nhân — tối đa 200 ký tự ({bio.length}/200)
            </p>
          </div>
        </div>
      </SettingSection>

      {/* Work info */}
      <SettingSection
        title="Thông tin công việc"
        description="Vai trò và phòng ban — chỉ HR có thể thay đổi"
        icon={<Briefcase size={18} />}
        accent="#0EA5E9"
      >
        <SettingRow
          label="Mã nhân viên"
          description="Mã định danh duy nhất do HR cấp"
        >
          <span className="mono text-sm font-semibold text-text-secondary bg-surface-2 px-2 py-1 rounded">
            GME-2024-1042
          </span>
        </SettingRow>
        <SettingRow label="Vai trò" description={CURRENT_USER.role}>
          <span className="text-sm font-semibold text-primary-700 bg-primary-50 px-2 py-1 rounded">
            {CURRENT_USER.roleLabel}
          </span>
        </SettingRow>
        <SettingRow label="Phòng ban" description="Marketing">
          <span className="text-sm font-semibold text-text-secondary">
            Marketing
          </span>
        </SettingRow>
        <SettingRow
          label="Ngày vào công ty"
          description="Quản lý bởi HR"
        >
          <span className="num text-sm text-text-secondary">15/08/2024</span>
        </SettingRow>
      </SettingSection>

      {/* Language & timezone */}
      <SettingSection
        title="Ngôn ngữ & Múi giờ"
        description="Hệ thống sẽ hiển thị theo cài đặt này"
        icon={<Globe size={18} />}
        accent="#A855F7"
      >
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Ngôn ngữ</Label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full h-9 px-3 bg-surface border border-border-strong rounded text-md text-text focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
            >
              <option value="vi">🇻🇳 Tiếng Việt</option>
              <option value="en">🇺🇸 English (US)</option>
            </select>
          </div>
          <div>
            <Label>Múi giờ</Label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full h-9 px-3 bg-surface border border-border-strong rounded text-md text-text focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
            >
              <option value="Asia/Ho_Chi_Minh">
                Asia/Ho_Chi_Minh (UTC+7) — Hà Nội, TP.HCM
              </option>
              <option value="Asia/Bangkok">Asia/Bangkok (UTC+7)</option>
              <option value="Asia/Singapore">Asia/Singapore (UTC+8)</option>
            </select>
          </div>
        </div>
      </SettingSection>

      {/* Save bar */}
      <div className="sticky bottom-4 mt-6 flex items-center justify-between gap-3 bg-surface rounded-xl border border-border-strong shadow-luxury px-5 py-3">
        <span className="text-sm text-text-muted">
          ⚠️ Bạn có thay đổi chưa lưu
        </span>
        <div className="flex gap-2">
          <Button variant="secondary">Hủy</Button>
          <Button>
            <Save size={14} />
            Lưu thay đổi
          </Button>
        </div>
      </div>
    </div>
  );
}

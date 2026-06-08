"use client";

import { useState } from "react";
import { Palette, Sun, Moon, MonitorSmartphone, Sparkles } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  SettingSection,
  SettingRow,
} from "@/components/settings/setting-row";
import { cn } from "@/lib/utils";

export default function AppearanceSettings() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [accent, setAccent] = useState("green");
  const [density, setDensity] = useState<"compact" | "comfortable" | "spacious">(
    "comfortable"
  );
  const [animations, setAnimations] = useState(true);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gradient-luxury inline-block">
          Giao diện
        </h1>
        <p className="text-md text-text-muted mt-1">
          Tùy chỉnh giao diện theo sở thích — theme, màu chủ đạo, mật độ.
        </p>
      </div>

      {/* Theme */}
      <SettingSection
        title="Chế độ sáng / tối"
        description="Chọn theme cho giao diện. System sẽ theo cài đặt thiết bị."
        icon={<Palette size={18} />}
        accent="#A855F7"
      >
        <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ThemeOption
            id="light"
            label="Sáng"
            description="Mặc định"
            icon={<Sun size={20} />}
            active={theme === "light"}
            onSelect={() => setTheme("light")}
            preview={
              <div className="bg-white border border-border rounded h-16 flex items-center px-3 gap-2">
                <div className="w-6 h-6 rounded bg-primary-600" />
                <div className="flex-1 space-y-1">
                  <div className="h-1.5 bg-text-muted/30 rounded w-3/4" />
                  <div className="h-1 bg-text-muted/20 rounded w-1/2" />
                </div>
              </div>
            }
          />
          <ThemeOption
            id="dark"
            label="Tối"
            description="Bảo vệ mắt khi làm việc đêm"
            icon={<Moon size={20} />}
            active={theme === "dark"}
            onSelect={() => setTheme("dark")}
            preview={
              <div className="bg-[#141A14] border border-[#222922] rounded h-16 flex items-center px-3 gap-2">
                <div className="w-6 h-6 rounded bg-primary-500" />
                <div className="flex-1 space-y-1">
                  <div className="h-1.5 bg-white/30 rounded w-3/4" />
                  <div className="h-1 bg-white/20 rounded w-1/2" />
                </div>
              </div>
            }
          />
          <ThemeOption
            id="system"
            label="Theo hệ thống"
            description="Auto đổi sáng/tối"
            icon={<MonitorSmartphone size={20} />}
            active={theme === "system"}
            onSelect={() => setTheme("system")}
            preview={
              <div className="rounded h-16 overflow-hidden flex">
                <div className="bg-white border border-border flex-1 flex items-center px-2 gap-1">
                  <div className="w-4 h-4 rounded bg-primary-600" />
                  <div className="flex-1 space-y-0.5">
                    <div className="h-1 bg-text-muted/30 rounded" />
                  </div>
                </div>
                <div className="bg-[#141A14] flex-1 flex items-center px-2 gap-1">
                  <div className="w-4 h-4 rounded bg-primary-500" />
                  <div className="flex-1 space-y-0.5">
                    <div className="h-1 bg-white/30 rounded" />
                  </div>
                </div>
              </div>
            }
          />
        </div>
      </SettingSection>

      {/* Accent color */}
      <SettingSection
        title="Màu chủ đạo"
        description="Áp dụng cho nút primary, link, focus state"
        icon={<Sparkles size={18} />}
        accent="#22C55E"
      >
        <div className="p-5 flex flex-wrap gap-3">
          {[
            { id: "green", name: "Greenmark Green", color: "#16A34A" },
            { id: "blue", name: "Sky Blue", color: "#0EA5E9" },
            { id: "amber", name: "Amber Gold", color: "#D97706" },
            { id: "purple", name: "Royal Purple", color: "#7E22CE" },
            { id: "rose", name: "Rose Pink", color: "#DB2777" },
            { id: "teal", name: "Ocean Teal", color: "#0D9488" },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => setAccent(c.id)}
              className={cn(
                "relative flex items-center gap-2 px-3 h-10 rounded-lg border transition-all",
                accent === c.id
                  ? "border-text shadow-md"
                  : "border-border hover:border-border-strong"
              )}
            >
              <span
                className="w-6 h-6 rounded-full ring-2 ring-surface"
                style={{ background: c.color }}
              />
              <span className="text-sm font-semibold text-text">{c.name}</span>
              {accent === c.id && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-success grid place-items-center text-[8px] text-white font-bold">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="px-5 pb-4 -mt-1">
          <p className="text-xs text-text-muted">
            💡 Gợi ý: giữ <span className="font-semibold text-primary-700">Greenmark Green</span> để đồng bộ với thương hiệu công ty.
          </p>
        </div>
      </SettingSection>

      {/* Density */}
      <SettingSection
        title="Mật độ thông tin"
        description="Compact = nhiều dữ liệu, Spacious = thư giãn mắt"
        icon={<Palette size={18} />}
        accent="#0EA5E9"
      >
        <div className="p-5 grid grid-cols-3 gap-3">
          {[
            { id: "compact", label: "Gọn (Compact)", rowH: 32, gap: 8 },
            { id: "comfortable", label: "Vừa (Mặc định)", rowH: 44, gap: 12 },
            { id: "spacious", label: "Rộng (Spacious)", rowH: 56, gap: 16 },
          ].map((d) => (
            <button
              key={d.id}
              onClick={() => setDensity(d.id as any)}
              className={cn(
                "relative p-3 rounded-lg border text-left transition-all",
                density === d.id
                  ? "border-primary-300 bg-primary-50/30 shadow-sm"
                  : "border-border bg-surface hover:border-border-strong"
              )}
            >
              <div
                className="space-y-1"
                style={{ paddingBottom: 4 }}
              >
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-text-muted/30 rounded"
                    style={{ height: 4, marginBottom: d.gap / 4 }}
                  />
                ))}
              </div>
              <div className="text-xs font-bold text-text mt-2">{d.label}</div>
              {density === d.id && (
                <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary-600 grid place-items-center text-[8px] text-white font-bold">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      </SettingSection>

      {/* Animations */}
      <SettingSection
        title="Hiệu ứng & chuyển động"
        icon={<Sparkles size={18} />}
        accent="#EC4899"
      >
        <SettingRow
          label="Bật animation"
          description="Hiệu ứng chuyển trang, hover, sparkles. Tắt nếu thiết bị chậm."
        >
          <Switch checked={animations} onChange={setAnimations} />
        </SettingRow>
        <SettingRow
          label="Reduced motion"
          description="Tự động tôn trọng cài đặt giảm chuyển động của hệ điều hành"
        >
          <span className="text-xs text-success font-semibold">
            ✓ Tự động phát hiện
          </span>
        </SettingRow>
      </SettingSection>
    </div>
  );
}

function ThemeOption({
  id,
  label,
  description,
  icon,
  active,
  onSelect,
  preview,
}: {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  active: boolean;
  onSelect: () => void;
  preview: React.ReactNode;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "relative p-3 rounded-xl border text-left transition-all",
        active
          ? "border-primary-300 bg-primary-50/30 shadow-md"
          : "border-border bg-surface hover:border-border-strong"
      )}
    >
      <div className="mb-3">{preview}</div>
      <div className="flex items-center gap-2">
        <div className="text-text-secondary">{icon}</div>
        <div className="flex-1">
          <div className="text-md font-bold text-text">{label}</div>
          <div className="text-xs text-text-muted">{description}</div>
        </div>
      </div>
      {active && (
        <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary-600 grid place-items-center text-[10px] text-white font-bold">
          ✓
        </span>
      )}
    </button>
  );
}

"use client";

import { useState } from "react";
import {
  Palette,
  RotateCcw,
  Check,
  Sun,
  Moon,
  Sparkles,
  Eye,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAdminTheme } from "@/components/admin/admin-theme-provider";
import {
  ADMIN_PRESETS,
  ADMIN_DEFAULT_THEME,
  type AdminTheme,
} from "@/lib/admin-theme";

export default function AdminAppearancePage() {
  const { theme, setTheme, resetTheme } = useAdminTheme();
  const [draft, setDraft] = useState<AdminTheme>(theme);
  const [dirty, setDirty] = useState(false);

  function update<K extends keyof AdminTheme>(key: K, value: AdminTheme[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setDirty(true);
  }

  function apply() {
    setTheme(draft);
    setDirty(false);
  }

  function applyPreset(presetKey: string) {
    const p = ADMIN_PRESETS[presetKey];
    if (p) {
      setDraft(p.theme);
      setTheme(p.theme);
      setDirty(false);
    }
  }

  function reset() {
    resetTheme();
    setDraft(ADMIN_DEFAULT_THEME);
    setDirty(false);
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-white"
              style={{
                background: `linear-gradient(135deg, ${theme.brandFrom}, ${theme.brandTo})`,
              }}
            >
              <Sparkles size={10} strokeWidth={2.5} />
              Cá nhân hóa
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Tùy chỉnh giao diện Admin
          </h1>
          <p className="text-md text-text-muted mt-1">
            Đổi màu topbar, sidebar, accent — lưu vào trình duyệt riêng cho bạn.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={reset}>
            <RotateCcw size={15} />
            Khôi phục mặc định
          </Button>
          {dirty && (
            <Button onClick={apply}>
              <Check size={15} />
              Áp dụng thay đổi
            </Button>
          )}
        </div>
      </div>

      {/* ============== PRESETS ============== */}
      <Card variant="luxury" className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Bộ sưu tập màu sẵn</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Click 1 preset để áp dụng ngay — sẽ ghi đè các tùy chỉnh hiện tại.
            </p>
          </div>
        </CardHeader>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 p-5 pt-0">
          {Object.entries(ADMIN_PRESETS).map(([key, p]) => {
            const isActive =
              theme.topbarFrom === p.theme.topbarFrom &&
              theme.accent === p.theme.accent;
            return (
              <button
                key={key}
                onClick={() => applyPreset(key)}
                className="group relative rounded-xl border overflow-hidden text-left transition-all hover:-translate-y-1 hover:shadow-luxury"
                style={{
                  borderColor: isActive ? p.theme.brandFrom : "var(--color-border)",
                  borderWidth: isActive ? 2 : 1,
                }}
              >
                {/* Preview window */}
                <div
                  className="h-20"
                  style={{
                    background: `linear-gradient(135deg, ${p.theme.topbarFrom}, ${p.theme.topbarTo})`,
                  }}
                >
                  <div className="h-full flex items-center justify-center gap-1">
                    {[p.theme.accent, p.theme.brandFrom, p.theme.brandTo].map(
                      (c, i) => (
                        <span
                          key={i}
                          className="w-6 h-6 rounded-full border-2 border-white/60 shadow"
                          style={{ background: c }}
                        />
                      )
                    )}
                  </div>
                </div>
                <div
                  className="p-3"
                  style={{
                    background:
                      p.theme.mode === "dark"
                        ? p.theme.sidebarBg
                        : p.theme.contentSurface,
                    color: p.theme.mode === "dark" ? "white" : "#111",
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    {p.theme.mode === "dark" ? (
                      <Moon size={11} strokeWidth={2.4} />
                    ) : (
                      <Sun size={11} strokeWidth={2.4} />
                    )}
                    <span className="text-xs font-bold">{p.name}</span>
                  </div>
                  <div
                    className="text-[10px]"
                    style={{
                      color:
                        p.theme.mode === "dark"
                          ? "rgba(255,255,255,0.6)"
                          : "#6B7280",
                    }}
                  >
                    {p.theme.mode === "dark" ? "Dark mode" : "Light mode"} ·{" "}
                    {key === Object.keys(ADMIN_PRESETS)[0] ? "default" : "preset"}
                  </div>
                </div>

                {/* Active check */}
                {isActive && (
                  <span
                    className="absolute top-2 right-2 w-6 h-6 rounded-full grid place-items-center text-white shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${p.theme.brandFrom}, ${p.theme.brandTo})`,
                    }}
                  >
                    <Check size={13} strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      {/* ============== CUSTOM PICKERS ============== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Topbar */}
        <Card variant="luxury">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette size={17} className="text-danger" />
              <CardTitle>Topbar (thanh trên cùng)</CardTitle>
            </div>
          </CardHeader>
          <div className="p-5 pt-0 space-y-4">
            <ColorRow
              label="Màu gradient từ"
              value={draft.topbarFrom}
              onChange={(v) => update("topbarFrom", v)}
            />
            <ColorRow
              label="Màu gradient đến"
              value={draft.topbarTo}
              onChange={(v) => update("topbarTo", v)}
            />
            <ColorRow
              label="Màu chữ"
              value={draft.topbarText}
              onChange={(v) => update("topbarText", v)}
            />
            {/* Live preview */}
            <div className="rounded-lg overflow-hidden border border-border">
              <div
                className="h-12 px-4 flex items-center justify-between text-sm font-bold"
                style={{
                  background: `linear-gradient(90deg, ${draft.topbarFrom}, ${draft.topbarTo})`,
                  color: draft.topbarText,
                }}
              >
                <span>Admin Console · Preview</span>
                <span className="text-[10px] uppercase tracking-wider opacity-70">
                  ★ Live
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Sidebar + content */}
        <Card variant="luxury">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette size={17} className="text-info" />
              <CardTitle>Sidebar & nền nội dung</CardTitle>
            </div>
          </CardHeader>
          <div className="p-5 pt-0 space-y-4">
            <ColorRow
              label="Sidebar bg"
              value={draft.sidebarBg}
              onChange={(v) => update("sidebarBg", v)}
            />
            <ColorRow
              label="Sidebar border"
              value={draft.sidebarBorder}
              onChange={(v) => update("sidebarBorder", v)}
            />
            <ColorRow
              label="Content bg"
              value={draft.contentBg}
              onChange={(v) => update("contentBg", v)}
            />
            <ColorRow
              label="Card surface"
              value={draft.contentSurface}
              onChange={(v) => update("contentSurface", v)}
            />

            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-1.5">
                Chế độ
              </div>
              <div className="flex gap-2">
                <ModeButton
                  active={draft.mode === "light"}
                  onClick={() => update("mode", "light")}
                  icon={Sun}
                  label="Sáng"
                />
                <ModeButton
                  active={draft.mode === "dark"}
                  onClick={() => update("mode", "dark")}
                  icon={Moon}
                  label="Tối"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Accent + brand */}
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles size={17} className="text-warning" />
              <CardTitle>Màu nhấn (Accent + Brand)</CardTitle>
            </div>
            <p className="text-xs text-text-muted">
              Áp dụng cho icon, button, biểu đồ chính
            </p>
          </CardHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 pt-0">
            <div className="space-y-4">
              <ColorRow
                label="Accent chính"
                value={draft.accent}
                onChange={(v) => update("accent", v)}
              />
              <ColorRow
                label="Accent đậm"
                value={draft.accentDeep}
                onChange={(v) => update("accentDeep", v)}
              />
            </div>
            <div className="space-y-4">
              <ColorRow
                label="Brand gradient từ"
                value={draft.brandFrom}
                onChange={(v) => update("brandFrom", v)}
              />
              <ColorRow
                label="Brand gradient đến"
                value={draft.brandTo}
                onChange={(v) => update("brandTo", v)}
              />
            </div>
          </div>
          {/* Preview các thành phần */}
          <div className="px-5 pb-5">
            <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-2 flex items-center gap-1">
              <Eye size={11} /> Xem trước
            </div>
            <div className="rounded-lg border border-border p-4 flex flex-wrap items-center gap-3">
              <button
                className="px-3 h-9 rounded-lg text-xs font-bold text-white shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${draft.accent}, ${draft.accentDeep})`,
                  boxShadow: `0 4px 12px -2px ${draft.accent}55`,
                }}
              >
                Accent button
              </button>
              <span
                className="text-xl font-bold inline-block"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${draft.brandFrom} 0%, ${draft.brandTo} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Brand gradient text
              </span>
              <span
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-white"
                style={{
                  background: `linear-gradient(135deg, ${draft.brandFrom}, ${draft.brandTo})`,
                }}
              >
                <Sparkles size={10} />
                Badge
              </span>
              <div
                className="w-8 h-8 rounded-lg"
                style={{
                  background: `linear-gradient(135deg, ${draft.accent}, ${draft.accentDeep})`,
                  boxShadow: `0 4px 12px -2px ${draft.accent}55`,
                }}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* ============== Sticky action footer if dirty ============== */}
      {dirty && (
        <div className="sticky bottom-4 z-10 flex justify-end">
          <div
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl shadow-luxury border"
            style={{
              background: "var(--color-surface)",
              borderColor: theme.brandFrom,
            }}
          >
            <span className="text-sm font-semibold text-text">
              Có thay đổi chưa lưu
            </span>
            <Button variant="ghost" onClick={() => setDraft(theme)}>
              Hủy
            </Button>
            <Button onClick={apply}>
              <Check size={14} />
              Áp dụng
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============== Color Row ==============
function ColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <label className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-text leading-tight mb-1">
          {label}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-9 px-2.5 rounded-lg bg-surface-2 border border-border text-sm mono text-text focus:outline-none focus:border-primary-500"
        />
      </label>
      <div className="relative flex-shrink-0">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer"
          aria-label={`Color picker for ${label}`}
        />
        <div
          className="w-12 h-12 rounded-lg border-2 border-border shadow-sm"
          style={{
            background: value,
            boxShadow: `0 4px 10px -3px ${value}55`,
          }}
        />
      </div>
    </div>
  );
}

// ============== Mode button ==============
function ModeButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof Sun;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className="flex-1 h-10 rounded-lg border text-sm font-bold inline-flex items-center justify-center gap-2 transition-all"
      style={
        active
          ? {
              background: "var(--color-primary-50)",
              borderColor: "var(--color-primary-500)",
              color: "var(--color-primary-700)",
              boxShadow: "0 4px 12px -3px rgba(22,163,74,0.25)",
            }
          : {
              background: "var(--color-surface-2)",
              borderColor: "var(--color-border)",
              color: "var(--color-text-secondary)",
            }
      }
    >
      <Icon size={14} />
      {label}
    </button>
  );
}

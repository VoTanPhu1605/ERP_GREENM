"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NotificationCenter } from "@/components/layout/notification-center";

const PATH_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  "kinh-doanh": "Kinh doanh",
  customers: "Khách hàng",
  leads: "Cơ hội kinh doanh",
  opportunities: "Cơ hội",
  quotations: "Báo giá",
  new: "Tạo mới",
  construction: "Construction",
  hr: "Nhân sự",
  hse: "HSE",
  social: "Mạng nội bộ",
  settings: "Cài đặt",
};

export function Topbar() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <header className="h-14 bg-surface border-b border-border flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-text-secondary">
        {segments.length === 0 && (
          <span className="text-text font-semibold">Tổng quan</span>
        )}
        {segments.map((seg, idx) => {
          const href = "/" + segments.slice(0, idx + 1).join("/");
          const isLast = idx === segments.length - 1;
          const label = PATH_LABELS[seg] ?? seg;
          return (
            <span key={href} className="flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight size={14} className="text-text-muted" />
              )}
              {isLast ? (
                <span className="font-semibold text-text">{label}</span>
              ) : (
                <Link href={href} className="hover:text-text transition-colors">
                  {label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
          className="hidden md:inline-flex items-center gap-2 h-9 pl-2.5 pr-2 rounded border border-border bg-surface-2 text-text-muted hover:text-text hover:border-primary-300 transition-colors text-xs"
          aria-label="Tìm kiếm nhanh"
        >
          <span>Tìm kiếm nhanh...</span>
          <kbd className="font-mono text-[10px] bg-surface border border-border px-1 py-0.5 rounded">⌘K</kbd>
        </button>
        <NotificationCenter />
        <Button size="md">
          <Plus size={16} />
          Tạo mới
        </Button>
      </div>
    </header>
  );
}

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { CommandPalette } from "@/components/layout/command-palette";

/**
 * Layout chính: Sidebar (240px) + Topbar (breadcrumb 56px) + content scrollable.
 * Sub-system tự thêm sub-nav nếu cần (xem /social/layout.tsx, /kinh-doanh/layout.tsx).
 * Command Palette ⌘K available globally.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-8 bg-bg-subtle">{children}</main>
      </div>
      <CommandPalette />
    </div>
  );
}

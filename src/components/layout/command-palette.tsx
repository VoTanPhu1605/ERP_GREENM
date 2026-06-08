"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Home,
  LayoutDashboard,
  Briefcase,
  HardHat,
  Users,
  ShieldCheck,
  Mail,
  UserSquare2,
  Target,
  FileText,
  FileSignature,
  CheckSquare,
  Kanban,
  Activity,
  BarChart3,
  Wrench,
  Truck,
  Boxes,
  Settings,
  MessageCircle,
  CircleUser,
  Workflow,
  ArrowRight,
  CornerDownLeft,
  type LucideIcon,
} from "lucide-react";
import { CUSTOMERS, PIPELINE_DEALS, CRM_CONTRACTS, HR_EMPLOYEES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  type: "nav" | "customer" | "deal" | "contract" | "employee" | "action";
  label: string;
  description?: string;
  href: string;
  icon: LucideIcon;
  color: string;
  shortcut?: string;
  group: string;
}

// Static navigation entries
const NAV_ITEMS: CommandItem[] = [
  // Cá nhân
  { id: "nav-home", type: "nav", label: "Trang chủ", href: "/home", icon: Home, color: "#22C55E", group: "Cá nhân", shortcut: "G H" },
  { id: "nav-workspace", type: "nav", label: "Bàn làm việc", description: "Việc cá nhân + lịch hẹn", href: "/workspace", icon: CircleUser, color: "#22C55E", group: "Cá nhân" },

  // Dữ liệu chung
  { id: "nav-dashboard", type: "nav", label: "Dashboard", description: "KPI tổng + biểu đồ", href: "/dashboard", icon: LayoutDashboard, color: "#64748B", group: "Dữ liệu chung", shortcut: "G D" },
  { id: "nav-customers", type: "nav", label: "Khách hàng (Shared CRM)", description: "Database KH 360°", href: "/khach-hang", icon: UserSquare2, color: "#16A34A", group: "Dữ liệu chung" },
  { id: "nav-mail", type: "nav", label: "Hộp thư M365", description: "Inbox + AI bóc tách", href: "/mail", icon: Mail, color: "#0078D4", group: "Dữ liệu chung" },

  // Kinh doanh
  { id: "nav-kd-overview", type: "nav", label: "Kinh doanh — Tổng quan", href: "/kinh-doanh", icon: Briefcase, color: "#16A34A", group: "Kinh doanh" },
  { id: "nav-kd-pipeline", type: "nav", label: "Pipeline (Kanban)", description: "6 stages deals", href: "/kinh-doanh/pipeline", icon: Kanban, color: "#A855F7", group: "Kinh doanh" },
  { id: "nav-kd-contracts", type: "nav", label: "Hợp đồng", description: "HĐ đã ký + thanh toán", href: "/kinh-doanh/contracts", icon: FileSignature, color: "#EC4899", group: "Kinh doanh" },
  { id: "nav-kd-quotations", type: "nav", label: "Báo giá", href: "/kinh-doanh/quotations", icon: FileText, color: "#F59E0B", group: "Kinh doanh" },
  { id: "nav-kd-activities", type: "nav", label: "Hoạt động khách hàng", href: "/kinh-doanh/activities", icon: Activity, color: "#0F766E", group: "Kinh doanh" },
  { id: "nav-kd-reports", type: "nav", label: "Báo cáo bán hàng", href: "/kinh-doanh/reports", icon: BarChart3, color: "#DC2626", group: "Kinh doanh" },
  { id: "nav-kd-leads", type: "nav", label: "Cơ hội (Leads)", href: "/kinh-doanh/leads", icon: Target, color: "#0EA5E9", group: "Kinh doanh" },
  { id: "nav-kd-tasks", type: "nav", label: "Việc cần làm Kinh doanh", href: "/kinh-doanh/tasks", icon: CheckSquare, color: "#F97316", group: "Kinh doanh" },

  // Construction
  { id: "nav-ct-overview", type: "nav", label: "Construction — Tổng quan", href: "/construction", icon: HardHat, color: "#F97316", group: "Construction" },
  { id: "nav-ct-projects", type: "nav", label: "Dự án thi công", href: "/construction/projects", icon: HardHat, color: "#F97316", group: "Construction" },
  { id: "nav-ct-bids", type: "nav", label: "Đấu thầu", href: "/construction/bids", icon: Target, color: "#D97706", group: "Construction" },
  { id: "nav-ct-tasks", type: "nav", label: "Việc công trường", href: "/construction/tasks", icon: CheckSquare, color: "#F97316", group: "Construction" },

  // HR
  { id: "nav-hr-overview", type: "nav", label: "Nhân sự — Tổng quan", href: "/hr", icon: Users, color: "#3B82F6", group: "Nhân sự" },
  { id: "nav-hr-employees", type: "nav", label: "Danh sách nhân viên", href: "/hr/employees", icon: Users, color: "#0EA5E9", group: "Nhân sự" },
  { id: "nav-hr-attendance", type: "nav", label: "Chấm công 30 ngày", href: "/hr/attendance", icon: Activity, color: "#16A34A", group: "Nhân sự" },
  { id: "nav-hr-attendance-config", type: "nav", label: "Quy định chấm công", description: "Địa điểm + FaceID + Máy CC", href: "/hr/attendance/config", icon: Settings, color: "#0EA5E9", group: "Nhân sự" },
  { id: "nav-hr-payroll", type: "nav", label: "Bảng lương", href: "/hr/payroll", icon: FileText, color: "#A855F7", group: "Nhân sự" },
  { id: "nav-hr-leaves", type: "nav", label: "Đơn từ", href: "/hr/leaves", icon: FileSignature, color: "#F59E0B", group: "Nhân sự" },
  { id: "nav-hr-integrations", type: "nav", label: "Tích hợp FastWork", href: "/hr/integrations", icon: Settings, color: "#EC4899", group: "Nhân sự" },

  // HSE
  { id: "nav-hse-overview", type: "nav", label: "HSE — Tổng quan", href: "/hse", icon: ShieldCheck, color: "#EF4444", group: "HSE" },
  { id: "nav-hse-incidents", type: "nav", label: "Sự cố HSE", href: "/hse/incidents", icon: ShieldCheck, color: "#DC2626", group: "HSE" },
  { id: "nav-hse-checklist", type: "nav", label: "Checklist hằng ngày", href: "/hse/checklist", icon: CheckSquare, color: "#F59E0B", group: "HSE" },
  { id: "nav-hse-training", type: "nav", label: "Đào tạo & PPE", href: "/hse/training", icon: ShieldCheck, color: "#A855F7", group: "HSE" },

  // Vận hành
  { id: "nav-vh-overview", type: "nav", label: "Vận hành — Tổng quan", href: "/van-hanh", icon: Workflow, color: "#F97316", group: "Vận hành" },
  { id: "nav-vh-equipment", type: "nav", label: "Thiết bị", href: "/van-hanh/equipment", icon: Wrench, color: "#0EA5E9", group: "Vận hành" },
  { id: "nav-vh-vehicles", type: "nav", label: "Phương tiện", href: "/van-hanh/vehicles", icon: Truck, color: "#16A34A", group: "Vận hành" },
  { id: "nav-vh-maintenance", type: "nav", label: "Bảo trì", href: "/van-hanh/maintenance", icon: Settings, color: "#A855F7", group: "Vận hành" },
  { id: "nav-vh-inventory", type: "nav", label: "Kho vật tư", href: "/van-hanh/inventory", icon: Boxes, color: "#F59E0B", group: "Vận hành" },

  // Mạng nội bộ
  { id: "nav-social", type: "nav", label: "Mạng nội bộ", description: "News feed + Chat + Nhóm", href: "/social", icon: MessageCircle, color: "#A855F7", group: "Mạng nội bộ" },

  // Hệ thống
  { id: "nav-admin", type: "nav", label: "Admin Console", description: "BOD only — quản trị hệ thống", href: "/admin", icon: ShieldCheck, color: "#DC2626", group: "Hệ thống" },
  { id: "nav-settings", type: "nav", label: "Cài đặt", href: "/settings", icon: Settings, color: "#64748B", group: "Hệ thống" },
];

// Quick actions
const ACTIONS: CommandItem[] = [
  { id: "act-new-deal", type: "action", label: "Tạo cơ hội mới", description: "Thêm deal vào pipeline", href: "/kinh-doanh/leads?action=new", icon: Target, color: "#A855F7", group: "Hành động" },
  { id: "act-new-quote", type: "action", label: "Soạn báo giá", href: "/kinh-doanh/quotations?action=new", icon: FileText, color: "#F59E0B", group: "Hành động" },
  { id: "act-new-customer", type: "action", label: "Thêm khách hàng", href: "/khach-hang?action=new", icon: UserSquare2, color: "#16A34A", group: "Hành động" },
  { id: "act-new-task", type: "action", label: "Tạo việc nhanh", href: "/workspace?action=new-task", icon: CheckSquare, color: "#0EA5E9", group: "Hành động" },
];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Toggle on Cmd+K / Ctrl+K and custom event from sidebar
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((p) => !p);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    }
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIdx(0);
    }
  }, [open]);

  const items: CommandItem[] = useMemo(() => {
    const all: CommandItem[] = [...ACTIONS, ...NAV_ITEMS];

    // Dynamic items from data
    CUSTOMERS.slice(0, 20).forEach((c) => {
      all.push({
        id: `cust-${c.id}`,
        type: "customer",
        label: c.name,
        description: `KH · ${c.code} · ${(c.totalRevenue / 1_000_000_000).toFixed(1)} tỷ doanh thu`,
        href: `/khach-hang?id=${c.id}`,
        icon: UserSquare2,
        color: "#16A34A",
        group: "Khách hàng",
      });
    });

    PIPELINE_DEALS.slice(0, 20).forEach((d) => {
      all.push({
        id: `deal-${d.id}`,
        type: "deal",
        label: d.title,
        description: `Deal · ${d.code} · ${d.customer} · ${(d.value / 1_000_000).toFixed(0)}M`,
        href: `/kinh-doanh/pipeline?id=${d.id}`,
        icon: Target,
        color: "#0EA5E9",
        group: "Cơ hội (Deals)",
      });
    });

    CRM_CONTRACTS.forEach((c) => {
      all.push({
        id: `ct-${c.id}`,
        type: "contract",
        label: c.title,
        description: `HĐ · ${c.code} · ${c.customer} · ${(c.totalValue / 1_000_000_000).toFixed(2)} tỷ`,
        href: `/kinh-doanh/contracts?id=${c.id}`,
        icon: FileSignature,
        color: "#EC4899",
        group: "Hợp đồng",
      });
    });

    HR_EMPLOYEES.slice(0, 15).forEach((e) => {
      all.push({
        id: `emp-${e.id}`,
        type: "employee",
        label: e.name,
        description: `NV · ${e.code} · ${e.position}`,
        href: `/hr/employees?id=${e.id}`,
        icon: Users,
        color: "#3B82F6",
        group: "Nhân viên",
      });
    });

    if (!query) {
      // Default: show only ACTIONS + first 10 nav items + recent placeholder
      return [...ACTIONS, ...NAV_ITEMS.slice(0, 10)];
    }

    const q = query.toLowerCase();
    return all
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          (item.description?.toLowerCase().includes(q) ?? false) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 30);
  }, [query]);

  // Group items
  const grouped = useMemo(() => {
    const map: Record<string, CommandItem[]> = {};
    items.forEach((item) => {
      if (!map[item.group]) map[item.group] = [];
      map[item.group].push(item);
    });
    return map;
  }, [items]);

  function selectItem(item: CommandItem) {
    setOpen(false);
    router.push(item.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(i + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && items[selectedIdx]) {
      e.preventDefault();
      selectItem(items[selectedIdx]);
    }
  }

  useEffect(() => {
    // Scroll selected into view
    const el = listRef.current?.querySelector(`[data-idx="${selectedIdx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selectedIdx]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-start pt-[15vh] bg-black/40 backdrop-blur-sm p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-surface rounded-2xl shadow-luxury border border-border max-w-2xl w-full overflow-hidden flex flex-col max-h-[70vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="relative border-b border-border">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Tìm trang, khách hàng, deal, hợp đồng, nhân viên..."
            className="w-full h-14 pl-12 pr-4 bg-transparent text-md text-text placeholder:text-text-muted focus:outline-none"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-text-muted bg-surface-2 border border-border px-1.5 py-0.5 rounded">
            ESC
          </kbd>
        </div>

        {/* Results list */}
        <div ref={listRef} className="flex-1 overflow-y-auto py-2">
          {items.length === 0 ? (
            <div className="p-12 text-center">
              <Search size={32} className="mx-auto mb-2 text-text-muted" />
              <p className="text-sm text-text-muted">Không tìm thấy kết quả cho "{query}"</p>
            </div>
          ) : (
            (() => {
              let idx = -1;
              return Object.entries(grouped).map(([group, groupItems]) => (
                <div key={group} className="mb-1">
                  <div className="px-4 py-1.5 text-[10px] uppercase tracking-wider font-bold text-text-muted">
                    {group}
                  </div>
                  {groupItems.map((item) => {
                    idx++;
                    const Icon = item.icon;
                    const isSelected = idx === selectedIdx;
                    return (
                      <button
                        key={item.id}
                        data-idx={idx}
                        onClick={() => selectItem(item)}
                        onMouseEnter={() => setSelectedIdx(idx)}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                          isSelected ? "bg-primary-50" : "hover:bg-surface-2"
                        )}
                      >
                        <div
                          className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${item.color}, ${item.color}CC)`,
                            boxShadow: isSelected ? `0 4px 12px -3px ${item.color}55` : undefined,
                          }}
                        >
                          <Icon size={15} strokeWidth={2.3} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-text leading-tight">{item.label}</div>
                          {item.description && (
                            <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">{item.description}</div>
                          )}
                        </div>
                        {isSelected && (
                          <kbd className="text-[10px] font-mono text-text-muted bg-surface border border-border px-1.5 py-0.5 rounded">
                            <CornerDownLeft size={9} className="inline" />
                          </kbd>
                        )}
                        {item.shortcut && !isSelected && (
                          <kbd className="text-[10px] font-mono text-text-muted bg-surface-2 border border-border px-1.5 py-0.5 rounded">
                            {item.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              ));
            })()
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-border bg-bg-subtle flex items-center justify-between text-[10px] text-text-muted">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="font-mono bg-surface border border-border px-1 rounded">↑↓</kbd>
              điều hướng
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="font-mono bg-surface border border-border px-1 rounded"><CornerDownLeft size={9} className="inline" /></kbd>
              chọn
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="font-mono bg-surface border border-border px-1 rounded">ESC</kbd>
              đóng
            </span>
          </div>
          <span>
            <span className="num font-bold text-text">{items.length}</span> kết quả
          </span>
        </div>
      </div>
    </div>
  );
}

// Cấu hình module — dùng chung cho sidebar + hero banner + breadcrumb.
// Mỗi module có:
//   - icon (Lucide)
//   - gradient màu (sống động — không đơn sắc đỡ mỏi mắt)
//   - sub-pages (cho dropdown menu trong sidebar)

import {
  Briefcase,
  HardHat,
  Users,
  ShieldCheck,
  MessageCircle,
  LayoutDashboard,
  Settings,
  LayoutGrid,
  UserSquare2,
  Target,
  FileText,
  Building2,
  CalendarRange,
  Network,
  Clock,
  Wallet,
  AlertTriangle,
  ClipboardCheck,
  GraduationCap,
  Newspaper,
  MessagesSquare,
  UsersRound,
  CheckSquare,
  Workflow,
  Wrench,
  Truck,
  Boxes,
  type LucideIcon,
} from "lucide-react";

export interface SubPage {
  href: string;
  label: string;
  icon?: LucideIcon;
}

export interface ModuleConfig {
  id: string;
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  // Gradient cho icon background — màu sống động khác nhau từng module
  gradient: { from: string; to: string };
  // Màu accent cho hero banner background
  tint: string;
  badge?: { value: string | number; variant: "primary" | "warning" | "danger" };
  pages: SubPage[];
}

export const MODULES: ModuleConfig[] = [
  {
    id: "kinh-doanh",
    href: "/kinh-doanh",
    label: "Kinh doanh",
    description:
      "Quản lý khách hàng, cơ hội kinh doanh, báo giá và hợp đồng — vai trò BDD/BDM/BDS.",
    icon: Briefcase,
    gradient: { from: "#22C55E", to: "#15803D" }, // GREEN — brand
    tint: "#22C55E",
    badge: { value: 12, variant: "primary" },
    pages: [
      { href: "/kinh-doanh", label: "Tổng quan", icon: LayoutGrid },
      { href: "/kinh-doanh/customers", label: "Khách hàng", icon: UserSquare2 },
      { href: "/kinh-doanh/leads", label: "Cơ hội kinh doanh", icon: Target },
      { href: "/kinh-doanh/quotations", label: "Báo giá", icon: FileText },
      { href: "/kinh-doanh/tasks", label: "Việc cần làm", icon: CheckSquare },
    ],
  },
  {
    id: "construction",
    href: "/construction",
    label: "Construction",
    description:
      "Quản lý dự án thi công, BCH, tiến độ công trình, T&C — vai trò CCM/PM/SM.",
    icon: HardHat,
    gradient: { from: "#FB923C", to: "#C2410C" }, // ORANGE — construction theme
    tint: "#F97316",
    pages: [
      { href: "/construction", label: "Tổng quan", icon: LayoutGrid },
      { href: "/construction/projects", label: "Dự án", icon: Building2 },
      { href: "/construction/progress", label: "Tiến độ", icon: CalendarRange },
      { href: "/construction/tasks", label: "Việc cần làm", icon: CheckSquare },
      { href: "/construction/bids", label: "Đấu thầu", icon: Network },
      { href: "/construction/subcontractors", label: "Nhà thầu phụ", icon: Network },
    ],
  },
  {
    id: "hr",
    href: "/hr",
    label: "Nhân sự",
    description:
      "Quản lý nhân viên, chấm công, tính lương, đơn từ — vai trò HRD/HRM/HRS.",
    icon: Users,
    gradient: { from: "#60A5FA", to: "#1D4ED8" }, // BLUE — HR theme
    tint: "#3B82F6",
    badge: { value: 4, variant: "warning" },
    pages: [
      { href: "/hr", label: "Tổng quan", icon: LayoutGrid },
      { href: "/hr/employees", label: "Nhân viên", icon: UsersRound },
      { href: "/hr/attendance", label: "Chấm công", icon: Clock },
      { href: "/hr/payroll", label: "Bảng lương", icon: Wallet },
      { href: "/hr/leaves", label: "Đơn từ", icon: CalendarRange },
      { href: "/hr/tasks", label: "Việc cần làm", icon: CheckSquare },
    ],
  },
  {
    id: "hse",
    href: "/hse",
    label: "HSE",
    description:
      "An toàn — sức khỏe — môi trường: sự cố, checklist, đào tạo, PPE.",
    icon: ShieldCheck,
    gradient: { from: "#F87171", to: "#B91C1C" }, // RED — safety alert
    tint: "#EF4444",
    badge: { value: 3, variant: "warning" },
    pages: [
      { href: "/hse", label: "Tổng quan", icon: LayoutGrid },
      { href: "/hse/incidents", label: "Sự cố", icon: AlertTriangle },
      { href: "/hse/checklist", label: "Checklist hằng ngày", icon: ClipboardCheck },
      { href: "/hse/training", label: "Đào tạo & PPE", icon: GraduationCap },
      { href: "/hse/tasks", label: "Việc cần làm", icon: CheckSquare },
    ],
  },
  {
    id: "van-hanh",
    href: "/van-hanh",
    label: "Vận hành",
    description:
      "Thiết bị, phương tiện, bảo trì, kho vật tư — cross-cutting operations.",
    icon: Workflow,
    gradient: { from: "#FB923C", to: "#C2410C" }, // ORANGE
    tint: "#F97316",
    badge: { value: 3, variant: "warning" },
    pages: [
      { href: "/van-hanh", label: "Tổng quan", icon: LayoutGrid },
      { href: "/van-hanh/equipment", label: "Thiết bị", icon: Wrench },
      { href: "/van-hanh/vehicles", label: "Phương tiện", icon: Truck },
      { href: "/van-hanh/maintenance", label: "Bảo trì", icon: Settings },
      { href: "/van-hanh/inventory", label: "Kho vật tư", icon: Boxes },
      { href: "/van-hanh/tasks", label: "Việc cần làm", icon: CheckSquare },
    ],
  },
  {
    id: "social",
    href: "/social",
    label: "Mạng nội bộ",
    description:
      "Mạng xã hội nội bộ — chia sẻ tin tức, chat, nhóm phòng ban.",
    icon: MessageCircle,
    gradient: { from: "#C084FC", to: "#7E22CE" }, // PURPLE — social/community
    tint: "#A855F7",
    pages: [
      { href: "/social", label: "News feed", icon: Newspaper },
      { href: "/social/chat", label: "Chat", icon: MessagesSquare },
      { href: "/social/groups", label: "Nhóm", icon: UsersRound },
    ],
  },
];

// Top-level (không thuộc nhóm module)
export const TOP_LINKS = {
  dashboard: {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    gradient: { from: "#94A3B8", to: "#475569" },
    tint: "#64748B",
  },
  settings: {
    href: "/settings",
    label: "Cài đặt",
    icon: Settings,
    gradient: { from: "#94A3B8", to: "#475569" },
    tint: "#64748B",
  },
};

// Helper: tìm module config theo href
export function findModuleByPath(pathname: string): ModuleConfig | null {
  return MODULES.find((m) => pathname.startsWith(m.href)) ?? null;
}

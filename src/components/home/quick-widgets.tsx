"use client";

import Link from "next/link";
import {
  UsersRound,
  CalendarDays,
  FolderOpen,
  CheckCircle2,
  CalendarClock,
  Bell,
  Heart,
  MessageSquare,
  Eye,
  type LucideIcon,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { HOME_NOTIFICATIONS, POPULAR_POSTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface QuickItemConfig {
  icon: LucideIcon;
  label: string;
  count: string;
  color: string;
  href: string;
}

const QUICK_ITEMS: QuickItemConfig[] = [
  {
    icon: UsersRound,
    label: "Quản lý nhóm",
    count: "29",
    color: "#3B82F6",
    href: "/social",
  },
  {
    icon: CalendarDays,
    label: "Lịch làm việc",
    count: "10",
    color: "#F97316",
    href: "/workspace",
  },
  {
    icon: FolderOpen,
    label: "Quản lý tài liệu",
    count: "+99",
    color: "#FB923C",
    href: "/social",
  },
  {
    icon: CheckCircle2,
    label: "Nhiệm vụ",
    count: "+99",
    color: "#A855F7",
    href: "/kinh-doanh/tasks",
  },
  {
    icon: CalendarClock,
    label: "Lịch phòng họp",
    count: "29",
    color: "#16A34A",
    href: "/workspace",
  },
];

export function QuickWidgets() {
  return (
    <div className="space-y-4 sticky top-20">
      {/* Quick items */}
      <div className="bg-surface rounded-2xl border border-border shadow-sm p-3">
        <div className="space-y-1">
          {QUICK_ITEMS.map((item) => (
            <QuickItem key={item.label} {...item} />
          ))}
        </div>
      </div>

      {/* Notifications */}
      <NotificationsCard />

      {/* Popular posts */}
      <PopularPostsCard />
    </div>
  );
}

function QuickItem({ icon: Icon, label, count, color, href }: QuickItemConfig) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-2.5 py-2 rounded-lg hover:bg-surface-2 transition-colors group"
    >
      <div className="relative flex-shrink-0">
        <div
          aria-hidden
          className="absolute inset-0 rounded-full blur-sm opacity-40 group-hover:opacity-70 transition-opacity"
          style={{ background: color }}
        />
        <div
          className="relative w-10 h-10 rounded-full grid place-items-center text-white"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 4px 10px -2px ${color}40`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
      </div>
      <span className="flex-1 text-md font-semibold text-text">{label}</span>
      <span
        className="num text-xs font-bold px-2 py-0.5 rounded-full text-white shadow-sm flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}CC)`,
        }}
      >
        {count}
      </span>
    </Link>
  );
}

function NotificationsCard() {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <span
          className="w-7 h-7 rounded-full grid place-items-center text-white"
          style={{
            background:
              "linear-gradient(135deg, #FB923C 0%, #F97316 100%)",
          }}
        >
          <Bell size={14} />
        </span>
        <h3 className="text-sm font-bold uppercase tracking-wider text-text">
          Thông báo
        </h3>
      </div>

      <div className="divide-y divide-border">
        {HOME_NOTIFICATIONS.slice(0, 1).map((n) => (
          <div key={n.id} className="px-4 py-3.5">
            <div className="flex items-start gap-3">
              <Avatar name={n.authorName} size="md" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-text leading-tight">
                  {n.authorName}
                </div>
                <p className="text-xs text-text-secondary leading-snug mt-1.5 line-clamp-2">
                  {n.title}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <ReactionMini
                    icon={Heart}
                    value={n.reactions.likes}
                    color="#EF4444"
                  />
                  <ReactionMini
                    icon={MessageSquare}
                    value={n.reactions.comments}
                    color="#0EA5E9"
                  />
                  <ReactionMini
                    icon={Eye}
                    value={n.reactions.views}
                    color="#94A3B8"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 flex items-center justify-between border-t border-border bg-bg-subtle">
        <button
          className="text-xs font-bold uppercase tracking-wider text-white px-3 h-7 rounded-md shadow-sm"
          style={{
            background:
              "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
            boxShadow: "0 4px 10px -2px rgba(220,38,38,0.4)",
          }}
        >
          Đánh dấu đã đọc
        </button>
        <span className="text-xs text-text-muted font-semibold">
          <span className="num">1</span>/<span className="num">174</span>
        </span>
      </div>
    </div>
  );
}

function PopularPostsCard() {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <span
          className="w-7 h-7 rounded-full grid place-items-center text-white"
          style={{
            background:
              "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
          }}
        >
          <CheckCircle2 size={14} />
        </span>
        <h3 className="text-sm font-bold uppercase tracking-wider text-text">
          Bài viết phổ biến
        </h3>
      </div>

      <div className="divide-y divide-border">
        {POPULAR_POSTS.map((p, idx) => (
          <div key={p.id} className="px-4 py-3">
            <div className="flex gap-3">
              {/* Mini thumbnail */}
              <div
                className={cn(
                  "w-16 h-16 rounded-lg flex-shrink-0 overflow-hidden grid place-items-center text-white text-xl"
                )}
                style={{
                  background:
                    idx === 0
                      ? "radial-gradient(ellipse at top, rgba(252,211,77,0.4), transparent), linear-gradient(135deg, #15803D, #064E27)"
                      : "radial-gradient(ellipse at top, rgba(252,211,77,0.4), transparent), linear-gradient(135deg, #C2410C, #92400E)",
                }}
              >
                {idx === 0 ? "👥" : "🎉"}
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-text leading-tight line-clamp-1">
                  {p.title}
                </h4>
                <p className="text-[11px] text-text-muted leading-snug mt-1 line-clamp-2">
                  {p.description}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  <ReactionMini
                    icon={Heart}
                    value={p.reactions.likes}
                    color="#EF4444"
                  />
                  <ReactionMini
                    icon={MessageSquare}
                    value={p.reactions.comments}
                    color="#0EA5E9"
                  />
                  <ReactionMini
                    icon={Eye}
                    value={p.reactions.views}
                    color="#94A3B8"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReactionMini({
  icon: Icon,
  value,
  color,
}: {
  icon: LucideIcon;
  value: number;
  color: string;
}) {
  return (
    <span className="flex items-center gap-1 text-[11px] font-semibold text-text-muted">
      <Icon size={11} style={{ color }} />
      <span className="num">{value}</span>
    </span>
  );
}

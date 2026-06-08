"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Users2,
  Globe,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ModuleHero } from "@/components/ui/module-hero";
import { findModuleByPath } from "@/lib/modules";
import { SOCIAL_GROUPS, type SocialGroup } from "@/lib/mock-data";
import { groupGradient } from "@/components/social/group-gradient";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/social")!;

const FILTERS = [
  { id: "all", label: "Tất cả" },
  { id: "joined", label: "Đã tham gia" },
  { id: "discover", label: "Khám phá" },
] as const;

export default function GroupsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [search, setSearch] = useState("");

  const filtered = SOCIAL_GROUPS.filter((g) => {
    if (filter === "joined" && !g.joined) return false;
    if (filter === "discover" && g.joined) return false;
    if (search && !g.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div>
      <ModuleHero
        title="Cộng đồng"
        description="Tham gia các nhóm theo sở thích, phòng ban, chuyên môn — kết nối đồng nghiệp ngoài giờ làm việc."
        icon={Users2}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <Button>
            <Plus size={16} />
            Tạo nhóm mới
          </Button>
        }
      />

      {/* Filters + search */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="flex bg-surface border border-border rounded-lg p-1">
          {FILTERS.map((f) => {
            const isActive = filter === f.id;
            const count =
              f.id === "all"
                ? SOCIAL_GROUPS.length
                : f.id === "joined"
                ? SOCIAL_GROUPS.filter((g) => g.joined).length
                : SOCIAL_GROUPS.filter((g) => !g.joined).length;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-3 h-8 rounded text-sm font-semibold transition-all whitespace-nowrap",
                  isActive
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-text-secondary hover:bg-surface-2 hover:text-text"
                )}
              >
                {f.label}{" "}
                <span
                  className={cn(
                    "ml-1 text-[10px] num font-bold px-1.5 rounded-full leading-[16px]",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-surface-2 text-text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            size={16}
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm nhóm theo tên, chủ đề..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Groups grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-16 text-text-muted">
            <Users2 size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-semibold">Không tìm thấy nhóm nào</p>
          </div>
        ) : (
          filtered.map((g) => <GroupCard key={g.id} group={g} />)
        )}
      </div>
    </div>
  );
}

function GroupCard({ group }: { group: SocialGroup }) {
  const PrivacyIcon: LucideIcon = group.privacy === "private" ? Lock : Globe;

  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden group hover:shadow-luxury hover:-translate-y-1 transition-all duration-300 cursor-pointer">
      {/* Cover */}
      <div
        className="relative h-32"
        style={{ background: groupGradient(group.cover) }}
      >
        <div className="absolute inset-0 grid place-items-center text-white/80 text-3xl">
          <Users2 size={40} strokeWidth={1.5} />
        </div>
        {/* New posts badge */}
        {group.newPosts && (
          <span
            className="absolute top-3 right-3 num text-[10px] font-bold text-white px-2 py-0.5 rounded-full shadow-md"
            style={{
              background: "linear-gradient(135deg, #EF4444, #B91C1C)",
            }}
          >
            +{group.newPosts} bài mới
          </span>
        )}
      </div>

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-md font-bold text-text leading-tight line-clamp-2 flex-1">
            {group.name}
          </h3>
          <span
            className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider text-text-muted bg-surface-2 px-1.5 py-0.5 rounded flex-shrink-0"
            title={group.privacy === "private" ? "Riêng tư" : "Công khai"}
          >
            <PrivacyIcon size={9} />
            {group.privacy === "private" ? "Riêng" : "Công khai"}
          </span>
        </div>

        {/* Category */}
        <div className="text-[10px] uppercase tracking-wider font-bold text-primary-700 mb-2">
          {group.category}
        </div>

        {/* Description */}
        <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-3">
          {group.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs text-text-muted mb-3">
          <span>
            <span className="num font-bold text-text-secondary">
              {group.members}
            </span>{" "}
            thành viên
          </span>
          <span>·</span>
          <span>
            <span className="num font-bold text-text-secondary">
              {group.posts}
            </span>{" "}
            bài đăng
          </span>
        </div>

        {/* Action */}
        {group.joined ? (
          <div className="grid grid-cols-2 gap-2">
            <button className="h-8 rounded text-xs font-bold text-primary-700 bg-primary-50 hover:bg-primary-100 transition-colors">
              Vào nhóm
            </button>
            <button className="h-8 rounded text-xs font-semibold text-text-secondary bg-surface-2 hover:bg-surface-3 transition-colors">
              Đã tham gia ✓
            </button>
          </div>
        ) : (
          <button
            className="w-full h-9 rounded-lg text-sm font-bold text-white shadow-sm hover:shadow-md transition-all"
            style={{
              background:
                "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
            }}
          >
            + Tham gia nhóm
          </button>
        )}
      </div>
    </div>
  );
}

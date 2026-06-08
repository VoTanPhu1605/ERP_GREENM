"use client";

import {
  Image as ImageIcon,
  Smile,
  Calendar,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ModuleHero } from "@/components/ui/module-hero";
import { FeedPostCard } from "@/components/home/feed-post";
import { findModuleByPath } from "@/lib/modules";
import {
  CURRENT_USER,
  FEED_POSTS,
  SOCIAL_FRIENDS,
  SOCIAL_GROUPS,
} from "@/lib/mock-data";
import { groupGradient } from "@/components/social/group-gradient";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/social")!;

export default function SocialFeedPage() {
  const onlineFriends = SOCIAL_FRIENDS.filter((f) => f.status === "online");
  const myGroups = SOCIAL_GROUPS.filter((g) => g.joined).slice(0, 5);

  return (
    <div>
      <ModuleHero
        title="Bảng tin"
        description="Cập nhật từ đồng nghiệp, tin tức công ty, chia sẻ từ các nhóm bạn theo dõi — không gian kết nối nội bộ Greenmark."
        icon={MODULE.icon}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <Button>
            <Sparkles size={16} />
            Đăng bài mới
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_280px] gap-6">
        {/* ========= LEFT: Friends + Groups shortcuts ========= */}
        <aside className="space-y-4 hidden lg:block">
          {/* My groups */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Users size={14} className="text-warning" />
                Nhóm của bạn
              </CardTitle>
            </CardHeader>
            <div className="px-2 py-2 space-y-1">
              {myGroups.map((g) => (
                <button
                  key={g.id}
                  className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-surface-2 transition-colors text-left"
                >
                  <div
                    className="w-8 h-8 rounded-md flex-shrink-0"
                    style={{
                      background: groupGradient(g.cover),
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-text truncate">
                      {g.name}
                    </div>
                    <div className="text-[10px] text-text-muted">
                      <span className="num">{g.members}</span> thành viên
                    </div>
                  </div>
                  {g.newPosts && (
                    <span className="text-[10px] font-bold text-white px-1.5 py-0.5 rounded-full bg-danger flex-shrink-0">
                      {g.newPosts}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </Card>

          {/* Online friends */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success" />
                Đang online
                <span className="ml-1 num text-[10px] font-bold text-success bg-success-bg px-1.5 rounded-full">
                  {onlineFriends.length}
                </span>
              </CardTitle>
            </CardHeader>
            <div className="px-2 py-2 space-y-0.5">
              {onlineFriends.map((f) => (
                <button
                  key={f.id}
                  className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-surface-2 transition-colors text-left"
                >
                  <Avatar name={f.name} size="sm" online />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-text truncate">
                      {f.name}
                    </div>
                    <div className="text-[10px] text-text-muted truncate">
                      {f.role}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </aside>

        {/* ========= CENTER: Feed ========= */}
        <section className="space-y-4">
          {/* Composer */}
          <Card variant="luxury">
            <div className="p-4">
              <div className="flex items-center gap-3">
                <Avatar name={CURRENT_USER.name} size="md" online />
                <input
                  placeholder={`${CURRENT_USER.name.split(" ").slice(-1)[0]} ơi, hôm nay có gì mới?`}
                  className="flex-1 h-11 px-4 bg-bg-subtle border border-transparent rounded-full text-md text-text placeholder:text-text-muted focus:outline-none focus:border-primary-300 focus:bg-surface focus:shadow-sm transition-all"
                />
              </div>
              <div className="grid grid-cols-3 gap-1 mt-3 pt-3 border-t border-border">
                <ComposerAction icon={ImageIcon} label="Hình ảnh" color="#16A34A" />
                <ComposerAction icon={Calendar} label="Sự kiện" color="#F59E0B" />
                <ComposerAction icon={Smile} label="Cảm xúc" color="#EC4899" />
              </div>
            </div>
          </Card>

          {/* Posts */}
          {FEED_POSTS.map((p) => (
            <FeedPostCard key={p.id} post={p} />
          ))}
        </section>

        {/* ========= RIGHT: Trending + Suggestions ========= */}
        <aside className="space-y-4 hidden lg:block">
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp size={14} className="text-primary-600" />
                Trending nội bộ
              </CardTitle>
            </CardHeader>
            <div className="px-2 py-2 space-y-0.5">
              {[
                { tag: "marina-plaza", count: 23 },
                { tag: "92-cmt8", count: 18 },
                { tag: "team-building-q2", count: 15 },
                { tag: "kpi-thang-4", count: 12 },
                { tag: "vietcombank-bonday", count: 9 },
              ].map((t, idx) => (
                <button
                  key={t.tag}
                  className="w-full text-left flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-surface-2 transition-colors group"
                >
                  <span className="num text-xs font-bold text-text-muted w-4">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-text group-hover:text-primary-700 transition-colors">
                      #{t.tag}
                    </div>
                    <div className="text-[10px] text-text-muted">
                      <span className="num">{t.count}</span> bài
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Suggested groups */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-sm">Cộng đồng gợi ý</CardTitle>
            </CardHeader>
            <div className="px-3 py-2 space-y-2">
              {SOCIAL_GROUPS.filter((g) => !g.joined)
                .slice(0, 3)
                .map((g) => (
                  <div
                    key={g.id}
                    className="rounded-lg overflow-hidden border border-border"
                  >
                    <div
                      className="h-14"
                      style={{ background: groupGradient(g.cover) }}
                    />
                    <div className="p-2">
                      <div className="text-xs font-bold text-text leading-snug line-clamp-1">
                        {g.name}
                      </div>
                      <div className="text-[10px] text-text-muted mt-0.5">
                        <span className="num">{g.members}</span> thành viên
                      </div>
                      <button className="w-full mt-2 h-7 rounded text-[11px] font-bold text-primary-700 bg-primary-50 hover:bg-primary-100 transition-colors">
                        + Tham gia
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function ComposerAction({
  icon: Icon,
  label,
  color,
}: {
  icon: LucideIcon;
  label: string;
  color: string;
}) {
  return (
    <button className="flex items-center justify-center gap-2 h-9 rounded-lg text-sm font-semibold text-text-secondary hover:bg-surface-2 transition-colors group">
      <Icon
        size={16}
        className="group-hover:scale-110 transition-transform"
        style={{ color }}
      />
      {label}
    </button>
  );
}

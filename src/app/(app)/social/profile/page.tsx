"use client";

import {
  Camera,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Cake,
  Briefcase,
  Edit,
  Heart,
  MessageSquare,
  Share2,
  ImageIcon,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CURRENT_USER,
  PROFILE_INFO,
  PROFILE_POSTS,
  SOCIAL_FRIENDS,
  SOCIAL_GROUPS,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const myGroups = SOCIAL_GROUPS.filter((g) => g.joined);
  const initials = CURRENT_USER.name
    .split(" ")
    .slice(-2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();

  return (
    <div>
      {/* ============== COVER + AVATAR ============== */}
      <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden mb-6">
        {/* Cover */}
        <div
          className="relative h-64"
          style={{
            background:
              "radial-gradient(ellipse at top right, rgba(252,211,77,0.5) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(34,197,94,0.6) 0%, transparent 50%), linear-gradient(135deg, #064E27 0%, #15803D 50%, #16A34A 100%)",
          }}
        >
          {/* Pattern */}
          <svg
            aria-hidden
            className="absolute inset-0 w-full h-full opacity-15"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="profile-cover-dots"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#profile-cover-dots)" />
          </svg>

          {/* Edit cover button */}
          <button className="absolute top-4 right-4 flex items-center gap-2 px-3 h-9 rounded-lg text-sm font-bold text-white bg-black/30 backdrop-blur-md hover:bg-black/50 transition-colors">
            <Camera size={14} />
            Đổi ảnh bìa
          </button>
        </div>

        {/* Avatar + name */}
        <div className="px-6 pb-5 -mt-20">
          <div className="flex items-end gap-5">
            <div className="relative flex-shrink-0">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full blur-md opacity-50"
                style={{ background: "rgba(34,197,94,0.5)" }}
              />
              <div
                className="relative w-36 h-36 rounded-full ring-[6px] ring-surface grid place-items-center text-white text-5xl font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, #22C55E 0%, #15803D 50%, #064E27 100%)",
                  boxShadow:
                    "0 1px 0 0 rgba(255,255,255,0.4) inset, 0 16px 32px -8px rgba(34,197,94,0.5)",
                }}
              >
                {initials}
                <span className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-success ring-4 ring-surface" />
                <button className="absolute bottom-1 right-1 w-9 h-9 rounded-full grid place-items-center bg-surface text-text-secondary border border-border-strong hover:bg-surface-2 transition-colors">
                  <Camera size={14} />
                </button>
              </div>
            </div>

            <div className="flex-1 min-w-0 pb-2">
              <h1 className="text-3xl font-bold tracking-tight text-text">
                {CURRENT_USER.name}
              </h1>
              <p className="text-md text-text-secondary font-medium mt-1">
                {CURRENT_USER.roleLabel} · Greenmark Engineering
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-2 py-0.5 rounded">
                  ★ Top performer Q2/2026
                </span>
                <span className="text-xs text-text-muted">
                  · <span className="num">{SOCIAL_FRIENDS.length}</span> đồng nghiệp ·{" "}
                  <span className="num">{myGroups.length}</span> nhóm
                </span>
              </div>
            </div>

            <div className="flex gap-2 pb-2 flex-shrink-0">
              <Button variant="secondary">
                <Edit size={14} />
                Chỉnh sửa
              </Button>
              <Button>
                <Mail size={14} />
                Gửi tin nhắn
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ============== MAIN GRID ============== */}
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6">
        {/* ========= LEFT: Info ========= */}
        <aside className="space-y-4">
          {/* Intro */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md">Giới thiệu</CardTitle>
            </CardHeader>
            <div className="p-4">
              <p className="text-sm text-text-secondary leading-relaxed">
                {PROFILE_INFO.intro}
              </p>
              <div className="mt-4 space-y-2.5">
                <InfoRow icon={Briefcase} text={CURRENT_USER.roleLabel} />
                <InfoRow icon={Mail} text={PROFILE_INFO.email} />
                <InfoRow icon={Phone} text={PROFILE_INFO.phone} />
                <InfoRow icon={MapPin} text={PROFILE_INFO.city} />
                <InfoRow icon={Cake} text={PROFILE_INFO.birthday} />
                <InfoRow icon={Calendar} text={PROFILE_INFO.joinedDate} />
              </div>
            </div>
          </Card>

          {/* Skills */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md">Kỹ năng</CardTitle>
            </CardHeader>
            <div className="p-4">
              <div className="flex flex-wrap gap-1.5">
                {PROFILE_INFO.skills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center px-2.5 h-7 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 border border-primary-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* Achievements */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md">Thành tích</CardTitle>
            </CardHeader>
            <div className="divide-y divide-border">
              {PROFILE_INFO.achievements.map((a) => (
                <div
                  key={a.title}
                  className="flex items-start gap-3 p-3 hover:bg-surface-2/50 transition-colors"
                >
                  <span className="text-2xl flex-shrink-0">{a.icon}</span>
                  <div>
                    <div className="text-sm font-bold text-text">{a.title}</div>
                    <div className="text-xs text-text-muted mt-0.5">
                      {a.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Photos preview */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md flex items-center gap-2">
                <ImageIcon size={14} />
                Ảnh
              </CardTitle>
              <button className="text-xs font-semibold text-primary-700 hover:underline">
                Xem tất cả
              </button>
            </CardHeader>
            <div className="grid grid-cols-3 gap-1 p-2">
              {[
                "linear-gradient(135deg, #15803D, #064E27)",
                "linear-gradient(135deg, #C2410C, #92400E)",
                "linear-gradient(135deg, #1D4ED8, #1E3A8A)",
                "linear-gradient(135deg, #7E22CE, #581C87)",
                "linear-gradient(135deg, #B91C1C, #7F1D1D)",
                "linear-gradient(135deg, #B45309, #78350F)",
              ].map((bg, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-md grid place-items-center text-white text-2xl"
                  style={{ background: bg }}
                >
                  📸
                </div>
              ))}
            </div>
          </Card>
        </aside>

        {/* ========= RIGHT: Posts ========= */}
        <section className="space-y-4">
          {/* Composer */}
          <Card variant="luxury">
            <div className="p-4 flex items-center gap-3">
              <Avatar name={CURRENT_USER.name} size="md" online />
              <input
                placeholder={`${CURRENT_USER.name.split(" ").slice(-1)[0]} ơi, hôm nay có gì mới?`}
                className="flex-1 h-11 px-4 bg-bg-subtle rounded-full text-md text-text placeholder:text-text-muted focus:outline-none focus:bg-surface focus:shadow-sm"
              />
            </div>
          </Card>

          {/* Posts */}
          {PROFILE_POSTS.map((p) => (
            <Card key={p.id} variant="luxury">
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar name={CURRENT_USER.name} size="md" online />
                  <div className="flex-1 min-w-0">
                    <div className="text-md font-bold text-text">
                      {CURRENT_USER.name}
                    </div>
                    <div className="text-xs text-text-muted">{p.time}</div>
                  </div>
                </div>
                <p className="text-md text-text leading-relaxed">{p.content}</p>
                <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border">
                  <button className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-danger transition-colors">
                    <Heart size={14} />
                    <span className="num">{p.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-info transition-colors">
                    <MessageSquare size={14} />
                    <span className="num">{p.comments}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-primary-700 transition-colors ml-auto">
                    <Share2 size={14} />
                    Chia sẻ
                  </button>
                </div>
              </div>
            </Card>
          ))}

          {/* Friends preview */}
          <Card variant="luxury">
            <CardHeader>
              <CardTitle className="text-md">
                Đồng nghiệp{" "}
                <span className="num text-text-muted">
                  ({SOCIAL_FRIENDS.length})
                </span>
              </CardTitle>
              <button className="text-xs font-semibold text-primary-700 hover:underline">
                Xem tất cả
              </button>
            </CardHeader>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4">
              {SOCIAL_FRIENDS.slice(0, 6).map((f) => (
                <div
                  key={f.id}
                  className="text-center p-3 rounded-lg bg-bg-subtle hover:bg-surface-2 transition-colors cursor-pointer"
                >
                  <Avatar
                    name={f.name}
                    size="lg"
                    online={f.status === "online"}
                  />
                  <div className="text-xs font-bold text-text truncate mt-2">
                    {f.name}
                  </div>
                  <div className="text-[10px] text-text-muted truncate">
                    {f.role}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  text,
}: {
  icon: typeof Mail;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2.5 text-sm text-text-secondary">
      <Icon size={14} className="text-text-muted flex-shrink-0" />
      <span className="truncate">{text}</span>
    </div>
  );
}

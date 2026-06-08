"use client";

import { Bookmark, MoreHorizontal, Eye, MessageSquare, Heart } from "lucide-react";
import { type FeedPost } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function FeedPostCard({ post }: { post: FeedPost }) {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-4 pb-3">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center text-white text-sm font-bold flex-shrink-0 shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${post.authorOrgColor}, ${post.authorOrgColor}DD)`,
            boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 4px 10px -2px ${post.authorOrgColor}55`,
          }}
        >
          {post.authorOrgInitials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-md text-text">
            <span className="font-bold">{post.authorOrg}</span>
            <span className="text-text-muted text-sm">với</span>
            <span className="text-text-secondary font-semibold">
              {post.audience}
            </span>
          </div>
          <div className="text-xs text-text-muted mt-0.5">{post.time}</div>
        </div>
        <button
          className={cn(
            "w-9 h-9 rounded-lg grid place-items-center transition-colors",
            post.bookmarked
              ? "text-warning bg-warning-bg"
              : "text-text-muted hover:bg-surface-2"
          )}
          aria-label="Bookmark"
        >
          <Bookmark
            size={16}
            fill={post.bookmarked ? "currentColor" : "none"}
          />
        </button>
        <button
          className="w-9 h-9 rounded-lg grid place-items-center text-text-muted hover:bg-surface-2 transition-colors"
          aria-label="Tùy chọn"
        >
          <MoreHorizontal size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="px-5 pb-3">
        <h3 className="text-lg font-bold text-text leading-snug mb-2">
          {post.title}
        </h3>
        <p className="text-md text-text-secondary leading-relaxed">
          {post.content}
        </p>
      </div>

      {/* Image grid */}
      {post.images && post.images > 0 && (
        <div className="px-5 pb-3">
          <ImageGrid count={post.images} title={post.title} />
        </div>
      )}

      {/* Reactions footer */}
      <div className="px-5 py-3 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-danger transition-colors group">
            <span className="w-6 h-6 rounded-full bg-danger-bg grid place-items-center group-hover:scale-110 transition-transform">
              <Heart size={12} className="text-danger" fill="currentColor" />
            </span>
            <span className="num font-semibold">{post.reactions.likes}</span>
          </button>
          <button className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-info transition-colors group">
            <span className="w-6 h-6 rounded-full bg-info-bg grid place-items-center group-hover:scale-110 transition-transform">
              <MessageSquare size={12} className="text-info" />
            </span>
            <span className="num font-semibold">{post.reactions.comments}</span>
          </button>
          <span className="flex items-center gap-1.5 text-sm text-text-muted">
            <Eye size={14} />
            <span className="num">{post.reactions.views}</span>
          </span>
        </div>
        <span className="text-xs text-text-muted">
          {post.audience}
        </span>
      </div>
    </div>
  );
}

function ImageGrid({ count, title }: { count: number; title: string }) {
  // Layout: 1 big left + 2 stacked right + +N overlay
  if (count <= 1) {
    return (
      <ImagePlaceholder
        className="w-full h-72 rounded-xl"
        title={title}
        seed={1}
      />
    );
  }
  if (count === 2) {
    return (
      <div className="grid grid-cols-2 gap-2 h-72">
        <ImagePlaceholder className="rounded-xl" title={title} seed={1} />
        <ImagePlaceholder className="rounded-xl" title={title} seed={2} />
      </div>
    );
  }
  // Default: 1 big + 2 stacked, +overlay
  return (
    <div className="grid grid-cols-[2fr_1fr] gap-2 h-80">
      <ImagePlaceholder className="rounded-xl" title={title} seed={1} />
      <div className="grid grid-rows-2 gap-2">
        <ImagePlaceholder className="rounded-xl" title={title} seed={2} />
        <div className="relative">
          <ImagePlaceholder className="rounded-xl" title={title} seed={3} />
          {count > 3 && (
            <div className="absolute inset-0 rounded-xl bg-black/60 grid place-items-center backdrop-blur-sm">
              <span className="text-white font-bold text-3xl tracking-tight">
                +{count - 3}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const PALETTES = [
  // Office meeting
  ["#15803D", "#16A34A", "#22C55E"],
  // Conference
  ["#1D4ED8", "#3B82F6", "#60A5FA"],
  // Workshop
  ["#C2410C", "#F97316", "#FB923C"],
  // Tech talk
  ["#7E22CE", "#A855F7", "#C084FC"],
];

function ImagePlaceholder({
  className,
  title,
  seed,
}: {
  className?: string;
  title: string;
  seed: number;
}) {
  const palette = PALETTES[seed % PALETTES.length];

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface-2",
        className
      )}
      style={{
        background: `radial-gradient(ellipse at top right, ${palette[2]}40, transparent 60%), radial-gradient(ellipse at bottom left, ${palette[0]}60, transparent 60%), linear-gradient(135deg, ${palette[0]}, ${palette[1]} 50%, ${palette[2]})`,
      }}
    >
      {/* Subtle pattern */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`img-pattern-${seed}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#img-pattern-${seed})`} />
      </svg>

      {/* Mock content */}
      <div className="absolute inset-0 grid place-items-center text-white/90">
        <div className="text-center px-4">
          <div className="text-3xl mb-2">📸</div>
          <div className="text-xs font-bold uppercase tracking-wider opacity-80 line-clamp-2">
            {title}
          </div>
        </div>
      </div>

      {/* Watermark logo style */}
      <div className="absolute top-2 right-2 w-8 h-8 rounded grid place-items-center bg-white/20 backdrop-blur-sm text-white text-xs font-bold">
        AP
      </div>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import {
  Inbox,
  Search,
  Send,
  FileEdit,
  Star,
  AlertCircle,
  Archive,
  Trash2,
  Paperclip,
  Reply,
  ReplyAll,
  Forward,
  MoreVertical,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ListTodo,
  Building2,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  MAIL_INBOX,
  MAIL_FOLDERS,
  type MailMessage,
} from "@/lib/mock-data";
import { formatRelative, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

const FOLDER_ICONS: Record<string, LucideIcon> = {
  Inbox,
  Send,
  FileEdit,
  Star,
  AlertCircle,
  Archive,
  Trash2,
};

const CATEGORY_LABEL: Record<string, { label: string; color: string }> = {
  meeting: { label: "Họp", color: "#0EA5E9" },
  deadline: { label: "Deadline", color: "#DC2626" },
  task: { label: "Cần làm", color: "#F97316" },
  approval: { label: "Duyệt", color: "#F59E0B" },
  info: { label: "Info", color: "#94A3B8" },
  internal: { label: "Nội bộ", color: "#16A34A" },
  external: { label: "Bên ngoài", color: "#A855F7" },
  spam: { label: "Spam", color: "#7F1D1D" },
};

export default function MailInboxPage() {
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState("inbox");
  const [selectedId, setSelectedId] = useState<string>(MAIL_INBOX[0].id);

  const filtered = useMemo(() => {
    let list = MAIL_INBOX;
    if (folder === "starred") list = list.filter((m) => m.isStarred);
    else if (folder === "important")
      list = list.filter((m) => m.importance === "high");
    else if (folder !== "inbox") list = list.filter((m) => m.folder === folder);

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (m) =>
          m.subject.toLowerCase().includes(q) ||
          m.preview.toLowerCase().includes(q) ||
          m.from.name.toLowerCase().includes(q) ||
          m.from.email.toLowerCase().includes(q)
      );
    }
    return list.sort(
      (a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime()
    );
  }, [query, folder]);

  const selected = MAIL_INBOX.find((m) => m.id === selectedId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[200px_360px_1fr] gap-4">
      {/* Folder sidebar */}
      <Card variant="luxury" className="overflow-hidden h-fit">
        <div className="p-3 border-b border-border">
          <Button className="w-full">
            <FileEdit size={14} />
            Soạn email
          </Button>
        </div>
        <div className="p-2 space-y-0.5">
          {MAIL_FOLDERS.map((f) => {
            const Icon = FOLDER_ICONS[f.icon] ?? Inbox;
            const isActive = folder === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFolder(f.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-2.5 h-9 rounded-lg text-sm font-bold transition-all",
                  isActive
                    ? "bg-surface-2 text-text border-l-2"
                    : "text-text-secondary hover:bg-surface-2/50 hover:text-text"
                )}
                style={isActive ? { borderLeftColor: f.color } : undefined}
              >
                <Icon size={14} style={{ color: f.color }} />
                <span className="flex-1 text-left truncate">{f.name}</span>
                {f.unread > 0 ? (
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                    style={{ background: f.color }}
                  >
                    {f.unread}
                  </span>
                ) : (
                  <span className="text-[10px] text-text-muted num">
                    {f.count > 999 ? `${(f.count / 1000).toFixed(1)}k` : f.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Email list */}
      <Card variant="luxury" className="overflow-hidden">
        <div className="p-3 border-b border-border space-y-2">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm trong hộp thư..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-text-muted">
            <span>
              <span className="font-bold text-text">{filtered.length}</span> email
            </span>
            <button className="inline-flex items-center gap-1 hover:text-text font-bold">
              <RefreshCw size={11} />
              Sync
            </button>
          </div>
        </div>
        <div className="divide-y divide-border max-h-[calc(100vh-280px)] overflow-y-auto">
          {filtered.map((m) => (
            <EmailListItem
              key={m.id}
              email={m}
              active={selectedId === m.id}
              onClick={() => setSelectedId(m.id)}
            />
          ))}
        </div>
      </Card>

      {/* Email detail */}
      <Card variant="luxury" className="overflow-hidden h-fit">
        {selected ? (
          <EmailDetail email={selected} />
        ) : (
          <div className="p-12 text-center text-sm text-text-muted">
            Chọn email để xem chi tiết
          </div>
        )}
      </Card>
    </div>
  );
}

function EmailListItem({
  email: m,
  active,
  onClick,
}: {
  email: MailMessage;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-3 transition-colors flex items-start gap-2.5",
        active
          ? "bg-primary-50/60 border-l-4 border-primary-500"
          : m.status === "unread"
            ? "hover:bg-surface-2/40 bg-surface"
            : "hover:bg-surface-2/40"
      )}
    >
      <Avatar name={m.from.name} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "text-sm truncate",
              m.status === "unread" ? "font-bold text-text" : "font-semibold text-text-secondary"
            )}
          >
            {m.from.name}
          </span>
          <span className="text-[10px] text-text-muted whitespace-nowrap">
            {formatRelative(m.receivedAt)}
          </span>
        </div>
        <div
          className={cn(
            "text-xs mt-0.5 line-clamp-1",
            m.status === "unread" ? "font-bold text-text" : "text-text-secondary"
          )}
        >
          {m.subject}
        </div>
        <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
          {m.preview}
        </div>
        <div className="flex items-center gap-1 mt-1.5 flex-wrap">
          {m.hasExtractedTask && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#A855F7]/15 text-[#A855F7]">
              <Sparkles size={9} strokeWidth={2.5} />
              AI tách task
            </span>
          )}
          {m.aiCategory.slice(0, 2).map((c) => {
            const cfg = CATEGORY_LABEL[c];
            return (
              <span
                key={c}
                className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold"
                style={{ background: `${cfg.color}15`, color: cfg.color }}
              >
                {cfg.label}
              </span>
            );
          })}
          {m.hasAttachments && (
            <span className="inline-flex items-center gap-0.5 text-text-muted text-[10px]">
              <Paperclip size={9} />
              {m.attachmentsCount}
            </span>
          )}
          {m.isStarred && (
            <Star size={11} className="text-warning" fill="currentColor" />
          )}
          {m.importance === "high" && (
            <AlertCircle size={11} className="text-danger" />
          )}
        </div>
      </div>
    </button>
  );
}

function EmailDetail({ email: m }: { email: MailMessage }) {
  return (
    <>
      <div className="p-5 border-b border-border">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h2 className="text-xl font-bold text-text leading-tight flex-1">
            {m.subject}
          </h2>
          <div className="flex items-center gap-1 flex-shrink-0">
            <IconButton icon={Star} active={m.isStarred} color="#F59E0B" />
            <IconButton icon={Archive} />
            <IconButton icon={Trash2} />
            <IconButton icon={MoreVertical} />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Avatar name={m.from.name} size="md" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold text-text">{m.from.name}</span>
              <span className="text-xs text-text-muted mono">
                &lt;{m.from.email}&gt;
              </span>
            </div>
            <div className="text-xs text-text-muted mt-0.5">
              Tới:{" "}
              {m.to.map((t) => t.name).join(", ")}
              {m.cc && m.cc.length > 0 && (
                <>
                  {" · "}
                  CC: {m.cc.map((c) => c.name).join(", ")}
                </>
              )}
            </div>
            <div className="text-[11px] text-text-muted mt-0.5">
              {formatDateTime(m.receivedAt)}
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      {(m.hasExtractedTask || m.aiSummary) && (
        <div
          className="p-5 border-b border-border"
          style={{
            background:
              "linear-gradient(135deg, rgba(168,85,247,0.06), rgba(168,85,247,0.02))",
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-white"
              style={{
                background: "linear-gradient(135deg, #A855F7, #7E22CE)",
              }}
            >
              <Sparkles size={10} strokeWidth={2.5} />
              AI INSIGHT
            </span>
            <span className="text-[10px] font-bold text-success num">
              {m.aiConfidence}% confidence
            </span>
          </div>

          <p className="text-sm text-text-secondary leading-snug mb-3">
            {m.aiSummary}
          </p>

          {m.hasExtractedTask && (
            <div className="rounded-xl border border-[#A855F7]/30 bg-surface p-3 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#A855F7]">
                <ListTodo size={13} />
                AI đề xuất tạo task:
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {m.extractedDate && (
                  <ExtractField icon={Calendar} label="Ngày" value={m.extractedDate.split("-").reverse().join("/")} />
                )}
                {m.extractedTime && (
                  <ExtractField icon={Clock} label="Giờ" value={m.extractedTime} />
                )}
                {m.extractedLocation && (
                  <ExtractField icon={MapPin} label="Địa điểm" value={m.extractedLocation} className="col-span-2" />
                )}
                {m.linkedCustomer && (
                  <ExtractField icon={Building2} label="Khách hàng" value={m.linkedCustomer} />
                )}
                {m.linkedProject && (
                  <ExtractField icon={Building2} label="Dự án" value={m.linkedProject} />
                )}
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-border">
                <Button className="flex-1">
                  <CheckCircle2 size={13} />
                  Thêm vào todolist
                </Button>
                <Button variant="ghost">
                  Sửa trước khi thêm
                </Button>
              </div>
            </div>
          )}

          {/* Category badges */}
          <div className="flex items-center gap-1.5 mt-3 flex-wrap">
            <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
              Tag:
            </span>
            {m.aiCategory.map((c) => {
              const cfg = CATEGORY_LABEL[c];
              return (
                <span
                  key={c}
                  className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
                  style={{ background: `${cfg.color}15`, color: cfg.color }}
                >
                  {cfg.label}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Body preview */}
      <div className="p-5 max-h-[400px] overflow-y-auto">
        <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
          {m.preview}
        </p>
        <p className="text-xs text-text-muted italic mt-4">
          [Đây là bản tóm tắt — đồng bộ từ Microsoft 365 qua Graph API. Click "Mở
          trong Outlook" để xem toàn bộ.]
        </p>

        {m.hasAttachments && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-2 flex items-center gap-1">
              <Paperclip size={11} />
              {m.attachmentsCount} đính kèm
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: m.attachmentsCount }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 p-2 rounded-lg border border-border bg-surface-2"
                >
                  <div className="w-8 h-8 rounded bg-info-bg grid place-items-center text-info">
                    <Paperclip size={13} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-text truncate">
                      Tài liệu_{i + 1}.pdf
                    </div>
                    <div className="text-[10px] text-text-muted">
                      {Math.round(150 + Math.random() * 1000)} KB
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Reply bar */}
      <div className="px-5 py-3 border-t border-border bg-bg-subtle flex items-center gap-2">
        <Button>
          <Reply size={14} />
          Trả lời
        </Button>
        <Button variant="ghost">
          <ReplyAll size={14} />
          Trả lời tất cả
        </Button>
        <Button variant="ghost">
          <Forward size={14} />
          Chuyển tiếp
        </Button>
      </div>
    </>
  );
}

function ExtractField({
  icon: Icon,
  label,
  value,
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-text-muted mb-0.5">
        <Icon size={10} />
        {label}
      </div>
      <div className="text-sm font-bold text-text">{value}</div>
    </div>
  );
}

function IconButton({
  icon: Icon,
  active,
  color,
}: {
  icon: LucideIcon;
  active?: boolean;
  color?: string;
}) {
  return (
    <button
      className="w-8 h-8 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
      style={active && color ? { color } : undefined}
    >
      <Icon size={14} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  Edit3,
  Phone,
  Video,
  Info,
  Send,
  Smile,
  Paperclip,
  ImageIcon,
  MoreHorizontal,
  MessageSquare,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ModuleHero } from "@/components/ui/module-hero";
import { findModuleByPath } from "@/lib/modules";
import { SOCIAL_MESSAGES, CURRENT_USER } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/social")!;

const MOCK_CHAT = [
  { from: "them", text: "Anh ơi, em vừa gửi tài liệu báo giá Vietcombank rồi đó ạ", time: "09:42" },
  { from: "them", text: "Anh check hộ em xem ổn chưa nhé 😊", time: "09:42" },
  { from: "me", text: "Để anh xem ngay", time: "10:15" },
  {
    from: "me",
    text:
      "Tài liệu OK rồi nhé. Mình thêm 2 ý ở phần điều khoản thanh toán nữa là chốt được. Em sửa nhé!",
    time: "10:18",
  },
  { from: "them", text: "Dạ vâng anh, em sửa luôn ✨", time: "10:20" },
  { from: "them", text: "Anh ơi, tài liệu báo giá Vietcombank em gửi rồi ạ 😊", time: "10:45" },
];

export default function MessagesPage() {
  const [active, setActive] = useState(SOCIAL_MESSAGES[0].id);
  const [draft, setDraft] = useState("");

  const activeMsg = SOCIAL_MESSAGES.find((m) => m.id === active);

  return (
    <div>
      <ModuleHero
        title="Tin nhắn"
        description="Chat 1-1 và nhóm với đồng nghiệp — chia sẻ file, hình ảnh, gọi video. Dữ liệu mã hóa nội bộ."
        icon={MessageSquare}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <Button>
            <Edit3 size={16} />
            Tin nhắn mới
          </Button>
        }
      />

      <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] h-[640px]">
          {/* ===== Conversation list ===== */}
          <aside className="border-r border-border flex flex-col bg-bg-subtle">
            {/* Search */}
            <div className="p-3 border-b border-border bg-surface">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
                  size={14}
                />
                <Input
                  placeholder="Tìm cuộc trò chuyện..."
                  className="!h-9 pl-8 text-sm"
                />
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
              {SOCIAL_MESSAGES.map((m) => {
                const isActive = active === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActive(m.id)}
                    className={cn(
                      "w-full flex items-start gap-3 px-3 py-2.5 border-b border-border text-left transition-colors",
                      isActive
                        ? "bg-primary-50"
                        : "hover:bg-surface-2"
                    )}
                  >
                    <div className="relative flex-shrink-0">
                      <Avatar name={m.name} size="lg" online={m.online} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span
                          className={cn(
                            "text-sm font-semibold text-text truncate",
                            m.unread > 0 && "font-bold"
                          )}
                        >
                          {m.name}
                        </span>
                        <span className="text-[10px] text-text-muted flex-shrink-0">
                          {m.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "text-xs truncate flex-1",
                            m.unread > 0
                              ? "font-semibold text-text-secondary"
                              : "text-text-muted"
                          )}
                        >
                          {m.last}
                        </span>
                        {m.unread > 0 && (
                          <span className="num text-[10px] font-bold text-white bg-danger px-1.5 py-0.5 rounded-full flex-shrink-0">
                            {m.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* ===== Chat thread ===== */}
          {activeMsg ? (
            <section className="flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-3 px-5 py-3 border-b border-border">
                <Avatar
                  name={activeMsg.name}
                  size="md"
                  online={activeMsg.online}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-md font-bold text-text">
                    {activeMsg.name}
                  </div>
                  <div className="text-xs text-text-muted">
                    {activeMsg.online ? (
                      <>
                        <span className="text-success">●</span> Đang hoạt động
                      </>
                    ) : (
                      "Hoạt động 1 giờ trước"
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-9 h-9 rounded-lg grid place-items-center text-text-secondary hover:bg-surface-2">
                    <Phone size={16} />
                  </button>
                  <button className="w-9 h-9 rounded-lg grid place-items-center text-text-secondary hover:bg-surface-2">
                    <Video size={16} />
                  </button>
                  <button className="w-9 h-9 rounded-lg grid place-items-center text-text-secondary hover:bg-surface-2">
                    <Info size={16} />
                  </button>
                  <button className="w-9 h-9 rounded-lg grid place-items-center text-text-secondary hover:bg-surface-2">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>

              {/* Messages area */}
              <div
                className="flex-1 overflow-y-auto p-5 space-y-3"
                style={{
                  background:
                    "radial-gradient(ellipse at top, rgba(168,85,247,0.04), transparent 60%), linear-gradient(180deg, var(--color-bg-subtle), var(--color-surface))",
                }}
              >
                {MOCK_CHAT.map((c, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex items-end gap-2",
                      c.from === "me" ? "justify-end" : "justify-start"
                    )}
                  >
                    {c.from === "them" && (
                      <Avatar name={activeMsg.name} size="sm" />
                    )}
                    <div
                      className={cn(
                        "max-w-[70%] px-4 py-2.5 rounded-2xl text-md leading-snug shadow-sm",
                        c.from === "me"
                          ? "rounded-br-sm text-white"
                          : "rounded-bl-sm bg-surface text-text border border-border"
                      )}
                      style={
                        c.from === "me"
                          ? {
                              background:
                                "linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)",
                              boxShadow:
                                "0 4px 12px -2px rgba(168,85,247,0.4)",
                            }
                          : undefined
                      }
                    >
                      {c.text}
                      <div
                        className={cn(
                          "text-[10px] mt-1 opacity-70",
                          c.from === "me" ? "text-white/80" : "text-text-muted"
                        )}
                      >
                        {c.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Composer */}
              <div className="p-3 border-t border-border bg-surface">
                <div className="flex items-end gap-2">
                  <button className="w-9 h-9 rounded-lg grid place-items-center text-text-muted hover:bg-surface-2">
                    <Paperclip size={16} />
                  </button>
                  <button className="w-9 h-9 rounded-lg grid place-items-center text-text-muted hover:bg-surface-2">
                    <ImageIcon size={16} />
                  </button>
                  <div className="flex-1 relative">
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Nhập tin nhắn..."
                      className="w-full h-10 pl-4 pr-10 bg-bg-subtle rounded-full text-md text-text placeholder:text-text-muted focus:outline-none focus:bg-surface focus:shadow-sm"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full grid place-items-center text-text-muted hover:text-text">
                      <Smile size={14} />
                    </button>
                  </div>
                  <button
                    disabled={!draft.trim()}
                    className="w-10 h-10 rounded-lg grid place-items-center text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background:
                        "linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)",
                      boxShadow: "0 4px 12px -2px rgba(168,85,247,0.4)",
                    }}
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <div className="grid place-items-center text-text-muted">
              Chọn một cuộc trò chuyện
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

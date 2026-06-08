"use client";

import { useState } from "react";
import { Image as ImageIcon, Users, MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { CURRENT_USER } from "@/lib/mock-data";

export function PostComposer() {
  const [text, setText] = useState("");
  const firstName = CURRENT_USER.name.split(" ").slice(-1)[0];

  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm p-5">
      <div className="flex items-center gap-3">
        <Avatar name={CURRENT_USER.name} size="lg" online />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`${firstName} ơi, bạn muốn nhập thông tin gì?..`}
          className="flex-1 h-12 px-5 bg-bg-subtle border border-transparent rounded-full text-md text-text placeholder:text-text-muted focus:outline-none focus:border-primary-300 focus:bg-surface focus:shadow-sm transition-all"
        />
      </div>

      <div className="flex items-center justify-between gap-2 mt-4">
        <div className="flex items-center gap-1">
          <button className="flex items-center gap-2 px-3 h-9 rounded-lg text-sm font-semibold text-text-secondary hover:bg-surface-2 transition-colors">
            <span
              className="w-7 h-7 rounded-md grid place-items-center text-white"
              style={{
                background:
                  "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
              }}
            >
              <ImageIcon size={14} />
            </span>
            Ảnh / Video
          </button>
          <button className="flex items-center gap-2 px-3 h-9 rounded-lg text-sm font-semibold text-text-secondary hover:bg-surface-2 transition-colors">
            <span
              className="w-7 h-7 rounded-md grid place-items-center text-white"
              style={{
                background:
                  "linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)",
              }}
            >
              <Users size={14} />
            </span>
            Với ai
          </button>
          <button
            className="w-9 h-9 rounded-lg grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text transition-colors"
            aria-label="Tùy chọn khác"
          >
            <MoreHorizontal size={16} />
          </button>
        </div>

        <button
          disabled={!text.trim()}
          className="px-6 h-10 rounded-lg text-sm font-bold uppercase tracking-wider text-white shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          style={{
            background:
              "linear-gradient(135deg, #FB923C 0%, #F97316 50%, #C2410C 100%)",
            boxShadow: "0 4px 12px -2px rgba(249, 115, 22, 0.4)",
          }}
        >
          Đăng
        </button>
      </div>
    </div>
  );
}

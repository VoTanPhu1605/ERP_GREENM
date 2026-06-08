"use client";

import { useState, useEffect, useMemo } from "react";
import {
  X,
  Search,
  UserSquare2,
  Target,
  FileText,
  Building2,
  CheckSquare,
  CornerDownLeft,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  CUSTOMERS,
  LEADS,
  QUOTATIONS,
  TASKS,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface SearchResult {
  id: string;
  type: "customer" | "lead" | "quotation" | "task" | "project";
  title: string;
  subtitle: string;
  href: string;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  // Cmd+K hotkey
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      window.addEventListener("keydown", handler);
      return () => window.removeEventListener("keydown", handler);
    }
  }, [open, onClose]);

  // Reset query khi đóng
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.toLowerCase().trim();
    const all: SearchResult[] = [];

    CUSTOMERS.forEach((c) =>
      all.push({
        id: `c-${c.id}`,
        type: "customer",
        title: c.name,
        subtitle: `${c.code} · ${c.contactPerson} · ${formatVND(c.totalRevenue)}`,
        href: `/kinh-doanh/customers`,
      })
    );
    LEADS.forEach((l) =>
      all.push({
        id: `l-${l.id}`,
        type: "lead",
        title: l.customerName,
        subtitle: `${l.code} · ${l.assignee} · ${formatVND(l.estimatedValue)}`,
        href: `/kinh-doanh/leads`,
      })
    );
    QUOTATIONS.forEach((q) =>
      all.push({
        id: `q-${q.id}`,
        type: "quotation",
        title: q.customerName,
        subtitle: `${q.code} · ${q.createdBy} · ${formatVND(q.totalAmount)}`,
        href: `/kinh-doanh/quotations`,
      })
    );
    TASKS.slice(0, 10).forEach((t) =>
      all.push({
        id: `t-${t.id}`,
        type: "task",
        title: t.title,
        subtitle: `${t.assignee} · ${t.dueDate}${t.dueTime ? " " + t.dueTime : ""}`,
        href: `/kinh-doanh/tasks`,
      })
    );

    if (!q) return all.slice(0, 8);
    return all
      .filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query]);

  if (!open) return null;

  const groupedResults = {
    customer: results.filter((r) => r.type === "customer"),
    lead: results.filter((r) => r.type === "lead"),
    quotation: results.filter((r) => r.type === "quotation"),
    task: results.filter((r) => r.type === "task"),
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-start pt-[10vh] p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gradient border top */}
        <span
          aria-hidden
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(34,197,94,0.6), rgba(252,211,77,0.4), transparent)",
          }}
        />

        {/* Search input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <Search size={20} className="text-primary-600" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm khách hàng, cơ hội, báo giá, việc cần làm..."
            className="flex-1 bg-transparent text-md text-text placeholder:text-text-muted focus:outline-none"
          />
          <kbd className="text-[10px] font-mono text-text-muted bg-surface-2 border border-border px-1.5 py-0.5 rounded">
            Esc
          </kbd>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
          >
            <X size={16} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="text-center py-12 text-sm text-text-muted">
              <Search size={32} className="mx-auto mb-2 opacity-30" />
              Không tìm thấy "{query}"
            </div>
          ) : (
            <>
              {groupedResults.customer.length > 0 && (
                <ResultGroup
                  label="Khách hàng"
                  icon={UserSquare2}
                  items={groupedResults.customer}
                  color="#16A34A"
                  onSelect={onClose}
                />
              )}
              {groupedResults.lead.length > 0 && (
                <ResultGroup
                  label="Cơ hội"
                  icon={Target}
                  items={groupedResults.lead}
                  color="#0EA5E9"
                  onSelect={onClose}
                />
              )}
              {groupedResults.quotation.length > 0 && (
                <ResultGroup
                  label="Báo giá"
                  icon={FileText}
                  items={groupedResults.quotation}
                  color="#F59E0B"
                  onSelect={onClose}
                />
              )}
              {groupedResults.task.length > 0 && (
                <ResultGroup
                  label="Việc cần làm"
                  icon={CheckSquare}
                  items={groupedResults.task}
                  color="#A855F7"
                  onSelect={onClose}
                />
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-border bg-bg-subtle text-[11px] text-text-muted">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="font-mono bg-surface-2 border border-border px-1 rounded">
                ↑↓
              </kbd>
              điều hướng
            </span>
            <span className="flex items-center gap-1">
              <kbd className="font-mono bg-surface-2 border border-border px-1 rounded">
                <CornerDownLeft size={9} className="inline" />
              </kbd>
              chọn
            </span>
          </div>
          <span>{results.length} kết quả</span>
        </div>
      </div>
    </div>
  );
}

function ResultGroup({
  label,
  icon: Icon,
  items,
  color,
  onSelect,
}: {
  label: string;
  icon: any;
  items: SearchResult[];
  color: string;
  onSelect: () => void;
}) {
  return (
    <div className="mb-2">
      <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
        {label}
      </div>
      {items.map((r) => (
        <Link
          key={r.id}
          href={r.href}
          onClick={onSelect}
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-2 transition-colors group"
        >
          <div
            className="w-8 h-8 rounded grid place-items-center text-white flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}CC)`,
              boxShadow: `0 2px 6px -1px ${color}40`,
            }}
          >
            <Icon size={14} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-md font-medium text-text truncate">
              {r.title}
            </div>
            <div className="text-xs text-text-muted truncate">{r.subtitle}</div>
          </div>
          <CornerDownLeft
            size={14}
            className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
          />
        </Link>
      ))}
    </div>
  );
}

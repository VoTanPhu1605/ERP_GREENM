"use client";

import Link from "next/link";
import {
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  Database,
} from "lucide-react";
import { FASTWORK_ACCOUNT, FASTWORK_KPIS } from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";

export function FastWorkSyncBanner() {
  const lastSyncMin = Math.round(
    (Date.now() - new Date(FASTWORK_ACCOUNT.lastSyncAt).getTime()) / 60000
  );

  return (
    <div className="mb-6 rounded-xl border border-info/25 overflow-hidden">
      <div
        className="relative p-4"
        style={{
          background:
            "linear-gradient(135deg, rgba(14,165,233,0.06), rgba(14,165,233,0.02))",
        }}
      >
        <span
          aria-hidden
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-20"
          style={{ background: "#0EA5E9" }}
        />

        <div className="relative flex items-center gap-4 flex-wrap">
          {/* FastWork logo */}
          <div
            className="w-12 h-12 rounded-xl grid place-items-center text-white flex-shrink-0 shadow-md"
            style={{
              background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
              fontWeight: 900,
              fontSize: 13,
              letterSpacing: "-0.5px",
            }}
          >
            FW
          </div>

          <div className="flex-1 min-w-[260px]">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-sm font-bold text-text">
                FastWork → Greenmark ERP
              </span>
              {FASTWORK_ACCOUNT.status === "connected" ? (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-success-bg text-success">
                  <CheckCircle2 size={10} strokeWidth={2.5} />
                  Đang đồng bộ
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-danger-bg text-danger">
                  <AlertCircle size={10} strokeWidth={2.5} />
                  Lỗi kết nối
                </span>
              )}
              {FASTWORK_KPIS.openConflicts > 0 && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-warning-bg text-warning animate-pulse">
                  ⚠ {FASTWORK_KPIS.openConflicts} xung đột dữ liệu
                </span>
              )}
            </div>
            <p className="text-xs text-text-secondary leading-snug">
              Dữ liệu chấm công + chấm vân tay được đổ tự động từ FastWork mỗi{" "}
              <span className="font-bold text-text">
                {FASTWORK_ACCOUNT.syncIntervalMin} phút
              </span>{" "}
              · Sync gần nhất:{" "}
              <span className="font-bold text-text">{lastSyncMin}p trước</span>{" "}
              ({FASTWORK_KPIS.recordsSyncedToday} bản ghi hôm nay)
            </p>
          </div>

          {/* Migration progress */}
          <div className="min-w-[200px]">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1">
              <span className="flex items-center gap-1">
                <Database size={11} />
                Migration
              </span>
              <span className="num font-bold text-text">
                {FASTWORK_KPIS.migrationProgress}%
              </span>
            </div>
            <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${FASTWORK_KPIS.migrationProgress}%`,
                  background: "linear-gradient(90deg, #0EA5E9, #1E40AF)",
                }}
              />
            </div>
            <div className="text-[10px] text-text-muted mt-1">
              {FASTWORK_ACCOUNT.totalRecordsMigrated.toLocaleString("vi-VN")} /{" "}
              {FASTWORK_ACCOUNT.totalRecordsInFastWork.toLocaleString("vi-VN")}{" "}
              records · còn {FASTWORK_KPIS.daysRemaining} ngày
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-bold text-info bg-info-bg hover:bg-info-bg/70"
              title="Sync ngay"
            >
              <RefreshCw size={12} />
              Sync
            </button>
            <Link
              href="/hr/integrations"
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-bold text-white"
              style={{ background: "linear-gradient(135deg, #0EA5E9, #1E40AF)" }}
            >
              Quản lý tích hợp
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

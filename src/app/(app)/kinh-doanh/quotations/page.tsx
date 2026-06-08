"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Plus, Download, Filter, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ModuleHero } from "@/components/ui/module-hero";
import { QUOTATIONS, type DocStatus } from "@/lib/mock-data";
import { findModuleByPath } from "@/lib/modules";
import { formatVND, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/kinh-doanh")!;

const STATUS_FILTERS: { id: DocStatus | "all"; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "draft", label: "Nháp" },
  { id: "pending", label: "Chờ duyệt" },
  { id: "approved", label: "Đã duyệt" },
  { id: "rejected", label: "Từ chối" },
];

export default function QuotationsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<DocStatus | "all">("all");

  const filtered = useMemo(() => {
    return QUOTATIONS.filter((q) => {
      if (statusFilter !== "all" && q.status !== statusFilter) return false;
      if (
        search &&
        !q.customerName.toLowerCase().includes(search.toLowerCase()) &&
        !q.code.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      return true;
    });
  }, [search, statusFilter]);

  const totalPending = QUOTATIONS.filter((q) => q.status === "pending").reduce(
    (s, q) => s + q.totalAmount,
    0
  );
  const totalApproved = QUOTATIONS.filter((q) => q.status === "approved").reduce(
    (s, q) => s + q.totalAmount,
    0
  );

  return (
    <div>
      <ModuleHero
        title="Báo giá"
        description="Lập và theo dõi báo giá khách hàng — chuyển sang hợp đồng khi được duyệt. Theo dõi tỷ lệ trúng và tổng giá trị chờ duyệt."
        icon={FileText}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <>
            <Button variant="secondary">
              <Download size={16} />
              Xuất Excel
            </Button>
            <Link href="/kinh-doanh/quotations/new">
              <Button>
                <Plus size={16} />
                Tạo báo giá
              </Button>
            </Link>
          </>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-surface border border-border rounded-lg p-4 shadow-sm">
          <div className="text-xs uppercase font-medium tracking-wider text-text-muted mb-1">
            Tổng số báo giá
          </div>
          <div className="num text-xl font-semibold text-text">
            {QUOTATIONS.length}
          </div>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4 shadow-sm">
          <div className="text-xs uppercase font-medium tracking-wider text-text-muted mb-1">
            Chờ duyệt
          </div>
          <div className="num text-xl font-semibold text-warning">
            {QUOTATIONS.filter((q) => q.status === "pending").length}
          </div>
          <div className="text-xs text-text-muted mt-0.5">
            {formatVND(totalPending)}
          </div>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4 shadow-sm">
          <div className="text-xs uppercase font-medium tracking-wider text-text-muted mb-1">
            Đã duyệt T4
          </div>
          <div className="num text-xl font-semibold text-success">
            {QUOTATIONS.filter((q) => q.status === "approved").length}
          </div>
          <div className="text-xs text-text-muted mt-0.5">
            {formatVND(totalApproved)}
          </div>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4 shadow-sm">
          <div className="text-xs uppercase font-medium tracking-wider text-text-muted mb-1">
            Tỷ lệ trúng
          </div>
          <div className="num text-xl font-semibold text-primary-700">
            {QUOTATIONS.length > 0
              ? `${Math.round(
                  (QUOTATIONS.filter((q) => q.status === "approved").length /
                    QUOTATIONS.length) *
                    100
                )}%`
              : "—"}
          </div>
        </div>
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 mb-4 border-b border-border">
        {STATUS_FILTERS.map((s) => {
          const count =
            s.id === "all"
              ? QUOTATIONS.length
              : QUOTATIONS.filter((q) => q.status === s.id).length;
          return (
            <button
              key={s.id}
              onClick={() => setStatusFilter(s.id)}
              className={cn(
                "px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px",
                statusFilter === s.id
                  ? "border-primary-600 text-primary-700"
                  : "border-transparent text-text-secondary hover:text-text"
              )}
            >
              {s.label}
              <span className="ml-2 text-xs text-text-muted">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <Card className="mb-4">
        <div className="flex gap-3 p-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
              size={16}
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo mã, tên khách hàng..."
              className="pl-9"
            />
          </div>
          <Button variant="ghost" size="md">
            <Filter size={16} />
            Lọc nâng cao
          </Button>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <Table>
          <Thead>
            <Tr>
              <Th>Mã báo giá</Th>
              <Th>Khách hàng</Th>
              <Th className="text-right">Tổng tiền</Th>
              <Th>Trạng thái</Th>
              <Th>Hiệu lực đến</Th>
              <Th>Người tạo</Th>
              <Th>Ngày tạo</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filtered.length === 0 ? (
              <Tr>
                <Td colSpan={7} className="text-center text-text-muted py-12">
                  Không có báo giá nào khớp bộ lọc.
                </Td>
              </Tr>
            ) : (
              filtered.map((q) => (
                <Tr key={q.id} className="cursor-pointer">
                  <Td className="mono font-medium text-text">{q.code}</Td>
                  <Td className="font-medium">{q.customerName}</Td>
                  <Td className="num text-right font-semibold">
                    {formatVND(q.totalAmount)}
                  </Td>
                  <Td>
                    <StatusBadge status={q.status} />
                  </Td>
                  <Td className="text-text-secondary">{formatDate(q.validUntil)}</Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Avatar name={q.createdBy} size="sm" />
                      <span className="text-sm text-text-secondary">{q.createdBy}</span>
                    </div>
                  </Td>
                  <Td className="text-text-secondary">{formatDate(q.createdAt)}</Td>
                </Tr>
              ))
            )}
          </Tbody>
        </Table>
      </Card>
    </div>
  );
}

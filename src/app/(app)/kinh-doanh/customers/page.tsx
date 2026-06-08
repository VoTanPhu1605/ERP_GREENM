"use client";

import { useState, useMemo } from "react";
import { Search, Plus, Filter, Download, Phone, UserSquare2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ModuleHero } from "@/components/ui/module-hero";
import { CUSTOMERS, type Customer } from "@/lib/mock-data";
import { findModuleByPath } from "@/lib/modules";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/kinh-doanh")!;

const TYPE_LABEL: Record<Customer["type"], string> = {
  corporate: "Doanh nghiệp",
  individual: "Cá nhân",
  investor: "Chủ đầu tư",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const [filterType, setFilterType] = useState<"all" | Customer["type"]>("all");

  const filtered = useMemo(() => {
    return CUSTOMERS.filter((c) => {
      if (filterStatus !== "all" && c.status !== filterStatus) return false;
      if (filterType !== "all" && c.type !== filterType) return false;
      if (
        search &&
        !c.name.toLowerCase().includes(search.toLowerCase()) &&
        !c.code.toLowerCase().includes(search.toLowerCase()) &&
        !c.contactPerson.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [search, filterStatus, filterType]);

  const totalRevenue = filtered.reduce((s, c) => s + c.totalRevenue, 0);

  return (
    <div>
      <ModuleHero
        title="Khách hàng"
        description="Quản lý danh sách khách hàng, chủ đầu tư và đối tác kinh doanh — phân loại, theo dõi doanh thu lifetime, cập nhật liên hệ."
        icon={UserSquare2}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <>
            <Button variant="secondary">
              <Download size={16} />
              Xuất Excel
            </Button>
            <Button>
              <Plus size={16} />
              Khách hàng mới
            </Button>
          </>
        }
      />

      {/* Summary mini cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SummaryCard label="Tổng khách hàng" value={CUSTOMERS.length.toString()} />
        <SummaryCard
          label="Đang hoạt động"
          value={CUSTOMERS.filter((c) => c.status === "active").length.toString()}
          accent="success"
        />
        <SummaryCard
          label="Chủ đầu tư"
          value={CUSTOMERS.filter((c) => c.type === "investor").length.toString()}
          accent="info"
        />
        <SummaryCard
          label="Tổng doanh thu (lifetime)"
          value={`${(totalRevenue / 1_000_000_000).toFixed(1)} tỷ ₫`}
          accent="primary"
        />
      </div>

      {/* Filters */}
      <Card className="mb-4">
        <div className="flex flex-col md:flex-row gap-3 p-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
              size={16}
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên KH, mã, người liên hệ..."
              className="pl-9"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
            className="h-9 px-3 bg-surface border border-border-strong rounded text-md text-text focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
          >
            <option value="all">Mọi trạng thái</option>
            <option value="active">Đang hoạt động</option>
            <option value="inactive">Không hoạt động</option>
          </select>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as typeof filterType)}
            className="h-9 px-3 bg-surface border border-border-strong rounded text-md text-text focus:outline-none focus:border-primary-600 focus:shadow-ring-primary"
          >
            <option value="all">Mọi loại</option>
            <option value="corporate">Doanh nghiệp</option>
            <option value="investor">Chủ đầu tư</option>
            <option value="individual">Cá nhân</option>
          </select>
          <Button variant="ghost" size="md" className="md:flex-shrink-0">
            <Filter size={16} />
            Bộ lọc nâng cao
          </Button>
        </div>
      </Card>

      {/* Result count */}
      <div className="text-sm text-text-muted mb-3">
        Tìm thấy <strong className="text-text">{filtered.length}</strong> khách hàng
        {search && ` khớp "${search}"`}
      </div>

      {/* Table */}
      <Card>
        <Table>
          <Thead>
            <Tr>
              <Th className="w-[140px]">Mã KH</Th>
              <Th>Khách hàng</Th>
              <Th>Liên hệ</Th>
              <Th>Loại</Th>
              <Th className="text-right">Doanh thu</Th>
              <Th className="text-right">Đơn mở</Th>
              <Th>Phụ trách</Th>
              <Th>Trạng thái</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filtered.length === 0 ? (
              <Tr>
                <Td colSpan={8} className="text-center text-text-muted py-12">
                  Không có khách hàng nào khớp bộ lọc.
                </Td>
              </Tr>
            ) : (
              filtered.map((c) => (
                <Tr key={c.id} className="cursor-pointer">
                  <Td className="mono text-text-secondary">{c.code}</Td>
                  <Td>
                    <div className="font-semibold text-text">{c.name}</div>
                    <div className="text-xs text-text-muted">MST: {c.taxCode}</div>
                  </Td>
                  <Td>
                    <div className="text-sm font-medium text-text">{c.contactPerson}</div>
                    <div className="flex items-center gap-2 text-xs text-text-muted mt-0.5">
                      <Phone size={11} />
                      {c.phone}
                    </div>
                  </Td>
                  <Td>
                    <Badge
                      variant={
                        c.type === "investor"
                          ? "primary"
                          : c.type === "corporate"
                          ? "info"
                          : "neutral"
                      }
                      dot={false}
                    >
                      {TYPE_LABEL[c.type]}
                    </Badge>
                  </Td>
                  <Td className="num text-right font-semibold">
                    {formatVND(c.totalRevenue)}
                  </Td>
                  <Td className="num text-right">
                    {c.openOrders > 0 ? (
                      <span className="font-semibold text-primary-700">
                        {c.openOrders}
                      </span>
                    ) : (
                      <span className="text-text-muted">—</span>
                    )}
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Avatar name={c.assignee} size="sm" />
                      <span className="text-sm text-text-secondary">{c.assignee}</span>
                    </div>
                  </Td>
                  <Td>
                    <Badge
                      variant={c.status === "active" ? "success" : "neutral"}
                    >
                      {c.status === "active" ? "Hoạt động" : "Không hoạt động"}
                    </Badge>
                  </Td>
                </Tr>
              ))
            )}
          </Tbody>
        </Table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-border text-sm">
          <span className="text-text-muted">
            Hiển thị <strong className="text-text">{filtered.length}</strong> /{" "}
            {CUSTOMERS.length} khách hàng
          </span>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" disabled>
              Trước
            </Button>
            <span className="text-text-muted">Trang 1 / 1</span>
            <Button variant="secondary" size="sm" disabled>
              Sau
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "primary" | "success" | "info";
}) {
  return (
    <div className="bg-surface border border-border rounded-lg p-4 shadow-sm">
      <div className="text-xs uppercase font-medium tracking-wider text-text-muted mb-1">
        {label}
      </div>
      <div
        className={cn(
          "num text-xl font-semibold tracking-tight",
          accent === "primary" && "text-primary-700",
          accent === "success" && "text-success",
          accent === "info" && "text-info",
          !accent && "text-text"
        )}
      >
        {value}
      </div>
    </div>
  );
}

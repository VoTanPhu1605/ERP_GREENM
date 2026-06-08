import { Plus, Calendar, AlertCircle, Target, LayoutList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ModuleHero } from "@/components/ui/module-hero";
import { LEADS, LEAD_STAGES, type Lead } from "@/lib/mock-data";
import { findModuleByPath } from "@/lib/modules";
import { formatVND, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/kinh-doanh")!;

export default function LeadsKanbanPage() {
  return (
    <div>
      <ModuleHero
        title="Pipeline kinh doanh"
        description="Theo dõi cơ hội kinh doanh theo phễu 6 giai đoạn — kéo thả thẻ để chuyển trạng thái, ưu tiên cao hiển thị icon đỏ."
        icon={Target}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <>
            <Button variant="secondary">
              <LayoutList size={16} />
              Xem dạng list
            </Button>
            <Button>
              <Plus size={16} />
              Tạo cơ hội
            </Button>
          </>
        }
      />

      {/* Kanban */}
      <div className="overflow-x-auto -mx-8 px-8 pb-4">
        <div className="flex gap-4 min-w-max">
          {LEAD_STAGES.map((stage) => {
            const stageLeads = LEADS.filter((l) => l.status === stage.id);
            const totalValue = stageLeads.reduce(
              (s, l) => s + l.estimatedValue,
              0
            );
            return (
              <div
                key={stage.id}
                className="w-[300px] flex-shrink-0 bg-bg-subtle rounded-lg border border-border"
              >
                {/* Column header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-sm text-xs font-semibold",
                        stage.color
                      )}
                    >
                      {stage.label}
                    </span>
                    <span className="text-sm font-semibold text-text-muted">
                      ({stageLeads.length})
                    </span>
                  </div>
                  <Button variant="ghost" size="icon" aria-label={`Thêm vào ${stage.label}`}>
                    <Plus size={14} />
                  </Button>
                </div>

                {/* Total value */}
                {totalValue > 0 && (
                  <div className="px-4 py-2 border-b border-border bg-surface text-xs">
                    <span className="text-text-muted">Tổng giá trị: </span>
                    <strong className="num text-text">{formatVND(totalValue)}</strong>
                  </div>
                )}

                {/* Cards */}
                <div className="p-3 flex flex-col gap-2 min-h-[400px]">
                  {stageLeads.length === 0 ? (
                    <div className="text-center text-sm text-text-muted py-8">
                      Chưa có cơ hội
                    </div>
                  ) : (
                    stageLeads.map((lead) => <LeadCard key={lead.id} lead={lead} />)
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function LeadCard({ lead }: { lead: Lead }) {
  const isUrgent = lead.priority === "high";
  return (
    <div
      className="bg-surface border border-border rounded p-3 shadow-sm hover:shadow-md hover:border-primary-300 transition-all duration-200 ease-out-snap cursor-grab active:cursor-grabbing"
      draggable
    >
      {/* Top: priority + code */}
      <div className="flex items-center justify-between mb-2">
        <Badge
          variant={
            lead.priority === "high"
              ? "danger"
              : lead.priority === "medium"
              ? "warning"
              : "neutral"
          }
          dot={false}
          className="!h-5 !text-[10px]"
        >
          {lead.priority === "high"
            ? "Ưu tiên cao"
            : lead.priority === "medium"
            ? "Trung bình"
            : "Thấp"}
        </Badge>
        <span className="mono text-[11px] text-text-muted">{lead.code}</span>
      </div>

      {/* Title */}
      <div className="font-semibold text-md text-text leading-snug mb-2 line-clamp-2">
        {lead.customerName}
      </div>

      {/* Source */}
      <div className="text-xs text-text-muted mb-3">
        Nguồn: {lead.source}
      </div>

      {/* Bottom: assignee + value */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-2 min-w-0">
          <Avatar name={lead.assignee} size="sm" />
          <span className="text-xs text-text-secondary truncate">
            {lead.assignee.split(" ").slice(-1)[0]}
          </span>
        </div>
        <div className="num text-sm font-semibold text-primary-700">
          {(lead.estimatedValue / 1_000_000_000).toFixed(2)} tỷ
        </div>
      </div>

      {/* Due date */}
      <div className="flex items-center gap-1 text-xs text-text-muted mt-2">
        <Calendar size={11} />
        Đóng dự kiến: {formatDate(lead.expectedCloseDate)}
        {isUrgent && (
          <AlertCircle size={11} className="text-danger ml-auto" />
        )}
      </div>
    </div>
  );
}

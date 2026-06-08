"use client";

import { Hammer, Calendar, AlertTriangle, CheckCircle2, MessageSquare } from "lucide-react";
import { ModuleHero } from "@/components/ui/module-hero";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CONSTRUCTION_PROJECTS } from "@/lib/mock-data";

const TODAY_LOGS = [
  {
    id: "log1",
    project: "Vietcombank Bonday — VRV trung tâm",
    code: "PR/26/04/0042",
    pm: "Đặng Quốc Hùng",
    time: "15:30",
    type: "milestone",
    title: "Hoàn thành lắp đặt dàn nóng tầng 12",
    description: "8 dàn nóng VRV X8 đã cố định xong. Bắt đầu chạy ống đồng tuần sau.",
    progressDelta: 5,
  },
  {
    id: "log2",
    project: "92 CMT8 — On Plaza",
    code: "PR/26/03/0040",
    pm: "Nguyễn Văn An",
    time: "14:15",
    type: "tc",
    title: "Chạy thử hệ thống chiller — đạt 100% công suất",
    description:
      "Test load đầy đủ trong 4h. Nhiệt độ cấp 7°C, hồi 12°C, đạt thông số CĐT.",
    progressDelta: 8,
  },
  {
    id: "log3",
    project: "Eximrs Tower — Hệ thống chiller",
    code: "PR/26/03/0041",
    pm: "Hoàng Minh Đức",
    time: "11:00",
    type: "issue",
    title: "Chậm vật tư ống đồng phi 22",
    description:
      "NCC An Khang báo trễ 5 ngày do hết hàng. Đã liên hệ NCC dự phòng.",
    progressDelta: 0,
  },
  {
    id: "log4",
    project: "ILD Coffee — Chi nhánh Q.7",
    code: "PR/26/02/0039",
    pm: "Trương Văn Long",
    time: "09:45",
    type: "milestone",
    title: "Bàn giao mặt bằng cho khách hàng vận hành thử",
    description: "Cafe đã bắt đầu chạy thử kinh doanh sáng nay. Khách hài lòng.",
    progressDelta: 10,
  },
];

const TYPE_CONFIG: Record<
  string,
  { color: string; bg: string; icon: typeof CheckCircle2; label: string }
> = {
  milestone: {
    color: "#16A34A",
    bg: "bg-success-bg",
    icon: CheckCircle2,
    label: "Mốc hoàn thành",
  },
  tc: {
    color: "#0EA5E9",
    bg: "bg-info-bg",
    icon: Hammer,
    label: "Test & Commissioning",
  },
  issue: {
    color: "#DC2626",
    bg: "bg-danger-bg",
    icon: AlertTriangle,
    label: "Sự cố / Chậm tiến độ",
  },
};

export default function ProgressPage() {
  const active = CONSTRUCTION_PROJECTS.filter(
    (p) => p.status === "construction" || p.status === "tc"
  );

  return (
    <div>
      <ModuleHero
        title="Tiến độ thi công"
        description="Cập nhật hằng ngày từ công trường — milestone, T&C, sự cố. Theo dõi realtime tất cả dự án đang chạy."
        icon={Hammer}
        gradient={{ from: "#22C55E", to: "#15803D" }}
        tint="#16A34A"
        actions={
          <Button>
            <Hammer size={16} />
            Cập nhật tiến độ
          </Button>
        }
      />

      {/* ============ Active projects with mini progress ============ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {active.map((p) => (
          <Card key={p.id} variant="luxury" className="p-4">
            <div className="text-[10px] mono text-text-muted">{p.code}</div>
            <h3 className="text-sm font-bold text-text leading-tight mt-1 line-clamp-2">
              {p.name}
            </h3>
            <div className="text-[11px] text-text-muted mt-1">
              👤 {p.pm}
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-text-secondary">Tiến độ</span>
                <span className="num font-bold text-primary-700">
                  {p.progress}%
                </span>
              </div>
              <div className="h-2 bg-surface-3 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${p.progress}%`,
                    background:
                      p.progress >= 80
                        ? "linear-gradient(90deg, #22C55E, #15803D)"
                        : "linear-gradient(90deg, #FB923C, #F97316)",
                  }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* ============ Today's activity timeline ============ */}
      <Card variant="luxury">
        <CardHeader>
          <div>
            <CardTitle>Cập nhật hôm nay</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              {TODAY_LOGS.length} hoạt động · Sắp xếp theo thời gian gần nhất
            </p>
          </div>
          <Button variant="ghost" size="sm">
            <Calendar size={14} />
            Lịch sử đầy đủ
          </Button>
        </CardHeader>

        <div className="divide-y divide-border">
          {TODAY_LOGS.map((log) => {
            const cfg = TYPE_CONFIG[log.type];
            const Icon = cfg.icon;
            return (
              <div
                key={log.id}
                className="px-5 py-4 hover:bg-surface-2/50 transition-colors group"
              >
                <div className="flex items-start gap-4">
                  {/* Time + Icon */}
                  <div className="flex flex-col items-center flex-shrink-0 pt-0.5 w-16">
                    <span className="num text-md font-bold text-text">
                      {log.time}
                    </span>
                  </div>

                  <div className="relative flex-shrink-0 mt-0.5">
                    <div
                      aria-hidden
                      className="absolute inset-0 rounded-full blur-sm opacity-40"
                      style={{ background: cfg.color }}
                    />
                    <div
                      className="relative w-10 h-10 rounded-full grid place-items-center text-white"
                      style={{
                        background: `linear-gradient(135deg, ${cfg.color}, ${cfg.color}CC)`,
                        boxShadow: `0 4px 10px -2px ${cfg.color}50`,
                      }}
                    >
                      <Icon size={16} strokeWidth={2.2} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          background: `${cfg.color}15`,
                          color: cfg.color,
                        }}
                      >
                        {cfg.label}
                      </span>
                      <span className="mono text-[11px] text-text-muted">
                        {log.code}
                      </span>
                      {log.progressDelta > 0 && (
                        <span className="text-[10px] font-bold text-success bg-success-bg px-1.5 py-0.5 rounded">
                          ▲ +{log.progressDelta}% tiến độ
                        </span>
                      )}
                    </div>
                    <h4 className="text-md font-bold text-text leading-snug mb-1">
                      {log.title}
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {log.description}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1.5">
                        <Avatar name={log.pm} size="sm" />
                        <span className="text-xs text-text-muted">
                          {log.pm}
                        </span>
                      </div>
                      <span className="text-xs text-text-muted">·</span>
                      <span className="text-xs text-text-muted truncate flex-1">
                        {log.project}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <MessageSquare size={12} />
                        Bình luận
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

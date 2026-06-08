"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import {
  MapPin,
  Settings,
  Scan,
  Wifi,
  Plus,
  Search,
  Building2,
  Users,
  Clock,
  Camera,
  Smartphone,
  ChevronRight,
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Eye,
  Edit,
  Map as MapIcon,
  ListChecks,
  ShieldCheck,
  Radio,
  Power,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ATTENDANCE_LOCATIONS,
  ATTENDANCE_LOCATION_GROUPS,
  ATTENDANCE_SHIFTS,
  MOBILE_CHECK_EVENTS,
  ATT_CONFIG_KPIS,
  type AttendanceLocation,
  type MobileCheckResult,
} from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

type Tab = "locations" | "rules" | "faceid" | "devices";

const RESULT_CONFIG: Record<
  MobileCheckResult,
  { label: string; color: string; icon: LucideIcon }
> = {
  ok: { label: "Hợp lệ", color: "#16A34A", icon: CheckCircle2 },
  late: { label: "Muộn (OK)", color: "#F59E0B", icon: Clock },
  "very-late": { label: "Rất muộn", color: "#DC2626", icon: Clock },
  "far-distance": { label: "Vượt khoảng cách", color: "#DC2626", icon: AlertTriangle },
  "wrong-face": { label: "FaceID sai", color: "#DC2626", icon: XCircle },
  "wrong-network": { label: "Sai Wifi/IP", color: "#F59E0B", icon: Wifi },
  pending: { label: "Chờ duyệt", color: "#0EA5E9", icon: AlertTriangle },
};

export default function AttendanceConfigPage() {
  const [tab, setTab] = useState<Tab>("locations");

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Quy định chấm công
          </h1>
          <p className="text-md text-text-muted mt-1">
            Cấu hình địa điểm + bán kính GPS + rules FaceID/Wifi/IP cho từng nơi làm việc · Áp dụng cho app mobile
          </p>
        </div>
        <Link
          href="/hr/attendance/config/new"
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded text-md font-medium text-white shadow-sm"
          style={{
            background: "linear-gradient(135deg, #22C55E, #16A34A 50%, #15803D)",
          }}
        >
          <Plus size={16} />
          Thêm địa điểm
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Kpi
          icon={MapPin}
          label="Địa điểm chấm công"
          value={`${ATT_CONFIG_KPIS.activeLocations}/${ATT_CONFIG_KPIS.totalLocations}`}
          hint={`${ATT_CONFIG_KPIS.draftLocations} nháp`}
          color="#16A34A"
        />
        <Kpi
          icon={Users}
          label="NV được phân"
          value={ATT_CONFIG_KPIS.totalAssigned.toString()}
          hint="người · mọi địa điểm"
          color="#0EA5E9"
        />
        <Kpi
          icon={Activity}
          label="Chấm hôm nay"
          value={ATT_CONFIG_KPIS.checkInsToday.toString()}
          hint={`${ATT_CONFIG_KPIS.checkIns30d} lượt / 30d`}
          color="#A855F7"
        />
        <Kpi
          icon={AlertTriangle}
          label="Cần duyệt"
          value={ATT_CONFIG_KPIS.pendingApprovals.toString()}
          hint="ngoài khoảng cách / FaceID sai"
          color="#DC2626"
          alert={ATT_CONFIG_KPIS.pendingApprovals > 0}
        />
      </div>

      {/* Tabs */}
      <div className="mb-6 inline-flex items-center gap-1 p-1 bg-surface-2 rounded-xl border border-border overflow-x-auto">
        <TabButton icon={MapPin} label="Địa điểm chấm công" active={tab === "locations"} onClick={() => setTab("locations")} color="#16A34A" />
        <TabButton icon={Settings} label="Quy định chấm công" active={tab === "rules"} onClick={() => setTab("rules")} color="#0EA5E9" />
        <TabButton icon={Scan} label="FaceID" active={tab === "faceid"} onClick={() => setTab("faceid")} color="#A855F7" />
        <TabButton icon={Smartphone} label="Máy chấm công" active={tab === "devices"} onClick={() => setTab("devices")} color="#F59E0B" />
      </div>

      {tab === "locations" && <LocationsTab />}
      {tab === "rules" && <RulesTab />}
      {tab === "faceid" && <FaceIdTab />}
      {tab === "devices" && <DevicesTab />}
    </div>
  );
}

// ============ LOCATIONS TAB ============
function LocationsTab() {
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [view, setView] = useState<"grid" | "map">("grid");

  const filtered = useMemo(() => {
    return ATTENDANCE_LOCATIONS.filter((l) => {
      if (groupFilter !== "all" && l.groupId !== groupFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          l.name.toLowerCase().includes(q) ||
          l.code.toLowerCase().includes(q) ||
          l.address.toLowerCase().includes(q) ||
          l.responsiblePerson.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, groupFilter]);

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <Card variant="luxury">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Tìm địa điểm, mã, địa chỉ, người phụ trách..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill active={groupFilter === "all"} onClick={() => setGroupFilter("all")} label="Tất cả" />
            {ATTENDANCE_LOCATION_GROUPS.map((g) => (
              <FilterPill
                key={g.id}
                active={groupFilter === g.id}
                onClick={() => setGroupFilter(g.id)}
                label={g.name}
                color={g.color}
              />
            ))}
          </div>

          <div className="inline-flex items-center bg-surface-2 rounded-lg border border-border p-0.5">
            <button
              onClick={() => setView("grid")}
              className={cn(
                "h-8 px-2 rounded grid place-items-center text-xs font-bold transition-colors",
                view === "grid" ? "bg-surface shadow-sm text-primary-700" : "text-text-muted"
              )}
            >
              <ListChecks size={13} />
            </button>
            <button
              onClick={() => setView("map")}
              className={cn(
                "h-8 px-2 rounded grid place-items-center text-xs font-bold transition-colors",
                view === "map" ? "bg-surface shadow-sm text-primary-700" : "text-text-muted"
              )}
            >
              <MapIcon size={13} />
            </button>
          </div>
        </div>
      </Card>

      {view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((l) => (
            <LocationCard key={l.id} location={l} />
          ))}
        </div>
      ) : (
        <MapView locations={filtered} />
      )}

      {/* Live mobile check-in feed */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Smartphone size={17} className="text-info" />
            <CardTitle>Chấm công mobile realtime</CardTitle>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-success-bg text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              LIVE
            </span>
          </div>
          <span className="text-sm text-text-muted">
            {MOBILE_CHECK_EVENTS.length} lượt · {ATT_CONFIG_KPIS.flaggedToday} cần xem
          </span>
        </CardHeader>
        <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
          {MOBILE_CHECK_EVENTS.map((e) => (
            <CheckEventRow key={e.id} event={e} />
          ))}
        </div>
      </Card>
    </div>
  );
}

function LocationCard({ location: l }: { location: AttendanceLocation }) {
  const group = ATTENDANCE_LOCATION_GROUPS.find((g) => g.id === l.groupId);
  const color = group?.color ?? "#94A3B8";
  const isActive = l.status === "active";

  return (
    <Link
      href={`/hr/attendance/config/new?id=${l.id}`}
      className="block group relative overflow-hidden rounded-xl border border-border bg-surface transition-all hover:-translate-y-1 hover:shadow-luxury"
    >
      {/* Top accent */}
      <div
        className="h-1"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}DD)` }}
      />

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-11 h-11 rounded-xl grid place-items-center text-white flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}CC)`,
              boxShadow: `0 4px 12px -3px ${color}55`,
            }}
          >
            <MapPin size={17} strokeWidth={2.3} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
              <span className="text-[10px] mono font-bold text-text-muted">{l.code}</span>
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold",
                  isActive ? "bg-success-bg text-success" : l.status === "draft" ? "bg-warning-bg text-warning" : "bg-surface-2 text-text-muted"
                )}
              >
                <Power size={9} strokeWidth={2.6} />
                {isActive ? "Hoạt động" : l.status === "draft" ? "Nháp" : "Tắt"}
              </span>
            </div>
            <h3 className="text-md font-bold text-text leading-tight">{l.name}</h3>
            <p className="text-[11px] text-text-muted mt-0.5 line-clamp-1">{l.address}</p>
          </div>
          <ChevronRight size={14} className="text-text-muted flex-shrink-0 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* GPS coords + radius */}
        <div className="rounded-lg p-2.5 bg-bg-subtle border border-border mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] uppercase tracking-wider font-bold text-text-muted">
              GPS · {l.lat.toFixed(4)}, {l.lng.toFixed(4)}
            </span>
            <span
              className="text-[10px] font-bold num"
              style={{ color }}
            >
              ±{l.radiusMeters}m
            </span>
          </div>
          {/* Concentric circles visualization */}
          <div className="relative h-12 grid place-items-center">
            <div className="absolute w-12 h-12 rounded-full border-2 border-dashed" style={{ borderColor: `${color}55` }} />
            <div className="absolute w-8 h-8 rounded-full border-2 border-dashed" style={{ borderColor: `${color}80` }} />
            <div
              className="w-3 h-3 rounded-full shadow-md"
              style={{ background: color, boxShadow: `0 0 12px ${color}` }}
            />
          </div>
        </div>

        {/* Rules badges */}
        <div className="flex items-center gap-1 mb-3 flex-wrap">
          <RuleBadge
            icon={Camera}
            label="Ảnh"
            active={l.inPhoto === "require"}
            color="#0EA5E9"
          />
          <RuleBadge
            icon={Scan}
            label="FaceID"
            active={l.inFaceId !== "off"}
            color="#A855F7"
          />
          <RuleBadge
            icon={Wifi}
            label="Wifi"
            active={l.macWhitelist.length > 0 || l.ipWhitelist.length > 0}
            color="#16A34A"
          />
          <RuleBadge
            icon={Clock}
            label={`±${l.lateToleranceMin}p`}
            active
            color="#F59E0B"
          />
          {l.salaryRate !== 100 && (
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold"
              style={{ background: `${color}15`, color }}
            >
              x{l.salaryRate}%
            </span>
          )}
        </div>

        {/* Stats footer */}
        <div className="pt-3 border-t border-border grid grid-cols-3 gap-2">
          <Stat label="NV" value={l.assignedEmployees} color="#16A34A" />
          <Stat label="Hôm nay" value={l.checkInsToday} color="#0EA5E9" />
          <Stat label="30 ngày" value={l.totalCheckIns30d} color="#A855F7" />
        </div>

        {/* Responsible */}
        <div className="mt-2 text-[10px] text-text-muted">
          PT: <span className="font-bold text-text">{l.responsiblePerson}</span> ·{" "}
          QL: <span className="font-bold text-text">{l.managerName}</span>
        </div>
      </div>
    </Link>
  );
}

function MapView({ locations }: { locations: AttendanceLocation[] }) {
  return (
    <Card variant="luxury" className="overflow-hidden">
      <div className="relative" style={{ height: 500 }}>
        {/* Map placeholder - bản đồ HCM */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #DCFCE7 0%, #E0F2FE 30%, #FEF3C7 60%, #FFEDD5 100%)",
            backgroundImage:
              "radial-gradient(circle at 30% 40%, rgba(34,197,94,0.15) 0px, transparent 50px), radial-gradient(circle at 70% 60%, rgba(14,165,233,0.15) 0px, transparent 80px), radial-gradient(circle at 50% 50%, rgba(255,255,255,0.5) 0px, transparent 200px)",
          }}
        >
          {/* Grid pattern */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Location pins */}
        {locations.slice(0, 8).map((l, i) => {
          // Spread pins across the map area
          const x = 15 + ((i * 17) % 70);
          const y = 18 + ((i * 23) % 60);
          const group = ATTENDANCE_LOCATION_GROUPS.find((g) => g.id === l.groupId);
          const color = group?.color ?? "#94A3B8";
          return (
            <div
              key={l.id}
              className="absolute group cursor-pointer"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {/* Radius circle */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed"
                style={{
                  width: Math.min(l.radiusMeters / 4, 80),
                  height: Math.min(l.radiusMeters / 4, 80),
                  borderColor: `${color}88`,
                  background: `${color}15`,
                }}
              />
              {/* Pin */}
              <div
                className="relative w-9 h-9 -translate-x-1/2 -translate-y-1/2 rounded-full grid place-items-center text-white shadow-lg border-2 border-white"
                style={{
                  background: `linear-gradient(135deg, ${color}, ${color}CC)`,
                  boxShadow: `0 4px 12px ${color}80`,
                }}
              >
                <MapPin size={15} strokeWidth={2.4} fill="currentColor" />
              </div>
              {/* Label tooltip */}
              <div className="absolute -translate-x-1/2 mt-3 px-2 py-1 rounded bg-surface border border-border shadow-sm text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {l.name}
              </div>
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute top-4 left-4 bg-surface/95 backdrop-blur rounded-lg border border-border shadow-md p-3">
          <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1.5">
            Nhóm địa điểm
          </div>
          <div className="space-y-1">
            {ATTENDANCE_LOCATION_GROUPS.map((g) => (
              <div key={g.id} className="flex items-center gap-1.5 text-xs">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: g.color }} />
                <span className="font-semibold">{g.name}</span>
                <span className="text-text-muted">({g.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Demo notice */}
        <div className="absolute bottom-4 right-4 bg-surface/95 backdrop-blur rounded-lg border border-border shadow-md px-3 py-2 text-[10px] text-text-muted">
          📍 Demo map · sẽ tích hợp Google Maps / Mapbox khi deploy
        </div>
      </div>
    </Card>
  );
}

function CheckEventRow({ event: e }: { event: typeof MOBILE_CHECK_EVENTS[0] }) {
  const result = RESULT_CONFIG[e.result];
  const ResultIcon = result.icon;
  return (
    <div className="px-5 py-3 flex items-center gap-3 hover:bg-surface-2/40">
      <div
        className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${result.color}, ${result.color}CC)` }}
      >
        <ResultIcon size={14} strokeWidth={2.4} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-bold text-text">{e.employeeName}</span>
          <span
            className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
            style={{
              background: e.type === "in" ? "rgba(22,163,74,0.10)" : "rgba(245,158,11,0.10)",
              color: e.type === "in" ? "#16A34A" : "#F59E0B",
            }}
          >
            {e.type === "in" ? "VÀO" : "RA"}
          </span>
          <span
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
            style={{ background: `${result.color}15`, color: result.color }}
          >
            {result.label}
          </span>
        </div>
        <div className="text-[11px] text-text-muted mt-0.5 flex items-center gap-2 flex-wrap">
          <span><MapPin size={9} className="inline mr-0.5" />{e.locationName}</span>
          <span>·</span>
          <span className="num">
            {e.distanceFromLocationM}m cách điểm
          </span>
          <span>·</span>
          <span><Smartphone size={9} className="inline mr-0.5" />{e.deviceModel}</span>
        </div>
        {e.note && (
          <div
            className="text-[10px] mt-0.5 italic"
            style={{ color: result.color }}
          >
            {e.note}
          </div>
        )}
      </div>
      <div className="text-right text-[10px] text-text-muted whitespace-nowrap">
        <div className="font-bold text-text num">
          {e.timestamp.split("T")[1].slice(0, 5)}
        </div>
        <div>{formatRelative(e.timestamp)}</div>
      </div>
    </div>
  );
}

// ============ RULES TAB ============
function RulesTab() {
  return (
    <div className="space-y-6">
      <Card variant="luxury">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Settings size={17} className="text-info" />
            <CardTitle>Quy định chấm công toàn công ty</CardTitle>
          </div>
        </CardHeader>
        <div className="p-5 pt-0 space-y-3">
          <RuleSettingRow
            label="Áp dụng GPS bắt buộc"
            description="Tắt sẽ cho phép chấm công không cần GPS — không khuyến nghị"
            enabled
          />
          <RuleSettingRow
            label="Chụp ảnh selfie mỗi lần chấm"
            description="Lưu ảnh + GPS vào audit log"
            enabled
          />
          <RuleSettingRow
            label="FaceID mặc định"
            description="Kiểm tra khuôn mặt với hồ sơ đã đăng ký"
            enabled
          />
          <RuleSettingRow
            label="Chống gian lận (anti-spoofing)"
            description="AI phát hiện ảnh giả, video, mặt nạ 3D"
            enabled
          />
          <RuleSettingRow
            label="Phát hiện thiết bị giả mạo (jailbreak/root)"
            description="Chặn chấm công từ thiết bị đã jailbreak hoặc root"
            enabled
          />
          <RuleSettingRow
            label="Kiểm tra mock GPS"
            description="Phát hiện fake GPS apps (Fake GPS, GPS JoyStick...)"
            enabled
          />
          <RuleSettingRow
            label="Khóa chấm công khi vượt ca làm việc"
            description="Không cho phép chấm vào sau 22h trừ ca đêm"
            enabled={false}
          />
        </div>
      </Card>

      <Card variant="luxury">
        <CardHeader>
          <CardTitle>Tự động duyệt / Yêu cầu duyệt</CardTitle>
        </CardHeader>
        <div className="p-5 pt-0 space-y-3">
          <RuleSettingRow
            label="Chấm công trễ trong tolerance"
            description="≤ thời gian linh động đã setup cho từng địa điểm"
            enabled
            badge="Tự duyệt"
            badgeColor="#16A34A"
          />
          <RuleSettingRow
            label="Chấm công vượt khoảng cách"
            description="Distance > radius — yêu cầu lý do + QL phê duyệt"
            enabled
            badge="Yêu cầu duyệt"
            badgeColor="#F59E0B"
          />
          <RuleSettingRow
            label="FaceID không khớp"
            description="Match score < 80% — chuyển HR review"
            enabled
            badge="Bị từ chối"
            badgeColor="#DC2626"
          />
          <RuleSettingRow
            label="Quên chấm công ra"
            description="Hệ thống tự gửi reminder + tính giờ ra theo ca làm"
            enabled
            badge="Auto"
            badgeColor="#0EA5E9"
          />
        </div>
      </Card>

      <Card variant="luxury">
        <CardHeader>
          <CardTitle>Ca làm việc đang áp dụng</CardTitle>
        </CardHeader>
        <div className="divide-y divide-border">
          {ATTENDANCE_SHIFTS.map((s) => (
            <div key={s.id} className="px-5 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg grid place-items-center bg-info-bg text-info">
                <Clock size={15} strokeWidth={2.3} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-text">{s.name}</div>
                <div className="text-[11px] text-text-muted mt-0.5">
                  Nghỉ giữa ca: {s.breakMinutes}p · {s.startTime}–{s.endTime}
                </div>
              </div>
              <div className="text-right text-xs">
                <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
                  Thời lượng
                </div>
                <div className="font-bold num text-text">
                  {(() => {
                    const [sh, sm] = s.startTime.split(":").map(Number);
                    const [eh, em] = s.endTime.split(":").map(Number);
                    let m = eh * 60 + em - sh * 60 - sm;
                    if (m < 0) m += 24 * 60;
                    return `${(m / 60).toFixed(1)}h`;
                  })()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ============ FACEID TAB ============
function FaceIdTab() {
  return (
    <div className="space-y-6">
      <Card variant="luxury" className="overflow-hidden">
        <div
          className="relative p-5"
          style={{
            background: "linear-gradient(135deg, rgba(168,85,247,0.08), rgba(168,85,247,0.02))",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl grid place-items-center text-white shadow-md"
              style={{ background: "linear-gradient(135deg, #A855F7, #7E22CE)" }}
            >
              <Scan size={20} strokeWidth={2.3} />
            </div>
            <div>
              <h3 className="text-md font-bold text-text">FaceID Engine</h3>
              <p className="text-sm text-text-secondary mt-0.5">
                AI nhận diện khuôn mặt — match score TB{" "}
                <span className="font-bold text-success num">{ATT_CONFIG_KPIS.avgFaceIdMatchRate}%</span>
              </p>
            </div>
            <div className="ml-auto">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-success-bg text-success">
                <CheckCircle2 size={11} />
                Đang chạy
              </span>
            </div>
          </div>
        </div>
      </Card>

      <Card variant="luxury">
        <CardHeader>
          <CardTitle>Cấu hình nhận diện</CardTitle>
        </CardHeader>
        <div className="p-5 pt-0 space-y-3">
          <FaceIdRow
            label="Match threshold"
            description="Ngưỡng % giống nhau để chấp nhận"
            value={
              <select className="h-9 px-3 rounded-lg bg-surface-2 border border-border text-sm font-bold text-text focus:outline-none focus:border-primary-500">
                <option>70% (lỏng)</option>
                <option selected>80% (chuẩn)</option>
                <option>85% (chặt)</option>
                <option>90% (rất chặt)</option>
              </select>
            }
          />
          <FaceIdRow
            label="Liveness detection"
            description="Yêu cầu nháy mắt / cử động đầu"
            value={<Toggle enabled />}
          />
          <FaceIdRow
            label="Anti-spoofing 3D"
            description="Phân biệt mặt thật vs ảnh in / màn hình"
            value={<Toggle enabled />}
          />
          <FaceIdRow
            label="Auto re-enroll"
            description="Tự cập nhật khuôn mặt khi NV thay đổi nhẹ (đeo kính, để râu)"
            value={<Toggle enabled />}
          />
          <FaceIdRow
            label="Engine"
            description="Cơ chế ML xử lý"
            value={
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-info-bg text-info">
                AWS Rekognition + on-device fallback
              </span>
            }
          />
        </div>
      </Card>

      <Card variant="luxury">
        <CardHeader>
          <div>
            <CardTitle>Đăng ký khuôn mặt nhân viên</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Mỗi NV cần đăng ký 3 góc ảnh khi onboard. Hồ sơ mã hóa, không lưu ảnh gốc.
            </p>
          </div>
        </CardHeader>
        <div className="p-5 pt-0 grid grid-cols-2 md:grid-cols-4 gap-3">
          <FaceIdStat label="Đã đăng ký" value="23/25" color="#16A34A" />
          <FaceIdStat label="Cần re-enroll" value="2" color="#F59E0B" />
          <FaceIdStat label="Match rate TB" value={`${ATT_CONFIG_KPIS.avgFaceIdMatchRate}%`} color="#A855F7" />
          <FaceIdStat label="False rejects 30d" value="4" color="#94A3B8" />
        </div>
      </Card>
    </div>
  );
}

// ============ DEVICES TAB ============
function DevicesTab() {
  const devices = [
    { name: "ZKTeco F18 - Cổng VP HCM", model: "ZK-F18", ip: "192.168.1.50", status: "online", lastSync: "12/05 08:42", todayCheckIns: 18 },
    { name: "ZKTeco K40 - Cổng VP HN", model: "ZK-K40", ip: "192.168.2.50", status: "online", lastSync: "12/05 08:38", todayCheckIns: 4 },
    { name: "Hikvision DS-K1T804 - Bonday", model: "DS-K1T804AEF", ip: "10.10.30.12", status: "offline", lastSync: "11/05 17:42", todayCheckIns: 0 },
    { name: "ZKTeco F22 - Macky Hotel", model: "ZK-F22", ip: "10.10.40.18", status: "online", lastSync: "12/05 08:31", todayCheckIns: 11 },
    { name: "Suprema BioStation 2 - Kho HCM", model: "BS2-OIPW", ip: "192.168.5.50", status: "online", lastSync: "12/05 08:15", todayCheckIns: 3 },
  ];

  return (
    <div className="space-y-6">
      <Card variant="luxury">
        <div className="p-5 flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[260px]">
            <h3 className="text-md font-bold text-text">Máy chấm công vật lý</h3>
            <p className="text-sm text-text-secondary mt-0.5">
              Đồng bộ trực tiếp từ máy ZKTeco / Hikvision / Suprema qua TCP/IP — bổ sung cho chấm công mobile
            </p>
          </div>
          <Button>
            <Plus size={14} />
            Kết nối máy
          </Button>
        </div>
      </Card>

      <Card variant="luxury" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2.5">Tên máy</th>
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Model</th>
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">IP</th>
                <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Trạng thái</th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Sync gần nhất</th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Chấm hôm nay</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((d, i) => (
                <tr key={i} className="border-b border-border last:border-0 hover:bg-surface-2/40">
                  <td className="px-4 py-3 text-sm font-bold text-text">{d.name}</td>
                  <td className="px-3 py-3 text-xs mono text-text-secondary">{d.model}</td>
                  <td className="px-3 py-3 text-xs mono text-text-secondary">{d.ip}</td>
                  <td className="px-3 py-3 text-center">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold",
                        d.status === "online" ? "bg-success-bg text-success" : "bg-danger-bg text-danger"
                      )}
                    >
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          d.status === "online" ? "bg-success animate-pulse" : "bg-danger"
                        )}
                      />
                      {d.status === "online" ? "Online" : "Offline"}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right text-xs text-text-secondary num">{d.lastSync}</td>
                  <td className="px-3 py-3 text-right text-sm font-bold num text-text">{d.todayCheckIns}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============ Helpers ============
function RuleSettingRow({
  label,
  description,
  enabled,
  badge,
  badgeColor,
}: {
  label: string;
  description: string;
  enabled: boolean;
  badge?: string;
  badgeColor?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-2.5 border-b border-border last:border-0">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <div className="text-sm font-bold text-text">{label}</div>
          {badge && badgeColor && (
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{ background: `${badgeColor}15`, color: badgeColor }}
            >
              {badge}
            </span>
          )}
        </div>
        <div className="text-[11px] text-text-muted mt-0.5">{description}</div>
      </div>
      <Toggle enabled={enabled} />
    </div>
  );
}

function FaceIdRow({
  label,
  description,
  value,
}: {
  label: string;
  description: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-2.5 border-b border-border last:border-0">
      <div className="flex-1">
        <div className="text-sm font-bold text-text">{label}</div>
        <div className="text-[11px] text-text-muted mt-0.5">{description}</div>
      </div>
      <div className="flex-shrink-0">{value}</div>
    </div>
  );
}

function FaceIdStat({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      className="rounded-lg border border-border p-3"
      style={{ background: `linear-gradient(135deg, ${color}10, transparent)` }}
    >
      <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">{label}</div>
      <div className="num text-2xl font-bold leading-none mt-1" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <div
      className={cn(
        "relative w-10 h-5 rounded-full transition-colors flex-shrink-0",
        enabled ? "bg-success" : "bg-surface-3"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform",
          enabled ? "translate-x-[22px]" : "translate-x-0.5"
        )}
      />
    </div>
  );
}

function RuleBadge({
  icon: Icon,
  label,
  active,
  color,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
  color: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold"
      style={
        active
          ? { background: `${color}15`, color }
          : { background: "var(--color-surface-2)", color: "var(--color-text-muted)" }
      }
    >
      <Icon size={9} strokeWidth={2.5} />
      {label}
    </span>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="text-center">
      <div className="text-[9px] uppercase tracking-wider font-bold text-text-muted">{label}</div>
      <div className="num text-sm font-bold leading-none mt-0.5" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

function Kpi({
  icon: Icon,
  label,
  value,
  hint,
  color,
  alert,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint: string;
  color: string;
  alert?: boolean;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            alert && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">{label}</div>
          <div className="num text-2xl font-bold leading-none mt-1" style={{ color }}>{value}</div>
          <div className="text-[10px] text-text-muted mt-0.5">{hint}</div>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  icon: Icon,
  label,
  active,
  onClick,
  color,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
  onClick: () => void;
  color: string;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${color}, ${color}DD)`,
              color: "white",
              boxShadow: `0 4px 12px -2px ${color}55`,
            }
          : { color: "var(--color-text-secondary)" }
      }
    >
      <Icon size={15} strokeWidth={2.3} />
      {label}
    </button>
  );
}

function FilterPill({
  active,
  onClick,
  label,
  color = "#16A34A",
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-8 px-2.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
        active
          ? "text-white shadow-sm"
          : "bg-surface-2 text-text-secondary hover:bg-surface-3 hover:text-text border border-border"
      )}
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${color}, ${color}DD)`,
              boxShadow: `0 4px 10px -2px ${color}55`,
            }
          : undefined
      }
    >
      {label}
    </button>
  );
}

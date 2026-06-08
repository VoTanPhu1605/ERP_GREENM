"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Save,
  MapPin,
  Search,
  Plus,
  Trash2,
  ChevronDown,
  Wifi,
  Camera,
  Scan,
  Clock,
  Building2,
  User,
  Crown,
  Network,
  Eye,
  Calendar,
  Power,
} from "lucide-react";
import {
  ATTENDANCE_SHIFTS,
  ATTENDANCE_LOCATION_GROUPS,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type RuleValue = "allow" | "require" | "deny" | "phone-only" | "device-only";

export default function NewAttendanceLocationPage() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("active");
  const [salaryRate, setSalaryRate] = useState(100);
  const [lateTolerance, setLateTolerance] = useState(5);
  const [shift, setShift] = useState("");
  const [group, setGroup] = useState("");
  const [radius, setRadius] = useState(100);
  const [dept, setDept] = useState("");
  const [responsible, setResponsible] = useState("");
  const [manager, setManager] = useState("");
  const [macs, setMacs] = useState<{ name: string; mac: string }[]>([{ name: "", mac: "" }]);
  const [ips, setIps] = useState<{ name: string; ip: string }[]>([{ name: "", ip: "" }]);
  const [visibleFrom, setVisibleFrom] = useState("");
  const [visibleTo, setVisibleTo] = useState("");
  const [blockOutside, setBlockOutside] = useState(false);

  // Check-IN rules
  const [inOverDistance, setInOverDistance] = useState<RuleValue>("deny");
  const [inPhoto, setInPhoto] = useState<RuleValue>("require");
  const [inFaceId, setInFaceId] = useState<"phone-only" | "device-only" | "off">("phone-only");
  const [inWrongFaceId, setInWrongFaceId] = useState<RuleValue>("deny");
  const [inWrongWifi, setInWrongWifi] = useState<RuleValue>("allow");
  const [inWrongIp, setInWrongIp] = useState<RuleValue>("allow");

  // Check-OUT rules
  const [outOverDistance, setOutOverDistance] = useState<RuleValue>("allow");
  const [outPhoto, setOutPhoto] = useState<RuleValue>("require");
  const [outFaceId, setOutFaceId] = useState<"phone-only" | "device-only" | "off">("phone-only");
  const [outWrongFaceId, setOutWrongFaceId] = useState<RuleValue>("allow");
  const [outWrongWifi, setOutWrongWifi] = useState<RuleValue>("allow");
  const [outWrongIp, setOutWrongIp] = useState<RuleValue>("allow");

  const [requireMatchIn, setRequireMatchIn] = useState(false);
  const [requireReconfirm, setRequireReconfirm] = useState(false);

  return (
    <div>
      {/* Sticky header */}
      <div className="sticky top-0 z-30 bg-bg-subtle/95 backdrop-blur -mx-6 px-6 py-3 border-b border-border mb-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/hr/attendance/config"
            className="inline-flex items-center gap-2 text-md font-bold text-success hover:text-success/80"
          >
            <ArrowLeft size={18} />
            Thêm mới địa điểm chấm công
          </Link>
          <button
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded text-md font-medium text-white shadow-sm"
            style={{ background: "linear-gradient(135deg, #22C55E, #16A34A)" }}
          >
            <Save size={16} />
            Lưu
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">
        {/* ============ LEFT: General info ============ */}
        <div className="space-y-6">
          <Section title="Thông tin chung">
            <Field label="Tên địa điểm" required>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nhập tên địa điểm"
                className="w-full h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text"
              />
            </Field>

            <Field label="Địa chỉ" required>
              <div className="relative">
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nhập địa chỉ"
                  className="w-full h-10 pl-3 pr-12 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text"
                />
                <button className="absolute right-1.5 top-1.5 w-7 h-7 rounded grid place-items-center text-white bg-info hover:bg-info/90" title="Chọn từ bản đồ">
                  <MapPin size={14} />
                </button>
              </div>
            </Field>

            {/* Map */}
            <MapPicker />

            <Field label="Trạng thái" required>
              <SelectField value={status} onChange={setStatus} options={[
                { value: "active", label: "Hoạt động" },
                { value: "draft", label: "Nháp" },
                { value: "inactive", label: "Tắt" },
              ]} />
            </Field>

            <Field label="Tỉ lệ hưởng lương">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={salaryRate}
                  onChange={(e) => setSalaryRate(Number(e.target.value))}
                  className="flex-1 h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text num"
                />
                <span className="text-sm font-bold text-text-muted">%</span>
              </div>
              <p className="text-[10px] text-text-muted mt-1">
                100% = lương cơ bản · &gt;100% = hệ số công trường / site khách hàng
              </p>
            </Field>

            <Field
              label="Thời gian linh động cho phép đi muộn đầu ca (phút)"
              hint="Chỉ áp dụng ngày có 1 ca làm việc"
            >
              <input
                type="number"
                value={lateTolerance}
                onChange={(e) => setLateTolerance(Number(e.target.value))}
                placeholder="Nhập thời gian linh động"
                className="w-full h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text num"
              />
            </Field>

            <Field label="Ca làm việc">
              <SelectField value={shift} onChange={setShift} options={[
                { value: "", label: "Chọn ca làm việc áp dụng" },
                ...ATTENDANCE_SHIFTS.map((s) => ({ value: s.id, label: s.name })),
              ]} />
            </Field>

            <Field label="Nhóm địa điểm">
              <div className="flex items-center gap-2">
                <SelectField value={group} onChange={setGroup} options={[
                  { value: "", label: "Chọn nhóm" },
                  ...ATTENDANCE_LOCATION_GROUPS.map((g) => ({ value: g.id, label: g.name })),
                ]} />
                <button
                  className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #0EA5E9, #0369A1)" }}
                  title="Tạo nhóm mới"
                >
                  <Plus size={15} />
                </button>
              </div>
            </Field>

            <Field label="Bán kính cho phép (m)">
              <input
                type="number"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                placeholder="Nhập bán kính cho phép"
                className="w-full h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text num"
              />
              <p className="text-[10px] text-text-muted mt-1">
                Khoảng cách tối đa từ vị trí đặt mà NV có thể chấm công thành công
              </p>
            </Field>

            <Field label="Bộ phận phụ trách">
              <SelectField value={dept} onChange={setDept} options={[
                { value: "", label: "Chọn bộ phận phụ trách" },
                { value: "kd", label: "Phòng Kinh doanh" },
                { value: "ct", label: "Phòng Công trình" },
                { value: "kt", label: "Phòng Kế toán" },
                { value: "hr", label: "Phòng Nhân sự" },
                { value: "mh", label: "Phòng Mua hàng" },
                { value: "hse", label: "Phòng HSE" },
              ]} />
            </Field>

            <Field label="Người phụ trách">
              <input
                type="text"
                value={responsible}
                onChange={(e) => setResponsible(e.target.value)}
                placeholder="Nhấn để thêm/sửa người phụ trách..."
                className="w-full h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text"
              />
            </Field>

            <Field label="Người quản lý">
              <SelectField value={manager} onChange={setManager} options={[
                { value: "", label: "Chọn quản lý" },
                { value: "u-1", label: "Phan Thế Hoàng (BOD)" },
                { value: "u-2", label: "Võ Tấn Phú (BDD)" },
                { value: "u-3", label: "Đặng Quốc Hùng (PM Director)" },
              ]} />
            </Field>

            {/* MAC whitelist */}
            <Field label="Thiết lập chấm công theo địa chỉ MAC">
              <div className="space-y-2">
                {macs.map((m, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={m.name}
                      onChange={(e) => {
                        const next = [...macs];
                        next[i].name = e.target.value;
                        setMacs(next);
                      }}
                      placeholder="Tên địa chỉ MAC"
                      className="flex-1 h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text"
                    />
                    <input
                      type="text"
                      value={m.mac}
                      onChange={(e) => {
                        const next = [...macs];
                        next[i].mac = e.target.value;
                        setMacs(next);
                      }}
                      placeholder="xx:xx:xx:xx:xx:xx"
                      className="flex-1 h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text mono"
                    />
                    <button
                      onClick={() => setMacs([...macs, { name: "", mac: "" }])}
                      className="w-10 h-10 rounded-lg grid place-items-center text-success border border-success hover:bg-success-bg"
                    >
                      <Plus size={15} />
                    </button>
                    {macs.length > 1 && (
                      <button
                        onClick={() => setMacs(macs.filter((_, idx) => idx !== i))}
                        className="w-10 h-10 rounded-lg grid place-items-center text-danger border border-danger hover:bg-danger-bg"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </Field>

            {/* IP whitelist */}
            <Field label="Thiết lập chấm công theo địa chỉ IP">
              <div className="space-y-2">
                {ips.map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={p.name}
                      onChange={(e) => {
                        const next = [...ips];
                        next[i].name = e.target.value;
                        setIps(next);
                      }}
                      placeholder="Tên địa chỉ IP"
                      className="flex-1 h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text"
                    />
                    <input
                      type="text"
                      value={p.ip}
                      onChange={(e) => {
                        const next = [...ips];
                        next[i].ip = e.target.value;
                        setIps(next);
                      }}
                      placeholder="192.168.0.1"
                      className="flex-1 h-10 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text mono"
                    />
                    <button
                      onClick={() => setIps([...ips, { name: "", ip: "" }])}
                      className="w-10 h-10 rounded-lg grid place-items-center text-success border border-success hover:bg-success-bg"
                    >
                      <Plus size={15} />
                    </button>
                    {ips.length > 1 && (
                      <button
                        onClick={() => setIps(ips.filter((_, idx) => idx !== i))}
                        className="w-10 h-10 rounded-lg grid place-items-center text-danger border border-danger hover:bg-danger-bg"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </Field>

            {/* Visibility window */}
            <Field label="Khoảng thời gian cho phép hiển thị địa điểm chấm công">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-text-muted">Từ</span>
                <input
                  type="time"
                  value={visibleFrom}
                  onChange={(e) => setVisibleFrom(e.target.value)}
                  placeholder="HH:mm"
                  className="h-9 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text"
                />
                <span className="text-xs text-text-muted">Đến</span>
                <input
                  type="time"
                  value={visibleTo}
                  onChange={(e) => setVisibleTo(e.target.value)}
                  placeholder="HH:mm"
                  className="h-9 px-3 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text"
                />
                <label className="flex items-center gap-1.5 text-xs text-text-secondary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={blockOutside}
                    onChange={(e) => setBlockOutside(e.target.checked)}
                    className="w-4 h-4 accent-primary-600"
                  />
                  Không cho phép chấm công ra khi quá giờ hiển thị
                </label>
                <button
                  className="w-9 h-9 rounded-lg grid place-items-center text-success border border-success hover:bg-success-bg ml-auto"
                  title="Thêm khoảng thời gian"
                >
                  <Plus size={15} />
                </button>
              </div>
            </Field>
          </Section>
        </div>

        {/* ============ RIGHT: Rules panel ============ */}
        <div className="space-y-4 lg:sticky lg:top-20 self-start">
          {/* Check-in rules */}
          <RulesPanel
            title="Chấm công vào"
            color="#16A34A"
            icon={Power}
          >
            <RuleSelect
              icon={MapPin}
              label="Chấm công vào vượt khoảng cách"
              value={inOverDistance}
              onChange={(v) => setInOverDistance(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
                { value: "require", label: "Yêu cầu phê duyệt" },
              ]}
            />
            <RuleSelect
              icon={Camera}
              label="Chụp ảnh chấm công vào"
              value={inPhoto}
              onChange={(v) => setInPhoto(v)}
              options={[
                { value: "require", label: "Bắt buộc" },
                { value: "allow", label: "Tùy chọn" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
            <RuleSelect
              icon={Scan}
              label="Kiểm tra FaceID vào"
              value={inFaceId}
              onChange={(v) => setInFaceId(v as "phone-only" | "device-only" | "off")}
              options={[
                { value: "phone-only", label: "Kiểm tra trực tiếp trên điện thoại" },
                { value: "device-only", label: "Kiểm tra qua máy chấm công" },
                { value: "off", label: "Không kiểm tra" },
              ]}
            />
            <RuleSelect
              icon={Scan}
              label="Chấm công vào sai FaceID"
              value={inWrongFaceId}
              onChange={(v) => setInWrongFaceId(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
            <RuleSelect
              icon={Wifi}
              label="Chấm công vào sai Wifi"
              value={inWrongWifi}
              onChange={(v) => setInWrongWifi(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
            <RuleSelect
              icon={Network}
              label="Chấm công vào sai IP"
              value={inWrongIp}
              onChange={(v) => setInWrongIp(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
          </RulesPanel>

          {/* Check-out rules */}
          <RulesPanel title="Chấm công ra" color="#F59E0B" icon={Power}>
            <RuleSelect
              icon={MapPin}
              label="Chấm công ra vượt khoảng cách"
              value={outOverDistance}
              onChange={(v) => setOutOverDistance(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
                { value: "require", label: "Yêu cầu phê duyệt" },
              ]}
            />
            <RuleSelect
              icon={Camera}
              label="Chụp ảnh chấm công ra"
              value={outPhoto}
              onChange={(v) => setOutPhoto(v)}
              options={[
                { value: "require", label: "Bắt buộc" },
                { value: "allow", label: "Tùy chọn" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
            <RuleSelect
              icon={Scan}
              label="Kiểm tra FaceID ra"
              value={outFaceId}
              onChange={(v) => setOutFaceId(v as "phone-only" | "device-only" | "off")}
              options={[
                { value: "phone-only", label: "Kiểm tra trực tiếp trên điện thoại" },
                { value: "device-only", label: "Kiểm tra qua máy chấm công" },
                { value: "off", label: "Không kiểm tra" },
              ]}
            />
            <RuleSelect
              icon={Scan}
              label="Chấm công ra sai FaceID"
              value={outWrongFaceId}
              onChange={(v) => setOutWrongFaceId(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
            <RuleSelect
              icon={Wifi}
              label="Chấm công ra sai Wifi"
              value={outWrongWifi}
              onChange={(v) => setOutWrongWifi(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
            <RuleSelect
              icon={Network}
              label="Chấm công ra sai IP"
              value={outWrongIp}
              onChange={(v) => setOutWrongIp(v)}
              options={[
                { value: "allow", label: "Cho phép" },
                { value: "deny", label: "Không cho phép" },
              ]}
            />
            <RuleSelect
              icon={MapPin}
              label="Bắt buộc theo địa điểm chấm công vào"
              value={requireMatchIn ? "deny" : "allow"}
              onChange={(v) => setRequireMatchIn(v === "deny")}
              options={[
                { value: "allow", label: "Không bắt buộc" },
                { value: "deny", label: "Bắt buộc" },
              ]}
            />
          </RulesPanel>

          {/* Confirm again panel */}
          <RulesPanel title="Yêu cầu xác nhận lại dữ liệu chấm công" color="#A855F7" icon={Eye}>
            <RuleSelect
              icon={Eye}
              label="Yêu cầu NV xác nhận sau khi chấm"
              value={requireReconfirm ? "require" : "allow"}
              onChange={(v) => setRequireReconfirm(v === "require")}
              options={[
                { value: "allow", label: "Không" },
                { value: "require", label: "Có" },
              ]}
            />
          </RulesPanel>
        </div>
      </div>
    </div>
  );
}

// ============ Sub-components ============
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <div className="px-5 py-3 border-b border-border bg-bg-subtle">
        <h2 className="text-md font-bold text-text">{title}</h2>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-text mb-1.5">
        {label}
        {required && <span className="text-danger ml-1">*</span>}
        {hint && <span className="text-[10px] text-text-muted font-normal ml-1.5">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

function SelectField({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 pl-3 pr-9 rounded-lg bg-surface border border-border focus:outline-none focus:border-primary-500 text-sm text-text appearance-none cursor-pointer"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
      />
    </div>
  );
}

function MapPicker() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div
        className="relative"
        style={{
          height: 240,
          background:
            "linear-gradient(135deg, #DCFCE7 0%, #E0F2FE 40%, #FEF3C7 100%)",
          backgroundImage:
            "radial-gradient(circle at 30% 40%, rgba(34,197,94,0.15) 0px, transparent 50px), radial-gradient(circle at 70% 60%, rgba(14,165,233,0.15) 0px, transparent 80px)",
        }}
      >
        {/* Grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Zoom controls */}
        <div className="absolute top-3 left-3 bg-surface border border-border rounded-lg shadow-sm flex flex-col overflow-hidden">
          <button className="w-7 h-7 grid place-items-center text-text-secondary hover:bg-surface-2 border-b border-border">
            +
          </button>
          <button className="w-7 h-7 grid place-items-center text-text-secondary hover:bg-surface-2">
            −
          </button>
        </div>

        {/* Center pin */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="absolute -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-dashed border-success/50 bg-success/10" />
          <div className="absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-2 border-dashed border-success/70 bg-success/5" />
          <div
            className="relative w-10 h-10 rounded-full border-2 border-white grid place-items-center text-white shadow-lg"
            style={{
              background: "linear-gradient(135deg, #22C55E, #15803D)",
              boxShadow: "0 4px 14px rgba(34,197,94,0.5)",
            }}
          >
            <MapPin size={16} strokeWidth={2.5} fill="currentColor" />
          </div>
        </div>

        {/* Label */}
        <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur rounded px-2 py-1 text-[10px] text-text-muted">
          📍 Demo · sẽ tích hợp Google Maps / OSM khi deploy
        </div>
      </div>
    </div>
  );
}

function RulesPanel({
  title,
  color,
  icon: Icon,
  children,
}: {
  title: string;
  color: string;
  icon: typeof Power;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <div
        className="px-4 py-3 border-b-2"
        style={{ borderBottomColor: color }}
      >
        <div className="flex items-center gap-2">
          <Icon size={15} style={{ color }} />
          <h3 className="text-md font-bold" style={{ color }}>
            {title}
          </h3>
        </div>
      </div>
      <div className="p-4 space-y-3">{children}</div>
    </div>
  );
}

function RuleSelect<T extends string>({
  icon: Icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: typeof MapPin;
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  const isAllow = options.find((o) => o.value === value)?.label.toLowerCase().includes("cho phép");
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1">
        <Icon size={12} className="text-text-muted" />
        <label className="text-xs font-semibold text-text">{label}</label>
      </div>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className={cn(
            "w-full h-9 pl-3 pr-9 rounded-lg bg-surface border focus:outline-none focus:border-primary-500 text-sm appearance-none cursor-pointer transition-colors",
            isAllow ? "border-border text-text" : "border-warning/40 text-warning"
          )}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={13}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
        />
      </div>
    </div>
  );
}

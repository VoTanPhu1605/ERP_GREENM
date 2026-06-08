"use client";

import { useState, useMemo } from "react";
import {
  Database,
  Table2,
  Terminal,
  Network,
  Search,
  Play,
  Save,
  Download,
  Eye,
  AlertTriangle,
  CheckCircle2,
  HardDrive,
  FileBox,
  Clock,
  Zap,
  ChevronRight,
  ChevronDown,
  Filter,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ADMIN_DB_TABLES,
  ADMIN_SAVED_QUERIES,
  ADMIN_MODULE_CONFIGS,
  type AdminDbTable,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Tab = "tables" | "query" | "schema";

export default function AdminDatabasePage() {
  const [tab, setTab] = useState<Tab>("tables");

  const totalRows = ADMIN_DB_TABLES.reduce((s, t) => s + t.rows, 0);
  const totalSize = ADMIN_DB_TABLES.reduce((s, t) => s + t.sizeMb, 0);
  const warnings = ADMIN_DB_TABLES.filter((t) => t.status === "warning").length;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-danger bg-danger-bg px-2 py-0.5 rounded">
            ⚡ ADVANCED
          </span>
          <span className="text-[10px] text-text-muted">
            Truy cập trực tiếp Database · BOD + IT-Admin only
          </span>
        </div>
        <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
          Cơ sở dữ liệu
        </h1>
        <p className="text-md text-text-muted mt-1">
          {ADMIN_DB_TABLES.length} bảng · {totalRows.toLocaleString("vi-VN")}{" "}
          rows · {totalSize.toFixed(1)} MB · PostgreSQL 16.2
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={Table2}
          label="Tổng bảng"
          value={ADMIN_DB_TABLES.length.toString()}
          color="#0EA5E9"
        />
        <Stat
          icon={FileBox}
          label="Tổng records"
          value={
            totalRows > 1000
              ? `${(totalRows / 1000).toFixed(1)}k`
              : totalRows.toString()
          }
          color="#16A34A"
        />
        <Stat
          icon={HardDrive}
          label="Dung lượng"
          value={`${totalSize.toFixed(1)} MB`}
          color="#A855F7"
        />
        <Stat
          icon={AlertTriangle}
          label="Cần chú ý"
          value={warnings.toString()}
          color="#F59E0B"
          pulse={warnings > 0}
        />
      </div>

      {/* Tabs */}
      <div className="mb-6 inline-flex items-center gap-1 p-1 bg-surface-2 rounded-xl border border-border">
        <TabButton
          icon={Table2}
          label="Bảng dữ liệu"
          active={tab === "tables"}
          onClick={() => setTab("tables")}
          color="#0EA5E9"
        />
        <TabButton
          icon={Terminal}
          label="Query Console"
          active={tab === "query"}
          onClick={() => setTab("query")}
          color="#16A34A"
        />
        <TabButton
          icon={Network}
          label="Schema viewer"
          active={tab === "schema"}
          onClick={() => setTab("schema")}
          color="#A855F7"
        />
      </div>

      {tab === "tables" && <TablesTab />}
      {tab === "query" && <QueryConsoleTab />}
      {tab === "schema" && <SchemaTab />}
    </div>
  );
}

// ============ TABLES TAB ============
function TablesTab() {
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [selectedTable, setSelectedTable] = useState<string>(
    ADMIN_DB_TABLES[0].name
  );

  const filtered = useMemo(() => {
    return ADMIN_DB_TABLES.filter((t) => {
      if (moduleFilter !== "all" && t.module !== moduleFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, moduleFilter]);

  const selected = ADMIN_DB_TABLES.find((t) => t.name === selectedTable);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div>
            <CardTitle>Danh sách bảng</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              {filtered.length} / {ADMIN_DB_TABLES.length} bảng
            </p>
          </div>
          <Button variant="ghost">
            <Filter size={14} />
            Lọc
          </Button>
        </CardHeader>

        {/* Filter bar */}
        <div className="px-5 py-3 border-y border-border bg-bg-subtle flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm bảng..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-8 pl-8 pr-3 rounded-md bg-surface border border-border text-xs text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            className="h-8 px-2 rounded-md bg-surface border border-border text-xs font-bold text-text focus:outline-none focus:border-primary-500"
          >
            <option value="all">Tất cả module</option>
            <option value="core">core</option>
            {ADMIN_MODULE_CONFIGS.map((m) => (
              <option key={m.moduleId} value={m.moduleId}>
                {m.moduleId}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2.5">
                  Tên bảng
                </th>
                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Module
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Rows
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Kích thước
                </th>
                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Indexes
                </th>
                <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">
                  Trạng thái
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr
                  key={t.name}
                  onClick={() => setSelectedTable(t.name)}
                  className={cn(
                    "border-b border-border cursor-pointer hover:bg-surface-2/40 transition-colors",
                    selectedTable === t.name && "bg-primary-50/50"
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="font-mono font-bold text-sm text-text">
                      {t.name}
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                      {t.description}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded inline-block"
                      style={{
                        background:
                          t.module === "core"
                            ? "rgba(220,38,38,0.10)"
                            : `${getModuleColor(t.module)}15`,
                        color:
                          t.module === "core"
                            ? "#DC2626"
                            : getModuleColor(t.module),
                      }}
                    >
                      {t.module}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right num text-sm font-bold text-text">
                    {t.rows.toLocaleString("vi-VN")}
                  </td>
                  <td className="px-3 py-3 text-right num text-sm text-text-secondary">
                    {t.sizeMb.toFixed(1)} MB
                  </td>
                  <td className="px-3 py-3 text-right num text-sm text-text-secondary">
                    {t.indexes}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {t.status === "healthy" ? (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-success-bg text-success">
                        <CheckCircle2 size={10} strokeWidth={2.6} />
                        OK
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-warning-bg text-warning">
                        <AlertTriangle size={10} strokeWidth={2.6} />
                        Lớn
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Detail */}
      <div className="lg:sticky lg:top-6 self-start">
        {selected && <TableDetail table={selected} />}
      </div>
    </div>
  );
}

function TableDetail({ table: t }: { table: AdminDbTable }) {
  const moduleColor =
    t.module === "core" ? "#DC2626" : getModuleColor(t.module);

  return (
    <Card variant="luxury" className="overflow-hidden">
      <div
        className="relative p-5 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${moduleColor}, ${moduleColor}DD)`,
        }}
      >
        <span
          aria-hidden
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30"
          style={{ background: "white" }}
        />
        <div className="relative text-white">
          <div className="flex items-center gap-2 mb-1">
            <Table2 size={14} className="opacity-80" />
            <span className="text-[10px] font-mono uppercase tracking-wider opacity-80">
              {t.module}.{t.name}
            </span>
          </div>
          <h2 className="text-lg font-mono font-bold leading-tight">
            {t.name}
          </h2>
          <p className="text-xs text-white/85 mt-1">{t.description}</p>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <DetailStat label="Rows" value={t.rows.toLocaleString("vi-VN")} />
          <DetailStat label="Size" value={`${t.sizeMb.toFixed(1)} MB`} />
          <DetailStat label="Indexes" value={t.indexes.toString()} />
          <DetailStat label="Avg row" value={`${Math.round((t.sizeMb * 1024) / Math.max(t.rows, 1))} KB`} />
        </div>

        <div className="text-xs">
          <div className="flex items-center justify-between py-1 border-t border-border">
            <span className="text-text-muted">Modified</span>
            <span className="font-semibold text-text">{t.lastModified}</span>
          </div>
          <div className="flex items-center justify-between py-1 border-t border-border">
            <span className="text-text-muted">Engine</span>
            <span className="font-mono font-semibold text-text">postgres</span>
          </div>
          <div className="flex items-center justify-between py-1 border-t border-border">
            <span className="text-text-muted">Encoding</span>
            <span className="font-mono font-semibold text-text">UTF-8</span>
          </div>
        </div>

        <div className="space-y-2">
          <Button variant="ghost" className="w-full justify-start">
            <Eye size={14} />
            Browse data (SELECT *)
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Terminal size={14} />
            Mở trong Query Console
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Download size={14} />
            Export CSV
          </Button>
        </div>

        <div className="rounded-lg p-3 bg-warning-bg/40 border border-warning/30">
          <p className="text-[11px] text-text-secondary leading-snug">
            <AlertTriangle
              size={11}
              className="inline mr-1 text-warning"
            />
            <span className="font-bold">Cảnh báo:</span> Mọi thao tác trên bảng
            này được ghi audit_log + thông báo BOD.
          </p>
        </div>
      </div>
    </Card>
  );
}

// ============ QUERY CONSOLE TAB ============
function QueryConsoleTab() {
  const [sql, setSql] = useState<string>(
    "SELECT name, role, department FROM users WHERE status = 'active' LIMIT 10;"
  );
  const [hasRun, setHasRun] = useState(false);
  const [selectedSaved, setSelectedSaved] = useState<string | null>(null);

  function runQuery() {
    setHasRun(true);
  }

  function loadSaved(id: string) {
    const q = ADMIN_SAVED_QUERIES.find((q) => q.id === id);
    if (q) {
      setSql(q.sql);
      setSelectedSaved(id);
      setHasRun(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
      {/* Saved queries */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <CardTitle>Query đã lưu</CardTitle>
        </CardHeader>
        <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
          {ADMIN_SAVED_QUERIES.map((q) => (
            <button
              key={q.id}
              onClick={() => loadSaved(q.id)}
              className={cn(
                "w-full px-4 py-3 text-left transition-colors",
                selectedSaved === q.id
                  ? "bg-primary-50"
                  : "hover:bg-surface-2/40"
              )}
            >
              <div className="text-sm font-bold text-text leading-tight">
                {q.name}
              </div>
              <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                {q.description}
              </div>
              <div className="flex items-center gap-3 mt-1 text-[10px] text-text-muted">
                <span>
                  <Clock size={9} className="inline" /> {q.lastRun}
                </span>
                <span>
                  <Zap size={9} className="inline" /> {q.avgMs}ms TB
                </span>
                <span>
                  ▸ {q.runCount}x
                </span>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Editor + results */}
      <div className="space-y-4">
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <CardTitle>SQL Editor</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="ghost">
                <Save size={14} />
                Lưu
              </Button>
              <Button onClick={runQuery}>
                <Play size={14} />
                Chạy (Ctrl+Enter)
              </Button>
            </div>
          </CardHeader>
          <div className="p-0">
            <textarea
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              spellCheck={false}
              className="w-full p-4 bg-bg-subtle text-sm font-mono text-text border-0 focus:outline-none resize-y min-h-[180px]"
              placeholder="-- Viết SQL ở đây..."
            />
          </div>
          <div className="px-4 py-2 border-t border-border bg-bg-subtle flex items-center justify-between text-[11px] text-text-muted">
            <span>
              <Terminal size={11} className="inline mr-1" />
              PostgreSQL 16.2 · Read-only mode · Timeout 30s
            </span>
            <span className="font-mono">{sql.length} chars</span>
          </div>
        </Card>

        {/* Results */}
        {hasRun && (
          <Card variant="luxury" className="overflow-hidden">
            <CardHeader>
              <div>
                <CardTitle>Kết quả</CardTitle>
                <p className="text-xs text-text-muted mt-0.5">
                  <CheckCircle2
                    size={11}
                    className="inline mr-1 text-success"
                  />
                  10 rows · 47ms · cached
                </p>
              </div>
              <Button variant="ghost">
                <Download size={14} />
                Export
              </Button>
            </CardHeader>
            <MockQueryResults />
          </Card>
        )}

        {!hasRun && (
          <Card variant="luxury" className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-2 grid place-items-center">
              <Terminal size={22} className="text-text-muted" />
            </div>
            <p className="text-sm text-text-muted">
              Nhấn{" "}
              <span className="px-1.5 py-0.5 rounded bg-surface-2 text-text font-mono font-bold text-xs">
                Chạy
              </span>{" "}
              để xem kết quả
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}

function MockQueryResults() {
  const rows = [
    { name: "Phan Thế Hoàng", role: "BOD", department: "Ban Giám đốc" },
    { name: "Võ Tấn Phú", role: "BDD", department: "Kinh doanh" },
    { name: "Đặng Quốc Hùng", role: "PM", department: "Dự án" },
    { name: "Nguyễn Văn An", role: "PM", department: "Dự án" },
    { name: "Trần Thị Bình", role: "ACC", department: "Kế toán" },
    { name: "Vũ Thu Hà", role: "BDS", department: "Kinh doanh" },
    { name: "Lê Hoàng Cường", role: "PUM", department: "Mua hàng" },
    { name: "Phạm Thị Dung", role: "HRS", department: "Nhân sự" },
    { name: "Hoàng Minh Đức", role: "PM", department: "Dự án" },
    { name: "Trương Văn Long", role: "BDS", department: "Kinh doanh" },
  ];

  return (
    <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
      <table className="w-full">
        <thead className="sticky top-0">
          <tr className="bg-bg-subtle border-b border-border">
            <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2">
              # name
            </th>
            <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2">
              # role
            </th>
            <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2">
              # department
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border hover:bg-surface-2/30">
              <td className="px-4 py-2 text-sm font-mono text-text">{r.name}</td>
              <td className="px-4 py-2 text-sm font-mono text-text">{r.role}</td>
              <td className="px-4 py-2 text-sm font-mono text-text">{r.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ============ SCHEMA TAB ============
function SchemaTab() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["core"]));

  const groups = useMemo(() => {
    const map: Record<string, AdminDbTable[]> = {};
    ADMIN_DB_TABLES.forEach((t) => {
      if (!map[t.module]) map[t.module] = [];
      map[t.module].push(t);
    });
    return map;
  }, []);

  function toggle(key: string) {
    setExpanded((prev) => {
      const n = new Set(prev);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });
  }

  return (
    <Card variant="luxury" className="overflow-hidden">
      <CardHeader>
        <div>
          <CardTitle>Schema theo module</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            {Object.keys(groups).length} module · {ADMIN_DB_TABLES.length} bảng
            tổng
          </p>
        </div>
      </CardHeader>

      <div className="p-5 space-y-3">
        {Object.entries(groups).map(([moduleKey, tables]) => {
          const moduleColor =
            moduleKey === "core" ? "#DC2626" : getModuleColor(moduleKey);
          const isExpanded = expanded.has(moduleKey);
          const totalRows = tables.reduce((s, t) => s + t.rows, 0);
          const totalSize = tables.reduce((s, t) => s + t.sizeMb, 0);

          return (
            <div
              key={moduleKey}
              className="rounded-xl border overflow-hidden"
              style={{ borderColor: `${moduleColor}40` }}
            >
              <button
                onClick={() => toggle(moduleKey)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left"
                style={{
                  background: `linear-gradient(90deg, ${moduleColor}08, transparent)`,
                }}
              >
                {isExpanded ? (
                  <ChevronDown size={14} className="text-text-muted" />
                ) : (
                  <ChevronRight size={14} className="text-text-muted" />
                )}
                <div
                  className="w-9 h-9 rounded-lg grid place-items-center text-white"
                  style={{
                    background: `linear-gradient(135deg, ${moduleColor}, ${moduleColor}CC)`,
                  }}
                >
                  <Network size={15} strokeWidth={2.3} />
                </div>
                <div className="flex-1">
                  <div className="text-md font-bold text-text font-mono">
                    {moduleKey}
                  </div>
                  <div className="text-[11px] text-text-muted">
                    {tables.length} bảng · {totalRows.toLocaleString("vi-VN")}{" "}
                    rows · {totalSize.toFixed(1)} MB
                  </div>
                </div>
                <span
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded"
                  style={{
                    background: `${moduleColor}15`,
                    color: moduleColor,
                  }}
                >
                  {tables.length}
                </span>
              </button>

              {isExpanded && (
                <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-2 bg-bg-subtle/40">
                  {tables.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center gap-2 p-2.5 rounded-lg border border-border bg-surface hover:shadow-sm transition-shadow"
                    >
                      <Table2
                        size={14}
                        className="flex-shrink-0"
                        style={{ color: moduleColor }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-mono font-bold text-text leading-tight truncate">
                          {t.name}
                        </div>
                        <div className="text-[10px] text-text-muted truncate">
                          {t.rows.toLocaleString("vi-VN")} rows · {t.indexes}{" "}
                          indexes
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-text-muted whitespace-nowrap">
                        {t.sizeMb < 1
                          ? `${(t.sizeMb * 1024).toFixed(0)} KB`
                          : `${t.sizeMb.toFixed(1)} MB`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ============ Helpers ============
function getModuleColor(moduleId: string): string {
  const m = ADMIN_MODULE_CONFIGS.find((m) => m.moduleId === moduleId);
  return m?.color ?? "#94A3B8";
}

// ============ Mini comps ============
function Stat({
  icon: Icon,
  label,
  value,
  color,
  pulse,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  color: string;
  pulse?: boolean;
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
            pulse && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            {label}
          </div>
          <div
            className="num text-2xl font-bold leading-none mt-1"
            style={{ color }}
          >
            {value}
          </div>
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
      className={cn(
        "inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-bold transition-all"
      )}
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${color}, ${color}DD)`,
              color: "white",
              boxShadow: `0 4px 12px -2px ${color}55`,
            }
          : {
              color: "var(--color-text-secondary)",
            }
      }
    >
      <Icon size={15} strokeWidth={2.3} />
      {label}
    </button>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2 p-2.5">
      <div className="text-[9px] uppercase tracking-wider font-bold text-text-muted">
        {label}
      </div>
      <div className="num text-lg font-bold text-text leading-none mt-1 mono">
        {value}
      </div>
    </div>
  );
}

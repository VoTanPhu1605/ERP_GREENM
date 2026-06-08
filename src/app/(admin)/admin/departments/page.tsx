"use client";

import { useState, useMemo } from "react";
import {
  Building2,
  Users,
  Plus,
  ChevronRight,
  ChevronDown,
  Edit,
  Eye,
  Search,
  MoreVertical,
  Crown,
  Network,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  ADMIN_DEPARTMENTS,
  type AdminDepartment,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// ============ Tree builder ============
interface DeptNode extends AdminDepartment {
  children: DeptNode[];
  depth: number;
}

function buildTree(items: AdminDepartment[]): DeptNode[] {
  const map = new Map<string, DeptNode>();
  items.forEach((d) => map.set(d.id, { ...d, children: [], depth: 0 }));
  const roots: DeptNode[] = [];
  map.forEach((node) => {
    if (node.parentId && map.has(node.parentId)) {
      const parent = map.get(node.parentId)!;
      node.depth = parent.depth + 1;
      parent.children.push(node);
    } else {
      roots.push(node);
    }
  });
  return roots;
}

export default function AdminDepartmentsPage() {
  const tree = useMemo(() => buildTree(ADMIN_DEPARTMENTS), []);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>("d-kd");
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(ADMIN_DEPARTMENTS.map((d) => d.id))
  );

  const selected = ADMIN_DEPARTMENTS.find((d) => d.id === selectedId) ?? null;

  function toggle(id: string) {
    setExpanded((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  const totalHeadcount = ADMIN_DEPARTMENTS.reduce(
    (s, d) => s + d.headcount,
    0
  );

  return (
    <div>
      {/* ============ Header ============ */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Phòng ban & Tổ chức
          </h1>
          <p className="text-md text-text-muted mt-1">
            {ADMIN_DEPARTMENTS.length} phòng ban · {totalHeadcount} nhân sự ·
            Sơ đồ tổ chức tới {Math.max(...tree.flatMap(flatten)).toString()}{" "}
            cấp
          </p>
        </div>
        <Button>
          <Plus size={16} />
          Thêm phòng ban
        </Button>
      </div>

      {/* ============ Stats row ============ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatTile
          icon={Building2}
          label="Tổng phòng ban"
          value={ADMIN_DEPARTMENTS.length}
          color="#0F766E"
        />
        <StatTile
          icon={Users}
          label="Tổng nhân sự"
          value={totalHeadcount}
          color="#0EA5E9"
        />
        <StatTile
          icon={Crown}
          label="Có manager"
          value={
            ADMIN_DEPARTMENTS.filter((d) => d.managerId !== null).length
          }
          color="#F59E0B"
        />
        <StatTile
          icon={Network}
          label="Cấp tổ chức"
          value={Math.max(...tree.flatMap(flatten)) + 1}
          color="#A855F7"
        />
      </div>

      {/* ============ Main: Tree + Detail ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">
        {/* Tree */}
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div>
              <CardTitle>Sơ đồ tổ chức</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Click vào phòng để xem chi tiết · click mũi tên để mở rộng
              </p>
            </div>
            <div className="relative w-56">
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                placeholder="Tìm phòng ban..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full h-8 pl-8 pr-3 rounded-md bg-surface-2 border border-border text-xs text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
              />
            </div>
          </CardHeader>
          <div className="p-3">
            {tree.map((node) => (
              <TreeNode
                key={node.id}
                node={node}
                expanded={expanded}
                selectedId={selectedId}
                query={query}
                onToggle={toggle}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        </Card>

        {/* Detail panel */}
        <div className="sticky top-6 self-start space-y-4">
          {selected ? (
            <DeptDetailPanel dept={selected} />
          ) : (
            <Card variant="luxury">
              <div className="p-8 text-center text-text-muted text-sm">
                Chọn 1 phòng để xem chi tiết
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function flatten(n: DeptNode): number[] {
  return [n.depth, ...n.children.flatMap(flatten)];
}

// ============ Tree node ============
function TreeNode({
  node,
  expanded,
  selectedId,
  query,
  onToggle,
  onSelect,
}: {
  node: DeptNode;
  expanded: Set<string>;
  selectedId: string;
  query: string;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
}) {
  const isExpanded = expanded.has(node.id);
  const isSelected = selectedId === node.id;
  const hasChildren = node.children.length > 0;

  const matches =
    !query ||
    node.name.toLowerCase().includes(query.toLowerCase()) ||
    node.code.toLowerCase().includes(query.toLowerCase());

  return (
    <>
      {matches && (
        <div
          className={cn(
            "group relative flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer transition-all mb-0.5",
            isSelected
              ? "bg-surface-2 border border-border-strong shadow-sm"
              : "border border-transparent hover:bg-surface-2/60"
          )}
          style={{ paddingLeft: 8 + node.depth * 24 }}
          onClick={() => onSelect(node.id)}
        >
          {/* Indent guides */}
          {Array.from({ length: node.depth }).map((_, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute top-0 bottom-0 w-px bg-border"
              style={{ left: 16 + i * 24 }}
            />
          ))}

          {/* Expand toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (hasChildren) onToggle(node.id);
            }}
            className={cn(
              "w-5 h-5 rounded grid place-items-center flex-shrink-0 transition-colors",
              hasChildren
                ? "hover:bg-surface-3 text-text-muted"
                : "opacity-0 pointer-events-none"
            )}
            aria-label={isExpanded ? "Thu gọn" : "Mở rộng"}
          >
            {hasChildren && (
              isExpanded ? (
                <ChevronDown size={13} />
              ) : (
                <ChevronRight size={13} />
              )
            )}
          </button>

          {/* Icon */}
          <div
            className="w-8 h-8 rounded-lg grid place-items-center text-white flex-shrink-0 relative"
            style={{
              background: `linear-gradient(135deg, ${node.color}, ${node.color}CC)`,
              boxShadow: `0 2px 8px -2px ${node.color}55`,
            }}
          >
            <Building2 size={14} strokeWidth={2.3} />
            {isSelected && (
              <span
                aria-hidden
                className="absolute -inset-0.5 rounded-lg ring-2 ring-offset-1"
                style={{
                  ["--tw-ring-color" as never]: node.color,
                  ["--tw-ring-offset-color" as never]: "var(--color-surface)",
                }}
              />
            )}
          </div>

          {/* Name + code */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-text truncate">
                {node.name}
              </span>
              <span
                className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                style={{
                  background: `${node.color}15`,
                  color: node.color,
                }}
              >
                {node.code}
              </span>
            </div>
            <div className="text-[11px] text-text-muted mt-0.5 truncate">
              {node.description}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted leading-none">
                Nhân sự
              </div>
              <div
                className="text-sm font-bold num leading-tight"
                style={{ color: node.color }}
              >
                {node.headcount}
              </div>
            </div>
            <button
              onClick={(e) => e.stopPropagation()}
              className="w-7 h-7 rounded grid place-items-center text-text-muted opacity-0 group-hover:opacity-100 hover:bg-surface-3 hover:text-text transition-all"
              aria-label="Tùy chọn"
            >
              <MoreVertical size={13} />
            </button>
          </div>
        </div>
      )}

      {/* Children */}
      {isExpanded &&
        node.children.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            expanded={expanded}
            selectedId={selectedId}
            query={query}
            onToggle={onToggle}
            onSelect={onSelect}
          />
        ))}
    </>
  );
}

// ============ Detail panel ============
function DeptDetailPanel({ dept }: { dept: AdminDepartment }) {
  const parent = ADMIN_DEPARTMENTS.find((d) => d.id === dept.parentId);
  const children = ADMIN_DEPARTMENTS.filter((d) => d.parentId === dept.id);

  return (
    <Card variant="luxury" className="overflow-hidden">
      {/* Header banner */}
      <div
        className="relative p-5 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${dept.color}, ${dept.color}DD)`,
        }}
      >
        <span
          aria-hidden
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30"
          style={{ background: "white" }}
        />
        <div className="relative text-white">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/20 backdrop-blur">
              {dept.code}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">
              {dept.costCenter}
            </span>
          </div>
          <h2 className="text-xl font-bold leading-tight">{dept.name}</h2>
          <p className="text-sm text-white/85 mt-1">{dept.description}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        {/* Manager */}
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-2">
            Trưởng phòng
          </div>
          {dept.managerId ? (
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface-2">
              <Avatar name={dept.managerName} size="md" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-text truncate">
                  {dept.managerName}
                </div>
                <div className="text-xs text-text-muted">
                  Manager · {dept.code}
                </div>
              </div>
              <Crown
                size={16}
                className="flex-shrink-0"
                style={{ color: dept.color }}
              />
            </div>
          ) : (
            <div className="text-sm text-text-muted italic">
              Chưa gán manager
            </div>
          )}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatBox label="Nhân sự" value={dept.headcount.toString()} />
          <StatBox label="Phòng con" value={children.length.toString()} />
        </div>

        {/* Parent */}
        {parent && (
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-2">
              Phòng cha
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div
                className="w-6 h-6 rounded grid place-items-center text-white"
                style={{
                  background: `linear-gradient(135deg, ${parent.color}, ${parent.color}CC)`,
                }}
              >
                <Building2 size={11} />
              </div>
              <span className="font-semibold text-text">{parent.name}</span>
              <span
                className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                style={{
                  background: `${parent.color}15`,
                  color: parent.color,
                }}
              >
                {parent.code}
              </span>
            </div>
          </div>
        )}

        {/* Children */}
        {children.length > 0 && (
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-2">
              Phòng con ({children.length})
            </div>
            <div className="space-y-1">
              {children.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-2 px-2 py-1.5 rounded text-sm hover:bg-surface-2"
                >
                  <div
                    className="w-5 h-5 rounded grid place-items-center text-white"
                    style={{
                      background: `linear-gradient(135deg, ${c.color}, ${c.color}CC)`,
                    }}
                  >
                    <Building2 size={9} />
                  </div>
                  <span className="font-semibold text-text">{c.name}</span>
                  <span className="text-[10px] font-mono text-text-muted ml-auto">
                    {c.headcount} người
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-border">
          <button className="flex-1 h-9 rounded-lg text-xs font-bold text-text-secondary bg-surface-2 hover:bg-surface-3 inline-flex items-center justify-center gap-1.5">
            <Eye size={13} />
            Xem nhân sự
          </button>
          <button className="flex-1 h-9 rounded-lg text-xs font-bold text-primary-700 bg-primary-50 hover:bg-primary-100 inline-flex items-center justify-center gap-1.5">
            <Edit size={13} />
            Chỉnh sửa
          </button>
        </div>
      </div>
    </Card>
  );
}

// ============ Mini components ============
function StatTile({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: typeof Building2;
  label: string;
  value: number;
  color: string;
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
          className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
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

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2 p-2.5">
      <div className="text-[9px] uppercase tracking-wider font-bold text-text-muted">
        {label}
      </div>
      <div className="num text-xl font-bold text-text leading-none mt-1">
        {value}
      </div>
    </div>
  );
}

import { SettingsSubNav } from "@/components/settings/settings-sub-nav";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 max-w-[1280px] mx-auto">
      <aside>
        <SettingsSubNav />
      </aside>
      <main className="min-w-0">{children}</main>
    </div>
  );
}

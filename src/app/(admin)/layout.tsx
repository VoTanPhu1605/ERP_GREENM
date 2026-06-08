import { AdminThemeProvider } from "@/components/admin/admin-theme-provider";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default function AdminRouteGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminThemeProvider>
      <div className="flex flex-col h-screen">
        <AdminTopbar />
        <div className="flex-1 flex overflow-hidden">
          <div className="w-[260px] flex-shrink-0">
            <AdminSidebar />
          </div>
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-[1400px] mx-auto p-6">{children}</div>
          </main>
        </div>
      </div>
    </AdminThemeProvider>
  );
}

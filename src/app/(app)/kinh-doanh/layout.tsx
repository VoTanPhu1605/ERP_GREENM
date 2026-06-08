import { KinhDoanhSubNav } from "@/components/kinh-doanh/kinh-doanh-sub-nav";

export default function KinhDoanhLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <KinhDoanhSubNav />
      {children}
    </div>
  );
}

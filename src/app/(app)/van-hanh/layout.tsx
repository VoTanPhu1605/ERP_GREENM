import { VanHanhSubNav } from "@/components/van-hanh/van-hanh-sub-nav";

export default function VanHanhLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <VanHanhSubNav />
      {children}
    </div>
  );
}

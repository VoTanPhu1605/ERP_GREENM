import { HseSubNav } from "@/components/hse/hse-sub-nav";

export default function HseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <HseSubNav />
      {children}
    </div>
  );
}

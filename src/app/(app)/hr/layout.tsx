import { HrSubNav } from "@/components/hr/hr-sub-nav";

export default function HrLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <HrSubNav />
      {children}
    </div>
  );
}

import { ConstructionSubNav } from "@/components/construction/construction-sub-nav";

export default function ConstructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <ConstructionSubNav />
      {children}
    </div>
  );
}

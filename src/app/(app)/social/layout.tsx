import { SocialSubNav } from "@/components/social/social-sub-nav";

export default function SocialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <SocialSubNav />
      {children}
    </div>
  );
}

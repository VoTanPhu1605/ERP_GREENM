import { MailSubNav } from "@/components/mail/mail-sub-nav";

export default function MailLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <MailSubNav />
      {children}
    </div>
  );
}

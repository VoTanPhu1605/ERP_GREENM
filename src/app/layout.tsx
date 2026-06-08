import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s · Green Mark Engineering ERP",
    default: "Green Mark Engineering — ERP",
  },
  description:
    "Hệ thống quản trị doanh nghiệp Green Mark Engineering — Engineered · Calm · Trustworthy",
  applicationName: "Green Mark ERP",
  keywords: [
    "ERP",
    "Green Mark Engineering",
    "Cơ điện lạnh",
    "MEP",
    "CRM",
    "Việt Nam",
  ],
  authors: [{ name: "Green Mark Engineering" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="antialiased">{children}</body>
    </html>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Mail,
  Lock,
  ArrowRight,
  Shield,
  TrendingUp,
  Sparkles,
  Award,
  Building2,
  Users,
  Briefcase,
  Eye,
  EyeOff,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/img/logo.png";
import { cn } from "@/lib/utils";

const STATS = [
  { icon: Building2, value: "150+", label: "Dự án đã triển khai", color: "#22C55E" },
  { icon: Users, value: "152", label: "Kỹ sư · Chuyên viên", color: "#0EA5E9" },
  { icon: Award, value: "15", label: "Năm kinh nghiệm MEP", color: "#FCD34D" },
  { icon: TrendingUp, value: "98%", label: "Khách hàng hài lòng", color: "#A855F7" },
];

const FEATURES: { icon: LucideIcon; text: string }[] = [
  { icon: CheckCircle2, text: "ERP toàn diện — kế toán, kinh doanh, công trường, nhân sự" },
  { icon: CheckCircle2, text: "Bid comparison thông minh — tăng tỷ lệ trúng thầu" },
  { icon: CheckCircle2, text: "Theo dõi tiến độ realtime + audit trail đầy đủ" },
  { icon: CheckCircle2, text: "Bảo mật cấp doanh nghiệp · 2FA · End-to-end" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("phu.vt@greenmark.vn");
  const [password, setPassword] = useState("demo");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/home"), 400);
  }

  return (
    <div className="min-h-screen flex bg-bg">
      {/* ============== LEFT — Brand showcase ============== */}
      <aside
        className="hidden lg:flex relative w-[55%] overflow-hidden flex-col"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 0% 0%, rgba(34, 197, 94, 0.18) 0%, transparent 50%),
            radial-gradient(ellipse 70% 50% at 100% 30%, rgba(252, 211, 77, 0.15) 0%, transparent 55%),
            radial-gradient(ellipse 60% 80% at 50% 100%, rgba(168, 85, 247, 0.10) 0%, transparent 60%),
            linear-gradient(135deg, #064E27 0%, #0F1410 50%, #064E27 100%)
          `,
        }}
      >
        {/* Big decorative orbs */}
        <div
          aria-hidden
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none animate-pulse"
          style={{ background: "#22C55E", animationDuration: "6s" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 right-1/4 w-[480px] h-[480px] rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: "#FCD34D" }}
        />
        <div
          aria-hidden
          className="absolute top-1/3 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: "#A855F7" }}
        />

        {/* Dot grid pattern */}
        <svg
          aria-hidden
          className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="login-dots"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.2" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#login-dots)" />
        </svg>

        {/* Sparkles */}
        <Sparkles
          size={18}
          className="absolute top-24 right-32 text-amber-300/70 animate-pulse"
        />
        <Sparkles
          size={12}
          className="absolute top-1/3 right-1/4 text-emerald-300/70"
        />
        <Sparkles
          size={14}
          className="absolute bottom-48 left-1/3 text-amber-300/60 animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        {/* Content */}
        <div className="relative flex-1 flex flex-col justify-between p-12 z-10">
          {/* Top — Logo */}
          <div>
            <div className="relative inline-block">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-2xl blur-xl opacity-50"
                style={{ background: "rgba(34, 197, 94, 0.4)" }}
              />
              <div
                className="relative inline-flex items-center gap-3 px-4 py-2.5 rounded-xl backdrop-blur-sm border border-white/20"
                style={{ background: "rgba(255, 255, 255, 0.95)" }}
              >
                <Image
                  src={logo}
                  alt="Green Mark Engineering"
                  height={36}
                  priority
                  className="h-9 w-auto select-none"
                />
              </div>
            </div>
          </div>

          {/* Middle — Hero text */}
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <span
                className="inline-block w-8 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(252,211,77,0.8))",
                }}
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-300/90">
                ★ Engineering Excellence
              </span>
              <span
                className="inline-block w-8 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(252,211,77,0.8), transparent)",
                }}
              />
            </div>

            <h1 className="text-[56px] font-bold leading-[1.05] tracking-tight text-white">
              Hệ thống <br />
              quản trị{" "}
              <span
                className="inline-block"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #FCD34D 0%, #22C55E 60%, #DCFCE7 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                cơ điện lạnh
              </span>
            </h1>

            <p className="text-[17px] text-emerald-100/80 mt-6 leading-relaxed max-w-lg">
              Nền tảng ERP toàn diện cho ngành MEP — từ phát triển kinh doanh,
              đấu thầu thông minh, quản lý thi công, đến bảo trì sau bàn giao.
            </p>

            {/* Features */}
            <ul className="mt-8 space-y-2.5">
              {FEATURES.map((f, idx) => {
                const Icon = f.icon;
                return (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-emerald-50/85"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 grid place-items-center flex-shrink-0 mt-0.5 border border-emerald-400/40">
                      <Icon size={11} className="text-emerald-300" />
                    </span>
                    <span>{f.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bottom — Stats */}
          <div>
            <div className="grid grid-cols-4 gap-3">
              {STATS.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="relative overflow-hidden rounded-2xl p-4 backdrop-blur-md border border-white/15"
                    style={{
                      background: "rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <Icon size={20} style={{ color: s.color }} className="mb-2" />
                    <div
                      className="num text-2xl font-bold leading-none"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${s.color}, #fff)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {s.value}
                    </div>
                    <div className="text-[10px] font-semibold text-emerald-100/70 mt-1.5 leading-tight">
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trust line */}
            <div className="mt-6 flex items-center gap-3 text-xs text-emerald-100/60">
              <Shield size={13} className="text-emerald-300" />
              <span>Bảo mật cấp doanh nghiệp · ISO 27001 · End-to-end encryption</span>
            </div>
          </div>
        </div>
      </aside>

      {/* ============== RIGHT — Login form ============== */}
      <section className="flex-1 grid place-items-center p-6 lg:p-12 relative bg-surface">
        {/* Mobile decorative bg */}
        <div className="lg:hidden absolute inset-0 pointer-events-none overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20"
            style={{ background: "#22C55E" }}
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-15"
            style={{ background: "#FCD34D" }}
          />
        </div>

        <div className="w-full max-w-[420px] relative">
          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Image
              src={logo}
              alt="Green Mark Engineering"
              height={48}
              priority
              className="h-12 w-auto select-none"
            />
          </div>

          {/* Welcome */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary-700">
                Chào mừng quay lại
              </span>
              <span className="text-sm">👋</span>
            </div>
            <h2 className="text-[34px] font-bold tracking-tight leading-none">
              <span className="text-gradient-luxury">Đăng nhập</span>
            </h2>
            <p className="text-md text-text-secondary mt-2">
              Vào hệ thống Greenmark ERP để tiếp tục công việc của bạn.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold text-text-secondary mb-1.5 uppercase tracking-wider"
              >
                Email công ty
              </label>
              <div className="relative group">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary-600 transition-colors"
                />
                <input
                  id="email"
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ten.ban@greenmark.vn"
                  className="w-full h-12 pl-10 pr-4 bg-bg-subtle border-2 border-border rounded-xl text-md text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500 focus:bg-surface transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="pwd"
                  className="block text-xs font-bold text-text-secondary uppercase tracking-wider"
                >
                  Mật khẩu
                </label>
                <a
                  href="#"
                  className="text-xs font-semibold text-primary-700 hover:text-primary-800 hover:underline"
                >
                  Quên mật khẩu?
                </a>
              </div>
              <div className="relative group">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary-600 transition-colors"
                />
                <input
                  id="pwd"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 pl-10 pr-12 bg-bg-subtle border-2 border-border rounded-xl text-md text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500 focus:bg-surface transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg grid place-items-center text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Remember */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <span
                className={cn(
                  "w-5 h-5 rounded grid place-items-center transition-all border-2",
                  remember
                    ? "bg-primary-600 border-primary-600"
                    : "border-border-strong bg-surface"
                )}
              >
                {remember && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12L10 17L20 7"
                      stroke="white"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="sr-only"
              />
              <span className="text-sm text-text-secondary">
                Ghi nhớ đăng nhập trong 30 ngày
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "relative w-full h-12 rounded-xl text-md font-bold text-white shadow-md transition-all duration-300 ease-out-snap overflow-hidden group",
                "disabled:opacity-70 disabled:cursor-not-allowed",
                "hover:shadow-[0_8px_24px_-4px_rgba(22,163,74,0.45)] hover:-translate-y-0.5"
              )}
              style={{
                background:
                  "linear-gradient(135deg, #22C55E 0%, #16A34A 50%, #15803D 100%)",
              }}
            >
              {/* Shimmer */}
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                style={{
                  background:
                    "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)",
                }}
              />
              <span className="relative inline-flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Đang đăng nhập...
                  </>
                ) : (
                  <>
                    Đăng nhập
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <span className="flex-1 h-px bg-border" />
            <span className="text-[11px] uppercase tracking-wider font-bold text-text-muted">
              Hoặc tiếp tục với
            </span>
            <span className="flex-1 h-px bg-border" />
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="h-11 rounded-xl border border-border-strong bg-surface text-sm font-semibold text-text hover:bg-surface-2 hover:border-primary-300 transition-all inline-flex items-center justify-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  fill="#F25022"
                  d="M1 1h10v10H1z"
                />
                <path
                  fill="#7FBA00"
                  d="M13 1h10v10H13z"
                />
                <path
                  fill="#00A4EF"
                  d="M1 13h10v10H1z"
                />
                <path
                  fill="#FFB900"
                  d="M13 13h10v10H13z"
                />
              </svg>
              Microsoft
            </button>
            <button
              type="button"
              className="h-11 rounded-xl border border-border-strong bg-surface text-sm font-semibold text-text hover:bg-surface-2 hover:border-primary-300 transition-all inline-flex items-center justify-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
          </div>

          {/* Demo hint */}
          <div className="mt-6 p-3 rounded-xl bg-amber-50 border border-amber-200 text-center">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-0.5">
              ✨ Demo Mode
            </div>
            <p className="text-xs text-amber-800">
              Nhập bất kỳ email/mật khẩu nào để vào hệ thống
            </p>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-xs text-text-muted">
            <p>
              Cần hỗ trợ? Liên hệ IT:{" "}
              <a
                href="mailto:it@greenmark.vn"
                className="text-primary-700 font-semibold hover:underline"
              >
                it@greenmark.vn
              </a>{" "}
              · Hotline 1900-xxxx
            </p>
            <p className="mt-2 text-text-subtle">
              © 2026 Green Mark Engineering · v1.0 · Bằng cách đăng nhập, bạn đồng ý với{" "}
              <a href="#" className="underline hover:text-text-secondary">
                điều khoản
              </a>{" "}
              &{" "}
              <a href="#" className="underline hover:text-text-secondary">
                bảo mật
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

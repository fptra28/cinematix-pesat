import type { Metadata } from "next";
import Link from "next/link";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sign In",
};

export default function SignInPage() {
  return (
    <div className={`cinema-hero ${manrope.className}`}>
      <main className="flex min-h-screen items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-sm border border-white/10 bg-black/40 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="hero-rise">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
              Cinematix Pesat
            </p>
            <h1 className="mt-4 text-3xl font-semibold text-white">
              Masuk ke akunmu
            </h1>
            <p className="mt-2 text-sm text-white/70">
              Lanjutkan menonton dan nikmati film tanpa batas.
            </p>
          </div>

          <form className="hero-rise-delay mt-8 space-y-5">
            <label className="block text-sm font-medium text-white/80">
              Email
              <input
                type="email"
                name="email"
                placeholder="nama@email.com"
                className="mt-2 w-full rounded-sm border border-white/15 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500"
              />
            </label>
            <label className="block text-sm font-medium text-white/80">
              Password
              <input
                type="password"
                name="password"
                placeholder="********"
                className="mt-2 w-full rounded-sm border border-white/15 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-sm bg-red-600 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-500"
            >
              Sign In
            </button>
          </form>

          <div className="hero-rise-delay-2 mt-6 flex items-center justify-between text-xs text-white/70">
            <span>Belum punya akun?</span>
            <Link className="text-white underline" href="/register">
              Daftar sekarang
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Bebas_Neue, Manrope } from "next/font/google";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unlimited Movies",
};

export default function Home() {
  return (
    <div className={`${manrope.className} bg-neutral-950 text-white`}>
      <section className="cinema-hero">
        <header className="flex items-center justify-between px-6 pt-6 text-sm uppercase tracking-[0.2em] sm:px-10 lg:px-16">
          <div className="hero-rise text-xs font-semibold text-red-500 sm:text-sm">
            Cinematix Pesat
          </div>
          <Link
            className="hero-rise rounded-sm bg-red-600 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-white transition hover:bg-red-500 sm:text-sm"
            href="/sign-in"
          >
            Sign In
          </Link>
        </header>

        <main className="flex min-h-[calc(100vh-90px)] flex-col items-center justify-center px-6 pb-20 text-center sm:px-10 lg:px-16">
          <p className="hero-rise-delay text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
            Premium Streaming
          </p>
          <h1
            className={`${bebas.className} hero-rise-delay mt-4 text-4xl uppercase tracking-[0.08em] text-white sm:text-6xl lg:text-7xl`}
          >
            Unlimited Movies
          </h1>
          <p className="hero-rise-delay-2 mt-4 max-w-xl text-base text-white/75 sm:text-lg">
            Watch anywhere. Cancel anytime. Experience cinema at its finest with
            hand-picked stories and immersive sound.
          </p>
          <div className="hero-rise-delay-2 mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <Link
              className="flex items-center justify-center gap-3 rounded-sm bg-red-600 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_18px_35px_rgba(215,23,34,0.35)] transition hover:-translate-y-0.5 hover:bg-red-500"
              href="/register"
            >
              <span className="text-base">&gt;</span>
              Get Started
            </Link>
            <Link
              className="rounded-sm border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/85 transition hover:border-white/60 hover:text-white"
              href="/browse"
            >
              Browse Titles
            </Link>
          </div>
        </main>
      </section>

      <section className="bg-neutral-950 px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/50">
            Why Choose
          </p>
          <h2
            className={`${bebas.className} mt-4 text-3xl uppercase tracking-[0.08em] sm:text-5xl`}
          >
            Why Choose Cinematix Pesat?
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="feature-card">
              <div className="feature-icon">
                <i class="fa-solid fa-film"></i>
              </div>
              <h3 className="mt-6 text-lg font-semibold">
                Unlimited Streaming
              </h3>
              <p className="mt-3 text-sm text-white/65">
                Watch as much as you want. Stream thousands of movies and shows
                instantly.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">v</div>
              <h3 className="mt-6 text-lg font-semibold">Premium Quality</h3>
              <p className="mt-3 text-sm text-white/65">
                Experience cinema in stunning 4K quality with crystal clear
                audio.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">v</div>
              <h3 className="mt-6 text-lg font-semibold">Multiple Devices</h3>
              <p className="mt-3 text-sm text-white/65">
                Watch on your TV, tablet, mobile, and laptop. Seamless anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-panel px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className={`${bebas.className} text-3xl uppercase tracking-[0.08em] sm:text-5xl`}
          >
            Ready to Watch?
          </h2>
          <p className="mt-4 text-sm text-white/75 sm:text-base">
            Create your account and start streaming today.
          </p>
          <Link
            className="mt-8 inline-flex items-center justify-center rounded-sm bg-red-600 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_18px_35px_rgba(215,23,34,0.35)] transition hover:-translate-y-0.5 hover:bg-red-500"
            href="/register"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/50 sm:px-10 lg:px-16">
        2025 Cinematix Pesat. All rights reserved.
      </footer>
    </div>
  );
}

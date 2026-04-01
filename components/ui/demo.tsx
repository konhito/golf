import Link from "next/link";
import { GLSLHills } from "@/components/ui/glsl-hills";

export function BeamsBackgroundDemo() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden">
      <GLSLHills />
      <header className="absolute inset-x-0 top-0 z-20">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-sm font-semibold tracking-wide text-white"
          >
            Golf Charity
          </Link>
          <div className="hidden items-center gap-6 text-sm text-white/85 md:flex">
            <a href="#how-it-works" className="transition hover:text-white">
              How It Works
            </a>
            <a href="#bento-highlights" className="transition hover:text-white">
              Highlights
            </a>
            <a href="#charity-impact" className="transition hover:text-white">
              Charity Impact
            </a>
            <Link href="/pricing" className="transition hover:text-white">
              Pricing
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-md border border-white/20 px-3 py-1.5 text-xs text-white/90 transition hover:border-white/40 hover:text-white"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-md bg-emerald-400 px-3 py-1.5 text-xs font-medium text-black transition hover:bg-emerald-300"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      <div className="absolute z-10 space-y-6 px-4 text-center">
        <h1 className="whitespace-pre-wrap text-5xl font-semibold text-white md:text-7xl">
          <span className="text-4xl font-thin italic md:text-5xl">
            Play Golf. Give Back.
            <br />
          </span>
          Win With Purpose
        </h1>
        <p className="text-sm text-primary/60 md:text-base">
          Enter monthly draws with your latest Stableford scores,
          <br />
          and fund meaningful charities with every subscription.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/signup"
            className="pointer-events-auto rounded-md bg-emerald-400 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-300"
          >
            Subscribe
          </Link>
          <Link
            href="/pricing"
            className="pointer-events-auto rounded-md border border-white/25 px-4 py-2 text-sm text-white hover:border-white/45"
          >
            View Plans
          </Link>
        </div>
      </div>
    </div>
  );
}

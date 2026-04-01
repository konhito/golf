import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/30 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">
            Golf Charity Subscription Platform
          </p>
          <p className="mt-2 text-sm text-white/60">
            Play with purpose. Win transparently. Give consistently.
          </p>
        </div>

        <nav className="flex flex-wrap gap-4 text-sm text-white/70">
          <Link href="/pricing" className="transition hover:text-white">
            Pricing
          </Link>
          <Link href="/charities" className="transition hover:text-white">
            Charities
          </Link>
          <Link href="/login" className="transition hover:text-white">
            Login
          </Link>
          <Link href="/signup" className="transition hover:text-white">
            Sign Up
          </Link>
        </nav>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-white/50">
        {new Date().getFullYear()} Golf Charity Platform. All rights reserved.
      </div>
    </footer>
  );
}

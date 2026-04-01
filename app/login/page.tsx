import Link from "next/link";
import { Suspense } from "react";
import { signInAction } from "@/app/actions";
import { AuthToast } from "@/components/auth/auth-toast";
import { SubmitButton } from "@/components/auth/submit-button";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; success?: string; verified?: string };
}) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-20">
      <Suspense fallback={null}>
        <AuthToast />
      </Suspense>
      <h1 className="text-3xl font-semibold">Login</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Continue your Golf Charity journey.
      </p>
      {searchParams.error && (
        <p className="mt-4 rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
          {searchParams.error}
        </p>
      )}
      <form action={signInAction} className="mt-6 space-y-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full rounded-md border bg-transparent px-3 py-2"
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full rounded-md border bg-transparent px-3 py-2"
          required
        />
        <SubmitButton loadingText="Signing in...">Sign In</SubmitButton>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">
        No account?{" "}
        <Link href="/signup" className="text-primary">
          Create one
        </Link>
      </p>
    </main>
  );
}

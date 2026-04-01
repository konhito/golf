import Link from "next/link";
import { Suspense } from "react";
import { signUpAction } from "@/app/actions";
import { createClient } from "@/lib/supabase/server";
import { AuthToast } from "@/components/auth/auth-toast";
import { SubmitButton } from "@/components/auth/submit-button";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: { error?: string; success?: string };
}) {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-20">
        <h1 className="text-3xl font-semibold">Create Account</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Configure Supabase env vars to enable signup.
        </p>
      </main>
    );
  }

  const supabase = await createClient();
  const { data: charities } = await supabase
    .from("charities")
    .select("id,name")
    .order("name", { ascending: true });

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-20">
      <Suspense fallback={null}>
        <AuthToast />
      </Suspense>
      <h1 className="text-3xl font-semibold">Create Account</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Subscribe, play, and support a cause.
      </p>
      {searchParams.error && (
        <p className="mt-4 rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
          {searchParams.error}
        </p>
      )}
      <form action={signUpAction} className="mt-6 space-y-4">
        <input
          name="fullName"
          placeholder="Full name"
          className="w-full rounded-md border bg-transparent px-3 py-2"
          required
        />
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
        <select
          name="charityId"
          className="w-full rounded-md border bg-transparent px-3 py-2"
          required
        >
          <option value="">Select charity</option>
          {(charities || []).map((charity) => (
            <option key={charity.id} value={charity.id}>
              {charity.name}
            </option>
          ))}
        </select>
        <input
          name="contribution"
          type="number"
          min={10}
          max={100}
          defaultValue={10}
          className="w-full rounded-md border bg-transparent px-3 py-2"
          required
        />
        <SubmitButton loadingText="Creating account...">Create Account</SubmitButton>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">
        Already have one?{" "}
        <Link href="/login" className="text-primary">
          Sign in
        </Link>
      </p>
    </main>
  );
}

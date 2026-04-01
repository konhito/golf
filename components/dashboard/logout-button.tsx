"use client";

import { signOutAction } from "@/app/actions";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

export function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <form action={signOutAction}>
      <button
        disabled={pending}
        className="rounded-md border px-3 py-2 text-sm font-medium transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Logging out...
          </>
        ) : (
          "Logout"
        )}
      </button>
    </form>
  );
}

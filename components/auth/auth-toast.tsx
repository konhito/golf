"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export function AuthToast() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;

    const error = searchParams.get("error");
    const success = searchParams.get("success");
    const verified = searchParams.get("verified");

    if (!error && !success && !verified) return;

    handled.current = true;

    if (error) toast.error(error);
    if (success) toast.success(success);
    if (verified) {
      toast.success("Email verified successfully. You can now sign in.");
    }

    const cleaned = new URLSearchParams(searchParams.toString());
    cleaned.delete("error");
    cleaned.delete("success");
    cleaned.delete("verified");

    const next = cleaned.toString()
      ? `${pathname}?${cleaned.toString()}`
      : pathname;

    router.replace(next, { scroll: false });
  }, [pathname, router, searchParams]);

  return null;
}

"use client";

import { signOutAction } from "@/app/actions";
import { LogOut, Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

export function AdminLogoutButton() {
  const { pending } = useFormStatus();

  return (
    <form
      action={signOutAction}
      className="inline"
    >
      <Button
        type="submit"
        disabled={pending}
        variant="outline"
        size="sm"
        className="flex items-center gap-2"
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Logging out...</span>
          </>
        ) : (
          <>
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </>
        )}
      </Button>
    </form>
  );
}

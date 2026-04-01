"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signUpAction(formData: FormData) {
  const supabase = await createClient();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") || "");
  const fullName = String(formData.get("fullName") || "").trim();
  const charityId = String(formData.get("charityId") || "");
  const contribution = Number(formData.get("contribution") || 10);

  if (!email || !password || !fullName) {
    redirect("/signup?error=Please%20fill%20in%20all%20required%20fields");
  }

  if (!email.includes("@")) {
    redirect("/signup?error=Please%20enter%20a%20valid%20email%20address");
  }

  const emailRedirectTo = process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}/login?verified=1`
    : undefined;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo,
    },
  });

  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }

  if (data.user?.id && charityId) {
    await supabase.from("user_charity").upsert({
      user_id: data.user.id,
      charity_id: charityId,
      percentage: Math.max(10, contribution),
    });
  }

  if (!data.session) {
    redirect(
      "/login?success=Account%20created.%20Verification%20email%20has%20been%20sent.%20Please%20check%20your%20inbox",
    );
  }

  redirect("/dashboard?success=Welcome%20to%20Golf%20Charity");
}

export async function signInAction(formData: FormData) {
  const supabase = await createClient();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    redirect("/login?error=Email%20and%20password%20are%20required");
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    const lowered = error.message.toLowerCase();
    if (lowered.includes("email") && lowered.includes("confirm")) {
      redirect(
        "/login?error=Please%20verify%20your%20email%20before%20logging%20in",
      );
    }
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }
  redirect("/dashboard?success=Logged%20in%20successfully");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function addScoreAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const score = Number(formData.get("score"));
  const date = String(formData.get("date"));

  if (score < 1 || score > 45) {
    redirect("/dashboard?error=Score%20must%20be%20between%201%20and%2045");
  }

  const { data: existing } = await supabase
    .from("scores")
    .select("id,date")
    .eq("user_id", user.id)
    .order("date", { ascending: false });

  await supabase.from("scores").insert({
    user_id: user.id,
    score,
    date,
  });

  if (existing && existing.length >= 5) {
    const oldest = [...existing].sort((a, b) =>
      a.date.localeCompare(b.date),
    )[0];
    if (oldest) {
      await supabase.from("scores").delete().eq("id", oldest.id);
    }
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

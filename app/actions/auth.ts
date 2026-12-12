"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "../../lib/supabase/config";
import { createSupabaseServerClient } from "../../lib/supabase/server";

const memberAttendancePath = "/account#attendance";

function getSafeNextPath(value: string) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return memberAttendancePath;
  }

  try {
    const url = new URL(value, "https://bme.invalid");
    return url.origin === "https://bme.invalid"
      ? `${url.pathname}${url.search}${url.hash}`
      : memberAttendancePath;
  } catch {
    return memberAttendancePath;
  }
}

export async function signInWithPassword(formData: FormData) {
  if (!getSupabaseConfig()) {
    redirect("/login?error=configuration");
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const nextPath = getSafeNextPath(String(formData.get("next") ?? ""));
  if (!email || !password) {
    redirect(`/login?error=invalid&next=${encodeURIComponent(nextPath)}`);
  }

  const supabase = await createSupabaseServerClient({ writable: true });
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    console.error("Supabase password sign-in failed", {
      code: error.code,
      status: error.status,
      message: error.message,
    });
    redirect(`/login?error=credentials&next=${encodeURIComponent(nextPath)}`);
  }

  redirect(nextPath);
}

export async function requestPasswordReset(formData: FormData) {
  if (!getSupabaseConfig()) {
    redirect("/forgot-password?error=configuration");
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email) {
    redirect("/forgot-password?error=invalid");
  }

  const supabase = await createSupabaseServerClient({ writable: true });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl.replace(/\/$/, "")}/auth/callback?next=%2Freset-password`,
  });

  if (error) {
    console.error("Supabase password reset request failed", {
      code: error.code,
      status: error.status,
      message: error.message,
    });
    redirect("/forgot-password?error=request");
  }

  redirect("/forgot-password?message=sent");
}

export async function updatePassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  if (password.length < 8) {
    redirect("/reset-password?error=password");
  }
  if (password !== confirmPassword) {
    redirect("/reset-password?error=mismatch");
  }

  const supabase = await createSupabaseServerClient({ writable: true });
  const { data: { user }, error: sessionError } = await supabase.auth.getUser();
  if (sessionError) {
    console.error("Supabase password reset session check failed", {
      code: sessionError.code,
      status: sessionError.status,
      message: sessionError.message,
    });
    redirect("/forgot-password?error=expired");
  }
  if (!user) redirect("/forgot-password?error=expired");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    console.error("Supabase password update failed", {
      code: error.code,
      status: error.status,
      message: error.message,
    });
    redirect("/reset-password?error=update");
  }

  redirect("/login?message=password-updated");
}

export async function signUp(formData: FormData) {
  if (!getSupabaseConfig()) {
    redirect("/sign-up?error=configuration");
  }

  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const fullName = `${firstName} ${lastName}`.trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!firstName || !lastName || firstName.length > 40 || lastName.length > 40 || !email) {
    redirect("/sign-up?error=invalid");
  }
  if (password.length < 8) {
    redirect("/sign-up?error=password");
  }
  if (password !== confirmPassword) {
    redirect("/sign-up?error=mismatch");
  }

  const supabase = await createSupabaseServerClient({ writable: true });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { first_name: firstName, last_name: lastName, full_name: fullName },
      emailRedirectTo: `${siteUrl.replace(/\/$/, "")}/auth/callback`,
    },
  });

  if (error) {
    console.error("Supabase password sign-up failed", {
      code: error.code,
      status: error.status,
      message: error.message,
    });
    redirect("/sign-up?error=signup");
  }

  if (data.session) {
    redirect(memberAttendancePath);
  }

  redirect("/sign-up?message=check-email");
}

export async function signOut() {
  if (!getSupabaseConfig()) {
    redirect("/login?error=configuration");
  }

  const supabase = await createSupabaseServerClient({ writable: true });
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(`Unable to sign out: ${error.message}`);
  }

  redirect("/login?message=signed-out");
}

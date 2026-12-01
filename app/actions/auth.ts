"use server";

import { redirect } from "next/navigation";
import { getSupabaseConfig } from "../../lib/supabase/config";
import { createSupabaseServerClient } from "../../lib/supabase/server";

export async function signIn(formData: FormData) {
  if (!getSupabaseConfig()) {
    redirect("/login?error=configuration");
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) {
    redirect("/login?error=invalid");
  }

  const supabase = await createSupabaseServerClient({ writable: true });
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/login?error=credentials");
  }

  redirect("/account");
}

export async function signUp(formData: FormData) {
  if (!getSupabaseConfig()) {
    redirect("/sign-up?error=configuration");
  }

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!fullName || !email || !password) {
    redirect("/sign-up?error=invalid");
  }
  if (password.length < 8) {
    redirect("/sign-up?error=password");
  }

  const supabase = await createSupabaseServerClient({ writable: true });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${siteUrl}/auth/callback`,
    },
  });

  if (error) {
    redirect("/sign-up?error=signup");
  }
  if (!data.session) {
    redirect("/login?message=check-email");
  }

  redirect("/account");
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

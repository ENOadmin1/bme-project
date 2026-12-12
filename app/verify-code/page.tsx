import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { verifyEmailCode } from "../actions/auth";
import BmeLogo from "../components/bme-logo";
import { getSupabaseConfig } from "../../lib/supabase/config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Verify Email | BME — Body Mind Energy",
};

type VerifyCodePageProps = {
  searchParams: Promise<{
    error?: string;
    flow?: string;
    next?: string;
  }>;
};

export default async function VerifyCodePage(props: VerifyCodePageProps) {
  const searchParams = await props.searchParams;
  const email = (await cookies()).get("bme-pending-otp-email")?.value;
  const flow = searchParams.flow === "signup" ? "signup" : "login";
  const configured = Boolean(getSupabaseConfig());
  const errorMessage =
    searchParams.error === "configuration"
      ? "Email sign-in is not configured yet. Please try again later."
      : searchParams.error === "invalid"
        ? "That code is invalid or expired. Check the email and try again, or request a new code."
        : null;

  return (
    <main className="auth-page">
      <section className="auth-card auth-card-compact" aria-labelledby="verify-title">
        <Link className="brand auth-brand" href="/" aria-label="BME home"><BmeLogo /></Link>
        <p className="eyebrow"><span /> Verify your email</p>
        <h1 id="verify-title">Enter your code.</h1>

        {email && configured ? (
          <>
            <p className="auth-intro">
              We sent a six-digit code to <strong>{email}</strong>. Enter it below to {flow === "signup" ? "finish creating your account" : "sign in"}.
            </p>
            {flow === "signup" && (
              <p className="auth-hint">After verification, you’ll be signed in and taken to your member account. BME staff records gym check-ins after confirming your membership is active.</p>
            )}
            {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
            <form className="auth-form" action={verifyEmailCode}>
              <input type="hidden" name="flow" value={flow} />
              <input type="hidden" name="next" value={searchParams.next ?? ""} />
              <label htmlFor="token">Six-digit email code</label>
              <input
                id="token"
                name="token"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                minLength={6}
                maxLength={6}
                required
                autoFocus
              />
              <button className="button button-primary" type="submit">Verify and continue</button>
            </form>
            <p className="auth-hint">If the email isn’t in your inbox, check spam, then request another code from the sign-in or sign-up page.</p>
          </>
        ) : (
          <>
            <p className="auth-intro">This verification request expired or is no longer available. Request a new code to continue.</p>
            {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
            {!configured && <p className="auth-notice" role="status">Supabase isn’t configured yet. Please try again later.</p>}
          </>
        )}

        <p className="auth-switch"><Link href="/login">Back to sign in</Link> · <Link href="/sign-up">Create an account</Link></p>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { requestSignInCode } from "../actions/auth";
import BmeLogo from "../components/bme-logo";
import MemberQrScanner from "../components/member-qr-scanner";
import { getSupabaseConfig } from "../../lib/supabase/config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Member Login | BME — Body Mind Energy",
};

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
    next?: string;
  }>;
};

export default async function LoginPage(props: LoginPageProps) {
  const searchParams = await props.searchParams;
  const configured = Boolean(getSupabaseConfig());
  const errorMessage =
    searchParams.error === "configuration"
      ? "Member login is not configured yet. Add the Supabase settings described in the README."
      : searchParams.error === "callback"
        ? "We couldn’t complete the email verification. The link may have expired; request a fresh email."
        : searchParams.error === "session"
          ? "Your BME session expired. Please sign in again."
          : searchParams.error === "code"
            ? "We couldn’t send a sign-in code. Check the email address and try again shortly."
            : searchParams.error === "code-expired"
              ? "Your verification request expired. Request a new email code and try again."
              : searchParams.error === "invalid"
                ? "Enter your email address to continue."
                : null;
  const infoMessage =
    searchParams.message === "signed-out"
      ? "You’ve been signed out."
      : searchParams.message === "password-updated"
        ? "Your password was updated. Sign in using a one-time email code."
        : null;

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <aside className="auth-story">
          <Link className="brand auth-brand" href="/" aria-label="BME home"><BmeLogo /></Link>
          <p className="eyebrow"><span /> Your BME community</p>
          <h1>Show up for your <em>whole self.</em></h1>
          <p>Manage your BME membership, update your training profile, track workouts, and build a routine for your whole self.</p>
          <div className="auth-pillars" aria-label="Body, Mind, Energy">
            <span>01 / Body</span><span>02 / Mind</span><span>03 / Energy</span>
          </div>
          <Link className="auth-home-link" href="/">Back to BME</Link>
        </aside>

        <section className="auth-card" aria-labelledby="login-title">
          <p className="eyebrow"><span /> Member access</p>
          <h2 id="login-title">Welcome back.</h2>
          <p className="auth-intro">Enter your email and we’ll send you a one-time sign-in code.</p>

          {!configured && (
            <p className="auth-notice" role="status">
              Supabase isn’t configured yet. Add the required environment variables to enable member accounts.
            </p>
          )}
          {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
          {infoMessage && <p className="auth-notice" role="status">{infoMessage}</p>}

          <form className="auth-form" action={requestSignInCode}>
            <input type="hidden" name="next" value={searchParams.next ?? ""} />
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required disabled={!configured} />
            <button className="button button-primary" type="submit" disabled={!configured}>Email me a sign-in code</button>
          </form>

          <MemberQrScanner />
          <p className="auth-switch">New to BME? <Link href="/sign-up">Create an account</Link></p>
        </section>
      </div>
    </main>
  );
}

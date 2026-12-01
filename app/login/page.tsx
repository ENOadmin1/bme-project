import Link from "next/link";
import { signIn } from "../actions/auth";
import { getSupabaseConfig } from "../../lib/supabase/config";

export const dynamic = "force-dynamic";

type LoginPageProps = {
  searchParams: {
    error?: string;
    message?: string;
  };
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  const configured = Boolean(getSupabaseConfig());
  const errorMessage =
    searchParams.error === "configuration"
      ? "Member login is not configured yet. Add the Supabase settings described in the README."
      : searchParams.error === "credentials"
        ? "We couldn’t sign you in with those details. Check your email and password, then try again."
        : searchParams.error === "invalid"
          ? "Enter your email and password to continue."
          : null;
  const infoMessage =
    searchParams.message === "check-email"
      ? "Your account is ready for verification. Check your inbox for the confirmation link, then sign in."
      : searchParams.message === "signed-out"
        ? "You’ve been signed out."
        : null;

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <Link className="brand auth-brand" href="/" aria-label="BME home">BME<span>.</span></Link>
        <p className="eyebrow"><span /> Your BME community</p>
        <h1 id="login-title">Welcome back.</h1>
        <p className="auth-intro">Log in to your BME member account.</p>

        {!configured && (
          <p className="auth-notice" role="status">
            Supabase isn’t configured yet. Add the required environment variables to enable member accounts.
          </p>
        )}
        {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
        {infoMessage && <p className="auth-notice" role="status">{infoMessage}</p>}

        <form className="auth-form" action={signIn}>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required disabled={!configured} />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required disabled={!configured} />
          <button className="button button-primary" type="submit" disabled={!configured}>Log in</button>
        </form>

        <p className="auth-switch">New to BME? <Link href="/sign-up">Create an account</Link></p>
        <Link className="auth-home-link" href="/">Back to BME</Link>
      </section>
    </main>
  );
}

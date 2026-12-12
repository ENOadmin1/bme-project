import Link from "next/link";
import { signUp } from "../actions/auth";
import BmeLogo from "../components/bme-logo";
import { getSupabaseConfig } from "../../lib/supabase/config";

export const dynamic = "force-dynamic";

type SignUpPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

export default async function SignUpPage(props: SignUpPageProps) {
  const searchParams = await props.searchParams;
  const configured = Boolean(getSupabaseConfig());
  const errorMessage =
    searchParams.error === "configuration"
      ? "Member accounts aren’t configured yet. Add the Supabase settings described in the README."
      : searchParams.error === "invalid"
        ? "Enter your first and last name and a valid email address."
        : searchParams.error === "password"
          ? "Choose a password with at least 8 characters."
          : searchParams.error === "mismatch"
            ? "The passwords don’t match. Please try again."
            : searchParams.error === "signup"
              ? "We couldn’t create your account. Check your details and try again, or contact BME for help."
              : null;

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="signup-title">
        <Link className="brand auth-brand" href="/" aria-label="BME home"><BmeLogo /></Link>
        <p className="eyebrow"><span /> Begin your BME journey</p>
        <h1 id="signup-title">Join BME.</h1>
        <p className="auth-intro">Create your member account with your email and a password. You’ll go to your account’s attendance section after signing up.</p>

        {!configured && (
          <p className="auth-notice" role="status">
            Supabase isn’t configured yet. Add the required environment variables to enable member accounts.
          </p>
        )}
        {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
        {searchParams.message === "check-email" && (
          <p className="auth-notice" role="status">
            Check your inbox for the email confirmation link. After confirming your email, you’ll be signed in and taken to your member account.
          </p>
        )}

        <form className="auth-form" action={signUp}>
          <div className="auth-name-fields">
            <div>
              <label htmlFor="firstName">First name</label>
              <input id="firstName" name="firstName" type="text" autoComplete="given-name" maxLength={40} required disabled={!configured} />
            </div>
            <div>
              <label htmlFor="lastName">Last name</label>
              <input id="lastName" name="lastName" type="text" autoComplete="family-name" maxLength={40} required disabled={!configured} />
            </div>
          </div>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required disabled={!configured} />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required disabled={!configured} />
          <label htmlFor="confirmPassword">Confirm password</label>
          <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required disabled={!configured} />
          <p className="auth-hint">Use at least 8 characters. Keep your password private.</p>
          <button className="button button-primary" type="submit" disabled={!configured}>Create member account</button>
        </form>

        <p className="auth-switch">Already a member? <Link href="/login">Log in</Link></p>
        <Link className="auth-home-link" href="/">Back to BME</Link>
      </section>
    </main>
  );
}

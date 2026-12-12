import Link from "next/link";
import { signUp } from "../actions/auth";
import BmeLogo from "../components/bme-logo";
import { getSupabaseConfig } from "../../lib/supabase/config";

export const dynamic = "force-dynamic";

type SignUpPageProps = {
  searchParams: Promise<{
    error?: string;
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
        : searchParams.error === "signup"
          ? "Supabase couldn’t send your verification code. Check the email and confirm that email sign-ups are enabled."
          : null;

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="signup-title">
        <Link className="brand auth-brand" href="/" aria-label="BME home"><BmeLogo /></Link>
        <p className="eyebrow"><span /> Begin your BME journey</p>
        <h1 id="signup-title">Join BME.</h1>
        <p className="auth-intro">Create your member account. We’ll email a one-time code to verify your address and sign you in. After verification, you’ll go to your account’s attendance section.</p>

        {!configured && (
          <p className="auth-notice" role="status">
            Supabase isn’t configured yet. Add the required environment variables to enable member accounts.
          </p>
        )}
        {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}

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
          <p className="auth-hint">No password needed. Enter the six-digit code from your email to finish signing up.</p>
          <button className="button button-primary" type="submit" disabled={!configured}>Email me a verification code</button>
        </form>

        <p className="auth-switch">Already a member? <Link href="/login">Log in</Link></p>
        <Link className="auth-home-link" href="/">Back to BME</Link>
      </section>
    </main>
  );
}

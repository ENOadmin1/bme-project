import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "../actions/auth";
import { getSupabaseConfig } from "../../lib/supabase/config";
import { createSupabaseServerClient } from "../../lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  if (!getSupabaseConfig()) {
    redirect("/login?error=configuration");
  }

  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) {
    throw new Error(`Unable to verify your BME session: ${error.message}`);
  }
  if (!user) {
    redirect("/login");
  }

  const fullName = user.user_metadata?.full_name;
  const displayName = typeof fullName === "string" && fullName.trim() ? fullName : "BME member";

  return (
    <main className="account-page">
      <header className="account-header">
        <Link className="brand" href="/" aria-label="BME home">BME<span>.</span></Link>
        <form action={signOut}>
          <button className="account-signout" type="submit">Log out</button>
        </form>
      </header>

      <section className="account-content">
        <p className="eyebrow"><span /> Body · Mind · Energy</p>
        <h1>Welcome, <em>{displayName}.</em></h1>
        <p className="account-email">Signed in as {user.email ?? "your BME account"}.</p>
        <p className="account-intro">Your BME account is ready. Explore the ways we help you build strength, move better, reduce stress, and develop healthy habits for life.</p>

        <div className="account-pillars">
          <article>
            <span>01 — BODY</span>
            <h2>Move with strength.</h2>
            <p>Explore aerobics, strength training, and yoga for movement, mobility, and confidence.</p>
            <Link href="/#programs">Explore programs <span>↗</span></Link>
          </article>
          <article>
            <span>02 — MIND</span>
            <h2>Make room to reset.</h2>
            <p>Build a calmer, more informed approach to wellbeing with yoga and practical education.</p>
            <Link href="/#education">Explore BME Talks <span>↗</span></Link>
          </article>
          <article>
            <span>03 — ENERGY</span>
            <h2>Build habits for life.</h2>
            <p>Take small, sustainable steps toward healthy routines that support your everyday life.</p>
            <Link href="/#approach">Our approach <span>↗</span></Link>
          </article>
        </div>
      </section>
    </main>
  );
}

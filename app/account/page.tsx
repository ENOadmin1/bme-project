import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "../actions/auth";
import BmeLogo from "../components/bme-logo";
import PrintButton from "../components/print-button";
import PwaInstallButton from "../components/pwa-install-button";
import MemberProfileEditor from "../components/member-profile-editor";
import WorkoutTracker from "../components/workout-tracker";
import { getSupabaseConfig } from "../../lib/supabase/config";
import { getMiddlewareAuthUser } from "../../lib/supabase/auth-context";
import { getRequestOrigin, isLocalSiteOrigin } from "../../lib/request-origin";
import { createQrCodeDataUrl } from "../../lib/qr-code";
import { getLagosDate, getMembershipStatus, getRemainingValidityDays } from "../../lib/membership-dates";
import { createSupabaseServerClient } from "../../lib/supabase/server";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export const dynamic = "force-dynamic";

type AccountPageProps = {
  searchParams?: Promise<{
    profile?: string;
    membership?: string;
    setup?: string;
    workout?: string;
    error?: string;
  }>;
};

function recoverAccountQuery<Result extends { data: unknown; error: unknown }>(
  query: PromiseLike<Result>,
): Promise<Result | {
  data: null;
  error: { code: string; message: string };
}> {
  return Promise.resolve(query).then(
    (result) => result,
    () => ({
      data: null,
      error: { code: "NETWORK_ERROR", message: "Account data request failed." },
    }),
  );
}

function formatClassDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeZone: "Africa/Lagos",
  }).format(new Date(`${value}T12:00:00+01:00`));
}

function getRouteSvgPath(value: unknown) {
  if (!Array.isArray(value)) return "";
  const points = value.filter((point): point is { latitude: number; longitude: number } =>
    typeof point === "object"
    && point !== null
    && "latitude" in point
    && "longitude" in point
    && typeof point.latitude === "number"
    && typeof point.longitude === "number",
  );
  if (points.length < 2) return "";
  const latitudes = points.map((point) => point.latitude);
  const longitudes = points.map((point) => point.longitude);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);
  return points.map((point, index) => {
    const x = 8 + ((point.longitude - minLon) / (maxLon - minLon || 1)) * 84;
    const y = 92 - ((point.latitude - minLat) / (maxLat - minLat || 1)) * 84;
    return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

export default async function AccountPage(props: AccountPageProps) {
  const searchParams = (await props.searchParams) ?? {};
  if (!getSupabaseConfig()) {
    redirect("/login?error=configuration");
  }

  const user = await getMiddlewareAuthUser();
  if (!user) {
    redirect("/login");
  }
  const supabase = await createSupabaseServerClient();

  const fullName = user.user_metadata?.full_name;
  const displayName = typeof fullName === "string" && fullName.trim() ? fullName : "BME member";
  const [
    { data: memberProfile, error: profileError },
    { data: workouts, error: workoutError },
    { data: membership, error: membershipError },
    { data: payments, error: paymentsError },
    { data: attendance, error: attendanceError },
  ] = await Promise.all([
    recoverAccountQuery(
      supabase
        .from("member_profiles")
        .select("full_name, phone, age, sex, weight_kg, height_cm, goal, experience, training_days, limitations")
        .eq("member_id", user.id)
        .maybeSingle(),
    ),
    recoverAccountQuery(
      supabase
        .from("workout_sessions")
        .select("id, activity, duration_seconds, steps, distance_meters, average_heart_rate, notes, route_points, created_at")
        .eq("member_id", user.id)
        .order("created_at", { ascending: false })
        .limit(20),
    ),
    recoverAccountQuery(
      supabase
        .from("member_memberships")
        .select("member_number, member_name, qr_token, plan_name, status, starts_at, expires_at")
        .eq("member_id", user.id)
        .maybeSingle(),
    ),
    recoverAccountQuery(
      supabase
        .from("member_payments")
        .select("id, plan_name, amount_ngn, payment_method, payment_status, received_at, note")
        .eq("member_id", user.id)
        .order("received_at", { ascending: false })
        .limit(10),
    ),
    recoverAccountQuery(
      supabase
        .from("member_attendance")
        .select("id, checked_in_at, workout_type")
        .eq("member_id", user.id)
        .order("checked_in_at", { ascending: false })
        .limit(10),
    ),
  ]);
  const missingProfileTable = profileError?.code === "42P01" || profileError?.code === "PGRST205";
  const missingProfilePhoneColumn = (
    profileError?.code === "42703" || profileError?.code === "PGRST204"
  ) && /\bphone\b/i.test(profileError.message);
  const missingWorkoutTable = workoutError?.code === "42P01" || workoutError?.code === "PGRST205";
  const missingAttendanceTable = attendanceError?.code === "42P01" || attendanceError?.code === "PGRST205";
  const missingAttendanceWorkoutColumn = (
    attendanceError?.code === "42703" || attendanceError?.code === "PGRST204"
  ) && /\bworkout_type\b/i.test(attendanceError.message);
  let attendanceLoadError = attendanceError;
  let attendanceRows: Array<{
    id: string;
    checked_in_at: string;
    workout_type?: string | null;
  }> = attendance ?? [];
  if (missingAttendanceWorkoutColumn) {
    const fallbackAttendance = await recoverAccountQuery(
      supabase
        .from("member_attendance")
        .select("id, checked_in_at")
        .eq("member_id", user.id)
        .order("checked_in_at", { ascending: false })
        .limit(10),
    );
    attendanceLoadError = fallbackAttendance.error;
    attendanceRows = fallbackAttendance.data ?? [];
  }
  const missingPaymentStatusColumn = (
    paymentsError?.code === "42703" || paymentsError?.code === "PGRST204"
  ) && /\bpayment_status\b/i.test(paymentsError.message);
  let paymentLoadError = paymentsError;
  let paymentRows: Array<{
    id: string;
    plan_name: string;
    amount_ngn: number;
    payment_method: string;
    payment_status?: string | null;
    received_at: string;
    note: string | null;
  }> = payments ?? [];
  if (missingPaymentStatusColumn) {
    const fallbackPayments = await recoverAccountQuery(
      supabase
        .from("member_payments")
        .select("id, plan_name, amount_ngn, payment_method, received_at, note")
        .eq("member_id", user.id)
        .order("received_at", { ascending: false })
        .limit(10),
    );
    paymentLoadError = fallbackPayments.error;
    paymentRows = fallbackPayments.data ?? [];
  }
  const missingMembershipTables = [membershipError, paymentsError, attendanceError].some(
    (queryError) => queryError?.code === "42P01" || queryError?.code === "PGRST205",
  );
  const queryErrors = [
    ["training profile", profileError],
    ["workout history", workoutError],
    ["membership pass", membershipError],
    ["payment history", paymentLoadError],
    ["attendance history", attendanceLoadError],
  ] as const;
  const unavailableResources = queryErrors
    .filter(([, error]) =>
      error
      && error.code !== "42P01"
      && error.code !== "PGRST205"
      && !(error === profileError && missingProfilePhoneColumn),
    )
    .map(([resource]) => resource);
  let membershipOrigin: string | null = null;
  let membershipQr: string | null = null;
  let membershipQrUnavailable = false;
  if (membership) {
    try {
      membershipOrigin = await getRequestOrigin();
      membershipQr = await createQrCodeDataUrl(
        `${membershipOrigin}/admin/members/check-in?token=${membership.qr_token}`,
        240,
      );
    } catch {
      membershipQrUnavailable = true;
    }
  }
  const membershipSiteIsLocal = membershipOrigin ? isLocalSiteOrigin(membershipOrigin) : false;
  const membershipStatus = membership
    ? getMembershipStatus(membership.status, membership.starts_at, membership.expires_at)
    : "inactive";
  const remainingValidityDays = membership
    ? getRemainingValidityDays(membership.expires_at)
    : null;

  return (
    <main className="account-page">
      <header className="account-header">
        <Link className="brand" href="/" aria-label="BME home"><BmeLogo /></Link>
        <div className="account-header-actions">
          {user.app_metadata?.role === "admin" && <Link className="account-admin-link" href="/admin">Manage website</Link>}
          <PwaInstallButton />
          <form action={signOut}>
            <button className="account-signout" type="submit">Log out</button>
          </form>
        </div>
      </header>

      <section className="account-content">
        <p className="eyebrow"><span /> Body · Mind · Energy</p>
        <h1>Welcome, <em>{displayName}.</em></h1>
        <p className="account-email">Signed in as {user.email ?? "your BME account"}.</p>
        <p className="account-intro">Your membership, training profile, and workout tools—together in one private space.</p>

        {searchParams.error === "admin" && <p className="account-notice account-notice-error" role="alert">Your account does not have admin access yet. Ask the Supabase project owner to run the one-time role grant in <code>supabase/grant-admin-role.sql</code> for your sign-in email, then sign out and back in so the updated role reaches your session.</p>}
        {unavailableResources.length > 0 && (
          <p className="account-notice account-notice-error" role="alert">
            Some account information could not be loaded: {unavailableResources.join(", ")}. Refresh the page; if the problem continues, contact BME staff. Other account sections may still be available.
          </p>
        )}
        {(searchParams.profile === "setup" || missingProfileTable) && (
          <p className="account-notice" role="status">The training profile needs its private Supabase table. Run <code>supabase/member-profiles.sql</code> in your Supabase SQL Editor, then save your profile.</p>
        )}
        {missingProfilePhoneColumn && (
          <p className="account-notice account-notice-error" role="alert">
            Your member profile database needs the latest phone-field update. Run the current <code>supabase/member-profiles.sql</code> in the Supabase SQL Editor; it is safe to rerun.
          </p>
        )}
        {(searchParams.workout === "setup" || missingWorkoutTable) && (
          <p className="account-notice" role="status">Workout tracking needs its private Supabase table. Run <code>supabase/member-workouts.sql</code> in your Supabase SQL Editor.</p>
        )}
        {(searchParams.membership === "setup" || missingMembershipTables) && (
          <p className="account-notice" role="status">Membership passes need their secure tables. Run <code>supabase/member-memberships.sql</code> in your Supabase SQL Editor.</p>
        )}
        {missingAttendanceWorkoutColumn && (
          <p className="account-notice" role="status">To view workout types with attendance history, rerun <code>supabase/member-memberships.sql</code> in the Supabase SQL Editor.</p>
        )}
        {searchParams.profile === "success" && <p className="account-notice" role="status">Your profile was updated.</p>}
        {searchParams.profile === "invalid" && <p className="account-notice account-notice-error" role="alert">Check your name and profile values. Age, measurements, and training days must be within the ranges shown on the form.</p>}
        {searchParams.workout === "saved" && <p className="account-notice" role="status">Your workout was saved to your private account.</p>}
        {searchParams.workout === "invalid" && <p className="account-notice account-notice-error" role="alert">The workout details could not be saved. Check the duration and measurements, then try again.</p>}

        <nav className="member-area-categories" aria-label="Member area categories">
          <a href="#membership"><span>01</span><strong>Membership pass</strong><small>Number, status, and QR</small></a>
          <a href="#profile"><span>02</span><strong>Training profile</strong><small>Your goals and details</small></a>
          <a href="#workouts"><span>03</span><strong>Workout tracking</strong><small>Log and measure sessions</small></a>
          <a href="#attendance"><span>04</span><strong>Attendance &amp; payments</strong><small>Your visits and membership payments</small></a>
        </nav>

        {membership && (
          <section className="account-panel member-pass printable-member-pass" id="membership">
            <div className="member-pass-copy">
              <div className="member-pass-brand"><BmeLogo /></div>
              <span className="member-pass-chip" aria-hidden="true" />
              <p className="eyebrow"><span /> Your BME membership pass</p>
              <h2>{membership.member_number}</h2>
              <p>{membership.member_name || displayName}</p>
              <p><strong>Plan:</strong> {membership.plan_name || "Not assigned"}</p>
              <p className="member-pass-status"><strong>Status</strong><span className={`membership-status membership-status-${membershipStatus}`}>{membershipStatus}</span></p>
              <p><strong>Starts:</strong> {membership.starts_at ? formatClassDate(membership.starts_at) : "Not recorded"}</p>
              {membership.expires_at && <p><strong>Valid until:</strong> {formatClassDate(membership.expires_at)}</p>}
              {remainingValidityDays !== null && <p><strong>Validity remaining:</strong> {remainingValidityDays} {remainingValidityDays === 1 ? "day" : "days"} (including today)</p>}
              <p className="member-form-note">Show this QR code to BME staff. Only signed-in staff can view your membership details or record attendance.</p>
              {membershipQrUnavailable && (
                <p className="account-notice account-notice-error" role="alert">
                  Your membership number is available, but the QR code could not be generated. Ask BME staff to look up your membership manually.
                </p>
              )}
              {membershipSiteIsLocal
                ? <p className="member-pass-print-warning">Printing is enabled after BME is deployed on its public HTTPS address. The current QR only works on this computer.</p>
                : membershipQr && <PrintButton label="Print membership pass" />}
            </div>
            {membershipQr && (
              <img className="member-pass-qr" src={membershipQr} alt={`Private check-in QR code for membership ${membership.member_number}`} />
            )}
          </section>
        )}
        {!membership && (
          <section className="account-panel member-pass member-pass-pending" id="membership">
            <div className="member-pass-copy">
              <div className="member-pass-brand"><BmeLogo /></div>
              <span className="member-pass-chip" aria-hidden="true" />
              <p className="eyebrow"><span /> Membership status</p>
              <h2>{membershipError && !missingMembershipTables ? "Membership pass unavailable" : "Membership pass"}</h2>
              <p className="member-pass-status"><strong>Status</strong><span className="membership-status membership-status-pending">{missingMembershipTables ? "Not set up" : membershipError ? "Unavailable" : "Pending assignment"}</span></p>
              <p className="member-form-note">
                {missingMembershipTables
                  ? "BME needs to set up the membership tables before a status can be shown. Run supabase/member-memberships.sql in the Supabase SQL Editor."
                  : membershipError
                    ? "Your membership details are temporarily unavailable. Refresh the page or ask BME staff to verify your membership."
                    : "Your account does not have a membership pass yet. Ask a BME administrator to review it in Member Management."}
              </p>
            </div>
          </section>
        )}

        <div className="account-tools">
          {!profileError && (
            <MemberProfileEditor
              memberName={displayName}
              profile={memberProfile}
              startEditing={searchParams.profile === "invalid"}
            />
          )}

          <WorkoutTracker />
        </div>

        <section className="account-panel account-list-panel" id="attendance">
          <p className="eyebrow"><span /> Member history</p>
          <h2>Attendance and payments</h2>
          <div className="member-attendance-history">
            <h3>Recent gym check-ins</h3>
            {missingAttendanceTable
              ? <p>Attendance history is not set up yet. BME needs to run <code>supabase/member-memberships.sql</code>.</p>
              : attendanceLoadError
                ? <p>Attendance history is temporarily unavailable. Refresh the page or contact BME staff.</p>
                : attendanceRows.length === 0
                ? <p>No check-ins recorded yet. Once BME confirms your membership is active, show your QR pass to staff. Your recorded visits will appear here.</p>
                : attendanceRows.map((visit) => (
                  <p key={visit.id}>
                    {formatClassDate(String(visit.checked_in_at).slice(0, 10))}
                    {visit.workout_type ? ` · ${visit.workout_type}` : ""}
                  </p>
                ))}
          </div>
          <div className="member-attendance-history">
            <h3>Membership payments</h3>
            {paymentLoadError && !missingMembershipTables
              ? <p>Payment history is temporarily unavailable. Refresh the page or contact BME staff.</p>
              : paymentRows.length === 0 && <p className="member-form-note">Verified online payments and payments recorded by BME staff will appear here.</p>}
            {paymentRows.map((payment) => (
              <article className="member-list-item" key={payment.id}>
                <div>
                  <strong>{payment.plan_name} · NGN {Number(payment.amount_ngn).toLocaleString("en-NG")}</strong>
                  <span>{formatClassDate(String(payment.received_at).slice(0, 10))} · {payment.payment_method}</span>
                  {"payment_status" in payment && payment.payment_status === "pending" && <span>Awaiting Paystack confirmation</span>}
                  {"payment_status" in payment && payment.payment_status === "failed" && <span>Payment was not completed</span>}
                  {payment.note && <p>{payment.note}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="account-panel account-list-panel">
          <p className="eyebrow"><span /> Workout history</p>
          <h2>Your recent workouts</h2>
          {workoutError && !missingWorkoutTable
            ? <p>Workout history is temporarily unavailable. Refresh the page or contact BME staff.</p>
            : !missingWorkoutTable && (!workouts || workouts.length === 0) && <p className="member-form-note">Workouts you track will appear here. Your workout data is private to your account.</p>}
          {!workoutError && workouts?.map((workout) => (
            <article className="member-list-item" key={workout.id}>
              <div>
                <strong>{workout.activity}</strong>
                <span>{formatClassDate(String(workout.created_at).slice(0, 10))} · {Math.floor(workout.duration_seconds / 60)} min</span>
                <span>
                  {[
                    workout.steps !== null ? `${Number(workout.steps).toLocaleString()} steps` : null,
                    workout.distance_meters !== null ? `${(Number(workout.distance_meters) / 1000).toFixed(2)} km` : null,
                    workout.average_heart_rate !== null ? `${workout.average_heart_rate} bpm average` : null,
                  ].filter(Boolean).join(" · ") || "No sensor metrics recorded"}
                </span>
                {Array.isArray(workout.route_points) && workout.route_points.length > 1 && (
                  <svg className="workout-history-route" viewBox="0 0 100 100" role="img" aria-label="Saved GPS route">
                    <path d={getRouteSvgPath(workout.route_points)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {workout.notes && <p>{workout.notes}</p>}
              </div>
            </article>
          ))}
        </section>

        <section className="account-panel account-list-panel">
          <p className="eyebrow"><span /> Member resources</p>
          <h2>Build your BME routine</h2>
          <div className="resource-grid">
            <article><strong>Body</strong><p>Build a routine with strength, cardio, mobility, or boxing. Start at a manageable pace and allow time for rest.</p><Link href="/fitness">Explore fitness ↗</Link></article>
            <article><strong>Mind</strong><p>Make room for reflection, learning, and mindful movement. BME activities are educational and do not replace professional care.</p><Link href="/wellness">Explore wellness ↗</Link></article>
            <article><strong>Energy</strong><p>Support your day with steady habits around movement, sleep, hydration, and recovery—without chasing quick fixes.</p><Link href="/coach">Ask about coaching ↗</Link></article>
          </div>
        </section>
      </section>
    </main>
  );
}

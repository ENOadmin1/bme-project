# BME — Body, Mind, Energy

The BME website is built with Next.js and Supabase Auth.

The site has dedicated pages for Fitness, Wellness, Membership, Book a Coach, Education, Online Programmes, BME Talks, Media, Community, Corporate Wellness, Shop, About, and Contact, alongside the homepage and member account pages.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Add your Supabase project URL to `NEXT_PUBLIC_SUPABASE_URL` and its publishable key to `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Legacy anon keys are also accepted via `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never put a Supabase secret or service-role key in the browser or commit it to the repository.
4. Set `NEXT_PUBLIC_SITE_URL` to the origin where the app runs, such as `http://localhost:3000`.
5. In Supabase Authentication URL settings, set the Site URL to that origin and add both `${NEXT_PUBLIC_SITE_URL}/auth/callback` and `${NEXT_PUBLIC_SITE_URL}/auth/callback?next=%2Freset-password` to the allowed redirect URLs.
6. Run `npm run dev`.

Member authentication uses email and password. New members enter their name, email, and a password of at least eight characters. If email confirmation is enabled in Supabase, they must follow the confirmation link before they are signed in and taken to `/account#attendance`. Existing members sign in at `/login`; the page also links to password recovery.

In Supabase **Authentication → Email Templates → Confirm signup**, use the confirmation link (`{{ .ConfirmationURL }}`), not a one-time code (`{{ .Token }}`). The password-recovery email should also use a confirmation link. Configure reliable email delivery (custom SMTP is recommended before public launch). Recovery links return through `/auth/callback` and open the new-password form; allow the recovery redirect URL above.

## Member dashboard

Members can view their membership pass and status, manage their training profile, and track workouts from `/account`. Class booking and the separate progress log are not currently exposed in the member dashboard; contact BME to confirm class availability.

## Member training profiles

Run `supabase/member-profiles.sql` in the Supabase SQL Editor to enable optional phone, age, sex, weight, height, training goal, experience, weekly availability, and movement-limitations fields. Members enter height in feet and additional inches; the existing database column continues to store centimeters for compatibility. After saving, the profile displays as a private overview and members can reopen the editor to make changes. BMI is an informational estimate; the adult reference guide is not intended for people under 20 and is not medical advice. Members control what they share. Row-level security lets each member read and update only their own profile; accounts with the trusted `app_metadata.role = "admin"` claim can read profiles at `/admin/members` so BME can plan classes and coaching. Treat profile information as confidential and use it only for exercise planning. It is not a medical record or a substitute for professional medical advice.

## Membership passes, payments, and attendance

Run `supabase/member-memberships.sql` after `supabase/member-profiles.sql`. It adds a sequential `BME-000001`-style number and random QR token to existing and newly registered accounts, plus private membership, manual payment, and attendance tables with row-level security. Published plans are Daily — 24-hour access (NGN 1,500), 7 days — flexible access (NGN 6,000, selected within two weeks), 21 days — consecutive access (NGN 11,000), Monthly — one calendar month (NGN 17,000), 31 days — flexible access (NGN 25,000, selected within two months), and 3 months — consecutive access (NGN 40,000). WhatsApp plan requests remain available. Paystack test checkout is available after its migration and server-only credentials are configured; live payments are disabled. Verified online payments appear in member history but an admin must review and activate the membership at `/admin/members`, setting the correct start and expiry dates. Members and staff see the recorded start date and remaining calendar validity in the account, admin, and check-in views; days remaining count both today and the expiry date. Older records keep a blank start date until an admin records it. Flexible-day schedules and remaining visit-day balances are still coordinated manually; attendance check-ins are not yet deducted from a flexible-day allowance. The login page includes a staff check-in shortcut that requests camera access after it is clicked and opens the protected check-in flow after scanning a pass; staff authentication is still required. Camera scanning requires browser permission and HTTPS in production; localhost works for development. Only active memberships whose start date has arrived and whose expiry date has not passed can be checked in. During QR check-in, staff choose a workout type and record it with the attendance event. To update an existing database’s allowed activity list, run `supabase/update-member-workout-types.sql` or rerun `supabase/member-memberships.sql`.

## Install BME and track workouts

Run `supabase/member-workouts.sql` in the Supabase SQL Editor to enable private workout history. The signed-in account page can be installed from a supported mobile browser as a PWA. Workout tracking is opt-in and runs only while a workout is active: members can log activity and duration, estimate steps from phone motion, record GPS distance, optionally save their GPS route, and connect compatible Bluetooth heart-rate monitors where the browser supports Web Bluetooth. Phone step counts are estimates. Browser, device, Bluetooth, permission, and background-execution support varies; keep the app open during a workout. GPS routes are private to the member and are not available to admins. Workout data is private to the member. Use a secure HTTPS deployment for mobile sensor permissions.

The music shortcut opens YouTube Music separately. YouTube Music does not offer a supported public embedded streaming player for this app to play its catalogue inside the BME dashboard; in-app streaming would require a provider-supported integration or licensing arrangement.

## Manage shop products

Run `supabase/shop-management.sql` in the Supabase SQL Editor. It creates the product catalogue, seeds the current BME products and prices, creates the public product-image bucket, and applies row-level security so only admins can change products or upload images.

Grant admin access only to trusted staff accounts. In `supabase/grant-admin-role.sql`, replace the example email with the exact Supabase Auth sign-in email, then run the script as the project owner in Supabase SQL Editor. It updates the protected `raw_app_meta_data` claim used by the website and its Row Level Security policies, and stops if the account does not exist. Do not grant the role through User Metadata; users can edit their own User Metadata. After a successful grant, the user must sign out and back in so the new claim is included in the session.

Open `/admin/shop` to create products, edit descriptions and NGN prices, change display order, publish or hide items, and upload JPG, PNG, or WebP images up to 5 MB. Open `/admin/members` to review training profiles members choose to share. Product images are public for storefront display; uploads and catalogue changes are restricted to admins. The ordinary website uses the Supabase publishable key; the Paystack server routes require a server-only service-role key and never expose it to the browser.

## Manage website content

Run `supabase/site-content.sql` in the Supabase SQL Editor to enable the website content manager and public media bucket. Open `/admin` (or `/admin/content`) to edit shared contact details, the homepage, featured programs, page headings and introductions, page catalogues, and membership prices. Catalogue entries include editable descriptions and an availability status. Changes are saved to Supabase and read by the public site. The current content editor uses the existing site layout; it does not rearrange page sections.

The `/coach` page includes an editable coaching service catalogue with delivery modes, durations, packages, and proposed NGN prices. Update these values under **Admin → Page catalogues → Coaching services**. Coaching enquiries and booking requests open an email draft; they do not reserve a time, store an appointment, or take payment. BME must confirm the coach, schedule, final price, and payment arrangement. The lead coach portrait is marked “photo coming soon”; role cards remain previews rather than named staff profiles until BME supplies verified coach names, qualifications, and photos. The coach page does not display or link to a coach phone/WhatsApp number.

If Supabase is temporarily unreachable, public pages use the bundled default site copy and log the connection failure on the server. Admin content updates require Supabase to be available.

The `/shop` cart saves in the visitor's browser and opens a WhatsApp order message addressed to the number configured in the website settings. BME confirms availability, delivery fees, and payment instructions in chat. The site does not take payment or reserve inventory.

The wider BME brief includes current, planned, and potential offerings. Each page labels catalogue items as available, enquiry-only, coming soon, or future development. Do not treat all catalogue entries as live services, stocked products, or scheduled events.

Membership prices are denominated in NGN. The site can display approximate conversions using exchange-rate data; converted amounts are estimates.

## Cloudflare Zaraz analytics

The site asks visitors to opt in to analytics before sending either of these Zaraz events:

- `bme_page_view` with only the public `page_path`.
- `bme_contact_click` with only the public `page_path` and a `channel` value of `whatsapp`, `email`, or `phone`.

Visitors can reject analytics or change their choice later using **Privacy choices**. The choice is stored in their browser. Tracking is skipped on member account, authentication, payment, and admin routes, and unless a visitor opts in. Event payloads never include query strings, link text, member details, cart contents, attendance, workout data, or payment values. Contact clicks count a click, not a completed message, call, or email. If Zaraz is not enabled or unavailable, the site continues normally and sends no events.

The app's `POST /api/zaraz-events` endpoint accepts only these event names and fields, rejects private paths and extra properties, and writes the approved values to the `bme_website_events` Workers Analytics Engine dataset. It requires the `BME_ANALYTICS_INGEST_TOKEN` Worker secret as a bearer token. Set a strong random value as a secret on the deployed `bme-project` Worker; configure the same value as the `Authorization: Bearer …` header on each Zaraz HTTP Request action. Keep it out of source control and never put it in browser code or chat.

To finish setup in Cloudflare, enable Zaraz for the domain, add its HTTP Request tool, and create two event-name triggers: `bme_page_view` and `bme_contact_click`. Point each action to `https://bodymindenergyfitness.com/api/zaraz-events` using POST and `Content-Type: application/json`. The page-view action body should contain only `{"event_name":"bme_page_view","page_path":"{{ client.page_path }}"}`; the contact-click action should contain only `{"event_name":"bme_contact_click","page_path":"{{ client.page_path }}","channel":"{{ client.channel }}"}`. The site does not send anything until the visitor opts in. Do not configure Google destinations or automatic collection of account or sensitive form data. Analytics Engine starts storing data only after the Worker is deployed, the secret and Zaraz actions are configured, and visitors opt in; configuration history cannot recover past visits.

## Paystack test checkout

Run `supabase/paystack-test-payments.sql` after `supabase/member-memberships.sql`. The migration allows Paystack payment records and keeps paid, pending, and failed states in the member's payment history. The Paystack integration accepts **test secret keys only** (`sk_test_...`); live keys are rejected. Set `PAYSTACK_TEST_MODE_ENABLED=true`, `PAYSTACK_SECRET_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` as server-only environment variables in `.env.local` for local work or in Vercel Preview for testing. Do not enable these in Production. Never prefix secrets with `NEXT_PUBLIC_`, commit their values, or send secret keys in chat.

Configure the Paystack test webhook to `https://<your-site>/api/paystack/webhook`. Membership checkout uses the current plan and NGN amount from the server-managed site content, and the callback verifies the transaction directly with Paystack before recording it as paid. Duplicate webhook deliveries are safe. A verified payment appears in the member and admin histories but does not activate the membership; an admin must review the plan and dates and activate it manually. This prevents a test checkout or flexible-day plan from granting access before BME confirms the applicable terms. Shop checkout, live payments, and automatic renewals remain disabled.

## Go-live checklist

Before launching this update, rerun `supabase/member-memberships.sql` in the existing Supabase project so the new `starts_at` column and its admin update permission are present; existing memberships are deliberately not backfilled with guessed start dates. For a new setup, apply the scripts from the `supabase` directory in the Supabase SQL Editor: `member-profiles.sql`, `member-memberships.sql`, `paystack-test-payments.sql`, `member-workouts.sql`, `member-data.sql`, `shop-management.sql`, and `site-content.sql`. Run `update-membership-plans.sql` afterward only if a `public` row already exists in `site_content`; without that row, the website uses its default plans. Run `update-fitness-programs.sql` after deploying the updated code if the `public` content row already exists, so the editable homepage and category introductions show the current programme descriptions. Run `update-member-workout-types.sql` to refresh activity options on an existing attendance table. Grant the intended staff account using `grant-admin-role.sql`, then have that user sign out and back in.

### Deploy this project to Cloudflare Workers

This project uses vinext to run its Next.js application on Cloudflare Workers. vinext is in beta; run `npx vinext check` and review any compatibility warnings before launch. The production source branch is `main`.

1. Connect the `ENOadmin1/bme-project` GitHub repository to two separate Workers Builds, both using the production branch `main`. Create `bme-project-response-store` with build command `npm run build:vinext` and deploy command `npm run deploy:response-store`. Create `bme-project` with build command `npm run build:vinext` and deploy command `npm run deploy:vinext` only. Deploy the response-store project first; do not combine its deploy command with the main project because Cloudflare enforces each Build project's Worker name.
2. In **Workers Builds → Settings → Build variables and secrets**, set the following public values for the Production build in both projects. The helper project also builds the app configuration, so it needs the same values. `cloudflare.config.ts` uses them for the main Worker's runtime bindings, so they do not need to be duplicated in Dashboard runtime settings. Use values from the same Supabase project that contains the BME tables. The publishable key is public; never put a Supabase secret or service-role key in a `NEXT_PUBLIC_` variable.

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-supabase-publishable-key>
   NEXT_PUBLIC_SITE_URL=https://bodymindenergyfitness.com
   ```

3. Confirm `bodymindenergyfitness.com` is listed as an active zone in the Cloudflare account that will own the site. Its public DNS currently points to Cloudflare nameservers; do not change nameservers unless the Cloudflare dashboard specifically requires it. If Cloudflare asks for a nameserver change, first confirm the existing DNS records—especially MX and TXT records used for email—are present in the destination zone. The domain registration can remain with its current registrar.
4. Attach `bodymindenergyfitness.com` to the deployed Worker under **Settings → Domains & Routes**.
5. In Supabase Authentication URL settings, set the Site URL to `https://bodymindenergyfitness.com` and add both allowed redirect URLs:
   - `https://bodymindenergyfitness.com/auth/callback`
   - `https://bodymindenergyfitness.com/auth/callback?next=%2Freset-password`
   Keep email/password sign-up enabled and set the **Confirm signup** and **Reset password** templates to use their email confirmation links, not one-time codes.
6. After the domain is active and the Worker has deployed, check `/login`, `/membership`, and `/shop`, then create a member account with a password and sign in. If email confirmation is enabled, verify the confirmation link returns to the site and opens the account attendance section. Attendance appears after staff records a check-in for an active membership. Test password recovery.

Do not configure Paystack test credentials in Production. The ignored local `.env.local` file only configures this computer; it does not configure Cloudflare. Keep all service-role and Paystack keys in Worker runtime secrets, never in the Git repository or build variables.

Set the deployed `/auth/callback` and password-recovery callback URLs in Supabase Auth settings, configure email delivery, then test membership status, QR check-in, and mobile workout permissions on the deployed site. QR scans and phone sensors require the HTTPS origin to work from members' phones.

Membership requests can still go to WhatsApp. Paystack test checkout is separate from live payments; shop checkout, automatic renewals, and in-app music streaming are not part of this release.

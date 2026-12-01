# bme-project
BME (Body Mind Energy) gym website project

## Member accounts

Sign-up, login, and the protected `/account` member area use Supabase Auth.

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. In the Supabase project API settings, copy the Project URL and public anon key into `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never use a `service_role` key in this website.
4. Set `NEXT_PUBLIC_SITE_URL` to the app origin, such as `http://localhost:3000`.
5. In Supabase Authentication URL settings, set the Site URL to that origin and add `${NEXT_PUBLIC_SITE_URL}/auth/callback` to the allowed redirect URLs.
6. Restart the Next.js development server after editing `.env.local`.

New members sign up with their name, email, and password. When Supabase email confirmation is enabled, members must follow the confirmation email before logging in. Unauthenticated visitors to `/account` are redirected to `/login`.

## Member accounts

Login and sign-up use Supabase Auth. To enable them:

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. In the Supabase project API settings, copy the Project URL and the public anon key into `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never use a `service_role` key in this website.
4. Set `NEXT_PUBLIC_SITE_URL` to the origin where the app runs, such as `http://localhost:3000`.
5. In Supabase Authentication URL settings, set the Site URL to the same origin and allow the `/auth/callback` redirect path.
6. Restart the Next.js development server after changing `.env.local`.

New members sign up with their name, email, and password. If email confirmation is enabled in Supabase, they must follow the confirmation email before logging in. Signed-in members can visit `/account`; unauthenticated visitors are sent to `/login`.

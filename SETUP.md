# KindPath NDIS provider landing-page template

KindPath is fictional demonstration content. Replace the brand, services, locations, contact details, testimonials, policies, registration wording, and imagery permissions before publishing.

## Portfolio deployment

Portfolio mode is the safe default. It blocks search indexing, disables analytics,
prevents Supabase and CRM writes, removes live fictional contact actions, and keeps
the enquiry flow interactive without storing or forwarding submitted details.

1. Copy `.env.example` to `.env.local`.
2. Keep `NEXT_PUBLIC_PORTFOLIO_DEMO=true`.
3. Set `NEXT_PUBLIC_SITE_URL` to the final Vercel URL or custom portfolio subdomain.
4. Push the project to a GitHub repository without `.env.local`.
5. Import the repository into Vercel and add the same two public environment variables.
6. Link the deployment from a portfolio case study as a fictional concept.

Do not set portfolio mode to `false` unless the project is being adapted for a
verified provider with reviewed claims, policies, consent language, contact details,
data storage and operational processes.

## Lead storage

1. Create a Supabase project in the Australian region that suits the provider's requirements.
2. Run `supabase/migrations/001_leads.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and add the server-only project URL and service-role key.
4. Keep the service-role key on the server. It must never use a `NEXT_PUBLIC_` prefix.

Without Supabase credentials, the form runs in clearly labelled demo mode and does not persist submissions.

## GoHighLevel or Pipedrive

Set `CRM_WEBHOOK_URL` to a secure automation endpoint and optionally add `CRM_WEBHOOK_SECRET`. A lead is saved to Supabase first, then forwarded with an idempotency key. Failed CRM deliveries remain marked `pending` in Supabase for later retry.

## Meta Ads and GA4

The page records UTM parameters, `fbclid`, `_fbc`, and `_fbp` with each accepted lead. It exposes browser-side `generate_lead` and Meta `Lead` events after the server accepts a valid submission. Add analytics scripts only through a consent-aware implementation, verify the final privacy notice, and test events in GA4 DebugView and Meta Events Manager before launch.

## Production checklist

- Replace every item marked example, fictional, demo, or placeholder.
- Confirm all service and registration claims with the provider.
- Add reviewed privacy, accessibility, feedback, complaints, and incident pages.
- Configure bot protection and rate limiting at the hosting edge.
- Set data retention, deletion, access-control, and breach-response procedures.
- Test keyboard use, screen readers, zoom, reduced motion, form errors, and mobile layouts.
- Verify consent requirements for analytics and advertising cookies.

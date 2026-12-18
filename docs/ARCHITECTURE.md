# MVP architecture

## Proposed stack

- **Web:** Next.js, TypeScript, Tailwind CSS.
- **API and AI services:** Python and FastAPI.
- **Data and authentication:** PostgreSQL and Supabase Auth.
- **Object storage:** Private bucket storage for original files and public storage/CDN for watermarked previews.
- **Hosting:** Vercel for the web app; choose backend hosting during implementation.
- **Payments:** Razorpay is a candidate for Indian payments, pending merchant onboarding.

This is a starting proposal. Keep the first release as a straightforward application rather than splitting it into microservices.

## Main components

```mermaid
flowchart TD
    Customer[Customer] --> Web[Next.js web app]
    Architect[Architect] --> Web
    Admin[Admin] --> Web
    Web --> Auth[Supabase Auth]
    Web --> API[FastAPI]
    API --> DB[(PostgreSQL)]
    API --> Storage[Object storage]
    API --> Payments[Payment provider]
    API --> Recs[Recommendation service]
```

The browser must not receive a public URL to an original design package. The API checks the authenticated user’s completed purchase before issuing a short lived download link.

## Core data model

- `users`: account identity, contact details, and role.
- `architect_profiles`: architect details and verification state.
- `projects`: architect-owned project descriptions, specifications, and publication state.
- `project_images`: preview asset references and image types.
- `design_packages`: project package price, license terms, and deliverable metadata.
- `purchases`: buyer, package, payment state, amount, and a snapshot of license/price terms.
- `file_access`: authorized download audit records.
- `wishlists`: saved projects.
- `customization_requests`: paid or negotiated changes linked to a purchase and architect.

One project may offer multiple packages. Purchases link to a package and preserve the terms that applied when the order was placed.

## Protected file flow

1. Architect submits watermarked public previews and original package files separately.
2. Original files are stored in a private bucket.
3. Customer completes payment; the server validates the payment event and records the purchase.
4. Customer requests a download while authenticated.
5. The API confirms purchase ownership and package entitlement, records access, and issues a short lived signed URL.

Watermarks and access checks deter casual copying but cannot prevent screenshots or redistribution after a buyer downloads a file.

## Delivery sequence

1. Repository foundation and documentation.
2. Homepage and responsive UI foundation.
3. Authentication and roles.
4. Architect profile and project submission.
5. Catalogue, search, and filters.
6. Purchases and protected file access.
7. AI assisted recommendations.
8. MVP hardening and release.

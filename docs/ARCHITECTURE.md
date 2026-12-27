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
    Web --> AgentAPI[Virtual agent API]
    AgentAPI --> Model[LLM provider]
    AgentAPI --> CatalogTools[Allowlisted catalogue tools]
    CatalogTools --> API
```

The browser must not receive a public URL to an original design package. The API checks the authenticated user’s completed purchase before issuing a short lived download link.

## Customer design assistant

The floating chat control is the entry point to a conversational design assistant. It should help a visitor describe their home requirements and move from the conversation into matching public listings. Keep the model behind a server API; never send a provider secret to the browser.

### First release responsibilities

- Ask for useful requirements when needed: plot dimensions and units, bedroom count, kitchen layout, bathroom count, number of floors, budget range, preferred style, and optional location or climate context.
- Search and filter public catalogue records through allowlisted server tools. Return listing IDs and verified facts so the interface can link directly to matching design pages and browse filters.
- Explain the Infraconn approach and the information shown on each listing.
- Offer a contact handoff when a visitor needs a human or the catalogue cannot answer.
- Work without sign-in for public browsing. Do not collect contact details unless a visitor chooses to contact the team.

### Tool boundary and answer rules

- `search_designs`: accepts structured public-catalogue filters and returns matching listing summaries.
- `get_design_details`: returns approved public facts for one listing, including its architect, specifications, and package preview information.
- `explain_platform`: answers from approved product and purchase-flow content.
- `contact_handoff`: returns the contact page or a prefilled email link.
- The model may choose and explain these tools, but tools enforce their own input validation and only expose public data. The agent cannot authorize purchases, open protected downloads, change listing records, or promise construction suitability.
- If a fact is absent, say it is unavailable and offer the contact route. Do not invent prices, drawings, licensing terms, architect credentials, code compliance, Vastu compliance, or buildability guidance.

### Deployment shape

1. The Next.js widget sends a conversation turn to a same-origin API endpoint. The endpoint forwards it to a separately hosted FastAPI virtual-agent service.
2. FastAPI loads provider credentials from server environment variables, calls the model, and executes only the allowlisted catalogue and content tools.
3. The service returns a concise answer, optional listing references, and suggested next actions. The frontend renders cards and links from those references.
4. Add rate limits, input size limits, request timeouts, and basic operational logging before public launch. Do not log raw personal details by default.

The frontend is deployed on Vercel. A FastAPI host and model provider have not yet been selected or configured, so the current chat launcher remains a local browsing helper until those services and secrets exist.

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
7. Conversational catalogue assistant and AI assisted recommendations.
8. MVP hardening and release.

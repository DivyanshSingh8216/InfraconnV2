# Product requirements

## Vision

InfraconnV2 helps customers find architectural designs that fit their needs and helps architects monetize their work. Over time, the platform can add AI tools that help architects adapt existing projects and create designs from scratch.

## MVP users

- **Customers** discover projects, compare specifications, purchase design packages, and request paid customization.
- **Architects** create professional profiles, publish project listings, set package terms, and supply protected files.
- **Admins** verify architects, review listings, and handle platform operations.

## Customer requirements

### P0 — MVP foundation

- Register and sign in.
- Browse a catalogue of approved architectural projects.
- Search and filter by relevant requirements such as area, budget, style, bedrooms, and floors.
- View public preview images, basic project specifications, architect profile, package price, and license terms.
- Purchase a design package.
- View purchases and access the package files included in each purchase.

### Later priorities

- Conversational design assistant that turns home requirements into public catalogue filters and explains verified listing information (P1).
- AI assisted recommendations based on structured customer requirements (P1).
- Wishlist (P1).
- Separately paid customization requests to the architect (P1).
- Reviews from verified purchasers (P2).

## Architect requirements

### P0 — MVP foundation

- Register an architect account and create a professional profile.
- Submit projects with descriptions and basic specifications.
- Upload public preview images and private original design files.
- Set package prices and license terms.
- Submit projects for admin review before publication.

### Later priorities

- Sales dashboard and revenue tracking (P1).
- Manage customization requests (P1).
- AI design assistant (future phase).

## Admin requirements

- Verify architect accounts.
- Review and approve or reject submitted listings.
- Manage users, purchases, complaints, commissions, and platform settings.

## Design visibility and purchase rules

Before purchase, customers can see watermarked preview images and basic project information. Complete floor plans, detailed elevations, construction drawings, CAD/source files, and other package deliverables remain private. A successful purchase grants the package under its stated license. Customization is priced separately.

## AI scope

The on-site design assistant should make browsing feel conversational. It can ask about plot dimensions, bedrooms, kitchen layout, bathrooms, floors, budget, and style, then search the public catalogue and link to matching designs. It can explain the platform’s approach using approved product information and offer a human contact handoff.

The first virtual agent should use allowlisted server tools over structured catalogue data. Keep model credentials on the server. The agent must not reveal purchased files, invent listing details or package terms, or give construction-suitability guarantees. When catalogue facts are missing, it should say so and offer the contact page. Do not train a custom model for the initial release. Future generated concepts must be reviewed by a qualified professional before construction use.

### Conversational assistant acceptance criteria

- The visitor can start without creating an account.
- The assistant can turn plain-language home requirements into the current browse filters and show relevant public design cards.
- Every claimed specification or price comes from an approved public listing record.
- The visitor can continue browsing, open a listing, or contact the team from the conversation.
- The interface clearly handles unavailable information and service errors without fabricating an answer.

## Non-functional requirements

- Enforce access rules on the server for every protected package download.
- Validate uploaded file types and sizes.
- Keep records of purchases and protected file access.
- Provide responsive and accessible customer and architect experiences.
- Never store credentials or production secrets in source control.

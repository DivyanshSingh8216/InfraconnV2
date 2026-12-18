# InfraconnV2

An architecture marketplace where people can discover architectural projects and purchase design packages from architects. The long term vision includes AI tools that help architects adapt existing designs and create new concepts.

## Product status

The MVP focuses on public design discovery, architect listings, package purchases, and protected access to purchased files. See [the product requirements](docs/PRD.md) and [the architecture](docs/ARCHITECTURE.md).

## MVP principles

- Public pages show watermarked previews and project specifications.
- Original drawings and source files remain private until a verified purchase.
- Customization is a separately paid service.
- Recommendations begin with structured matching and can add AI assistance later.
- AI generated concepts require professional review before construction use.

## Planned stack

- Next.js, TypeScript, and Tailwind CSS for the web application.
- Python and FastAPI for backend APIs and future AI services.
- PostgreSQL and Supabase Auth for application data and authentication.
- Private object storage for design package files.
- Razorpay is under consideration for Indian payments, subject to merchant onboarding.

Technology choices will be confirmed during implementation based on repository constraints.

## Development

The initial customer-facing homepage lives in `frontend/`. See its README for local setup. Never commit credentials or production secrets. Use environment variables for local and deployed configuration.

## Documentation

- [Product requirements](docs/PRD.md)
- [MVP architecture](docs/ARCHITECTURE.md)

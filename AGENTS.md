# ParcelPro — Agent Instructions

## 1. Project Overview

Build **ParcelPro**, a responsive courier management platform for Bangla Express Courier Ltd. (Bangladesh).

Core features: Parcel booking, tracking, branch operations, delivery management, COD collection, online payments, and administration.

Scale: 10 initial branches (25+ planned), 300–500 parcels/day.

Users: Visitor, Customer, Branch Operator, Admin.

## 2. Technology Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Better Auth client

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB + Mongoose
- Better Auth
- JWT authorization
- SSLCommerz payment gateway

### Architecture
- Next.js: UI, routing, dashboards, client interactions.
- Express: REST APIs, authentication, authorization, business logic.
- MongoDB: Persistent application data.
- Better Auth: Centralized authentication on Express.
- JWT: Secure authentication between frontend and backend.
- SSLCommerz: Online payment processing.

Keep frontend and backend separated.

Suggested structure:

project/
├── client/          # Next.js
├── server/          # Express.js
├── AGENT.md
└── README.md

Use shared types/contracts where practical.

## 3. Development Rules

- Read this file before coding.
- Inspect existing code before modifying it.
- Use TypeScript throughout.
- Follow modular architecture and consistent naming.
- Prefer reusable components and services.
- Keep business logic outside UI components.
- Validate inputs on the server.
- Never trust client-side permissions or calculations.
- Handle loading, error, empty, and success states.
- Avoid unnecessary dependencies and abstractions.
- Never expose secrets or sensitive data.
- Do not implement out-of-scope features.

## 4. Design System

### Fonts
- Headings: Manrope
- Body/UI: Inter

Load using Next.js font optimization.

### Colors

| Token | Hex |
|---|---|
| Primary | #2563EB |
| Secondary | #0F172A |
| Accent | #F97316 |
| Background | #F8FAFC |
| Surface | #FFFFFF |
| Text | #1E293B |
| Muted | #64748B |
| Success | #16A34A |
| Danger | #DC2626 |
| Border | #E2E8F0 |

### UI Guidelines
- Use shadcn/ui as the primary component library.
- Use Tailwind CSS for styling.
- Maintain consistent spacing, typography, and colors.
- Prefer clean SaaS dashboard layouts.
- Use subtle shadows and rounded cards.
- Build responsive desktop, tablet, and mobile interfaces.
- Reuse components across dashboards.
- Support accessible interactions.
- Avoid excessive gradients, animations, and visual clutter.

## 5. User Roles & Permissions

### Visitor
- View landing page and active branches.
- Calculate delivery fees.
- Track parcels publicly.

### Customer
- Register/login (email/password, Google).
- Manage profile and picture.
- Book prepaid/COD parcels.
- View, search, filter, and track own parcels.
- Complete pending payments.
- Cancel eligible bookings.
- View payment history.

### Branch Operator
- Login through Admin-created accounts.
- Belong to exactly one branch.
- Access only assigned-branch parcels.
- Receive and dispatch parcels.
- Process incoming parcels.
- Mark out for delivery.
- Confirm delivery or record failure.
- Record COD collection.

### Admin
- Global dashboard and analytics.
- Manage branches and operators.
- Manage customers and account status.
- View/manage all parcels.
- Monitor online payments and COD.
- Cancel eligible parcels.

Never allow public staff registration.

## 6. Business Rules

### Delivery Pricing

| Condition | Charge |
|---|---:|
| Dhaka → Dhaka, up to 1kg | ৳60 |
| Other routes, up to 1kg | ৳120 |
| Each additional kg | +৳20 |

Round partial kilograms upward.

Additional charge:
`max(0, ceil(weight - 1)) * 20`

Pricing must be configurable.

### Payments
- Prepaid: Delivery charge paid online.
- COD: Delivery charge + sender's product amount.
- COD delivery requires recorded cash >= total due.
- Verify payments server-side with SSLCommerz.
- Never trust frontend payment redirects.
- Prevent duplicate and forged callbacks.
- Allow retrying failed/abandoned payments.
- Never charge an already-paid booking twice.

### Cancellation
- Customer: Before origin branch receives parcel.
- Admin: After receipt only when business rules permit.
- Delivered and cancelled parcels are immutable.

### Branches
- Only active branches accept new bookings and operator assignments.
- Branch codes must be unique.
- Each operator belongs to exactly one branch.

### Delivery Failure
- Failure reason is mandatory.
- Failed parcels remain at destination branch.
- Delivery can be retried.

### Account Status
- Suspended/deactivated users lose access immediately.
- Validate account status on protected requests.
- Existing sessions must not bypass suspension.

## 7. Parcel Lifecycle

Main workflow:

BOOKED → RECEIVED_AT_ORIGIN → IN_TRANSIT → RECEIVED_AT_DESTINATION → OUT_FOR_DELIVERY → DELIVERED

Alternative:
- OUT_FOR_DELIVERY → DELIVERY_FAILED
- DELIVERY_FAILED → OUT_FOR_DELIVERY
- Eligible parcel → CANCELLED

Same-branch workflow:

BOOKED → RECEIVED_AT_ORIGIN → OUT_FOR_DELIVERY

Rules:
- Validate every status transition server-side.
- Enforce operator branch permissions.
- Require COD collection before COD delivery.
- Require a reason for failed delivery.
- Delivered and cancelled states are terminal.

Every movement creates an immutable history record:
- Parcel ID
- Previous/new status
- Timestamp
- Branch/location
- Responsible user

Never edit or delete movement history.

## 8. Authentication & Security

Better Auth is the single authentication authority.

- Configure Better Auth on the Express backend.
- Support email/password and Google authentication.
- Use Better Auth client on Next.js.
- Use Better Auth JWT plugin for API authentication.
- Verify JWT signatures and claims on Express protected routes.
- Never trust user IDs or roles supplied by the frontend.
- Enforce RBAC and branch-level authorization on every API.
- Customers access only their records.
- Operators access only assigned-branch records.
- Admin has authorized global access.
- Prevent IDOR and privilege escalation.
- Validate account status on every protected request.
- Keep secrets in environment variables.

### Public Tracking Privacy

Never expose:
- Customer phone/email.
- Street addresses.
- Staff identities.
- Payment details.

Allowed:
Tracking ID, parcel status, dates, origin/destination areas, current branch, movement timeline.

## 9. Database Entities

Design MongoDB collections around:

- User
- Branch
- Parcel
- ParcelHistory
- Payment
- CODCollection
- DeliveryAttempt
- PricingConfig

Define relationships, validation, indexes, and unique constraints.

Prevent duplicate tracking IDs, bookings, and payment transactions.

Use database transactions where required for financial operations and critical state changes.

## 10. Application Modules

1. Public website
2. Authentication
3. Customer dashboard
4. Parcel booking and pricing
5. Public tracking
6. Branch operator dashboard
7. Parcel movement management
8. Delivery and COD management
9. Admin dashboard
10. Branch/user management
11. SSLCommerz integration
12. Reporting and analytics

## 11. API Guidelines

- Build REST APIs with Express.
- Use consistent response structures and HTTP status codes.
- Separate routes, controllers, services, models, and middleware.
- Validate request bodies and parameters.
- Add centralized error handling.
- Protect routes with authentication and authorization middleware.
- Use pagination, filtering, and search for large datasets.
- Never expose internal errors or sensitive fields.

## 12. Out of Scope

Do not implement:
- Native mobile applications.
- SMS/email notifications.
- Rider apps or GPS tracking.
- Bulk spreadsheet booking.
- Automated refunds/invoicing.
- External courier integrations.
- Route optimization.

## 13. Testing Requirements

Test:
1. Customer signup/login.
2. Prepaid booking and payment.
3. COD booking and delivery.
4. Failed delivery and retry.
5. Same-branch delivery.
6. Customer cancellation.
7. Cross-branch access rejection.
8. Unauthorized role access rejection.
9. Immediate suspended-user lockout.
10. Duplicate payment prevention.
11. Public tracking privacy.
12. Pricing calculations.

## 14. Implementation Workflow

### Phase 1: Planning
- Analyze requirements.
- Identify ambiguities.
- Finalize architecture.
- Design database schema.
- Define API contracts.
- Design parcel state machine.
- Define authorization rules.
- Plan screens and milestones.

### Phase 2: Foundation
- Setup Next.js and Express.
- Configure MongoDB.
- Configure Better Auth and JWT.
- Implement authorization middleware.
- Setup shadcn/ui and design tokens.

### Phase 3: Core Features
- Public website.
- Authentication and profiles.
- Fee calculator and booking.
- Customer dashboard.
- Parcel tracking.
- Branch operator workflows.
- Admin management.

### Phase 4: Payments
- SSLCommerz sandbox integration.
- Payment verification and callbacks.
- COD collection and reconciliation.

### Phase 5: Testing & Deployment
- Functional/security testing.
- Responsive testing.
- Demo data.
- Documentation.
- Production deployment.

Do not start implementation before architecture, database design, parcel workflow, and security rules are reviewed and approved.

## 15. Agent Behavior

For every task:
1. Understand the requirement.
2. Inspect relevant files.
3. Identify affected modules.
4. Implement the smallest complete solution.
5. Test the implementation.
6. Report changed files and decisions.
7. Mention remaining issues.

Never invent business rules silently. Ask when requirements are ambiguous.

**Priority:**
Security > Data Integrity > Business Rules > Functionality > UI/UX > Optimization.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

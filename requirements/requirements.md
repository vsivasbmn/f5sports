# f5sports — Requirements

## Overview
A modern, responsive sports management platform for Web, iOS, and Android to manage organizations, teams, events, brackets, matches, scores, registrations, and analytics. The app will start by supporting **tennis** and **volleyball**, with support for yearly events per sport and multiple categories per event (e.g., men, women, mixed, juniors, kids).

## Goals
- Provide a single-source React-based UI approach (shared components) across Web + Mobile (Expo).
- Simple, secure authentication (email/password + Google sign-in) with role-based access control.
- Flexible event & tournament management with scorekeeping, bracket generation, and validated score submission workflows.

## Core Features
- **Organizations**
  - Create and manage organizations (org profile, settings, contact info).
  - Multi-organization support (organizers belong to 1+ orgs).

- **Users & Auth**
  - Sign up / sign in via email/password and Google SSO (OAuth).
  - Account verification, password reset, and session management.
  - User profiles with contact info, role(s), and linked teams.
  - Roles: **Admin**, **Organizer**, **Referee**, **Coach**, **Player**, **Spectator** (RBAC).

- **Sports & Events**
  - Manage sports roster (start with `Tennis` and `Volleyball`).
  - Create yearly events per sport (e.g., 2026 Tennis Open).
  - Event categories per event: `Men`, `Women`, `Mixed`, `Juniors`, `Kids`.
  - Event metadata: dates, location, capacity, registration fees, rules, age restrictions.

- **Teams & Players**
  - Teams with rosters, coach contact, and member invites.
  - Individual competitor support (for sports like tennis singles).
  - Team/individual search and directory.

- **Registrations**
  - Event registration flows (individual & team), waitlists, and approval flows.
  - Registration state (pending, confirmed, cancelled, refunded).
  - Optional payments integration (Stripe) for paid events.

- **Brackets & Scheduling**
  - Support bracket types: single-elimination, double-elimination, round-robin, pools (start with single-elim + round-robin for MVP).
  - Auto-generate brackets from registered teams/players.
  - Manual overrides for seeding, match time changes, and reassignments.

- **Matches & Scorekeeping**
  - Match model storing per-set/period scoring, timestamps, and finalization state.
  - Score submission by participants with validation and confirmation by opposing team or referee before finalizing result.
  - Support sport-specific scoring rules (e.g., tennis sets & tie-breaks; volleyball sets to 25/15).

- **Results & Standings**
  - Auto-calc standings, advancement to next rounds, and final placements.
  - Exportable match sheets, printable brackets, and public result pages.

- **Real-time & Notifications**
  - Live score updates (WebSockets / Socket.IO) for spectators and participants.
  - Notifications: in-app, email, push (APNs / FCM via Expo) for match start, score updates, registration changes.

- **Admin & Reporting**
  - Admin dashboard for organizations: user management, event overview, revenue reports, and dispute handling.

- **Security & Compliance**
  - Data encrypted in transit; secure storage for sensitive info.
  - Audit logs for changes to matches, scores, and registrations.
  - Privacy options compatible with GDPR/CCPA requirements.

- **Testing & Observability**
  - Unit and end-to-end tests for critical flows (auth, registration, scoring, brackets).
  - Basic metrics and error reporting (Sentry, Prometheus/StatsD).

## Data Model (high-level entities)
- Organization
- User (roles)
- Sport
- Event (belongs to Organization + Sport + Year)
- Category (e.g., Men/Women/Mixed)
- Team / Participant
- Registration
- Bracket
- Match
- Score
- Notification

## Acceptance Criteria (examples)
- A user can sign up with email or Google and join/create a team in under 5 minutes.
- An organizer can create an event, open registration, generate brackets, and see live score updates in <1s for connected clients under nominal load.
- Score submissions require confirmation from the opposing side or a referee before being accepted as final.

## Additional Considerations
- Start with tennis and volleyball scoring rules first, document sport-specific rules in `docs/sports/`.
- Payments (Stripe) can be toggled per event and initially optional.
- Accessibility (WCAG) and mobile-first design should be enforced across components.

---

**Places to add next:**
- `requirements/phased_plan.md` (technology choices & phases)
- `requirements/epics.md` (user stories & epics)
- `docs/architecture.md` (high-level architecture & data models)

*End of requirements.*

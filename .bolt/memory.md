# Project memory

## Product intent & audience

- Demo dashboard app (Next.js) with a visual, non-secure login flow: any username/password is accepted; login only gates the UI for demo purposes.
- Entered username surfaces in the dashboard's top-right profile corner (avatar with initials).

## Brand personality & voice

- Dark teal theme, modern demo feel; concise, friendly UI copy (e.g., "Sign in").

## Visual design & UX direction

- Dark theme with teal accents; login page visually matches the existing dashboard theme.
- Login screen: two fields (username, password) plus a sign-in button; on submit, swap to dashboard view.
- Profile corner in dashboard header shows username and initials-based avatar.

## Decisions, constraints & rationale

- Authentication is purely visual for the demo — no credential validation or backend check; user explicitly requested accepting all input.
- Login state is passed through app wiring so the entered username renders in the dashboard profile corner.
- Do not add real auth or validation unless requested; keep the demo bypass behavior.

## Open questions & assumptions

- Whether session persistence (e.g., localStorage) or real authentication is desired later — currently none.
- Assumed the existing dark teal dashboard theme is the canonical look to extend to new pages.
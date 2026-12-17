# Project memory

## Product intent & audience

- Demo dashboard app (Next.js) with a visual, non-secure login flow: any username/password is accepted; login only gates the UI for demo purposes.
- Entered username surfaces in the dashboard's top-right profile corner (avatar with initials).
- Profile corner is clickable and opens a dropdown menu with "View Profile" and a highlighted "Logout".
- Dashboard includes a notification panel whose content is tuned visually (product alerts with restock status).

## Brand personality & voice

- Dark teal theme, modern demo feel; concise, friendly UI copy (e.g., "Sign in").
- Alert copy is direct and status-driven (e.g., "Needs to be restocked!").

## Visual design & UX direction

- Dark theme with teal accents; login page visually matches the existing dashboard theme.
- Login screen: two fields (username, password) plus a sign-in button; on submit, swap to dashboard view.
- Profile corner in dashboard header shows username and initials-based avatar; styled as a clickable button.
- Profile dropdown matches the dark panel style used elsewhere in the app; "Logout" is visually highlighted in teal; "View Profile" is a standard item.
- Dropdown closes on outside click / close affordance; opening notifications keeps state tidy.
- Notification panel heading: uppercase "NOTIFICATIONS", centered, amber color.
- Notification list items show product names; first item's name "Headphones" is underlined.

## Decisions, constraints & rationale

- Authentication is purely visual for the demo — no credential validation or backend check; user explicitly requested accepting all input.
- Login state is passed through app wiring so the entered username renders in the dashboard profile corner.
- Do not add real auth or validation unless requested; keep the demo bypass behavior.
- Logout is wired to return the user to the login page; "View Profile" currently has no destination (placeholder action that just closes the menu).
- Notification panel was restyled per user request: uppercase centered amber heading, underlined short product name, and restock wording on the first two alerts.

## Open questions & assumptions

- Whether session persistence (e.g., localStorage) or real authentication is desired later — currently none.
- Assumed the existing dark teal dashboard theme is the canonical look to extend to new pages; amber is an accent for the notifications heading only.
- Whether a dedicated profile page/screen should be built for "View Profile" — currently no page behind it.
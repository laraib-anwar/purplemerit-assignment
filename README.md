# Creators.app — login and booking flows

Frontend implementation of the creator registration/login flow and the bookings dashboard, built from the provided Figma file.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7. No backend: all data and validation are mocked in the client.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build
npm run lint
```

## What is implemented

| Area | Route | Screens |
| --- | --- | --- |
| Landing | `/` | Lo-fi landing page that sits behind the auth cards |
| Sign in / sign up | `/login` | Email and mobile-number variants, invalid-email error |
| Existing account | `/login/password` | Password, incorrect-password error, reset request, check-your-inbox |
| New account | `/signup/password` | Create password, weak-password error |
| OTP | `/verify` | Six-digit code with auto-advance, paste, resend timer, incorrect-code error |
| Profile | `/profile` | Photo upload, crop, upload errors, username-taken suggestions |
| Website preview | `/website` | Live preview with accent colour and font pickers |
| Bookings | `/bookings` | First-time intro, requests list, details side panel, decline modal, undo toast, upcoming calls, join states |
| Availability | `/bookings/availability` | Weekly hours editor, copy hours, unavailable days calendar, booking rules, save and unsaved-changes modals |
| Home | `/home` | Upcoming-call and call-started notifications |

### Every design state by URL

`/frames` lists all 45 frames from the design file. Each link opens the screen in that exact state (for example `/login?state=error` or `/bookings?state=decline`), which makes side-by-side comparison with Figma straightforward.

### Demo values

| Input | Value | Result |
| --- | --- | --- |
| Email | `aanya@example.com` | Existing account, asks for password |
| Email | any other valid address | New account, asks to create a password |
| Password | `password123` | Logs in; anything else shows the error state |
| OTP | `123456` | Verifies; anything else shows the error state |
| Username | `aanya` | Taken, shows suggestions |

## Project structure

```
src/
  auth/        landing page, auth cards, profile completion, website preview
  dashboard/
    Shell.tsx  sidebar layout shared by all dashboard pages
    bookings/  requests, upcoming calls, side panel, decline modal
    availability/  weekly hours, calendar, booking rules
    home/      notification states
    ui/        shared primitives (Button, Checkbox, Overlay, Toast, Icon)
  frames/      index of every design state
```

## Notes

- The design is drawn at 1440px. Layout, spacing, type and colour values are taken from the Figma file at that width.
- Below 1024px the sidebar becomes a drawer, multi-column layouts stack, and modals scroll inside the viewport.
- Icons are the SVGs exported from the design file.

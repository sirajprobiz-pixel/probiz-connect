# Probiz Connect

Probiz Connect’s responsive eB2B platform website, with product walkthroughs, animated marketing pages, demo planning, and EmailJS contact and confirmation emails.

## Run locally

```sh
npm ci
cp .env.example .env
# Fill in your EmailJS settings, then start the app.
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:8080).

## Validate and build

```sh
npx tsc --noEmit -p tsconfig.app.json
node --test tests/enquiry-email.test.cjs
npm run build
```

Production output is written to `dist/`. To keep existing build assets untouched, pass a separate output directory:

```sh
npm run build -- --outDir /private/tmp/probiz-connect-build
```

## Project structure

- `index.html`: Probiz Connect homepage, visual system, and home animation controller.
- `src/main.tsx`: Application entry point.
- `src/academy/`: Routed product and company pages, shared navigation, content, and page styles.
- `src/academy-sections.tsx`: Interactive homepage sections.
- `src/faculty-scroll.ts`: Responsive horizontal product scrolling.
- `src/components/ui/`: Shared interface components.
- `src/assets/` and `public/`: Preserved static assets.

The contact and demo forms send enquiries with `@emailjs/browser`. Configure `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in the ignored `.env` file and restart Vite after changes. The existing dependency is already installed.

The template receives `from_name`, `from_email`, `newsletter`, and `message`. Selected product, preferred date, and demo planner notes are included in `message`. Set the EmailJS template’s Reply To to `{{from_email}}` (the request also supplies `reply_to`). The recipient should remain your team’s fixed address in the EmailJS dashboard. Newsletter opt-in is an unchecked, optional checkbox; the preference is emailed to the team and does not itself subscribe someone to a mailing list.

`VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID` sends a visitor confirmation after the team notification succeeds, with a 1.1-second gap for EmailJS rate limits. The auto-reply receives the same `from_name`, `from_email`, `newsletter`, and `message`, plus `to_name` and `to_email`. In that template, set **To Email** to `{{from_email}}` or `{{to_email}}`, and Reply To to the team address (or `{{reply_to}}`). Keep the sender email as the verified service address. A failed confirmation never marks the enquiry as failed or resends the team notification. Demo requests are preferences, not confirmed reservations.

Validation trims text and checks names, email addresses, message length, and optional demo dates. Pending submissions are locked, failures preserve entered details for retry, and success appears only after EmailJS accepts the request. Browser integration checks must intercept EmailJS requests to avoid sending test messages to real recipients. Vite includes the public EmailJS configuration in browser bundles; never add an EmailJS private key.

Client-side routes require the production host to serve `index.html` for page paths such as `/contact`, `/book-a-demo`, and `/features/sales-connect`.

# NovaForge Voice launch handoff

Prepared 2026-12-02. The Site project ID is recorded in `.openai/hosting.json`. The site is intended to stay owner-private until the gates below pass. The current pages are a product and service **preview**, not a checkout or public download.

## What is built

- Responsive homepage with Chat, Flow, and Dictate workflows, an interactive illustrative conversation, privacy explanation, FAQ, and service offer cards.
- Separate service/pricing, release-status, privacy, and service-terms-draft pages.
- NovaForge icon and two original marketing images. No fake customer testimonials, partner logos, security certifications, or downloadable installer claims.
- A single public configuration file, `dist/launch-config.js`, for future checkout, booking, signed installer, contact, and release state. Do not put secret API keys in it.
- No lead form, checkout, marketing analytics, or external font request in the preview.

## Activate in order

| Order | Owner action / decision | What to change after it is complete | Evidence to retain |
| --- | --- | --- | --- |
| 1 | Confirm legal seller name, address, tax location, support and privacy email, and trademark clearance for NovaForge Voice. | Replace the draft language in `dist/terms.html` and `dist/privacy.html`; set `legalEntity` and `supportEmail` in `dist/launch-config.js`. | Approved business identity and final policies. |
| 2 | Decide and approve the exact service prices, scopes, delivery capacity, workshop date/timezone/instructor, and cancellation/refund rules. | Update both `dist/index.html` and `dist/pricing.html`; make terms and checkout descriptions match. | Signed-off offer sheet and delivery calendar. |
| 3 | Resolve commercial rights for the default/downloadable voice-model catalog, including noncommercial and unresolved weights. | Apply the curated allowlist and attribution described in the app repo's `docs/MODEL_RIGHTS.md`; update public copy if availability changes. | License evidence per model and a clean-install test. |
| 4 | Create and configure merchant payment processing and tax settings. For the first service offers, Stripe Payment Links is the researched candidate. Configure fulfillment emails and a delivery owner. | Put live **URLs only** in `setupCheckoutUrl` and `workshopCheckoutUrl`. Keep the workshop link empty until a real class date and terms exist. | Test payment, receipt, refund, and fulfillment run. |
| 5 | Put a booking/inquiry process in place for scoped team pilots; do not charge an unscoped pilot on the site. | Set `pilotBookingUrl` to the approved calendar or contact flow. | Test inquiry, qualification, proposal, and signed scope. |
| 6 | Add required GitHub Actions secrets/variables for Apple Developer ID signing/notarization and Windows signing. Run platform and installer QA. | After a signed, tested Mac release is published, set `signedMacDownloadUrl` to the exact release artifact URL. Keep Windows/Linux claims gated until tested. | Signatures, notarization result, checksums, install/update test logs. |
| 7 | Finalize privacy, terms, website contact, app support process, and domain. Test every link and CTA on mobile and desktop. | Set `publicRelease: true` only after all customer-facing claims, checkout, and download paths are verified. Then change Site access from private to public and attach the domain. | Review sign-off, checkout rehearsal, live URL and DNS/SSL state. |

The app repo's `docs/RELEASE_READINESS.md`, `docs/MODEL_RIGHTS.md`, `docs/commerce/OFFERS_AND_PRICING.md`, and `docs/commerce/CHECKOUT_AND_FULFILLMENT.md` contain the detailed release and service playbooks. `docs/launch-marketing/` contains approved preview copy, FAQ, asset list, and launch campaign drafts.

## Site behavior contract

`dist/launch-config.js` is public browser code. Fill only URLs and public business details. The setup, workshop, and download buttons activate only when `publicRelease` is true **and** the relevant HTTPS URL is populated. The team pilot inquiry button activates when its booking URL is populated. The page copy must be updated from “proposed” and “private preview” to the approved, actual offer before public access is enabled. Re-deploy the Site after changing this file or any page.

There is intentionally no lead form. Adding one requires a real data destination, consent text, access controls, retention/deletion policy, spam protection, and a tested response process. Do not route private customer data through a public GitHub issue.

## Marketing assets and their prompts

- `dist/assets/novaforge-mark.png`: existing NovaForge product mark from the desktop app.
- `dist/assets/novaforge-hero.png`: generated with the built-in image tool, using the product mark as a style reference. Prompt: “A premium abstract visualization of a spoken conversation connecting a person to AI coding agents, entirely as cyan and amber light and sound waves meeting in a four-point forged star on midnight navy. Wide landscape with dark negative space for a headline. No people, computers, interface, words, numbers, or watermark.”
- `dist/assets/developer-speaking.png`: generated with the built-in image tool. Prompt: “Natural editorial photograph of an adult developer speaking while working at a laptop in a tasteful dusk workspace, subtle desk microphone, cyan and amber lighting, screen out of focus and unreadable. No logos, legible interface, words, or watermark.” This is labeled as an illustrative image on the page.

Before the public product launch, add sanitized screenshots and a short real demo following `docs/launch-marketing/ASSETS_AND_DEMO.md`. Do not replace real proof with generated UI.

## Verification on each update

1. Confirm the homepage, `/pricing.html`, `/download.html`, `/privacy.html`, and `/terms.html` return HTTP 200.
2. Test keyboard navigation, mobile menu, demo tabs, and FAQ disclosure controls.
3. Verify every purchase/download button is inactive while its URL or release gate is missing.
4. Test configured checkout with a sandbox payment before switching to a live link, then test a real low-value order and refund with the merchant's approved process.
5. Confirm legal pages, price text, payment descriptions, fulfillment emails, and app release version agree.
6. Recheck research-backed competitor and processor claims before using them in public marketing.

## Current external blockers

The app repository currently has no Actions signing secrets or release variables, no remote CI runs/releases, no signed public installer, and unresolved commercial model rights. The seller's identity, domain, support contact, merchant account, workshop capacity, and final service policies are also not supplied. This Site can be privately previewed now; it should not be made public as a paid storefront until those are resolved.

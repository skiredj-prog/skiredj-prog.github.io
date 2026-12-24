# Leap Readiness and Audit Flash

Visitors can compare two paid services on the French and English homepages and Products pages. Leap Readiness keeps its existing addresses and redirects. Audit Flash has its own page in both languages.

The B03 founding cohort has three places in total at €5,000 each. Availability is handled by enquiry. Audit Flash takes two weeks with an indicative €3,000 to €12,000 range and a fixed quote in EUR or MAD.

## Maintaining the offers

Edit prices, card descriptions, duration and enquiry actions in `src/data/offers.ts`. Set `cohortOpen` to `false` when B03 closes. This removes the cohort invitation, restores the standard Leap Readiness enquiry and maps older B03 enquiry links to the standard service.

When commercial terms change, also update the price and duration in the front matter and body of `src/content/fr/offre.md`, `src/content/en/offer.md`, `src/content/fr/audit-flash.md` and `src/content/en/audit-flash.md`. These descriptions feed search and social previews. Keep scope and exclusions aligned across languages. The asset registry records both services with their displayed headings and bounded claims.

## Verification

The production build and internal link checker passed. Both languages passed the service entry, release metadata, portfolio, process links, contact address and asset registry checks. The registry's five previously documented discrepancies remain open.

Headless Chrome passed the complete enquiry flow at 320, 390, 768, 1280 and 1710 pixels in both languages. Tests cover card destinations, fees, contact context, draft editing, language changes, removal of context, legacy links, the free assessment and report downloads. Navigation, sample report and editorial browser checks also passed. Desktop and mobile screenshots were reviewed in both themes.

The enquiry form prepares a message in the visitor's browser. Long drafts remain available to copy and paste into the email app, avoiding oversized email links. No test email was sent, so inbox delivery remains unverified. The reported public magazine warning requires testing in the original reporting environment and on another network.

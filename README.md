# SA Grants Eligibility Checker (MVP)

A simple, unofficial, **static** website to help users understand which South African grants they **may** qualify for.

## What's included
- `index.html` (questions form)
- `results.html` (results cards)
- `privacy.html`, `disclaimer.html`, `about.html`
- `assets/logic.js` (decision tree)
- `assets/results.js` (rendering)
- `assets/style.css`

## How it works
- User answers 6 questions
- Answers are passed via query string to `results.html`
- The browser runs `evaluateGrants()` and shows guidance cards
- No database, no server processing, no personal identifiers

## Deploy (Cloudflare Pages)
1. Create a GitHub repo and push this folder content.
2. In Cloudflare Dashboard → Pages → Create a project → Connect to GitHub.
3. Framework preset: **None**
4. Build command: *(leave blank)*
5. Output directory: `/` (root)
6. Deploy.
7. Add your custom domain and enable HTTPS in Cloudflare.

## Deploy (Netlify)
- Drag-and-drop the folder into Netlify, or connect GitHub repo.
- Build command: none
- Publish directory: root

## AdSense
1. Launch your site with:
   - Working tool
   - Privacy Policy
   - Disclaimer
   - About page
2. Apply for AdSense.
3. After approval, paste your AdSense script into `results.html` (commented section at top).
4. Create ad units and place them where the placeholders are.

## Customization checklist
- Replace the site name and descriptions to match your domain/brand.
- Add a real contact email on `about.html`.
- Update the privacy policy “Last updated” date if desired.

## Notes
- Wording is intentionally cautious: "may qualify" and "guidance only".
- Official links included: SASSA, SRD portal, Gov.za.

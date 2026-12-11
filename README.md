# Parvaz Talent (`parvaztalent.com`)

Static landing page for **Parvaz Talent**, ready for GitHub Pages + Cloudflare deployment.

## Files Included
- `index.html` — Full responsive landing page (Hero, Core Roles, Why Us, Pricing, Client Inquiry Form, Talent & Mentor Banner, FAQ)
- `styles.css` — Modern, mobile-first styling (zero external CSS frameworks)
- `script.js` — Mobile menu, FAQ accordion, plan auto-selector, and form handler
- `assets/favicon.svg` — Custom Parvaz Talent geometric wing logo
- `CNAME` — Pre-configured for `parvaztalent.com`
- `.nojekyll` — Ensures fast, direct static serving on GitHub Pages

## Quick Deployment to GitHub Pages (2 Minutes)
1. Create a new public GitHub repository (e.g., `parvaztalent-site`).
2. Unzip `parvaztalent-website.zip` and upload all files inside the folder directly to the root of the repo.
3. Go to **Settings -> Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, select `main` and `/ (root)`, and click **Save**.
5. Because `CNAME` is already included, GitHub will automatically bind `parvaztalent.com`. Check **Enforce HTTPS** once DNS propagates.

## Cloudflare DNS Records
Point `parvaztalent.com` to GitHub Pages using these A records (Proxy status: DNS Only during initial SSL setup, then Proxied):
- `A` `@` -> `185.199.108.153`
- `A` `@` -> `185.199.109.153`
- `A` `@` -> `185.199.110.153`
- `A` `@` -> `185.199.111.153`
- `CNAME` `www` -> `<your-github-username>.github.io`

## Optional Upgrades (1 Minute Each)
- **Instant Form Submissions (No Email Popup):** Create a free form at [formspree.io](https://formspree.io) pointing to `hello@parvaztalent.com`, then paste your endpoint URL into `data-formspree="https://formspree.io/f/xxxxxx"` inside `index.html`.
- **Talent Application Button:** In `index.html` under `#for-talent`, replace the `mailto:` link with your live Google Form link when ready.

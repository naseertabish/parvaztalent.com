# Parvaz Talent (`parvaztalent.com`) — Story-First Edition

Static landing page for **Parvaz Talent**, designed around privacy-first talent stories with private/custom quoting (no public pricing). Ready for GitHub Pages + Cloudflare deployment.

## Files Included
- `index.html` — Story-first landing page (Hero, Featured Talent Stories, Core Roles, Why Us, How It Works, Custom Inquiry Form, Talent & Mentor Banner, FAQ)
- `styles.css` — Modern, mobile-first styling (zero external CSS frameworks)
- `script.js` — Mobile menu, FAQ accordion, talent-card-to-form auto-fill, and form handler
- `assets/favicon.svg` — Custom Parvaz Talent geometric wing logo
- `CNAME` — Pre-configured for `parvaztalent.com`
- `.nojekyll` — Ensures fast, direct static serving on GitHub Pages

## Updating Talent Stories Next Week
Open `index.html` and search for `id="talent"`. Each `<article class="talent-card">` contains:
- Initials / Avatar
- City & Languages
- 2-sentence story
- Skill tags
- `data-candidate` and `data-role` attributes (which automatically pre-fill the inquiry form when a client clicks the button)

## Quick Deployment to GitHub Pages (2 Minutes)
1. Upload all files inside this folder directly to the root of your GitHub repository.
2. Go to **Settings -> Pages**, set **Source** to `Deploy from a branch` (`main` / `root`), and click **Save**.
3. Point Cloudflare DNS `A` records (`@`) to GitHub Pages IPs (`185.199.108.153` through `185.199.111.153`) and `CNAME` (`www`) to `<your-github-username>.github.io`.
4. Enable **Enforce HTTPS** once DNS propagates.

## Optional Upgrades
- **Formspree (Instant Form Submissions):** Add your Formspree endpoint URL inside `data-formspree="..."` on `<form id="hireForm">` in `index.html`.
- **Google Form Talent Intake:** Replace the `mailto:` link on the "Apply to Join Talent Pool" button under `#for-talent` with your Google Form URL.

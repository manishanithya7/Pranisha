# Manisha D — Cybersecurity Portfolio

A static-first Next.js 14 portfolio for Manisha D, a Computer Science Engineering student specializing in Cyber Security. The visual system uses a restrained dark palette with electric-cyan accents, a procedural Three.js shield/network scene, scroll-driven movement, and reduced-motion/low-power fallbacks.

## Run locally

Requirements: Node.js 20 or later and pnpm 11. The package manager is pinned in `package.json`.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Useful checks:

```bash
pnpm typecheck
pnpm lint
pnpm build
```

The app is exported as static files to `out/`. At build time, the featured public repository metadata is read from the GitHub REST API for `manishanithya7`; a local fallback keeps the build available if GitHub is temporarily unreachable. Repository case-study claims remain placeholders until you add verified details.

## Tagline options

1. **Selected:** “I break things ethically so they can’t be broken maliciously.”
2. “I look for the weak link before it becomes a breach.”
3. “Careful testing. Clear findings. Safer systems.”

The selected line is in `site.tagline` in `data/site.ts`; change it there if another option feels more like you.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No, but recommended for production | Your real HTTPS domain. Enables canonical/Open Graph URLs and the home-page sitemap entry. Leave empty until a real origin is available; the site omits absolute URLs and sitemap entries rather than guessing. |

There is no email API configured. The contact form validates the three fields and opens a prefilled `mailto:` draft once `site.contact.email` is set. It does not claim to send mail from the site. No API secrets are needed for the current static version.

## Deploy to Vercel

1. Push this repository to GitHub and import it into Vercel.
2. Use the default Next.js framework settings and the `pnpm` package manager.
3. Set `NEXT_PUBLIC_SITE_URL` to the real production origin, such as `https://your-domain.example`, before the production build.
4. Deploy. The static export creates `out/`, including the home page, `robots.txt` and `sitemap.xml`. The sitemap generator uses `NEXT_PUBLIC_SITE_URL`; without it, it emits no URL entry and robots omits the sitemap reference.
5. After connecting a real domain, verify the sitemap and social preview with that exact origin.

The site has no database, server API, or customer-data collection. Do not add an email-provider key to browser-visible configuration. If you later want direct form delivery, add a server-side form endpoint and protect its secret there.

## Content to fill before sharing

All user-editable content lives in [`data/site.ts`](./data/site.ts). Replace each placeholder with accurate details or remove the item. Never add credentials, awards, employment, CTF rankings, project outcomes or metrics that cannot be verified.

- Personalize the second and third About paragraphs with your real motivation and one true example of how you learn or collaborate.
- Add your institution’s official name, expected graduation date and any timeline year; add CGPA only if you want it public. Complete or remove the separate verified experience/role and achievement/CTF/hackathon timeline placeholders, including their years.
- Add earned certifications, verified CTF/hackathon details, and real internship/experience entries; omit any category you do not want public.
- Replace the two Security, two Development and two Tools skill prompts with skills you can confidently discuss.
- For each of the six pinned GitHub projects, add its accurate one-line outcome, role, problem, approach and result. The values are stored separately on each `site.projects.featured` item. Do not infer outcomes from repository names.
- Add a live-demo URL only when one exists. Add authorized security write-ups or CTF links only when safe to publish.
- Confirm the secure-development stack and service scope before offering them publicly.
- Add a real email address, LinkedIn URL, optional booking link and résumé PDF path under `site.contact`.
- `I reply within 24 hours` is included because the brief requested it; change this line if you do not want to make that commitment.
- Set `NEXT_PUBLIC_SITE_URL` to the real production origin so canonical metadata and sitemap entries are correct.

### Placeholder inventory

The site intentionally has these fill-in prompts, grouped by content area:

- **About:** your reason for choosing cybersecurity; one real learning/testing/collaboration example.
- **Education and credibility:** official institution name in the credibility strip; official institution name in the timeline; graduation/start year; optional CGPA; earned certifications; verified CTF or hackathon events/results; verified internship/role; a verified timeline milestone and its year.
- **Skills:** two verified security skills; one verified programming language; one verified framework; two tools you actually use.
- **Each of the six featured repositories** (`Pranisha`, `Manisha_portfolio`, `mini-project---c-programming`, `flask`, `Manisha-Demo`, `New-Folder`): verified project outcome; your role; problem; approach; result. Add a description if GitHub has none, and add a live URL only when one exists.
- **Security notes and services:** authorized write-ups/lab/CTF links; secure-development stack. Do not publish sensitive findings without permission.
- **Contact:** email; LinkedIn URL; optional 15-minute booking link; résumé PDF under `/public` and its path; confirm or edit the 24-hour response promise.
- **Launch configuration:** your real production website origin in `NEXT_PUBLIC_SITE_URL`.

GitHub API fallback text appears when a repository has no description or language. Replace it only with accurate information. No star counts, fabricated outcomes, or unverified performance metrics are shown.

## Add or pin a project

1. Make the repository public under `manishanithya7`; the site reads its real repository name, description, language, homepage and URL from GitHub’s public API during the build.
2. In `data/site.ts`, add its exact case-sensitive repository name, display number, verified `focus` line and its own role/problem/approach/result values to `site.projects.featured`.
3. Run `pnpm typecheck && pnpm build`, then deploy again so the static snapshot updates.
4. Keep the featured list between four and six projects as requested. Remove a name from that list to unpin it.

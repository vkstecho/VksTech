# VKS Tech — Improved Site Files

Upload these files into your **VksTech** GitHub repo (the one that deploys to vkstech.com / Vercel).

## Files included

```
vkstech-improved/
├── index.html          ← replace root index.html
├── css/
│   └── main.css        ← new folder + file (extracted + a11y polish)
├── js/
│   └── app.js          ← new folder + file (original logic + UX upgrades)
├── robots.txt          ← new / update at site root
├── sitemap.xml         ← new / update at site root (extend with blog slugs)
└── DEPLOY.md           ← this file
```

Keep your existing assets as-is: `logo.jpeg`, `icon512*.png`, `assets/vivek-kumar.webp`, `favicon*`, `manifest.json`, `sw.js`, `/blog`, `/youtube`, `/people`, etc.

## What was implemented (client-side)

### Performance
- CSS extracted to `css/main.css` (cacheable, smaller HTML)
- JS extracted to `js/app.js` with `defer`
- Supabase client script deferred
- Font preload hint for critical typeface
- Logo given explicit width/height (reduces CLS)

### SEO
- `hreflang` tags (`en-IN`, `hi-IN`, `x-default`)
- Expanded JSON-LD: Person, Organization, WebSite + **SoftwareApplication** (MET Power, Plan Power, PackLink) + **FAQPage** (common calculator questions)
- SearchAction on WebSite schema
- `robots.txt` + starter `sitemap.xml`

### Accessibility
- Calculator result boxes use `aria-live="polite"` so screen readers announce results
- Reset buttons with clear `aria-label`
- Existing skip-link, focus rings, reduced-motion kept

### Calculator UX
- **Remembers last inputs** in `localStorage` (returns to same values next visit)
- **URL query prefill**: e.g. `https://vkstech.com/?cw-len=10000&cw-wid=1500&cw-mic=12#calc-roll-weight`
- **Reset** button on each calculator
- Deep-link open + copy-link behavior unchanged

### Structure
- Monolith split → easier maintenance and long-term caching

## What you must still do (cannot be done from static files alone)

### 1. Supabase Row Level Security (critical)
In Supabase Dashboard → Authentication / Table Editor → each public table:

| Table            | Recommended policy |
|------------------|--------------------|
| `app_requests`   | INSERT for `anon` only; no SELECT for anon |
| `subscribers`    | INSERT for `anon`; no SELECT for anon |
| `blog_questions` | INSERT for `anon`; SELECT only rows where `answered_at` is not null |
| `page_views`     | INSERT for `anon`; no SELECT for anon |
| `blogs`          | SELECT where `published = true` for anon; no INSERT/UPDATE/DELETE for anon |
| YouTube tables   | SELECT only for anon |

Test with the anon key from an incognito window / curl that you cannot read other users’ form submissions.

### 2. CAPTCHA (recommended)
Add Cloudflare Turnstile or hCaptcha on:
- App request form
- Newsletter form
- Blog Q&A form  

Wire the token check in a Supabase Edge Function or Vercel API route before insert.

### 3. Sitemap maintenance
After publishing blogs, append each `/blog/<slug>` to `sitemap.xml` (or generate it in your admin publish flow / a small cron).

### 4. Optional next steps
- Dedicated routes `/calculators/film-roll-weight` (better ranking than hash URLs)
- Server-render latest 3 blog cards on the homepage (Astro/Next or Vercel edge)
- Subset Google Fonts or self-host to cut third-party requests
- Conversion events in Vercel Analytics (calculator used, form submitted)

## Deploy steps

1. Commit these files to the branch Vercel (or your host) deploys from.
2. Ensure paths match: site root must serve `css/main.css` and `js/app.js`.
3. Hard-refresh / purge CDN cache after deploy.
4. Verify:
   - Homepage loads, calculators open and compute
   - EN / हिं toggle works
   - Blog cards load
   - Forms still submit (then confirm RLS)
   - View page source: external CSS/JS, FAQ + SoftwareApplication schema present

## Query-param examples for sharing a prefilled calculator

```
https://vkstech.com/#calc-roll-weight
https://vkstech.com/?cw-len=12000&cw-wid=1600&cw-mic=12#calc-roll-weight
https://vkstech.com/?mc-width=3000&mc-micron=12&mc-speed=800#calc-met-capacity
```

Field IDs match the `id` attributes in the HTML (e.g. `cw-len`, `mc-jumbo`).


## Update 2026-09-27

- Added **Man Power** card in Industry Apps section (first card), linking to https://manpower.vkstech.com
- Current app logos are `assets/icon-manpower.webp` and `assets/icon-fitsutra.webp`. Keep the PNG versions in sync for older links.
- Sitemap entry for blog slug `man-power-team-management-app`
- Blog package lives in sibling zip / `Blogs/51-man-power-team-management-app/`

## Update — remove MET Power
- Removed MET Power card, modules subsection, hero card, JSON-LD, footer link, keywords.
- Industry apps now: Man Power, Plan Power, PackLink.

---

## v2 quality pass (aligned with ManPower 3.2.6)

### Resume Builder
- JSON **Export** / **Import** / **Clear all** controls in the toolbar
- Ctrl/Cmd+S saves progress; improved persistence safety

### Mentor
- Identical to ManPower `/Mentor/` (same guidance.js + CSS)

### Keep in sync
When updating Mentor or resume-builder, copy the folder to **both**:
- manpower host (`/Mentor/`, `/resume-builder/`)
- vkstech.com root (`/Mentor/`, `/resume-builder/`)

---

## Update 2026-11-06 — Downloads fix + mobile polish (v3.1)

### Downloads 404 fix
- Renamed folder `Downloads/` → `files/` (capital-D folder was colliding with `/downloads` route)
- Added `vercel.json` with `"cleanUrls": true`
- Added clean-URL rewrites in `firebase.json` and `_redirects`
- Added `/downloads` to `sitemap.xml`
- Cleaned `downloads.html` (removed internal admin notes from public page)

### Mobile engagement
- Grouped mobile nav into: Apps & Tools / Learn & Grow / Company
- Hero "Read more" toggle on mobile (short intro by default)
- Floating WhatsApp button (appears after scroll)
- Larger touch targets + press feedback on cards
- Full-width primary CTA on small screens

### How to add real download files
1. Put PDF/Excel into the `files/` folder
2. Edit the corresponding card in `downloads.html` to use:
   `href="files/your-file.pdf" download`

---

## Update 2026-11-06 — Career Journey section

### New section: Career Journey
- Section `#career-journey` with three company blocks:
  - **UFlex Limited (Noida)** — Started as GET · Left as Being Engineer
  - **Jindal / JPFL Films**
  - **GLS Polyfilms (Gurawara)** — Manager – Metalliser (HOD)
- Logos from `assets/logo-uflex.png`, `logo-jindal.png`, `logo-gls.png`

### Image folders (upload your photos here)
```
career-journey/
  uflex/     ← name files 1.jpg, 2.jpg, 3.png …
  jindal/
  gls/
```

**Naming:**
- Numbered (`1.jpg`, `2.png`…) → sequential order
- Date in name (`2024-05-12-team.jpg`, `IMG_20250301.jpg`) → **newest first**

The page auto-detects images (probes 1–40 for common extensions). Optional: add `manifest.json` array of filenames for explicit control.

Lightbox opens on image click.


## Security Note — admin.html
- `admin.html` contains the blog/admin panel and a Supabase anon key.
- It already has `noindex, nofollow` meta tags.
- **Do not link to it publicly.** 
- Recommended: protect it with host-level Basic Auth, Vercel Password Protection, or IP allow-list.
- Alternatively, rename the file or serve it only from a private path.

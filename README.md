# trishla.dev — Portfolio

> Trishla Mishra · Creative AI Developer
> Built with Next.js 14 · TypeScript · Tailwind · Three.js · Vercel
> Live at **https://trishla.dev**

---

## Quick start (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Copy env template and fill in values
cp .env.example .env.local
# (open .env.local in your editor and add real values)

# 3. Run the dev server
npm run dev

# 4. Open http://localhost:3000
```

If port 3000 is busy: `npm run dev -- -p 3001`.

---

## Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + global tokens in `globals.css` |
| 3D | Three.js (loaded via dynamic import, no SSR) |
| Animation | CSS keyframes (no animation library — bundle stays small) |
| Email | Resend API |
| Analytics | Vercel Analytics + Speed Insights |
| Hosting | Vercel (free Hobby tier) |

---

## Project structure

```
trishla-portfolio/
├── public/
│   ├── avatar.png           # Your 3D avatar (1024x1536)
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout, metadata, fonts, JSON-LD
│   │   ├── page.tsx         # Homepage composition
│   │   ├── globals.css      # Design tokens + every animation
│   │   ├── opengraph-image.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── api/contact/route.ts
│   ├── components/
│   │   ├── BootScreen.tsx
│   │   ├── Cursor.tsx
│   │   ├── Nav.tsx
│   │   ├── Marquee.tsx
│   │   ├── Reveal.tsx
│   │   ├── SceneCanvas.tsx       # Three.js — 'use client'
│   │   ├── avatar/
│   │   │   ├── AvatarStage.tsx
│   │   │   ├── ChatBubble.tsx
│   │   │   └── FloatingUI.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── StoryTimeline.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── CaseStudy.tsx
│   │   │   ├── SkillsOrbit.tsx
│   │   │   ├── FirstClientOffer.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/
│   │       ├── ServiceCard.tsx
│   │       ├── ProjectCard.tsx
│   │       └── ProjectThumb.tsx
│   └── data/
│       ├── services.ts
│       ├── projects.ts
│       ├── timeline.ts
│       └── offer.ts
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── .env.example
└── README.md
```

---

## Where to edit things

| What you want to change | File |
|-------------------------|------|
| Hero headline / sub | `src/components/sections/Hero.tsx` |
| Service cards (3) | `src/data/services.ts` |
| Project cards (4) | `src/data/projects.ts` |
| Story timeline | `src/data/timeline.ts` |
| First-client offer | `src/data/offer.ts` |
| Case study deep-dive | `src/components/sections/CaseStudy.tsx` |
| Skills orbit | `src/components/sections/SkillsOrbit.tsx` |
| Email address | `src/components/sections/Contact.tsx` (`EMAIL` constant) |
| Logo / nav | `src/components/Nav.tsx` |
| Colors / fonts / animations | `src/app/globals.css` (top of file) |
| Site title / SEO meta | `src/app/layout.tsx` (`metadata` export) |
| OG image | `src/app/opengraph-image.tsx` |
| Avatar image | replace `public/avatar.png` |

---

## Environment variables

Copy `.env.example` → `.env.local` and fill in:

```bash
NEXT_PUBLIC_SITE_URL=https://trishla-portfolio.vercel.app
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL=mishratrishla77@gmail.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

**Resend setup:**
1. Sign up at https://resend.com (free — 3,000 emails/month)
2. Add a domain (or use the test domain to start)
3. Generate an API key
4. Paste into `RESEND_API_KEY`

**If you skip Resend for now:** the contact API logs the message to the server console instead of sending email. `mailto:` links in the chips still work either way.

---

## Available scripts

```bash
npm run dev        # http://localhost:3000 (hot reload)
npm run build      # Production build (run before deploy)
npm run start      # Run the production build locally
npm run lint       # Lint check
```

---

## Performance budget

| Metric | Target | Why |
|--------|-------|-----|
| Lighthouse Performance (mobile) | ≥ 90 | required for premium feel |
| LCP (mobile, 4G) | < 1.5s | reduces bounce |
| CLS | < 0.05 | avoids layout shift |
| Initial JS | < 500KB | three.js stays out via dynamic import |

Optimizations baked in:
- Three.js loaded with `next/dynamic` + `ssr: false` (saves ~600KB initial JS)
- Avatar served via `<Image>` → AVIF/WebP, sized correctly per breakpoint
- Fonts via `next/font` (self-hosted, `display: swap`)
- Particle count auto-reduces on mobile (1500 → 900)
- All animations are CSS-only (no JS animation libs)
- `prefers-reduced-motion` honored

---

## Deploy to Vercel + custom domain (15 minutes)

### Step 1 — Push to GitHub

```bash
cd trishla-portfolio
git init
git add -A
git commit -m "feat: initial portfolio"
git branch -M main

# Create the repo on GitHub (private), then:
git remote add origin git@github.com:YOUR_USERNAME/trishla-portfolio.git
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to https://vercel.com → "Import Project"
2. Pick your `trishla-portfolio` repo
3. **Framework preset:** Next.js (auto-detected)
4. **Root directory:** `./` (default)
5. Click **Deploy**
6. Wait ~90 seconds → you'll get a `*.vercel.app` URL

### Step 3 — Add environment variables in Vercel

In your project → Settings → Environment Variables, add:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SITE_URL` | your live URL (e.g. `https://trishla-portfolio.vercel.app`) |
| `RESEND_API_KEY` | `re_xxx...` |
| `CONTACT_EMAIL` | `mishratrishla77@gmail.com` |
| `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` (until you have a custom domain) |

Then go to Deployments → latest → Redeploy.

### Step 4 — Buy & connect domain

1. Buy `trishla.dev` from **Porkbun** (~$13/yr) or Namecheap
2. In Vercel → Settings → Domains → Add `trishla.dev` and `www.trishla.dev`
3. Vercel will show you DNS records to set
4. **Easiest path:** point your registrar to Vercel's nameservers
   - In Porkbun: Domain Management → trishla.dev → Authoritative Nameservers → use Vercel's NS records
   - Wait 5–60 min for propagation
5. Vercel auto-issues SSL via Let's Encrypt — done

### Step 5 — Submit to search engines (5 min)

1. Go to https://search.google.com/search-console
2. Add property → Domain → `trishla.dev`
3. Verify via DNS TXT record (instructions on screen)
4. Once verified, submit your sitemap: `https://trishla.dev/sitemap.xml`
5. Repeat at https://www.bing.com/webmasters

---

## After launch (do same day)

- [ ] Update LinkedIn headline to: *"Creative AI Developer · I build AI agents and modern websites that grow businesses · Open to first 3 clients · trishla.dev"*
- [ ] Update LinkedIn Featured section: pin the trishla.dev link
- [ ] Post on LinkedIn announcing launch (use the template in `progress.md`)
- [ ] Run Lighthouse on the production URL (Chrome DevTools → Lighthouse)
- [ ] Test contact form end-to-end (yourself)
- [ ] Test on mobile (real device, not just DevTools)

---

## Common gotchas

**The avatar doesn't show / is broken.**
Make sure `public/avatar.png` exists. The Next.js `<Image>` component requires width and height props — already set in `AvatarStage.tsx`.

**Three.js scene is invisible.**
Open DevTools → Console. Three.js errors usually print clearly. Make sure `npm install three @types/three` ran.

**`npm run build` fails with TypeScript errors.**
Run `npm run lint` to see all issues. The most common is a missing `'use client'` directive on a component using hooks or browser APIs.

**Contact form returns 500.**
Either `RESEND_API_KEY` isn't set, or the FROM domain isn't verified in Resend. Check Vercel function logs.

**Custom domain stuck on "Awaiting verification".**
DNS propagation. Give it 30–60 min. Use https://dnschecker.org to verify your records propagated globally.

---

## Roadmap

After v1 ships:
- **Phase 2:** Build LeadPilot AI · subdomain `leadpilot.trishla.dev` (10 days) — see `Build-Spec-2-Strong-Projects.md`
- **Phase 3:** Build AutoReach · subdomain `autoreach.trishla.dev` (7 days)
- **Phase 4:** Build Lumen Analytics · subdomain `lumen.trishla.dev` (6 days)
- **Phase 5:** Build Halo Studio · subdomain `halo.trishla.dev` (6 days)
- **Phase 6:** 100 LinkedIn DMs week → close first paid clients

Track all of this in `progress.md` (parent folder).

---

## License

All rights reserved. Personal portfolio — please don't fork and rebrand.

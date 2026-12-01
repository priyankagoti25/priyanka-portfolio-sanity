# Priyanka Goti — Portfolio + Sanity CMS

A professional portfolio website powered by **Next.js 16 (App Router)** + **Sanity.io** as the headless CMS. All content — projects, skills, experience, about — is managed from Sanity Studio, a beautiful admin panel that lives at `/studio`.

---

## 🗂 What's Inside

```
src/
├── app/
│   ├── page.tsx                   ← Home page (fetches all Sanity data)
│   ├── not-found.tsx              ← Custom 404
│   ├── layout.tsx                 ← Root layout + SEO metadata
│   ├── globals.css                ← Tailwind v4 + design tokens
│   ├── projects/[slug]/page.tsx   ← Individual project detail page
│   ├── studio/[[...tool]]/        ← Sanity Studio (the CMS admin panel)
│   └── api/
│       ├── contact/route.ts       ← Contact form submission
│       └── revalidate/route.ts    ← Webhook: instant page updates from Sanity
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── SkillsSection.tsx   ← "Expertise"
│   │   ├── ProjectsSection.tsx ← "Selected work"
│   │   ├── ExperienceSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   └── sanity.ts                  ← Sanity client + all GROQ queries
└── sanity/
    ├── config.ts                  ← Sanity Studio configuration
    └── schemaTypes/
        ├── index.ts
        ├── project.ts             ← Schema: projects (title, images, video, tech stack…)
        ├── about.ts               ← Schema: about me (singleton)
        ├── skillGroup.ts          ← Schema: skill categories
        └── experience.ts          ← Schema: work + education timeline
```

---

## 🚀 Setup in 4 Steps

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Create a Sanity project (free)

1. Go to **[sanity.io](https://sanity.io)** → Sign up / Log in
2. Click **"Create new project"** → name it `priyanka-portfolio`
3. Choose dataset: **`production`**
4. Copy your **Project ID** from the project dashboard

### Step 3 — Configure environment variables
```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id    # from sanity.io/manage
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01

SANITY_API_TOKEN=your_token                       # see below
SANITY_REVALIDATE_SECRET=any-random-string        # make one up
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**How to get SANITY_API_TOKEN:**
- Go to **sanity.io/manage** → your project → **API** → **Tokens**
- Click **"Add API token"** → name: `portfolio-token` → Permission: **Editor**
- Copy the token (you only see it once)

### Step 4 — Run locally
```bash
npm run dev
```

- **Portfolio:** http://localhost:3000
- **Sanity Studio (Admin):** http://localhost:3000/studio

---

## 🎨 Using the Admin Panel (Sanity Studio)

Visit `/studio` in your browser. You'll see 4 content sections:

### 📋 About Me (Singleton)
Edit your name, role, tagline, bio, contact details, LinkedIn, availability status, stats, CV link.

### 🗂 Projects
Add/edit/delete projects. Each project supports:
- **Title** + auto-generated URL slug
- **Short description** (shown on cards)
- **Full rich-text description** (shown on detail page)
- **Cover image** (drag & drop upload)
- **Gallery images** (multiple)
- **Demo video URL**
- **Tech stack** (Frontend / Backend / Tools — tag inputs)
- **Live URL** + **GitHub URL**
- **Featured** toggle + **display order**

### 🛠 Skill Groups
Add skill categories (Frontend, Backend, AI Tools, etc.) with individual skill tags and a color dot.

### 💼 Experience
Add work experience and education entries with role, company, dates, highlights bullet points, and tech tags.

---

## ⚡ Instant Updates with Webhooks

When you save content in Sanity Studio, your portfolio can update **instantly** (no redeploy needed) via Sanity webhooks.

**Setup after deploying to Vercel:**

1. Go to **sanity.io/manage** → your project → **API** → **Webhooks**
2. Click **"Add webhook"**
3. Fill in:
   - **Name:** `Portfolio Revalidate`
   - **URL:** `https://yoursite.vercel.app/api/revalidate?secret=YOUR_REVALIDATE_SECRET`
   - **Dataset:** `production`
   - **Trigger on:** Create, Update, Delete
   - **HTTP method:** POST
4. Save — done! Now saving in Studio updates your live site within seconds.

---

## 🌐 Deploy to Vercel

1. Push your repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add these environment variables in Vercel dashboard:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2024-01-01` |
| `SANITY_API_TOKEN` | Your Sanity API token |
| `SANITY_REVALIDATE_SECRET` | Your chosen secret string |
| `NEXT_PUBLIC_SITE_URL` | `https://yoursite.vercel.app` |

4. Deploy!
5. Set up the webhook (see above) to enable instant updates.

> **Important:** Go to **sanity.io/manage** → your project → **Settings** → **API** → **CORS Origins** → Add `https://yoursite.vercel.app` and check **Allow credentials**.

---

## 📸 Adding Images in Sanity Studio

Images are uploaded **directly** in the Studio — no Cloudinary or external hosting needed:
1. Open a project in Studio
2. Click the **Cover Image** field
3. Drag & drop or click to upload
4. Sanity hosts and serves images via its global CDN automatically

---

## 🎨 Design System

Light theme by default with a dark-mode toggle in the navbar (saved in the browser).
Colors live as CSS variables in `src/app/globals.css` (`:root` for light, `.dark` for dark).

| Token | Light | Used for |
|-------|-------|----------|
| `--bg` | `#ffffff` | Page background |
| `--fg` | `#101012` | Headings, buttons |
| `--muted` | `#5b5f66` | Body text |
| `--accent` | `#2bd69f` | Mint highlight, italic accent words |
| `--line` | `#e7e7ea` | Borders |

Fonts: **Inter** (text), **Instrument Serif** italic (accent words), **JetBrains Mono** (labels, tags).

---

## ✉️ Contact form (real email)

The form posts to `/api/contact`, which emails **CONTACT_TO_EMAIL** through SMTP (Nodemailer).

- **Subject** = the visitor's name
- **Body** = the visitor's message
- **Reply-To** = the visitor's email, so pressing Reply writes to them

Set these in `.env.local` and in Vercel → Settings → Environment Variables:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=goti.priyanka25@gmail.com
SMTP_PASS=<Gmail App Password, 16 characters>
CONTACT_TO_EMAIL=goti.priyanka25@gmail.com
```

Create the App Password at https://myaccount.google.com/apppasswords (needs 2-Step Verification on).
Mail servers only allow sending "from" an address you own, so the *From* line is your own mailbox
(shown as "Visitor Name (via portfolio)") and the visitor's address is in *Reply-To* and the message footer.

---

## 🌱 Updating content from the resume

```bash
npm run seed              # updates About, Skills, Experience. Never touches projects or your photo.
npm run seed -- --projects   # also re-seeds the 7 starter projects (overwrites Studio edits to them)
```

Upload your profile photo in Studio → About Me → Profile Photo. The resume button serves `public/resume.pdf`;
replace that file to update it.

---

## 🔧 Customisation

### Change fonts
Edit the Google Fonts URL in `src/app/layout.tsx` and update the font-family values in `src/app/globals.css`.

### Add new content types
1. Create a new schema file in `src/sanity/schemaTypes/`
2. Register it in `src/sanity/schemaTypes/index.ts`
3. Add it to the Studio structure in `src/sanity/config.ts`
4. Write a GROQ query in `src/lib/sanity.ts`
5. Fetch and display in the relevant page component

### Contact form email (old Resend note, no longer needed)
The form already sends email through SMTP (see above). The Resend snippet below is only an alternative:
```bash
npm install resend
```
```typescript
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({
  from: 'Portfolio <onboarding@resend.dev>',
  to: 'goti.priyanka25@gmail.com',
  subject: `New message from ${name}`,
  text: message,
});
```

---

Built with ❤️ by **Priyanka Goti**
[LinkedIn](https://www.linkedin.com/in/priyanka-goti-/) · [Email](mailto:goti.priyanka25@gmail.com)

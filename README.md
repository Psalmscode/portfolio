# Moses Iyanu Samson — WonderDev Portfolio

**Fullstack Developer · SvelteKit · Node.js · Three.js · PostgreSQL**

---

## Quick Start

```bash
npm install
npm run dev       # → http://localhost:5173
npm run build     # → /build (deploy this folder)
npm run preview   # preview production locally
```

---

## Before You Deploy — Replace These 5 Things

### 1. Formspree (Contact Form)
```
1. Go to https://formspree.io → sign up free
2. Create a new form
3. Copy your Form ID
4. Open src/routes/contact/+page.svelte line 6:
   const FORMSPREE = 'https://formspree.io/f/YOUR_FORM_ID';
```

### 2. Cal.com (Scheduling)
```
1. Go to https://cal.com → sign up free
2. Create a 30-min event type
3. Open src/routes/contact/+page.svelte
4. Replace 'wonderdev' with your Cal.com username
```

### 3. Resume
```
Replace static/resume.pdf with your real resume PDF
```

### 4. Project URLs
```
Edit src/lib/data/portfolio.js
Update github and demo URLs for each project
```

### 5. Email & Socials
```
Edit src/lib/data/portfolio.js → person.email, person.socials
```

---

## Deploy to Vercel

```bash
npm run build
npx vercel --prod
```

Or connect your GitHub repo to Vercel and it auto-deploys on push.

## Deploy to Netlify

```bash
npm run build
npx netlify deploy --prod --dir=build
```

## Deploy to Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy build
```

---

## Routes

| URL | Page |
|---|---|
| `/` | Home — Hero + Three.js + Terminal |
| `/about` | About — Bio + Experience + Story |
| `/projects` | Projects — Filter + Cards + Modal |
| `/skills` | Skills — Constellation + Bars |
| `/contact` | Contact — Form + Cal.com Scheduling |

---

© 2024 Moses Iyanu Samson · WonderDev · Made in Nigeria 🇳🇬

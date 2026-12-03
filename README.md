# vannya.dev — portfolio

Next.js site with a built-in admin (Keystatic) so you can add projects, certificates and more without touching code.

## 1. Run it on your laptop

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

- Website: http://localhost:3000
- Admin: http://localhost:3000/keystatic

Locally, the admin saves straight into the `content/` folder. Commit and push those changes like normal code.

## 2. Put it on GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
```

Create an empty repo on github.com (for example `vannya4806/portfolio`), then:

```bash
git remote add origin https://github.com/vannya4806/portfolio.git
git branch -M main
git push -u origin main
```

## 3. Deploy on Vercel

1. Go to vercel.com → **Add New → Project** → import the GitHub repo.
2. Keep the default settings and click **Deploy**.

Your site is live at `your-project.vercel.app`. Every push to `main` redeploys automatically.

## 4. Turn on the online admin (edit from anywhere, even your phone)

This lets `/keystatic` on the live site save changes to GitHub, which then redeploys the site.

1. On your laptop, create a file `.env.local` with:
   ```
   NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=vannya4806/portfolio
   ```
2. Run `npm run dev` and open http://localhost:3000/keystatic.
   Keystatic walks you through creating a GitHub App. When it finishes, it adds
   four values to `.env.local`:
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
   `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
3. In Vercel → your project → **Settings → Environment Variables**, add all five
   values from `.env.local`, then redeploy.
4. In the GitHub App settings (github.com → Settings → Developer settings → GitHub Apps → your app),
   add this callback URL:
   `https://YOUR-DOMAIN/api/keystatic/github/oauth/callback`

Now open `https://YOUR-DOMAIN/keystatic`, sign in with GitHub, edit, and save.
The site updates about a minute later.

Never commit `.env.local` (it is already in `.gitignore`).

## What you can edit in the admin

| Section | What it controls |
|---|---|
| Profile | Name, headline, status line, bio, email, GitHub, LinkedIn, CV upload, contact text, site URL |
| Portfolio versions | The three versions: `/` (AI Engineer), `/ios` (iOS Developer), `/uiux` (UI/UX Designer). Each has its own headline, bio, CV, and the projects, achievements, certificates and leadership it highlights, in order. An empty list shows everything |
| Projects | Cards and case study pages: role, date, summary, cover image, tags, key metrics, GitHub/Figma/demo/paper/App Store links, problem, approach steps, interactive results, extra sections. Toggles for **Published** and **Featured** |
| Experience & education | Timeline rows |
| Achievements | Award cards |
| Certificates | Name, issuer, date, image, credential ID, verification link |
| Leadership | Compact role list |

Tips:
- Empty fields and empty sections are hidden automatically (no certificates yet = no Certificates section).
- **Sort date** only controls the order (newest first); it is never shown.
- **Interactive results**: add 2 or more scenarios to a project to get the switchable buttons, like the NHPA audit capacity toggle.
- Set **Site URL** in Profile once you have your domain, so link previews on LinkedIn and WhatsApp work properly.

## Still to fill in

- LinkedIn URL and CV (Profile)
- Cover images for NasiCare and Wakabe (Projects)
- GitHub/Figma links for NasiCare, Bioner and Wakabe
- Your certificates

## Extras already included

- Custom 404 page
- Automatic dark mode
- Vercel Analytics: enable it in the Vercel dashboard (project → Analytics) to see visitors
- Link preview image generated from your profile

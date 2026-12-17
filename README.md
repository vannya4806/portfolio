# Vannya Ade Gunawan — portfolio (v2, "Saliency")

Next.js site with a built-in admin (Keystatic). Design: sage background, teal ink, persimmon accent, and an attention-heatmap hero that follows the cursor.

## Replace the old site with this one

Your current project folder already has git and Vercel set up. Keep those, swap the code:

1. In your current portfolio folder, delete these old items:
   `app/`, `components/`, `content/`, `lib/`, `styles/`, `keystatic.config.ts`, `package.json`, `package-lock.json`, `node_modules/`, `.next/`
   Keep: `.git/`, `.vercel/`, `.env.local` (if you have it), `public/` (you can keep old images).
2. Copy everything from this zip into that folder (allow it to overwrite).
3. Install and check:
   ```bash
   npm install
   npm run dev
   ```
   - Site: http://localhost:3000
   - Admin: http://localhost:3000/keystatic
4. Test the production build once:
   ```bash
   npm run build
   ```
5. Publish:
   ```bash
   git add -A
   git commit -m "Portfolio v2: Saliency design"
   git push
   ```
   (or `vercel --prod` if you deploy from the terminal)

The content structure changed, so the old `content/` folder from v1 does not work with this version. All the content from the new design is already filled in here.

## What you edit in the admin

| Section | What it controls |
|---|---|
| Profile | Name, status line, headline, bio, email, GitHub, LinkedIn, CV file, contact text, site URL |
| Projects | Card (type, year, one-line text, award badge, filter category, order) and the full case study: label, intro, role, team, timeline, tools, links, What I did, steps, 3 key decisions, results |
| Experience | Work rows |
| Education | Education rows |
| Awards | Rank, title, detail |
| Certificates | Name, detail, year |

Tips:
- **Order** decides the position (lower = first). The projects are 10, 20, 30… so you can slot a new one in between, e.g. 25.
- Empty case-study fields are hidden automatically.
- **Results** with 2 or more items show switch buttons (like NHPA's 3% / 5% / 7%).
- **CV:** `public/files/cv.pdf` is your current CV. Upload a new one in Profile → CV and the Download CV buttons use it.
- Set **Site URL** in Profile to your live address so link previews work.

## Fonts

Fonts are bundled with the site (Instrument Serif, Inter Tight, JetBrains Mono via Fontsource), so nothing loads from Google at build time.

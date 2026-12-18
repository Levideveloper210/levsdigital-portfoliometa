# Lev's Digital — Creative Portfolio

React + Vite + Tailwind CSS v3.4 + Lucide React. One-page portfolio for Lev's Digital:
Website Development & Management, Graphic Design, UI/UX Design, AI Business Automations.

The 4 supplied flyers rotate as the hero background and appear in Services / Selected Work.
The enquiry form opens WhatsApp (0702 539 7659) with the project details pre-filled.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Edit contact details
Open `src/App.jsx` and edit the `CONTACT` object at the top:
Instagram is set to @levsdigital. Add the business email when ready (intentionally blank, not invented).
Projects and testimonials are arrays/sections in the same file, easy to extend.

## Upload to GitHub
1. Create a new empty repository on GitHub (no README).
2. Unzip this project and upload ALL files INSIDE the folder
   (package.json must sit at the repo root, not inside a subfolder).
3. Commit.

## Deploy on Vercel
1. Vercel dashboard -> Add New -> Project -> import the GitHub repo.
2. Framework preset: Vite (auto-detected). Build command: npm run build. Output: dist.
3. Deploy. No environment variables needed.

## Still needed from client
- Confirm brand spelling: LEV'S DIGITAL (prompt) vs LVS DIGITAL (flyers/logo)
- Business email
- Live website project links + screenshots
- Real UI/UX case studies and AI automation workflow screenshots
- Authentic client testimonials
- Final domain (then update public/sitemap.xml)

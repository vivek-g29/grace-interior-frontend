# Grace Interior – frontend-only (Vercel)

No backend needed. Reviews, gallery data and contact settings now live in the code:
- Contact / WhatsApp / social links  -> `src/config.js`  (or `VITE_SITE_*` env vars in Vercel)
- Reviews & gallery data             -> `src/data/fallback.js`
- Bookings & Contact form            -> open WhatsApp (same as before)

## Run locally
    npm install
    npm run dev          # http://localhost:5173
    npm run build        # test the production build

## Deploy on Vercel
1. Push this folder to a GitHub repo (root of the repo = this folder).
2. vercel.com -> Add New -> Project -> import the repo.
3. Framework = Vite (auto). Build `npm run build`, Output `dist`. Click Deploy.
4. Project -> Settings -> Domains -> Add your domain, then set the DNS records Vercel shows
   (A record `76.76.21.21` for the root domain, CNAME `cname.vercel-dns.com` for `www`).
   Check Vercel's Domains page for the current values.

`vercel.json` already handles page refresh / deep links (/services?cat=ac, /areas/...).

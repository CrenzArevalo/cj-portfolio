# CJ — Crenz Arevalo Portfolio
React + Vite + Tailwind + React Router + native Three.js.

    npm install && npm run dev      # develop
    npm run build && npm run preview

Edit content in `src/data/`: `projects.js` (add real projects), `socialLinks.js` (email + social URLs; empty URLs are hidden),
`technologies.js` (mark `status: 'learning'` where applicable). Replace `public/images/profile-placeholder.svg` with your photo.
Deep links: `public/_redirects` (Netlify/Cloudflare) and `vercel.json` handle refreshes on `/projects/:slug`.

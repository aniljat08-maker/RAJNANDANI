# Rajnandani International website

Node 20+ chahiye.

    npm install
    npm run dev      # local server
    npm run build    # output: dist/
    npm run preview

Deploy (Vercel ya Netlify): repo import karein, build command `npm run build`,
output folder `dist`. SPA routing ke liye vercel.json aur public/_redirects included hain.

Business data: `src/data/siteConfig.ts`.

## 3D models (GLB)
1. File ko `public/models/` mein rakhein.
2. `src/data/siteConfig.ts` mein `modelPath` (ya `heroModelPath`) set karein, e.g. "/models/eicher.glb".
3. Model lagbhag 4 units lamba, nose +X direction mein, pahiye y=0 par. Draco compression off rakhein.

Sirf wahi models use karein jinka license aapke paas hai.

## Deploy
- Vercel: code GitHub par push karein, vercel.com > Add New Project > repo import (Vite auto detect).
- Netlify: repo import karein (build `npm run build`, publish `dist`), ya local build ka `dist` folder drag and drop karein.
- Domain jodne ke baad index.html mein `og:url` aur `og:image` (1200x630, poora https URL) add karein.

## Optional: Google Sheets
1. Nayi Sheet > Extensions > Apps Script:

       function doPost(e) {
         const d = JSON.parse(e.postData.contents);
         const row = [new Date(), d.ref, d.name, d.mobile, d.pickup, d.drop, d.vehicle, d.goods, d.weight, d.date, d.notes]
           .map(v => typeof v === "string" ? "'" + v : v);
         SpreadsheetApp.getActiveSheet().appendRow(row);
         return ContentService.createTextOutput("ok");
       }

2. Deploy > Web app (Execute as: Me, Access: Anyone). URL ko `VITE_SHEETS_URL` env variable mein daalein aur redeploy karein.

Note: yeh URL public hota hai, isliye spam aa sakta hai. Customer data collect karne par site par privacy notice dein.

## Launch checklist
- siteConfig.ts: asli rates, capacity, map URL, social links
- Sample reviews hatayein ya asli reviews daalein
- Phone, WhatsApp aur booking form mobile par test karein

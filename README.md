# Meridian — Demand Intelligence
Frontend-only Next.js prototype. Requires Node.js 20 or newer (use a supported LTS release).

```sh
npm install
npm run dev
```
Open http://localhost:3000. Production check: `npm run build`, then `npm start`.

All metrics are sample data; forecasts and elasticity are deterministic simulations, not ML. Role selection is a preview, not authentication. File selection does not import data. No external alerts or APIs are connected. CSV export and browser print/PDF are functional. Excel export is not implemented. Historical trend, customer segments, prior-period changes and date scaling are illustrative, not transaction-level analytics. Deploy using Vercel Next.js defaults. Commit the generated package-lock.json after npm install; never commit node_modules or .next.

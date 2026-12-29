# Lepton Launcher Website

Static React + Vite + TypeScript + Tailwind CSS website for **Lepton Launcher** (`Shadowstar2/Lepton-Launcher`), configured for **Cloudflare Pages**.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Cloudflare Pages Deployment

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **SPA fallback:** `public/_redirects` (`/* /index.html 200`)

## Routes

- `/` — Home, download link (GitHub Releases), feature highlights, curated Modrinth stack
- `/changelog` — Release history and milestone updates
- `/terms` — Terms of Service (suitable for Microsoft Entra Branding & properties)
- `/privacy` — Privacy Policy (direct official Microsoft OAuth 2.0, zero telemetry/credential collection)
- `/branding` — Branding & Assets policy (`assets/LICENSE` exception summary)

## Asset & Binary Policy

- No `.exe` installers are bundled in this repository; downloads link directly to [GitHub Releases](https://github.com/Shadowstar2/Lepton-Launcher/releases/latest).
- `public/icon.png` is copied into this repo so builds are completely standalone.
- Source code of Lepton Launcher is MIT-licensed; the **Lepton Launcher** name, logos, icons, and official Microsoft Entra Client ID (`1ddd72bd-4e17-44cc-b5e2-c7e4a56c70e6`) are **All Rights Reserved**.

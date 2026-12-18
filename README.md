# AlarmLock Ltd (alarmlock.co.nz) — Clean Release Package v21

Clean, supplier-free static website, hidden QR/NFC digital calling card, print-ready marketing suite, and branded backgrounds built for **AlarmLock Ltd** (East Tamaki, Auckland).

## Theme & Structure
- **Palette:** Red (`#D91E2A`) & White (`#FFFFFF`) upper sections, Deep Navy-Slate (`#0B1426`) lower bands & footer.
- **Public Pages:** `index.html` (simplified `0800 420 420` CTA, NZ brands, Yale 3109 spotlight), `products.html` (18 items across 7 filterable categories + cart drawer), `about.html` (Workshop & Mobile Van visual, PSPLA & NZ Certificate in Electronic Security Level 4, interactive security checklist, Google Reviews), `contact.html` (map + booking form), `404.html`.
- **Interactive Assistant:** `locky-bot.js` adds the floating **Locky** cartoon security assistant across all public pages (automatically omitted from hidden card/print pages).
- **Hidden Pages (`noindex, nofollow`, zero public links, excluded from `sitemap.xml` & `robots.txt`):**
  - `card.html` — Digital calling card for **Mel Garcia — Director & Locksmith** with one-tap `.vcf` download, direct links, and embedded offline QR code.
  - `print-card.html` — **8.6 cm × 5.4 cm** (10-up A4) front & back print station with cut marks toggle.
- **Print Suite (`print/`):**
  - `AlarmLock-A4-Flyer.pdf` & `a4-flyer.html`
  - `AlarmLock-Business-Cards-A4.pdf` (2-page 10-up A4, exact 8.6 cm × 5.4 cm)
  - `AlarmLock-Battery-Service-Stickers.pdf` & `battery-stickers.html` (24-up A4)
- **Branded Backgrounds (`backgrounds/`):**
  - `alarmlock-desktop-1920x1080.png`
  - `alarmlock-webcam-1920x1080.png`

## Deploying to GitHub Pages + GoDaddy
1. Upload the contents of this folder to the root of your GitHub repository (`main` branch).
2. In **Settings → Pages**, select **Deploy from a branch** → `main` / `/ (root)`.
3. Confirm `CNAME` contains `alarmlock.co.nz` (already included).
4. In **GoDaddy DNS** for `alarmlock.co.nz`, configure GitHub Pages `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` `CNAME` pointing to `<your-github-username>.github.io`.
5. Wait for DNS propagation, then enable **Enforce HTTPS** in GitHub Pages settings.

## NFC Card Setup (NTAG215)
Write `https://alarmlock.co.nz/card.html` to your NTAG215 PVC card using NFC Tools (iOS/Android).

## Quick Customisations
- **PSPLA Licence Number:** Update the compliance card comment inside `about.html` (and footer badge) once the licence number is ready for public display.
- **Swapping in Camera Photos:** The bundled `images/*.png` files are crisp studio-style vector/rendered illustrations (no stock photography was included). Replace any file in `images/` keeping the exact same filename to drop in real workshop or product photos with zero code edits.

# AlarmLock New Zealand — v20 Website, Storefront & Print Suite

Responsive **Red (`#D91E2A`), White (`#FFFFFF`), and Deep Navy-Slate (`#0B1426`)** static website package for **AlarmLock Security Services Limited** (NZBN: `9429041774168`).

White-label trade catalogue — zero third-party wholesale supplier branding is included anywhere in this package.

## What's New in v20
- **Authentic AlarmLock Logo (`assets/alarmlock-logo.png`):** Crisp trimmed/upscaled original *AlarmLock Total Security* logo wired across every webpage, calling card, A4 flyer, A4 Max Print Station, and battery service stickers.
- **8 Real Studio-Cleaned Product Photos (`assets/images/`):**
  - **Alarms:** `alarm-dsc.png`, `alarm-paradox.png`, `alarm-arrowhead.png`, `alarm-risco.png`
  - **CCTV:** `cctv-provision-2cam.png`, `cctv-hikvision-turret.png`
  - **Gate Automation:** `gate-bft-deimos.png`, `gate-hikvision-motor.jpg`
- **19-Product Storefront (`products-data.js`):** Added **Arrowhead (AAP) Elite Alarm**, **RISCO Touchscreen Alarm**, **Hikvision IP Turret CCTV**, **BFT Deimos Ultra Sliding Gate Motor**, and **Hikvision Automatic Sliding Gate Motor** (all POA).
- **Studio Photo Card Styling (`style.css` & `script.js`):** Real photo products render on clean white studio frames (`object-fit: contain`) across catalogue cards, quick-view modals, and cart thumbnails — zero cropping!
- **Trusted Security Brands Strip (`index.html`):** Yale, Lockwood, DSC, Paradox, Arrowhead, RISCO, Provision-ISR, Hikvision, Uniview, and BFT.
- **Dynamic JB Electronics Routing & Locky v20:** Checkout drawer detects all alarm & CCTV categories automatically and directs quotes to Jesse Brillo (`027 4977 208` / `jbelectronics@outlook.co.nz`). Locky answers Arrowhead, RISCO, Hikvision, and BFT queries.
- **About & Qualifications (`about.html`):** Added **NZ Certificate in Electronic Security (Level 4)** row alongside NZBN & PSPLA verification link.
- **Print Overflow Fix (`print-a4-max.html`):** Adjusted A4 top/bottom padding and row gap (`6mm` + `2.5mm` → `292mm` total height) so all **10 × `86mm × 54mm` cards** fit cleanly on one A4 page with zero blank overflow pages.

## Included Files
- `index.html`, `products.html`, `about.html`, `contact.html` — Core public website pages
- `card.html` — Hidden digital NFC/QR calling card (`noindex, nofollow`, unlinked from public nav) with `.vcf` save button & QR code
- `print-a4-max.html` — A4 Max Print Station (`86mm × 54mm` cards front/back + 2× A5 mini flyers)
- `flyer.html` — Print-ready A4 promotional flyer
- `battery-stickers.html` — Editable A4 alarm battery service sticker sheet (12, 18, or 24/sheet)
- `style.css`, `script.js`, `security-bot.js`, `products-data.js` — Shared storefront styles, cart/modal/filter engine, Locky chatbot & product catalogue
- `assets/alarmlock-logo.png` (+ backup `alarmlock-logo.svg`), `assets/locky-mascot.svg`, `assets/images/*` — Visual & photo assets

## Setup Checklist Before Going Live
1. **PSPLA Licence Number:** Open `about.html` and replace `#psplaLicenceDisplay` (`Verify via Ministry of Justice Register`) with AlarmLock's verified PSPLA licence number.
2. **NZ Certificate Level 4:** Confirm certificate holder details before publishing the qualification badge on `about.html`.
3. **Calling Card Profile:** Confirm name/title (`Mel Garcia — Director & Locksmith` or `Molino Garcia — Locksmith`) and direct mobile (`021 946 115`) in `card.html` and `print-a4-max.html`.
4. **Optional Photo Upgrades:**
   - Replace `assets/images/alarm-risco.png` if you obtain a higher-resolution RISCO touchscreen photo (source image was `210×240`).
   - Replace `assets/images/about-workshop.svg` with a real photo of your AlarmLock van / East Tamaki workshop anytime using the same filename or updating the `<img>` tag in `about.html`.
5. **GitHub Pages Deployment:** Upload the contents of `alarmlock-nz-v20/` to your repository root (e.g. `alarmlock.co.nz` custom domain on GoDaddy) and enable **Settings → Pages → Deploy from branch (`main` / `/root`)**.
6. **NFC Card Programming:** Write `https://alarmlock.co.nz/card.html` to your NTAG215 NFC card.

# RelaxCare Home Massage Website

Complete static website package for **RelaxCare Home Massage** (Kalyani, Kolkata).

## Folder Structure
- `index.html` — Full landing page with all sections, interactive Booking Modal, and Gallery Lightbox
- `css/styles.css` — Responsive styling matching the exact color palette (`#0d7377` teal, `#c9a961` gold, `#f5f1e8` ivory, `#eae4d5` warm sand, `#0a0a0a` footer) and typography (`Playfair Display` + `Inter`)
- `js/script.js` — Interactive booking modal with WhatsApp booking message generator, Google Review suggestion switcher + one-click clipboard copy, gallery lightbox, scroll-spy navigation, and mobile drawer
- `images/` — Brand logo, hero background, quote banner background, and all 6 therapy photos

## How to Run
1. Unzip `relaxcare-home-massage-website.zip`.
2. Double-click `index.html` to open directly in any browser, or upload the folder contents to any static host (Netlify, Vercel, GitHub Pages, cPanel, etc.).

## Easy Customization
- **WhatsApp Number:** Edit `WHATSAPP_NUMBER` at the top of `js/script.js` (currently `918637823089`).
- **Google Reviews Direct Link:** The review helper opens the Google review form at `https://g.page/r/CWT4fThixD1mEAI/review`; update the URL in `js/script.js` and `index.html` if it changes.

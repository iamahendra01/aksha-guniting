# Aksha Guniting website

Static multi-page site (HTML, CSS, JS). No build step needed: open `index.html`, or upload the folder to any web host.

## Structure
- `index.html`, `about.html`, `services.html`, `projects.html`, `contact.html`
- `services/` guniting, grouting, waterproofing, structural-repair detail pages
- `css/` style (base), pages, animations, responsive
- `js/` main (menu, gallery), animations (reveals, process timeline), contact (form validation)
- `assets/` images, logo (`logo/logo.svg`), favicon

## Before going live
1. **Replace the photos.** Images were cropped from the supplied brochure/flyer and are low resolution. Swap files in `assets/images/` (same names, 4:3 ratio) with real project photos. The Projects page says the images are samples; remove that note once they are verified client projects.
2. **Contact form.** There is no backend, so it opens WhatsApp or email with the enquiry prefilled. To store enquiries, connect a form service and edit `js/contact.js`.
3. **Name check.** The site uses "Naushad Khan". The signboard shows "Mohammad Nausad Khan". Confirm the legal name.
4. **Domain.** Canonical and Open Graph URLs assume https://www.akshaguniting.com.
5. **No statistics or certifications** are shown because none were supplied.
6. Fonts load from Google Fonts (Barlow, Barlow Condensed) with system fallbacks.

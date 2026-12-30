# Goldline I Tech Solutions: website redesign, Concept 02 (Dark Corporate)

An alternative design concept for goldline.in: bold, dark and typography-led, for an established B2B IT products distributor in Mumbai (founded 1993). It shares the verified business content, data model and asset rules of Concept 01 (`../goldline-web`), but the visual identity, layouts and components are new.

- **Stack:** React 19, Vite 8, React Router 7 and plain CSS with design tokens. The only other dependencies are self-hosted fonts (Space Grotesk for headings, Inter for body text) and lucide-react for a few line icons.
- **Output:** fully static. Every route is prerendered to HTML at build time, so search engines and link previews get real content. React then hydrates the page for interactivity.
- **Backend:** none required. See [Enquiry form](#enquiry-form).

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173 (or any free port)
npm run build      # production build + prerender + sitemap → dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # oxlint
```

Node 20 or newer is recommended (built and tested on Node 24).

## Deploy

`dist/` is a static site that works on any static host: Netlify, Vercel, Cloudflare Pages, S3/CloudFront, or Apache/Nginx.

- Each page exists as both `about/index.html` and `about.html`, so `/about` resolves correctly whatever the host's convention.
- Use `404.html` as the not-found page (Netlify and Cloudflare Pages do this automatically).
- **HTTPS:** enable it on the host and redirect `http://` to `https://`. The old site had no HTTPS.
- Before launch, set the production domain in `src/config/company.js` (`siteUrl`). It feeds canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt`.

---

## Project structure

```
src/
  config/company.js        ← ALL business info (address, phones, emails, social, open questions)
  data/categories.js       ← 6 product categories
  data/products.js         ← product lines (not SKUs), with original imagery
  data/brands.js           ← brands, split into 'authorised' and 'portfolio'
  routes.js                ← routes to prerender and include in the sitemap
  components/              ← Navbar (mega menu + mobile sheet), Footer, PageHero, Label, CategoryGrid,
                             Plate (product line card), BrandWall, ClosingCTA, Button, Reveal, Seo, Layout
  pages/                   ← Home, About, Products, ProductCategory, Brands, WhyGoldline, Contact, NotFound
  styles/tokens.css        ← colour, type, spacing, motion tokens
  styles/base.css          ← reset, layout primitives, shared helpers
  entry-server.jsx         ← used only by the prerender step
scripts/prerender.mjs      ← renders each route to static HTML, writes sitemap.xml and robots.txt
public/images/             ← optimised assets that are actually used (deployed)
source-assets/             ← NOT deployed: untouched originals from goldline.in, kept for reference
```

To change a phone number, email or address, edit `src/config/company.js` and nothing else.
To add a product line, add an entry to `src/data/products.js`.

## Pages

| Route | Page |
|---|---|
| `/` | Home: cinematic hero, numbers, About, asymmetric product portfolio, "Original is the only standard", brand relationships, Why Goldline, closing CTA |
| `/about` | About Us: story and timeline, mission and values, distribution capabilities, genuine-products commitment, relationships |
| `/products` | Category showcase and a catalogue index of every product line |
| `/products/:slug` | 6 category pages: computers-laptops, printing, storage, mobile-tablets, accessories-peripherals, business-technology |
| `/brands` | Authorised brands (logo rows) and portfolio brands |
| `/why-goldline` | Six numbered chapters: experience, genuine products, infrastructure, distribution, quality, relationships |
| `/contact` | Contact details, company facts, click-to-load map, enquiry form |
| `*` | 404 page |

---

## Concept 02: design system

- **Palette** (`src/styles/tokens.css`): page `#101311`, alternate sections `#171B18`, surfaces `#1D231F`, hairlines `#303832`, text `#F4F6F4` / `#A1AAA3`, green `#18A65A` and deep green `#0C5434`. Green is used for actions, labels, index numbers and key figures. Home and About each have one full-green section: the genuine-products statement.
- **Type:** Space Grotesk in sentence case for headings, weights 300/400/500/600 only, and small letter-spaced labels for metadata. Inter is used for reading text. Light-weight numerals act as section markers. Outlined text was removed, because the variable font's overlapping contours showed through.
- **Structure:** faint four-column architectural rules behind the hero blocks, hairline grids, numbered sections ("01 — About Goldline"), and small "Fig." captions that tie the imagery to a spec-sheet feel.
- **Hero (design correction, Dec 2026):** "Technology. Delivered with Trust." in sentence case at a controlled size, with a split composition. Copy sits on charcoal, and the HP OfficeJet and Seagate drive cut-outs stand on an off-white studio panel that runs to the screen edge. Both are shown at no more than native size. The laptop banner (purple screen) is no longer used anywhere.
- **Section rhythm:** charcoal hero, numbers, About on a dark tone, product catalogue on off-white, green genuine-products statement, brands on off-white, Why Goldline on charcoal, black closing CTA. Column rules are kept faint and appear only in hero areas.
- **Imagery:** the transparent banner cut-outs sit directly on the dark ground under a soft pool of light, with a drop shadow. Catalogue photos were shot on white, so they sit on light "specimen plates" (`--c-plate`) instead of being cut out badly. Nothing is shown larger than its native size.
- **Logo:** the existing white-wordmark variant (`goldline-logo-light.png`); the green "G" mark is unchanged. Manufacturer logos sit on light tiles in greyscale, with colour returning on hover. They are not inverted, because several (HP, Samsung) would lose their artwork.
- **Motion:** line-by-line headline reveals, a slide-in for the hero product, fade-ups on scroll, wipe-in fills on buttons, and hover zoom on products. There is no parallax, no glow and no scroll hijacking, and all of it is disabled under `prefers-reduced-motion`.
- **Categories:** the old site's eight sections are grouped into the six the brief asks for. Printers and original ink/toner become *Printing Solutions*. Apple, Samsung and Lenovo devices become *Mobile & Tablets*. Targus and laptop/desktop accessories become *Accessories & Peripherals*. Microsoft licences and copier/specialty paper become *Business Technology*, which has no original imagery and is presented typographically.

## Shared design decisions

- **Product lines, not models.** The old catalogue listed 2015–16 models, so the catalogue lists product lines. Each line links to an enquiry for current models. There are no prices, specs or checkout.

## Assets reused from the original site

All imagery comes from goldline.in. No stock photography, AI images or redrawn logos are used.

- **Logo:** the white-wordmark variant of the original logo throughout (the dark site needs it); `goldline-logo-original.png` is kept for structured data; the "G" mark is used for the favicons.
- **Banner crops** (from `images/img/131–137.png`): laptops, HP OfficeJet, HP LaserJet toner range, Samsung MFP, Samsung toner, Canon PIXMA, Canon toner, Seagate portable drives, Targus bags, Galaxy Note Edge.
- **Product photographs:** 64 original catalogue images across HP, Dell and Lenovo computers; HP, Samsung, Canon, Brother, Epson and Ricoh printers; Apple; Samsung; Seagate; SanDisk, Sony and HP storage; and Targus bags.
- **Consumables:** HP ink and toner cartridge images.
- **Manufacturer logos:** HP, Samsung, Brother, Xerox, Canon, Microsoft and Seagate, shown in greyscale on light tiles. Brands with no logo file are shown as plain text.
- **Generated from the above:** `og-image.jpg` (dark social share image: logo plus the laptops crop at native size), `favicon.ico`, `favicon-32.png` and `apple-touch-icon.png`.

Not used, but kept in `source-assets/`: the low-resolution category and intro graphics (143×279 and 250×150), alternate product angles, and the full original banners. `products/hplap2.jpg` was corrupt on the original server, and `hplap3` was already missing there.

Deployed images were recompressed from 2.4 MB to 0.9 MB with no visible loss. Untouched copies are in `source-assets/original-used/`.

---

## Enquiry form

The form validates on the client: required fields, email and phone format, inline errors, an error summary that receives focus, `aria-invalid` and `aria-describedby`. It also has a honeypot field against spam bots.

**No backend is configured, so the form never claims an enquiry was "sent".** On submit it opens the visitor's email app with the enquiry prefilled and addressed to `company.enquiryEmail`, and tells them to press send there.

To receive enquiries directly, set an endpoint at build time:

```bash
VITE_ENQUIRY_ENDPOINT=https://your-endpoint.example/enquiry npm run build
```

The form then sends a `POST` with JSON `{ name, email, phone, company, product, message }`. It shows a success state only on a 2xx response, and an error state with an email fallback otherwise. Options include a small serverless function (Netlify or Vercel functions, Cloudflare Workers) that emails the team, or a form service such as Formspree or Basin. Whichever you choose should also handle spam filtering and confirmation emails.

"Enquire about this range" links pass `?product=…` to the contact page, which prefills the "Product or service" field.

---

## Needs client confirmation

These are listed in `needsConfirmation` in `src/config/company.js`. Nothing below was invented: where the old site was unclear, the information was left out.

1. **Enquiry email.** The old homepage used `enquiry@`, and the old contact page used `sales@` and `admin@`. The site shows `enquiry@` and `sales@`, and the form sends to `enquiry@`. `admin@` is hidden.
2. **Fax number** `088-85412369` doesn't look like a Mumbai number, so it is omitted.
3. **Authorised distributor status** for HP, Samsung, Brother, Xerox, Canon, Microsoft and Seagate. This is claimed on the old site and shown as such. Please confirm each one is still current.
4. **Portfolio brands** (Dell, Lenovo, Apple, Epson, Ricoh, Targus, SanDisk, Sony): are they still supplied?
5. **Networking products** were requested in an earlier brief but never appeared on the old site, so they are left out.
6. **Office and warehouse locations**, if they should be shown.
7. **Social profiles:** the Facebook and X/Twitter links exist in config but are hidden (`enabled: false`). Google+ and the personal LinkedIn link were removed.
8. **Business hours, GSTIN and certifications.**
9. **Production domain and HTTPS.**
10. **Testimonials** from the old site were not reused: one appeared twice under different titles, and one praised the web agency instead of Goldline. Real, approved client testimonials can be added later.
11. **Map:** it uses the address from the old site and loads only when a visitor clicks "Show map". Please confirm the pin is right.
12. **Category grouping (Concept 02):** the six categories regroup the old site's eight sections, as described above. Please confirm the names, especially *Business Technology* (Microsoft licences plus copier and specialty paper).

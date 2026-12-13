# ZAK Interior Fit Out – Website

Plain static site (HTML/CSS/JS). No build step, no dependencies.

```
index.html               Home page
fit-out.html             Service page: Interior Fit-out & Renovation
civil-works.html         Service page: Civil Works
mep-services.html        Service page: MEP Services
steel-fabrication.html   Service page: Steel Fabrication
404.html                 "Page not found"
style.css / script.js    Styles and behaviour
images/  fonts/          Assets (WebP images, self-hosted Poppins font)
sitemap.xml robots.txt   SEO
_headers                 Caching + security headers (Netlify & Cloudflare Pages)
```

Preview locally: `npx serve .` (or just open index.html).

## Deploy

**Netlify (recommended – the quote form works out of the box)**
1. Push this folder to a GitHub repo, then Netlify → Add new site → Import from Git
   (or drag the folder onto app.netlify.com/drop).
2. Build command: *(empty)* · Publish directory: `.`
3. Forms: Netlify detects the `quote` form automatically. In Site settings → Forms →
   Form notifications, add an email notification to info@zakcontracting.com.

**Vercel / Cloudflare Pages / GitHub Pages / Azure Static Web Apps** also work.
On these hosts, open `script.js` and set `USE_NETLIFY_FORMS = false`, so that
"Send Request" opens the visitor's email app. The WhatsApp button works everywhere.

**Custom domain:** add `zakcontracting.com` + `www` in the host dashboard and create the
DNS records it shows. Do NOT change the MX records (company email).
If the live domain is different, search-and-replace `https://zakcontracting.com`
in all .html files, sitemap.xml and robots.txt.

## Colour palette
- Live colour: change `data-theme="gold"` on the `<html>` tag of every page to
  `crimson`, `emerald`, `royal`, `bronze`, `teal` or `mono`.
- Try palettes: open the site with `?preview` at the end of the URL
  (e.g. `https://zakcontracting.com/?preview`). A palette button appears; normal
  visitors never see it.

## Content to fill in (search the HTML for "TODO", "STATS", "TESTIMONIALS", "MAP")
- [x] Logo cleaned (watermark removed, transparent PNG from the PDF). An original SVG from the designer is still better → replace `images/logo.webp` and `images/logo.png`
- [ ] Original project photos (higher quality) → replace `images/p01.webp` … `p20.webp`
- [x] Project captions added (describe what's in each photo) → edit in `script.js`; add project names / locations if known
- [ ] Numbers strip (years, projects, team) → index.html, remove `hidden` from the stats section
- [ ] Client testimonials → index.html, remove `hidden` from the testimonials section
- [ ] Office address + Google Maps embed → index.html contact section
- [ ] Trade licence number → footer of each page
- [ ] Confirm permission to display client logos
- [ ] Analytics snippet (Cloudflare Web Analytics / GA4) → `<head>` of each page
- [ ] Create a Google Business Profile and submit sitemap.xml in Google Search Console

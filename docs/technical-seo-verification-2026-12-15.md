# Technical SEO verification — 2026-12-15

**Production site:** https://www.nisalshrestha.com.np  
**Source commit at start of audit:** `db042be`

## Public site checks

- The homepage, `/robots.txt`, and `/sitemap.xml` returned HTTP 200 over HTTPS.
- The sitemap listed 9 public URLs: 5 main pages and 4 articles. All 9 returned HTTP 200 and `index, follow` in the rendered markup.
- Each sitemap page had one H1, a canonical URL, and no meaningful image without alt text. The homepage canonical omits the trailing slash but resolves to the same root resource.
- All 9 unique internal path targets found in public page links returned HTTP 200.
- Rendered JSON-LD parsed as `ProfessionalService` across the site and `BlogPosting` on article pages.

## Responsive build checks

The production source build was tested locally in headless Chromium at **360 px**, **768 px**, and **1280 px** for all 9 sitemap routes (27 route-and-width checks). Every route returned HTTP 200, had exactly one H1, and had **zero horizontal document overflow**. At phone width, the mobile menu opened with Home, About Me, Services, Blog, Contact, and consultation links visible without panel overflow. The contact page showed the Formspree form and its submit button at phone width. No test message was submitted.

## Image and speed work

- The phone viewport selected the 480 px WebP hero portrait (20,368 bytes). The 960 px version is 86,022 bytes; the original PNG is 1,824,243 bytes.
- The hero image has high fetch priority. The lower portrait uses lazy loading. The WebP logo is 12,626 bytes versus 454,041 bytes for the original PNG.
- A fresh PageSpeed Insights API request returned HTTP 429. This audit therefore **does not claim a new PageSpeed score, LCP, CLS, or field Core Web Vitals pass**. Recheck those measures in PageSpeed Insights or Search Console when available.

The live public status, HTML, and link checks above were made against the production domain. The responsive checks were made against a local server built from the same repository source because the headless test browser did not trust the network proxy's certificate for the live domain.

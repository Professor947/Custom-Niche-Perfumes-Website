# linkinworldtech.com — audit fixes

The live site (one hand-built `index.html` on Hostinger) with the code-level fixes from the
website audit (28 Nov 2026). The design, colours, fonts and layout are unchanged.

## What changed

| Audit finding | Fix in this folder |
|---|---|
| robots.txt and sitemap.xml return errors | Added `robots.txt` and `sitemap.xml` (home, 4 service pages, privacy, terms) |
| One page; services have no URL of their own | Added `services/*.html`, one page per service, built from the site's own copy. Service titles on the Services view link to them |
| No privacy policy or terms | Added `privacy.html` and `terms.html`, linked in the footer and in a note under each form |
| Two forms with different fields | The home form now asks for the same fields as the Contact form (including "What do you need?") |
| No booking route for the free 20-minute call | "Book a free 20-minute call" on the home contact block selects the discovery call in the form. Service pages link to the Contact form with that service pre-selected (`?need=`) |
| Copy slips | "Build **a** system from scratch"; Cybersecurity tile now reads "Security and compliance assessment, resilience and monitoring" |
| No security headers; www and bare domain both serve the site | `.htaccess`: HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, a 301 redirect from www to the bare domain, and caching and compression |
| Speed (not measured) | The header logo was a 622 KB image inlined in the page. It's now resized to 15 KB with no visible change, so the page is about 0.8 MB lighter |

The honeypot "Website" field was already hidden from people and screen readers, so it was left as is.

## Deploy (Hostinger hPanel → File Manager → `public_html`)

1. Back up the current `index.html` first.
2. Upload `index.html`, `privacy.html`, `terms.html`, `robots.txt`, `sitemap.xml`, and the `services/` and `assets/` folders.
   Keep the existing `contact.php` and `assets/` files. The new assets files don't replace any existing ones.
3. `.htaccess`: if `public_html` already has one, paste these blocks into it rather than replacing it.
4. Purge the Hostinger CDN cache, then check https://linkinworldtech.com/robots.txt and https://securityheaders.com.
5. Send a test message through both forms.

## Still to do outside the code

- **DMARC:** in the DNS zone, change `_dmarc` from `p=none` to `p=quarantine` once a week of reports looks clean, and confirm DKIM is on in Hostinger Email (or Google Workspace).
- **Search Console and Bing Webmaster Tools:** verify the domain and submit `https://linkinworldtech.com/sitemap.xml`.
- **Universal Analytics:** there's no analytics tag in the page itself. If BuiltWith still shows one, it's being injected from hPanel (Website → Analytics / Integrations). Remove the UA tag there and keep GA4.
- **Content only the business can supply:**
  - the name, photo, certifications and LinkedIn of the technical lead behind "15+ years";
  - case studies with sector, country and year;
  - testimonials;
  - working hours in GMT and GST;
  - a Calendly-style booking link;
  - LinkedIn, Clutch and Google Business profile URLs.
- **Legal review:** the privacy policy and terms are a sound starting point written from what the site actually collects. Have them checked before relying on them.

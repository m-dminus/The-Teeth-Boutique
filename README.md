# The Teeth Boutique — website

The public website of The Teeth Boutique (1933 W Irving Park Rd, Suite 1, Chicago, IL 60613), published with
GitHub Pages for https://www.theteethboutique.com. The domain's DNS still points at the old site until the
steps under "Going live" are done.

| Path | What it is |
| --- | --- |
| `site/` | The 89 built pages (88 folders, one per URL, and `404.html`), plus `sitemap.xml`, `robots.txt`, `static/` (CSS, JS, logos, the four fillable PDFs, the printable Notice of Privacy Practices), `.nojekyll` and a `CNAME` file. This folder is published as is. The `CNAME` file is what tells GitHub Pages the site's address (`www.theteethboutique.com`), so keep it. |
| `site/notice-of-privacy-practices/` | The practice's HIPAA Notice of Privacy Practices (effective October 2024), word for word from pages 4 and 5 of the office's patient packet ("Teeth Boutique Final Patient Packet.pdf"). The same two pages are the printable copy at `site/static/files/tb-notice-of-privacy-practices.pdf`. Every page links to it from the footer, because a covered entity with a website must post its notice there (45 CFR 164.520(c)(3)(i)). The one difference from the paper: the paper prints the HHS web address twice with stray brackets, and the page shows it once as a link. When the practice revises its notice, replace the text here and the PDF together, and never edit the wording on its own. This page exists only in this repository, not in the source kit. |
| `site/patient-information/…` and the other legacy folders | 64 small pages, one per address of the old site, that send the visitor on to the new address, plus one that sends `/about/smile-gallery/` to `/about/` while the gallery has no photographs (`tools/redirects.csv` lists all 65). GitHub Pages cannot send server-side 301s, so these pages do the job with an instant `meta refresh`, a `canonical` link to the new address and `noindex`. |
| `site/.htaccess`, `site/_redirects` | The same 65 redirects for an Apache or Netlify host. Not published here (the workflow leaves them out). |
| `tools/make_redirect_pages.py` | Regenerates the redirect pages from `tools/redirects.csv`. Run it from the repository root after changing the list. |
| `.github/workflows/pages.yml` | On every push to `main`, or from the Actions tab on `main`, copies `site/` to the `gh-pages` branch. GitHub Pages serves that branch. Never edit `gh-pages` by hand: each publish replaces it. The workflow's green check only means the branch was pushed; the run named "pages build and deployment" that follows it is the one that puts the site live, so check that one too. The workflow refuses to publish if `site/CNAME`, `site/.nojekyll` or `site/index.html` is missing. |

Edit `site/` directly: it is the only up-to-date copy of the website. The source kit the site was first built
from (the page copy, the Jinja template, the build script and the Node/PostgreSQL backend) is in the private
repository `TheTeethBoutique/TB-Site`, in `sep 19 2026/TB-Site-Source-Code/TB Site Source/`, and has not
changed since 2026-09-19. None of the changes made here since then were carried back to it: all 89 of its
pages, its stylesheet and all four of its scripts differ from `site/`, and none of its pages links to the
Notice of Privacy Practices. Do not rebuild the site from the kit and copy the result over `site/`: that
would undo all of those changes. The kit's `server/` folder is still the reference for the backend of online
booking, the patient portal and the staff console.

## What works without the backend

Every page is static. Three pages talk to the practice's own API at `https://api.theteethboutique.com`
(not yet deployed):

- `/book/` shows the booking form; when the API is unreachable it tells the visitor to call 773-857-2290.
- `/portal/` shows "The portal is briefly unavailable. Call 773-857-2290".
- `/staff/` asks for a staff token and is excluded from search engines by `robots.txt`.

Nothing else depends on it. Online payment in the portal stays off until a Stripe publishable key is added to
`site/portal/index.html` (see `server/FRONTEND_INTEGRATION.md` in the source kit).

## Going live (one-time)

Today the domain is registered at GoDaddy, its DNS is served by the old website vendor's nameservers
(`ns1.pbhsdns.com`, `ns2.pbhsdns.com`), and the old site answers on Cloudflare addresses. Email for the domain
is at Proton Mail and must keep working, so every mail record below is copied from the current zone.

Done on 2026-12-04:

- GitHub Pages is on for this repository and serves the `gh-pages` branch. The first build and deploy
  succeeded.
- The custom domain is set to `www.theteethboutique.com` (GitHub read it from `site/CNAME`). Because of that,
  `https://m-dminus.github.io/The-Teeth-Boutique/` now redirects to the domain, and until the DNS below points
  here that redirect lands on the old site.

Still to do, in this order (steps 1 and 2 are one sitting at GoDaddy):

1. **GoDaddy → the domain → DNS → Nameservers → change to GoDaddy's default nameservers.** This takes the zone
   away from the old vendor. Before saving, confirm DNSSEC is off (it is, as of 2026-10-09: no DS record).
2. **GoDaddy → DNS records.** Delete whatever GoDaddy pre-fills for `@` and `www` (parking/forwarding records),
   then add exactly these:

   | Type | Name | Value | Why |
   | --- | --- | --- | --- |
   | A | `@` | `185.199.108.153` | GitHub Pages (apex → redirects to www) |
   | A | `@` | `185.199.109.153` | GitHub Pages |
   | A | `@` | `185.199.110.153` | GitHub Pages |
   | A | `@` | `185.199.111.153` | GitHub Pages |
   | AAAA | `@` | `2606:50c0:8000::153` | GitHub Pages (IPv6) |
   | AAAA | `@` | `2606:50c0:8001::153` | GitHub Pages (IPv6) |
   | AAAA | `@` | `2606:50c0:8002::153` | GitHub Pages (IPv6) |
   | AAAA | `@` | `2606:50c0:8003::153` | GitHub Pages (IPv6) |
   | CNAME | `www` | `m-dminus.github.io` | GitHub Pages (the site) |
   | MX | `@` | `mail.protonmail.ch` priority `10` | Proton Mail (current) |
   | MX | `@` | `mailsec.protonmail.ch` priority `20` | Proton Mail (current) |
   | TXT | `@` | `v=spf1 include:_spf.protonmail.ch ~all` | Proton Mail SPF (current) |
   | TXT | `@` | `protonmail-verification=a12b2ad03081292ce526fab7121fde9ac4b263b8` | Proton domain verification (current) |
   | TXT | `_dmarc` | `v=DMARC1; p=quarantine` | DMARC (current) |
   | CNAME | `protonmail._domainkey` | `protonmail.domainkey.dsbkb4uug2qelew7pepoigkawelyo6kf7hrde6z7lxeraxvo5gcxq.domains.proton.ch` | Proton DKIM (current) |
   | CNAME | `protonmail2._domainkey` | `protonmail2.domainkey.dsbkb4uug2qelew7pepoigkawelyo6kf7hrde6z7lxeraxvo5gcxq.domains.proton.ch` | Proton DKIM (current) |
   | CNAME | `protonmail3._domainkey` | `protonmail3.domainkey.dsbkb4uug2qelew7pepoigkawelyo6kf7hrde6z7lxeraxvo5gcxq.domains.proton.ch` | Proton DKIM (current) |

   Do not add a wildcard (`*`) record. The mail records are the ones the current zone answers with on
   2026-10-09; if the old vendor's zone holds other records (a subdomain for another service), ask them for a
   zone export before switching, because those would stop resolving.
3. **Wait for DNS**, then in GitHub → Settings → Pages tick **Enforce HTTPS** once it becomes available (GitHub
   issues the certificate itself; the option can take up to 24 hours to appear after DNS changes).
4. **Verify the domain in GitHub** (Settings → Pages → Verified domains for the account) by adding the TXT record
   GitHub shows there. This stops anyone else from pointing a GitHub Pages site at a subdomain of the domain.

To go back to the old site: switch the nameservers at GoDaddy back to `ns1.pbhsdns.com` / `ns2.pbhsdns.com`.

## Checks before launch

Serve `site/` with any static file server and browse it. Results on 2026-12-16, after the accessibility,
printing, script and wording fixes:

- 5,216 internal references in all 154 HTML files resolve, links to a section of a page included; 0 broken. This
  counts every same-site `href`, `src`, `srcset`, form `action`, `og:url`, `og:image` and redirect target, so it
  is not comparable with the earlier counts below. All 65 redirect pages land on their `tools/redirects.csv`
  target, the 87 `sitemap.xml` URLs are all real pages, and all 89 pages carry the footer link to the notice
  exactly once. No page, stylesheet or script contains a non-ASCII character.
- All 89 pages at 390 px and 1280 px in Chromium: 0 horizontal overflow, 0 script errors, 0 failed requests and
  0 axe-core 4.10.3 violations of any impact, skipped heading levels included. With the phone menu open (home
  page and Dental Implants): 0 violations.
- Fade-in: none of the 393 fade-in blocks stays invisible after scrolling, with `main.js` blocked, with `main.js`
  throwing an error, with `main.js` arriving 6 s late, with JavaScript off, or with reduced motion.
- Keyboard: 11,758 focus stops on all 89 pages at 390 px and 1280 px, Tab and Shift+Tab; none sits under the
  sticky header, including the first Tab after the skip link. The phone menu on all 89 pages: focus moves to the
  close button and stays in the menu, the page behind it is hidden from screen readers, and Escape or the close
  button returns focus to the menu button.
- Printing at 1280 px and 390 px, straight after the page loads: every printout has all of the page's own text,
  closed FAQ answers included (79,887 words over 178 printouts, the same as with every block and answer opened
  first). No site text prints below 4.5:1 contrast on white; the only light text is "Open in Maps" inside the
  embedded Google map on `/contact/`.
- Phone numbers: 0 split across lines on all 89 pages at 320, 360, 390, 414, 768, 1024 and 1280 px, and 0 in the
  messages the booking and portal scripts write (`/book/` and `/portal/` at six widths).
- With the API failing in six ways (no connection, 500 with JSON, 500 with an HTML page, 200 with broken JSON, 200
  with an HTML page, a 20 s delay): 126 cases (booking 12, portal 72, staff console 42), 0 script errors. Booking
  shows 773-857-2290 in every case.

Earlier results on 2026-12-14, after the Notice of Privacy Practices page was added:

- The notice on the page matches pages 4 and 5 of the office's patient packet word for word (464 words, compared
  by script), apart from the HHS web address noted above. The printable PDF's two pages equal the packet's.
- 5,034 internal links, sources, redirect targets, canonical and `og:url` addresses across all 154 HTML files
  resolve; 0 broken (the 2026-11-07 figure below did not count `og:url`; counted that way today's is 4,946). All 65
  redirect pages land on their `tools/redirects.csv` target, and the 87 `sitemap.xml` URLs are all real pages.
  All 89 pages carry the footer link to the notice exactly once.
- The notice at nine screen sizes from 320x568 to 1920x1080, phones held sideways included: text visible, no
  horizontal overflow, no script errors. The first version of the page failed this at 568x320, 480x320 and
  667x375: the whole notice sat in one fade-in block (`class="rv"`), and `main.js` only revealed a block once
  12% of it was on screen, which a block that tall never reaches on a short screen. Three changes followed:
  the notice no longer fades in at all, `main.js` reveals a block as soon as any part of it is on screen, and
  every page carries a `<noscript>` style so fade-in blocks are visible with JavaScript off (before, they
  stayed invisible).
- Footer on all 89 pages at 390 px and 1280 px: six links, none clipped or overlapping, no horizontal overflow.

Earlier results on 2026-11-07, after the launch cleanup
(empty photo frames removed, Smile Gallery hidden, footer gutter fixed, draft labels removed):

- 4,806 internal links, sources and redirect targets across all 153 HTML files resolve; 0 broken. All 65
  redirect pages land on their `tools/redirects.csv` target, and the 86 `sitemap.xml` URLs are all real pages.
- 88 pages at 390 px and 1280 px in Chromium: 0 page errors, 0 console errors other than the expected
  `api.theteethboutique.com` call on `/portal/`, 0 failed same-origin requests, 0 horizontal overflow.
- The footer text lines up with the page content at every width (it touched the screen edge below 1200 px).

Earlier results on 2026-10-10 (commit on `main` after the audit fixes; page counts are from before the
Smile Gallery was hidden):

- A crawl of every internal link and asset from `/` found 0 broken links and 0 page errors and reached 87
  pages; the only page not linked from anywhere is `/staff/`, on purpose. Every redirect page's target exists.
- All 89 pages at 390 px and 1280 px: no horizontal overflow, no broken images, no script errors, and 0
  serious or critical axe-core 4.10.3 findings (measured after the reveal animations finish; mid-animation
  the fading text reads as low-contrast, which is not what a visitor sees).
- With the API unreachable, `/book/` shows "Online scheduling is briefly unavailable. Call 773-857-2290"
  after a visit reason is picked, `/portal/` shows "The portal is briefly unavailable. Call 773-857-2290",
  and `/staff/` shows only the token form. No script errors on any of the three.
- The three scripts pass their Playwright harnesses (staff console 130 checks over five rounds, booking and
  portal harnesses), ESLint with browser globals, `node --check`; every page, stylesheet and script is 7-bit
  ASCII.

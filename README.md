# Cloudflare migration candidate

Start with `docs/DEPLOYMENT.md` and `docs/AUDIT.md`. Use npm and Node 24; no backend is included. Fresh build and release checks are required before production. The original hosting documentation follows.

# Naming.co.in

This is the editable Next.js source for the 14 December 2026 redesign. The site includes the homepage, 100 articles, a searchable Insights index, 25 portfolio entries, five client testimonials, seven service descriptions, 20 FAQs and a custom error page.

## Publish the ready-made version

1. Back up your current web root. Extract the separate **Naming-Ready-to-Upload.zip** on a staging host first.
2. Put the contents of the ZIP at the domain root so that index.html is directly inside the web root. Include the supplied .htaccess on Apache. The export needs no Node process, database, API keys, hosted fonts or tracking service.
3. Use HTTPS. Choose one canonical host, https://naming.co.in, and redirect www to it. Keep directory index support for index.html and redirect directory requests to their trailing-slash address. Do not apply a single-page fallback. Unknown paths should serve 404.html with a 404 status.
4. Apache with the required overrides enabled can read .htaccess. For Nginx, use deploy/nginx.conf inside the TLS server block and set its root to your actual folder. The default Nginx http configuration should include mime.types. The _headers file is for static platforms that support it. On other hosts, configure the equivalent HTTP headers directly using scripts/security.mjs as reference. Review HSTS before enabling it on an existing domain.
5. Preserve the exported CSS and JS exactly. The browser checks their hashes. Disable automatic HTML rewriting, script injection, third-party optimisation and JS/CSS minification at the CDN. Brotli and gzip transport compression are fine.
6. Confirm that the HTTPS homepage, /portfolio/, /testimonials/, /naming-insights/, a deep article URL, /robots.txt and /sitemap.xml work. Review the contact handoff on a phone. Switch traffic only after checking staging. Keep the earlier version as a rollback option.

Never put the source ZIP, configuration files, credentials or backups into the public web root.

## Edit locally

Use Node.js 24 LTS with npm. Run these commands from the project folder.

```sh
npm ci
npm run develop
```

Open the local address shown in the terminal. Stop development before a production build. To generate and check the exact deployment files, run the following.

```sh
npm run build
npm run check
npm start
```

The preview listens on 127.0.0.1 port 3000 by default. Set HOST or PORT for a different local binding. Publish the contents of out/ after each rebuild. The production output uses Next.js to pre-render the pages, then removes the general hydration runtime. Navigation is standard HTML, with progressive enhancements in public/site.js. If you add client-side React state or Next.js client navigation, change scripts/finalize.mjs and the matching security rules to support it. Test the exported version before publishing.

## Where to edit

- app/page.jsx contains the homepage introduction, statistics, pricing and contact presentation. app/globals.css controls the visual system, animation and mobile breakpoints.
- content/site.js supplies the canonical domain, contact details, featured projects and naming process. Update these consistently with page copy and metadata when changing brands.
- content/projects.json, services.json, reviews.json and faqs.json are the editable collections. Selected work on the homepage refers to portfolio items by name.
- content/guides.json contains ordering, slugs, topics, titles, descriptions and illustration paths. The corresponding article text lives in content/articles/<slug>.json. Use only trusted plain editorial markup in body and run the included checks before deploying. Keep existing slugs or add permanent redirects.
- public/naming-logo.webp preserves the supplied original. public/logo.webp is its header-sized version. The favicon and touch icon use its first lowercase n.
- Each article retains its original illustration. Portfolio descriptions, review text and reviewer photographs came from Naming.co.in. Frojo, Morbagh and Artella images in the homepage carousel are new AI-generated packaging concepts. The portfolio shows the original project visuals. Reviewer images appear only on the testimonials page.
- The agency can change fees, counts, review figures, testimonials, images and service terms before launch. Confirm permissions and accuracy at publication.
- The build generates a sitemap and canonical URLs with a trailing slash. The original 102 public addresses are preserved as directory routes. Portfolio and testimonials also have dedicated pages.

## Contact, security and maintenance

The enquiry form opens the visitor’s email client or WhatsApp with a draft. The visitor completes sending in that app. No site-side queue or database stores an enquiry. WhatsApp receives draft content in its link when selected. Visitors can also use the direct email, telephone and chat links.

The output includes a restrictive content policy and resource integrity checks. Full response headers, TLS, caching, access control and backups remain host responsibilities. No security guarantee or external penetration test is implied. Keep build dependencies patched and run npm audit before each release. The supplied Node server is for local verification. Use a static web server with HTTPS for production.

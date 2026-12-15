# Naming.co.in | Implementation and quality audit
15 December 2026 — Source remediation and release preparation

**Delivered:** editable Next.js static source with Cloudflare configuration, source checks, SEO baseline comparison and release workflow. **Release gate:** fresh production build and full browser/security validation before domain cutover. No live deployment performed.

## Source and release traceability
| ID / check | Initial finding | Action and retest | Status / next action |
|---|---|---|---|
| S01 Source integrity | Complete editable project, npm lock | Retained original dependency versions and public binary assets; source syntax checked (8 JSX modules, zero errors) | Verified source |
| S02 Content inventory | 100 articles, 25 projects, 5 testimonials, 7 services, 20 FAQs | Source gate confirms counts, 130 image references, related links and article anchors | Passed |
| S03 SEO | 104 supplied canonical URLs | 400 guide metadata field comparisons, zero differences; original route inventory retained | Source verified; 520 fresh HTML comparisons prepared |
| S04 HTML safety | Editorial raw HTML validated only after build | Added fail-closed pre-build and render validation; 100 article bodies and 6 hostile samples checked | Passed defined tests |
| S05 Contact privacy | Draft-only form; default GET fallback could expose data | Disabled submission buttons until JS ready; POST fallback, native validation, sensitive-information warning | Fixture passed; actual browser retest required |
| S06 UI functionality | Menu, carousel, modal, filters, form | Fixed menu outside-click and modal focus restoration; actual enhancement script tested in Chromium fixture | 5/5 passed; zero observed JS errors; full page regression due |
| S07 Accessibility | Semantic controls and reduced motion present | Explicit focus return and no-JS contact guidance | Fixture keyboard passed; axe and manual keyboard/contrast/zoom due |
| S08 Assets/performance | Local fonts, WebP, static HTML, SRI, no hydration | Retained architecture and original image files; generated cache policy | Source preparation complete; Lighthouse and actual network measurement due |
| S09 Credentials | No backend keys required | Targeted scan of 127 source/config files found zero common credential patterns | Targeted pass; full Gitleaks tree/history due |
| S10 CSP | Strict self-only policy would block analytics | Explicit Cloudflare analytics script/connect origins; existing SRI and restrictions retained | Implemented; verify real analytics and bot JS compatibility |
| S11 Privacy / DPDP | No dedicated privacy notice found; draft handoff | Added proposed enquiry privacy notice and footer link; actual service disclosure, rights contact | Client approval: retention, grievance, rights and processing practices; not legal certification |
| S12 Content rights | Testimonials, client claims, AI packaging images in source | Preserved content; flagged approvals | Client verify permission, accuracy, pricing and image rights before public launch |
| R01 Dependencies | npm lock supplied | No version changes; registry unreachable; dependency installation not completed | Run npm ci and npm audit |
| R02 Build | Static export plus custom finalizer | Added source gate and original export verifier to build; source gate passes; Next executable unavailable | Fresh npm run build required |
| R03 Git | Source package | Ignore generated outputs; validation-only CI pinned Ubuntu 24.04 | Push private repo, inspect Actions |
| R04 QA automation | No release workflow | Prepared source/audit/build/SEO/Gitleaks/Playwright/axe/Lighthouse/Wrangler checks | Scripts syntax checked; workflow execution due |
| R05 Cloudflare | Apache/Nginx export config | Added Wrangler asset-only routing, 404, cache headers, excluded Apache config from asset upload | Config checked; Wrangler dry run due |
| R06 Preview | No live preview verified | Deployment guide prepared | Deploy and verify before DNS |

## Implementation tracker — account and live stages
| ID | Check | Required action / location | Status |
|---|---|---|---|
| D01 | Shared account | Workers Paid existing client account; MFA verify | Confirm |
| D02 | Git integration | Worker Settings > Build: correct repo, branch, Node 24 | Due |
| D03 | Release | Worker Deployments: successful build and preview | Due |
| D04 | Domain | Account Domains > add naming.co.in Free | Due |
| D05 | DNS backup | Export old DNS; verify imported service records | Due |
| D06 | Nameservers | Registrar > nameservers; replace after old DS check | Due |
| D07 | Activation | Domain Overview > Active | Due |
| D08 | Apex | Worker Domains > Custom Domain; remove confirmed conflicting website records only | Due |
| D09 | WWW | Add www custom domain; preserve all mail records | Due |
| D10 | Email | Verify MX/SPF/DKIM/DMARC, send/receive | Due |
| H01 | SSL | Edge Certificates > Universal SSL active | Due |
| H02 | HTTPS | Always Use HTTPS ON | Due |
| H03 | TLS | Minimum 1.2; TLS 1.3 ON | Due |
| H04 | Rewrites | Automatic HTTPS Rewrites ON | Due |
| H05 | Canonical | Redirect Rules > www to apex 301, path/query preserved | Due |
| H06 | HSTS | Review only; leave unchanged initially | Deferred |
| W01 | WAF | Security > Free Managed Ruleset baseline | Due verification |
| W02 | DDoS | Automatic baseline | Due verification |
| W03 | Bots | Security Settings > Bot Fight Mode ON; test | Due |
| W04 | Under Attack | OFF in normal operation | Due |
| W05 | Analytics | Security > Analytics review | Due |
| W06 | CSP | Inspect console and headers; test injected scripts | Due |
| C01 | CDN | Automatic; verify response delivery | Due |
| C02 | Cache level | Standard | Due |
| C03 | Browser cache | Respect existing headers where available | Due |
| C04 | Development mode | OFF | Due |
| C05 | Always Online | Default | Due |
| C06 | Rocket Loader | OFF | Due |
| C07 | Cache rules | No blanket caching; verify immutable hashed CSS and fresh HTML | Due |
| A01 | Web Analytics | Add site after privacy approval; verify tracking | Due |
| A02 | Metrics | Worker Metrics > inspect | Due |
| A03 | Worker URL | Disable after production validation, persist in Wrangler | Due |
| A04 | Previews | Disabled in config; verify dashboard | Prepared |
| A05 | Rollback | Record successful deployment; retain old host/DNS | Due |
| L01 | Functionality | Desktop/mobile live smoke tests, synthetic drafts | Due |
| L02 | Accessibility | axe + keyboard/manual review | Due |
| L03 | Performance | PSI mobile >=90, desktop >=95; LCP <=2.5s, CLS <=0.1 | Due |
| L04 | Field metrics | INP <=200ms when available; rolling 28-day data | Due |
| L05 | Security | SSL Labs, headers, CSP and security events | Due |
| L06 | SEO | Crawl live canonicals, robots, sitemap, 404 and redirects | Due |
| L07 | Acceptance | Record evidence, approvals and release version | Due |
| G01 | Search Console | Verify existing property, request access or create | Due — later |
| G02 | Sitemap | Submit sitemap; inspect indexing | Due — later |
| G03 | GA4 | Property, stream, consent and CSP review | Due — later |
| B01 | Supabase | No server-side lead capture in supplied project | Not applicable |
| B02 | DB migrations/RLS | No database | Not applicable |
| B03 | Secrets/API | No runtime API | Not applicable |
| B04 | Turnstile | No server submission endpoint | Not applicable |
| B05 | Backend monitoring | No backend | Not applicable |
| B06 | CRM integration | Not requested for this website | Not applicable |
| X01 | DNSSEC | Excluded; check existing DS before migration | Out of scope |
| X02 | UptimeRobot | Independent monitoring excluded | Out of scope |
| X03 | Rate limiting | Configure only if abuse justifies | Conditional |
| X04 | Cloudflare Pro | Evaluate measured requirements | Later |
| X05 | Premium WAF / bot rules | Evaluate only if justified | Later |
| X06 | Premium caching / images | Evaluate only if justified | Later |
| X07 | Premium certificates | Not required for baseline | Later |

Evidence: docs/evidence/ contains source, syntax, SEO, targeted secret, fixture and build attempt logs plus file-level changes. Fixture uses actual site.js with representative HTML, not full exported pages. No production performance, complete vulnerability clearance or compliance certification claimed. Exact navigation and actions: docs/DEPLOYMENT.md. No live account changes performed.

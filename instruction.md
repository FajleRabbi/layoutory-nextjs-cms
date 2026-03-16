# Layoutory — Product Requirements Document
**Version:** 1.0 MVP | **Goal:** Get clients for the agency | **Language:** English only

---

## Project Summary

| Field | Value |
|---|---|
| Product | Layoutory — Web Agency & Template Platform |
| Primary Goal | Convert visitors into agency client inquiries |
| Stack | Next.js 14+ (App Router), TypeScript, TailwindCSS, shadcn/ui, Supabase |
| Deployment | Vercel (frontend) + Supabase Cloud (database, auth, storage) |
| Auth | Email + Password + Google OAuth via Supabase Auth |
| Payments | NOT in MVP — Stripe deferred to v1.1 |
| Templates | All free downloads in MVP — no paywall |
| CMS Roles | Admin, Editor, Author only |

---

## Tech Stack

### Frontend
- Next.js 14+ with App Router
- TypeScript (strict mode)
- TailwindCSS v3
- shadcn/ui + Radix UI primitives
- React Hook Form + Zod (form validation)
- next/image (all images)
- next/font (self-hosted fonts — Plus Jakarta Sans, Inter)
- TipTap (rich text editor in CMS)

### Backend
- Supabase PostgreSQL (database)
- Supabase Auth (sessions, OAuth)
- Supabase Storage (media, template files)
- Supabase RLS (row-level security — all access control)
- Next.js API Routes (contact form, download API)
- Resend (transactional email)

### Rendering Strategy
- Homepage → ISR, revalidate 60s
- Service / Case Study / Template / Blog detail pages → ISR + generateStaticParams
- Dashboard + Admin pages → SSR (auth-protected)

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
RESEND_API_KEY
ADMIN_EMAIL
NEXT_PUBLIC_SITE_URL
```

---

## Design System

### Colors
```
--bg-primary:       #F8F9FB   /* Page background */
--text-primary:     #111827   /* Headings */
--text-secondary:   #4B5563   /* Body copy */
--accent:           #2563EB   /* CTAs, links */
--accent-hover:     #1E40AF   /* Hover state */
--accent-light-bg:  #EFF6FF   /* Card backgrounds */
--dark-section:     #0F172A   /* Footer, dark hero */
--border:           #E5E7EB   /* Dividers, card borders */
--success:          #10B981
--error:            #EF4444
```

### Typography
- Headings: `Plus Jakarta Sans` — weight 600–700 — self-hosted via `next/font`
- Body: `Inter` — weight 400–500 — self-hosted via `next/font`
- No Google Fonts CDN at runtime

### Layout
- 12-column responsive grid
- Max content width: 1280px centered
- Padding: 16px mobile / 32px tablet / 48px desktop
- Border radius: 8px cards, 12px modals
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px

### Breakpoints (mobile-first)
```
Mobile:   320px–767px   → no prefix (default)
Tablet:   768px–1023px  → md:
Laptop:   1024px–1279px → lg:
Desktop:  1280px+       → xl:
```

### Mobile UX Rules
- Min touch target: 44×44px
- Single column stacked layouts on mobile
- Hamburger menu on mobile, full nav on desktop
- Min body font size: 14px
- No horizontal scroll on any viewport
- All images use next/image with explicit dimensions (prevent CLS)

### Component States (required on every interactive element)
- `default` — base style
- `hover` — cursor pointer, subtle shift
- `focus` — 2px visible focus ring (accent color), keyboard nav
- `active` — slight scale or color feedback
- `disabled` — 50% opacity, no-pointer cursor
- `loading` — skeleton or spinner, no layout shift
- `error` — red border + inline message below input
- `success` — green confirmation, inline or toast
- `empty` — illustrated placeholder with CTA

---

## Sitemap

### Public Routes (no auth required)
```
/                          Homepage
/services                  Services list
/services/[slug]           Service detail
/case-studies              Case studies list
/case-studies/[slug]       Case study detail
/templates                 Templates list
/templates/[slug]          Template detail (download requires auth)
/blog                      Blog list
/blog/[slug]               Blog post
/contact                   Contact form
/login                     Login
/register                  Register
/forgot-password           Forgot password
/reset-password            Reset password (token from email)
/auth/callback             OAuth callback (Supabase)
```

### Authenticated User Routes
```
/dashboard                 Subscriber dashboard
/dashboard/downloads       My downloaded templates
/dashboard/requests        My contact/project requests
/dashboard/settings        Account settings
```

### Admin / CMS Routes (roles: admin, editor, author)
```
/admin                     Dashboard overview
/admin/pages               Homepage content editor
/admin/blog                Blog posts manager
/admin/case-studies        Case studies manager
/admin/services            Services manager
/admin/templates           Templates manager
/admin/media               Media library
/admin/contacts            Contact form inbox
/admin/users               Users & roles (admin only)
```

---

## Database Schema

### `services`
```sql
id               uuid         PK, gen_random_uuid()
title            text         required
slug             text         unique, required
icon             text         icon name or SVG string
short_description text        max 160 chars, used in cards
overview         text         full detail page content
deliverables     text[]       array of strings
process_steps    jsonb        [{step, title, description}]
seo_title        text
seo_description  text
order_index      integer      display sort order
status           text         'draft' | 'published'
created_at       timestamptz  auto
```

### `case_studies`
```sql
id                  uuid         PK
title               text         required
slug                text         unique
featured_image      text         Supabase Storage URL
industry            text         e.g. SaaS, eCommerce, Healthcare
client_type         text         e.g. Startup, SMB, Enterprise
overview            text
challenge           text
strategy            text
execution           text
results             jsonb        [{metric, value, description}]
gallery             text[]       array of Storage URLs
testimonial_quote   text
testimonial_name    text
testimonial_role    text
seo_title           text
seo_description     text
status              text         'draft' | 'published'
published_at        timestamptz
created_at          timestamptz  auto
```

### `blog_posts`
```sql
id                    uuid         PK
title                 text         required
slug                  text         unique
featured_image        text         Storage URL
excerpt               text         max 200 chars
content               text         rich HTML
category              text
author_id             uuid         FK → auth.users
reading_time_minutes  integer
seo_title             text
seo_description       text
status                text         'draft' | 'published'
published_at          timestamptz
created_at            timestamptz  auto
```

### `templates`
```sql
id              uuid         PK
name            text         required
slug            text         unique
description     text
preview_image   text         Storage URL
screenshots     text[]       array of Storage URLs
category        text         e.g. Agency, Portfolio, SaaS, eCommerce
download_url    text         Storage URL — signed on request
whats_included  text[]       array of strings
is_free         boolean      always true in MVP
status          text         'draft' | 'published'
created_at      timestamptz  auto
```

### `downloads`
```sql
id             uuid         PK
user_id        uuid         FK → auth.users
template_id    uuid         FK → templates
downloaded_at  timestamptz  auto
```

### `contacts`
```sql
id               uuid         PK
full_name        text         required
email            text         required
phone            text         optional
service_interest text         from dropdown
budget_range     text         optional
message          text         required
user_id          uuid         FK → auth.users, nullable (guest allowed)
status           text         'new' | 'in_review' | 'responded'
created_at       timestamptz  auto
```

### `page_content`
```sql
id           uuid         PK
section_key  text         unique — e.g. 'hero', 'cta_block', 'services_heading'
content      jsonb        flexible JSON per section
updated_at   timestamptz  auto-updated
updated_by   uuid         FK → auth.users
```

### `profiles`
```sql
id            uuid   PK, FK → auth.users
display_name  text
avatar_url    text
role          text   'admin' | 'editor' | 'author' | 'customer' — default: 'customer'
created_at    timestamptz
```

---

## Row-Level Security (RLS) Policies

### Public read (no auth needed)
```
services        SELECT WHERE status = 'published'
case_studies    SELECT WHERE status = 'published'
blog_posts      SELECT WHERE status = 'published'
templates       SELECT WHERE status = 'published'
page_content    SELECT (all rows)
```

### Authenticated users only
```
downloads    SELECT own rows, INSERT own rows
contacts     INSERT (anyone including guests), SELECT for admin/editor only
```

### Admin + Editor write
```
services       INSERT, UPDATE, DELETE
case_studies   INSERT, UPDATE, DELETE
templates      INSERT, UPDATE, DELETE
page_content   INSERT, UPDATE
blog_posts     INSERT, UPDATE, DELETE (admin/editor)
               INSERT, UPDATE own rows only (author)
```

### Admin only
```
profiles       UPDATE role field (admin only)
               Users can UPDATE own non-role fields
```

---

## CMS Role Permissions

| Module | Admin | Editor | Author | Customer |
|---|---|---|---|---|
| Pages / Homepage | Full | Edit only | No access | No access |
| Blog Posts | Full | Full | Own posts only | No access |
| Case Studies | Full | Full | No access | No access |
| Services | Full | Edit only | No access | No access |
| Templates | Full | Edit only | No access | No access |
| Media Library | Full | Upload + use | Upload + use | No access |
| Contact Inbox | Full | View only | No access | No access |
| Users & Roles | Full | No access | No access | No access |

---

## Authentication

### Providers
- Email + password (with email verification)
- Google OAuth (via Supabase Auth)

### Session
- Cookie-based JWT via `@supabase/ssr`
- Next.js middleware protects `/dashboard/*` and `/admin/*`
- Unauthenticated → redirect to `/login?redirect_back=[url]`
- Authenticated `customer` role hitting `/admin/*` → redirect to `/dashboard`

### Email + Password Registration Flow
1. User submits register form
2. Supabase creates `auth.users` entry + sends verification email
3. User clicks link → email confirmed
4. DB trigger creates `profiles` row with `role = 'customer'`
5. User logs in → redirected to `/dashboard`

### Google OAuth Flow
1. User clicks "Continue with Google" → Supabase OAuth redirect
2. Google confirms → Supabase callback at `/auth/callback`
3. If new user → DB trigger creates `profiles` row with `role = 'customer'`
4. Redirect to `/dashboard` or `redirect_back` URL

### Auth Error States
- Invalid credentials → "Invalid email or password" (never distinguish which)
- Email not verified → prompt to check email + resend option
- Expired reset link → ask user to request a new one
- OAuth failure → redirect to `/login?error=oauth` + show toast

---

## Page Specifications

### Navbar (all pages)
- Logo left → links to `/`
- Nav links: Services, Case Studies, Templates, Blog, Contact
- CTA button: "Get a Free Quote" → `/contact` — accent color, prominent
- Auth state: logged in → show avatar + "Dashboard" link | logged out → "Login"
- Mobile: hamburger menu (collapsible), full nav + CTA inside
- Sticky on scroll with subtle shadow/blur backdrop

### Homepage (`/`)
All sections are CMS-editable via `page_content` table.

**Hero**
- H1 headline (SEO-relevant) — CMS editable
- Subheadline — CMS editable
- Primary CTA: "Start a Project" → `/contact`
- Secondary CTA: "View Our Work" → `/case-studies`
- Hero visual: image or animated gradient — CMS editable
- Social proof strip below: client logos or trust badges — CMS editable

**Services Section**
- Heading + subheading — CMS editable
- 3 service cards — fetched from `services` WHERE status = published
- Each card: icon, title, short_description, "Learn More" link
- CTA: "See All Services" → `/services`

**Case Studies Section**
- Heading — CMS editable
- 3 featured case study cards — fetched from `case_studies` WHERE status = published
- Each card: featured_image, industry tag, title, overview excerpt, "Read Case Study" link
- CTA: "View All Case Studies" → `/case-studies`

**Template Showcase Section**
- Heading — CMS editable
- 4 template cards — fetched from `templates` WHERE status = published
- Each card: preview_image, name, "Free" badge, "Download" button
- Download: if authenticated → trigger download | if not → redirect to `/login`
- CTA: "Browse All Templates" → `/templates`

**Blog Section**
- Heading — CMS editable
- 3 latest published posts — fetched from `blog_posts` ORDER BY published_at DESC
- Each card: featured_image, category tag, title, excerpt, date, "Read More" link
- CTA: "Read the Blog" → `/blog`

**CTA Block**
- Bold headline + subheadline — CMS editable
- Dark background `#0F172A`
- Buttons: "Start a Project" (primary) + "View Services" (ghost/outline)
- Optional stats row: e.g. "50+ projects", "98% satisfaction" — CMS editable

**Footer**
- Logo + tagline — CMS editable
- Nav columns: Services, Company, Resources
- Social icons: LinkedIn, Twitter/X, GitHub — CMS editable
- Dynamic copyright year
- Links: Privacy Policy, Terms of Service (placeholder pages OK for MVP)

---

### Services Page (`/services`)
- Page hero: title + subheadline — CMS editable
- Grid of all published service cards — dynamically fetched
- Each card: icon, title, full description, deliverables list, "Get a Quote" CTA

### Service Detail Page (`/services/[slug]`)
- Title, overview, what's included, process steps, deliverables
- Sidebar or bottom CTA: "Ready to start? Contact us" → `/contact`
- Related case studies filtered by service type — dynamically fetched
- SEO: `generateMetadata()` using `seo_title` and `seo_description`

---

### Case Studies Page (`/case-studies`)
- Filter bar: Industry + Client Type — client-side filtering
- Grid of all published case study cards
- Each card: featured_image, industry tag, title, overview excerpt, client_type badge

### Case Study Detail Page (`/case-studies/[slug]`)
Render all fields from `case_studies` row:
- Title, featured_image, industry + client_type tags
- Sections: Overview, Challenge, Strategy, Execution
- Results: stat cards — e.g. "+240% organic traffic" (from `results` jsonb)
- Gallery: image grid (from `gallery` array)
- Testimonial: blockquote with testimonial_name + testimonial_role
- Bottom CTA: "Start a similar project" → `/contact`
- SEO: `generateMetadata()`

---

### Templates Page (`/templates`)
- Category filter tabs — client-side filtering
- Grid of all published template cards
- Each card: preview_image, name, category, "Download Free" CTA
- Download gate: unauthenticated → redirect to `/login?redirect_back=/templates/[slug]`

### Template Detail Page (`/templates/[slug]`)
- Name, description, preview screenshots gallery
- `whats_included` list
- Download CTA — gated (auth required)
- Related templates (same category)

---

### Blog Page (`/blog`)
- Category filter tabs — client-side
- Featured/latest post — large hero card at top
- Grid of remaining published posts
- Each card: featured_image, category, title, excerpt, author, date
- Pagination: 9 posts per page

### Blog Post Page (`/blog/[slug]`)
- Title, featured_image, author, date, reading_time_minutes, category
- Rich text body (rendered HTML from `content` field)
- Table of contents — auto-generated from headings, sticky on desktop
- Author bio card at bottom
- Related posts: 3 cards, same category
- Social share buttons: Twitter/X, LinkedIn, Copy Link
- SEO: `generateMetadata()`

---

### Contact Page (`/contact`)
Critical conversion page — must be fast and frictionless.

**Form fields:**
- Full Name * (text)
- Email * (text)
- Phone (text, optional)
- Service Interest * (dropdown: Web Design & Development, Elementor Template Design, Performance Optimization, Other)
- Project Budget (dropdown, optional: Under $1k, $1k–$5k, $5k–$10k, $10k+)
- Message * (textarea)

**Behavior:**
- Client-side validation: React Hook Form + Zod
- Server-side validation: Zod in API route
- On success: insert to `contacts` table + send admin email via Resend
- Success state: friendly confirmation with next steps
- Error state: toast notification, form data preserved

**Desktop layout:**
- Left: contact form
- Right panel: agency contact info, response time ("We reply within 24hrs"), 3 trust points

---

### Login Page (`/login`)
- Email + password form
- "Continue with Google" button (Supabase OAuth)
- Forgot password link → `/forgot-password`
- Link to register page
- On success: redirect to `/dashboard` or `redirect_back` URL

### Register Page (`/register`)
- Fields: Full Name, Email, Password, Confirm Password
- "Continue with Google" option
- Email verification required before dashboard access
- On success: "Check your email" screen

### Forgot Password (`/forgot-password`)
- Email input → triggers Supabase password reset email
- Success message: "If that email exists, you'll receive a link shortly"

### Reset Password (`/reset-password`)
- New Password + Confirm Password fields
- Validates Supabase token from URL params
- On success: redirect to `/login` with success toast

---

### Subscriber Dashboard (`/dashboard`)
- Welcome message with user's display_name
- Quick stats: total downloads, total project requests
- Recent downloads list with re-download links
- Recent project requests with status badges: Received / In Review / Responded
- Link to account settings

### My Downloads (`/dashboard/downloads`)
- Table: Kit Name, Category, Downloaded At, Re-download button
- Data from `downloads` JOIN `templates` WHERE user_id = current user

### My Requests (`/dashboard/requests`)
- Table: Date, Service Interest, Status badge, Message preview
- Data from `contacts` WHERE user_id = current user

### Account Settings (`/dashboard/settings`)
- Update display_name
- Change password (email/password users only)
- Connected accounts: show Google OAuth status
- Delete account — confirmation dialog required

---

## CMS Dashboard Modules

### `/admin/pages` — Homepage Editor
- Edit each section's content (text, images, button labels, button links)
- Fields map to `page_content` table rows by `section_key`
- Preview button before saving
- Save → upsert to `page_content`

### `/admin/blog` — Blog Posts Manager
- Table: all posts with title, status badge, author, date, actions (Edit / Delete / Preview)
- Create/Edit form:
  - Title (slug auto-generated, manually editable)
  - TipTap rich text editor for `content`
  - Excerpt
  - Category
  - Featured image (from Media Library)
  - SEO title + description
  - Publish / Draft toggle

### `/admin/case-studies` — Case Studies Manager
- Table: all case studies with title, industry, status, actions
- Create/Edit form: all `case_studies` fields
- Results builder: add/remove metric rows `{metric, value, description}`
- Gallery uploader: multi-image upload
- Publish / Draft toggle

### `/admin/services` — Services Manager
- Table: all services with title, status, sort order
- Create/Edit form: all `services` fields
- Deliverables: add/remove list items
- Process steps builder: `{step, title, description}`
- Sort order control (manual number input)

### `/admin/templates` — Templates Manager
- Table: all templates with name, category, status
- Create/Edit form:
  - Name, slug, description, category
  - Upload preview_image and screenshots (from Media Library)
  - Upload download file → stores to Supabase Storage, saves URL to `download_url`
  - `whats_included` list builder
  - Publish / Draft toggle

### `/admin/media` — Media Library
- Grid view of all files in Supabase Storage
- Upload new files (drag + drop or file picker)
- Search by filename
- Copy public URL
- Delete file

### `/admin/contacts` — Contact Inbox
- Table: Name, Email, Service Interest, Date, Status badge
- Click row → view full message
- Update status: new → in_review → responded
- Filter by status

### `/admin/users` — Users Manager (Admin only)
- Table: display_name, email, role, created_at
- Change user role (dropdown)
- Disable / enable account

---

## Contact Form Flow

```
1. User submits form
2. Client-side validation (React Hook Form + Zod)
3. POST to /api/contact
4. Server-side Zod validation
5. Insert row into `contacts` table
6. Send admin email via Resend
   - To: ADMIN_EMAIL
   - Subject: "New contact from [full_name]"
   - Body: all form fields + submission date + link to /admin/contacts
7. Return 200 → frontend shows success message
8. On error → return 500 → frontend shows error toast, form preserved
```

---

## Template Download Flow

```
1. User clicks "Download" on a template
2. If NOT authenticated → redirect to /login?redirect_back=/templates/[slug]
3. If authenticated → POST to /api/templates/[id]/download
4. API verifies session (Supabase server client)
5. Generate signed Storage URL (expires in 60 seconds)
6. Insert row into `downloads` table {user_id, template_id}
7. Return signed URL → browser triggers file download
8. Download appears in /dashboard/downloads
```

---

## SEO Requirements

- All public pages use `generateMetadata()` with dynamic title + description
- `og:title`, `og:description`, `og:image` on all pages
- Twitter card meta tags on all pages
- Canonical URLs on all pages
- `robots.txt`: allow all public pages, disallow `/admin` and `/dashboard`
- `sitemap.xml`: auto-generated — includes all published services, case studies, blog posts, templates
- JSON-LD structured data:
  - `Article` schema on blog posts
  - `Service` schema on service pages
- All images have descriptive `alt` text
- One `<h1>` per page, logical heading hierarchy
- No duplicate `<title>` tags

---

## Performance Targets

| Metric | Target | Approach |
|---|---|---|
| LCP | < 2.5s | ISR + next/image + self-hosted fonts |
| CLS | < 0.1 | Explicit image dimensions, font-display swap |
| INP | < 200ms | Minimal client JS, optimized handlers |
| Lighthouse | > 90 | All of the above |
| First Load JS | < 100kb | Code splitting, dynamic imports |

---

## Error States

### Global
- `404` (not-found.tsx): friendly design, links back to homepage + key pages
- `500` (error.tsx): friendly message, retry option
- All data-fetched sections: skeleton loading placeholders (no blank screens)
- All list/grid views: empty state with illustration + CTA

### Form Errors
- Required field empty → red border + inline message below field
- Invalid email format → validate on blur
- Server error on submit → toast, form data preserved

### Auth Errors
- Invalid credentials → "Invalid email or password" (never say which is wrong)
- Email not verified → prompt to check email + resend link
- Expired reset link → "Please request a new password reset"
- OAuth failure → redirect to `/login?error=oauth` + show error toast

### Download Errors
- Storage URL generation failure → error toast, suggest retry
- File not found in storage → error message, prompt to contact support

---

## Accessibility (WCAG 2.1 AA)

- All interactive elements keyboard navigable
- Visible focus ring on all focusable elements (2px accent color)
- ARIA labels on icon-only buttons
- Color contrast: 4.5:1 for normal text, 3:1 for large text
- All images have `alt` text (decorative → `alt=""`)
- All form inputs have associated `<label>` elements
- Error messages use `aria-live` regions (screen reader announcements)
- shadcn/ui Radix primitives handle most a11y requirements automatically

---

## MVP Launch Content

Seed all content before launch. No lorem ipsum — must be real and polished.

### Services (3)
1. Web Design & Development — full deliverables + process steps
2. Elementor Template Design — focused on template kit creation
3. Performance Optimization — speed, Core Web Vitals, Lighthouse audits

### Case Studies (3)
- All fields fully populated: overview, challenge, strategy, execution, results, gallery, testimonial
- Each in a different industry (filter variety)
- Minimum 3 measurable result metrics per study

### Blog Posts (6)
- All published with featured images, categories, full content
- Topics: SEO-relevant for agency services
- 2 posts per category

### Template Kits (4)
- Categories: Agency, Portfolio, SaaS, eCommerce
- Each with preview image, screenshots, downloadable zip in Supabase Storage

### Images
- Format: WebP
- Max size: 200kb hero images, 80kb card images
- All stored in Supabase Storage
- All with descriptive alt text in database

---

## Launch Checklist

### Development
- [ ] All pages built and responsive across all breakpoints
- [ ] All CMS modules functional (create, edit, delete, publish/draft)
- [ ] Contact form → database insert + admin email working
- [ ] Auth flows tested: register, login, Google OAuth, forgot/reset password
- [ ] Template download flow tested end-to-end
- [ ] All RLS policies applied and tested
- [ ] Environment variables set in Vercel

### Content
- [ ] 3 services with full content
- [ ] 3 case studies with real metrics and images
- [ ] 6 blog posts published
- [ ] 4 template kits with preview images + downloadable files
- [ ] All homepage sections populated via CMS
- [ ] Footer links, social links, copyright configured

### QA
- [ ] Cross-browser: Chrome, Firefox, Safari, Edge
- [ ] Mobile: iOS Safari, Android Chrome
- [ ] Lighthouse > 90 on homepage and key pages
- [ ] All forms: success + error flows tested
- [ ] Auth tested in fresh incognito window
- [ ] 404 working for non-existent routes
- [ ] robots.txt and sitemap.xml accessible
- [ ] Custom domain + SSL active

### Post-Launch
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Vercel Analytics
- [ ] Test contact form on production
- [ ] Monitor Supabase dashboard for errors

---

## Out of Scope (MVP)

These are explicitly NOT being built in v1.0:

- Stripe or any payment gateway
- Paid template kits
- Subscription billing or management UI
- Multi-language support
- Advanced analytics dashboard
- Live chat or chatbot
- Blog comments
- Newsletter integration
- Client portal
- Affiliate/referral program
- Drag-to-reorder homepage sections in CMS

---

## Post-MVP Roadmap (v1.1+)

- Stripe integration → paid templates + subscription tiers (Free, Pro, Agency)
- Advanced contact inbox → email reply from dashboard, conversation threads
- Blog comments system
- Newsletter subscription with email sequence (ConvertKit or Loops)
- Client portal — project status tracking
- Multi-language support
- Affiliate/referral program
- CMS analytics — page views, popular templates, conversion tracking
- A/B testing for homepage sections
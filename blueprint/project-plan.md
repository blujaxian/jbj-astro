# Project Plan

## 1. Problem - What problem are we solving?

This is Jason Blujaxian Jackson's personal publishing site. It exists to share
tech knowledge through articles, how-tos, and write-ups of homelab and coding
projects, and to give readers a way to get in touch.

It replaces the current Hugo site at jasonblujaxianjackson.com. The rebuild has
two goals: move from Hugo to Astro, and give the site a completely different
look and feel.

**Success:** a reader leaves knowing something about tech they didn't know
before.

## 2. Users - Who is this for?

- **Readers:** technology geeks and nerds who are comfortable with technical
  depth. They may arrive on a single article from a search or shared link, so
  every article must stand on its own and lead to related material.
- **Author:** one person, Jason, who writes in an editor and publishes through
  git.

Readers never need an account.

## 3. Features - What does the MVP need?

### Pages

- **Landing:** game-style hero, latest posts, featured projects, short about
  section, contact and social links
- **Blog:** articles and how-tos together, separated by category
- **Projects:** a listing plus one page per project
- **About:** presented in the style of a game character sheet
- **Contact:** a form plus social links

### Blog

- Categories and tags
- Table of contents, reading time, and previous/next links
- Code blocks with syntax highlighting and a copy button

### Projects and build logs

- A post can name the project it belongs to. The project page lists those posts
  as its build log, and each post links back to its project.
- Homelab and coding projects share one layout with optional parts:
  - Coding: repository and demo links
  - Homelab: hardware list, network or architecture diagram, photos

### Contact form

- Fields: name, email, message
- Resend delivers the message by email, and replying goes to the sender
- Spam protection: a hidden trap field plus Cloudflare Turnstile
- If sending fails, show a clear error and keep what the person typed
- Social links beside the form act as a backup contact route

### Site-wide

- Light and dark themes
- RSS feed
- Sitemap and social preview tags
- Old article URLs kept or redirected

### Later, not in the MVP

- Search and related posts, once there are enough posts to make them useful
- Comments, which add moderation and a third-party service
- Newsletter, which adds subscriber data and an ongoing commitment

### Excluded

- Analytics
- Reader accounts
- CMS or admin area
- Database
- Music player, friends page, and made-up stats from the reference sites

## 4. Data - What are we storing?

All content lives in the repository as Markdown with validated front matter.
There is no database.

- **Post:** title, description, publish date, optional updated date, category,
  tags, cover image, draft flag, optional project
- **Project:** title, summary, type (homelab or coding), status, start date,
  tech or gear used, cover image, featured flag, optional repository link, demo
  link, hardware list, diagram, and photos
- **Site details:** social links and short bio

Rules:

- Drafts never appear on the published site, in listings, or in the RSS feed.
- A post that names a project that doesn't exist should fail the build.
- A project with no posts yet still has a complete page.

Contact messages are not stored by the site. They exist only in the email that
is delivered.

## 5. Tech - What stack are we using?

- Astro 7 and Tailwind CSS v4
- Cloudflare Workers through `@astrojs/cloudflare`
- Markdown files in Astro content collections
- Resend for contact email
- Cloudflare Turnstile for spam protection

Pages are prebuilt as static files. Only the contact form submission runs on
the server.

Markdown was chosen over a CMS or custom admin because it needs no extra
service, keeps articles portable and versioned, and fits the author's existing
workflow. A CMS can be added on top of the same files later.

## 6. Monetize - How will this make money?

It won't. Making money is not a goal of this site.

## 7. UI/UX - How should this look and feel?

**Retro on the outside, modern on the inside.**

- **8-BitQuest** (https://8-bitquest.domidex01.workers.dev/): take the gamey
  look and pixel fonts. This leads on the landing, projects, and about pages.
- **Solitude** (https://astro-solitude.efu.me/): take the look and feel of the
  navigation bar and the cards.
- The navigation bar and cards appear everywhere, so they join the two styles:
  Solitude's layout and behavior with retro details.

Guidelines:

- Pixel fonts are for headings and labels. Article text uses a readable,
  non-pixel font, because pixel type is tiring in long how-tos.
- Navigation uses plain names such as Blog and Projects. Game flavor belongs in
  headings, project statuses, and small details.
- Light and dark themes share one set of colors, borders, and components.
- The site works with a keyboard, meets readable contrast in both themes,
  respects reduced-motion settings, and works well on phones.
- The references are inspiration. Do not copy their code or artwork.

Screenshots of Solitude's navigation bar and cards and of 8-BitQuest's homepage
are in `blueprint/reference/screenshots/`.

## 8. Deployment - Where and how will this ship?

- **Host:** Cloudflare Workers
- **Domain:** jasonblujaxianjackson.com, with DNS already on Cloudflare
- **Build:** `npm run build`, which outputs to `.cloudflare/output/`
- **Deploy:** `npm run deploy`, run by hand
- **Storage, background jobs, cron:** none

Settings the contact form needs (proposed names):

- `RESEND_API_KEY` (secret)
- `TURNSTILE_SECRET_KEY` (secret)
- `TURNSTILE_SITE_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

Resend setup: create the account and verify a sending subdomain. Using a
subdomain keeps its DNS records apart from the domain's existing email.

Cutover: check the finished site on its temporary Workers address, confirm the
old article URLs and the contact form work, switch the domain, then retire the
Hugo site.

## 9. Usage model and constraints (optional)

- Public website with a single author
- The contact form is the only place the public can submit data. Its input must
  be validated on the server and its secrets must never reach the browser.
- Homelab write-ups are public. Keep passwords, keys, public IP addresses, and
  other sensitive network details out of posts, diagrams, and screenshots.

## 10. Open items

- [ ] URLs and Markdown files for the two existing articles
- [ ] One or two launch projects
- [ ] Social account links
- [x] Design screenshots in `blueprint/reference/screenshots/`
- [ ] Resend account and verified sending subdomain

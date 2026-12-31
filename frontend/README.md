# Ethiopian Family Search: frontend

A Next.js (App Router) site. The design follows sadorethiopiatours.com: warm cream pages, rounded photo cards, amber-gradient pill
buttons, navy panels taken from the client's logo, bold Newsreader headings and large Hanken Grotesk text. The homepage
hero is a full-screen opening film made from photos (`src/components/home/HeroSlideshow.tsx`). Every page is pre-rendered as static HTML.

## Run it

```bash
cd frontend
npm install
npm run dev     # http://localhost:3100
npm run build   # production build
npm run start   # serve the build on http://localhost:3100
npm run typecheck
```

## Structure

```
src/
  app/            routes only: app/[lang]/…, sitemap, robots, 404, and styles/
  components/
    home/         one file per homepage section, plus its slideshow, tabs and reviews
    layout/       header, footer, language menu, page openings, call to action
    article/      "On this page" list, FAQ filter
    forms/        search request and contact forms
    ui/           small shared pieces: Icon, Photo, Rich, Logo, Stats…
  lib/            site details, languages, content loading, photo sizes
  messages/       interface text, one file per language
content/          page and blog text (Markdown), one folder per language
public/           photos, logo and icons, served as they are
brand/            original logo artwork (not served)
```

`@/` in imports means `src/`.

## Pages

| Route | What it is |
|---|---|
| `/` | Homepage: opening film, three paths, welcome, questions about roots, services, process, every search is different, impact, testimonials, commitments, quote, call to action |
| `/<section>/` | Six section indexes (about, services, how-it-works, for-families, our-standards, partnerships) |
| `/<section>/<page>/` | 22 content pages from `content/pages/**.md`, with side menu, "On this page" list, previous/next links |
| `/how-it-works/start-a-search/#request` | Three-step search request form |
| `/contact/`, `/testimonials/`, `/blog/`, `/blog/<post>/` | Contact, testimonials, blog |
| `/sitemap.xml`, `/robots.txt` | Generated |

All pages exist in five languages: English without a prefix, the others under `/fr/`, `/de/`, `/it/` and `/es/`.

## Languages

- Buttons, headings, forms, homepage, testimonials and photo descriptions: `src/messages/<language>.json`. All files have the same keys.
  Markup: `*word*` = accent, `\n` = line break, `[text](key)` = link, `{name}` = filled in by the site.
- Page text: `content/pages/` (English) and `content/<language>/pages/`, with the same file names.
- **When English text changes, change the other four languages too.** Nothing is translated automatically.
- Blog posts: English in `content/blog/`, translations in `content/<language>/blog/` with the same file name (title, excerpt and text only). A post without a translation is shown in English.
- Search requests reach the office with English answers, plus the language the visitor was using.
- Routing: pages live in `src/app/[lang]/`; `next.config.ts` maps unprefixed addresses to English. Languages are listed in `src/lib/i18n.ts`.

## Where things live

| What | Where |
|---|---|
| Page text | `content/pages/<section>/<page>.md` (`content/blog/` for posts; copy `_template.md`) |
| Contact details and figures | `src/lib/site.ts` |
| Testimonials, promises, all interface text | `src/messages/<language>.json` |
| Page photos | `src/lib/photos.ts`; homepage photos in `src/components/home/` (`shots` in `Hero.tsx` is the opening film). Each photo has three sizes: `public/photos/sm/` (1000 px), `md/` (1600 px) and `lg/` (up to 2560 px), plus an upright crop for phones in `phone/`. `npm run photos` makes them all. Add new photos to `src/lib/photo-sizes.json` |
| Heritage trips gallery | `src/lib/heritage-gallery.ts`; WebP files in `public/photos/heritage/` (720 and 1200 px), descriptions under `heritageGallery` in `src/messages/` |
| Logo | `public/brand/` (client artwork; `-light` versions for dark backgrounds). The pages show the small WebP copies in `public/brand/web/` |
| Colours and fonts | the `:root` tokens in `src/app/styles/base.css` |
| Font files | `public/fonts/`, loaded by `src/app/styles/fonts.css` (see "Speed") |
| Phone menu button | `src/lib/boot.ts`, a small script inside every page, so it works before the rest has loaded |
| Header, footer, page openings, call to action | `src/components/layout/`, styles in `src/app/styles/chrome.css` |
| Homepage styles | `src/app/styles/home.css` |
| Inner page styles and forms | `src/app/styles/pages.css`, `src/app/styles/forms.css` |

## Forms

Both forms post to `public/send.php`, which emails them to info@ethiopianfamilysearch.com from the cPanel hosting. No outside
service or key is involved. A new form field must be added to `FIELDS` in that file. The forms need PHP, so they only send on the
live site, not in `npm run dev` or on Vercel.

## Deploy

The live site is https://ethiopianfamilysearch.com, served as plain files from `public_html` on the cPanel hosting.

1. `npm run build:static` makes `site-static.zip`.
2. Upload it to a private folder in cPanel, extract it, and copy the files into `public_html`.
3. **Don't overwrite the live `.htaccess`.** It also holds the host's PHP settings and the redirect to https. A copy is in
   `~/efs-private/https.htaccess` on the server.

The host's virus scanner rejects small zips that contain only a few `.js` files. Upload the whole zip, not small parts.

A copy also runs at https://ethiopian-family-search.vercel.app (`vercel deploy --prod` inside `frontend/`).

## Speed

- Styles are written into each page (`inlineCss` in `next.config.ts`), so a page needs no second file before it shows.
- Photos go through `src/components/ui/Picture.tsx`, which offers AVIF first and WebP to older browsers.
- `_next/static/` and `fonts/` have their own `.htaccess` that lets browsers keep those files for a year. Give a changed font a
  new number in its name.
- Newsreader is a cut-down copy of the package's font. To make it again (needs `pip install fonttools brotli`):

```bash
F=node_modules/@fontsource-variable/newsreader/files
fonttools varLib.instancer $F/newsreader-latin-opsz-normal.woff2 wght=400:700 opsz=18:72 -o n.ttf   # and -italic
pyftsubset n.ttf --flavor=woff2 --layout-features=kern,liga,mark,mkmk,ccmp,locl --output-file=public/fonts/newsreader-2.woff2 \
  --unicodes=U+20-7E,U+A0-FF,U+131,U+152,U+153,U+2013,U+2014,U+2018-201E,U+2022,U+2026,U+2039,U+203A,U+20AC
```

## Search engines and AI assistants

- `src/lib/seo.ts` builds titles, descriptions, share cards and schema.org data for every page.
- Page titles for search results (`seoTitle`) and descriptions are at the top of each file in `content/`; those of the homepage,
  menu sections, blog, contact and testimonials are under `seo` in `src/messages/<language>.json`.
- `/llms.txt` and `/llms-full.txt` (`src/lib/llms.ts`) are plain-text versions of the site for AI assistants.
- "Common questions" on a page repeats answers from the FAQ page; `CommonQuestions.tsx` lists which ones.
- After adding a photo to `public/photos/`, run `npm run photos` (needs ImageMagick and avifenc) and add its size to `src/lib/photo-sizes.json`.
- `npm run check:seo` checks all built pages. Run it after `npm run build:static`.

## The old .net address

`next.config.ts` sends every page of ethiopianfamilysearch.net to the same page on .com. It takes effect in the Vercel project
that serves .net. The .net DNS is at HostHabesha, so removing the domain there also stops these redirects and its email.
